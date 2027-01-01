// Bloque B10 · Biología del desarrollo
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const ANA=(n,t,s)=>[`OpenStax · Anatomy and Physiology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/anatomy-and-physiology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]


ampliar('B10.01',{
minutos:50,
pregunta:'¿Por qué hacen falta millones de espermatozoides para un solo óvulo?',
clave:r`Porque casi ninguno llega y porque la competencia entre ellos es parte del sistema. El óvulo aporta todo lo demás: citoplasma, mitocondrias, reservas y las instrucciones que dirigen las primeras horas. La fecundación no es solo la fusión de dos células: es un proceso con reconocimiento de especie, activación del óvulo y un cierre rápido para que no entre un segundo espermatozoide.`,
objetivos:['Comparar la formación de óvulos y espermatozoides.','Describir los pasos de la fecundación.','Explicar los bloqueos a la poliespermia.','Calcular números, tiempos y probabilidades de la fecundación.'],
requiere:['B04.01','B03.01'],
abre:['B10.02','B11.10'],
matematicas:[
{t:'Embudos de probabilidad',p:[
r`Si de $200$ millones llegan $200$ a la trompa, la proporción es $10^{-6}$. Encadenar filtros multiplica las fracciones.`]},
{nivel:'intermedio',t:'Nadar contra el tiempo',p:[
r`A $50\ud{μm/s}$, recorrer $15\ud{cm}$ en línea recta llevaría $3000\ud{s}$, unas $50$ minutos. En la práctica los ayudan las contracciones del aparato femenino.`]}],
niveles:{
base:[
{t:'Dos células muy distintas',p:[
{tabla:{cab:['','Óvulo','Espermatozoide'],filas:[['Tamaño','Unos 120 μm: la célula humana más grande','Unos 50 μm casi todo cola'],['Aporta','Citoplasma, mitocondrias, reservas, ARN materno','Solo el núcleo y el centriolo'],['Número','Unos 400 a lo largo de la vida','Cientos de millones al mes'],['Cuándo se forman','Empiezan antes de nacer y se detienen','Desde la pubertad, sin parar']]}},
'Las mitocondrias que tienes vienen todas de tu madre: las del espermatozoide se destruyen tras la fecundación. Por eso el ADN mitocondrial se hereda por vía materna ([[B04.07]]).']},
{t:'El encuentro',p:[
{pasos:[
['Capacitación','En el aparato femenino, la membrana del espermatozoide cambia y se vuelve capaz de fecundar. Tarda horas.'],
['Reconocimiento','Se une a proteínas de la cubierta del óvulo, la zona pelúcida. El encaje es específico de especie.'],
['Reacción acrosómica','Libera enzimas que abren paso por esa cubierta.'],
['Fusión','Las dos membranas se funden y el núcleo entra.'],
['Activación','El óvulo, que estaba detenido, reanuda la meiosis y empieza a trabajar.']]},
'Solo tras la fusión termina el óvulo su segunda división meiótica. Hasta ese momento llevaba décadas esperando.']}],
intermedio:[
{t:'Que no entren dos',p:[
r`Si entraran dos espermatozoides, el embrión tendría tres juegos de cromosomas y no sería viable. Hay dos cierres:`,
{lista:['**Rápido.** En segundos, un cambio de voltaje en la membrana del óvulo, bien documentado en erizo de mar y otros animales.','**Lento.** Una oleada de calcio recorre el óvulo y hace que unos gránulos vacíen su contenido entre la membrana y la cubierta, que se endurece. Tarda minutos y es definitivo.']},
{figura:grafica({x:[0,5],y:[0,1.2],ejeX:'minutos desde la fusión',ejeY:'calcio libre (relativo)',titulo:'Oleadas de calcio tras la fecundación',series:[{f:t=>t<0.2?0:Math.exp(-((t-0.4)**2)*18)+0.55*Math.exp(-((t-1.6)**2)*14)+0.35*Math.exp(-((t-3)**2)*12)}]}),pie:'En mamíferos el calcio oscila durante horas. Cada pico dispara un paso del programa.'},
'En la fecundación in vitro con inyección directa de un espermatozoide, esas oscilaciones se disparan igualmente, y cuando faltan, el embrión no arranca.']},
{t:'Competencia y elección',p:[
'No todos los espermatozoides son iguales ni el aparato femenino es un pasillo neutro. Hay selección en varios puntos: el moco cervical filtra, las trompas retienen a unos pocos en un reservorio y los liberan cerca de la ovulación, y las señales químicas del óvulo atraen a los más capaces.',
'En muchas especies con hembras que se aparean con varios machos hay **competencia espermática**: el tamaño de los testículos respecto al cuerpo crece con ella. El chimpancé los tiene enormes en proporción; el gorila, diminutos, porque un solo macho domina el harén.']}],
carrera:[
{t:'Las cuentas del viaje',p:[
r`De unos $200$ millones de espermatozoides depositados, unos pocos cientos llegan a la trompa correcta. Las pérdidas son de orden de magnitud en cada paso: reflujo, moco cervical, la unión uterotubárica y la elección de trompa.`,
{f:r`N_{final}=N_0\prod f_i`},
r`Eso no significa que el resto sobre. Un número bajo, por debajo de unos 15 millones por mililitro, se asocia a menor fertilidad, aunque el límite es estadístico y no absoluto: hay embarazos con recuentos bajos y parejas infértiles con recuentos normales.`,
r`La movilidad importa más que el número total. El espermatozoide humano avanza a unos $30$ a $50\ud{μm/s}$, y su cola gasta ATP a un ritmo altísimo para una célula de su tamaño.`]},
{t:'El óvulo manda al principio',p:[
r`Durante las primeras horas o días, el embrión no usa sus propios genes: funciona con el ARN y las proteínas que la madre dejó en el óvulo. El paso al control propio se llama **transición maternocigótica** y ocurre en la fase de dos células en el ratón, de cuatro a ocho en humanos y bastante más tarde en la mosca o la rana.`,
r`Por eso un óvulo con mal citoplasma falla aunque los cromosomas estén bien, y por eso la edad materna pesa tanto: el óvulo lleva décadas detenido en profase I, y sus husos y sus cohesinas se deterioran, lo que aumenta las no disyunciones ([[B04.09]]).`]},
{t:'Variantes',p:[
r`La **partenogénesis** es el desarrollo sin fecundación. Existe en insectos, algunos reptiles, peces y aves en cautividad. En mamíferos no funciona de forma natural: la **impronta genómica** hace que ciertos genes solo se expresen desde la copia paterna y otros desde la materna, de modo que hacen falta las dos. En 2004 se obtuvo un ratón a partir de dos madres manipulando esas marcas, y en 2022 con edición genética.`,
r`La fecundación externa, en el agua, requiere sincronía: muchos corales desovan la misma noche del año, coordinados por la luna y la temperatura. La interna ahorra gametos y permite la vida en tierra.`,
r`En la fecundación in vitro humana, las tasas de embarazo por ciclo rondan el $30\ud{\%}$ por debajo de los 35 años y caen con la edad. El primer nacimiento fue en 1978 y desde entonces han nacido más de diez millones de personas por esta vía.`]}]},
formulas:[
{n:'Embudo de filtros',f:r`N_{final}=N_0\prod f_i`,d:'Cada paso deja pasar una fracción.'},
{n:'Tiempo de nado',f:r`t=\frac dv`,d:r`Con $v$ de 30 a 50 μm/s en línea recta.`},
{n:'Probabilidad de fecundar',f:r`P=1-e^{-\lambda}`,d:r`$\lambda$ es el número medio de espermatozoides que alcanzan el óvulo.`}],
ejemplo:{t:'De doscientos millones a uno',p:[
r`Se depositan $200$ millones. Pasa el cuello uterino el $0,1\ud{\%}$, llega a la trompa correcta el $10\ud{\%}$ de esos, y de ellos alcanza el óvulo el $5\ud{\%}$. ¿Cuántos llegan?`,
{pasos:[
['Tras el cuello',r`$2\cdot10^8\cdot0,001=200\,000$.`],
['Trompa correcta',r`$20\,000$.`],
['Al óvulo',r`$1000$.`],
['Fecundan',r`Uno. Los demás ayudan a abrir la cubierta y quedan fuera.`]]}],
fin:['Con diez veces menos espermatozoides, llegarían 100, y la probabilidad de que alguno fecunde sigue siendo alta. El margen existe porque las pérdidas varían mucho de un ciclo a otro.'],
comprueba:[['2e8*0.001*0.1*0.05',1000,''],['2e8*0.001',2e5,''],['1-exp(-1000)',100,'%']]},
ejercicios:[
{nivel:'base',p:'Un eyaculado tiene 3 mL con 60 millones de espermatozoides por mL. ¿Cuántos millones hay en total?',calc:'3*60',r:180,u:'',pista:'Multiplica.',sol:r`$180$ millones.`},
{nivel:'base',p:'Una mujer ovula unas 400 veces en su vida, una vez al mes. ¿Cuántos años cubre eso?',calc:'400/12',r:33.3,u:'',pista:'Divide entre los meses del año.',sol:r`$33,3$ años de vida fértil.`},
{nivel:'intermedio',p:'Un espermatozoide nada a 40 μm/s. ¿Cuántos minutos tardaría en recorrer 15 cm en línea recta?',calc:'15[cm]/(40[μm/s])',r:62.5,u:'min',pista:'Pasa todo a las mismas unidades.',sol:r`$\frac{0,15}{4\cdot10^{-5}}=3750\ud{s}=62,5$ minutos. Con ayuda de las contracciones llegan antes.`},
{nivel:'intermedio',p:'De 200 millones llegan 300 al óvulo. ¿Qué fracción es, expresada como uno entre cuántos?',calc:'2e8/300',r:666667,u:'',pista:'Divide.',sol:r`Uno de cada $666\,667$.`},
{nivel:'carrera',p:'Si llegan de media 3 espermatozoides al óvulo, ¿qué probabilidad hay de que no llegue ninguno?',calc:'exp(-3)',r:4.98,u:'%',pista:r`$e^{-\lambda}$.`,sol:r`$e^{-3}=4,98\ud{\%}$. Con una media de 10, baja al $0,005\ud{\%}$.`},
{nivel:'carrera',p:'Una fecundación in vitro tiene un 30 % de éxito por ciclo. ¿Qué porcentaje de parejas lo logra en tres ciclos?',calc:'1-0.7^3',r:65.7,u:'%',pista:'Calcula primero tres fracasos seguidos.',sol:r`$1-0,343=65,7\ud{\%}$, suponiendo que los ciclos son independientes, lo que no es exacto.`}],
errores:[
['Creer que el espermatozoide más rápido gana siempre','Llegan cientos a la vez, y el aparato femenino selecciona en varios puntos.'],
['Pensar que el espermatozoide aporta la mitad de la célula','Aporta el núcleo y el centriolo. Todo lo demás es del óvulo.'],
['Decir que el óvulo es pasivo','Él activa el programa, bloquea la poliespermia y dirige las primeras divisiones.']],
test:[
['base','¿Qué aporta el óvulo que no aporta el espermatozoide?',['El citoplasma, las mitocondrias y las reservas','La mitad de los cromosomas y casi todo el citoplasma','Solamente la membrana externa'],0,'El espermatozoide casi solo aporta núcleo.'],
['base','¿De quién heredas las mitocondrias?',['De ambos por igual','De tu madre','De tu padre'],1,'Las paternas se destruyen.'],
['base','¿Qué es la reacción acrosómica?',['La división del óvulo tras la fusión','El endurecimiento definitivo de la cubierta del óvulo tras la fusión','La liberación de enzimas que abren paso por la cubierta'],2,'Ocurre al contactar con la zona pelúcida.'],
['intermedio','¿Por qué hay que impedir que entren dos espermatozoides?',['Porque el embrión tendría tres juegos de cromosomas','Porque el óvulo se quedaría sin mitocondrias ni reservas propias','Porque nacerían gemelos siempre'],0,'No sería viable.'],
['intermedio','¿Qué dispara la oleada de calcio?',['El endurecimiento de la cubierta y el arranque del programa','La división inmediata del óvulo en dos células del mismo tamaño','La entrada de más espermatozoides'],0,'En mamíferos oscila durante horas.'],
['intermedio','¿Qué relación hay entre testículos y competencia espermática?',['Ninguna conocida','Son mayores en proporción donde hay más competencia','Son menores donde las hembras se aparean con varios machos'],1,'Chimpancé frente a gorila.'],
['carrera','¿Qué es la transición maternocigótica?',['La fusión de los dos núcleos','El momento en que el embrión empieza a usar sus propios genes','El paso del embrión desde la trompa hasta la pared del útero materno'],1,'Antes funciona con ARN materno.'],
['carrera','¿Por qué no hay partenogénesis natural en mamíferos?',['Porque el óvulo no puede dividirse solo sin el centriolo del espermatozoide','Porque falta el centriolo paterno','Por la impronta genómica, que exige copias de los dos progenitores'],2,'Ciertos genes solo se expresan desde una de ellas.'],
['carrera','¿Por qué pesa tanto la edad materna?',['Porque el óvulo lleva décadas detenido y su maquinaria se deteriora','Porque se acaban los espermatozoides','Porque la impronta genómica del óvulo desaparece poco a poco con los años'],0,'Aumentan las no disyunciones.']],
resumen:['El óvulo aporta casi todo y el espermatozoide, el núcleo y el centriolo.','La fecundación incluye reconocimiento, fusión y activación.','Dos bloqueos impiden que entre un segundo espermatozoide.','El embrión funciona con instrucciones maternas durante sus primeras divisiones.'],
fuentes:[BIO('43.2','Fertilization','43-2-fertilization'),BIO('43.6','Fertilization and Early Embryonic Development','43-6-fertilization-and-early-embryonic-development'),ANA('28.1','Fertilization','28-1-fertilization')]
})

ampliar('B10.02',{
minutos:50,
pregunta:'¿Cómo pasa una bola de células a tener dentro y fuera?',
clave:r`Doblándose. Tras la fecundación, el cigoto se divide muchas veces sin crecer: al final hay una esfera hueca. Entonces una parte de la pared se mete hacia dentro y, de golpe, el embrión tiene dos capas, un interior y un exterior. Es la **gastrulación**, y el embriólogo Lewis Wolpert dijo que no es el nacimiento, ni la boda, ni la muerte: el momento más importante de tu vida es la gastrulación.`,
objetivos:['Describir la segmentación y sus tipos.','Explicar la gastrulación y las tres capas.','Relacionar cada capa con los órganos que forma.','Calcular tamaños, tiempos y divisiones del embrión temprano.'],
requiere:['B10.01'],
abre:['B10.03','B10.05'],
matematicas:[
{t:'Dividirse sin crecer',p:[
r`Si una esfera de volumen $V$ se parte en $2^n$ células iguales, cada una tiene $\frac{V}{2^n}$ y su radio es $\frac{r}{2^{n/3}}$.`]},
{nivel:'intermedio',t:'Superficie total que crece',p:[
r`Al dividir una esfera en $N$ esferas iguales, la superficie total se multiplica por $N^{1/3}$. Con $N=64$, por $4$.`]}],
niveles:{
base:[
{t:'Dividirse deprisa y sin comer',p:[
{pasos:[
['Segmentación','El cigoto se divide cada pocas horas. Las células, llamadas blastómeros, son cada vez más pequeñas.'],
['Mórula','Una bola maciza de unas 16 a 32 células.'],
['Blástula','Una esfera hueca con una cavidad dentro. En mamíferos se llama blastocisto.'],
['Implantación','En mamíferos, el blastocisto se pega a la pared del útero hacia el sexto o séptimo día.']]},
'El embrión no crece en esta fase: el mismo volumen se reparte entre más células. Un cigoto humano mide unos 120 μm, y una blástula de cien células, casi lo mismo.',
'La cantidad de vitelo cambia la forma de dividirse: un huevo de rana, con bastante, se divide de forma desigual; uno de ave, con muchísimo, solo se divide en un disco sobre la yema.']},
{t:'Tres capas y todo lo demás',p:[
{tabla:{cab:['Capa','Qué forma'],filas:[['Ectodermo','Piel, pelo, uñas, sistema nervioso, ojo'],['Mesodermo','Músculos, huesos, sangre, corazón, riñón, gónadas'],['Endodermo','Revestimiento del tubo digestivo, pulmón, hígado, páncreas, tiroides']]}},
'La regla útil: lo que toca el exterior y lo que piensa viene del ectodermo; lo que se mueve y lo que bombea, del mesodermo; lo que digiere y lo que secreta, del endodermo.',
'Los cnidarios tienen solo dos capas. La tercera, el mesodermo, aparece con los bilaterales y es la que permite músculos y órganos internos de verdad ([[B09.01]]).']}],
intermedio:[
{t:'Cómo se dobla un embrión',p:[
{tabla:{cab:['Movimiento','Qué hace'],filas:[['Invaginación','Una zona se hunde, como un dedo en un globo'],['Involución','Una capa rueda hacia dentro por el borde'],['Ingresión','Células sueltas se meten una a una'],['Epibolia','Una capa se extiende y cubre a las demás'],['Delaminación','Una capa se separa en dos']]}},
{figura:esquema({alto:190,titulo:'Gastrulación por invaginación',piezas:[['circulo',110,95,58],['texto',110,175,'blástula'],['flecha',185,95,235,95,''],['circulo',320,95,58],['trazo','M320 153c0 -30 0 -40 0 -55',{relleno:'none'}],['linea',305,150,312,105],['linea',335,150,328,105],['texto',320,175,'gástrula'],['texto',420,120,'blastoporo'],['flecha',400,130,345,148,'']]}),pie:'El hueco que se forma al hundirse será el tubo digestivo, y la abertura, la boca o el ano según el grupo.'},
'En mamíferos y aves el embrión es un disco plano, y la gastrulación ocurre a lo largo de una hendidura, la **línea primitiva**, por la que las células se meten hacia dentro.']},
{t:'Dos de una, y no más',p:[
'En humanos, la masa celular interna del blastocisto puede partirse y dar **gemelos idénticos**, con la misma dotación genética. Si la separación ocurre pronto, cada uno tiene su placenta; si es más tardía, la comparten; si es muy tardía, quedan unidos.',
'Los **gemelos no idénticos** son otra cosa: dos óvulos fecundados por dos espermatozoides, tan parecidos como dos hermanos cualesquiera.',
'A partir de los 14 días aparece la línea primitiva y ya no puede haber más gemelación. Ese hecho se usa en muchos países como límite legal para la investigación con embriones.']}],
carrera:[
{t:'Una bola que se organiza sola',p:[
r`Antes de gastrular hay que decidir qué célula hace qué. En el blastocisto de mamífero, la posición manda: las células de fuera sienten que tienen una cara libre y activan un programa que las hace trofoblasto, y las de dentro permanecen pluripotentes. La vía Hippo, sensible a la forma y al contacto, traduce la posición en destino.`,
r`En 2014 y después, varios grupos lograron que células madre de ratón y humanas se organicen solas en estructuras que imitan las fases tempranas: gastruloides y blastoides. Rompen con la idea de que hace falta la madre para dar instrucciones: buena parte del patrón surge de la interacción entre las propias células.`]},
{t:'Empujar y tirar',p:[
r`La gastrulación es mecánica. Las células cambian de forma contrayendo un anillo de actina y miosina en una de sus caras, lo que las convierte en cuñas; un conjunto de cuñas dobla una lámina. El modelo más estudiado es el surco ventral de la mosca, donde la contracción es pulsátil y está acoplada entre células vecinas.`,
{f:r`\tau\sim\frac{\eta L}{\sigma}`},
r`Las mediciones de fuerzas con gotas magnéticas y con pinzas ópticas dan tensiones del orden de nanonewtons por micrómetro, y viscosidades que hacen que el tejido fluya como un líquido muy espeso en minutos u horas.`]},
{t:'Lo que se conserva y lo que cambia',p:[
r`La gastrulación ocurre en todos los animales con más de dos capas y es el momento de mayor parecido entre embriones de grupos muy distintos. Karl Ernst von Baer observó en el siglo XIX que los rasgos generales de un grupo aparecen antes que los particulares, y que los embriones tempranos de vertebrados se parecen más entre sí que los adultos.`,
r`La versión popular, el dibujo de Ernst Haeckel con embriones casi idénticos y el lema de que la ontogenia recapitula la filogenia, exageró los parecidos y es incorrecta: un embrión humano no pasa por una fase de pez adulto. Pero la observación de fondo, que hay una fase media muy conservada llamada el **cuello de botella filotípico**, se sostiene con datos de expresión génica.`]}]},
formulas:[
{n:'Tamaño de los blastómeros',f:r`r_n=\frac{r_0}{2^{n/3}}`,d:'Tras n divisiones sin crecimiento.'},
{n:'Superficie total',f:r`S=S_0\,N^{1/3}`,d:'Al repartir el mismo volumen en N células.'},
{n:'Células tras n divisiones',f:r`N=2^n`,d:'Si todas se dividen a la vez.'}],
ejemplo:{t:'Repartir sin crecer',p:[
r`Un cigoto de $120\ud{μm}$ de diámetro se divide 6 veces sin crecer. ¿Cuántas células hay, cuánto mide cada una y cuánto ha cambiado la superficie total?`,
{pasos:[
['Células',r`$2^6=64$.`],
['Diámetro',r`$\frac{120}{64^{1/3}}=\frac{120}{4}=30\ud{μm}$.`],
['Superficie total',r`Se multiplica por $64^{1/3}=4$.`],
['Sentido','Más superficie por el mismo volumen: cada célula intercambia mejor con el medio, y la relación entre núcleo y citoplasma vuelve a lo normal.']]}],
fin:['El cigoto tiene un citoplasma enorme para un solo núcleo. La segmentación corrige esa desproporción sin que el embrión tenga que alimentarse todavía.'],
comprueba:[['2^6',64,''],['120/(64^(1/3))',30,''],['64^(1/3)',4,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántas células hay tras 8 divisiones sincrónicas?',calc:'2^8',r:256,u:'',pista:r`$2^n$.`,sol:r`$256$ células.`},
{nivel:'base',p:'El blastocisto se implanta el día 7 y la línea primitiva aparece el 14. ¿Cuántos días pasan?',calc:'14-7',r:7,u:'',pista:'Resta.',sol:r`$7$ días.`},
{nivel:'intermedio',p:'Un cigoto de 120 μm se divide 9 veces. ¿Cuántos μm mide cada célula?',calc:'120/(2^9)^(1/3)',r:15,u:'',pista:r`Divide entre $2^{n/3}$.`,sol:r`$\frac{120}{8}=15\ud{μm}$, ya del tamaño de una célula corriente.`},
{nivel:'intermedio',p:'Si el embrión se divide cada 18 horas, ¿cuántas horas tarda en llegar a 32 células?',calc:'18*5',r:90,u:'',pista:'Cuenta las divisiones necesarias.',sol:r`$2^5=32$: cinco divisiones, $90$ horas, casi cuatro días.`},
{nivel:'carrera',p:'¿Por cuánto se multiplica la superficie total al pasar de 1 a 1000 células con el mismo volumen?',calc:'1000^(1/3)',r:10,u:'',pista:r`$N^{1/3}$.`,sol:r`Por $10$.`},
{nivel:'carrera',p:'Un gemelo idéntico surge en el 0,4 % de los embarazos y los no idénticos en el 1,2 %. ¿Qué porcentaje de los embarazos gemelares son idénticos?',calc:'0.4/1.6',r:25,u:'%',pista:'Divide entre el total de gemelares.',sol:r`$25\ud{\%}$. La tasa de idénticos es casi igual en todo el mundo; la de no idénticos varía mucho.`}],
errores:[
['Creer que el embrión crece durante la segmentación','Se divide sin crecer: el volumen total apenas cambia.'],
['Pensar que los gemelos no idénticos comparten todos sus genes','Son hermanos corrientes nacidos a la vez.'],
['Tomar por buena la recapitulación de Haeckel','Los embriones tempranos se parecen, pero no repiten formas adultas de otros grupos.']],
test:[
['base','¿Qué es la mórula?',['Una bola maciza de pocas decenas de células','Una esfera hueca con una cavidad, ya implantada en el útero','El óvulo antes de ser fecundado'],0,'Después viene la blástula.'],
['base','¿Qué capa forma el sistema nervioso?',['El mesodermo','El endodermo','El ectodermo'],2,'Lo mismo que la piel.'],
['base','¿Qué capa forma los músculos y los huesos?',['El mesodermo','El ectodermo','El endodermo'],0,'También el corazón y la sangre.'],
['intermedio','¿Qué es la gastrulación?',['La implantación del embrión en la pared del útero materno','El plegamiento que crea las capas embrionarias','La primera división del cigoto'],1,'Aparecen interior y exterior.'],
['intermedio','¿Qué es la línea primitiva?',['La hendidura por la que entran las células en aves y mamíferos','El primer vaso sanguíneo del embrión','La marca que deja el espermatozoide al atravesar la cubierta del óvulo'],0,'Equivale al blastoporo.'],
['intermedio','¿Por qué dejan de poder formarse gemelos idénticos pasados unos 14 días?',['Porque para entonces el embrión ya se ha implantado en el útero','Porque se acaba el ARN materno','Porque aparece la línea primitiva y el eje queda fijado'],2,'Es un límite legal en muchos países.'],
['carrera','¿Qué decide en el blastocisto si una célula será trofoblasto?',['Su posición, dentro o fuera','El cromosoma que recibió del padre','El orden en que se dividió'],0,'La vía Hippo lo traduce.'],
['carrera','¿Qué es un gastruloide?',['Un embrión clonado','Un tumor de células germinales del ovario que imita al embrión temprano','Una estructura formada por células madre que imita las fases tempranas'],2,'Se organiza sin instrucciones externas.'],
['carrera','¿Qué es el cuello de botella filotípico?',['Una fase media del desarrollo muy conservada entre especies','La fase en la que el embrión deja de crecer y empieza a diferenciarse','El momento en que se fija el sexo'],0,'Se apoya en datos de expresión génica.']],
resumen:['La segmentación divide el cigoto sin que el embrión crezca.','La gastrulación crea tres capas y el tubo digestivo.','Cada capa origina un conjunto característico de órganos.','Los embriones se parecen más en las fases medias que al principio o al final.'],
fuentes:[BIO('43.6','Fertilization and Early Embryonic Development','43-6-fertilization-and-early-embryonic-development'),ANA('28.2','Embryonic Development','28-2-embryonic-development'),BIO('43.7','Organogenesis and Vertebrate Axis Formation','43-7-organogenesis-and-vertebrate-axis-formation')]
})

ampliar('B10.03',{
minutos:55,
pregunta:'¿Cómo sabe una célula si le toca ser cabeza o ser cola?',
clave:r`Por la concentración de unas pocas sustancias. Un **morfógeno** es una molécula que se produce en un sitio, se reparte formando un gradiente y hace que cada célula responda según la cantidad que le llega. Con dos o tres gradientes cruzados se dibuja un mapa, y a partir de ahí cada región activa sus propios genes. Es información posicional, y la idea es de Lewis Wolpert.`,
objetivos:['Explicar qué es un morfógeno y un gradiente.','Describir la información posicional y el modelo de la bandera francesa.','Entender la inducción y los centros organizadores.','Calcular perfiles de concentración y umbrales.'],
requiere:['B10.02','B02.07'],
abre:['B10.04','B10.06'],
matematicas:[
{t:'Una curva que cae sola',p:[
r`Si una sustancia se produce en un borde, difunde y se degrada, su concentración cae de forma exponencial: $C=C_0e^{-x/\lambda}$, donde $\lambda$ es la distancia en que se reduce a un tercio aproximadamente.`]},
{nivel:'intermedio',t:'Difusión y degradación',p:[
r`$\lambda=\sqrt{\frac{D}{k}}$, con $D$ el coeficiente de difusión y $k$ el ritmo de degradación. Una sustancia que se degrada deprisa no llega lejos.`]}],
niveles:{
base:[
{t:'Un mapa hecho de concentraciones',p:[
'Imagina una fila de células y una fuente de morfógeno en el extremo izquierdo. Cerca hay mucho, lejos hay poco. Si las células tienen umbrales distintos, se forman bandas: donde pasa de 8 se hace una cosa, entre 3 y 8 otra, por debajo de 3 una tercera.',
{figura:grafica({x:[0,10],y:[0,10],ejeX:'posición (número de células)',ejeY:'concentración',titulo:'Un gradiente de morfógeno define tres regiones',series:[{f:x=>10*Math.exp(-x/3)},{f:()=>8,nombre:'umbral alto',raya:true},{f:()=>3,nombre:'umbral bajo',raya:true}],marcas:[{x:.7,y:8,texto:'A'},{x:3.6,y:3,texto:'B'}]}),pie:'Wolpert lo llamó el modelo de la bandera francesa: tres franjas a partir de un gradiente y dos umbrales.'},
'Un mismo morfógeno produce varios tipos de célula sin necesidad de varias señales. Lo único que hace falta es que cada célula sepa medir.']},
{t:'Una parte le dice a otra qué ser',p:[
'La **inducción** es que un grupo de células cambie el destino de otro con una señal. El experimento clásico es de 1924: Hans Spemann y Hilde Mangold trasplantaron un trocito del labio dorsal del blastoporo de un embrión de tritón a otro, y el receptor formó un segundo eje corporal completo, con su tubo neural y sus somitas, hecho sobre todo con células del huésped.',
'Ese trocito se llamó el **organizador**. Spemann recibió el Nobel en 1935; Mangold había muerto en un accidente doméstico en 1924, a los 26 años, poco después de terminar el trabajo.']}],
intermedio:[
{t:'Cómo se forma un gradiente',p:[
{pasos:[
['Producir','Un grupo de células fabrica el morfógeno.'],
['Difundir','Se mueve entre las células, o pasa de una a otra, o viaja en vesículas o por prolongaciones finas.'],
['Degradar','Se destruye a un ritmo constante en todas partes.'],
['Resultado','Un perfil estable que cae con la distancia.']]},
{tabla:{cab:['Morfógeno','Dónde actúa','Qué define'],filas:[['Bicoid','Mosca','Eje de cabeza a cola'],['Sonic hedgehog','Vertebrados','Dorsal a ventral en la médula, dedos en la mano'],['Ácido retinoico','Vertebrados','Posición a lo largo del eje, derivado de la vitamina A'],['Wnt y BMP','Casi todos','Dorsal a ventral y muchas decisiones locales']]}},
'El ácido retinoico explica por qué el exceso de vitamina A y sus derivados, como la isotretinoína para el acné, es peligroso en el embarazo: altera el mapa posicional.']},
{t:'Que el mapa salga igual siempre',p:[
'Un gradiente por sí solo es ruidoso: la cantidad de morfógeno varía entre embriones. Aun así, las bandas salen en el sitio correcto con una precisión de una célula. Los mecanismos conocidos para lograrlo son varios: comparar dos gradientes opuestos, añadir inhibidores que afinan el borde, y redes de genes que se refuerzan entre sí y convierten una diferencia pequeña en una decisión tajante.',
'Eso último es clave: la célula no mide con precisión infinita, sino que amplifica. Una vez decidido, el estado se mantiene aunque el gradiente desaparezca.']}],
carrera:[
{t:'El perfil de un gradiente',p:[
{f:r`D\frac{\partial^2C}{\partial x^2}-kC=0\ \Rightarrow\ C=C_0e^{-x/\lambda},\quad \lambda=\sqrt{\frac Dk}`},
r`En el embrión de mosca, el gradiente de Bicoid tiene $\lambda\approx100\ud{μm}$, sobre un huevo de $500\ud{μm}$: cubre todo el eje. Las medidas de Thomas Gregor y colaboradores en 2007 mostraron que el perfil es reproducible entre embriones con un error del $10\ud{\%}$, y que las células leen la posición con precisión de una anchura celular.`,
r`Ese trabajo planteó un problema físico interesante: el ruido de contar moléculas impone un límite, y el sistema opera muy cerca de él. No se puede hacer mucho mejor con esa química.`]},
{t:'Dibujar sin gradiente',p:[
r`No todos los patrones vienen de un gradiente. Alan Turing propuso en 1952 que dos sustancias que difunden a distinta velocidad, una que se activa a sí misma y otra que la inhibe y difunde más deprisa, generan manchas o rayas espontáneamente a partir de un medio uniforme.`,
{f:r`\frac{\partial u}{\partial t}=D_u\nabla^2u+f(u,v),\qquad \frac{\partial v}{\partial t}=D_v\nabla^2v+g(u,v)`},
r`Durante décadas fue una idea elegante sin caso confirmado. Hoy se acepta para la disposición de los folículos del pelo, las crestas del paladar, el patrón de los dedos y las rayas del pez cebra, donde se ha visto el sistema funcionar al alterar sus piezas.`]},
{t:'El reloj y el frente',p:[
r`Los **somitas**, los bloques que darán vértebras y músculos, se forman uno tras otro a intervalos regulares: cada $90$ minutos en el pollo, cada $120$ en el ratón, cada $5$ horas en el humano. El mecanismo combina un oscilador genético en cada célula con un frente que avanza por el embrión: cuando el frente pasa, el estado del reloj en ese instante queda fijado como un somita.`,
r`Se ve directamente: las oscilaciones de genes de la vía Notch se propagan como ondas hacia la cola. En 2020 y 2022 se reprodujo el reloj con células madre humanas en cultivo, y su periodo resultó ser el esperado.`,
r`El número de vértebras de una especie depende de cuántos ciclos caben antes de que el embrión deje de alargarse. Una serpiente tiene cientos: su reloj va más deprisa respecto al crecimiento.`]}]},
formulas:[
{n:'Gradiente estacionario',f:r`C=C_0e^{-x/\lambda}`,d:'Producción en un borde, difusión y degradación.'},
{n:'Longitud característica',f:r`\lambda=\sqrt{\frac Dk}`,d:'Cuanto más rápida la degradación, más corto el alcance.'},
{n:'Posición de un umbral',f:r`x=\lambda\ln\frac{C_0}{C_u}`,d:'Dónde cae el límite entre dos regiones.'},
{n:'Somitas formados',f:r`n=\frac{t}{T}`,d:'Tiempo de alargamiento entre periodo del reloj.'}],
ejemplo:{t:'¿Dónde cae la frontera?',p:[
r`Un morfógeno se produce en $x=0$ con $C_0=100$ unidades, difunde con $D=1\ud{μm^2/s}$ y se degrada con $k=10^{-4}\ud{s^{-1}}$. Un gen se activa por encima de $20$. ¿Dónde está el límite? ¿Y si la madre produce la mitad?`,
{pasos:[
['Alcance',r`$\lambda=\sqrt{\frac{1}{10^{-4}}}=100\ud{μm}$.`],
['Límite',r`$x=100\ln\frac{100}{20}=100\cdot1,609=161\ud{μm}$.`],
['Con la mitad',r`$x=100\ln\frac{50}{20}=91,6\ud{μm}$.`],
['Desplazamiento',r`$69\ud{μm}$: el patrón se mueve mucho si la fuente cambia.`]]}],
fin:['Por eso los embriones reales no dependen de un solo gradiente: comparan dos señales opuestas, y así el límite depende del cociente, que es mucho más estable que cada valor por separado.'],
comprueba:[['sqrt(1[μm^2/s]/(1e-4[1/s]))',100,'μm'],['100*ln(100/20)',160.9,''],['100*ln(100/20)-100*ln(50/20)',69.3,'']]},
ejercicios:[
{nivel:'base',p:'Un morfógeno cae a la mitad cada 50 μm. ¿Qué fracción queda a 200 μm?',calc:'0.5^4',r:6.25,u:'%',pista:'Son cuatro mitades.',sol:r`$6,25\ud{\%}$.`},
{nivel:'base',p:'El reloj de los somitas tarda 90 minutos en el pollo. ¿Cuántos somitas se forman en 30 horas?',calc:'30[h]/(90[min])',r:20,u:'',pista:'Divide.',sol:r`$20$ somitas.`},
{nivel:'intermedio',p:'Con D = 4 μm²/s y k = 10⁻⁴ s⁻¹, ¿cuánto vale λ, en μm?',calc:'sqrt(4[μm^2/s]/(1e-4[1/s]))',r:200,u:'μm',pista:r`$\sqrt{D/k}$.`,sol:r`$\sqrt{40\,000}=200\ud{μm}$.`},
{nivel:'intermedio',p:'Con C₀ = 80, λ = 60 μm y un umbral de 10, ¿a cuántos μm está la frontera?',calc:'60*ln(80/10)',r:124.8,u:'',pista:r`$\lambda\ln\frac{C_0}{C_u}$.`,sol:r`$60\cdot2,079=124,8\ud{μm}$.`},
{nivel:'carrera',p:'Un embrión humano forma un somita cada 5 horas. ¿Cuántos días tarda en formar 33 pares?',calc:'33*5[h]/(24[h])',r:6.88,u:'',pista:'Multiplica y pasa a días.',sol:r`$165\ud{h}=6,88$ días. Ocurre entre la tercera y la quinta semana.`},
{nivel:'carrera',p:'Si la concentración se duplica y λ es 80 μm, ¿cuántos μm se desplaza el umbral?',calc:'80*ln(2)',r:55.5,u:'',pista:r`$\lambda\ln2$.`,sol:r`$55,5\ud{μm}$. Un gradiente solo no da un patrón robusto.`}],
errores:[
['Creer que el morfógeno da órdenes distintas según la célula','Da la misma señal: lo que cambia es la cantidad y el umbral de respuesta.'],
['Pensar que el organizador construye el segundo embrión','Induce: la mayor parte del tejido nuevo sale del huésped.'],
['Confundir un gradiente con un patrón de Turing','Uno parte de una fuente; el otro surge de un medio uniforme.']],
test:[
['base','¿Qué es un morfógeno?',['Una sustancia cuya concentración indica la posición','Un gen que solo se activa en la cabeza del embrión temprano','Una célula madre del embrión temprano'],0,'Forma un gradiente.'],
['base','¿Qué es la inducción?',['Que una célula del embrión se divida mucho más deprisa que sus vecinas','Que un grupo de células cambie el destino de otro con una señal','Que el embrión se implante en el útero'],1,'El caso clásico es el organizador.'],
['base','¿Qué pasó al trasplantar el labio dorsal del blastoporo?',['El embrión receptor murió','No ocurrió nada apreciable en el embrión receptor','Se formó un segundo eje corporal'],2,'Con tejido del huésped.'],
['intermedio','¿Qué determina el alcance de un gradiente?',['La difusión y el ritmo de degradación','El número total de células que tiene el embrión','El tamaño del núcleo'],0,r`$\lambda=\sqrt{D/k}$.`],
['intermedio','¿Por qué es peligrosa la vitamina A en exceso en el embarazo?',['Porque impide la implantación del embrión','Porque su derivado es un morfógeno y altera el mapa posicional','Porque destruye las mitocondrias del óvulo y del embrión temprano'],1,'El ácido retinoico.'],
['intermedio','¿Cómo logran los embriones un patrón preciso pese al ruido?',['Contando el número total de células','Esperando a que el gradiente desaparezca antes de tomar la decisión','Comparando gradientes opuestos y amplificando con redes de genes'],2,'Una decisión tajante a partir de una diferencia pequeña.'],
['carrera','¿Qué propuso Turing en 1952?',['Que dos sustancias con difusión distinta generan patrones espontáneos','Que los embriones recapitulan durante el desarrollo la evolución de su grupo','Que los morfógenos viajan en vesículas'],0,'Hoy con casos confirmados.'],
['carrera','¿Cómo se forman los somitas?',['Todos a la vez al final de la gastrulación','Con un reloj genético y un frente que avanza','Por división sucesiva de una vértebra inicial única'],1,'Uno cada periodo del reloj.'],
['carrera','¿Qué mostró la medida del gradiente de Bicoid?',['Que el perfil del gradiente varía enormemente de un embrión a otro','Que no hay gradiente en la mosca','Que la precisión está cerca del límite físico de contar moléculas'],2,'Error de alrededor del 10 %.']],
resumen:['Un morfógeno informa de la posición por su concentración.','Con umbrales, un gradiente define varias regiones.','La inducción permite que un grupo de células organice a otro.','Relojes y patrones de Turing generan estructuras repetidas.'],
fuentes:[BIO('43.7','Organogenesis and Vertebrate Axis Formation','43-7-organogenesis-and-vertebrate-axis-formation'),ANA('28.2','Embryonic Development','28-2-embryonic-development')]
})

ampliar('B10.04',{
minutos:55,
pregunta:'¿Por qué un gen de mosca puede sustituir al de un ratón?',
clave:r`Porque el reparto del cuerpo en segmentos y el orden de esos segmentos se decide con los mismos genes en casi todos los animales. Los **genes Hox** están colocados en el cromosoma en el mismo orden en que actúan a lo largo del cuerpo, de la cabeza a la cola, y esa correspondencia se conserva desde hace más de 500 millones de años.`,
objetivos:['Explicar qué hacen los genes Hox y qué es la colinealidad.','Describir la jerarquía de genes que segmenta la mosca.','Relacionar los cambios en genes Hox con cambios evolutivos.','Calcular duplicaciones, número de genes y posiciones de expresión.'],
requiere:['B10.03','B02.07'],
abre:['B10.06','B10.10'],
matematicas:[
{t:'Duplicar un conjunto',p:[
r`Si un grupo de cuatro genes se duplica dos veces, hay $4\cdot2^2=16$ copias. Las pérdidas posteriores explican que los números reales sean algo menores.`]},
{nivel:'intermedio',t:'Identidad entre secuencias',p:[
r`Si dos proteínas de 60 aminoácidos coinciden en 55, la identidad es $\frac{55}{60}=91,7\ud{\%}$. Al azar se esperaría un $5\ud{\%}$.`]}],
niveles:{
base:[
{t:'Moscas con patas en la cabeza',p:[
'A principios del siglo XX se describieron moscas con una pata donde debía haber una antena, y moscas con cuatro alas en vez de dos. No les faltaba un órgano: tenían el órgano equivocado en el sitio correcto. Ese tipo de mutación se llama **homeótica**.',
'Los genes responsables resultaron ser factores de transcripción que dicen a cada segmento qué identidad tomar. Si falla el que dice "aquí, antena", el segmento construye lo que sabe construir por defecto, que es una pata.']},
{t:'Ordenados como el cuerpo',p:[
{figura:esquema({alto:200,titulo:'Colinealidad de los genes Hox',piezas:[
['linea',40,60,460,60],['circulo',70,60,11,{relleno:'#d33'}],['circulo',140,60,11,{relleno:'#e87'}],['circulo',210,60,11,{relleno:'#ea3'}],['circulo',280,60,11,{relleno:'#6b3'}],['circulo',350,60,11,{relleno:'#39a'}],['circulo',420,60,11,{relleno:'#63c'}],
['texto',250,35,'cromosoma'],
['trazo','M40 140h420v36H40z',{relleno:'#eee'}],
['texto',70,164,'cabeza'],['texto',420,164,'cola'],
['flecha',70,80,70,134,''],['flecha',140,80,140,134,''],['flecha',210,80,210,134,''],['flecha',280,80,280,134,''],['flecha',350,80,350,134,''],['flecha',420,80,420,134,'']]}),pie:'El orden en el cromosoma coincide con el orden a lo largo del eje del cuerpo. No se sabe del todo por qué, pero se mantiene en casi todos los animales.'},
'La mosca tiene ocho genes Hox en dos grupos. Los vertebrados tienen cuatro grupos, porque el conjunto entero se duplicó dos veces en el origen del linaje. Un ratón tiene 39 genes Hox repartidos en esos cuatro grupos.',
'Son tan parecidos que se pueden intercambiar: el gen Hox de ratón equivalente a uno de mosca, introducido en la mosca, hace el trabajo del de mosca.']}],
intermedio:[
{t:'Una cadena de mando',p:[
{pasos:[
['Genes maternos','La madre deposita ARN en el óvulo, en extremos opuestos. Bicoid marca la cabeza y Nanos la cola.'],
['Genes gap','Se activan en franjas anchas. Si falta uno, se pierden varios segmentos seguidos.'],
['Genes pair-rule','Dibujan siete bandas alternas. Si falla uno, se pierde uno de cada dos segmentos.'],
['Genes de polaridad','Definen el delante y el detrás dentro de cada segmento.'],
['Genes Hox','Dan a cada segmento su identidad: antena, pata, ala, halterio.']]},
'Cada paso refina al anterior: se pasa de un gradiente suave a bandas nítidas en unas dos horas. Christiane Nüsslein-Volhard y Eric Wieschaus encontraron estos genes revisando mutantes uno a uno y compartieron el Nobel en 1995 con Edward Lewis.',
'Las siete bandas de un gen pair-rule no salen de un patrón repetido: cada banda tiene su propio trozo de ADN regulador que responde a una combinación distinta de genes gap. El patrón repetido se construye siete veces por separado.']},
{t:'Lo que se dispara en la mano',p:[
'En la extremidad de los vertebrados hay un gradiente de Sonic hedgehog en el borde posterior. Los dedos se forman según la cantidad y el tiempo de exposición: el meñique cerca de la fuente, el pulgar lejos.',
'Al injertar ese borde en el lado opuesto de una yema de pollo aparece una mano en espejo con dedos duplicados. Es el mismo principio del organizador de Spemann, aplicado a una extremidad.']}],
carrera:[
{t:'Por qué la serpiente no tiene patas',p:[
r`Los límites de expresión de los genes Hox marcan dónde empieza el tórax, dónde las vértebras lumbares y dónde salen las extremidades. En las serpientes, el dominio torácico se extiende por casi todo el cuerpo: el resultado son cientos de vértebras iguales con costillas y ninguna señal de dónde poner patas delanteras.`,
r`Las patas traseras se perdieron por cambios en un elemento regulador lejano del gen Sonic hedgehog, llamado ZRS. En 2016 se vio que sustituir la versión de serpiente por la de ratón en un ratón devuelve actividad al gen, y que la de pitón conserva algo de función: la pérdida fue gradual.`,
r`Los cambios grandes de forma casi nunca vienen de cambiar la proteína, sino de cambiar dónde y cuándo se usa el gen. Un factor de transcripción que se usa en cien tejidos no puede cambiar sin romper noventa y nueve; un elemento regulador solo afecta a uno.`]},
{t:'Números y duplicaciones',p:[
r`El conjunto ancestral de Hox tenía del orden de siete a trece genes. En el origen de los vertebrados hubo dos rondas de duplicación completa del genoma, y en el de los peces teleósteos una tercera: el pez cebra tiene siete grupos Hox, no ocho, porque perdió uno.`,
{f:r`n_{esperado}=n_0\cdot2^{r}`},
r`Las copias de más no se quedan iguales: o se pierden, o se reparten las funciones del original, o adquieren una nueva. Esa es la materia prima de la innovación evolutiva ([[B05.06]]).`]},
{t:'Los límites de la conservación',p:[
r`El homeodominio, la parte de la proteína que se une al ADN, tiene 60 aminoácidos y es casi idéntico entre mosca y humano: la identidad pasa del $90\ud{\%}$ en los pares equivalentes. Eso complica la vida al propio gen, porque todos reconocen secuencias de ADN muy parecidas.`,
r`La especificidad real viene de con quién se asocia cada Hox y de qué elementos reguladores tiene accesibles en cada tejido. Es el mismo problema de fondo de la regulación génica: pocas piezas, muchas combinaciones ([[B02.07]]).`]}]},
formulas:[
{n:'Duplicaciones del genoma',f:r`n=n_0\cdot2^{r}`,d:'r rondas de duplicación completa.'},
{n:'Identidad de secuencia',f:r`I=\frac{\text{coincidencias}}{\text{longitud}}`,d:'Se compara con el azar, en torno al 5 % para proteínas.'},
{n:'Bandas y segmentos',f:r`n_{seg}=2\,n_{bandas}`,d:'Cada banda pair-rule cubre dos segmentos.'}],
ejemplo:{t:'Contar grupos Hox',p:[
r`La mosca tiene 8 genes Hox en un solo conjunto ancestral. Los vertebrados pasaron por dos rondas de duplicación del genoma. ¿Cuántos genes cabría esperar y cuántos tiene el ratón?`,
{pasos:[
['Esperado',r`$8\cdot2^2=32$ en cuatro grupos de ocho.`],
['Real',r`$39$ en cuatro grupos: el ratón tiene más, porque los conjuntos no eran idénticos y hubo duplicaciones locales.`],
['Por grupo',r`$\frac{39}{4}=9,75$ de media, entre 9 y 11 según el grupo.`],
['Lectura','La cuenta da el orden de magnitud, no el número exacto: cada grupo perdió y ganó piezas por su cuenta.']]}],
fin:['El pez cebra, con una ronda más de duplicación, tiene 7 grupos y 48 genes Hox: más copias y más pérdidas.'],
comprueba:[['8*2^2',32,''],['39/4',9.75,''],['48/7',6.86,'']]},
ejercicios:[
{nivel:'base',p:'Si un gen pair-rule dibuja 7 bandas y cada una cubre 2 segmentos, ¿cuántos segmentos marca?',calc:'7*2',r:14,u:'',pista:'Multiplica.',sol:r`$14$ segmentos, los de la mosca.`},
{nivel:'base',p:'El ratón tiene 39 genes Hox en 4 grupos. ¿Cuántos hay de media por grupo?',calc:'39/4',r:9.75,u:'',pista:'Divide.',sol:r`$9,75$.`},
{nivel:'intermedio',p:'Dos homeodominios de 60 aminoácidos coinciden en 56. ¿Qué porcentaje de identidad tienen?',calc:'56/60',r:93.3,u:'%',pista:'Divide las coincidencias entre el total.',sol:r`$93,3\ud{\%}$, frente al $5\ud{\%}$ esperado al azar.`},
{nivel:'intermedio',p:'Un conjunto de 13 genes pasa por 3 rondas de duplicación completa. ¿Cuántas copias cabría esperar?',calc:'13*2^3',r:104,u:'',pista:r`$n_0\cdot2^r$.`,sol:r`$104$. El pez cebra tiene 48: perdió más de la mitad.`},
{nivel:'carrera',p:'Una pitón tiene 315 vértebras y un ratón 65. ¿Cuántas veces más tiene la pitón?',calc:'315/65',r:4.85,u:'',pista:'Divide.',sol:r`$4,85$ veces. El dominio torácico ocupa casi todo el eje.`},
{nivel:'carrera',p:'De 32 copias esperadas quedan 39 reales en el ratón. ¿Qué porcentaje de más hay?',calc:'39/32-1',r:21.9,u:'%',pista:'Compara con lo esperado.',sol:r`Un $21,9\ud{\%}$ más: hubo duplicaciones locales además de las del genoma entero.`}],
errores:[
['Creer que un gen Hox construye una pata','Dice qué identidad toma el segmento; quien construye son los genes de abajo.'],
['Pensar que la colinealidad es una casualidad de la mosca','Se conserva en casi todos los animales bilaterales.'],
['Suponer que los cambios de forma vienen de cambiar las proteínas','Casi siempre vienen de cambiar dónde y cuándo se usan.']],
test:[
['base','¿Qué es una mutación homeótica?',['La que elimina por completo un segmento del cuerpo del animal','La que pone un órgano correcto en un sitio equivocado','La que duplica el genoma entero'],1,'Una pata donde iba una antena.'],
['base','¿Qué quiere decir colinealidad en los genes Hox?',['Que su orden en el cromosoma coincide con su orden en el cuerpo','Que se expresan todos a la vez','Que están en el mismo cromosoma que los genes gap y los pair-rule'],0,'De la cabeza a la cola.'],
['base','¿Cuántos grupos de genes Hox tienen los vertebrados?',['Uno solo, como la mosca','Dos','Cuatro'],2,'Por dos duplicaciones del genoma.'],
['intermedio','¿Qué pasa si falta un gen gap?',['Se pierden varios segmentos seguidos','Se pierde uno de cada dos segmentos del cuerpo','Se invierte el eje del cuerpo'],0,'Actúan en franjas anchas.'],
['intermedio','¿Cómo se forman las siete bandas de un gen pair-rule?',['Con un único regulador que se repite siete veces','Cada banda tiene su propio trozo regulador','Por difusión de una sustancia desde la cola'],1,'Responden a combinaciones distintas de genes gap.'],
['intermedio','¿Qué hace el gradiente de Sonic hedgehog en la extremidad?',['Detiene el crecimiento del hueso de la extremidad','Cierra el tubo neural','Define qué dedo se forma en cada posición'],2,'El injerto da dedos en espejo.'],
['carrera','¿Por qué no tiene patas una serpiente?',['Porque perdió todos los genes Hox del extremo posterior del conjunto y no forma mesodermo','Porque su dominio torácico cubre casi todo el eje y su regulador ZRS está dañado','Porque no forma mesodermo'],1,'La pérdida fue gradual.'],
['carrera','¿Por qué los cambios evolutivos grandes afectan más a la regulación que a la proteína?',['Porque un regulador afecta a un solo tejido y la proteína a todos','Porque los elementos reguladores mutan mucho más deprisa que los genes','Porque las proteínas no pueden cambiar'],0,'Cambiar la proteína rompería todos sus usos.'],
['carrera','¿Qué pasó con las copias extra tras las duplicaciones?',['Se conservaron todas iguales, con la misma función que tenía el gen original del que salieron','Se perdieron todas menos una','Unas se perdieron, otras se repartieron funciones y alguna adquirió una nueva'],2,'Es la materia prima de la innovación.']],
resumen:['Los genes Hox asignan identidad a cada región del eje.','Su orden en el cromosoma refleja su orden en el cuerpo.','Una jerarquía de genes convierte un gradiente en segmentos nítidos.','Los cambios de forma suelen venir de la regulación, no de la proteína.'],
fuentes:[BIO('43.7','Organogenesis and Vertebrate Axis Formation','43-7-organogenesis-and-vertebrate-axis-formation'),wiki('Gen Hox','Gen_Hox')]
})

ampliar('B10.05',{
minutos:50,
pregunta:'¿Cómo se hace un tubo a partir de una lámina plana?',
clave:r`Doblándola por el centro y pegando los bordes. El sistema nervioso empieza así: una franja de ectodermo se engrosa, se hunde en canal y se cierra formando un tubo que quedará por debajo de la piel. De ese tubo salen el cerebro y la médula. Y del borde donde se pega nacen unas células que se van de viaje por todo el cuerpo: la **cresta neural**.`,
objetivos:['Describir la neurulación paso a paso.','Explicar el papel de la notocorda en la inducción neural.','Enumerar los derivados de la cresta neural.','Calcular tiempos, riesgos y dimensiones del tubo neural.'],
requiere:['B10.03'],
abre:['B10.06','B12.01'],
matematicas:[
{t:'De lámina a tubo',p:[
r`Una franja de anchura $a$ que se cierra en un tubo da un radio $r=\frac{a}{2\pi}$. Una franja de $600\ud{μm}$ da un tubo de unos $95\ud{μm}$ de radio.`]},
{nivel:'intermedio',t:'Riesgo relativo',p:[
r`Si un tratamiento baja la incidencia de $1,5$ por mil a $0,5$ por mil, la reducción relativa es $\frac{1,5-0,5}{1,5}=67\ud{\%}$.`]}],
niveles:{
base:[
{t:'El tubo',p:[
{pasos:[
['Placa neural','El ectodermo de la línea media dorsal se engrosa y forma una franja alargada.'],
['Surco','Los bordes se elevan y el centro se hunde: aparece un canal.'],
['Cierre','Los bordes se tocan y se fusionan, de la mitad hacia los dos extremos.'],
['Separación','El tubo queda por debajo, y la piel se cierra encima.'],
['Regiones','El extremo anterior se ensancha en tres vesículas que darán el cerebro; el resto es la médula.']]},
'En humanos, el tubo se cierra entre los días 21 y 28 tras la fecundación, cuando muchas mujeres aún no saben que están embarazadas. Por eso se recomienda tomar ácido fólico antes de buscar el embarazo, no al confirmarlo.']},
{t:'Cuando no cierra',p:[
{tabla:{cab:['Dónde falla','Qué resulta'],filas:[['Extremo anterior','Anencefalia: falta gran parte del cerebro, incompatible con la vida'],['Zona lumbar','Espina bífida, de leve a grave según cuánto quede expuesto'],['Cierre completo','Desarrollo normal del sistema nervioso']]}},
'La suplementación con ácido fólico reduce estos defectos en torno a dos tercios. Varios países añaden ácido fólico a la harina por ley, y allí la incidencia ha bajado de forma medible.']}],
intermedio:[
{t:'Quién induce a quién',p:[
'Debajo de la placa neural hay una varilla de mesodermo, la **notocorda**. Es ella la que induce al ectodermo a hacerse neural, y sigue enviando señales después para decidir qué parte del tubo es ventral y cuál dorsal.',
'El mecanismo tiene un giro inesperado: el ectodermo se haría neural por defecto, pero unas proteínas de la familia BMP se lo impiden. La notocorda y el organizador secretan inhibidores de BMP, como noggin y cordina, y liberan el programa. Inducir, en este caso, es quitar un freno.',
'La notocorda luego desaparece casi por completo: en el adulto solo quedan los núcleos pulposos de los discos intervertebrales.']},
{t:'Las células que se van',p:[
'La cresta neural se forma en el borde donde la placa se encuentra con la piel. Sus células pierden adhesión, se sueltan y migran por rutas definidas hasta sitios muy lejanos.',
{tabla:{cab:['Derivado','Dónde acaba'],filas:[['Neuronas y glía del sistema nervioso periférico','Ganglios y nervios'],['Melanocitos','Piel y pelo'],['Huesos y cartílagos de la cara','Cráneo facial y mandíbula'],['Médula suprarrenal','Sobre el riñón'],['Tabique de salida del corazón','Separa aorta y pulmonar'],['Dentina del diente','Diente']]}},
'La lista es tan variada que a la cresta neural se la ha llamado la cuarta capa embrionaria. Una parte de lo que hace a un vertebrado reconocible, la cara con mandíbulas y órganos de los sentidos, sale de ahí.']}],
carrera:[
{t:'La mecánica del cierre',p:[
r`El cierre combina tres fuerzas: la constricción apical de las células de la placa, que las convierte en cuñas; la extensión convergente, por la que las células se intercalan y alargan el eje estrechando la franja; y el empuje del ectodermo lateral hacia la línea media.`,
{f:r`r=\frac{a}{2\pi}`},
r`En ratón el tubo se cierra en varios puntos a la vez, y las zonas entre ellos se llaman neuroporos. En humanos se discute si hay dos o más puntos de inicio, pero el orden general es el mismo. Los defectos se concentran en los extremos, que son los últimos en cerrarse.`]},
{t:'Del viaje al tumor',p:[
r`La cresta neural hace lo mismo que hace una célula cancerosa al metastatizar: pierde adhesión, cambia de forma y migra. El proceso se llama transición epiteliomesenquimatosa, y los genes que la gobiernan, como Snail y Twist, reaparecen en tumores agresivos.`,
r`Los fallos del desarrollo de la cresta neural forman un grupo de enfermedades, las neurocristopatías: el síndrome de Waardenburg, con mechón blanco y sordera; la enfermedad de Hirschsprung, con ausencia de ganglios en el intestino; y el neuroblastoma, un tumor infantil derivado de esas células.`]},
{t:'Una idea con consecuencias',p:[
r`El ácido fólico participa en la síntesis de bases nitrogenadas y en la metilación ([[B03.05]]). Un tejido que se divide muy deprisa es el primero en notar su falta. Los ensayos de los años noventa mostraron reducciones del $70\ud{\%}$ en embarazos de riesgo con $4\ud{mg}$ diarios, y en torno a un $30$ a $40\ud{\%}$ en población general con dosis de $0,4\ud{mg}$.`,
r`Esa diferencia importa: la cifra grande es para mujeres que ya habían tenido un hijo afectado. Tomar diez veces la dosis sin ese antecedente no multiplica el beneficio.`,
r`Es uno de los ejemplos más claros de prevención basada en entender un mecanismo del desarrollo, y también de sus límites: el fólico reduce el riesgo, no lo anula.`]}]},
formulas:[
{n:'Radio del tubo',f:r`r=\frac{a}{2\pi}`,d:'A partir de la anchura de la franja que se cierra.'},
{n:'Reducción relativa',f:r`RRR=\frac{I_0-I_1}{I_0}`,d:'Comparación de incidencias con y sin intervención.'},
{n:'Casos evitados',f:r`N=I_0\cdot RRR\cdot n`,d:'En una población de n embarazos.'}],
ejemplo:{t:'Harina con fólico',p:[
r`En un país con $400\,000$ nacimientos al año, la incidencia de defectos del tubo neural era de $1,2$ por mil. Tras añadir ácido fólico a la harina baja a $0,7$ por mil. ¿Cuántos casos se evitan al año y qué reducción relativa es?`,
{pasos:[
['Antes',r`$400\,000\cdot1,2\cdot10^{-3}=480$ casos.`],
['Después',r`$400\,000\cdot0,7\cdot10^{-3}=280$ casos.`],
['Evitados',r`$200$ al año.`],
['Reducción',r`$\frac{0,5}{1,2}=41,7\ud{\%}$.`]]}],
fin:['La reducción observada en programas reales está entre el 25 y el 50 %, menor que en los ensayos porque la dosis que llega por la harina es pequeña y no todo el mundo come pan.'],
comprueba:[['400000*1.2e-3',480,''],['400000*1.2e-3-400000*0.7e-3',200,''],['0.5/1.2',41.7,'%']]},
ejercicios:[
{nivel:'base',p:'El tubo neural se cierra entre el día 21 y el 28. ¿Cuántos días dura el proceso?',calc:'28-21',r:7,u:'',pista:'Resta.',sol:r`$7$ días, durante la cuarta semana.`},
{nivel:'base',p:'Si la incidencia es de 1 por mil y nacen 350 000 niños al año, ¿cuántos casos hay?',calc:'350000*1e-3',r:350,u:'',pista:'Multiplica por la tasa.',sol:r`$350$ casos al año.`},
{nivel:'intermedio',p:'Una franja neural mide 600 μm de anchura. ¿Qué radio, en μm, tendrá el tubo?',calc:'600[μm]/(2*3.1416)',r:95.5,u:'μm',pista:r`$\frac{a}{2\pi}$.`,sol:r`$95,5\ud{μm}$ de radio, algo menos de $200$ de diámetro.`},
{nivel:'intermedio',p:'La incidencia baja de 1,5 a 0,5 por mil. ¿Qué reducción relativa supone?',calc:'1-0.5/1.5',r:66.7,u:'%',pista:'Compara con la incidencia inicial.',sol:r`$66,7\ud{\%}$, la cifra de los ensayos en embarazos de riesgo.`},
{nivel:'carrera',p:'Con 0,4 mg diarios durante los 90 días previos al embarazo, ¿cuántos mg se toman en total?',calc:'0.4[mg]*90',r:36,u:'mg',pista:'Multiplica.',sol:r`$36\ud{mg}$. La recomendación es empezar al menos un mes antes.`},
{nivel:'carrera',p:'Si el 60 % de la población consume la harina enriquecida y la reducción en quien la toma es del 50 %, ¿qué reducción se mide en el total?',calc:'0.6*0.5',r:30,u:'%',pista:'Multiplica cobertura por eficacia.',sol:r`$30\ud{\%}$, coherente con lo observado en los programas reales.`}],
errores:[
['Creer que la piel se forma a partir del tubo neural','Ambos vienen del ectodermo, pero el tubo se separa y queda debajo.'],
['Pensar que el ácido fólico sirve tomado al saber del embarazo','El tubo se cierra en la cuarta semana: hay que tomarlo antes.'],
['Olvidar que la cresta neural forma la cara','Buena parte del esqueleto facial sale de ella.']],
test:[
['base','¿De qué capa sale el tubo neural?',['Del ectodermo','Del mesodermo','Del endodermo'],0,'La misma que la piel.'],
['base','¿Cuándo se cierra el tubo neural en humanos?',['Durante el tercer mes','Entre los días 21 y 28','En la segunda mitad del embarazo'],1,'Muchas mujeres aún no lo saben.'],
['base','¿Qué forma el extremo anterior del tubo?',['El corazón','La médula espinal','El cerebro'],2,'Se ensancha en tres vesículas.'],
['intermedio','¿Qué hace la notocorda?',['Cierra mecánicamente el tubo empujando desde los bordes de la placa','Induce el tejido neural y organiza su eje dorsoventral','Forma las vértebras'],1,'Luego casi desaparece.'],
['intermedio','¿Cómo induce el tejido neural?',['Quitando un freno: inhibe a las proteínas BMP','Aportando células al tubo','Aumentando la división celular'],0,'El ectodermo sería neural por defecto.'],
['intermedio','¿Cuál de estos sale de la cresta neural?',['El hígado y el páncreas del embrión','El riñón','Los melanocitos de la piel'],2,'También huesos de la cara y médula suprarrenal.'],
['carrera','¿Qué es la extensión convergente?',['El cierre de los neuroporos al final del proceso','El engrosamiento de la placa neural antes de que se forme el surco dorsal','La intercalación de células que alarga el eje y estrecha la franja'],2,'Una de las fuerzas del cierre.'],
['carrera','¿Qué comparten la cresta neural y la metástasis?',['Ambas pierden adhesión y migran, con los mismos genes','Ambas forman melanocitos que acaban repartidos por toda la piel','Ambas ocurren solo en el embrión'],0,'Snail y Twist.'],
['carrera','¿Por qué la reducción medida con harina enriquecida es menor que en los ensayos?',['Porque el fólico caduca en la harina','Porque la dosis es menor y la cobertura es parcial','Porque los ensayos estaban mal diseñados'],1,'Cobertura por eficacia.']],
resumen:['La placa neural se pliega y se cierra en un tubo entre los días 21 y 28.','La notocorda induce el tejido neural inhibiendo a las BMP.','La cresta neural migra y forma cara, pigmento y nervios periféricos.','El ácido fólico previo al embarazo reduce los defectos de cierre.'],
fuentes:[ANA('28.2','Embryonic Development','28-2-embryonic-development'),wiki('Neurulación','Neurulación'),wiki('Cresta neural','Cresta_neural')]
})

ampliar('B10.06',{
minutos:55,
pregunta:'¿Cómo sabe una mano cuántos dedos hacer y dónde acabar?',
clave:r`Con un borde que la hace crecer, un gradiente que numera los dedos y un programa de muerte celular que separa lo que sobra. Tus dedos no se esculpieron uno a uno: primero se formó una paleta maciza y luego murieron las células de entre medias. La muerte programada es una herramienta de construcción, no un fallo.`,
objetivos:['Describir la organogénesis y los tres ejes de la extremidad.','Explicar el papel de la apoptosis en la forma.','Relacionar señales y malformaciones.','Calcular volúmenes, tasas de muerte celular y tiempos.'],
requiere:['B10.04','B10.05'],
abre:['B10.07','B10.09'],
matematicas:[
{t:'Contar lo que falta',p:[
r`Si una paleta de $50\,000$ células pierde las $12\,000$ de los surcos, queda el $76\ud{\%}$. La forma final es tanto lo que se quita como lo que se pone.`]},
{nivel:'intermedio',t:'Crecer en tres direcciones',p:[
r`Si un esbozo dobla su longitud manteniendo la proporción, su volumen se multiplica por $2^3=8$ y necesita ocho veces más células.`]}],
niveles:{
base:[
{t:'Tres ejes para una extremidad',p:[
{tabla:{cab:['Eje','Señal','Qué decide'],filas:[['Del hombro a la punta','Cresta ectodérmica apical, en el borde','Que la yema siga creciendo y se formen brazo, antebrazo y mano'],['Del pulgar al meñique','Sonic hedgehog, en el borde posterior','Qué dedo es cada dedo'],['Del dorso a la palma','Wnt7a y engrailed','Dónde van uñas y dónde almohadillas']]}},
'Si se quita la cresta del borde, la extremidad se trunca: cuanto antes se quite, más corta queda. Si se injerta en el lado opuesto la zona que produce Sonic hedgehog, aparecen dedos duplicados en espejo.',
'Los tres ejes se deciden a la vez y hablan entre sí: la cresta mantiene activo al Sonic hedgehog y al revés.']},
{t:'Morir para dar forma',p:[
'La **apoptosis** es una muerte ordenada: la célula se encoge, fragmenta su ADN, se parte en paquetes y los vecinos se los comen sin inflamación. Es lo contrario de la necrosis, donde la célula revienta y deja un destrozo.',
{lista:['Separa los dedos de la paleta.','Vacía el interior de estructuras que deben ser huecas.','Elimina neuronas que no encontraron su diana.','Recorta la cola del renacuajo.','Retira linfocitos que reconocen lo propio ([[B07.03]]).']},
'Cada día mueren en tu cuerpo del orden de decenas de miles de millones de células por apoptosis, y nacen otras tantas. El equilibrio es lo que mantiene el tamaño.']}],
intermedio:[
{t:'Cómo se construye un órgano',p:[
{pasos:[
['Condensación','Las células mesenquimatosas se apiñan donde habrá un hueso o un órgano.'],
['Diálogo entre capas','Epitelio y mesénquima se mandan señales y se indican mutuamente qué hacer.'],
['Ramificación','En pulmón, riñón y glándulas, un tubo se bifurca una y otra vez.'],
['Diferenciación','Cada célula enciende su programa propio.'],
['Escultura','La apoptosis retira lo que sobra y afina la forma.']]},
{figura:grafica({x:[0,20],y:[0,70000]
,ejeX:'generaciones de ramificación',ejeY:'número de conductos',titulo:'Ramificación del pulmón',series:[{f:n=>Math.min(2**n,70000)}]}),pie:'Del orden de 23 generaciones llevan de la tráquea a los alvéolos. Duplicar 23 veces da más de ocho millones de ramas terminales, aunque las últimas generaciones no son dicotómicas puras.'},
'La ramificación usa reglas locales simples: alargar, detectar una señal, partirse en dos, girar. Con tres reglas se reproduce el árbol del pulmón en un ordenador.']},
{t:'Cuando la señal falla',p:[
{tabla:{cab:['Alteración','Resultado'],filas:[['Exceso de Sonic hedgehog','Dedos de más, polidactilia'],['Falta de apoptosis interdigital','Dedos unidos, sindactilia'],['Daño a la cresta apical','Extremidad corta o ausente'],['Talidomida, semanas 4 a 8','Focomelia: extremidades muy acortadas']]}},
'La talidomida se vendió como antiemético para el embarazo entre 1957 y 1961 y causó unos 10 000 casos de malformación. Su estudio creó la regulación moderna de medicamentos y la noción de ventana crítica: el mismo fármaco es inocuo fuera de esas semanas y devastador dentro.']}],
carrera:[
{t:'El interruptor de la muerte',p:[
r`La apoptosis tiene dos vías que convergen en unas proteasas, las caspasas. La vía intrínseca depende de la mitocondria: proteínas de la familia Bcl-2 deciden si su membrana se permeabiliza y deja salir el citocromo c, que activa la cascada. La vía extrínseca llega de fuera por receptores de muerte.`,
{f:r`\frac{dN}{dt}=(k_{div}-k_{apo})N`},
r`Un tejido crece si la división supera a la apoptosis. Las mutaciones que bloquean la muerte son tan oncogénicas como las que aceleran la división: el linfoma folicular se debe a una traslocación que pone Bcl-2 bajo un promotor muy activo, y las células no mueren cuando deberían ([[B13.07]]).`]},
{t:'Los dedos vienen de un patrón de Turing',p:[
r`Durante décadas se atribuyó el número de dedos al gradiente de Sonic hedgehog. Los datos no encajaban: ratones sin ese gen pueden formar muchos dedos, mal identificados pero numerosos. En 2012 y 2014 se mostró que el patrón periódico de los dedos sale de una red de tipo Turing con Bmp, Sox9 y Wnt, y que Sonic hedgehog y los Hox modulan la longitud de onda, es decir, cuántos dedos caben.`,
r`Es un buen ejemplo de corrección: los experimentos clásicos de injerto eran correctos en lo que medían, la identidad del dedo, y se extrapolaron de más a la cuestión del número.`]},
{t:'Ventanas críticas',p:[
r`Cada órgano tiene su periodo de máxima vulnerabilidad, que coincide con su formación. En humanos, el corazón entre las semanas 3 y 6, las extremidades entre la 4 y la 8, el paladar entre la 6 y la 9, el sistema nervioso durante todo el embarazo.`,
r`Antes de la implantación rige la regla del todo o nada: un daño grande mata al embrión y uno pequeño se compensa, porque las células aún son equivalentes. Después, el daño se localiza en lo que se esté construyendo.`,
r`Eso explica que la rubéola, el alcohol, la radiación o el ácido retinoico produzcan cuadros distintos según la semana, y que la lista de semanas de riesgo sea más útil que una lista de sustancias.`]}]},
formulas:[
{n:'Crecimiento neto de un tejido',f:r`\frac{dN}{dt}=(k_{div}-k_{apo})N`,d:'División menos muerte programada.'},
{n:'Escalado del volumen',f:r`V\propto L^3`,d:'Al crecer manteniendo la forma.'},
{n:'Ramas tras n divisiones',f:r`R=2^n`,d:'En una ramificación dicotómica.'},
{n:'Fracción superviviente',f:r`f=\frac{N-N_{apo}}{N}`,d:'Lo que queda tras la escultura.'}],
ejemplo:{t:'Esculpir una mano',p:[
r`Una paleta de $60\,000$ células pierde $15\,000$ en los cuatro surcos interdigitales a lo largo de 4 días. ¿Qué fracción sobrevive y a qué ritmo mueren?`,
{pasos:[
['Superviviente',r`$\frac{45\,000}{60\,000}=75\ud{\%}$.`],
['Por día',r`$\frac{15\,000}{4}=3750$ células al día.`],
['Por surco y día',r`$\frac{3750}{4}\approx937$.`],
['Sentido','Es un goteo constante y localizado, no una matanza repentina. Si se bloquea, los dedos quedan unidos.']]}],
fin:['En el pato los surcos no se vacían del todo y queda la membrana. Basta con regular cuánto dura la apoptosis para tener mano o pata palmeada.'],
comprueba:[['45000/60000',75,'%'],['15000/4',3750,''],['15000/4/4',937.5,'']]},
ejercicios:[
{nivel:'base',p:'Una paleta de 50 000 células pierde 12 000. ¿Qué porcentaje sobrevive?',calc:'1-12000/50000',r:76,u:'%',pista:'Resta la fracción que muere.',sol:r`$76\ud{\%}$.`},
{nivel:'base',p:'La talidomida afecta entre las semanas 4 y 8. ¿Cuántos días dura esa ventana?',calc:'(8-4)*7',r:28,u:'',pista:'Cuenta las semanas y pásalas a días.',sol:r`$28$ días.`},
{nivel:'intermedio',p:'Un esbozo triplica su longitud manteniendo la forma. ¿Por cuánto se multiplica su volumen?',calc:'3^3',r:27,u:'',pista:r`$L^3$.`,sol:r`Por $27$: necesita 27 veces más células.`},
{nivel:'intermedio',p:'¿Cuántas ramas terminales da una ramificación dicotómica de 16 generaciones?',calc:'2^16',r:65536,u:'',pista:r`$2^n$.`,sol:r`$65\,536$ ramas.`},
{nivel:'carrera',p:'Un tejido se divide al 8 % diario y muere al 3 % diario. ¿Cuántos días tarda en doblar su tamaño?',calc:'ln(2)/0.05',r:13.9,u:'',pista:'La tasa neta es la diferencia.',sol:r`$\frac{\ln2}{0,05}=13,9$ días.`},
{nivel:'carrera',p:'Si mueren 60 000 millones de células al día y el cuerpo tiene 30 billones, ¿qué porcentaje se renueva al día?',calc:'6e10/3e13',r:0.2,u:'%',pista:'Divide.',sol:r`Un $0,2\ud{\%}$ diario, es decir, el equivalente al cuerpo entero en unos 500 días, aunque el ritmo varía muchísimo entre tejidos.`}],
errores:[
['Ver la apoptosis como un fallo','Es una herramienta de construcción y de control de calidad.'],
['Creer que los dedos crecen uno a uno desde la mano','Se forma una paleta y luego se vacían los surcos.'],
['Pensar que un teratógeno daña igual en cualquier semana','Cada órgano tiene su ventana crítica.']],
test:[
['base','¿Qué hace la cresta ectodérmica apical?',['Mantiene el crecimiento de la yema hacia la punta','Decide qué dedo es cada dedo a lo largo del borde posterior','Separa el dorso de la palma'],0,'Si se quita, la extremidad se trunca.'],
['base','¿Cómo se separan los dedos?',['Creciendo cada uno por su cuenta desde la palma hacia fuera','Por muerte programada de las células de los surcos','Por presión del líquido amniótico'],1,'Si no ocurre, quedan unidos.'],
['base','¿Qué distingue a la apoptosis de la necrosis?',['Que es más rápida','Que solo ocurre en el embrión y nunca en el adulto','Que es ordenada y no provoca inflamación'],2,'Los vecinos retiran los restos.'],
['intermedio','¿Qué produce un exceso de Sonic hedgehog en la extremidad?',['Dedos de más','Extremidad truncada','Dedos unidos'],0,'Polidactilia.'],
['intermedio','¿Qué enseñó el caso de la talidomida?',['Que los antieméticos no funcionan','Que existen ventanas críticas y hacía falta regular los medicamentos','Que los fármacos no atraviesan la placenta y por eso son seguros en el embarazo'],1,'Unos 10 000 casos entre 1957 y 1961.'],
['intermedio','¿Cómo se construye el árbol del pulmón?',['Desde los alvéolos hacia la tráquea','Todo a la vez, al final del embarazo, a partir de una sola cavidad','Por ramificación repetida siguiendo reglas locales simples'],2,'Unas 23 generaciones.'],
['carrera','¿Qué libera la mitocondria al activarse la vía intrínseca?',['Citocromo c, que activa las caspasas','ATP, que detiene la división','Calcio, que rompe la membrana'],0,'Lo deciden las proteínas Bcl-2.'],
['carrera','¿Qué determina el número de dedos?',['El número de genes Hox activos en la yema de la extremidad en cada momento','Una red de tipo Turing cuya longitud de onda modulan Hox y Shh','La cantidad de Sonic hedgehog por sí sola'],1,'Los injertos medían identidad, no número.'],
['carrera','¿Qué es la regla del todo o nada?',['Que los teratógenos actúan solo en el primer trimestre','Que un órgano se forma entero o no se forma, sin estados intermedios posibles','Que antes de implantarse, el daño mata al embrión o se compensa del todo'],2,'Las células aún son equivalentes.']],
resumen:['Tres señales definen los tres ejes de una extremidad.','La apoptosis esculpe: separa dedos y vacía cavidades.','Los órganos se construyen con diálogo entre epitelio y mesénquima y ramificación repetida.','Cada órgano tiene una ventana crítica de vulnerabilidad.'],
fuentes:[ANA('28.3','Fetal Development','28-3-fetal-development'),wiki('Apoptosis','Apoptosis'),wiki('Organogénesis','Organogénesis')]
})

ampliar('B10.07',{
minutos:55,
pregunta:'Si todas tus células tienen los mismos genes, ¿por qué no son iguales?',
clave:r`Porque cada una usa un subconjunto distinto y ese estado se hereda al dividirse. El genoma es el mismo en una neurona y en una célula de hígado; lo que cambia es qué está accesible y qué está cerrado. Una **célula madre** es la que aún no ha cerrado puertas y puede dividirse dando una copia de sí misma y una célula que sí se especializa.`,
objetivos:['Clasificar las células madre por su potencia.','Explicar la diferenciación como cierre progresivo de opciones.','Describir la reprogramación celular y sus usos.','Calcular divisiones, rendimientos y tiempos de cultivo.'],
requiere:['B10.02','B02.07'],
abre:['B10.09','B15.06'],
matematicas:[
{t:'Division asimétrica',p:[
r`Si cada división da una célula madre y una que se diferencia, el número de madres se mantiene constante y el de diferenciadas crece linealmente: tras $n$ divisiones hay $n$ células diferenciadas por cada madre.`]},
{nivel:'intermedio',t:'Expansión en cultivo',p:[
r`Con un tiempo de duplicación $T$, en un tiempo $t$ el número se multiplica por $2^{t/T}$. Con $T=24\ud{h}$ y $t=10$ días, por $1024$.`]}],
niveles:{
base:[
{t:'Cuánto puede llegar a ser',p:[
{tabla:{cab:['Tipo','Qué puede formar','Dónde está'],filas:[['Totipotente','Todo, incluida la placenta','El cigoto y sus dos o cuatro primeras células'],['Pluripotente','Cualquier tejido del cuerpo, no la placenta','Masa celular interna del blastocisto'],['Multipotente','Varios tipos de una misma familia','Médula ósea, intestino, piel'],['Unipotente','Un solo tipo','Células basales de la epidermis']]}},
'Una célula madre hace dos cosas a la vez: mantenerse y producir. Lo logra con divisiones asimétricas, en las que una hija conserva el estado de madre y la otra se compromete.',
'En tu cuerpo hay células madre trabajando ahora mismo: la piel se renueva en unas cuatro semanas, el epitelio del intestino en menos de una, y la sangre produce unos dos millones de glóbulos rojos por segundo.']},
{t:'Cerrar puertas',p:[
{figura:esquema({alto:200,titulo:'El paisaje de Waddington',piezas:[
['trazo','M30 40C140 40 140 150 250 150C360 150 360 40 470 40',{relleno:'none'}],
['circulo',250,40,12,{relleno:'#39a'}],
['linea',60,170,60,60],['linea',160,175,160,95],['linea',250,178,250,150],['linea',340,175,340,95],['linea',440,170,440,60],
['texto',250,196,'valles: destinos posibles'],
['flecha',250,20,250,36,'']]}),pie:'Conrad Waddington lo dibujó en 1957: una bola que rueda por un paisaje de valles. Cada bifurcación cierra opciones, y al final queda en un valle concreto.'},
'La metáfora funciona bien y se ha vuelto cuantitativa: hoy se miden los estados de expresión de miles de células una a una y se reconstruyen esas bifurcaciones. Pero el paisaje no es fijo, como se verá.']}],
intermedio:[
{t:'El nicho',p:[
'Una célula madre no se mantiene sola: depende de un entorno que le da señales, el **nicho**. En el intestino, las células madre están en el fondo de las criptas, rodeadas de células de Paneth que les envían Wnt; sacadas de ahí, se diferencian.',
'Eso explica que los trasplantes funcionen o no según dónde se pongan las células, y que un tumor pueda depender de su nicho tanto como de sus propias mutaciones.']},
{t:'Volver atrás',p:[
{pasos:[
['1962','John Gurdon mete el núcleo de una célula intestinal de rana en un óvulo vaciado y obtiene un renacuajo. El genoma de una célula diferenciada conserva toda la información.'],
['1996','Nace la oveja Dolly con la misma técnica en mamífero. Hicieron falta 277 intentos.'],
['2006','Shinya Yamanaka convierte células de piel de ratón en pluripotentes con solo cuatro factores de transcripción. En 2007, con células humanas.'],
['2012','Gurdon y Yamanaka comparten el Nobel.']]},
'Las células así obtenidas se llaman pluripotentes inducidas. Evitan el problema ético del embrión y, al venir del propio paciente, no se rechazan. Su eficiencia inicial era bajísima, menos del 0,1 %, y ha mejorado mucho.',
'Ya se usan de forma rutinaria para hacer modelos de enfermedad en el laboratorio: se toma una muestra de un paciente, se reprograma, se diferencia a neurona o a cardiomiocito y se estudia su enfermedad en la placa.']}],
carrera:[
{t:'Lo que cierra y abre las puertas',p:[
r`El estado de una célula se guarda en tres capas que se refuerzan: los factores de transcripción que se activan entre sí en bucles, las marcas de la cromatina y del ADN ([[B03.05]]), y la organización física del núcleo en dominios.`,
r`Lo llamativo es que cuatro factores basten para borrarlo. La explicación es que el estado pluripotente es un atractor: si se fuerza lo suficiente el núcleo de la red, el resto cae por su cuenta. La mayoría de las células no lo consiguen, y las que lo consiguen pasan por un cuello de botella estocástico.`,
{f:r`N_{iPS}=N_0\,\eta`}]},
{t:'Organoides',p:[
r`Cultivadas en gel tridimensional con las señales adecuadas, las células madre forman estructuras que reproducen parte de la arquitectura de un órgano: criptas intestinales, túbulos renales, retinas con capas, organoides cerebrales con corteza estratificada.`,
r`No son órganos: carecen de vasos, de sistema inmunitario y de la organización de gran escala. Pero sirven para probar fármacos, modelar infecciones y estudiar mutaciones en tejido humano. Los organoides intestinales de pacientes con fibrosis quística se usan ya para predecir si un fármaco concreto funcionará en esa persona.`]},
{t:'Promesas y realidad',p:[
{tabla:{cab:['Uso','Dónde está'],filas:[['Trasplante de médula ósea','Rutina desde los años setenta, cientos de miles de pacientes'],['Piel cultivada para quemados','En uso clínico'],['Epitelio corneal','Aprobado en varios países'],['Retina en degeneración macular','Ensayos con resultados de seguridad'],['Neuronas dopaminérgicas en parkinson','Ensayos en curso'],['Corazón, riñón o hígado completos','Lejos']]}},
r`Conviene la prudencia, porque es un campo con mucha clínica no probada: existen clínicas que venden inyecciones de células madre para casi cualquier dolencia sin ensayo que las respalde, y hay casos documentados de ceguera tras ellas. Lo aprobado es una lista corta y concreta.`]}]},
formulas:[
{n:'Expansión en cultivo',f:r`N=N_0\,2^{t/T}`,d:'T es el tiempo de duplicación.'},
{n:'Producción asimétrica',f:r`N_{dif}=n\,N_{madre}`,d:'Una diferenciada por división y por madre.'},
{n:'Eficiencia de reprogramación',f:r`\eta=\frac{N_{iPS}}{N_0}`,d:'Fracción de células que llegan a pluripotentes.'}],
ejemplo:{t:'Cuántas células hacen falta',p:[
r`Se parte de $10^5$ fibroblastos y se reprograma con una eficiencia del $0,2\ud{\%}$. Las colonias obtenidas se expanden con un tiempo de duplicación de $20\ud{h}$ durante 12 días. ¿Cuántas células quedan al final?`,
{pasos:[
['Reprogramadas',r`$10^5\cdot0,002=200$ células.`],
['Duplicaciones',r`$\frac{12\cdot24}{20}=14,4$.`],
['Factor',r`$2^{14,4}=21\,600$.`],
['Total',r`$200\cdot21\,600=4,3\cdot10^6$ células, suficientes para varios experimentos.`]]}],
fin:['El cuello de botella no es la expansión, que es exponencial, sino el paso inicial: de cien mil células, doscientas. Por eso se trabaja en mejorar la eficiencia más que en cultivar más tiempo.'],
comprueba:[['1e5*0.002',200,''],['12*24/20',14.4,''],['200*2^(12*24/20)',4.32e6,'']]},
ejercicios:[
{nivel:'base',p:'Si la piel se renueva en 28 días, ¿cuántas veces al año se renueva?',calc:'365/28',r:13,u:'',pista:'Divide.',sol:r`Unas $13$ veces al año.`},
{nivel:'base',p:'Se producen 2 millones de glóbulos rojos por segundo. ¿Cuántos al día, en miles de millones?',calc:'2e6*86400/1e9',r:172.8,u:'',pista:'Multiplica por los segundos del día.',sol:r`$172,8$ mil millones, es decir, $172\,800$ millones de glóbulos rojos cada día.`},
{nivel:'intermedio',p:'Con un tiempo de duplicación de 24 h, ¿por cuánto se multiplica un cultivo en 8 días?',calc:'2^8',r:256,u:'',pista:r`$2^{t/T}$.`,sol:r`Por $256$.`},
{nivel:'intermedio',p:'De 200 000 células se reprograma el 0,1 %. ¿Cuántas colonias cabe esperar?',calc:'200000*0.001',r:200,u:'',pista:'Multiplica por la eficiencia.',sol:r`$200$ colonias, si cada célula reprogramada da una.`},
{nivel:'carrera',p:'Dolly salió del intento 277. ¿Qué eficiencia porcentual es?',calc:'1/277',r:0.361,u:'%',pista:'Uno entre el total.',sol:r`$0,361\ud{\%}$. Hoy la clonación de mamíferos sigue teniendo eficiencias bajas, del orden del 1 al 5 %.`},
{nivel:'carrera',p:'Se necesitan 10⁹ células y hay 5000. ¿Cuántas duplicaciones hacen falta?',calc:'ln(1e9/5000)/ln(2)',r:17.6,u:'',pista:'Usa logaritmos.',sol:r`$17,6$ duplicaciones, unos 15 días a 20 h cada una.`}],
errores:[
['Creer que las células diferenciadas pierden genes','Conservan el genoma entero: lo demuestra la clonación.'],
['Pensar que cualquier célula madre sirve para cualquier tejido','La potencia importa, y el nicho también.'],
['Dar por hecho que las terapias con células madre ya curan casi todo','La lista de usos aprobados es corta y concreta.']],
test:[
['base','¿Qué puede formar una célula pluripotente?',['Cualquier tejido del cuerpo, pero no la placenta','Absolutamente todo, placenta incluida','Solo células de la sangre'],0,'Está en la masa celular interna.'],
['base','¿Qué es una división asimétrica?',['Una división en la que se reparten mal los cromosomas entre las dos hijas','Una división que da una célula madre y una comprometida','Una división sin duplicar el ADN'],1,'Así se mantiene y produce a la vez.'],
['base','¿Qué es el paisaje de Waddington?',['Un mapa de los tejidos del embrión','Un método para contar las células madre que quedan en un tejido','Una metáfora de valles que representa el cierre de opciones'],2,'Lo dibujó en 1957.'],
['intermedio','¿Qué es el nicho de una célula madre?',['El entorno que le envía las señales para mantenerse sin diferenciarse','Un tipo de célula madre intestinal','La región del núcleo donde se guardan los genes que mantienen la pluripotencia'],0,'En el intestino son las células de Paneth.'],
['intermedio','¿Qué demostró el experimento de Gurdon con la rana?',['Que las ranas se pueden clonar partiendo de un óvulo sin vaciar su núcleo','Que el genoma de una célula diferenciada conserva toda la información','Que el núcleo no es necesario para el desarrollo'],1,'En 1962.'],
['intermedio','¿Qué logró Yamanaka en 2006?',['Cultivar un órgano humano completo a partir de células de la piel','Clonar el primer mamífero','Convertir células de piel en pluripotentes con cuatro factores'],2,'Son las iPS.'],
['carrera','¿Por qué bastan cuatro factores para reprogramar?',['Porque el estado pluripotente es un atractor de la red génica','Porque borran de golpe todas las marcas epigenéticas que lleva el ADN','Porque eliminan los genes de diferenciación'],0,'Solo una minoría de células lo logra.'],
['carrera','¿Qué le falta a un organoide para ser un órgano?',['Células de varios tipos distintos, bien diferenciadas entre sí','Vasos, sistema inmunitario y organización de gran escala','Capacidad de dividirse'],1,'Aun así sirve para probar fármacos.'],
['carrera','¿Cuál de estos usos es rutina clínica desde hace décadas?',['Las neuronas para el parkinson','La retina cultivada','El trasplante de médula ósea'],2,'Cientos de miles de pacientes.']],
resumen:['La potencia mide cuántos destinos le quedan a una célula.','La diferenciación cierra opciones y el estado se hereda.','Cuatro factores bastan para devolver una célula al estado pluripotente.','Los organoides imitan parte de un órgano y ya sirven para probar fármacos.'],
fuentes:[ANA('3.6','Cellular Differentiation','3-6-cellular-differentiation'),wiki('Célula madre','Célula_madre'),wiki('Célula madre pluripotente inducida','Célula_madre_pluripotente_inducida')]
})

ampliar('B10.08',{
minutos:50,
pregunta:'¿Por qué una planta puede crecer toda su vida y tú no?',
clave:r`Porque conserva en las puntas grupos de células que nunca se especializan del todo, los **meristemos**. Una planta no tiene un plan corporal cerrado: va añadiendo piezas mientras vive, y decide dónde ponerlas según la luz, la gravedad y las hormonas. Como no puede moverse, su estrategia es cambiar de forma.`,
objetivos:['Distinguir los meristemos y el crecimiento primario del secundario.','Explicar la filotaxis y el papel de la auxina.','Describir cómo se decide la floración.','Calcular ángulos de divergencia, tasas de crecimiento y tiempos.'],
requiere:['B08.01','B10.07'],
abre:['B10.09','B11.11'],
matematicas:[
{t:'El ángulo de oro',p:[
r`El ángulo $\frac{360}{\phi^2}=137,5°$, con $\phi=1,618$, es el que nunca repite una dirección: por eso las hojas apenas se dan sombra.`]},
{nivel:'intermedio',t:'Crecer en la punta',p:[
r`Si un meristemo produce una hoja cada $p$ días, en $t$ días produce $\frac tp$ hojas. Ese intervalo se llama plastocrono.`]}],
niveles:{
base:[
{t:'Fábricas permanentes',p:[
{tabla:{cab:['Meristemo','Dónde','Qué hace'],filas:[['Apical del tallo','Punta del tallo','Alarga el tallo y produce hojas y flores'],['Apical de la raíz','Punta de la raíz','Alarga la raíz y protege con la cofia'],['Cámbium vascular','Anillo en el tallo','Engrosa: madera hacia dentro, floema hacia fuera'],['Cámbium suberoso','Cerca de la corteza','Produce el corcho']]}},
'El crecimiento en longitud se llama primario y el de grosor, secundario. Una hierba solo hace el primero; un árbol hace los dos, y por eso acumula anillos ([[B08.04]]).',
'Si se corta la punta de un tallo, las yemas laterales se despiertan: la punta las tenía frenadas. Es la **dominancia apical**, y es la razón de podar.']},
{t:'Las hojas no salen al azar',p:[
{figura:esquema({alto:210,titulo:'Filotaxis en espiral: 137,5° entre hojas',piezas:[
['circulo',250,105,6,{relleno:'#333'}],
['linea',250,105,250,40],['texto',250,30,'1'],
['linea',250,105,311,127],['texto',325,131,'2'],
['linea',250,105,206,152],['texto',196,164,'3'],
['linea',250,105,315,86],['texto',330,82,'4'],
['linea',250,105,196,76],['texto',182,70,'5'],
['circulo',250,105,64,{relleno:'none'}]]}),pie:'Cada hoja nueva sale girada 137,5° respecto a la anterior. Con ese ángulo ninguna queda justo encima de otra.'},
'El ángulo no está escrito en ningún gen como tal: surge de que cada hoja nueva aparece donde más auxina se acumula, y las hojas ya formadas consumen la auxina de su alrededor. El patrón se genera solo.']}],
intermedio:[
{t:'Hormonas que reparten el trabajo',p:[
{tabla:{cab:['Hormona','Efecto principal'],filas:[['Auxina','Alarga células, mantiene la dominancia apical, orienta hacia la luz'],['Citoquinina','Favorece la división y el brote de yemas laterales'],['Giberelina','Alarga el tallo y rompe la latencia de la semilla'],['Ácido abscísico','Cierra estomas y mantiene la semilla dormida'],['Etileno','Madura frutos y provoca la caída de la hoja']]}},
'La relación entre auxina y citoquinina decide qué se forma: mucha auxina da raíz, mucha citoquinina da brote, y una proporción intermedia deja un callo indiferenciado. Ese hallazgo, de Skoog y Miller en 1957, es la base de toda la micropropagación.',
'De ahí viene la **totipotencia vegetal**: una sola célula de zanahoria puede regenerar una planta entera, cosa imposible en un animal. Frederick Steward lo demostró en 1958.']},
{t:'Decidir florecer',p:[
'Florecer a destiempo cuesta la reproducción de ese año, así que la decisión se toma integrando varias señales: la longitud de la noche, el frío acumulado del invierno, la edad de la planta y su estado nutricional.',
'La longitud del día se mide en la hoja, con fitocromos y criptocromos, y la señal viaja al meristemo: es una proteína llamada florígeno, identificada en 2005 tras setenta años de búsqueda. Llegada al ápice, cambia el programa y el meristemo deja de hacer hojas para hacer flores.',
'El frío del invierno actúa de otra forma: silencia un gen represor por marcas epigenéticas estables, y así la planta recuerda que ya pasó el invierno. Es uno de los casos mejor entendidos de memoria epigenética ([[B03.05]]).']}],
carrera:[
{t:'Cómo se autoorganiza la filotaxis',p:[
r`La auxina se transporta de célula a célula con transportadores PIN, que se colocan en la cara de la célula que apunta hacia el vecino con más auxina. Esa realimentación positiva concentra la auxina en puntos separados, y cada punto se convierte en una hoja y vacía su entorno.`,
{f:r`\alpha=\frac{360°}{\phi^2}=137,5°`},
r`El ángulo emerge del sistema y por eso no siempre es exactamente 137,5°: hay plantas con filotaxis de 180° o 90°, y se puede cambiar el patrón alterando el transporte de auxina. Los números de espirales visibles en una piña o un girasol son términos consecutivos de Fibonacci porque esa serie aproxima el ángulo de oro.`]},
{t:'Arriba y abajo',p:[
r`La raíz crece hacia abajo porque unos gránulos de almidón, los estatolitos, caen por gravedad dentro de células de la cofia y redistribuyen los transportadores de auxina. En la raíz, más auxina frena el alargamiento, así que la cara de abajo crece menos y la punta se curva hacia abajo. En el tallo, más auxina lo acelera, y el mismo mecanismo lo curva hacia arriba.`,
r`La misma hormona con efecto opuesto según el órgano es una fuente de confusión clásica. No es una rareza: depende de la concentración y de los receptores presentes, como ocurre con muchas señales animales.`]},
{t:'Plantas que cambian de forma',p:[
r`Una planta en sombra alarga el tallo, reduce la ramificación y florece antes. Ese síndrome, llamado de huida de la sombra, lo dispara la proporción entre rojo y rojo lejano que mide el fitocromo: la clorofila absorbe el rojo, así que debajo de otra planta hay relativamente más rojo lejano.`,
r`En agricultura es un problema, porque en un cultivo denso cada planta gasta en alargarse lo que no gasta en grano. Parte de la mejora del rendimiento del siglo XX consistió en variedades con esa respuesta atenuada y tallos cortos, las de la revolución verde, que además resisten el encamado ([[B08.10]]).`,
r`La plasticidad es la respuesta vegetal a no poder moverse: en vez de buscar un sitio mejor, cambia su propia forma.`]}]},
formulas:[
{n:'Ángulo de divergencia',f:r`\alpha=\frac{360°}{\phi^2}`,d:r`Con $\phi=1,618$ da 137,5°.`},
{n:'Hojas producidas',f:r`n=\frac{t}{p}`,d:'p es el plastocrono, el intervalo entre hojas.'},
{n:'Crecimiento relativo',f:r`\mu=\frac{1}{L}\frac{dL}{dt}`,d:'Alargamiento por unidad de longitud y tiempo.'},
{n:'Posición angular',f:r`\theta_n=n\alpha \bmod 360°`,d:'Dónde cae la hoja número n.'}],
ejemplo:{t:'Dónde cae la sexta hoja',p:[
r`Una planta con filotaxis de $137,5°$ produce una hoja cada $3$ días. ¿Dónde está la hoja 6 respecto a la primera y cuántos días han pasado?`,
{pasos:[
['Ángulo acumulado',r`$5\cdot137,5=687,5°$.`],
['Reducido',r`$687,5-360=327,5°$: casi una vuelta completa, a $32,5°$ de la primera.`],
['Días',r`$5\cdot3=15$ días desde la primera.`],
['Sombra',r`La hoja 6 es la primera que se acerca a la 1, y ya está $32,5°$ desplazada y mucho más arriba.`]]}],
fin:['Con 90° en vez de 137,5°, la hoja 5 caería exactamente encima de la 1. El ángulo de oro retrasa esa coincidencia todo lo posible.'],
comprueba:[['5*137.5[°]',687.5,'°'],['5*137.5[°]-360[°]',327.5,'°'],['5*3',15,'']]},
ejercicios:[
{nivel:'base',p:'Con un plastocrono de 4 días, ¿cuántas hojas produce la planta en 60 días?',calc:'60/4',r:15,u:'',pista:'Divide.',sol:r`$15$ hojas.`},
{nivel:'base',p:'¿Cuánto suman los ángulos entre la hoja 1 y la 4 con filotaxis de 137,5°?',calc:'3*137.5[°]',r:412.5,u:'°',pista:'Son tres intervalos.',sol:r`$412,5°$, es decir, $52,5°$ pasada una vuelta.`},
{nivel:'intermedio',p:'Calcula 360 dividido entre el cuadrado del número áureo 1,618, en grados.',calc:'360[°]/(1.618^2)',r:137.5,u:'°',pista:r`$\phi^2=2,618$.`,sol:r`$137,5°$, el ángulo de oro.`},
{nivel:'intermedio',p:'Un tallo pasa de 12 a 18 cm en 5 días. ¿Cuál es su tasa de crecimiento relativo diario?',calc:'ln(18/12)/5',r:0.0811,u:'',pista:'Usa el logaritmo del cociente.',sol:r`$0,0811$ por día, algo más del $8\ud{\%}$ diario.`},
{nivel:'carrera',p:'Un girasol muestra 34 espirales en un sentido y 55 en el otro. ¿Qué cociente dan?',calc:'55/34',r:1.618,u:'',pista:'Divide.',sol:r`$1,618$: el número áureo, porque son términos consecutivos de Fibonacci.`},
{nivel:'carrera',p:'Una planta en sombra alarga el tallo un 40 % y reduce el grano un 25 %. Si producía 200 g, ¿cuántos gramos produce?',calc:'200[g]*0.75',r:150,u:'g',pista:'Aplica la reducción.',sol:r`$150\ud{g}$. Las variedades enanas de la revolución verde atenúan esa respuesta.`}],
errores:[
['Creer que la planta crece por igual en toda su longitud','Crece en los meristemos: una marca en la mitad de un tallo no se separa de la base.'],
['Pensar que la auxina siempre acelera el crecimiento','En la raíz lo frena, y de ahí sale el geotropismo.'],
['Suponer que el ángulo de 137,5° está codificado en un gen','Emerge del transporte de auxina y de la inhibición entre primordios.']],
test:[
['base','¿Qué es un meristemo?',['Un grupo de células que se mantienen sin especializar y producen tejido nuevo','El tejido que transporta el agua y las sales a lo largo del tallo y la raíz de la planta','La capa protectora de la raíz'],0,'Los hay apicales y laterales.'],
['base','¿Qué es la dominancia apical?',['El crecimiento en grosor del tronco','La punta del tallo frena las yemas laterales','La tendencia de la raíz a crecer hacia abajo'],1,'Por eso se poda.'],
['base','¿Qué hormona madura los frutos?',['El ácido abscísico','La giberelina','El etileno'],2,'Y provoca la caída de la hoja.'],
['intermedio','¿Qué decide la proporción entre auxina y citoquinina en cultivo?',['Si se forma raíz, brote o callo indiferenciado','La velocidad de la fotosíntesis del tejido cultivado','El momento de la floración'],0,'Skoog y Miller, 1957.'],
['intermedio','¿Dónde se mide la longitud del día?',['En el meristemo apical del tallo, donde se forman las flores','En la hoja, y la señal viaja al ápice','En la raíz'],1,'La señal es el florígeno.'],
['intermedio','¿Cómo recuerda una planta que ya pasó el invierno?',['Contando los días desde la germinación','Midiendo la humedad del suelo acumulada durante todo el invierno','Silenciando un gen represor con marcas epigenéticas estables'],2,'Es la vernalización.'],
['carrera','¿Cómo surge el ángulo de 137,5°?',['Por acumulación de auxina en puntos separados, con realimentación e inhibición','Por la rotación del tallo al crecer','Por la dirección desde la que llega la luz del sol a lo largo del día y del año'],0,'Los transportadores PIN se orientan solos.'],
['carrera','¿Por qué se curva la raíz hacia abajo?',['Porque el agua tira de ella','Porque los estatolitos caen y redistribuyen la auxina, que frena la cara inferior','Porque pesa más que el tallo'],1,'El mismo mecanismo curva el tallo hacia arriba.'],
['carrera','¿Qué mide el fitocromo en la huida de la sombra?',['La temperatura del aire','La cantidad total de luz que recibe la hoja','La proporción entre rojo y rojo lejano'],2,'La clorofila absorbe el rojo.']],
resumen:['Los meristemos permiten crecer durante toda la vida.','La auxina y la citoquinina reparten las decisiones de forma.','La filotaxis se autoorganiza y tiende al ángulo de oro.','La floración integra luz, frío, edad y estado nutricional.'],
fuentes:[BIO('30.1','The Plant Body','30-1-the-plant-body'),BIO('32.1','Reproductive Development and Structure','32-1-reproductive-development-and-structure'),wiki('Meristemo','Meristemo'),wiki('Meristemo apical','Meristemo_apical')]
})

ampliar('B10.09',{
minutos:50,
pregunta:'¿Por qué una salamandra regenera una pata y tú no?',
clave:r`Porque sus células del muñón pueden volver atrás, formar un blastema y rehacer el patrón, y las tuyas no. La regeneración no es una rareza: es lo normal en muchos grupos, y la hemos perdido en parte. El reverso de la moneda es el envejecimiento, que también es desarrollo: el mismo programa que te construyó sigue funcionando y sus piezas se desgastan.`,
objetivos:['Comparar grados de regeneración entre especies.','Explicar qué es un blastema y cómo recuerda la posición.','Describir la metamorfosis y su control hormonal.','Calcular tasas de regeneración, telómeros y curvas de mortalidad.'],
requiere:['B10.07','B10.06'],
abre:['B10.10','B13.10'],
matematicas:[
{t:'Crecer hasta un tamaño',p:[
r`Muchas regeneraciones siguen $L(t)=L_f(1-e^{-kt})$: deprisa al principio y cada vez más despacio al acercarse al tamaño final.`]},
{nivel:'intermedio',t:'Mortalidad que se duplica',p:[
r`La ley de Gompertz dice que el riesgo de morir se multiplica por un factor constante cada cierto número de años: en humanos adultos se duplica cada ocho aproximadamente.`]}],
niveles:{
base:[
{t:'Quién regenera qué',p:[
{tabla:{cab:['Organismo','Qué rehace'],filas:[['Planaria','Un animal entero desde un fragmento pequeño'],['Hidra','Un individuo completo desde un trozo'],['Ajolote y salamandras','Patas, cola, mandíbula, retina, parte del corazón'],['Pez cebra','Aletas, corazón, médula espinal'],['Lagartija','Cola, pero con cartílago en vez de vértebras'],['Mamíferos','Hígado, piel, punta del dedo en niños pequeños, sangre']]}},
'Tu hígado se recupera bien: se puede quitar dos tercios y vuelve a su masa en semanas. Pero lo hace creciendo, no rehaciendo la forma, y por eso se llama regeneración compensatoria.']},
{t:'El blastema',p:[
{pasos:[
['Herida','Una capa de epidermis cubre el muñón sin formar cicatriz.'],
['Desdiferenciación','Las células vecinas pierden su especialización y se dividen.'],
['Blastema','Se forma una masa de células poco especializadas bajo la epidermis.'],
['Patrón','El blastema averigua a qué altura está y construye solo lo que falta.'],
['Diferenciación','Músculo, hueso, nervio y piel se rehacen en orden.']]},
'La clave es el cuarto paso. Si se amputa por la muñeca, sale una mano; si se amputa por el hombro, sale un brazo entero. Las células del muñón conservan memoria de su posición a lo largo del eje, y esa memoria está en los genes Hox y en marcas epigenéticas ([[B10.04]]).']}],
intermedio:[
{t:'Cambiar de cuerpo',p:[
'La **metamorfosis** es un cambio de forma tan grande que el animal parece otro. El renacuajo pierde la cola, le crecen patas, su intestino se acorta y sus branquias dan paso a pulmones. Una oruga se deshace casi por completo dentro de la crisálida y se reconstruye a partir de grupos de células reservadas, los discos imaginales.',
{tabla:{cab:['Grupo','Hormona que la controla'],filas:[['Anfibios','Hormona tiroidea'],['Insectos','Ecdisona, con hormona juvenil que la frena'],['Resultado','Un solo cambio hormonal reprograma el cuerpo entero']]}},
'La hormona tiroidea dispara en la cola del renacuajo un programa de apoptosis masiva y en las patas uno de crecimiento: la misma señal, respuestas opuestas según el tejido.',
'Tener dos cuerpos separa los nichos: la oruga come hoja y la mariposa néctar, así que no compiten entre sí. Es una de las razones del éxito de los insectos con metamorfosis completa.']},
{t:'Envejecer',p:[
'No hay un reloj único. Las causas conocidas se acumulan: desgaste de los telómeros, daño al ADN, mitocondrias menos eficientes, proteínas mal plegadas, pérdida de células madre, inflamación crónica de bajo grado y células senescentes que no se dividen pero secretan señales dañinas.',
'Algunos animales apenas envejecen en el sentido demográfico: la hidra, ciertas tortugas y la almeja de Islandia, con ejemplares de más de 500 años. La rata topo desnuda vive unos 30 años, diez veces más que un ratón de su tamaño, y su riesgo de morir apenas aumenta con la edad.']}],
carrera:[
{t:'Por qué envejecemos',p:[
r`La selección natural pierde fuerza con la edad, porque un gen dañino que actúa a los 70 años apenas afecta a la descendencia ya tenida. De ahí salen dos ideas complementarias: la acumulación de mutaciones tardías y la **pleiotropía antagonista**, según la cual un gen ventajoso en la juventud puede ser perjudicial después.`,
r`El caso típico es el crecimiento: las vías que favorecen crecer y reproducirse pronto aceleran el deterioro. Restringir la alimentación alarga la vida en levadura, gusano, mosca y roedores, y en primates los resultados son más modestos y discutidos.`,
{f:r`h(t)=h_0e^{\gamma t}`},
r`La ley de Gompertz ajusta bien la mortalidad humana adulta, con duplicación cada 8 años aproximadamente. A edades muy avanzadas el ajuste se aplana, y si hay un límite duro a la longevidad sigue siendo tema abierto; el récord verificado son los 122 años de Jeanne Calment.`]},
{t:'Qué falta para regenerar',p:[
r`No es que al humano le falte un gen de la regeneración. Lo que cambia es la respuesta a la herida: en el mamífero se forma cicatriz deprisa, un tapón de colágeno y una respuesta inflamatoria que cierra la puerta. Eso evita la infección y la hemorragia, que matan, a costa de no rehacer la forma.`,
r`En ratones de la especie Acomys la piel se regenera con folículos y sin cicatriz, y un feto humano operado en el primer tercio de gestación cicatriza sin marca. La maquinaria está: lo que está cerrada es la ventana.`,
r`En el ajolote se han identificado piezas concretas de ese control, y se ha conseguido inducir blastemas parciales en extremidades de ratón con combinaciones de factores. La mayoría de esos trabajos están lejos de la clínica, y conviene leer los titulares sobre regeneración con prudencia.`]},
{t:'El precio de no morir',p:[
r`Una célula que se divide sin límite es justo lo que define a un tumor. La senescencia celular y el acortamiento de los telómeros son frenos antitumorales: una célula con telómeros gastados se detiene en vez de seguir dividiéndose con el ADN dañado.`,
r`Por eso alargar los telómeros sin más no es una buena idea: aumenta el riesgo de cáncer. El envejecimiento tiene una parte de compromiso, no solo de avería. La rata topo desnuda, que apenas envejece, tiene además mecanismos antitumorales particulares.`]}]},
formulas:[
{n:'Regeneración hasta el tamaño final',f:r`L(t)=L_f(1-e^{-kt})`,d:'Rápida al principio, lenta al final.'},
{n:'Ley de Gompertz',f:r`h(t)=h_0e^{\gamma t}`,d:'Riesgo de morir que crece de forma exponencial con la edad.'},
{n:'Tiempo de duplicación del riesgo',f:r`T_2=\frac{\ln 2}{\gamma}`,d:'Unos 8 años en humanos adultos.'},
{n:'Telómeros restantes',f:r`n=\frac{L_0-L_{min}}{\Delta}`,d:'Divisiones que quedan al ritmo de acortamiento.'}],
ejemplo:{t:'Cuántas divisiones quedan',p:[
r`Los telómeros de una célula miden $8000$ bases y se acortan $70$ bases por división. El límite funcional está en $4000$. ¿Cuántas divisiones le quedan y cuánto tiempo, si se divide cada 30 días?`,
{pasos:[
['Margen',r`$8000-4000=4000$ bases.`],
['Divisiones',r`$\frac{4000}{70}=57$.`],
['Tiempo',r`$57\cdot30=1714$ días, unos 4,7 años.`],
['Matiz','Las células madre y las germinales tienen telomerasa y no siguen esta cuenta. Las demás sí, y por eso el cultivo de fibroblastos se detiene tras unas cincuenta divisiones, el llamado límite de Hayflick.']]}],
fin:['El recuento explica por qué una célula somática no se puede cultivar indefinidamente, y por qué casi todos los tumores reactivan la telomerasa.'],
comprueba:[['(8000-4000)/70',57.1,''],['(8000-4000)/70*30',1714,''],['(8000-4000)/70*30/365',4.7,'']]},
ejercicios:[
{nivel:'base',p:'Se extirpan dos tercios del hígado. ¿Qué porcentaje queda?',calc:'1-2/3',r:33.3,u:'%',pista:'Resta la fracción extirpada.',sol:r`Un $33,3\ud{\%}$, y recupera la masa en semanas.`},
{nivel:'base',p:'Una rata topo desnuda vive 30 años y un ratón 3. ¿Cuántas veces más vive?',calc:'30/3',r:10,u:'',pista:'Divide.',sol:r`$10$ veces más, con un tamaño parecido.`},
{nivel:'intermedio',p:'Si el riesgo de morir se duplica cada 8 años, ¿cuál es la tasa γ anual?',calc:'ln(2)/8',r:0.0866,u:'',pista:r`$\gamma=\frac{\ln2}{T_2}$.`,sol:r`$0,0866$ por año, un $8,7\ud{\%}$ más de riesgo cada año.`},
{nivel:'intermedio',p:'Unos telómeros de 10 000 bases se acortan 50 por división. ¿Cuántas divisiones hasta llegar a 5000?',calc:'(10000-5000)/50',r:100,u:'',pista:'Divide el margen entre el acortamiento.',sol:r`$100$ divisiones.`},
{nivel:'carrera',p:'Una pata de ajolote alcanza el 63 % de su tamaño en 20 días. ¿Cuántos días tarda en llegar al 95 %?',calc:'20*3',r:60,u:'',pista:r`El 63 % es una constante de tiempo; el 95 % son tres.`,sol:r`$60$ días, porque $1-e^{-3}=0,95$.`},
{nivel:'carrera',p:'Con γ = 0,0866 por año, ¿cuántas veces mayor es el riesgo a los 80 que a los 40?',calc:'exp(0.0866*40)',r:31.9,u:'',pista:r`$e^{\gamma\Delta t}$.`,sol:r`$31,9$ veces mayor: cinco duplicaciones en cuarenta años.`}],
errores:[
['Creer que el hígado rehace su forma','Crece para recuperar masa, pero no reconstruye el patrón original.'],
['Pensar que la regeneración es un lujo raro','Es común en muchos grupos, y los mamíferos la han perdido en parte.'],
['Suponer que alargar los telómeros alargaría la vida sin más','Es un freno antitumoral: quitarlo aumenta el riesgo de cáncer.']],
test:[
['base','¿Qué es un blastema?',['Una masa de células poco especializadas que rehace la parte perdida','La cicatriz de colágeno que cierra la herida del muñón e impide rehacer la forma','Un tipo de célula madre embrionaria'],0,'Se forma bajo la epidermis del muñón.'],
['base','¿Qué regenera un mamífero adulto?',['Una extremidad entera','El hígado, la piel y la sangre','La médula espinal'],1,'El hígado recupera masa, no forma.'],
['base','¿Qué hormona controla la metamorfosis de los anfibios?',['La ecdisona','La hormona juvenil de los insectos','La hormona tiroidea'],2,'Dispara apoptosis en la cola y crecimiento en las patas.'],
['intermedio','¿Cómo sabe el blastema qué construir?',['Recibe instrucciones desde el cerebro','Conserva memoria de su posición en el eje','Copia la extremidad del otro lado'],1,'En genes Hox y marcas epigenéticas.'],
['intermedio','¿Qué ventaja da la metamorfosis completa?',['Que larva y adulto no compiten por el mismo alimento','Que el animal crece más deprisa','Que permite a la larva evitar a casi todos sus depredadores'],0,'Oruga y mariposa comen cosas distintas.'],
['intermedio','¿Qué son las células senescentes?',['Células muertas que no se han retirado','Células madre del embrión que se han agotado con el paso de la edad','Células que ya no se dividen pero secretan señales dañinas'],2,'Contribuyen a la inflamación crónica.'],
['carrera','¿Qué dice la pleiotropía antagonista?',['Que un gen ventajoso en la juventud puede ser perjudicial en la vejez','Que los genes del envejecimiento son siempre recesivos y se expresan tarde','Que cada especie tiene un reloj fijo'],0,'La selección pierde fuerza con la edad.'],
['carrera','¿Por qué no regenera un mamífero adulto?',['Porque le faltan los genes del blastema','Porque forma cicatriz deprisa y cierra la ventana','Porque sus células no se dividen'],1,'Un feto humano cicatriza sin marca.'],
['carrera','¿Qué describe la ley de Gompertz?',['El tamaño máximo de un órgano regenerado','El acortamiento de los telómeros con cada división de la célula','Un riesgo de morir que crece de forma exponencial con la edad'],2,'Se duplica cada 8 años.']],
resumen:['La regeneración depende de formar un blastema y recordar la posición.','Los mamíferos cambian regeneración por cicatrización rápida.','La metamorfosis reprograma el cuerpo con una sola señal hormonal.','El envejecimiento suma varias causas y tiene una parte de compromiso antitumoral.'],
fuentes:[ANA('3.5','Cell Growth and Division','3-5-cell-growth-and-division'),wiki('Regeneración (biología)','Regeneración_(biología)'),wiki('Senescencia celular','Senescencia_celular')]
})

ampliar('B10.10',{
minutos:55,
pregunta:'¿Cómo aparece una forma nueva si los genes son casi los mismos?',
clave:r`Cambiando cuándo y dónde se encienden. La evolución no suele inventar piezas: reutiliza un juego de herramientas antiguo y compartido, y mueve los interruptores. Un pinzón con el pico más grueso, una serpiente sin patas y un murciélago con alas salen de ajustar tiempos, lugares y cantidades sobre el mismo programa de desarrollo.`,
objetivos:['Explicar el juego de herramientas común del desarrollo.','Distinguir heterocronía, heterotopía y cambio de cantidad.','Relacionar restricciones del desarrollo con la evolución de la forma.','Calcular alometrías y cambios de proporción.'],
requiere:['B10.04','B05.06'],
abre:['B05.09'],
matematicas:[
{t:'Crecer a ritmos distintos',p:[
r`Si una parte crece con exponente $b$ respecto al cuerpo, $y=ax^b$. Con $b>1$ la parte se agranda en proporción al crecer el animal; con $b<1$, se queda pequeña.`]},
{nivel:'intermedio',t:'En escala logarítmica es una recta',p:[
r`$\log y=\log a+b\log x$: el exponente es la pendiente, y por eso las alometrías se representan siempre en logaritmos.`]}],
niveles:{
base:[
{t:'Las mismas piezas en todas partes',p:[
'El hallazgo que fundó la biología evolutiva del desarrollo fue inesperado: los genes que construyen un ojo de mosca y un ojo de ratón son equivalentes, aunque los dos ojos sean estructuras muy distintas. El gen Pax6 de ratón, puesto en una pata de mosca, induce un ojo de mosca.',
{lista:['Hox para el eje del cuerpo.','Pax6 para los ojos.','Distal-less para apéndices, en pata, ala, antena o tentáculo.','Tinman para el corazón, en mosca y en vertebrado.','La misma vía Wnt, Notch o hedgehog en decisiones muy distintas.']},
'No significa que un ojo de mosca y uno de ratón tengan el mismo origen como órgano: significa que el mismo interruptor antiguo se usa para poner en marcha el programa de hacer un órgano fotorreceptor, sea el que sea.']},
{t:'Tres maneras de cambiar la forma',p:[
{tabla:{cab:['Cambio','Qué es','Ejemplo'],filas:[['Heterocronía','Ocurre antes o después','El ajolote conserva branquias de larva toda la vida'],['Heterotopía','Ocurre en otro sitio','Las patas de araña salen en segmentos donde el insecto no las tiene'],['Heterometría','Ocurre en más o menos cantidad','El pico grueso del pinzón lleva más BMP4'],['Heterotipia','La pieza cambia de función','Un Hox que pasa a reprimir las patas en el abdomen del insecto']]}},
'Los picos de los pinzones de Darwin se explican bien así: más BMP4 da picos anchos y profundos, más calmodulina da picos largos y finos. Dos señales, y sale casi toda la variedad del archipiélago.']}],
intermedio:[
{t:'Los interruptores',p:[
'Un gen del desarrollo no tiene un único interruptor, sino muchos, cada uno para un tejido. Eso permite cambiar un uso sin tocar los demás, y es lo que hace posible la evolución de formas sin romper lo que funciona.',
'El caso mejor documentado es el pez espinoso: las poblaciones de agua dulce han perdido las espinas pélvicas repetidamente, y casi siempre por deleciones del mismo elemento regulador del gen Pitx1, no del gen. El gen hace falta en otros sitios, así que perderlo entero sería letal.',
'La evolución repetida del mismo cambio en poblaciones independientes es una pista fuerte: indica que por ahí hay un camino fácil, y que el desarrollo canaliza hacia ciertas soluciones.']},
{t:'Crecer a distinto ritmo',p:[
{figura:grafica({x:[0,2.5],y:[-1,3],ejeX:'log del tamaño corporal',ejeY:'log del tamaño de la parte',titulo:'Alometría: la pendiente es el exponente',series:[{f:x=>1.6*x-0.5,nombre:'b = 1,6'},{f:x=>1*x-0.2,nombre:'b = 1',raya:true},{f:x=>0.55*x+0.1,nombre:'b = 0,55',raya:true}]}),pie:'Con b mayor que 1 la parte crece más deprisa que el cuerpo. El cuerno del escarabajo Hércules tiene exponentes muy altos; el cerebro de los mamíferos, en torno a 0,75.'},
'Basta con retocar la duración del crecimiento de una región para que cambie la proporción del adulto. Muchas diferencias entre especies cercanas son de este tipo: no hay piezas nuevas, hay ritmos distintos.']}],
carrera:[
{t:'Restricciones',p:[
r`No todas las formas posibles aparecen. El desarrollo limita lo que la selección puede probar: hay pocas variantes de número de dedos, el número de vértebras cervicales en mamíferos es casi siempre siete, incluso en la jirafa, y no existen vertebrados con seis extremidades.`,
r`La explicación no es que seis patas sean malas: es que ese cambio exigiría alterar una fase temprana del desarrollo de la que dependen muchas cosas después. Cuanto antes actúa un gen, más consecuencias tiene, y por eso las fases tempranas y medias son las más conservadas.`,
r`En el cuello de los mamíferos la restricción parece venir de que los genes Hox implicados también controlan la proliferación: cambiarlos se asocia a cáncer infantil y a costillas cervicales. No es que no se pueda, es que el coste es alto.`]},
{t:'La medida de lo nuevo',p:[
r`Algunas innovaciones sí son de verdad nuevas: la concha de los moluscos, la pluma, la placenta, el caparazón de la tortuga, cuyas costillas se han desplazado hacia fuera y hacia arriba, algo que no ocurre en ningún otro vertebrado y que se ve en los fósiles intermedios, con Odontochelys de hace 220 millones de años con plastrón pero sin espaldar.`,
{f:r`y=ax^b`},
r`Incluso esas novedades se construyen con el juego de herramientas de siempre, recombinado. El ala de la mosca y la del murciélago no tienen nada en común como estructura, pero ambas usan Distal-less, hedgehog y las mismas vías de señalización.`]},
{t:'Qué cambió la disciplina',p:[
r`Antes de los años ochenta, la evolución se estudiaba con genética de poblaciones y paleontología, y el desarrollo iba por su cuenta. El descubrimiento de la conservación de los genes Hox unió ambos campos y resolvió una pregunta vieja: cómo un cambio genético pequeño puede dar un cambio morfológico grande.`,
r`La respuesta es la arquitectura jerárquica del desarrollo ([[B10.04]]). Un gen arriba de la jerarquía controla cientos abajo, así que tocar su regulación mueve estructuras enteras. No hace falta rehacer el programa: basta con cambiar un interruptor.`,
r`Eso no sustituye a la selección natural ni a la deriva: explica de qué variación dispone la selección, que es justo lo que faltaba ([[B05.02]]).`]}]},
formulas:[
{n:'Alometría',f:r`y=ax^b`,d:'Tamaño de una parte frente al del cuerpo.'},
{n:'En logaritmos',f:r`\log y=\log a+b\log x`,d:'Recta de pendiente b.'},
{n:'Cambio de proporción',f:r`\frac{y_2}{y_1}=\left(\frac{x_2}{x_1}\right)^b`,d:'Cómo cambia la parte al cambiar el cuerpo.'}],
ejemplo:{t:'Un cuerno desproporcionado',p:[
r`Un escarabajo con cuerno tiene un exponente alométrico $b=1,8$ para el cuerno. Si un macho pesa el doble que otro, ¿cuántas veces mayor es su cuerno?`,
{pasos:[
['Relación',r`$\frac{y_2}{y_1}=2^{1,8}$.`],
['Cuenta',r`$2^{1,8}=3,48$.`],
['Lectura',r`Con el doble de cuerpo, casi tres veces y media de cuerno. Un macho un poco mayor tiene un cuerno mucho mayor, y por eso el tamaño del cuerno es una señal fiable de condición física.`],
['Comparación',r`Con $b=1$ el cuerno sería solo el doble; con $b=0,5$, solo $1,41$ veces.`]]}],
fin:['Los exponentes altos no requieren genes nuevos: basta con que la región del cuerno responda con más intensidad a la hormona que marca el tamaño corporal.'],
comprueba:[['2^1.8',3.48,''],['2^1',2,''],['2^0.5',1.414,'']]},
ejercicios:[
{nivel:'base',p:'Los mamíferos tienen 7 vértebras cervicales. ¿Cuántas tiene una jirafa?',calc:'7',r:7,u:'',pista:'Es la misma cifra.',sol:r`$7$, igual que un ratón: cada una es mucho más larga.`},
{nivel:'base',p:'Si dos señales, BMP4 y calmodulina, varían cada una en 4 niveles, ¿cuántas combinaciones hay?',calc:'4*4',r:16,u:'',pista:'Multiplica.',sol:r`$16$ combinaciones, suficientes para la variedad de picos del archipiélago.`},
{nivel:'intermedio',p:'Con b = 1,6, ¿cuántas veces mayor es la parte si el cuerpo se triplica?',calc:'3^1.6',r:5.8,u:'',pista:r`$(x_2/x_1)^b$.`,sol:r`$5,80$ veces.`},
{nivel:'intermedio',p:'El cerebro escala con b = 0,75. Si el cuerpo se multiplica por 10, ¿por cuánto el cerebro?',calc:'10^0.75',r:5.62,u:'',pista:'Aplica el exponente.',sol:r`Por $5,62$: un animal diez veces mayor tiene un cerebro menos de seis veces mayor.`},
{nivel:'carrera',p:'Dos especies difieren en masa por un factor 50 y en tamaño de un órgano por 12. ¿Qué exponente alométrico las relaciona?',calc:'ln(12)/ln(50)',r:0.635,u:'',pista:'Despeja b con logaritmos.',sol:r`$b=0,635$: el órgano crece más despacio que el cuerpo.`},
{nivel:'carrera',p:'Si 9 de 12 poblaciones de pez espinoso pierden las espinas por el mismo elemento regulador, ¿qué porcentaje es?',calc:'9/12',r:75,u:'%',pista:'Divide.',sol:r`$75\ud{\%}$. La repetición señala un camino de desarrollo fácil.`}],
errores:[
['Creer que una forma nueva exige genes nuevos','Casi siempre son los mismos genes usados de otro modo.'],
['Pensar que el ojo de mosca y el de ratón son el mismo órgano','Comparten el interruptor que arranca el programa, no la estructura.'],
['Olvidar que el desarrollo restringe lo que la selección puede probar','Por eso faltan formas que serían viables.']],
test:[
['base','¿Qué ocurre al poner Pax6 de ratón en una pata de mosca?',['Se forma un ojo de mosca','Se forma un ojo de ratón','No ocurre nada'],0,'El interruptor está conservado.'],
['base','¿Qué es la heterocronía?',['Un cambio en el lugar del cuerpo donde se forma una estructura','Un cambio en el momento en que ocurre algo del desarrollo','Un cambio en la función de un gen'],1,'El ajolote es el ejemplo clásico.'],
['base','¿Qué explica el grosor del pico de los pinzones?',['El tamaño del cráneo','El número de genes Hox que están activos en el pico','La cantidad de BMP4 durante el desarrollo'],2,'La calmodulina explica la longitud.'],
['intermedio','¿Por qué los peces espinosos pierden las espinas por el regulador y no por el gen?',['Porque el gen hace falta en otros tejidos y perderlo sería letal','Porque el gen no se puede mutar','Porque el elemento regulador muta mucho más deprisa que el propio gen'],0,'Es el caso de Pitx1.'],
['intermedio','¿Qué significa un exponente alométrico mayor que 1?',['Que la parte crece más despacio que el cuerpo','Que la parte crece más deprisa que el cuerpo','Que la proporción se mantiene constante'],1,'Es el caso de los cuernos.'],
['intermedio','¿Por qué se representan las alometrías en logaritmos?',['Porque los datos de tamaño corporal abarcan siempre números demasiado pequeños','Para eliminar las unidades','Porque la relación se convierte en una recta cuya pendiente es el exponente'],2,r`$\log y=\log a+b\log x$.`],
['carrera','¿Por qué no hay vertebrados con seis extremidades?',['Porque exigiría cambiar una fase temprana de la que dependen muchas cosas','Porque seis extremidades serían siempre desventajosas para un vertebrado terrestre','Porque faltan genes Hox suficientes'],0,'Es una restricción del desarrollo.'],
['carrera','¿Qué tiene de especial el caparazón de la tortuga?',['Que está hecho de escamas de la piel fusionadas unas con otras, sin relación con las costillas','Que sus costillas se han desplazado hacia fuera, algo único entre vertebrados','Que no tiene relación con el esqueleto'],1,'Odontochelys muestra un paso intermedio.'],
['carrera','¿Qué pregunta resolvió la conservación de los genes Hox?',['Cómo se originó la vida pluricelular','Por qué hay tantas especies de insectos y tan pocas en otros grupos de animales','Cómo un cambio genético pequeño puede dar un cambio morfológico grande'],2,'Por la jerarquía del desarrollo.']],
resumen:['El desarrollo usa un juego de herramientas antiguo y compartido.','Las formas nuevas salen de cambiar cuándo, dónde y cuánto.','Los elementos reguladores permiten cambiar un uso sin romper los demás.','El desarrollo restringe y canaliza la variación disponible.'],
fuentes:[BIO('18.1','Understanding Evolution','18-1-understanding-evolution'),wiki('Biología evolutiva del desarrollo','Biología_evolutiva_del_desarrollo')]
})
