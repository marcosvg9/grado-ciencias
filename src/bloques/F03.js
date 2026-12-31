// Bloque F03 · Dinámica y gravitación
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-1/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t

ampliar('F03.01',{
minutos:60,
pregunta:'Si dejas de empujar un carrito, se para. ¿Hace falta una fuerza para mantener el movimiento?',
clave:r`No. Hace falta una fuerza para **cambiar** el movimiento. El carrito se para porque el rozamiento lo frena. La suma de todas las fuerzas sobre un cuerpo es igual a su masa por su aceleración, y si esa suma es cero la velocidad no cambia.`,
objetivos:['Enunciar las tres leyes de Newton y reconocerlas en situaciones reales.','Calcular la aceleración a partir de la fuerza neta.','Identificar las parejas de acción y reacción.','Plantear la ecuación del movimiento cuando la fuerza depende del tiempo o de la velocidad.'],
requiere:['F01.08','F02.03'],
abre:['F03.02','F03.06','F04.01'],
matematicas:[
{t:'Sumar fuerzas con signo',p:[
r`En una recta se elige un sentido positivo. Las fuerzas que van en ese sentido son positivas y las contrarias, negativas. Si empujas con $50\ud{N}$ hacia la derecha y el rozamiento es de $20\ud{N}$ hacia la izquierda, la suma es $50-20=30\ud{N}$. En dos dimensiones se suma por componentes, como en [[F01.08]].`]},
{nivel:'carrera',t:'Ecuaciones diferenciales de primer orden',p:[
r`La segunda ley es una ecuación para $\vec r(t)$ con derivadas segundas. Si la fuerza depende solo del tiempo, basta integrar: $v=v_0+\frac1m\int_0^tF\,\dd t'$. Si depende de la velocidad, se separan variables: $\frac{m\,\dd v}{F(v)}=\dd t$.`]}],
niveles:{
base:[
{t:'Primera ley: la inercia',p:[
'Durante siglos se pensó que lo natural era estar quieto y que moverse exigía un empujón continuo. Galileo vio que una bola rodaba más lejos cuanto más liso era el suelo. Si se pudiera quitar todo el rozamiento, no se pararía nunca.',
{nota:'**Primera ley.** Si la suma de las fuerzas sobre un cuerpo es cero, sigue en reposo o se mueve en línea recta a velocidad constante.'},
'Estar quieto y moverse a velocidad constante son, para la física, lo mismo. Una sonda espacial viaja durante años con los motores apagados. Cuando el autobús frena de golpe, tú sigues hacia delante porque nada te ha frenado todavía a ti.']},
{t:'Segunda ley: cuánto acelera',p:[
{f:r`\sum\vec F=m\,\vec a`},
r`Cuanta más fuerza, más aceleración. Cuanta más **masa**, menos: la masa mide la resistencia a cambiar de velocidad. Un carro vacío de $10\ud{kg}$ empujado con $30\ud{N}$ acelera a $3\ud{m/s^2}$. Lleno, con $60\ud{kg}$, a $0,5\ud{m/s^2}$.`,
r`Lo que cuenta es la **suma** de todas las fuerzas. Un libro en la mesa tiene dos, su peso y el empuje de la mesa hacia arriba. Se compensan y no acelera.`]},
{t:'Tercera ley: siempre van de dos en dos',p:[
'Si A empuja a B, B empuja a A con la misma fuerza y en sentido contrario. Cuando nadas empujas el agua hacia atrás y el agua te empuja hacia delante. Un cohete lanza gas hacia abajo y el gas lo lanza hacia arriba.',
'Entonces, ¿por qué no se anulan? Porque actúan sobre **cuerpos distintos**. La fuerza que tú haces sobre la puerta mueve la puerta. La que hace la puerta sobre ti la notas tú.']}],
intermedio:[
{t:'Dónde valen las leyes',p:[
r`La primera ley no es un caso particular de la segunda. Dice desde dónde se puede usar. Un sistema de referencia es **inercial** si en él un cuerpo sin fuerzas mantiene su velocidad. Un tren a velocidad constante lo es. Un tren que frena, no: las maletas empiezan a moverse solas.`,
'El suelo no es del todo inercial, porque la Tierra gira. Para la mayoría de los problemas de laboratorio la diferencia es pequeña. Qué hacer cuando no lo es se explica en [[F03.05]].',
r`Cualquier sistema que se mueva a velocidad constante respecto a uno inercial también lo es, porque las aceleraciones son iguales en los dos ([[F02.09]]).`]},
{t:'La forma con el momento lineal',p:[
r`Newton escribió la segunda ley de otra manera. El **momento lineal** es $\vec p=m\vec v$, y la fuerza es el ritmo al que cambia:`,
{f:r`\sum\vec F=\frac{\dd\vec p}{\dd t}`},
r`Con masa constante es lo mismo que $m\vec a$. Integrada en el tiempo da el **impulso**: $\int\vec F\,\dd t=\Delta\vec p$. Para detener algo se puede hacer mucha fuerza en poco tiempo o poca durante más tiempo. Un airbag alarga la frenada y reduce la fuerza.`,
r`Cuidado al aplicarla a algo que pierde o gana masa, como un cohete. La ley se refiere siempre al mismo conjunto de materia, así que hay que incluir el gas expulsado. Se hace en [[F03.06]].`]}],
carrera:[
{t:'Qué afirma de verdad la segunda ley',p:[
r`Si la fuerza se define como masa por aceleración, la segunda ley parece una definición vacía. No lo es, por dos motivos. Primero, la masa de un cuerpo es la misma en todos los experimentos y las masas se suman. Segundo, las fuerzas vienen de leyes propias, como la gravitación, los muelles o el electromagnetismo, que se conocen aparte. Al igualar $m\vec a$ a una de esas expresiones se obtiene una predicción que puede fallar.`,
r`Con la fuerza conocida, $m\ddot{\vec r}=\vec F(\vec r,\dot{\vec r},t)$ es una ecuación de segundo orden. Dadas la posición y la velocidad en un instante, el futuro queda determinado si $\vec F$ es suficientemente suave. Eso no significa que se pueda predecir en la práctica: en los sistemas caóticos un error minúsculo al principio crece de forma exponencial.`]},
{t:'Integrar la ecuación del movimiento',p:[
r`Hay tres casos que se resuelven con una integral:`,
{tabla:{cab:['La fuerza depende de','Cómo se integra','Ejemplo'],filas:[['El tiempo',r`$v=v_0+\frac1m\int F(t)\,\dd t$`,'Un motor que arranca poco a poco'],['La velocidad',r`$t=m\int\frac{\dd v}{F(v)}$`,'Arrastre del aire, [[F03.03]]'],['La posición',r`$v\frac{\dd v}{\dd x}=\frac{F(x)}{m}$`,'Un muelle. Lleva a la energía, [[F04.02]]']]}},
r`En el tercero se ha usado $\frac{\dd v}{\dd t}=\frac{\dd v}{\dd x}\frac{\dd x}{\dd t}$. Si la fuerza depende de varias cosas a la vez se recurre al cálculo numérico, como hacen los laboratorios de esta web.`]},
{t:'Límites de la tercera ley',p:[
r`Para muchas partículas se distinguen dos versiones. La **débil** pide que las fuerzas entre dos partículas sean opuestas, $\vec F_{ij}=-\vec F_{ji}$. Con ella se conserva el momento lineal. La **fuerte** pide además que vayan en la línea que las une, y con ella se conserva el momento angular.`,
r`Entre cargas que se mueven, las fuerzas magnéticas no cumplen la tercera ley en cada instante. No es que se pierda momento lineal: el campo electromagnético también lo lleva. Lo fundamental es la conservación del momento total. La tercera ley es su forma cuando las fuerzas actúan al instante.`]}]},
formulas:[
{n:'Segunda ley de Newton',f:r`\sum\vec F=m\,\vec a`,d:'En un sistema inercial y con masa constante. La suma incluye solo las fuerzas que actúan sobre el cuerpo.'},
{n:'Forma general',f:r`\sum\vec F=\frac{\dd\vec p}{\dd t},\quad\vec p=m\vec v`,d:'Para un conjunto fijo de materia.'},
{n:'Impulso',f:r`\int_{t_1}^{t_2}\vec F\,\dd t=\Delta\vec p`,d:r`En $\mathrm{N\,s}$, que es lo mismo que $\mathrm{kg\,m/s}$. La fuerza media es $\Delta\vec p/\Delta t$.`},
{n:'Tercera ley',f:r`\vec F_{AB}=-\vec F_{BA}`,d:'Actúan sobre cuerpos distintos, así que no se anulan entre sí.'}],
ejemplo:{t:'Un coche con remolque',p:[
r`Un coche de $1200\ud{kg}$ arrastra un remolque de $400\ud{kg}$ y acelera a $1,5\ud{m/s^2}$. Sobre cada uno hay una resistencia de $200\ud{N}$. ¿Qué fuerza hacen las ruedas motrices y qué tensión soporta el enganche?`,
{pasos:[
['Todo el conjunto',r`Al tomar coche y remolque juntos, la fuerza del enganche es interna y no cuenta. $F-400=1600\cdot1,5$.`],
['Fuerza motriz',r`$F=2400+400=2800\ud{N}$.`],
['Solo el remolque',r`Ahora el enganche es una fuerza externa: $T-200=400\cdot1,5$.`],
['Tensión',r`$T=600+200=800\ud{N}$.`],
['Comprobación con el coche',r`$2800-800-200=1800\ud{N}$, y $1200\cdot1,5=1800\ud{N}$. Coincide.`]]}],
fin:['Elegir bien el sistema ahorra trabajo. Con el conjunto se halla la aceleración o la fuerza externa. Con una parte, la fuerza interna que interese.'],
comprueba:[['1600[kg]*1.5[m/s^2]+2*200[N]',2800,'N'],['400[kg]*1.5[m/s^2]+200[N]',800,'N'],['2800[N]-800[N]-200[N]-1200[kg]*1.5[m/s^2]',0,'N']]},
ejercicios:[
{nivel:'base',p:r`¿Qué fuerza neta acelera a $6\ud{m/s^2}$ un cuerpo de $2,5\ud{kg}$?`,calc:'2.5[kg]*6[m/s^2]',r:15,u:'N',pista:'Masa por aceleración.',sol:r`$F=2,5\cdot6=15\ud{N}$.`},
{nivel:'base',p:'Un coche de 1200 kg pasa de 0 a 100 km/h en 8 s. ¿Qué fuerza neta media ha actuado, en kilonewtons?',calc:'1200[kg]*100[km/h]/(8[s])',r:4.17,u:'kN',pista:'Pasa la velocidad a m/s y calcula la aceleración.',sol:r`$a=27,78/8=3,47\ud{m/s^2}$. $F=1200\cdot3,47=4170\ud{N}=4,17\ud{kN}$.`},
{nivel:'intermedio',p:'Sobre un cuerpo de 10 kg actúan 30 N hacia el este y 40 N hacia el norte. ¿Cuánto vale su aceleración?',calc:'hypot(30[N],40[N])/(10[kg])',r:5,u:'m/s^2',pista:'Suma las fuerzas como vectores.',sol:r`La fuerza neta es $\sqrt{30^2+40^2}=50\ud{N}$. $a=50/10=5\ud{m/s^2}$.`},
{nivel:'intermedio',p:'Una bala de 8 g sale a 850 m/s tras 1,2 ms en el cañón. ¿Qué fuerza media ha recibido, en kilonewtons?',calc:'8[g]*850[m/s]/(1.2[ms])',r:5.67,u:'kN',pista:r`$F=\Delta p/\Delta t$.`,sol:r`$\Delta p=0,008\cdot850=6,8\ud{kg\,m/s}$. $F=6,8/0,0012=5670\ud{N}=5,67\ud{kN}$. El arma recibe lo mismo hacia atrás.`},
{nivel:'carrera',p:r`Un cuerpo de 2 kg parte del reposo empujado por una fuerza $F=6t$, en newtons y segundos. ¿Qué velocidad tiene a los 3 s?`,calc:'6[N/s]*(3[s])^2/2/(2[kg])',r:13.5,u:'m/s',pista:r`$v=\frac1m\int F\,\dd t$.`,sol:r`$v=\frac12\int_0^36t\,\dd t=\frac12\cdot3\cdot9=13,5\ud{m/s}$.`},
{nivel:'carrera',p:'Dos bloques de 3 y 5 kg se tocan sobre un suelo sin rozamiento. Empujas el de 3 kg con 24 N hacia el otro. ¿Con qué fuerza empuja el primero al segundo?',calc:'5[kg]*24[N]/(8[kg])',r:15,u:'N',pista:'Halla la aceleración del conjunto y luego mira solo el segundo bloque.',sol:r`$a=24/8=3\ud{m/s^2}$. Sobre el segundo solo actúa el contacto: $5\cdot3=15\ud{N}$.`}],
errores:[
['Pensar que un cuerpo en movimiento lleva dentro una fuerza','Lo que lleva es velocidad. Una pelota en el aire solo siente su peso y el aire. La mano dejó de actuar al soltarla.'],
['Emparejar el peso y la normal como acción y reacción','Las dos actúan sobre el mismo cuerpo. La pareja del peso es la atracción que el cuerpo ejerce sobre la Tierra.'],
['Olvidar fuerzas en la suma',r`$F=ma$ usa la fuerza neta, no la que tú haces. Falta casi siempre el rozamiento.`]],
test:[
['base','Una nave viaja lejos de todo con los motores apagados. ¿Qué hace?',['Se va frenando poco a poco','Sigue a velocidad constante','Se para en seco'],1,'Sin fuerzas, la velocidad no cambia.'],
['base','Con la misma fuerza neta, ¿qué le pasa a la aceleración si se duplica la masa?',['Se reduce a la mitad','Se duplica','No cambia'],0,r`$a=F/m$.`],
['base','Un camión choca con una bicicleta. ¿Quién ejerce más fuerza sobre el otro?',['El camión','La bicicleta','Los dos lo mismo'],2,'Por la tercera ley. Los daños son distintos porque las masas y la resistencia también lo son.'],
['intermedio','¿Cuál de estos sistemas es inercial?',['Un tren a velocidad constante en vía recta','Un tiovivo en marcha','Un ascensor que arranca'],0,'Los otros dos tienen aceleración.'],
['intermedio','¿Por qué se doblan las rodillas al caer de un salto?',['Para reducir el impulso','Para alargar la frenada','Para reducir el peso'],1,'El impulso es el mismo. Con más tiempo, la fuerza es menor.'],
['intermedio','Un libro está en una mesa. ¿Cuál es la reacción a su peso?',['La fuerza de la mesa sobre el libro','La fuerza del libro sobre la mesa','La fuerza del libro sobre la Tierra'],2,'La pareja intercambia los dos cuerpos: Tierra sobre libro y libro sobre Tierra.'],
['carrera',r`La fuerza depende solo de la posición. ¿Qué cambio facilita integrar?`,[r`$a=v\,\frac{\dd v}{\dd x}$`,r`$a=\frac{\dd v}{\dd t}$`,r`$a=\frac{v}{t}$`],0,r`Queda $mv\,\dd v=F(x)\,\dd x$, con cada variable en un lado.`],
['carrera','¿Qué condiciones determinan el movimiento de una partícula si se conoce la fuerza?',['La posición inicial','La posición y la velocidad iniciales','La posición, la velocidad y la aceleración iniciales'],1,'La ecuación es de segundo orden. La aceleración la da la propia ley.'],
['carrera','Dos cargas en movimiento no cumplen la tercera ley en cada instante. ¿Qué se conserva?',['Nada, la mecánica no vale','Solo la energía','El momento de las cargas y del campo'],2,'El campo electromagnético transporta momento lineal.']],
resumen:['Sin fuerza neta, la velocidad no cambia.',r`$\sum\vec F=m\vec a$ en cualquier sistema inercial.`,'Las fuerzas aparecen por parejas, sobre cuerpos distintos.','Con la fuerza y las condiciones iniciales queda determinado el movimiento.'],
fuentes:[['OpenStax · Física universitaria, 5.2 Primera ley de Newton',OS+'5-2-primera-ley-de-newton'],['OpenStax · Física universitaria, 5.3 Segunda ley de Newton',OS+'5-3-segunda-ley-de-newton'],['OpenStax · Física universitaria, 5.5 Tercera ley de Newton',OS+'5-5-tercera-ley-de-newton'],['Wikipedia · Leyes de Newton',wiki('Leyes_de_Newton')]]
})

ampliar('F03.02',{
minutos:65,
pregunta:'¿Por qué te notas más pesado cuando arranca un ascensor hacia arriba?',
clave:r`Casi todos los problemas de dinámica se resuelven igual: aislar un cuerpo, dibujar **todas** las fuerzas que recibe y aplicar $\sum\vec F=m\vec a$ en cada eje. Lo que notas en el ascensor no es tu peso, sino el empuje del suelo, que tiene que ser mayor para acelerarte.`,
objetivos:['Dibujar el diagrama de cuerpo libre de un objeto.','Calcular la normal y la tensión en vez de suponerlas.','Resolver planos inclinados y sistemas con poleas.','Escribir las ligaduras y tratar cuerdas con masa.'],
requiere:['F03.01'],
abre:['F03.03','F03.04','F03.09'],
matematicas:[
{t:'Descomponer el peso en una cuesta',p:[
r`En una cuesta de ángulo $\theta$ conviene girar los ejes: $x$ a lo largo de la cuesta e $y$ perpendicular. El peso forma un ángulo $\theta$ con la perpendicular, así que sus componentes son $mg\sen\theta$ a favor de la bajada y $mg\cos\theta$ contra el suelo. Prueba con $\theta=0$: la primera es cero y la segunda es todo el peso.`]},
{nivel:'intermedio',t:'Sistemas de dos ecuaciones',p:[
r`Con dos cuerpos unidos salen dos ecuaciones y dos incógnitas, $a$ y $T$. Al sumarlas, la tensión suele desaparecer. De $T-m_1g=m_1a$ y $m_2g-T=m_2a$ se obtiene $(m_2-m_1)g=(m_1+m_2)a$.`]}],
niveles:{
base:[
{t:'Las fuerzas de todos los días',p:[
{lista:[r`**Peso**: la atracción de la Tierra. $P=mg$, siempre hacia abajo. Un kilo pesa $9,81\ud{N}$.`,'**Normal**: el empuje de una superficie, perpendicular a ella. Solo puede empujar, no tirar.','**Tensión**: el tirón de una cuerda, a lo largo de ella. Solo puede tirar.','**Rozamiento**: paralelo a la superficie. Se opone al deslizamiento.']},
r`No confundas masa y peso. En la Luna tu masa es la misma y tu peso, seis veces menor. Seguirías necesitando la misma fuerza para empujar un armario con ruedas.`]},
{t:'El diagrama de cuerpo libre',p:[
{lista:['Elige un cuerpo y rodéalo con una línea imaginaria.','Dibuja el peso.','Recorre la línea y dibuja una fuerza en cada sitio donde algo lo toca.','No dibujes las fuerzas que él hace sobre los demás.','No dibujes la velocidad ni la aceleración como si fueran fuerzas.']},
{figura:esquema({alto:250,titulo:'Bloque en un plano inclinado con su peso, la normal y el rozamiento',piezas:[
['linea',60,220,480,220,{grosor:3}],['linea',60,220,424,10,{grosor:3}],['arco',60,220,70,0,30,'θ'],
['trazo','M224 125L267 100L242 57L199 82Z',{color:'var(--tinta)'}],['circulo',233,91,4,{relleno:'var(--tinta)',color:'var(--tinta)'}],
['flecha',233,91,233,186,'**P**',{color:'var(--c2)'}],['flecha',233,91,192,20,'**N**',{color:'var(--c1)'}],['flecha',233,91,281,63,'**F**_{r}',{color:'var(--c3)',dx:20,dy:4}]]}),pie:'El peso va hacia abajo. La normal es perpendicular al plano. El rozamiento sube, porque el bloque tiende a bajar.'},
'El dibujo es la parte que más errores evita. Si falta una fuerza, ninguna cuenta posterior lo arregla.']}],
intermedio:[
{t:'La normal no es el peso',p:[
r`La normal vale lo que haga falta para que el cuerpo no atraviese la superficie. Se calcula, no se supone:`,
{tabla:{cab:['Situación','Normal'],filas:[['Suelo horizontal, sin nada más',r`$N=mg$`],['Alguien empuja hacia abajo con $F$',r`$N=mg+F$`],['Plano inclinado',r`$N=mg\cos\theta$`],['Ascensor que acelera hacia arriba',r`$N=m(g+a)$`],['Ascensor en caída libre',r`$N=0$`]]}},
r`En el ascensor, la segunda ley da $N-mg=ma$. La báscula mide $N$. Si subes a velocidad constante marca lo de siempre: lo que cambia la lectura es la aceleración, no la velocidad.`]},
{t:'Cuerdas y poleas',p:[
r`Una cuerda ligera transmite la misma tensión en toda su longitud. Una polea ligera y sin rozamiento solo cambia la dirección. Si la cuerda no se estira, los dos cuerpos que une tienen aceleraciones del mismo valor.`,
r`En la **máquina de Atwood**, dos masas cuelgan de una polea. Se escribe la segunda ley de cada una y se resuelve:`,
{f:r`a=\frac{m_2-m_1}{m_1+m_2}\,g\qquad\qquad T=\frac{2m_1m_2}{m_1+m_2}\,g`},
r`Comprueba los extremos. Con masas iguales, $a=0$ y $T=mg$. Si $m_1=0$, la otra cae libremente y la tensión es cero. Un resultado que falla en un caso evidente está mal.`]}],
carrera:[
{t:'Ligaduras',p:[
r`Una **ligadura** es una condición geométrica que reduce las posiciones posibles. Una cuerda inextensible de longitud $\ell$ que pasa por una polea fija impone $x_1+x_2=\text{cte}$. Al derivar dos veces, $\ddot x_1=-\ddot x_2$. Con una polea móvil la condición cambia: si la cuerda baja por los dos lados de la polea móvil, $2x_p+x_1=\text{cte}$ y $\ddot x_1=-2\ddot x_p$. El cuerpo colgado de la polea se mueve la mitad y la cuerda tira de él con el doble de fuerza.`,
r`Las normales y las tensiones son **fuerzas de ligadura**. No se conocen de antemano. Valen justo lo necesario para que se cumpla la condición. En problemas complicados estorban, y la mecánica analítica del bloque F05 consiste en gran parte en librarse de ellas.`,
r`Una superficie solo empuja. Si al resolver sale $N<0$, la suposición de contacto era falsa y el cuerpo se ha despegado. $N=0$ marca el momento del despegue.`]},
{t:'Una cuerda que pesa',p:[
r`Si la cuerda tiene masa por unidad de longitud $\mu$, la tensión cambia de un punto a otro. En una cuerda vertical en reposo se aísla un trozo $\dd y$, con $y$ hacia arriba: $T(y+\dd y)-T(y)-\mu g\,\dd y=0$, luego`,
{f:r`\frac{\dd T}{\dd y}=\mu g\qquad\Rightarrow\qquad T(y)=T_0+\mu g\,y`},
r`Es máxima arriba, donde se sujeta todo lo de abajo. En un cable de acero muy largo el propio peso acaba siendo el problema: se rompe solo cuando $\varrho gL$ alcanza la resistencia del material, sin importar el grosor.`,
r`Si la cuerda cuelga entre dos puntos, su forma es una **catenaria**, $y=c\cosh(x/c)$ con $c=T_h/(\mu g)$, y la componente horizontal $T_h$ es la misma en todos los puntos. En un puente colgante la carga se reparte por metro horizontal y no por metro de cable, y la forma es una parábola.`]}]},
formulas:[
{n:'Peso',f:r`\vec P=m\vec g`,d:r`$g=9,81\ud{m/s^2}$ cerca del suelo. En newtons.`},
{n:'Componentes en un plano inclinado',f:r`P_x=mg\sen\theta,\quad P_y=mg\cos\theta`,d:r`$x$ a lo largo de la cuesta e $y$ perpendicular. $\theta$ es el ángulo con la horizontal.`},
{n:'Máquina de Atwood',f:r`a=\frac{m_2-m_1}{m_1+m_2}g,\quad T=\frac{2m_1m_2}{m_1+m_2}g`,d:'Cuerda y polea sin masa ni rozamiento.'},
{n:'Peso aparente',f:r`N=m(g+a)`,d:r`$a$ es la aceleración del ascensor, positiva hacia arriba.`}],
ejemplo:{t:'Un bloque en la cuesta y otro colgando',p:[
r`Un bloque de $4\ud{kg}$ está en una cuesta lisa de $30^\circ$. Una cuerda paralela a la cuesta pasa por una polea en lo alto y sujeta otro bloque de $3\ud{kg}$ que cuelga. ¿Hacia dónde se mueven, con qué aceleración y con qué tensión?`,
{pasos:[
['Quién gana',r`La cuesta aporta $4g\sen30^\circ=2g$ y el que cuelga, $3g$. Gana el que cuelga y el de la cuesta sube.`],
['Bloque que cuelga',r`Positivo hacia abajo: $3g-T=3a$.`],
['Bloque de la cuesta',r`Positivo cuesta arriba: $T-4g\sen30^\circ=4a$.`],
['Sumar',r`$3g-2g=7a$, luego $a=g/7=1,40\ud{m/s^2}$.`],
['Tensión',r`$T=3(g-a)=3(9,81-1,40)=25,2\ud{N}$.`]]}],
fin:[r`Comprobación con la otra ecuación: $4a+2g=5,61+19,62=25,2\ud{N}$. La tensión es menor que los $29,4\ud{N}$ que pesa el bloque colgado, como debe ser si baja acelerando.`],
comprueba:[['(3[kg]-4[kg]*sen(30[°]))*g/(7[kg])',1.4,'m/s^2'],['3[kg]*(g-g/7)',25.2,'N'],['4[kg]*g/7+4[kg]*g*sen(30[°])',25.2,'N']]},
ejercicios:[
{nivel:'base',p:r`¿Cuánto pesa en la Luna una persona de 75 kg? Allí $g=1,62\ud{m/s^2}$.`,calc:'75[kg]*1.62[m/s^2]',r:121.5,u:'N',pista:'Masa por la gravedad del lugar.',sol:r`$75\cdot1,62=121,5\ud{N}$, frente a los 736 N de la Tierra.`},
{nivel:'base',p:'Una caja de 20 kg está en el suelo y tú la empujas hacia abajo con 50 N. ¿Cuánto vale la normal?',calc:'20[kg]*g+50[N]',r:246,u:'N',pista:'El suelo sostiene el peso y además tu empujón.',sol:r`$N=20\cdot9,81+50=196+50=246\ud{N}$.`},
{nivel:'intermedio',p:r`Un trineo se suelta en una cuesta helada de $25^\circ$, sin rozamiento. ¿Con qué aceleración baja?`,calc:'g*sen(25[°])',r:4.15,u:'m/s^2',pista:'La masa se va.',sol:r`$ma=mg\sen25^\circ$. $a=9,81\cdot0,423=4,15\ud{m/s^2}$.`},
{nivel:'intermedio',p:r`Una persona de 70 kg va en un ascensor que acelera hacia arriba a $2\ud{m/s^2}$. ¿Qué fuerza ejerce el suelo sobre ella?`,calc:'70[kg]*(g+2[m/s^2])',r:827,u:'N',pista:r`$N-mg=ma$.`,sol:r`$N=70\cdot(9,81+2)=827\ud{N}$. En reposo serían 687 N.`},
{nivel:'carrera',p:'Dos masas de 3 y 5 kg cuelgan de una polea ideal. ¿Cuál es la tensión de la cuerda?',calc:'2*3[kg]*5[kg]/(8[kg])*g',r:36.8,u:'N',pista:'Es la máquina de Atwood.',sol:r`$T=\frac{2\cdot3\cdot5}{8}\cdot9,81=36,8\ud{N}$. Queda entre los dos pesos, 29,4 y 49,1 N.`},
{nivel:'carrera',p:'De una cuerda de 10 m, que tiene 0,4 kg por metro, cuelga una carga de 20 kg. ¿Qué tensión hay en el punto más alto?',calc:'(20[kg]+0.4[kg/m]*10[m])*g',r:235,u:'N',pista:'Arriba se sostiene la carga y toda la cuerda.',sol:r`$T=(20+0,4\cdot10)\cdot9,81=235\ud{N}$. Abajo, junto a la carga, son 196 N.`}],
errores:[
[r`Escribir siempre $N=mg$`,'Solo vale en un suelo horizontal, sin aceleración vertical y sin otras fuerzas verticales.'],
['Añadir una «fuerza del movimiento»','Si no puedes decir qué cuerpo ejerce una fuerza, esa fuerza no existe.'],
['Suponer que la tensión es el peso de lo que cuelga','Solo si está en reposo o a velocidad constante. Si baja acelerando es menor, y si sube acelerando, mayor.']],
test:[
['base','¿Qué dirección tiene la normal?',['Vertical','Paralela a la superficie','Perpendicular a la superficie'],2,'En una cuesta no es vertical.'],
['base','Llevas una caja a la Luna. ¿Qué cambia?',['Su peso','Su masa','Su peso y su masa'],0,'La masa es propia del cuerpo.'],
['base','¿Qué se dibuja en el diagrama de cuerpo libre de una lámpara colgada?',['El peso y la fuerza sobre el techo','El peso y la tensión del cable','Solo el peso'],1,'Solo las fuerzas que recibe la lámpara.'],
['intermedio','Un ascensor sube a velocidad constante. ¿Qué marca la báscula?',['Tu peso normal','Más que tu peso','Menos que tu peso'],0,'Sin aceleración, la normal es igual al peso.'],
['intermedio','En una cuesta, ¿qué le pasa a la normal al aumentar el ángulo?',['Aumenta','Disminuye','No cambia'],1,r`$N=mg\cos\theta$.`],
['intermedio','En una máquina de Atwood las dos masas son iguales. ¿Qué ocurre si les das un empujón?',['Se paran enseguida','Aceleran','Siguen a velocidad constante'],2,r`$a=0$. Sin rozamiento, la velocidad se mantiene.`],
['carrera',r`Al resolver un problema sale $N=-12\ud{N}$ en una superficie que no puede tirar. ¿Qué significa?`,['Que hay que cambiar el signo','Que el cuerpo se ha despegado','Que el eje estaba al revés'],1,'La hipótesis de contacto no se cumple y hay que rehacer el problema con $N=0$.'],
['carrera','¿Dónde es mayor la tensión en una cuerda pesada que cuelga?',['En el extremo de abajo','En el centro','En el extremo de arriba'],2,'Allí sostiene todo lo que hay debajo.'],
['carrera','En un polipasto con una polea móvil, tiras 2 m de cuerda. ¿Cuánto sube la carga?',['1 m','2 m','4 m'],0,'La cuerda recogida se reparte entre los dos ramales que sostienen la polea.']],
resumen:['Aislar, dibujar, elegir ejes y aplicar la segunda ley en cada uno.','La normal y la tensión se calculan, no se suponen.','Una cuerda ideal transmite la misma tensión y obliga a moverse igual.',r`Cuando $N=0$, el cuerpo se despega.`],
fuentes:[['OpenStax · Física universitaria, 5.6 Fuerzas comunes',OS+'5-6-fuerzas-comunes'],['OpenStax · Física universitaria, 5.7 Dibujar diagramas de cuerpo libre',OS+'5-7-dibujar-diagramas-de-cuerpo-libre'],['OpenStax · Física universitaria, 6.1 Resolución de problemas con las leyes de Newton',OS+'6-1-resolucion-de-problemas-con-las-leyes-de-newton']]
})

ampliar('F03.03',{
minutos:70,
pregunta:'¿Por qué cuesta más arrancar un mueble que mantenerlo en marcha?',
clave:r`El rozamiento entre sólidos tiene dos caras. Mientras no hay deslizamiento se ajusta a lo que haga falta, hasta un máximo $\mu_eN$. Cuando desliza vale $\mu_cN$, algo menos. En un fluido es distinto: el arrastre crece con la velocidad y acaba fijando una velocidad límite.`,
objetivos:['Decidir si un cuerpo desliza y calcular el rozamiento en cada caso.','Obtener el coeficiente de rozamiento a partir de un ángulo.','Calcular distancias de frenado y velocidades límite.','Resolver el movimiento con arrastre lineal y el rozamiento de una cuerda enrollada.'],
requiere:['F03.02','F02.05'],
abre:['F03.04','F03.09','F04.05','F06.07'],
matematicas:[
{t:'Desigualdades',p:[
r`El rozamiento estático cumple $F_r\le\mu_eN$. No es una igualdad: dice hasta dónde puede llegar. Se calcula la fuerza que haría falta para que el cuerpo no se moviera y se compara con el máximo. Si no llega, el cuerpo desliza.`]},
{nivel:'carrera',t:'Ecuación con término lineal',p:[
r`$\frac{\dd v}{\dd t}=g-\frac v\tau$ se resuelve con el cambio $u=v-g\tau$, que da $\frac{\dd u}{\dd t}=-\frac u\tau$ y $u=u_0e^{-t/\tau}$. La constante $\tau$ es un tiempo: el que tarda la diferencia con el valor final en reducirse al $37\ud{\%}$.`]}],
niveles:{
base:[
{t:'Estático y cinético',p:[
'Empujas un armario con poca fuerza y no se mueve. El suelo responde con un rozamiento igual a tu empujón. Empujas más y sigue quieto, porque el rozamiento también ha crecido. Llega un momento en que no puede más y el armario arranca de golpe.',
{tabla:{cab:['Tipo','Cuándo','Cuánto vale'],filas:[['Estático','No hay deslizamiento',r`Lo necesario, hasta $\mu_eN$`],['Cinético','Hay deslizamiento',r`$\mu_cN$, casi sin depender de la velocidad`]]}},
r`$N$ es la fuerza normal y $\mu$, el **coeficiente de rozamiento**, un número sin unidades que depende de las dos superficies. Los valores son orientativos:`,
{tabla:{cab:['Superficies',r`$\mu_e$`,r`$\mu_c$`],filas:[['Caucho y asfalto seco','1,0','0,7'],['Caucho y asfalto mojado','de 0,5 a 0,7','de 0,3 a 0,5'],['Madera y madera','0,5','0,3'],['Acero y acero','0,6','0,3'],['Esquí y nieve','0,1','0,05']]}}]},
{t:'El rozamiento no siempre frena',p:[
'Se opone al **deslizamiento** entre las superficies, no al movimiento del cuerpo. Al andar, tu pie empuja el suelo hacia atrás y el rozamiento te lleva hacia delante. Sobre hielo no puedes avanzar justo porque falta.',
'Las ruedas motrices de un coche funcionan igual. Mientras no patinan, el rozamiento es estático y puede ser mayor. Por eso el ABS evita que se bloqueen al frenar: con la rueda rodando el agarre es mejor y además se puede girar.']}],
intermedio:[
{t:'Medir el coeficiente con una tabla',p:[
r`Pon un bloque sobre una tabla y ve levantándola. Aguanta mientras $mg\sen\theta\le\mu_e\,mg\cos\theta$. En el ángulo en que empieza a moverse,`,
{f:r`\tg\theta_c=\mu_e`},
r`La masa no aparece. Un bloque pesado y otro ligero del mismo material resbalan con el mismo ángulo. Una vez en marcha, la aceleración es $a=g(\sen\theta-\mu_c\cos\theta)$.`,
r`En una frenada con las ruedas bloqueadas, el rozamiento es la única fuerza horizontal: $a=\mu_cg$. La distancia es $d=\frac{v^2}{2\mu_cg}$. Tampoco depende de la masa, y al doble de velocidad se necesita cuatro veces más.`]},
{t:'Dentro de un fluido',p:[
r`El aire y el agua frenan de otra manera. Para objetos grandes o rápidos, el arrastre es cuadrático:`,
{f:r`F_a=\tfrac12\,C\,\varrho\,A\,v^2`},
r`$\varrho$ es la densidad del fluido, $A$ el área de frente y $C$ el coeficiente de arrastre, de $0,47$ para una esfera y en torno a $0,3$ para un coche. Al caer, el arrastre crece hasta igualar al peso y se llega a la **velocidad límite**:`,
{f:r`v_L=\sqrt{\frac{2mg}{C\varrho A}}`},
r`La potencia para vencerlo es $F_av$ y crece con $v^3$. Pasar de 100 a 120 km/h sube el arrastre un $44\ud{\%}$.`]}],
carrera:[
{t:'Arrastre lineal: la ley de Stokes',p:[
r`Si el objeto es muy pequeño o muy lento, manda la viscosidad y el arrastre es proporcional a la velocidad. Para una esfera de radio $r$ en un fluido de viscosidad $\eta$, $F=6\pi\eta rv$, siempre que el número de Reynolds sea mucho menor que 1 ([[F01.03]]). La caída desde el reposo, sin contar el empuje del fluido, es`,
{f:r`v(t)=v_L\left(1-e^{-t/\tau}\right)\qquad v_L=\frac{mg}{6\pi\eta r}=\frac{2\varrho_sgr^2}{9\eta}\qquad\tau=\frac{v_L}{g}`},
r`La dependencia con $r^2$ explica por qué las gotitas de una nube, de unas 10 micras, tardan horas en bajar cien metros y una corriente de aire basta para sostenerlas.`]},
{t:'De dónde sale el coeficiente',p:[
r`Dos superficies «lisas» solo se tocan en las puntas de sus rugosidades. El área real de contacto es una fracción minúscula de la aparente, y crece en proporción a la carga porque las puntas se aplastan. Romper esas uniones cuesta una fuerza proporcional al área real, y de ahí $F_r\propto N$, sin que importe el área aparente.`,
r`Es una ley empírica y tiene excepciones. En el caucho y en los materiales muy blandos $\mu$ baja al aumentar la carga. A escala atómica o con lubricantes manda otra física.`]},
{t:'Una cuerda enrollada en un poste',p:[
r`Un marinero sujeta un barco con dos vueltas de cabo en un noray. En un arco $\dd\varphi$ la normal es $\dd N=T\,\dd\varphi$ y, a punto de deslizar, $\dd T=\mu\,\dd N$. Entonces $\frac{\dd T}{T}=\mu\,\dd\varphi$:`,
{f:r`T_2=T_1\,e^{\mu\varphi}`},
r`El radio del poste no influye. Con $\mu=0,3$, cada vuelta completa multiplica la tensión por $e^{0,6\pi}=6,6$. Es la **ecuación del cabrestante**, y también explica por qué aguantan los nudos.`]}]},
formulas:[
{n:'Rozamiento estático',f:r`F_r\le\mu_e\,N`,d:'Vale lo necesario para impedir el deslizamiento, hasta ese máximo.'},
{n:'Rozamiento cinético',f:r`F_r=\mu_c\,N`,d:'En sentido contrario a la velocidad relativa de las superficies.'},
{n:'Ángulo crítico',f:r`\tg\theta_c=\mu_e`,d:'Inclinación a la que un cuerpo empieza a resbalar por su peso.'},
{n:'Arrastre cuadrático',f:r`F_a=\tfrac12C\varrho Av^2`,d:r`Reynolds alto. $\varrho$ es la densidad del fluido y $A$, el área frontal.`},
{n:'Ley de Stokes',f:r`F=6\pi\eta rv`,d:r`Esfera con Reynolds mucho menor que 1. $\eta$ en $\mathrm{Pa\,s}$.`}],
ejemplo:{t:'Tirar de una caja con una cuerda inclinada',p:[
r`Tiras de una caja de $20\ud{kg}$ con una cuerda que forma $30^\circ$ con el suelo y una fuerza de $80\ud{N}$. La caja ya se desliza y $\mu_c=0,25$. ¿Con qué aceleración?`,
{pasos:[
['Componentes del tirón',r`Horizontal, $80\cos30^\circ=69,3\ud{N}$. Vertical, $80\sen30^\circ=40,0\ud{N}$ hacia arriba.`],
['Normal',r`En vertical no hay aceleración: $N+40-196,2=0$, luego $N=156,2\ud{N}$. Es menor que el peso.`],
['Rozamiento',r`$F_r=0,25\cdot156,2=39,1\ud{N}$.`],
['Segunda ley en horizontal',r`$69,3-39,1=20\,a$, y $a=1,51\ud{m/s^2}$.`]]}],
fin:[r`¿Mejor tirar en horizontal? Entonces $F_r=49,1\ud{N}$ y $a=(80-49,1)/20=1,55\ud{m/s^2}$. Casi igual. El mejor ángulo cumple $\tg\theta=\mu_c$, aquí $14^\circ$, y da $1,67\ud{m/s^2}$. Empujar hacia abajo sería lo peor, porque aumenta la normal.`],
comprueba:[['20[kg]*g-80[N]*sen(30[°])',156.2,'N'],['(80[N]*cos(30[°])-0.25*(20[kg]*g-80[N]*sen(30[°])))/(20[kg])',1.51,'m/s^2'],['(80[N]-0.25*20[kg]*g)/(20[kg])',1.55,'m/s^2'],['atan(0.25)',14.04,'°'],['(80[N]*cos(14[°])-0.25*(20[kg]*g-80[N]*sen(14[°])))/(20[kg])',1.67,'m/s^2']]},
ejercicios:[
{nivel:'base',p:r`Una caja de 30 kg está en un suelo con $\mu_e=0,4$. ¿Qué fuerza horizontal hay que superar para que empiece a moverse?`,calc:'0.4*30[kg]*g',r:118,u:'N',pista:r`El máximo es $\mu_eN$.`,sol:r`$0,4\cdot30\cdot9,81=118\ud{N}$.`},
{nivel:'base',p:'Para arrastrar un trineo de 20 kg a velocidad constante haces una fuerza horizontal de 60 N. ¿Cuánto vale el coeficiente de rozamiento cinético?',calc:'60[N]/(20[kg]*g)',r:0.306,u:'',pista:'A velocidad constante, tu fuerza iguala al rozamiento.',sol:r`$\mu_c=60/196,2=0,306$.`},
{nivel:'intermedio',p:r`Un bloque sobre una tabla tiene $\mu_e=0,5$. ¿Con qué ángulo empieza a resbalar?`,calc:'atan(0.5)',r:26.6,u:'°',pista:r`$\tg\theta_c=\mu_e$.`,sol:r`$\theta_c=\arctan0,5=26,6^\circ$.`},
{nivel:'intermedio',p:r`Un coche va a 90 km/h y bloquea las ruedas. Con $\mu_c=0,7$, ¿cuántos metros deslizará?`,calc:'(90[km/h])^2/(2*0.7*g)',r:45.5,u:'m',pista:r`$a=\mu_cg$ y $v^2=2ad$.`,sol:r`$25^2/(2\cdot0,7\cdot9,81)=625/13,73=45,5\ud{m}$. Falta sumar el tiempo de reacción.`},
{nivel:'carrera',p:r`¿A qué velocidad límite cae una gotita de nube de $10\ud{\mu m}$ de radio? Viscosidad del aire, $1,8\cdot10^{-5}\ud{Pa\,s}$. Densidad del agua, $1000\ud{kg/m^3}$. Da el resultado en mm/s.`,calc:'2*1000[kg/m^3]*g*(10[μm])^2/(9*1.8e-5[Pa*s])',r:12.1,u:'mm/s',pista:r`$v_L=\frac{2\varrho gr^2}{9\eta}$.`,sol:r`$\frac{2\cdot1000\cdot9,81\cdot10^{-10}}{9\cdot1,8\cdot10^{-5}}=0,0121\ud{m/s}=12,1\ud{mm/s}$. El Reynolds es de $0,016$, así que la ley de Stokes vale.`},
{nivel:'carrera',p:r`Un cabo da 3 vueltas a un noray con $\mu=0,3$. ¿Por cuánto se multiplica la fuerza de quien lo sujeta?`,calc:'exp(0.3*3*2*pi)',r:286,u:'',pista:r`$\varphi=6\pi$ radianes.`,sol:r`$e^{0,3\cdot18,85}=e^{5,65}=286$. Con 10 kg de esfuerzo se aguantan casi 3 toneladas.`}],
errores:[
[r`Usar $F_r=\mu_eN$ cuando nada se mueve`,'Ese es el máximo. Si empujas con 5 N y el mueble no se mueve, el rozamiento es de 5 N.'],
['Creer que más superficie de contacto da más rozamiento','En el modelo habitual no influye. Los neumáticos anchos ayudan por otras razones, como el calor y el desgaste.'],
['Poner siempre el rozamiento en contra de la velocidad','Es contrario al deslizamiento. En una caja que viaja sobre un camión que acelera, el rozamiento va hacia delante.']],
test:[
['base',r`Empujas un sofá con 100 N y no se mueve. ¿Cuánto vale el rozamiento?`,['100 N','Más de 100 N','Cero'],0,'La suma de fuerzas tiene que ser cero.'],
['base','¿Qué unidades tiene el coeficiente de rozamiento?',['Newtons','Metros por segundo','Ninguna'],2,'Es un cociente entre dos fuerzas.'],
['base','¿Qué fuerza te hace avanzar al caminar?',['La normal','El rozamiento del suelo','Tu peso'],1,'Empujas el suelo hacia atrás y él te empuja hacia delante.'],
['intermedio','Dos coches iguales, uno cargado y otro vacío, bloquean las ruedas a la misma velocidad. ¿Cuál se para antes?',['El vacío','El cargado','Los dos a la vez'],2,r`$a=\mu_cg$ no depende de la masa.`],
['intermedio','¿Por cuánto se multiplica el arrastre del aire al duplicar la velocidad?',['4','2','8'],0,r`$F_a\propto v^2$.`],
['intermedio',r`Un paracaidista ha llegado a la velocidad límite. ¿Qué ocurre?`,['Deja de caer','La fuerza neta es cero','El arrastre es cero'],1,'El arrastre iguala al peso y la velocidad se mantiene.'],
['carrera','¿Por cuánto se multiplica la velocidad límite de Stokes al duplicar el radio de la gota?',['2','8','4'],2,r`$v_L\propto r^2$.`],
['carrera',r`En la ecuación del cabrestante, ¿qué dato no influye?`,['El ángulo abrazado','El radio del poste','El coeficiente de rozamiento'],1,r`$T_2=T_1e^{\mu\varphi}$.`],
['carrera',r`¿Por qué $F_r$ es proporcional a $N$ en muchos materiales?`,['El área real de contacto crece con la carga','El área aparente crece con la carga','La velocidad crece con la carga'],0,'Las puntas de las rugosidades se aplastan más.']],
resumen:[r`El rozamiento estático se ajusta, hasta $\mu_eN$. El cinético vale $\mu_cN$.`,r`Un cuerpo resbala cuando $\tg\theta>\mu_e$.`,r`El arrastre de los fluidos crece con $v^2$, o con $v$ si domina la viscosidad.`,r`Una cuerda enrollada multiplica la fuerza por $e^{\mu\varphi}$.`],
fuentes:[['OpenStax · Física universitaria, 6.2 Fricción',OS+'6-2-friccion'],['OpenStax · Física universitaria, 6.4 Fuerza de arrastre y velocidad límite',OS+'6-4-fuerza-de-arrastre-y-velocidad-limite'],['Wikipedia · Fricción',wiki('Fricci%C3%B3n')]]
})

ampliar('F03.04',{
minutos:60,
pregunta:'¿Qué fuerza empuja a un coche hacia dentro en una curva?',
clave:r`Para girar hace falta una fuerza neta hacia el centro, de valor $mv^2/R$. No es una fuerza nueva: la ponen las de siempre, ya sea el rozamiento, la normal, una tensión o la gravedad. Si no llegan a ese valor, el cuerpo se va por la tangente.`,
objetivos:['Identificar qué fuerza hace de centrípeta en cada caso.','Calcular la velocidad máxima en una curva con y sin peralte.','Resolver el péndulo cónico y el rizo vertical.','Combinar peralte y rozamiento.'],
requiere:['F03.02','F03.03','F02.07'],
abre:['F03.05','F03.10','F03.11'],
matematicas:[
{t:'Elegir el eje hacia el centro',p:[
r`En un movimiento circular se toma un eje dirigido al centro. La segunda ley en ese eje es $\sum F_{\text{centro}}=\frac{mv^2}{R}$. Las fuerzas que van hacia el centro son positivas y las que van hacia fuera, negativas. El otro eje se elige perpendicular.`]},
{nivel:'intermedio',t:'Dividir dos ecuaciones',p:[
r`De $N\sen\theta=\frac{mv^2}{R}$ y $N\cos\theta=mg$ no hace falta despejar $N$. Al dividir la primera entre la segunda desaparecen $N$ y $m$, y queda $\tg\theta=\frac{v^2}{gR}$.`]}],
niveles:{
base:[
{t:'Girar cuesta una fuerza',p:[
r`Un cuerpo que gira cambia de dirección todo el rato, así que acelera hacia el centro con $a=v^2/R$ ([[F02.07]]). Por la segunda ley necesita una fuerza hacia el centro:`,
{f:r`F_c=\frac{mv^2}{R}=m\,\omega^2R`},
'«Centrípeta» no es el nombre de una fuerza, sino del trabajo que hace. Según el caso lo hace una u otra:',
{tabla:{cab:['Situación','Qué fuerza tira hacia el centro'],filas:[['Honda o martillo','La tensión de la cuerda'],['Coche en una curva llana','El rozamiento de las ruedas'],['Luna alrededor de la Tierra','La gravedad'],['Ropa en la centrifugadora','La normal del tambor']]}},
'Si se corta la cuerda, la piedra no sale hacia fuera. Sigue recta, en la dirección que llevaba, tangente al círculo.']},
{t:'Las curvas y la velocidad',p:[
r`La fuerza necesaria crece con el **cuadrado** de la velocidad. Tomar una curva a 100 en vez de a 50 pide cuatro veces más agarre. Y cuanto más cerrada es la curva, más pequeña es $R$ y más fuerza hace falta.`,
'Con lluvia el agarre baja y el suelo ya no puede dar la fuerza que pide la curva. El coche sigue más recto de lo que marca el volante. No lo empuja nada hacia fuera. Le falta fuerza hacia dentro.']}],
intermedio:[
{t:'Curva llana y curva con peralte',p:[
r`En una curva llana el rozamiento es estático, porque la rueda no resbala hacia los lados. Como mucho vale $\mu_emg$:`,
{f:r`\frac{mv^2}{R}\le\mu_e\,mg\qquad\Rightarrow\qquad v_{\max}=\sqrt{\mu_e\,g\,R}`},
r`Al inclinar la calzada un ángulo $\theta$, la normal se tuerce hacia el centro y ayuda. A una velocidad concreta basta ella sola, sin rozamiento:`,
{f:r`\tg\theta=\frac{v^2}{gR}`},
r`Es la velocidad de diseño. Las vías del tren y los velódromos se calculan así. Un avión hace lo mismo al alabear para virar.`]},
{t:'El rizo de la montaña rusa',p:[
r`En lo más alto de un rizo de radio $R$, el peso y la normal apuntan los dos hacia el centro: $N+mg=\frac{mv^2}{R}$. Si la velocidad baja, la normal también. En el límite, $N=0$ y`,
{f:r`v_{\min}=\sqrt{gR}`},
r`Más despacio, el vagón se despegaría. En lo más bajo la normal va hacia el centro y el peso, en contra: $N=mg+\frac{mv^2}{R}$. Ahí es donde te notas aplastado contra el asiento.`]}],
carrera:[
{t:'Peralte con rozamiento',p:[
r`Con peralte y agarre a la vez hay un intervalo de velocidades seguras. A la velocidad máxima el rozamiento apunta hacia abajo de la pendiente. En horizontal y en vertical:`,
{f:r`N\sen\theta+\mu N\cos\theta=\frac{mv^2}{R}\qquad N\cos\theta-\mu N\sen\theta=mg`},
{f:r`v_{\max}=\sqrt{gR\,\frac{\sen\theta+\mu\cos\theta}{\cos\theta-\mu\sen\theta}}=\sqrt{gR\tg(\theta+\theta_c)},\qquad\tg\theta_c=\mu`},
r`Si $\theta+\theta_c\ge90^\circ$ no hay velocidad máxima. La mínima se obtiene cambiando el signo de $\mu$, y es cero si $\theta\le\theta_c$: el coche puede pararse en la curva sin resbalar hacia abajo.`]},
{t:'Una superficie que gira',p:[
r`Un cubo de agua que gira a $\omega$ constante forma un hueco. Una porción de superficie está en equilibrio relativo, con la fuerza del resto del líquido perpendicular a ella. Con el mismo razonamiento del peralte, la pendiente es $\frac{\dd z}{\dd\varrho}=\frac{\omega^2\varrho}{g}$, luego`,
{f:r`z=\frac{\omega^2\varrho^2}{2g}`},
r`Es un paraboloide. Los telescopios de espejo líquido aprovechan esa forma: una cubeta de mercurio que gira despacio da un espejo casi perfecto, aunque solo puede mirar hacia arriba.`]},
{t:'Cuando la rapidez también cambia',p:[
r`Si además hay fuerza en la dirección del movimiento, la rapidez varía. Se usan las dos ecuaciones a la vez: $\sum F_n=\frac{mv^2}{\varrho}$ y $\sum F_t=m\frac{\dd v}{\dd t}$, con $\varrho$ el radio de curvatura en ese punto.`,
r`En un péndulo simple de longitud $\ell$, la tangencial es $-mg\sen\theta=m\ell\ddot\theta$ y la normal, $T-mg\cos\theta=\frac{mv^2}{\ell}$. La tensión es máxima abajo. Si se suelta desde la horizontal, $v^2=2g\ell$ y $T=3mg$, sea cual sea la longitud de la cuerda.`]}]},
formulas:[
{n:'Fuerza centrípeta',f:r`F_c=\frac{mv^2}{R}=m\omega^2R`,d:'Es la suma de las componentes hacia el centro de las fuerzas reales.'},
{n:'Velocidad máxima en curva llana',f:r`v_{\max}=\sqrt{\mu_egR}`,d:'No depende de la masa del vehículo.'},
{n:'Peralte sin rozamiento',f:r`\tg\theta=\frac{v^2}{gR}`,d:'También da la inclinación de un péndulo cónico y la de un ciclista.'},
{n:'Velocidad mínima en lo alto de un rizo',f:r`v_{\min}=\sqrt{gR}`,d:'Vagón apoyado por dentro o piedra atada a una cuerda.'}],
ejemplo:{t:'El péndulo cónico',p:[
r`Una bola de $0,5\ud{kg}$ cuelga de un hilo de $1,2\ud{m}$ y describe un círculo horizontal. El hilo forma $35^\circ$ con la vertical. Halla la tensión, la velocidad y el periodo.`,
{pasos:[
['Eje vertical',r`No hay aceleración: $T\cos35^\circ=mg$. $T=\frac{0,5\cdot9,81}{0,819}=5,99\ud{N}$.`],
['Radio',r`$R=1,2\sen35^\circ=0,688\ud{m}$. El radio es el del círculo, no la longitud del hilo.`],
['Eje hacia el centro',r`$T\sen35^\circ=\frac{mv^2}{R}$. Al dividir entre la primera, $v=\sqrt{gR\tg35^\circ}$.`],
['Velocidad',r`$v=\sqrt{9,81\cdot0,688\cdot0,700}=2,17\ud{m/s}$.`],
['Periodo',r`$\frac{2\pi R}{v}=1,99\ud{s}$.`]]}],
fin:[r`El periodo también se puede escribir $2\pi\sqrt{\ell\cos\theta/g}$. Solo depende de la **altura** del cono, $\ell\cos\theta$. Para ángulos pequeños coincide con el del péndulo simple.`],
comprueba:[['0.5[kg]*g/cos(35[°])',5.99,'N'],['sqrt(g*1.2[m]*sen(35[°])*tan(35[°]))',2.174,'m/s'],['2*pi*sqrt(1.2[m]*cos(35[°])/g)',1.99,'s'],['2*pi*1.2[m]*sen(35[°])/sqrt(g*1.2[m]*sen(35[°])*tan(35[°]))',1.99,'s']]},
ejercicios:[
{nivel:'base',p:'Un coche de 1000 kg toma una curva de 50 m de radio a 15 m/s. ¿Qué fuerza hacia el centro necesita?',calc:'1000[kg]*(15[m/s])^2/(50[m])',r:4500,u:'N',pista:r`$mv^2/R$.`,sol:r`$1000\cdot225/50=4500\ud{N}$. La pone el rozamiento de los neumáticos.`},
{nivel:'base',p:'Una honda hace girar una piedra de 0,2 kg en un círculo horizontal de 0,8 m de radio, a 10 rad/s. ¿Qué fuerza hace la cuerda hacia el centro?',calc:'0.2[kg]*(10[rad/s])^2*0.8[m]',r:16,u:'N',pista:r`$m\omega^2R$.`,sol:r`$0,2\cdot100\cdot0,8=16\ud{N}$, ocho veces el peso de la piedra.`},
{nivel:'intermedio',p:r`¿Cuál es la velocidad máxima en una curva llana de 60 m de radio con $\mu_e=0,8$?`,calc:'sqrt(0.8*g*60[m])',r:21.7,u:'m/s',pista:r`$\sqrt{\mu_egR}$.`,sol:r`$\sqrt{0,8\cdot9,81\cdot60}=21,7\ud{m/s}$, unos 78 km/h.`},
{nivel:'intermedio',p:'¿Qué peralte necesita una curva de 200 m de radio para tomarla a 25 m/s sin depender del rozamiento?',calc:'atan((25[m/s])^2/(g*200[m]))',r:17.7,u:'°',pista:r`$\tg\theta=v^2/(gR)$.`,sol:r`$\tg\theta=625/1962=0,319$ y $\theta=17,7^\circ$. En carreteras no se suele pasar de unos 5°, y el resto lo pone el agarre.`},
{nivel:'carrera',p:'Un rizo de montaña rusa tiene 8 m de radio en su parte alta. ¿Qué velocidad mínima debe llevar allí el vagón?',calc:'sqrt(g*8[m])',r:8.86,u:'m/s',pista:r`En el límite, $N=0$.`,sol:r`$\sqrt{9,81\cdot8}=8,86\ud{m/s}$. En la práctica llevan ruedas también por debajo y mucha más velocidad.`},
{nivel:'carrera',p:r`Una curva de 100 m de radio tiene un peralte de $20^\circ$ y $\mu_e=0,5$. ¿Cuál es la velocidad máxima?`,calc:'sqrt(g*100[m]*tan(20[°]+atan(0.5)))',r:32.2,u:'m/s',pista:r`$\sqrt{gR\tg(\theta+\theta_c)}$, con $\tg\theta_c=\mu_e$.`,sol:r`$\theta_c=26,6^\circ$. $\tg46,6^\circ=1,056$. $v=\sqrt{981\cdot1,056}=32,2\ud{m/s}$. Sin peralte serían $22,1\ud{m/s}$.`}],
errores:[
['Dibujar la centrípeta como una fuerza más','Si ya has dibujado la tensión, el peso y la normal, no falta nada. La centrípeta es la suma de ellas hacia el centro.'],
['Añadir una fuerza centrífuga desde el suelo','Visto desde fuera, nada empuja hacia fuera. Esa fuerza solo aparece al escribir las ecuaciones desde el sistema que gira.'],
['Usar la longitud del hilo como radio en el péndulo cónico',r`El radio del círculo es $\ell\sen\theta$.`]],
test:[
['base','Se rompe la cuerda de una honda. ¿Hacia dónde sale la piedra?',['Hacia fuera, alejándose del centro','En línea recta, por la tangente','Sigue girando un poco'],1,'Sin fuerza, conserva la velocidad que llevaba en ese instante.'],
['base','¿Cuántas veces más agarre pide una curva al doble de velocidad?',['Dos','Ocho','Cuatro'],2,r`La fuerza va con $v^2$.`],
['base','¿Qué fuerza hace girar a la Luna?',['La gravedad','La centrífuga','La inercia'],0,'La gravedad de la Tierra hace de centrípeta.'],
['intermedio','Una curva peraltada se toma a la velocidad de diseño. ¿Cuánto vale el rozamiento lateral?',['Es máximo','Cero','Igual al peso'],1,'Basta la componente horizontal de la normal.'],
['intermedio','En lo más bajo de un columpio, ¿cómo es la tensión comparada con el peso?',['Mayor','Menor','Igual'],0,r`$T-mg=mv^2/\ell$.`],
['intermedio','Un camión y una moto tienen el mismo coeficiente de rozamiento. ¿Cuál puede tomar más rápido una curva llana?',['El camión','La moto','Los dos igual'],2,'La masa se cancela. En la práctica influyen la suspensión y el riesgo de volcar.'],
['carrera','Un péndulo se suelta desde la horizontal. ¿Cuánto vale la tensión en el punto más bajo?',[r`$2mg$`,r`$mg$`,r`$3mg$`],2,r`$v^2=2g\ell$ y $T=mg+mv^2/\ell$.`],
['carrera','¿Qué forma toma la superficie del agua en un cubo que gira?',['Un paraboloide','Un cono','Una semiesfera'],0,r`$z=\omega^2\varrho^2/(2g)$.`],
['carrera','Un coche parado en una curva peraltada no resbala. ¿Qué se sabe?',['Que el peralte es el de diseño',r`Que $\tg\theta\le\mu_e$`,'Que no hay rozamiento'],1,'El rozamiento estático lo sujeta hacia arriba de la pendiente.']],
resumen:['Girar exige una fuerza neta hacia el centro.',r`Vale $mv^2/R$ y la aportan las fuerzas de siempre.`,'El peralte inclina la normal para que ayude a girar.',r`En lo alto de un rizo, el contacto se pierde si $v<\sqrt{gR}$.`],
fuentes:[['OpenStax · Física universitaria, 6.3 Fuerza centrípeta',OS+'6-3-fuerza-centripeta'],['Wikipedia · Fuerza centrípeta',wiki('Fuerza_centr%C3%ADpeta')]]
})

ampliar('F03.05',{
minutos:65,
pregunta:'En una curva sientes que algo te empuja hacia la puerta del coche. ¿Existe esa fuerza?',
clave:r`Desde la calle no: tú sigues recto y la puerta viene hacia ti. Desde dentro del coche, que acelera, hay que añadir una **fuerza de inercia** $-m\vec a_0$ para que las cuentas salgan. No la ejerce nadie, pero permite usar las leyes de Newton en un sistema que no es inercial.`,
objetivos:['Decidir cuándo hacen falta fuerzas de inercia.','Usar la fuerza de inercia en sistemas que aceleran en línea recta.','Calcular la fuerza centrífuga y la de Coriolis en sistemas que giran.','Explicar el péndulo de Foucault y el principio de equivalencia.'],
requiere:['F03.01','F03.04','F02.10'],
abre:['F03.12','F12.08'],
matematicas:[
{t:'Pasar un término al otro lado',p:[
r`Desde fuera, un cuerpo que viaja con un vehículo cumple $\sum\vec F=m\vec a_0$. Se puede escribir $\sum\vec F-m\vec a_0=0$. Es la misma ecuación. Quien va dentro la lee como un equilibrio entre las fuerzas reales y una más, $-m\vec a_0$.`]},
{nivel:'carrera',t:'Producto vectorial con la velocidad angular',p:[
r`$\vec\Omega$ va a lo largo del eje de giro, con la regla de la mano derecha. $\vec\Omega\times\vec r$ es la velocidad de un punto del sistema que gira. Aplicado dos veces, $-\vec\Omega\times(\vec\Omega\times\vec r)$ apunta hacia fuera del eje y vale $\Omega^2$ por la distancia a él.`]}],
niveles:{
base:[
{t:'Dos maneras de contar lo mismo',p:[
'El autobús frena y te vas hacia delante. **Desde la acera** la explicación es sencilla: el autobús pierde velocidad y tú, que no estás agarrado, conservas la tuya. Ninguna fuerza te ha empujado.',
'**Desde dentro** tú estabas quieto y de repente sales disparado. Para explicarlo hay que inventar una fuerza que tire de todo hacia delante. Tiras de las barras, se deslizan las mochilas y se inclinan las lámparas colgadas.',
'Las dos descripciones dan los mismos resultados. La segunda usa una **fuerza de inercia**, también llamada ficticia. La señal para reconocerla es que no puedes decir qué cuerpo la ejerce, así que no tiene pareja de acción y reacción.']},
{t:'Más pesado, más ligero',p:[
r`En un ascensor que acelera hacia arriba a $a_0$, la fuerza de inercia va hacia abajo y se suma al peso: te notas de peso $m(g+a_0)$. Si acelera hacia abajo, se resta. Si se rompiera el cable, $a_0=g$ y flotarías.`,
'Los astronautas de la Estación Espacial flotan por eso, no porque no haya gravedad. A 400 km de altura la gravedad es casi un 90 % de la del suelo. La estación y ellos caen juntos todo el tiempo alrededor de la Tierra.']}],
intermedio:[
{t:'Sistemas que aceleran en línea recta',p:[
r`La receta: en un sistema con aceleración $\vec a_0$ se añade a cada cuerpo $-m\vec a_0$ y se usan las leyes de Newton como siempre.`,
{f:r`\sum\vec F-m\,\vec a_0=m\,\vec a\,'`},
r`Una bolita colgada del retrovisor de un coche que acelera se inclina hacia atrás. Dentro del coche está en equilibrio entre la tensión, el peso y la inercia, así que $\tg\theta=a_0/g$. Es un acelerómetro casero.`,
r`Se puede resumir todo en una **gravedad efectiva**, $\vec g_{\text{ef}}=\vec g-\vec a_0$. El agua de un vaso se pone perpendicular a ella, y un globo de helio atado al suelo del coche se inclina hacia **delante** al acelerar, porque «flota» en sentido contrario a $\vec g_{\text{ef}}$.`]},
{t:'Sistemas que giran: la centrífuga',p:[
r`En un sistema que gira a $\Omega$ aparece una fuerza hacia fuera del eje:`,
{f:r`F_{cf}=m\,\Omega^2R`},
r`En una centrifugadora de laboratorio es miles de veces mayor que el peso y separa los componentes de la sangre en minutos. Se suele dar en múltiplos de $g$.`,
r`La Tierra también gira. En el ecuador, la centrífuga reduce la gravedad en $0,034\ud{m/s^2}$. A lo largo de miles de millones de años ha deformado el planeta: el radio ecuatorial es 21 km mayor que el polar. Las dos cosas juntas hacen que $g$ pase de $9,780$ en el ecuador a $9,832\ud{m/s^2}$ en los polos.`]}],
carrera:[
{t:'La expresión completa',p:[
r`Al multiplicar por $m$ la relación entre aceleraciones de [[F02.10]] y añadir un origen con aceleración $\vec a_0$:`,
{f:r`m\vec a\,'=\sum\vec F-m\vec a_0-m\,\vec\Omega\times(\vec\Omega\times\vec r\,')-2m\,\vec\Omega\times\vec v\,'-m\,\dot{\vec\Omega}\times\vec r\,'`},
{lista:[r`La **centrífuga** depende de la posición y se puede incluir en una energía potencial, $-\tfrac12m\Omega^2R^2$.`,r`La **de Coriolis** depende de la velocidad y no hace trabajo, porque es perpendicular a $\vec v\,'$.`,r`La **de Euler** solo aparece si cambia la rotación.`]},
r`Todas son proporcionales a la masa. Esa es su marca. La gravedad también lo es, y Einstein se tomó en serio la coincidencia.`]},
{t:'El péndulo de Foucault',p:[
r`En 1851 Léon Foucault colgó de la cúpula del Panteón de París un péndulo de 67 metros. El plano de oscilación giraba despacio respecto al suelo. En la latitud $\lambda$ solo cuenta la componente vertical de la rotación terrestre, y el plano da una vuelta en`,
{f:r`\tau=\frac{23,93\ud{h}}{\sen\lambda}`},
r`En el polo es un día sidéreo: la Tierra gira bajo un péndulo que mantiene su plano. En París son unas 32 horas y en el ecuador el plano no gira. Fue la primera prueba de la rotación de la Tierra que se podía ver dentro de una habitación.`]},
{t:'El principio de equivalencia',p:[
r`Dentro de una caja cerrada no hay experimento local que distinga entre estar en reposo sobre la Tierra y acelerar a $g$ en el espacio vacío. Se debe a que la masa que resiste a la aceleración y la que siente la gravedad son iguales. El satélite MICROSCOPE lo comprobó con una precisión del orden de una parte en $10^{15}$.`,
r`La palabra «local» importa. En una caja grande las líneas de caída convergen hacia el centro de la Tierra, y esa pequeña diferencia, la **fuerza de marea**, no se puede imitar acelerando. Es la gravedad de verdad, la que en relatividad general se describe como curvatura.`]}]},
formulas:[
{n:'Fuerza de inercia de arrastre',f:r`\vec F_{in}=-m\,\vec a_0`,d:r`$\vec a_0$ es la aceleración del sistema de referencia, medida desde uno inercial.`},
{n:'Fuerza centrífuga',f:r`F_{cf}=m\,\Omega^2R`,d:r`Hacia fuera del eje. $R$ es la distancia al eje, no al origen.`},
{n:'Fuerza de Coriolis',f:r`\vec F_C=-2m\,\vec\Omega\times\vec v\,'`,d:r`$\vec v\,'$ se mide en el sistema que gira. Cambia la dirección y no la rapidez.`},
{n:'Péndulo de Foucault',f:r`\tau=\frac{T_{\text{sid}}}{\sen\lambda}`,d:r`Tiempo que tarda el plano en dar una vuelta. $T_{\text{sid}}=86\,164\ud{s}$.`}],
ejemplo:{t:'Una estación espacial con gravedad artificial',p:[
r`Una estación en forma de rueda, de $100\ud{m}$ de radio, gira para que en el borde se sienta la gravedad terrestre. ¿Cuántas vueltas da por minuto? ¿Qué nota quien camina a $1,5\ud{m/s}$ en el sentido del giro?`,
{pasos:[
['Condición',r`En el sistema que gira, la centrífuga por unidad de masa debe valer $g$: $\Omega^2R=9,81$.`],
['Velocidad angular',r`$\Omega=\sqrt{9,81/100}=0,313\ud{rad/s}$, es decir, $2,99$ vueltas por minuto.`],
['Coriolis',r`Al caminar en el sentido del giro, $2\Omega v'=2\cdot0,313\cdot1,5=0,94\ud{m/s^2}$, dirigida hacia el suelo.`],
['Resultado',r`Se siente un $9,6\ud{\%}$ más pesado, y otro tanto más ligero al caminar en sentido contrario.`]]}],
fin:[r`Desde fuera se entiende igual: al caminar, su velocidad total aumenta y necesita más fuerza centrípeta. $(\Omega R+v')^2/R=\Omega^2R+2\Omega v'+v'^2/R$. El último término, $0,02\ud{m/s^2}$, es la centrípeta de su propio movimiento sobre el suelo curvo.`],
comprueba:[['sqrt(g/(100[m]))',2.99,'rpm'],['2*sqrt(g/(100[m]))*1.5[m/s]',0.94,'m/s^2'],['2*sqrt(g/(100[m]))*1.5[m/s]/g',9.58,'%'],['(1.5[m/s])^2/(100[m])',0.0225,'m/s^2']]},
ejercicios:[
{nivel:'base',p:r`Un autobús frena a $3\ud{m/s^2}$. Para un pasajero de 60 kg, ¿cuánto vale la fuerza de inercia que lo lleva hacia delante?`,calc:'60[kg]*3[m/s^2]',r:180,u:'N',pista:r`$ma_0$.`,sol:r`$60\cdot3=180\ud{N}$. Es la fuerza que tendrá que hacer la barra para sujetarlo.`},
{nivel:'base',p:r`Un ascensor acelera hacia abajo a $1,5\ud{m/s^2}$. ¿Qué peso aparente tiene dentro una persona de 70 kg?`,calc:'70[kg]*(g-1.5[m/s^2])',r:582,u:'N',pista:'La fuerza de inercia va hacia arriba y se resta del peso.',sol:r`$70\cdot(9,81-1,5)=582\ud{N}$.`},
{nivel:'intermedio',p:r`Un coche acelera a $2\ud{m/s^2}$. ¿Cuánto se inclina respecto a la vertical una bolita colgada del techo?`,calc:'atan(2[m/s^2]/g)',r:11.5,u:'°',pista:r`$\tg\theta=a_0/g$.`,sol:r`$\arctan(2/9,81)=11,5^\circ$, hacia atrás.`},
{nivel:'intermedio',p:'Una centrifugadora gira a 3000 rpm con las muestras a 10 cm del eje. ¿Cuántas veces la gravedad es la aceleración centrífuga?',calc:'(3000[rpm])^2*10[cm]/g',r:1006,u:'',pista:'Pasa las rpm a rad/s.',sol:r`$\Omega=314\ud{rad/s}$. $\Omega^2R=9870\ud{m/s^2}$, que son $1006$ veces $g$.`},
{nivel:'carrera',p:'¿Cuántas horas tarda en dar una vuelta el plano de un péndulo de Foucault a 40° de latitud?',calc:'86164[s]/sen(40[°])',r:37.2,u:'h',pista:r`Divide el día sidéreo entre $\sen\lambda$.`,sol:r`$23,93/0,643=37,2\ud{h}$. El plano gira unos $9,7^\circ$ cada hora.`},
{nivel:'carrera',p:r`Calcula en cm/s² la aceleración centrífuga en el ecuador terrestre. Radio ecuatorial, 6378 km. Periodo, 86 164 s.`,calc:'(2*pi/86164[s])^2*6378[km]',r:3.39,u:'cm/s^2',pista:r`$\Omega^2R$, con $\Omega=7,292\cdot10^{-5}\ud{rad/s}$.`,sol:r`$(7,292\cdot10^{-5})^2\cdot6,378\cdot10^6=0,0339\ud{m/s^2}=3,39\ud{cm/s^2}$. Es un $0,35\ud{\%}$ de $g$.`}],
errores:[
['Mezclar los dos puntos de vista','O describes desde fuera y no pones la centrífuga, o desde dentro y la pones. Si pones centrípeta y centrífuga a la vez desde fuera, te saldrá que nada gira.'],
['Creer que en órbita no hay gravedad','La hay, y casi toda. Lo que falta es un suelo que empuje.'],
['Buscar la reacción a una fuerza de inercia','No la tiene. No procede de otro cuerpo, sino de haber elegido un sistema acelerado.']],
test:[
['base','¿Cómo se reconoce una fuerza de inercia?',['Es siempre muy pequeña','Ningún cuerpo la ejerce','Va siempre hacia abajo'],1,'Aparece por usar un sistema de referencia que acelera.'],
['base','¿Por qué flotan los astronautas en la Estación Espacial?',['No hay gravedad a esa altura','No hay aire','Caen a la vez que la nave'],2,'La nave y ellos tienen la misma aceleración.'],
['base','El autobús arranca hacia delante. ¿Hacia dónde te vas?',['Hacia atrás','Hacia delante','Hacia arriba'],0,r`La fuerza de inercia es $-m\vec a_0$.`],
['intermedio','Un globo de helio está atado dentro de un coche cerrado. El coche acelera hacia delante. ¿Hacia dónde se inclina el globo?',['Hacia atrás','Hacia delante','No se inclina'],1,'El aire, más denso, se acumula atrás. El globo va en sentido contrario a la gravedad efectiva.'],
['intermedio',r`¿Dónde es menor la $g$ que se mide?`,['En el ecuador','En los polos','Es igual en toda la Tierra'],0,'Allí la centrífuga es máxima y además se está más lejos del centro.'],
['intermedio','Visto desde la calle, ¿qué fuerza horizontal actúa sobre el pasajero pegado a la puerta en una curva?',['La centrífuga, hacia fuera','Ninguna','La de la puerta, hacia dentro'],2,'Es la que lo obliga a girar con el coche.'],
['carrera','¿Qué trabajo hace la fuerza de Coriolis?',['Ninguno','Positivo en el hemisferio norte','Depende de la rapidez'],0,'Es siempre perpendicular a la velocidad relativa.'],
['carrera','¿Qué hace el plano de un péndulo de Foucault en el ecuador?',['Gira una vuelta al día','Gira media vuelta al día','No gira'],2,r`$\sen0=0$.`],
['carrera','¿Qué efecto gravitatorio no se puede imitar acelerando una caja?',['El peso','La fuerza de marea','La caída de los cuerpos'],1,'Es la diferencia de gravedad entre puntos separados.']],
resumen:[r`En un sistema acelerado se añade $-m\vec a_0$ a cada cuerpo.`,'En un sistema que gira aparecen la centrífuga y la de Coriolis.','Las fuerzas de inercia son proporcionales a la masa y no tienen reacción.','Gravedad y aceleración son indistinguibles en una región pequeña.'],
fuentes:[['OpenStax · Física universitaria, 6.3 Fuerza centrípeta, con las fuerzas de inercia y de Coriolis',OS+'6-3-fuerza-centripeta'],['Wikipedia · Fuerza ficticia',wiki('Fuerza_ficticia')],['Wikipedia · Fuerza centrífuga',wiki('Fuerza_centr%C3%ADfuga')]]
})

ampliar('F03.06',{
minutos:70,
pregunta:'Un patinador empuja a otro y los dos salen hacia atrás. ¿Quién va más rápido?',
clave:r`El **momento lineal** $\vec p=m\vec v$ de un sistema no cambia si no actúan fuerzas externas. En el empujón uno gana lo que pierde el otro, así que el más ligero sale más rápido. En todo choque se conserva el momento. La energía cinética, solo si el choque es elástico.`,
objetivos:['Aplicar la conservación del momento lineal a choques y explosiones.','Distinguir choques elásticos, inelásticos y perfectamente inelásticos.','Calcular el centro de masas y describir su movimiento.','Obtener la ecuación del cohete y usar el sistema del centro de masas.'],
requiere:['F03.01','F01.08'],
abre:['F03.07','F04.08'],
matematicas:[
{t:'Media ponderada',p:[
r`Si cada valor cuenta según un peso, se multiplica cada uno por su peso, se suma y se divide entre la suma de los pesos. Con 2 kg en $x=0$ y 6 kg en $x=4\ud{m}$, la media es $\frac{2\cdot0+6\cdot4}{8}=3\ud{m}$, más cerca de la masa grande.`]},
{nivel:'carrera',t:'Integrar dm/m',p:[
r`$\int_{m_0}^{m}\frac{\dd m'}{m'}=\ln\frac{m}{m_0}$. Aparece cuando un cambio es proporcional a lo que queda. Con $m<m_0$ el resultado es negativo.`]}],
niveles:{
base:[
{t:'La cantidad de movimiento',p:[
r`Un camión a 10 km/h es más difícil de parar que una bicicleta a la misma velocidad. El **momento lineal**, o cantidad de movimiento, junta masa y velocidad: $\vec p=m\vec v$. Es un vector y se mide en $\mathrm{kg\,m/s}$.`,
{nota:'Si la suma de las fuerzas externas sobre un sistema es cero, su momento lineal total no cambia.'},
r`Dos patinadores en reposo tienen momento total cero. Cuando se empujan sigue siendo cero: $m_1v_1+m_2v_2=0$. Con 60 y 40 kg, si el ligero sale a 3 m/s, el otro va a 2 m/s en sentido contrario.`,
'Un arma retrocede al disparar por lo mismo. Y si estuvieras quieto en medio de un lago helado sin rozamiento, podrías llegar a la orilla lanzando un zapato en sentido contrario.']},
{t:'Chocar',p:[
'Durante un choque las fuerzas entre los dos cuerpos son enormes y duran muy poco. Las externas, como el rozamiento, no tienen tiempo de notarse. Por eso el momento justo antes y justo después es el mismo.',
r`Si quedan unidos, el cálculo es directo. Un vagón de 10 toneladas a 4 m/s se engancha a otro de 15 toneladas parado: $10\cdot4=25\cdot v$, y $v=1,6\ud{m/s}$.`]}],
intermedio:[
{t:'Tipos de choque',p:[
{tabla:{cab:['Choque','Momento lineal','Energía cinética','Ejemplo'],filas:[['Elástico','Se conserva','Se conserva','Bolas de billar, casi'],['Inelástico','Se conserva','Se pierde una parte','Una pelota que bota'],['Perfectamente inelástico','Se conserva','Se pierde el máximo posible','Quedan unidos']]}},
r`En una dimensión, el **coeficiente de restitución** compara la velocidad con la que se separan y la velocidad con la que se acercaban: $e=\frac{v_2'-v_1'}{v_1-v_2}$. Vale 1 en el elástico y 0 si quedan unidos. En un choque elástico contra un cuerpo parado:`,
{f:r`v_1'=\frac{m_1-m_2}{m_1+m_2}\,v_1\qquad\qquad v_2'=\frac{2m_1}{m_1+m_2}\,v_1`},
{lista:['Masas iguales: el primero se para y el segundo sale con toda la velocidad.','Uno muy ligero contra uno muy pesado: rebota con la misma rapidez.','Uno muy pesado contra uno muy ligero: apenas se frena y el otro sale al doble de velocidad.']}]},
{t:'El centro de masas',p:[
r`Es la posición media, con cada trozo contado según su masa:`,
{f:r`\vec r_{CM}=\frac{\sum m_i\vec r_i}{\sum m_i}`},
r`Al derivar, $\vec P=M\vec v_{CM}$, y al derivar otra vez,`,
{f:r`\sum\vec F_{\text{ext}}=M\,\vec a_{CM}`},
r`El centro de masas se mueve como si toda la masa y todas las fuerzas externas estuvieran en él. Las internas no lo afectan. Si un cohete de feria estalla en el aire, sus trozos se separan, pero el centro de masas sigue la misma parábola hasta que el primero toca el suelo.`]}],
carrera:[
{t:'La ecuación del cohete',p:[
r`Un cohete de masa $m$ expulsa gas a velocidad $v_e$ respecto a él. En un tiempo $\dd t$ la masa cambia en $\dd m<0$. El momento del conjunto, cohete más gas, se conserva sin fuerzas externas:`,
{f:r`m\,\dd v=-v_e\,\dd m\qquad\Rightarrow\qquad\Delta v=v_e\ln\frac{m_0}{m_f}`},
r`Es la ecuación de Tsiolkovski. El logaritmo es cruel: para alcanzar $\Delta v=2v_e$ hace falta un cociente de masas de $e^2=7,4$. Con motores químicos, $v_e$ ronda de 3 a $4,5\ud{km/s}$, y llegar a la órbita pide unos $9,4\ud{km/s}$ con las pérdidas. Por eso los cohetes son casi todo combustible y tiran etapas vacías.`,
r`El empuje es $v_e\left|\frac{\dd m}{\dd t}\right|$. Aplicar $F=\frac{\dd(mv)}{\dd t}$ solo al cohete daría un resultado falso, porque su masa no es siempre la misma materia.`]},
{t:'El sistema del centro de masas',p:[
r`Visto desde el centro de masas, el momento total es cero. En un choque de dos cuerpos, los momentos son opuestos antes y después. Si es elástico, cada uno conserva su rapidez y solo gira la dirección, un ángulo que depende de cómo sea el choque.`,
r`La energía cinética se separa en dos partes, $E_c=\tfrac12Mv_{CM}^2+\tfrac12\mu v_{\text{rel}}^2$, con la **masa reducida** $\mu=\frac{m_1m_2}{m_1+m_2}$. La primera no se puede perder, porque el momento se conserva. La segunda es la energía disponible para deformar, calentar o crear partículas. Por eso los grandes aceleradores hacen chocar dos haces de frente.`,
r`En dos dimensiones, un choque elástico entre masas iguales con una en reposo deja velocidades perpendiculares: de $\vec v_1=\vec v_1'+\vec v_2'$ y $v_1^2=v_1'^2+v_2'^2$ sale $\vec v_1'\cdot\vec v_2'=0$. Se ve en el billar, si no hay efecto.`]}]},
formulas:[
{n:'Conservación del momento lineal',f:r`\sum m_i\vec v_i=\sum m_i\vec v_i\,'`,d:'Sin fuerzas externas, o si su impulso es despreciable durante el choque. Vale en cada componente.'},
{n:'Centro de masas',f:r`\vec r_{CM}=\frac{\sum m_i\vec r_i}{M}`,d:r`Con masa repartida, $\frac1M\int\vec r\,\dd m$.`},
{n:'Choque elástico con blanco en reposo',f:r`v_1'=\frac{m_1-m_2}{m_1+m_2}v_1,\quad v_2'=\frac{2m_1}{m_1+m_2}v_1`,d:'En una dimensión.'},
{n:'Ecuación del cohete',f:r`\Delta v=v_e\ln\frac{m_0}{m_f}`,d:r`Sin gravedad ni aire. $v_e$ es la velocidad de salida del gas respecto al cohete.`}],
ejemplo:{t:'El péndulo balístico',p:[
r`Una bala de $10\ud{g}$ se incrusta en un bloque de madera de $2,00\ud{kg}$ que cuelga de dos hilos. El conjunto sube $12,0\ud{cm}$. ¿A qué velocidad iba la bala?`,
{pasos:[
['Dos etapas distintas','En el choque se conserva el momento, pero no la energía cinética. En la subida se conserva la energía mecánica, pero no el momento.'],
['Subida',r`$\tfrac12MV^2=Mgh$, luego $V=\sqrt{2\cdot9,81\cdot0,12}=1,534\ud{m/s}$ justo después del choque.`],
['Choque',r`$0,010\,v=2,010\cdot1,534$.`],
['Velocidad de la bala',r`$v=308\ud{m/s}$.`],
['Energía perdida',r`Antes, $\tfrac12\cdot0,010\cdot308^2=476\ud{J}$. Después, $\tfrac12\cdot2,01\cdot1,534^2=2,37\ud{J}$. El $99,5\ud{\%}$ se ha ido en romper y calentar la madera.`]]}],
fin:['El error típico es igualar la energía de la bala con la del bloque arriba. Saldría una velocidad de 22 m/s, catorce veces menor que la real.'],
comprueba:[['sqrt(2*g*12[cm])',1.534,'m/s'],['2.01[kg]*sqrt(2*g*12[cm])/(10[g])',308,'m/s'],['0.5*2.01[kg]*2*g*12[cm]',2.37,'J'],['1-0.01/2.01',99.5,'%'],['sqrt(2*2.01[kg]*g*12[cm]/(10[g]))',21.8,'m/s']]},
ejercicios:[
{nivel:'base',p:'¿Qué momento lineal tiene un coche de 1200 kg a 72 km/h?',calc:'1200[kg]*72[km/h]',r:24000,u:'kg*m/s',pista:'Pasa la velocidad a m/s.',sol:r`$1200\cdot20=24\,000\ud{kg\,m/s}$.`},
{nivel:'base',p:'Dos patinadores quietos, de 60 y 40 kg, se empujan. El de 40 kg sale a 3 m/s. ¿Con qué rapidez sale el otro?',calc:'40[kg]*3[m/s]/(60[kg])',r:2,u:'m/s',pista:'El momento total sigue siendo cero.',sol:r`$60v=40\cdot3$, luego $v=2\ud{m/s}$, en sentido contrario.`},
{nivel:'intermedio',p:'Un vagón de 10 t a 4 m/s choca con otro de 15 t parado y quedan enganchados. ¿A qué velocidad siguen?',calc:'10[t]*4[m/s]/(25[t])',r:1.6,u:'m/s',pista:'Conserva el momento con la masa total.',sol:r`$v=40/25=1,6\ud{m/s}$.`},
{nivel:'intermedio',p:'Sobre una varilla ligera hay masas de 2 kg en el origen, 3 kg a 1 m y 5 kg a 2 m. ¿A qué distancia del origen está el centro de masas?',calc:'(3[kg]*1[m]+5[kg]*2[m])/(10[kg])',r:1.3,u:'m',pista:'Haz la media ponderada con las masas.',sol:r`$\frac{2\cdot0+3\cdot1+5\cdot2}{10}=1,3\ud{m}$.`},
{nivel:'carrera',p:'Un cohete expulsa gas a 3 km/s y gasta tres cuartas partes de su masa. ¿Cuánto aumenta su velocidad, sin gravedad ni aire, en km/s?',calc:'3[km/s]*ln(4)',r:4.16,u:'km/s',pista:r`$m_0/m_f=4$.`,sol:r`$\Delta v=3\ln4=4,16\ud{km/s}$.`},
{nivel:'carrera',p:'Una bola de 1 kg a 6 m/s choca de frente y de forma elástica con otra de 2 kg en reposo. ¿Qué velocidad tiene la primera después, con su signo?',calc:'(1[kg]-2[kg])/(3[kg])*6[m/s]',r:-2,u:'m/s',pista:r`$v_1'=\frac{m_1-m_2}{m_1+m_2}v_1$.`,sol:r`$v_1'=-\tfrac13\cdot6=-2\ud{m/s}$. Rebota. La segunda sale a $4\ud{m/s}$. Momento: $-2+8=6$. Energía: $2+16=18\ud{J}$, igual que antes.`}],
errores:[
['Conservar la energía cinética en cualquier choque','Solo en los elásticos. El momento se conserva en todos.'],
['Sumar momentos sin mirar el signo','Es un vector. Dos coches iguales que chocan de frente a la misma velocidad tienen momento total cero.'],
['Creer que el centro de masas está siempre dentro del cuerpo','El de un anillo está en el hueco. Un saltador de altura arquea el cuerpo y su centro de masas puede pasar por debajo del listón.']],
test:[
['base','Dos coches iguales chocan de frente a la misma velocidad. ¿Cuál es el momento total?',['El doble que el de uno','Cero','El de uno solo'],1,'Son vectores opuestos.'],
['base','¿Qué condición hace falta para que se conserve el momento de un sistema?',['Que no haya fuerzas externas netas','Que no haya rozamiento interno','Que el choque sea elástico'],0,'Las fuerzas internas se compensan de dos en dos.'],
['base','Lanzas una mochila hacia delante estando sobre hielo. ¿Qué te pasa?',['Te mueves hacia delante','Te quedas quieto','Te mueves hacia atrás'],2,'El momento total sigue siendo cero.'],
['intermedio','Una bola choca de forma elástica con otra igual que está parada, de frente. ¿Qué ocurre?',['Las dos salen a la mitad de velocidad','La primera se para','La primera rebota'],1,'Intercambian las velocidades.'],
['intermedio','Un proyectil estalla en el aire. ¿Qué hace su centro de masas?',['Sigue la misma parábola','Cae en vertical','Se detiene un instante'],0,'La explosión solo produce fuerzas internas.'],
['intermedio','¿En qué choque se pierde más energía cinética?',['En el elástico','En todos se pierde la misma','En el que quedan unidos'],2,'Solo sobrevive la energía del movimiento del centro de masas.'],
['carrera',r`¿Qué cociente $m_0/m_f$ hace falta para que $\Delta v=v_e$?`,['2',r`$e\approx2,72$`,'10'],1,r`$\ln(m_0/m_f)=1$.`],
['carrera','¿Por qué los aceleradores hacen chocar dos haces de frente?',['Para que el momento total sea grande','Para evitar el rozamiento','Para que toda la energía esté disponible'],2,'Con momento total cero no queda energía atrapada en el movimiento del centro de masas.'],
['carrera','Choque elástico entre dos masas iguales, una en reposo, no frontal. ¿Qué ángulo forman después?',['90°','45°','180°'],0,r`$\vec v_1'\cdot\vec v_2'=0$.`]],
resumen:['Sin fuerzas externas, el momento lineal total se conserva.','Todos los choques conservan el momento. Solo los elásticos conservan la energía cinética.','El centro de masas se mueve como si recibiera él todas las fuerzas externas.',r`Un cohete gana $v_e\ln(m_0/m_f)$.`],
fuentes:[['OpenStax · Física universitaria, 9.3 Conservación del momento lineal',OS+'9-3-conservacion-del-momento-lineal'],['OpenStax · Física universitaria, 9.4 Tipos de colisiones',OS+'9-4-tipos-de-colisiones'],['OpenStax · Física universitaria, 9.6 Centro de masa',OS+'9-6-centro-de-masa'],['OpenStax · Física universitaria, 9.7 Propulsión de cohetes',OS+'9-7-propulsion-de-cohetes']]
})

ampliar('F03.07',{
minutos:60,
pregunta:'¿Por qué el pomo de una puerta está lejos de las bisagras?',
clave:r`Para hacer girar algo no importa solo la fuerza, también dónde se aplica. El **momento de una fuerza** es fuerza por distancia al eje. Y lo que cambia ese momento es el **momento angular**, una cantidad que se conserva cuando no hay momentos externos.`,
objetivos:['Calcular el momento de una fuerza con el brazo y con el producto vectorial.','Calcular el momento angular de una partícula respecto a un punto.','Usar la conservación del momento angular en fuerzas centrales.','Demostrar la ecuación del momento angular para un sistema de partículas.'],
requiere:['F03.06','F01.08'],
abre:['F03.08','F03.09','F03.11'],
matematicas:[
{t:'El brazo de una fuerza',p:[
r`Prolonga la recta en la que actúa la fuerza y mide la distancia más corta desde el eje hasta ella. Ese es el **brazo**, $d$. Si la fuerza se aplica a una distancia $r$ y forma un ángulo $\varphi$ con la línea que va al eje, $d=r\sen\varphi$. Con $\varphi=90^\circ$ el brazo es todo $r$. Si empujas hacia el eje, el brazo es cero y no gira nada.`]},
{nivel:'intermedio',t:'Producto vectorial en el plano',p:[
r`Si $\vec r$ y $\vec F$ están en el plano $xy$, su producto vectorial solo tiene componente $z$: $xF_y-yF_x$. Es positiva si el giro es contrario al de las agujas del reloj.`]}],
niveles:{
base:[
{t:'Hacer girar',p:[
'Intenta cerrar una puerta empujando junto a las bisagras. Cuesta muchísimo. Desde el pomo basta un dedo. La fuerza es menor, pero actúa más lejos del eje.',
{f:r`\tau=F\cdot d`},
r`$\tau$ es el **momento de la fuerza**, también llamado torque o par, y se mide en newton por metro. Una llave de $25\ud{cm}$ con $80\ud{N}$ hace $20\ud{N\,m}$. Con una llave el doble de larga, la mitad de fuerza.`,
r`No confundas estas dos palabras. El **momento de una fuerza** hace girar. El **momento lineal** es masa por velocidad.`]},
{t:'Lo que se conserva al girar',p:[
'Una patinadora gira con los brazos abiertos. Los pega al cuerpo y gira mucho más deprisa sin que nadie la empuje. Se conserva el **momento angular**, que depende de la masa, de la velocidad y de la distancia al eje. Al acercar la masa tiene que aumentar la velocidad.',
r`Para algo pequeño que gira en un círculo, $L=m\,v\,r$. Si la distancia se reduce a la mitad, la velocidad se duplica.`,
'Un cometa hace lo mismo: lejos del Sol va despacio y cerca, muy deprisa. También una nube de gas que se encoge para formar una estrella, que acaba girando rápido.']}],
intermedio:[
{t:'Definición con vectores',p:[
r`Los dos momentos se miden respecto a un punto $O$, que hay que decir siempre:`,
{f:r`\vec\tau=\vec r\times\vec F\qquad\qquad\vec L=\vec r\times\vec p`},
r`Sus módulos son $rF\sen\varphi$ y $rmv\sen\varphi$, y la dirección, perpendicular al plano, la da la regla de la mano derecha. Un cuerpo que va en línea recta también tiene momento angular respecto a un punto fuera de la recta: $L=mvb$, donde $b$ es la distancia de $O$ a la trayectoria.`,
r`Al derivar $\vec L$ aparecen dos términos. El primero, $\vec v\times m\vec v$, es cero. Queda`,
{f:r`\frac{\dd\vec L}{\dd t}=\vec\tau`},
'Es la segunda ley de Newton para los giros. El momento de la fuerza cambia el momento angular igual que la fuerza cambia el momento lineal.']},
{t:'Fuerzas centrales',p:[
r`Una fuerza que apunta siempre a un punto fijo $O$ no hace momento respecto a él, porque $\vec r$ y $\vec F$ son paralelos. Entonces $\vec L$ es constante, y eso tiene dos consecuencias:`,
{lista:[r`El movimiento es plano, porque $\vec r$ es siempre perpendicular a un vector fijo.`,r`La línea que une $O$ con el cuerpo barre áreas iguales en tiempos iguales: $\frac{\dd A}{\dd t}=\frac{L}{2m}$.`]},
r`Lo segundo es la segunda ley de Kepler ([[F03.11]]). Vale para cualquier fuerza central, no solo para la gravedad.`]}],
carrera:[
{t:'Un sistema de partículas',p:[
r`Al sumar para todas las partículas, los momentos de las fuerzas internas se cancelan si cada pareja actúa en la línea que las une: $(\vec r_i-\vec r_j)\times\vec F_{ij}=0$. Queda`,
{f:r`\frac{\dd\vec L}{\dd t}=\sum\vec\tau_{\text{ext}}`},
r`La ecuación vale si $O$ es un punto fijo de un sistema inercial. También vale respecto al centro de masas aunque acelere, y por eso se puede estudiar el giro de un cuerpo en caída libre como si nada más ocurriera. Respecto a otro punto en movimiento hay que añadir términos.`,
r`Si no hay momento externo, $\vec L$ se conserva aunque las piezas cambien de forma. Un gato que cae de espaldas con momento angular cero consigue darse la vuelta: gira una mitad del cuerpo y luego la otra, con las patas recogidas o estiradas, de modo que la suma es cero en cada instante.`]},
{t:'Órbita y giro propio',p:[
r`El momento angular total se separa en dos partes:`,
{f:r`\vec L=\vec r_{CM}\times M\vec v_{CM}+\vec L_{CM}`},
r`La primera es la **orbital**, como si toda la masa estuviera en el centro de masas. La segunda es la **propia** o intrínseca, y no depende del punto elegido. En la Tierra, la orbital es más de cuatro millones de veces mayor que la del giro diario.`,
r`Solo se conserva la suma, así que una puede pasar a la otra. Las mareas frenan el giro de la Tierra y ese momento angular va a parar a la órbita de la Luna, que se aleja casi cuatro centímetros al año ([[F03.12]]).`]},
{t:'Una simetría detrás',p:[
r`El momento angular se conserva porque el espacio es igual en todas las direcciones. Si las leyes no cambian al girar el laboratorio, hay una cantidad conservada por cada eje de giro. Es un caso del teorema de Noether ([[F05.05]]). En un campo con simetría solo alrededor de un eje, como el peso cerca del suelo, se conserva solo la componente de $\vec L$ en ese eje.`]}]},
formulas:[
{n:'Momento de una fuerza',f:r`\vec\tau=\vec r\times\vec F,\quad\tau=F\,d`,d:r`$d$ es el brazo. En $\mathrm{N\,m}$, que no se escribe como julio aunque tenga las mismas dimensiones.`},
{n:'Momento angular de una partícula',f:r`\vec L=\vec r\times m\vec v`,d:r`En $\mathrm{kg\,m^2/s}$. Depende del punto elegido.`},
{n:'Ecuación del momento angular',f:r`\frac{\dd\vec L}{\dd t}=\sum\vec\tau_{\text{ext}}`,d:'Respecto a un punto fijo o al centro de masas.'},
{n:'Velocidad areolar',f:r`\frac{\dd A}{\dd t}=\frac{L}{2m}`,d:'Constante en cualquier fuerza central.'}],
ejemplo:{t:'Una bola atada a un hilo que se recoge',p:[
r`Una bola de $0,20\ud{kg}$ gira a $2,0\ud{m/s}$ sobre una mesa lisa, en un círculo de $0,60\ud{m}$. El hilo pasa por un agujero en el centro y alguien tira de él despacio hasta que el radio es de $0,30\ud{m}$. ¿Qué velocidad tiene ahora? ¿Quién ha puesto la energía?`,
{pasos:[
['Qué se conserva','El hilo tira siempre hacia el agujero. Su momento respecto a él es cero y se conserva el momento angular.'],
['Momento angular',r`$L=0,20\cdot2,0\cdot0,60=0,24\ud{kg\,m^2/s}$.`],
['Velocidad final',r`$v=\frac{L}{mr}=\frac{0,24}{0,20\cdot0,30}=4,0\ud{m/s}$.`],
['Energía cinética',r`Pasa de $0,40$ a $1,6\ud{J}$. Los $1,2\ud{J}$ los ha dado quien tira, al mover el hilo $30\ud{cm}$.`],
['Tensión',r`$mv^2/r$ pasa de $1,33$ a $10,7\ud{N}$: ocho veces más, porque va con $1/r^3$.`]]}],
fin:['Que el momento angular se conserve no significa que se conserve la energía. Son dos cuentas distintas, y hay que mirar cada una.'],
comprueba:[['0.2[kg]*2[m/s]*0.6[m]',0.24,'kg*m^2/s'],['0.24[kg*m^2/s]/(0.2[kg]*0.3[m])',4,'m/s'],['0.5*0.2[kg]*((4[m/s])^2-(2[m/s])^2)',1.2,'J'],['0.2[kg]*(2[m/s])^2/(0.6[m])',1.333,'N'],['0.2[kg]*(4[m/s])^2/(0.3[m])',10.67,'N']]},
ejercicios:[
{nivel:'base',p:'Aprietas una tuerca con una llave de 25 cm y 80 N perpendiculares a ella. ¿Qué momento haces?',calc:'80[N]*25[cm]',r:20,u:'N*m',pista:'Fuerza por brazo, en metros.',sol:r`$80\cdot0,25=20\ud{N\,m}$.`},
{nivel:'base',p:'Una bola de 0,5 kg gira a 4 m/s en un círculo de 1,5 m de radio. ¿Cuál es su momento angular respecto al centro?',calc:'0.5[kg]*4[m/s]*1.5[m]',r:3,u:'kg*m^2/s',pista:r`$L=mvr$.`,sol:r`$0,5\cdot4\cdot1,5=3\ud{kg\,m^2/s}$.`},
{nivel:'intermedio',p:'Empujas una puerta a 80 cm de las bisagras con 15 N, en una dirección que forma 30° con la puerta. ¿Qué momento haces?',calc:'0.8[m]*15[N]*sen(30[°])',r:6,u:'N*m',pista:r`$\tau=rF\sen\varphi$.`,sol:r`$0,8\cdot15\cdot0,5=6\ud{N\,m}$. Perpendicular a la puerta serían 12.`},
{nivel:'intermedio',p:'Un cometa pasa a 0,6 ua del Sol a 54 km/s. ¿Qué rapidez tiene en el punto más lejano, a 35 ua?',calc:'54[km/s]*0.6/35',r:0.926,u:'km/s',pista:'En esos dos puntos la velocidad es perpendicular al radio.',sol:r`$r_1v_1=r_2v_2$. $v_2=54\cdot0,6/35=0,926\ud{km/s}$.`},
{nivel:'carrera',p:r`Una fuerza $\vec F=3\hat\imath+4\hat\jmath$, en newtons, actúa en el punto $\vec r=2\hat\imath+\hat\jmath$, en metros. ¿Cuánto vale la componente $z$ de su momento respecto al origen?`,calc:'2[m]*4[N]-1[m]*3[N]',r:5,u:'N*m',pista:r`$xF_y-yF_x$.`,sol:r`$2\cdot4-1\cdot3=5\ud{N\,m}$, en sentido contrario al de las agujas del reloj.`},
{nivel:'carrera',p:r`Una rueda en reposo recibe un momento $\tau=4t$, en $\mathrm{N\,m}$ y segundos. ¿Qué momento angular tiene a los 3 s?`,calc:'4[N*m/s]*(3[s])^2/2',r:18,u:'kg*m^2/s',pista:r`$L=\int\tau\,\dd t$.`,sol:r`$\int_0^34t\,\dd t=2\cdot9=18\ud{kg\,m^2/s}$.`}],
errores:[
['Dar un momento sin decir respecto a qué punto','La misma fuerza tiene momentos distintos según el eje que se elija.'],
['Creer que solo tiene momento angular lo que gira','Un coche en línea recta lo tiene respecto a un farol de la acera.'],
['Usar la distancia al punto de aplicación en vez del brazo',r`Solo coinciden si la fuerza es perpendicular. En general, falta el factor $\sen\varphi$.`]],
test:[
['base','¿Dónde hay que empujar una puerta para abrirla con menos fuerza?',['Junto a las bisagras','Lo más lejos posible de las bisagras','En el centro'],1,'El brazo es mayor.'],
['base','Una patinadora que gira abre los brazos. ¿Qué le pasa?',['Gira más despacio','Gira más deprisa','Se para'],0,'La masa se aleja del eje y la velocidad de giro baja.'],
['base','¿En qué se mide el momento de una fuerza?',['Newtons','Vatios','Newtons por metro'],2,'Es una fuerza por una distancia.'],
['intermedio','Una fuerza apunta justo hacia el eje. ¿Cuánto vale su momento?',['Es máximo','Cero','Depende de la distancia'],1,'Su brazo es cero.'],
['intermedio','¿En qué fuerzas se cumple la ley de las áreas?',['Solo en la gravedad','Solo en las constantes','En todas las centrales'],2,'Basta que la fuerza apunte siempre al mismo punto.'],
['intermedio','Un avión pasa en línea recta y a velocidad constante. ¿Qué hace su momento angular respecto a la torre?',['Se mantiene','Aumenta al acercarse','Es siempre cero'],0,r`$L=mvb$ y la distancia $b$ a la recta no cambia.`],
['carrera',r`¿Respecto a qué punto vale siempre $\dot{\vec L}=\sum\vec\tau_{\text{ext}}$, aunque acelere?`,['Un extremo del cuerpo','El punto de contacto','El centro de masas'],2,'Los términos añadidos se anulan en él.'],
['carrera','¿Qué simetría está detrás de la conservación del momento angular?',['Las traslaciones','Los giros','El paso del tiempo'],1,'Lo dice el teorema de Noether.'],
['carrera','¿Cómo se da la vuelta un gato que cae sin girar?',['Cambia de forma con momento total cero','Se apoya en el aire','Gana momento angular al estirarse'],0,'Gira cada mitad del cuerpo por turnos, con distinta extensión de las patas.']],
resumen:['El momento de una fuerza es fuerza por brazo.',r`El momento angular es $\vec r\times m\vec v$ y depende del punto elegido.`,'Solo los momentos externos cambian el momento angular total.','En una fuerza central se conserva, y se barren áreas iguales en tiempos iguales.'],
fuentes:[['OpenStax · Física universitaria, 10.6 Torque',OS+'10-6-torque'],['OpenStax · Física universitaria, 11.2 Momento angular',OS+'11-2-momento-angular'],['OpenStax · Física universitaria, 11.3 Conservación del momento angular',OS+'11-3-conservacion-del-momento-angular'],['Wikipedia · Momento angular',wiki('Momento_angular')]]
})

ampliar('F03.08',{
minutos:70,
pregunta:'Una bola maciza y un aro bajan rodando la misma cuesta. ¿Quién gana?',
clave:r`La bola. Al rodar, el cuerpo tiene que avanzar y además girar, y al aro le cuesta más girar porque toda su masa está lejos del eje. Esa resistencia a girar es el **momento de inercia**, y cumple $\sum\tau=I\alpha$, igual que la masa cumple $\sum F=ma$.`,
objetivos:['Relacionar el momento de inercia con el reparto de la masa.','Calcular la aceleración angular de un sólido que gira sobre un eje fijo.','Aplicar el teorema de Steiner.','Resolver la rodadura sin deslizamiento y calcular momentos de inercia integrando.'],
requiere:['F03.07','F02.07'],
abre:['F03.12','F04.09'],
matematicas:[
{t:'Traducir de lo recto a lo que gira',p:[
r`Cada fórmula del movimiento recto tiene su pareja: posición y ángulo, $v$ y $\omega$, $a$ y $\alpha$, $m$ e $I$, $F$ y $\tau$, $p$ y $L$. Si sabes unas, sabes las otras. Los ángulos van en radianes.`]},
{nivel:'carrera',t:'Integrar sobre una masa repartida',p:[
r`Se parte el cuerpo en trozos que estén todos a la misma distancia del eje. En un disco, anillos de radio $\varrho$ y anchura $\dd\varrho$, con masa $\dd m=\sigma\,2\pi\varrho\,\dd\varrho$ y $\sigma=\frac{M}{\pi R^2}$. Entonces $I=\int_0^R\varrho^2\,\sigma2\pi\varrho\,\dd\varrho=\frac{\sigma\pi R^4}{2}=\tfrac12MR^2$.`]}],
niveles:{
base:[
{t:'Resistirse a girar',p:[
'Coge un palo largo por el centro y hazlo girar a un lado y a otro. Es fácil. Pon ahora dos botellas de agua, una en cada extremo. Cuesta mucho más. Junta las botellas en el centro y vuelve a ser fácil, aunque pesa lo mismo.',
r`El **momento de inercia** $I$ mide esa resistencia. Depende de cuánta masa hay y, sobre todo, de lo lejos que está del eje, porque la distancia cuenta al cuadrado:`,
{f:r`I=\sum m_i\,r_i^2`},
'Por eso un funambulista lleva una pértiga larga. Tarda más en volcar y le da tiempo a corregir.']},
{t:'La segunda ley, girando',p:[
{f:r`\sum\tau=I\,\alpha`},
r`$\tau$ es el momento de las fuerzas y $\alpha$, la aceleración angular en $\mathrm{rad/s^2}$. A más momento de inercia, más cuesta poner en marcha una rueda y también más cuesta pararla.`,
r`El momento angular de un cuerpo que gira es $L=I\omega$. Si nadie lo empuja, $I\omega$ no cambia. La patinadora que encoge los brazos reduce $I$ y aumenta $\omega$.`]}],
intermedio:[
{t:'Momentos de inercia habituales',p:[
{tabla:{cab:['Cuerpo','Eje',r`$I$`],filas:[['Aro o tubo fino','El suyo',r`$MR^2$`],['Disco o cilindro macizo','El suyo',r`$\tfrac12MR^2$`],['Esfera maciza','Por el centro',r`$\tfrac25MR^2$`],['Esfera hueca y fina','Por el centro',r`$\tfrac23MR^2$`],['Varilla','Por el centro, perpendicular',r`$\tfrac1{12}ML^2$`],['Varilla','Por un extremo, perpendicular',r`$\tfrac13ML^2$`]]}},
r`Con el **teorema de Steiner** se pasa del eje que cruza el centro de masas a otro paralelo, a distancia $d$:`,
{f:r`I=I_{CM}+Md^2`},
r`Comprueba la varilla: $\tfrac1{12}ML^2+M\left(\tfrac L2\right)^2=\tfrac13ML^2$. El eje que pasa por el centro de masas es, entre los paralelos, el que da el menor momento de inercia.`]},
{t:'Rodar sin deslizar',p:[
r`Si una rueda no patina, el punto que toca el suelo está quieto en ese instante. Entonces $v=\omega R$ y $a=\alpha R$. En una cuesta hay dos ecuaciones, la del avance y la del giro:`,
{f:r`mg\sen\theta-F_r=ma\qquad\qquad F_rR=I\frac aR`},
{f:r`a=\frac{g\sen\theta}{1+\dfrac{I}{mR^2}}`},
r`No importan ni la masa ni el tamaño, solo la forma. La esfera maciza baja con $\tfrac57g\sen\theta$, el cilindro con $\tfrac23$ y el aro con $\tfrac12$. Un bloque que resbala sin rozamiento les gana a todos.`,
r`El rozamiento es estático y es lo que hace girar al cuerpo. No gasta energía, porque el punto de contacto no se desliza.`]}],
carrera:[
{t:'Calcular y demostrar',p:[
r`Para una masa repartida, $I=\int\varrho^2\,\dd m$, con $\varrho$ la distancia al eje. El teorema de Steiner sale al escribir la posición de cada trozo como la del centro de masas más la relativa a él: $\varrho^2=d^2+\varrho'^2+2\vec d\cdot\vec\varrho\,'$. Al sumar, el último término es cero porque $\sum m_i\vec\varrho_i\,'=0$.`,
r`En un cuerpo plano hay otra regla útil, la de los ejes perpendiculares: $I_z=I_x+I_y$. Un disco cumple $I_x=I_y$ por simetría, así que respecto a un diámetro $I=\tfrac14MR^2$.`]},
{t:'Hasta dónde se puede rodar',p:[
r`El rozamiento necesario para rodar en una cuesta es $F_r=\frac{I}{I+mR^2}\,mg\sen\theta$. No puede pasar de $\mu_emg\cos\theta$, así que la condición es`,
{f:r`\tg\theta\le\mu_e\left(1+\frac{mR^2}{I}\right)`},
r`Para un cilindro macizo es $\tg\theta\le3\mu_e$. En una cuesta más empinada desliza a la vez que gira, y entonces se usa el rozamiento cinético y ya no vale $v=\omega R$.`]},
{t:'El péndulo físico y el centro de percusión',p:[
r`Un cuerpo colgado de un eje a distancia $d$ de su centro de masas cumple $I\ddot\theta=-Mgd\sen\theta$. Para ángulos pequeños oscila con periodo $2\pi\sqrt{\frac{I}{Mgd}}$. Una varilla colgada por un extremo oscila como un péndulo simple de longitud $\tfrac23L$.`,
r`Ese mismo punto, a $\frac{I}{Md}$ del eje, es el **centro de percusión**. Si se golpea ahí, el eje no nota ningún tirón. Es el punto dulce de un bate, y la razón por la que una puerta se topa mejor a dos tercios de las bisagras que en el centro.`]}]},
formulas:[
{n:'Momento de inercia',f:r`I=\sum m_ir_i^2=\int\varrho^2\,\dd m`,d:r`En $\mathrm{kg\,m^2}$. Depende del eje. $\varrho$ es la distancia a él.`},
{n:'Segunda ley para la rotación',f:r`\sum\tau=I\alpha,\quad L=I\omega`,d:'Eje fijo, o eje por el centro de masas que no cambia de dirección.'},
{n:'Teorema de Steiner',f:r`I=I_{CM}+Md^2`,d:'Ejes paralelos. Uno de los dos tiene que pasar por el centro de masas.'},
{n:'Rodadura en una cuesta',f:r`a=\frac{g\sen\theta}{1+I/(mR^2)}`,d:r`Sin deslizar, con $v=\omega R$.`}],
ejemplo:{t:'Una polea que pesa',p:[
r`Un bloque de $3,0\ud{kg}$ cuelga de una cuerda enrollada en una polea maciza de $2,0\ud{kg}$ y $10\ud{cm}$ de radio, que gira sin rozamiento. ¿Con qué aceleración baja y cuánto vale la tensión?`,
{pasos:[
['El bloque',r`Positivo hacia abajo: $mg-T=ma$.`],
['La polea',r`Solo la tensión hace momento: $TR=I\alpha=\tfrac12MR^2\cdot\frac aR$, luego $T=\tfrac12Ma$.`],
['Sumar',r`$mg=\left(m+\tfrac12M\right)a$. La polea cuenta como la mitad de su masa.`],
['Aceleración',r`$a=\frac{3,0\cdot9,81}{4,0}=7,36\ud{m/s^2}$.`],
['Tensión',r`$T=\tfrac12\cdot2,0\cdot7,36=7,36\ud{N}$.`],
['Aceleración angular',r`$\alpha=\frac{7,36}{0,10}=73,6\ud{rad/s^2}$.`]]}],
fin:[r`Comprobación con el bloque: $3(9,81-7,36)=7,36\ud{N}$. El radio de la polea no ha influido ni en $a$ ni en $T$. Si la polea no pesara, el bloque caería con $g$.`],
comprueba:[['3[kg]*g/(3[kg]+0.5*2[kg])',7.3575,'m/s^2'],['3[kg]*(g-3*g/4)',7.3575,'N'],['0.5*2[kg]*3*g/4',7.3575,'N'],['3*g/4/(10[cm])',73.6,'rad/s^2']]},
ejercicios:[
{nivel:'base',p:'¿Qué momento de inercia tiene un disco macizo de 4 kg y 30 cm de radio respecto a su eje?',calc:'0.5*4[kg]*(0.3[m])^2',r:0.18,u:'kg*m^2',pista:r`$\tfrac12MR^2$, con el radio en metros.`,sol:r`$\tfrac12\cdot4\cdot0,09=0,18\ud{kg\,m^2}$.`},
{nivel:'base',p:r`Una rueda con $I=0,5\ud{kg\,m^2}$ tiene que ganar $6\ud{rad/s}$ cada segundo. ¿Qué momento hace falta?`,calc:'0.5[kg*m^2]*6[rad/s^2]',r:3,u:'N*m',pista:r`$\tau=I\alpha$.`,sol:r`$0,5\cdot6=3\ud{N\,m}$.`},
{nivel:'intermedio',p:r`Una patinadora gira a 90 rpm con un momento de inercia de $4\ud{kg\,m^2}$. Encoge los brazos y baja a $1,6\ud{kg\,m^2}$. ¿A cuántas rpm gira?`,calc:'90[rpm]*4/1.6',r:225,u:'rpm',pista:r`$I\omega$ se conserva.`,sol:r`$90\cdot\frac{4}{1,6}=225\ud{rpm}$.`},
{nivel:'intermedio',p:'¿Qué momento de inercia tiene una varilla de 3 kg y 1,2 m respecto a un eje perpendicular que pasa por un extremo?',calc:'3[kg]*(1.2[m])^2/12+3[kg]*(0.6[m])^2',r:1.44,u:'kg*m^2',pista:'Usa Steiner desde el centro.',sol:r`$\tfrac1{12}\cdot3\cdot1,44+3\cdot0,36=0,36+1,08=1,44\ud{kg\,m^2}$, igual que $\tfrac13ML^2$.`},
{nivel:'carrera',p:'Una esfera maciza rueda sin deslizar por una cuesta de 30°. ¿Con qué aceleración baja?',calc:'5/7*g*sen(30[°])',r:3.5,u:'m/s^2',pista:r`$I/(mR^2)=2/5$.`,sol:r`$a=\frac{g\sen30^\circ}{1+2/5}=\frac57\cdot4,905=3,50\ud{m/s^2}$.`},
{nivel:'carrera',p:r`¿Hasta qué ángulo de la cuesta rueda sin deslizar un cilindro macizo si $\mu_e=0,3$?`,calc:'atan(3*0.3)',r:42,u:'°',pista:r`$\tg\theta\le\mu_e(1+mR^2/I)$.`,sol:r`$\tg\theta=3\cdot0,3=0,9$, así que $\theta=42,0^\circ$. Un bloque resbalaría ya a $16,7^\circ$.`}],
errores:[
['Dar el momento de inercia sin decir el eje','El de una varilla es cuatro veces mayor por el extremo que por el centro.'],
['Aplicar Steiner entre dos ejes cualesquiera','Uno de ellos tiene que pasar por el centro de masas. Para ir de un eje a otro hay que pasar antes por ese.'],
[r`Poner $F_r=\mu_eN$ en la rodadura`,'El rozamiento estático vale lo que haga falta para no deslizar. Se calcula con las ecuaciones y luego se compara con el máximo.']],
test:[
['base','Dos ruedas pesan lo mismo y miden lo mismo. ¿Cuál cuesta más hacer girar?',['La que tiene la masa en el borde','La que tiene la masa en el centro','Las dos igual'],0,'La distancia al eje cuenta al cuadrado.'],
['base','¿Para qué le sirve la pértiga a un funambulista?',['Para pesar menos','Para tardar más en volcar','Para no tocar el cable'],1,'Aumenta el momento de inercia.'],
['base',r`¿Qué magnitud hace en los giros el papel de la masa?`,['El momento angular','La velocidad angular','El momento de inercia'],2,r`$\sum\tau=I\alpha$.`],
['intermedio','Una esfera maciza grande y otra pequeña ruedan por una cuesta. ¿Cuál llega antes?',['La grande','La pequeña','Las dos a la vez'],2,'La aceleración solo depende de la forma.'],
['intermedio',r`Un cuerpo tiene $I_{CM}=2$ y masa 3, en unidades del SI. ¿Cuál es $I$ respecto a un eje paralelo a 1 m?`,['5','6','2'],0,r`$2+3\cdot1^2=5\ud{kg\,m^2}$.`],
['intermedio','En la rodadura sin deslizar, ¿qué velocidad tiene el punto que toca el suelo?',['La del centro','Cero','El doble que la del centro'],1,'El avance y el giro se cancelan justo ahí.'],
['carrera',r`¿Cuánto vale $I$ de un disco respecto a un diámetro?`,[r`$\tfrac12MR^2$`,r`$MR^2$`,r`$\tfrac14MR^2$`],2,r`Por los ejes perpendiculares, $2I=\tfrac12MR^2$.`],
['carrera','¿Quién necesita más rozamiento para no patinar en la misma cuesta?',['Un aro','Un cilindro macizo','Una esfera maciza'],0,r`$F_r\propto I/(I+mR^2)$, mayor cuanto mayor es $I$.`],
['carrera','¿Dónde está el centro de percusión de una varilla que gira por un extremo?',['En el centro','A dos tercios del eje','En el otro extremo'],1,r`$\frac{I}{Md}=\frac{ML^2/3}{ML/2}=\tfrac23L$.`]],
resumen:[r`El momento de inercia $\sum mr^2$ mide la resistencia a girar.`,r`$\sum\tau=I\alpha$ y $L=I\omega$ para un eje fijo.`,r`Steiner: $I=I_{CM}+Md^2$.`,'En una cuesta gana quien tiene la masa más cerca del eje, sin que importen el peso ni el tamaño.'],
fuentes:[['OpenStax · Física universitaria, 10.5 Calcular momentos de inercia',OS+'10-5-calcular-momentos-de-inercia'],['OpenStax · Física universitaria, 10.7 Segunda ley de Newton para la rotación',OS+'10-7-segunda-ley-de-newton-para-la-rotacion'],['OpenStax · Física universitaria, 11.1 Movimiento rodadura',OS+'11-1-movimiento-rodadura'],['Wikipedia · Momento de inercia',wiki('Momento_de_inercia')]]
})

ampliar('F03.09',{
minutos:60,
pregunta:'¿Por qué se resbala una escalera cuando ya has subido casi hasta arriba?',
clave:r`Un cuerpo está en equilibrio si se anulan **las dos** sumas: la de fuerzas, para que no se desplace, y la de momentos, para que no gire. Al subir por la escalera aumentas el momento que tiende a tumbarla, y el suelo tiene que sujetar el pie con más rozamiento del que quizá puede dar.`,
objetivos:['Escribir las condiciones de equilibrio de un sólido.','Resolver palancas, vigas apoyadas y escaleras.','Predecir si un cuerpo vuelca o desliza.','Distinguir problemas isostáticos e hiperestáticos y analizar la estabilidad.'],
requiere:['F03.02','F03.03','F03.07'],
abre:['F04.07'],
matematicas:[
{t:'Elegir el punto de los momentos',p:[
'Si un cuerpo está en equilibrio, la suma de momentos es cero respecto a cualquier punto. Conviene elegir uno por el que pasen las fuerzas que no conoces. Tienen brazo cero y desaparecen de la ecuación, que queda con una sola incógnita.']},
{nivel:'intermedio',t:'Tres ecuaciones en el plano',p:[
r`En el plano hay tres: $\sum F_x=0$, $\sum F_y=0$ y $\sum\tau=0$. Con ellas se hallan como mucho tres incógnitas. Tomar momentos respecto a otro punto da una ecuación nueva en apariencia, pero que se deduce de las tres anteriores.`]}],
niveles:{
base:[
{t:'La palanca',p:[
r`Dos niños de distinto peso se equilibran en un balancín si el más pesado se sienta más cerca del centro. Se compensan los momentos:`,
{f:r`F_1\,d_1=F_2\,d_2`},
'Con una palanca larga, una fuerza pequeña levanta un peso grande. No sale gratis: el extremo largo recorre mucho más camino que el corto. Unas tijeras, un cascanueces, una carretilla y tu antebrazo son palancas.',
r`En el brazo la palanca juega en contra. El bíceps tira a unos $4\ud{cm}$ del codo y la mano está a unos $35$. Para sostener 5 kg hace una fuerza parecida al peso de 50.`]},
{t:'Que no se caiga',p:[
r`Todo el peso de un cuerpo se puede poner en un punto, el **centro de gravedad**. El cuerpo se mantiene en pie mientras la vertical de ese punto caiga dentro de la base de apoyo.`,
'Por eso separas los pies en un autobús, y por eso un camión con la carga alta vuelca antes. Para levantarte de una silla tienes que inclinarte hacia delante, hasta poner tu centro de gravedad sobre los pies. Prueba a hacerlo sin inclinarte.']}],
intermedio:[
{t:'Las dos condiciones',p:[
{f:r`\sum\vec F=0\qquad\qquad\sum\vec\tau=0`},
{pasos:[['Aislar','Dibuja el cuerpo separado de sus apoyos.'],['Peso','Aplícalo en el centro de gravedad.'],['Apoyos','Un rodillo o una pared lisa solo empujan en perpendicular. Una articulación da fuerza en las dos direcciones. Un empotramiento da además un momento.'],['Momentos','Elige el punto que elimine más incógnitas.'],['Resolver','Añade las sumas de fuerzas y comprueba con momentos en otro punto.']]},
{figura:esquema({alto:290,titulo:'Escalera apoyada en una pared lisa, con las fuerzas que recibe',piezas:[
['linea',90,250,470,250,{grosor:3}],['linea',400,20,400,250,{grosor:3}],['linea',275,250,400,33,{grosor:5,color:'var(--gris)'}],['arco',275,250,34,0,60,'θ'],
['flecha',337.5,141.5,337.5,196,'',{color:'var(--c2)'}],['texto',337.5,212,'**P**',{ancla:'middle'}],['flecha',375,76.5,375,166,'',{color:'var(--c2)'}],['texto',375,183,'**Q**',{ancla:'middle'}],
['flecha',400,33,305,33,'',{color:'var(--c1)'}],['texto',300,38,'**N**_{p}',{ancla:'end'}],
['flecha',275,250,275,120,'',{color:'var(--c1)'}],['texto',264,130,'**N**_{s}',{ancla:'end'}],['flecha',275,250,370,250,'',{color:'var(--c3)'}],['texto',372,272,'**F**_{r}',{ancla:'middle'}]]}),pie:'P es el peso de la escalera y Q, el de la persona. La pared empuja en horizontal. El rozamiento del suelo tiene que igualar ese empuje.'}]},
{t:'Deslizar o volcar',p:[
r`Se inclina poco a poco una mesa con una caja de base $b$ y altura $h$, con el centro de gravedad en el medio. Desliza cuando $\tg\theta=\mu_e$ y vuelca cuando la vertical del centro sale por la arista, en $\tg\theta=\frac bh$. Ocurre lo que llegue antes. Una caja alta y estrecha vuelca. Una baja y ancha desliza.`]}],
carrera:[
{t:'Isostático e hiperestático',p:[
r`Una viga con dos apoyos simples se resuelve con las ecuaciones de equilibrio. Es **isostática**. Con tres apoyos sobran incógnitas y el problema es **hiperestático**: hay infinitos repartos de fuerzas compatibles con el equilibrio. Para elegir el verdadero hay que saber cuánto se deforma la viga, porque el sólido rígido es solo una idealización.`,
r`Una mesa de cuatro patas es el ejemplo de cada día. Si una es un milímetro más corta, el reparto cambia por completo. Con tres patas siempre queda determinado, y por eso los trípodes no cojean.`,
r`En una **celosía** de barras articuladas, cada barra solo trabaja a tracción o a compresión. Se resuelve nudo a nudo con $\sum\vec F=0$. En el plano, $b$ barras, $n$ nudos y tres reacciones cumplen $b+3=2n$ si es isostática.`]},
{t:'Estable, inestable e indiferente',p:[
r`En un equilibrio **estable**, un pequeño desplazamiento produce fuerzas que lo devuelven a su sitio. Con fuerzas conservativas, el equilibrio está donde la energía potencial tiene derivada nula, y es estable si es un mínimo. Solo con el peso, estable significa que cualquier movimiento sube el centro de gravedad.`,
r`Un cuerpo de base esférica de radio $R$ con el centro de gravedad a altura $h$ del punto de apoyo es estable sobre un plano si $h<R$. Es el truco del tentetieso: la base lleva plomo.`]},
{t:'Una pila que sobresale',p:[
r`¿Cuánto puede volar una pila de $n$ ladrillos iguales de longitud $\ell$ sobre el borde de una mesa? Se construye de arriba abajo: el centro de gravedad de los de arriba tiene que caer sobre el borde del siguiente. El vuelo máximo de esta torre es`,
{f:r`D_n=\frac\ell2\left(1+\frac12+\frac13+\dots+\frac1n\right)`},
r`Con cuatro ladrillos, $D=1,04\,\ell$: el de arriba queda entero fuera de la mesa. La suma crece sin límite, aunque muy despacio. Para volar dos ladrillos completos hacen falta 31.`]}]},
formulas:[
{n:'Equilibrio de un sólido',f:r`\sum\vec F=0,\quad\sum\vec\tau=0`,d:'La suma de momentos se puede tomar respecto a cualquier punto.'},
{n:'Ley de la palanca',f:r`F_1d_1=F_2d_2`,d:r`$d$ es el brazo de cada fuerza respecto al punto de apoyo.`},
{n:'Ángulo de vuelco',f:r`\tg\theta=\frac{b}{h}`,d:'Caja homogénea de base $b$ y altura $h$ en una superficie que se inclina.'},
{n:'Escalera sin nadie',f:r`\tg\theta_{\min}=\frac{1}{2\mu_e}`,d:r`Pared lisa y suelo con $\mu_e$. $\theta$ es el ángulo con el suelo.`}],
ejemplo:{t:'La escalera',p:[
r`Una escalera de $5,0\ud{m}$ y $12\ud{kg}$ se apoya en una pared lisa y forma $60^\circ$ con el suelo. Una persona de $70\ud{kg}$ ha subido $4,0\ud{m}$ por ella. ¿Qué coeficiente de rozamiento necesita el suelo?`,
{pasos:[
['Fuerzas verticales',r`$N_s=(12+70)\cdot9,81=804\ud{N}$.`],
['Momentos respecto al pie',r`Las dos fuerzas del suelo desaparecen: $N_p\cdot5,0\sen60^\circ=(12\cdot2,5+70\cdot4,0)\cdot9,81\cos60^\circ$.`],
['Empuje de la pared',r`$N_p=\frac{310\cdot9,81\cdot0,5}{4,33}=351\ud{N}$.`],
['Fuerzas horizontales',r`$F_r=N_p=351\ud{N}$.`],
['Condición',r`$\mu_e\ge\frac{351}{804}=0,437$.`]]}],
fin:[r`Con la persona en el primer metro, el empuje sería de $113\ud{N}$ y bastaría $\mu_e=0,14$. Que aguante al empezar a subir no garantiza nada. La regla práctica es separar el pie una cuarta parte de la altura, unos $75^\circ$.`],
comprueba:[['82[kg]*g',804.4,'N'],['310[kg*m]*g*cos(60[°])/(5[m]*sen(60[°]))',351.2,'N'],['310*cos(60[°])/(5*sen(60[°])*82)',0.4366,''],['100[kg*m]*g*cos(60[°])/(5[m]*sen(60[°]))',113.3,'N'],['100*cos(60[°])/(5*sen(60[°])*82)',0.1408,''],['atan(4)',75.96,'°']]},
ejercicios:[
{nivel:'base',p:'En un balancín, un niño de 30 kg se sienta a 2 m del centro. ¿A qué distancia tiene que sentarse otro de 40 kg para equilibrarlo?',calc:'30[kg]*2[m]/(40[kg])',r:1.5,u:'m',pista:'Los dos momentos tienen que ser iguales.',sol:r`$40\,d=30\cdot2$, luego $d=1,5\ud{m}$.`},
{nivel:'base',p:'Con una palanca quieres levantar una carga de 500 N que está a 10 cm del apoyo. Empujas a 1 m del apoyo. ¿Qué fuerza necesitas?',calc:'500[N]*10[cm]/(1[m])',r:50,u:'N',pista:r`$F_1d_1=F_2d_2$.`,sol:r`$F=500\cdot0,10/1=50\ud{N}$. A cambio, la mano baja diez veces lo que sube la carga.`},
{nivel:'intermedio',p:'Una viga de 4 m y 20 kg se apoya en sus extremos. Hay 60 kg a 1 m del apoyo izquierdo. ¿Qué fuerza hace el apoyo derecho?',calc:'(20[kg]*2[m]+60[kg]*1[m])*g/(4[m])',r:245,u:'N',pista:'Toma momentos respecto al apoyo izquierdo.',sol:r`$4N_d=(20\cdot2+60\cdot1)\cdot9,81$, luego $N_d=245\ud{N}$. El izquierdo hace los $540\ud{N}$ restantes.`},
{nivel:'intermedio',p:'Sostienes 5 kg con el antebrazo horizontal, a 35 cm del codo. El antebrazo pesa 1,5 kg y su centro está a 15 cm. El bíceps tira en vertical a 4 cm. ¿Qué fuerza hace?',calc:'(5[kg]*35[cm]+1.5[kg]*15[cm])*g/(4[cm])',r:484,u:'N',pista:'Momentos respecto al codo.',sol:r`$F=\frac{(5\cdot0,35+1,5\cdot0,15)\cdot9,81}{0,04}=484\ud{N}$, el peso de unos 49 kg.`},
{nivel:'carrera',p:r`Una escalera homogénea se apoya en una pared lisa. Con $\mu_e=0,4$ en el suelo, ¿cuál es el menor ángulo con el suelo que aguanta sin nadie encima?`,calc:'atan(1/(2*0.4))',r:51.3,u:'°',pista:r`$N_p=\frac{mg}{2\tg\theta}$ y $F_r\le\mu_emg$.`,sol:r`$\tg\theta=\frac{1}{0,8}=1,25$, así que $\theta=51,3^\circ$.`},
{nivel:'carrera',p:'Un armario homogéneo mide 60 cm de fondo y 1,8 m de alto. ¿Cuánto se puede inclinar el suelo hacia delante antes de que vuelque, si no desliza?',calc:'atan(0.6/1.8)',r:18.4,u:'°',pista:r`$\tg\theta=b/h$.`,sol:r`$\arctan\frac{0,6}{1,8}=18,4^\circ$. Con la ropa pesada arriba, menos.`}],
errores:[
['Comprobar solo la suma de fuerzas','Dos fuerzas iguales y opuestas en rectas distintas se anulan, pero hacen girar el cuerpo. Se llama par de fuerzas.'],
['Olvidar el peso de la propia viga','Va en su centro de gravedad, que en una viga homogénea es el punto medio.'],
['Poner rozamiento en una pared lisa','Lisa significa que solo empuja en perpendicular. Si el enunciado da un coeficiente, sí hay que ponerlo.']],
test:[
['base','¿Dónde se sienta el niño más pesado para equilibrar un balancín?',['Más lejos del centro','Más cerca del centro','A la misma distancia'],1,'Con más peso, menos brazo.'],
['base','¿Cuándo vuelca un cuerpo apoyado?',['Cuando pesa demasiado','Cuando el suelo está liso','Cuando la vertical de su centro sale de la base'],2,'Entonces el peso hace momento hacia fuera.'],
['base','Una palanca reduce la fuerza a la décima parte. ¿Qué aumenta?',['El camino que recorre la mano','El peso de la carga','La energía obtenida'],0,'La mano recorre diez veces más.'],
['intermedio','¿Qué punto conviene elegir para tomar momentos?',['Siempre el centro de gravedad','Uno por el que pasen fuerzas desconocidas','El más alto'],1,'Así desaparecen de la ecuación.'],
['intermedio',r`Una caja tiene $b/h=0,3$ y $\mu_e=0,5$. Se inclina la mesa. ¿Qué pasa primero?`,['Desliza','Las dos cosas a la vez','Vuelca'],2,r`El vuelco llega con $\tg\theta=0,3$, antes que el deslizamiento.`],
['intermedio','Subes por una escalera apoyada en una pared lisa. ¿Qué hace el rozamiento del suelo?',['Aumenta','Disminuye','No cambia'],0,'Iguala al empuje de la pared, que crece con el momento de tu peso.'],
['carrera','¿Por qué no se puede resolver solo con el equilibrio una mesa de cuatro patas?',['Porque es inestable','Porque sobran incógnitas','Porque hay rozamiento'],1,'Es hiperestática y hace falta conocer la deformación.'],
['carrera','Con un peso como única fuerza activa, ¿cómo se reconoce un equilibrio estable?',['El centro de gravedad está en su punto más alto','El centro de gravedad no cambia de altura','Cualquier giro sube el centro de gravedad'],2,'Es un mínimo de la energía potencial.'],
['carrera','¿Cuánto puede volar una pila de ladrillos sobre el borde de una mesa?',['Lo que se quiera, con bastantes ladrillos','Como mucho un ladrillo','Como mucho medio ladrillo'],0,'La serie armónica diverge.']],
resumen:['Equilibrio: suma de fuerzas cero y suma de momentos cero.','El punto para los momentos se elige para eliminar incógnitas.','Un cuerpo vuelca si la vertical de su centro de gravedad sale de la base.','Si hay más incógnitas que ecuaciones, hay que tener en cuenta la deformación.'],
fuentes:[['OpenStax · Física universitaria, 12.1 Condiciones para el equilibrio estático',OS+'12-1-condiciones-para-el-equilibrio-estatico'],['OpenStax · Física universitaria, 12.2 Ejemplos de equilibrio estático',OS+'12-2-ejemplos-de-equilibrio-estatico'],['Wikipedia · Equilibrio mecánico',wiki('Equilibrio_mec%C3%A1nico')]]
})

ampliar('F03.10',{
minutos:65,
pregunta:'¿Por qué cae la manzana y no cae la Luna?',
clave:r`La Luna también cae. Las dos sienten la misma fuerza, que disminuye con el cuadrado de la distancia: $F=G\frac{Mm}{r^2}$. La Luna avanza tan deprisa de lado que, mientras cae, la superficie de la Tierra se curva por debajo de ella.`,
objetivos:['Calcular la fuerza entre dos masas y la gravedad en un astro.','Distinguir campo gravitatorio y fuerza.','Obtener la velocidad de una órbita circular.','Calcular el campo de una esfera por dentro y por fuera con el teorema de Gauss.'],
requiere:['F03.01','F03.04'],
abre:['F03.11','F03.12','F04.10','F12.08'],
matematicas:[
{t:'Trabajar con proporciones',p:[
r`Muchas preguntas se responden sin conocer $G$. Si $g\propto\frac{M}{R^2}$, un planeta con el doble de masa y el doble de radio tiene $\frac{2}{4}=\frac12$ de la gravedad terrestre. Basta con multiplicar por lo que cambia.`]},
{nivel:'carrera',t:'Flujo de un campo',p:[
r`El flujo a través de una superficie es la suma de la componente perpendicular del campo por el área de cada trozo. Si el campo tiene el mismo valor $g$ en toda una esfera de radio $r$ y apunta hacia dentro, el flujo es $-4\pi r^2g$.`]}],
niveles:{
base:[
{t:'Una ley para el cielo y la tierra',p:[
'Hasta el siglo XVII se creía que el cielo y la Tierra seguían reglas distintas. Newton propuso que la fuerza que tira de una manzana es la misma que mantiene a la Luna en su sitio.',
{f:r`F=G\,\frac{M\,m}{r^2}`},
r`Todas las masas se atraen. La fuerza aumenta con las dos masas y baja con el **cuadrado** de la distancia entre sus centros. Al doble de distancia, la cuarta parte. Al triple, la novena.`,
r`$G=6,674\cdot10^{-11}\ud{N\,m^2/kg^2}$ es muy pequeña. Dos personas a un metro se atraen con menos de una millonésima de newton. Solo se nota cuando una de las masas es enorme.`]},
{t:'La gravedad en cada astro',p:[
r`Cerca de la superficie, el peso es $mg$ con $g=\frac{GM}{R^2}$. Tu masa no aparece, así que todo cae con la misma aceleración.`,
{tabla:{cab:['Astro',r`$g$ (m/s²)`,'Pesarías'],filas:[['Luna','1,62','una sexta parte'],['Marte','3,7','algo más de un tercio'],['Tierra','9,81','lo de siempre'],['Júpiter','24,8','dos veces y media'],['Sol','274','28 veces más']]}},
'Newton imaginó un cañón en lo alto de una montaña. Con poca velocidad la bala cae cerca. Con más, cae más lejos. Con la suficiente, la Tierra se curva tanto como cae la bala, y esta da la vuelta sin llegar al suelo. Está en órbita.']}],
intermedio:[
{t:'El campo gravitatorio',p:[
r`En vez de decir «la Tierra tira de mí», se puede decir que la Tierra crea en cada punto del espacio un **campo** $\vec g$, y que una masa colocada allí siente $m\vec g$:`,
{f:r`\vec g=-\frac{GM}{r^2}\,\ur`},
r`Se mide en $\mathrm{N/kg}$, que es lo mismo que $\mathrm{m/s^2}$. Los campos de varias masas se suman como vectores. En una órbita circular, el campo da justo la aceleración centrípeta:`,
{f:r`\frac{v^2}{r}=\frac{GM}{r^2}\qquad\Rightarrow\qquad v=\sqrt{\frac{GM}{r}}`},
r`Cuanto más lejos, más despacio. A 400 km de altura son $7,67\ud{km/s}$ y la distancia de la Luna, $1,02\ud{km/s}$.`]},
{t:'Pesar la Tierra',p:[
r`Las órbitas dan el producto $GM$ con una precisión enorme: para la Tierra, $3,986\cdot10^{14}\ud{m^3/s^2}$. Para separar los dos factores hay que medir la atracción entre dos masas conocidas en un laboratorio. Henry Cavendish lo hizo en 1798 con una balanza de torsión y obtuvo la densidad media de la Tierra, unas 5,5 veces la del agua. De ahí sale $M=5,97\cdot10^{24}\ud{kg}$.`,
r`$G$ sigue siendo una de las constantes peor medidas. Se conoce con una incertidumbre relativa de unas 22 partes por millón, porque la fuerza es muy débil y no se puede apantallar.`]}],
carrera:[
{t:'Una esfera, por fuera y por dentro',p:[
r`Newton demostró dos teoremas sobre una capa esférica homogénea. Por fuera atrae como si toda su masa estuviera en el centro. Por dentro no hace ninguna fuerza. Se obtienen en una línea con el teorema de Gauss,`,
{f:r`\oint\vec g\cdot\dd\vec S=-4\pi G\,M_{\text{int}}`},
r`donde solo cuenta la masa encerrada. En una esfera homogénea de radio $R$, a $r<R$ la masa interior es $M\frac{r^3}{R^3}$ y el campo crece en proporción a $r$:`,
{f:r`g(r)=\frac{GM}{R^3}\,r\quad(r<R)\qquad\qquad g(r)=\frac{GM}{r^2}\quad(r\ge R)`},
{figura:grafica({x:[0,4],y:[0,1.2],ejeX:'r/R',ejeY:'g/g₀',titulo:'Gravedad de una esfera homogénea en función de la distancia al centro',series:[{f:x=>x<=1?x:1/x**2,nombre:'esfera homogénea',relleno:true}],marcas:[{x:1,y:1}]}),pie:'Crece en línea recta hasta la superficie y después baja con el cuadrado de la distancia.'},
r`La Tierra real tiene un núcleo muy denso. Por eso $g$ apenas cambia en los primeros 2900 km de profundidad, incluso aumenta un poco, y solo después cae hasta cero.`]},
{t:'Un túnel a través del planeta',p:[
r`Si $g$ es proporcional a $r$, un cuerpo que cayera por un túnel recto por el centro cumpliría $\ddot r=-\frac gRr$. Es un movimiento armónico, de periodo`,
{f:r`T=2\pi\sqrt{\frac Rg}`},
r`Son 84 minutos, y 42 para llegar al otro lado. Es también el periodo de un satélite que rozara el suelo. Vale lo mismo para un túnel recto entre dos ciudades cualesquiera, si no hay rozamiento.`]},
{t:'Qué clase de fuerza es',p:[
r`El campo es conservativo y deriva de un potencial $\Phi=-\frac{GM}{r}$, con $\vec g=-\nabla\Phi$ ([[F04.10]]). La ley de Gauss equivale a la ecuación de Poisson, $\nabla^2\Phi=4\pi G\varrho$.`,
r`La teoría de Newton supone que la atracción es instantánea. Eso choca con la relatividad, y falla en unos pocos fenómenos muy precisos, como los 43 segundos de arco por siglo que sobran en el giro de la órbita de Mercurio. La relatividad general la sustituye, y se reduce a ella cuando $\frac{GM}{rc^2}\ll1$. En la superficie de la Tierra ese número es $7\cdot10^{-10}$.`]}]},
formulas:[
{n:'Ley de la gravitación universal',f:r`F=G\frac{Mm}{r^2}`,d:r`$G=6,674\cdot10^{-11}\ud{N\,m^2/kg^2}$. $r$ es la distancia entre los centros.`},
{n:'Gravedad en la superficie',f:r`g=\frac{GM}{R^2}`,d:'Sin contar la rotación del astro.'},
{n:'Velocidad orbital circular',f:r`v=\sqrt{\frac{GM}{r}}`,d:'No depende de la masa del satélite.'},
{n:'Teorema de Gauss',f:r`\oint\vec g\cdot\dd\vec S=-4\pi GM_{\text{int}}`,d:'Vale para cualquier superficie cerrada. Es útil cuando hay simetría.'}],
ejemplo:{t:'La Estación Espacial',p:[
r`La Estación Espacial da vueltas a unos $400\ud{km}$ de altura. El radio medio de la Tierra es de $6371\ud{km}$. ¿Cuánta gravedad hay allí? ¿Cuánto tarda en dar una vuelta?`,
{pasos:[
['Distancia al centro',r`$r=6371+400=6771\ud{km}$. La altura sola no sirve.`],
['Campo',r`$g=\frac{3,986\cdot10^{14}}{(6,771\cdot10^6)^2}=8,69\ud{m/s^2}$, el $88,5\ud{\%}$ del de la superficie.`],
['Velocidad',r`$v=\sqrt{\frac{3,986\cdot10^{14}}{6,771\cdot10^6}}=7,67\ud{km/s}$.`],
['Periodo',r`$T=\frac{2\pi r}{v}=5545\ud{s}=92,4\ud{min}$.`]]}],
fin:['Sus tripulantes ven unas 15 o 16 salidas del Sol al día. Flotan porque caen con la nave, no porque falte gravedad.'],
comprueba:[['3.986e14[m^3/s^2]/(6771[km])^2',8.69,'m/s^2'],['(6371/6771)^2',88.5,'%'],['sqrt(3.986e14[m^3/s^2]/(6771[km]))',7.67,'km/s'],['2*pi*sqrt((6771[km])^3/(3.986e14[m^3/s^2]))',92.4,'min']]},
ejercicios:[
{nivel:'base',p:'¿Con qué fuerza se atraen dos personas de 70 kg cuyos centros están a 1 m? Dala en micronewtons.',calc:'6.674e-11[N*m^2/kg^2]*70[kg]*70[kg]/(1[m])^2',r:0.327,u:'μN',pista:r`$G\frac{Mm}{r^2}$.`,sol:r`$6,674\cdot10^{-11}\cdot4900=3,27\cdot10^{-7}\ud{N}=0,327\ud{\mu N}$. Aproximado, porque a esa distancia una persona no es un punto.`},
{nivel:'base',p:r`En la superficie de la Tierra $g=9,81\ud{m/s^2}$. ¿Cuánto vale a una altura igual al radio terrestre?`,calc:'g/4',r:2.45,u:'m/s^2',pista:'La distancia al centro se ha duplicado.',sol:r`$9,81/2^2=2,45\ud{m/s^2}$.`},
{nivel:'intermedio',p:r`Marte tiene $6,42\cdot10^{23}\ud{kg}$ y $3390\ud{km}$ de radio. ¿Cuánto vale $g$ en su superficie?`,calc:'6.674e-11[N*m^2/kg^2]*6.42e23[kg]/(3390[km])^2',r:3.73,u:'m/s^2',pista:r`$GM/R^2$, con el radio en metros.`,sol:r`$\frac{6,674\cdot10^{-11}\cdot6,42\cdot10^{23}}{(3,39\cdot10^6)^2}=3,73\ud{m/s^2}$.`},
{nivel:'intermedio',p:'La Tierra tiene 81,3 veces la masa de la Luna y están a 384 400 km. ¿A cuántos kilómetros de la Tierra se compensan sus atracciones?',calc:'384400[km]/(1+1/sqrt(81.3))',r:346000,u:'km',pista:r`$\frac{81,3}{x^2}=\frac{1}{(d-x)^2}$. Saca la raíz.`,sol:r`$\frac{x}{d-x}=\sqrt{81,3}=9,02$, de donde $x=0,900\,d=346\,000\ud{km}$. No es un punto de equilibrio para una nave en órbita, porque el sistema gira.`},
{nivel:'carrera',p:'Si la Tierra fuera homogénea, ¿cuánto valdría g a mitad de camino hacia el centro?',calc:'g/2',r:4.905,u:'m/s^2',pista:r`Por dentro, $g\propto r$.`,sol:r`$9,81/2=4,905\ud{m/s^2}$. En la Tierra real, a esa profundidad ronda los 10, por el núcleo denso.`},
{nivel:'carrera',p:'¿Cuántos minutos se tardaría en caer hasta el otro lado por un túnel que cruzara una Tierra homogénea de 6371 km de radio?',calc:'pi*sqrt(6371[km]/g)',r:42.2,u:'min',pista:'Es medio periodo.',sol:r`$\pi\sqrt{\frac{6,371\cdot10^6}{9,81}}=2532\ud{s}=42,2\ud{min}$.`}],
errores:[
['Usar la altura en vez de la distancia al centro','A 400 km de altura, $r$ es 6771 km. Con 400 km la fuerza saldría cientos de veces mayor.'],
['Confundir $G$ y $g$',r`$G$ es la misma en todo el universo. $g$ cambia de un lugar a otro.`],
['Decir que en el centro de la Tierra la gravedad es infinita','La fórmula $1/r^2$ solo vale por fuera. En el centro el campo es cero, porque todo tira por igual en todas direcciones.']],
test:[
['base','La distancia entre dos cuerpos se triplica. ¿Qué le pasa a la fuerza?',['Se divide entre 3','Se divide entre 9','Se divide entre 6'],1,'Va con el cuadrado de la distancia.'],
['base','La Tierra atrae a una manzana con 1 N. ¿Con qué fuerza atrae la manzana a la Tierra?',['Con 1 N','Con casi cero','Con ninguna'],0,'Tercera ley de Newton.'],
['base','¿Por qué no cae la Luna sobre la Tierra?',['No le llega la gravedad','La empuja el Sol','Avanza de lado mientras cae'],2,'Su caída se reparte por toda la vuelta.'],
['intermedio','Un planeta tiene el doble de masa y el doble de radio que la Tierra. ¿Cuánto vale su gravedad?',['La misma','La mitad','El doble'],1,r`$2/2^2=\tfrac12$.`],
['intermedio','Dos satélites, uno de 100 kg y otro de 1000 kg, comparten órbita circular. ¿Cuál va más deprisa?',['El de 100 kg','El de 1000 kg','Van igual'],2,'La masa del satélite se cancela.'],
['intermedio','¿Qué se obtiene al observar solo la órbita de un satélite?',[r`El producto $GM$ del planeta`,r`El valor de $G$`,'La masa del satélite'],0,r`Para separar $G$ y $M$ hace falta un experimento como el de Cavendish.`],
['carrera','¿Qué gravedad hay dentro de una capa esférica hueca y homogénea, por causa de ella?',['La misma que en la superficie','Ninguna','Depende del punto'],1,'Lo demostró Newton. También sale del teorema de Gauss.'],
['carrera',r`En una esfera homogénea, ¿cómo cambia $g$ con $r$ en el interior?`,[r`Como $1/r^2$`,'Es constante',r`Como $r$`],2,r`La masa interior crece como $r^3$ y se divide entre $r^2$.`],
['carrera','¿Qué fenómeno no explicaba del todo la teoría de Newton?',['El giro de la órbita de Mercurio','Las mareas','El movimiento de la Luna'],0,'Sobraban 43 segundos de arco por siglo.']],
resumen:[r`Todas las masas se atraen con $F=G\frac{Mm}{r^2}$.`,r`El campo $g=\frac{GM}{r^2}$ no depende de quien cae.`,'Orbitar es caer sin llegar nunca al suelo.','Una esfera atrae por fuera como un punto. Por dentro solo cuenta la masa que queda debajo.'],
fuentes:[['OpenStax · Física universitaria, 13.1 Ley de la gravitación universal de Newton',OS+'13-1-ley-de-la-gravitacion-universal-de-newton'],['OpenStax · Física universitaria, 13.2 Gravitación cerca de la superficie terrestre',OS+'13-2-gravitacion-cerca-de-la-superficie-terrestre'],['OpenStax · Física universitaria, 13.4 Órbita satelital y energía',OS+'13-4-orbita-satelital-y-energia']]
})

// Figura de la ley de las áreas: dos sectores barridos en el mismo tiempo. La posición en cada
// instante sale de la ecuación de Kepler, M = E - e·sen E, resuelta por el método de Newton.
function figuraKepler(){
  const a=190,e=.6,b=a*Math.sqrt(1-e*e),cx=280,cy=170,sol=[cx-a*e,cy]
  const punto=M=>{let E=M;for(let i=0;i<30;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return [cx-a*Math.cos(E),cy-b*Math.sin(E)]}
  // El perihelio está a la izquierda, en M=0. Cada sector dura una décima parte del periodo.
  const sector=M0=>'M'+sol.join(' ')+Array.from({length:25},(_,i)=>'L'+punto(M0+i/24*Math.PI/5).map(v=>v.toFixed(1)).join(' ')).join('')+'Z'
  const elipse='M'+Array.from({length:97},(_,i)=>punto(i*Math.PI/48).map(v=>v.toFixed(1)).join(' ')).join('L')+'Z'
  return esquema({alto:340,titulo:'Órbita elíptica con el Sol en un foco y dos sectores de igual área',piezas:[
    ['trazo',sector(-Math.PI/10),{relleno:'var(--c1)',color:'var(--c1)'}],['trazo',sector(Math.PI*.9),{relleno:'var(--c2)',color:'var(--c2)'}],
    ['trazo',elipse,{color:'var(--tinta)'}],['circulo',...sol,9,{relleno:'var(--c4)',color:'var(--c4)'}],['texto',sol[0]+16,cy+28,'Sol',{ancla:'start'}],
    ['texto',cx-a-12,cy+5,'perihelio',{ancla:'end'}],['texto',cx+a+10,cy+5,'afelio',{ancla:'start'}]]})
}

ampliar('F03.11',{
minutos:70,
pregunta:'¿Cómo se sabe la masa del Sol si nadie lo ha puesto en una balanza?',
clave:r`Midiendo una órbita. Los planetas describen **elipses** con el Sol en un foco, barren áreas iguales en tiempos iguales, y el cuadrado de su periodo es proporcional al cubo del semieje mayor. La constante de esa proporción contiene la masa del Sol.`,
objetivos:['Enunciar las tres leyes de Kepler y aplicarlas.','Calcular la masa de un astro a partir de un satélite suyo.','Obtener la velocidad en cualquier punto de una órbita.','Demostrar que la fuerza inversa del cuadrado da cónicas y reducir el problema de dos cuerpos a uno.'],
requiere:['F03.07','F03.10'],
abre:['F05.06','F16.01','F16.06'],
matematicas:[
{t:'La elipse',p:[
r`Clava dos chinchetas, ata un hilo flojo entre ellas y dibuja con un lápiz que lo mantenga tenso. Sale una elipse y las chinchetas son los **focos**. La mitad del diámetro largo es el **semieje mayor** $a$. La **excentricidad** $e$ dice cuánto se separan los focos: 0 es un círculo y cerca de 1, una elipse muy alargada. El punto más cercano a un foco está a $a(1-e)$ y el más lejano, a $a(1+e)$.`]},
{nivel:'carrera',t:'La elipse en polares desde un foco',p:[
r`Con origen en un foco, $r=\frac{p}{1+e\cos\theta}$, con $p=a(1-e^2)$. Para $e=0$ es un círculo, para $e<1$ una elipse, para $e=1$ una parábola y para $e>1$ una hipérbola.`]}],
niveles:{
base:[
{t:'Las tres leyes',p:[
'Johannes Kepler dedicó años a las observaciones de Marte que había hecho Tycho Brahe, las más precisas de la época. Un círculo no encajaba por muy poco, y se tomó en serio ese poco.',
{lista:['**Primera (1609).** Cada planeta describe una elipse con el Sol en uno de los focos.','**Segunda (1609).** La línea que une el planeta con el Sol barre áreas iguales en tiempos iguales. Cerca del Sol va más deprisa.','**Tercera (1619).** El cuadrado del periodo es proporcional al cubo del semieje mayor.']},
{figura:figuraKepler(),pie:'Los dos sectores se recorren en el mismo tiempo y tienen la misma área. Las órbitas de los planetas son mucho más redondas que esta.'}]},
{t:'La tercera ley con números',p:[
r`Si se mide el periodo $T$ en años y el semieje $a$ en unidades astronómicas (1 ua es la distancia media de la Tierra al Sol), la constante vale 1:`,
{f:r`T^2=a^3`},
{tabla:{cab:['Planeta',r`$a$ (ua)`,r`$T$ (años)`,r`$T^2/a^3$`],filas:[['Mercurio','0,387','0,241','1,00'],['Tierra','1','1','1'],['Marte','1,524','1,881','1,00'],['Júpiter','5,20','11,86','1,00'],['Saturno','9,58','29,46','0,99']]}},
'Los planetas lejanos tardan más por dos motivos: su camino es más largo y además van más despacio.']}],
intermedio:[
{t:'Pesar con órbitas',p:[
r`Para una órbita circular, $v=\frac{2\pi r}{T}$ y $v^2=\frac{GM}{r}$. Al combinarlas:`,
{f:r`T^2=\frac{4\pi^2}{GM}\,a^3`},
r`También vale para las elípticas, con $a$ el semieje mayor. $M$ es la masa del cuerpo central. Con un satélite y un cronómetro se conoce la masa de un planeta. Así se han pesado el Sol, Júpiter, estrellas dobles y el agujero negro del centro de la Vía Láctea, de unos cuatro millones de soles.`,
r`Los planetas se estorban un poco unos a otros. Las irregularidades de Urano llevaron a calcular dónde debía estar un planeta desconocido, y en 1846 se encontró Neptuno a menos de un grado de la posición prevista por Le Verrier.`]},
{t:'La velocidad en cada punto',p:[
r`Combinando la conservación de la energía y del momento angular se llega a la **ecuación vis viva**:`,
{f:r`v^2=GM\left(\frac2r-\frac1a\right)`},
r`En el perihelio y en el afelio la velocidad es perpendicular al radio y $r_pv_p=r_av_a$. La Tierra pasa de $30,3$ a $29,3\ud{km/s}$ a lo largo del año. Está más cerca del Sol a primeros de enero, lo que demuestra que las estaciones no se deben a la distancia.`,
r`Si $a\to\infty$, queda $v=\sqrt{2GM/r}$, la **velocidad de escape**: es $\sqrt2$ veces la de la órbita circular en ese punto.`]}],
carrera:[
{t:'De la fuerza a la elipse',p:[
r`Se conserva $L=mr^2\dot\theta$. Se cambia de variable a $u=\frac1r$ y se usa $\theta$ en vez del tiempo. La ecuación radial $m\ddot r-mr\dot\theta^2=-\frac{GMm}{r^2}$ se convierte en`,
{f:r`\frac{\dd^2u}{\dd\theta^2}+u=\frac{GMm^2}{L^2}`},
r`Es un oscilador con un término constante. Su solución, $u=\frac{GMm^2}{L^2}(1+e\cos\theta)$, es una cónica con el foco en el centro de fuerzas. La energía decide el tipo:`,
{f:r`e=\sqrt{1+\frac{2EL^2}{G^2M^2m^3}}\qquad\qquad E=-\frac{GMm}{2a}`},
r`Con $E<0$ sale una elipse, con $E=0$ una parábola y con $E>0$ una hipérbola. Que la elipse se cierre es una rareza. Según el teorema de Bertrand, solo ocurre siempre con la fuerza en $1/r^2$ y con la del muelle. Cualquier añadido hace girar el eje poco a poco.`]},
{t:'Dos cuerpos que se mueven',p:[
r`El Sol tampoco está quieto. Con dos masas aisladas, el centro de masas se mueve a velocidad constante y la posición relativa $\vec r=\vec r_1-\vec r_2$ cumple`,
{f:r`\mu\,\ddot{\vec r}=-\frac{Gm_1m_2}{r^2}\,\ur\qquad\qquad\mu=\frac{m_1m_2}{m_1+m_2}`},
r`Es el problema de un solo cuerpo de masa reducida $\mu$. La tercera ley exacta es $T^2=\frac{4\pi^2a^3}{G(m_1+m_2)}$, con $a$ el semieje de la órbita relativa. Cada cuerpo describe su propia elipse alrededor del centro de masas. El bamboleo del Sol por Júpiter es de unos $12,5\ud{m/s}$, y así se han descubierto muchos planetas en otras estrellas. Con tres cuerpos ya no hay solución general con fórmulas sencillas.`]},
{t:'Cambiar de órbita',p:[
r`La **transferencia de Hohmann** une dos órbitas circulares con media elipse tangente a las dos. Se dan dos empujones, uno para entrar y otro para quedarse. El semieje de la elipse es la media de los dos radios y el viaje dura medio periodo.`,
r`Para saber dónde está el cuerpo en cada instante se usa la ecuación de Kepler, $M=E-e\sen E$, con $M=\frac{2\pi t}{T}$. No se puede despejar $E$ y se resuelve de forma numérica. Así está calculada la figura de esta ficha.`]}]},
formulas:[
{n:'Tercera ley de Kepler',f:r`T^2=\frac{4\pi^2}{GM}a^3`,d:r`$a$ es el semieje mayor. Si la masa del satélite no es despreciable, $M$ es la suma de las dos.`},
{n:'Órbita en polares',f:r`r=\frac{a(1-e^2)}{1+e\cos\theta}`,d:r`$\theta$ se mide desde el punto más cercano al foco.`},
{n:'Ecuación vis viva',f:r`v^2=GM\left(\frac2r-\frac1a\right)`,d:r`Rapidez a distancia $r$. Con $r=a$ da la órbita circular.`},
{n:'Energía de la órbita',f:r`E=-\frac{GMm}{2a}`,d:'Solo depende del semieje mayor, no de la excentricidad.'}],
ejemplo:{t:'Un satélite que parece quieto',p:[
r`Las antenas parabólicas apuntan siempre al mismo sitio porque el satélite da una vuelta en el mismo tiempo que la Tierra: un día sidéreo, $86\,164\ud{s}$. ¿A qué altura está?`,
{pasos:[
['Tercera ley',r`$a^3=\frac{GM\,T^2}{4\pi^2}=\frac{3,986\cdot10^{14}\cdot86\,164^2}{39,48}=7,496\cdot10^{22}\ud{m^3}$.`],
['Radio',r`$a=4,216\cdot10^7\ud{m}=42\,164\ud{km}$.`],
['Altura',r`Menos los $6378\ud{km}$ del radio ecuatorial, $35\,786\ud{km}$.`],
['Velocidad',r`$v=\frac{2\pi a}{T}=3,07\ud{km/s}$.`]]}],
fin:['Tiene que estar sobre el ecuador. En otro plano iría y vendría de norte a sur cada día. La señal tarda un cuarto de segundo en subir y bajar, y se nota en las conversaciones por satélite.'],
comprueba:[['3.986e14[m^3/s^2]*(86164[s])^2/(4*pi^2)/(1e22[m^3])',7.496,''],['2*pi*sqrt((42164[km])^3/(3.986e14[m^3/s^2]))',86164,'s'],['42164[km]-6378[km]',35786,'km'],['2*pi*42164[km]/(86164[s])',3.075,'km/s'],['2*35786[km]/(299792[km/s])',0.2387,'s']]},
ejercicios:[
{nivel:'base',p:'Un asteroide tiene un semieje mayor de 4 ua. ¿Cuántos años tarda en dar una vuelta al Sol?',calc:'sqrt(4^3)',r:8,u:'',pista:r`$T^2=a^3$, en años y unidades astronómicas.`,sol:r`$T=\sqrt{64}=8$ años.`},
{nivel:'base',p:'En su perihelio un cometa está a 0,586 ua del Sol y en su afelio, a 35,1 ua. ¿Cuántas unidades astronómicas mide su semieje mayor?',calc:'(0.586+35.1)/2',r:17.84,u:'',pista:'Las dos distancias juntas son el eje mayor completo.',sol:r`$a=\frac{0,586+35,1}{2}=17,84$ ua. Es el cometa Halley, con un periodo de unos 75 años.`},
{nivel:'intermedio',p:r`La Tierra gira a $1,496\cdot10^{11}\ud{m}$ del Sol en 365,25 días. ¿Cuál es la masa del Sol, en unidades de $10^{30}\ud{kg}$?`,calc:'4*pi^2*(1.496e11[m])^3/(6.674e-11[N*m^2/kg^2]*(365.25*86400[s])^2)/(1e30[kg])',r:1.99,u:'',pista:r`$M=\frac{4\pi^2a^3}{GT^2}$.`,sol:r`$M=\frac{39,48\cdot3,348\cdot10^{33}}{6,674\cdot10^{-11}\cdot(3,156\cdot10^7)^2}=1,99\cdot10^{30}\ud{kg}$.`},
{nivel:'intermedio',p:'¿Cuál es la excentricidad de una órbita con perihelio a 0,586 ua y afelio a 35,1 ua?',calc:'(35.1-0.586)/(35.1+0.586)',r:0.967,u:'',pista:r`$e=\frac{r_a-r_p}{r_a+r_p}$.`,sol:r`$e=\frac{34,514}{35,686}=0,967$. Muy alargada: la de la Tierra es $0,017$.`},
{nivel:'carrera',p:r`¿A qué velocidad pasa el cometa Halley por su perihelio? Usa $GM=1,327\cdot10^{20}\ud{m^3/s^2}$, $r=0,586$ ua, $a=17,84$ ua y $1\text{ ua}=1,496\cdot10^{11}\ud{m}$. Da el resultado en km/s.`,calc:'sqrt(1.327e20[m^3/s^2]*(2/(0.586*1.496e11[m])-1/(17.84*1.496e11[m])))',r:54.6,u:'km/s',pista:'Ecuación vis viva.',sol:r`$\frac2r-\frac1a=2,281\cdot10^{-11}-0,037\cdot10^{-11}=2,244\cdot10^{-11}\ud{m^{-1}}$. $v=\sqrt{1,327\cdot10^{20}\cdot2,244\cdot10^{-11}}=54\,600\ud{m/s}=54,6\ud{km/s}$.`},
{nivel:'carrera',p:'¿Cuántas horas dura una transferencia de Hohmann desde una órbita de 6671 km de radio hasta la geoestacionaria, de 42 164 km?',calc:'pi*sqrt((24417.5[km])^3/(3.986e14[m^3/s^2]))',r:5.27,u:'h',pista:'Medio periodo de una elipse con la media de los radios como semieje.',sol:r`$a=\frac{6671+42\,164}{2}=24\,418\ud{km}$. $\frac T2=\pi\sqrt{\frac{a^3}{GM}}=18\,990\ud{s}=5,27\ud{h}$.`}],
errores:[
['Poner el Sol en el centro de la elipse','Está en un foco. En la órbita de la Tierra los dos puntos casi coinciden, y por eso se confunden.'],
['Atribuir las estaciones a la distancia al Sol','Se deben a la inclinación del eje. En enero, con la Tierra en su punto más cercano, es invierno en el hemisferio norte.'],
['Comparar con la tercera ley satélites de astros distintos',r`$T^2/a^3$ es igual solo para los que giran alrededor del mismo cuerpo.`]],
test:[
['base','¿Dónde va más deprisa un planeta?',['Cerca del Sol','Lejos del Sol','Siempre igual'],0,'Lo dice la ley de las áreas.'],
['base','¿Dónde está el Sol en la órbita de un planeta?',['En el centro','En un foco','Fuera de la elipse'],1,'Es la primera ley.'],
['base','Un planeta tarda 27 años en dar una vuelta. ¿Cuál es su semieje mayor?',['27 ua','3 ua','9 ua'],2,r`$27^2=729=9^3$.`],
['intermedio','¿Qué se necesita para hallar la masa de un planeta?',['La masa de su satélite','La órbita de un satélite suyo','Su temperatura'],1,r`Basta con $a$ y $T$ del satélite.`],
['intermedio','¿Cuál es la relación entre la velocidad de escape y la de la órbita circular en el mismo punto?',['El doble','Son iguales',r`$\sqrt2$`],2,r`$\sqrt{2GM/r}$ frente a $\sqrt{GM/r}$.`],
['intermedio','Dos satélites de la Tierra tienen el mismo semieje mayor y distinta excentricidad. ¿Qué comparten?',['El periodo','La velocidad en el perigeo','La altura mínima'],0,r`$T$ solo depende de $a$.`],
['carrera','Un objeto pasa junto al Sol con energía total positiva. ¿Qué trayectoria sigue?',['Una elipse','Una parábola','Una hipérbola'],2,'No está ligado y no volverá.'],
['carrera','Se añade a la gravedad una pequeña fuerza en $1/r^3$. ¿Qué le ocurre a la elipse?',['Gira poco a poco','Se vuelve circular','No cambia'],0,'Las órbitas cerradas son propias de $1/r^2$ y del muelle.'],
['carrera','¿Qué masa aparece en la tercera ley exacta para dos estrellas parecidas?',['La mayor','La suma de las dos','La reducida'],1,r`$T^2=\frac{4\pi^2a^3}{G(m_1+m_2)}$.`]],
resumen:['Las órbitas ligadas son elipses con el astro en un foco.','Se barren áreas iguales en tiempos iguales, porque se conserva el momento angular.',r`$T^2=\frac{4\pi^2}{GM}a^3$ permite pesar los astros.`,'El signo de la energía decide si el cuerpo vuelve o se va para siempre.'],
fuentes:[['OpenStax · Física universitaria, 13.5 Leyes del movimiento planetario de Kepler',OS+'13-5-leyes-del-movimiento-planetario-de-kepler'],['Wikipedia · Leyes de Kepler',wiki('Leyes_de_Kepler')],['Wikipedia · Problema de los dos cuerpos',wiki('Problema_de_los_dos_cuerpos')]]
})

ampliar('F03.12',{
minutos:75,
pregunta:'¿Por qué hay dos mareas al día si la Luna solo está en un lado?',
clave:r`Porque las mareas no las causa la atracción de la Luna, sino su **diferencia** de un lado a otro de la Tierra. El agua del lado cercano cae hacia ella más que la Tierra y la del lado lejano, menos. Salen dos abultamientos. En esta ficha también se estudia por qué un trompo no se cae y por qué un sólido puede girar de forma tan rara.`,
objetivos:['Explicar las dos mareas diarias y las mareas vivas y muertas.','Calcular la aceleración de marea.','Calcular la precesión de un giroscopio.','Usar el tensor de inercia, los ejes principales y las ecuaciones de Euler.'],
requiere:['F03.05','F03.08','F03.10'],
abre:['F16.06'],
matematicas:[
{t:'Restar dos cosas casi iguales',p:[
r`La atracción de la Luna a distancia $r$ va con $\frac{1}{r^2}$. Un poco más cerca, a $r-d$, es algo mayor. Si $d$ es pequeño, la diferencia es casi $\frac{2d}{r^3}$. Por eso las mareas dependen del **cubo** de la distancia, y no del cuadrado.`]},
{nivel:'carrera',t:'Matriz por vector',p:[
r`El tensor de inercia es una tabla de $3\times3$. Cada componente de $\vec L$ se obtiene con una fila: $L_x=I_{xx}\omega_x+I_{xy}\omega_y+I_{xz}\omega_z$. Es simétrica, $I_{xy}=I_{yx}$, y una matriz simétrica siempre tiene tres direcciones perpendiculares en las que solo quedan los números de la diagonal. Son los **ejes principales**.`]}],
niveles:{
base:[
{t:'Las mareas',p:[
'La Luna tira más del agua que tiene cerca que del centro de la Tierra, y más del centro que del agua del lado opuesto. El resultado es que el océano se estira en las dos direcciones, hacia la Luna y en contra.',
'La Tierra gira bajo esos dos abultamientos, así que cada costa pasa por dos mareas altas al día. Como la Luna avanza en su órbita, no son 24 horas justas, sino 24 horas y 50 minutos.',
{lista:['**Mareas vivas.** Con luna llena y luna nueva, el Sol y la Luna están en línea y sus efectos se suman.','**Mareas muertas.** En los cuartos, forman un ángulo recto y se compensan en parte.']},
'En mar abierto el efecto es de medio metro. En la costa, la forma del fondo puede ampliarlo mucho. En la bahía de Fundy, en Canadá, se superan los 15 metros. El Mediterráneo, casi cerrado, apenas tiene mareas.']},
{t:'El trompo',p:[
'Un trompo parado se cae. Si gira, no: su eje se inclina y da vueltas despacio. Ese movimiento del eje se llama **precesión**.',
r`La clave es que tiene momento angular, una flecha a lo largo del eje. El peso intenta volcarlo, pero lo que hace es cambiar la dirección de esa flecha **de lado**, no hacia abajo. Cuanto más deprisa gira, más despacio es la precesión. Al frenarse, el eje da vueltas más rápidas y al final cae.`,
'La Tierra también es un trompo. Su eje da una vuelta cada 26 000 años, más o menos, y por eso la estrella Polar no lo será siempre.']}],
intermedio:[
{t:'Cuánto vale la marea',p:[
r`En el punto más cercano a la Luna, la diferencia con el centro de la Tierra es`,
{f:r`a_m=\frac{GM}{(r-R)^2}-\frac{GM}{r^2}\approx\frac{2GM\,R}{r^3}`},
r`En los puntos a $90^\circ$ apunta hacia dentro y vale la mitad. Para la Luna, $a_m=1,1\cdot10^{-6}\ud{m/s^2}$, una diezmillonésima de $g$. Basta para mover los océanos porque actúa en todo un hemisferio a la vez y empuja el agua hacia los lados.`,
r`El Sol tira de la Tierra unas 180 veces más que la Luna. Pero está casi 400 veces más lejos y su marea es solo un $46\ud{\%}$ de la lunar. Manda el cubo.`]},
{t:'La precesión de un giroscopio',p:[
r`Una rueda gira a $\omega$ y se sujeta por un extremo del eje, a distancia $d$ del centro de masas. El peso hace un momento horizontal $\tau=mgd$, perpendicular a $\vec L$. En un tiempo $\dd t$, $\vec L$ gira un ángulo $\dd\varphi=\frac{\tau\,\dd t}{L}$. La velocidad de precesión es`,
{f:r`\Omega=\frac{\tau}{L}=\frac{mgd}{I\omega}`},
r`Si el eje está inclinado un ángulo $\alpha$, la componente horizontal de $\vec L$ y el momento del peso llevan los dos el factor $\sen\alpha$, y el resultado es el mismo. La fórmula vale si $\Omega\ll\omega$. Si se suelta de golpe aparece además un cabeceo, la **nutación**.`,
r`Los giroscopios mantienen la orientación de satélites y aviones. El mismo efecto actúa en las ruedas de una moto.`]}],
carrera:[
{t:'El tensor de inercia',p:[
r`En un giro cualquiera, $\vec L$ y $\vec\omega$ no son paralelos. Los une una matriz:`,
{f:r`\vec L=\mathbf I\,\vec\omega\qquad\qquad I_{ij}=\int\left(\varrho^2\delta_{ij}-x_ix_j\right)\dd m\qquad E_c=\tfrac12\,\vec\omega\cdot\mathbf I\,\vec\omega`},
r`Aquí $\varrho$ es la distancia al origen. Los términos de la diagonal son los momentos de inercia de los tres ejes. Los de fuera, los **productos de inercia**, aparecen si la masa no es simétrica respecto a los ejes elegidos.`,
r`En los ejes principales la matriz es diagonal, $\vec L=(I_1\omega_1,I_2\omega_2,I_3\omega_3)$. Solo al girar alrededor de uno de ellos $\vec L$ va con $\vec\omega$. Si no, $\vec L$ da vueltas y los cojinetes tienen que aportar un momento continuo. Equilibrar las ruedas de un coche consiste en poner plomos hasta que el eje de giro sea principal y pase por el centro de masas.`]},
{t:'Las ecuaciones de Euler',p:[
r`En un sistema unido al cuerpo, los momentos de inercia son constantes, pero hay que añadir el término de los ejes que giran:`,
{f:r`I_1\dot\omega_1=(I_2-I_3)\,\omega_2\omega_3+\tau_1`},
r`y las otras dos, rotando los índices. Sin momentos externos se conservan $L^2$ y la energía. Si el cuerpo tiene un eje de simetría, $\omega_3$ es constante y $\vec\omega$ da vueltas alrededor de él con velocidad $\frac{I_3-I_1}{I_1}\omega_3$. La Tierra lo hace: es el bamboleo de Chandler. Su periodo es de unos 430 días, y no los 305 de un cuerpo rígido, porque la Tierra es elástica.`]},
{t:'El eje intermedio es inestable',p:[
r`Supón un giro casi puro alrededor del eje 2, con $\omega_1$ y $\omega_3$ muy pequeños. Al derivar la primera ecuación y sustituir la tercera,`,
{f:r`\ddot\omega_1=\frac{(I_2-I_3)(I_1-I_2)}{I_1I_3}\,\omega_2^2\,\omega_1`},
r`Si $I_2$ es el mayor o el menor, el coeficiente es negativo y la perturbación oscila sin crecer. Si es el **intermedio**, es positivo y crece de forma exponencial. Lanza al aire un móvil o una raqueta girando sobre su eje intermedio: da media vuelta de más sin que nadie se la pida.`,
r`Un cuerpo que pierde energía sin perder momento angular acaba girando alrededor del eje de **mayor** momento de inercia, porque a igual $L$ es el de menor energía, $\frac{L^2}{2I}$. El primer satélite estadounidense, el Explorer 1, se puso a dar volteretas por ese motivo.`]},
{t:'Lo que hacen las mareas a largo plazo',p:[
r`La Tierra gira más deprisa que la Luna y arrastra los abultamientos un poco por delante. La atracción sobre ellos frena la Tierra y empuja a la Luna. El día se alarga del orden de dos milésimas de segundo por siglo y la Luna se aleja $3,8\ud{cm}$ al año. La Luna ya terminó ese proceso y por eso enseña siempre la misma cara.`,
r`Si un satélite se acerca demasiado, la marea supera a su propia gravedad y lo deshace. Para un cuerpo fluido, el **límite de Roche** es $d\approx2,44\,R\sqrt[3]{\varrho_M/\varrho_m}$. La mayor parte de los anillos de Saturno está dentro del suyo.`]}]},
formulas:[
{n:'Aceleración de marea',f:r`a_m\approx\frac{2GMd}{r^3}`,d:r`En la línea que une los astros, a distancia $d$ del centro. A $90^\circ$ vale la mitad, hacia dentro.`},
{n:'Precesión de un giroscopio',f:r`\Omega=\frac{mgd}{I\omega}`,d:r`Trompo rápido, con $\Omega\ll\omega$. $d$ es la distancia del apoyo al centro de masas.`},
{n:'Tensor de inercia',f:r`\vec L=\mathbf I\,\vec\omega,\quad E_c=\tfrac12\,\vec\omega\cdot\mathbf I\,\vec\omega`,d:'Diagonal en los ejes principales.'},
{n:'Ecuaciones de Euler',f:r`I_1\dot\omega_1-(I_2-I_3)\omega_2\omega_3=\tau_1`,d:'Y sus dos permutaciones cíclicas. Componentes en los ejes principales del cuerpo.'}],
ejemplo:{t:'La rueda de bicicleta que flota',p:[
r`Una rueda de $3,0\ud{kg}$ tiene casi toda la masa en la llanta, a $30\ud{cm}$ del eje. Se cuelga de una cuerda por un extremo del eje, a $15\ud{cm}$ del centro, y se hace girar a 5 vueltas por segundo. ¿Cuánto tarda en dar una vuelta alrededor de la cuerda?`,
{pasos:[
['Momento de inercia',r`Como un aro: $I=mR^2=3,0\cdot0,30^2=0,27\ud{kg\,m^2}$.`],
['Momento angular',r`$\omega=2\pi\cdot5=31,4\ud{rad/s}$. $L=0,27\cdot31,4=8,48\ud{kg\,m^2/s}$.`],
['Momento del peso',r`$\tau=3,0\cdot9,81\cdot0,15=4,41\ud{N\,m}$.`],
['Precesión',r`$\Omega=\frac{4,41}{8,48}=0,520\ud{rad/s}$.`],
['Periodo',r`$\frac{2\pi}{\Omega}=12,1\ud{s}$.`]]}],
fin:[r`$\Omega$ es 60 veces menor que $\omega$, así que la aproximación es buena. La masa se cancela: solo importan el giro y las medidas de la rueda. La cuerda sigue sosteniendo todo el peso. Lo que evita el giroscopio es que el eje se descuelgue, no que pese.`],
comprueba:[['3[kg]*(0.3[m])^2*5*2*pi/(1[s])',8.48,'kg*m^2/s'],['3[kg]*g*15[cm]',4.41,'N*m'],['g*0.15[m]/((0.3[m])^2*10*pi/(1[s]))',0.52,'rad/s'],['2*pi*(0.3[m])^2*10*pi/(1[s])/(g*0.15[m])',12.07,'s']]},
ejercicios:[
{nivel:'base',p:'La Luna vuelve a pasar por el mismo sitio del cielo cada 24 h 50 min. ¿Cuántas horas hay entre dos mareas altas seguidas?',calc:'(24[h]+50[min])/2',r:12.42,u:'h',pista:'Hay dos abultamientos.',sol:r`$\frac{24\ud{h}+50\ud{min}}{2}=12\ud{h}\ 25\ud{min}=12,42\ud{h}$.`},
{nivel:'base',p:'Si la Luna estuviera a la mitad de distancia, ¿cuántas veces mayores serían las mareas que causa?',calc:'2^3',r:8,u:'',pista:'Van con el cubo de la distancia.',sol:r`$2^3=8$ veces.`},
{nivel:'intermedio',p:r`Calcula la aceleración de marea de la Luna en la superficie terrestre, en $\mathrm{\mu m/s^2}$. $GM_L=4,90\cdot10^{12}\ud{m^3/s^2}$, $R=6371\ud{km}$ y $r=384\,400\ud{km}$.`,calc:'2*4.90e12[m^3/s^2]*6371[km]/(384400[km])^3',r:1.1,u:'μm/s^2',pista:r`$2GMR/r^3$, todo en metros.`,sol:r`$\frac{2\cdot4,90\cdot10^{12}\cdot6,371\cdot10^6}{(3,844\cdot10^8)^3}=1,10\cdot10^{-6}\ud{m/s^2}=1,10\ud{\mu m/s^2}$.`},
{nivel:'intermedio',p:r`El Sol tiene $2,71\cdot10^7$ veces la masa de la Luna y está 389 veces más lejos. ¿Qué porcentaje de la marea lunar es la solar?`,calc:'2.71e7/389^3',r:46,u:'%',pista:'Masa entre distancia al cubo.',sol:r`$\frac{2,71\cdot10^7}{389^3}=\frac{2,71\cdot10^7}{5,89\cdot10^7}=0,460$, el $46,0\ud{\%}$.`},
{nivel:'carrera',p:r`Un trompo de 0,5 kg tiene $I=4\cdot10^{-4}\ud{kg\,m^2}$, gira a 3000 rpm y su centro de masas está a 4 cm de la punta. ¿A cuántas rpm gira su eje?`,calc:'0.5[kg]*g*4[cm]/(4e-4[kg*m^2]*3000[rpm])',r:14.9,u:'rpm',pista:r`$\Omega=\frac{mgd}{I\omega}$, con $\omega$ en rad/s.`,sol:r`$L=4\cdot10^{-4}\cdot314=0,126$. $\tau=0,196\ud{N\,m}$. $\Omega=1,56\ud{rad/s}=14,9\ud{rpm}$.`},
{nivel:'carrera',p:r`En sus ejes principales, un cuerpo tiene $I_1=2$ e $I_2=5$, y gira con $\omega_1=3$ y $\omega_2=1$, en unidades del SI. ¿Qué ángulo forman $\vec L$ y $\vec\omega$?`,calc:'atan(5/6)-atan(1/3)',r:21.4,u:'°',pista:r`$\vec L=(I_1\omega_1,I_2\omega_2)$.`,sol:r`$\vec L=(6,5)$ forma $39,8^\circ$ con el eje 1 y $\vec\omega=(3,1)$, $18,4^\circ$. La diferencia es $21,4^\circ$.`}],
errores:[
['Explicar la segunda marea con la fuerza centrífuga del giro de la Tierra','El giro diario abulta el ecuador igual en todas direcciones y no produce subidas y bajadas. La segunda marea sale de la diferencia de atracción.'],
['Creer que el giroscopio anula la gravedad','El soporte sigue aguantando el peso entero. El momento del peso cambia la dirección de $\\vec L$.'],
[r`Suponer siempre que $\vec L$ es paralelo a $\vec\omega$`,'Solo ocurre si el eje de giro es principal.']],
test:[
['base','¿Cuándo hay mareas vivas?',['En los cuartos de la Luna','Con luna llena y luna nueva','Solo en verano'],1,'El Sol y la Luna están en línea.'],
['base','¿Qué causa las mareas?',['La diferencia de atracción de un lado a otro','La atracción total de la Luna','El viento de la Luna'],0,'Si toda la Tierra sintiera la misma atracción, no habría mareas.'],
['base','Un trompo va perdiendo velocidad. ¿Qué hace su precesión?',['Se frena','Desaparece','Se acelera'],2,r`$\Omega=\frac{mgd}{I\omega}$ crece al bajar $\omega$.`],
['intermedio','El Sol atrae a la Tierra más que la Luna. ¿Por qué causa menos marea?',['Porque es de gas','Porque está mucho más lejos','Porque no gira alrededor'],1,'La marea va con el cubo de la distancia.'],
['intermedio','¿Qué dirección tiene el momento del peso en un giroscopio de eje horizontal?',['Horizontal, perpendicular al eje','Vertical','A lo largo del eje'],0,'Por eso desvía el eje de lado.'],
['intermedio','¿Qué le pasa a la precesión si se duplica la masa de la rueda, sin cambiar su forma ni su giro?',['Se duplica','Se reduce a la mitad','No cambia'],2,r`$I$ también se duplica.`],
['carrera','¿Alrededor de qué eje principal es inestable el giro libre?',['El de menor momento de inercia','El de mayor momento de inercia','El intermedio'],2,'Allí las pequeñas desviaciones crecen de forma exponencial.'],
['carrera','Un satélite pierde energía por vibraciones internas. ¿Cómo acaba girando?',['Alrededor del eje de mayor momento de inercia','Alrededor del eje de menor momento de inercia','Deja de girar'],0,r`Con $L$ fijo, la energía $L^2/(2I)$ es mínima ahí.`],
['carrera','¿Qué efecto tienen las mareas sobre la Luna?',['La acercan','La alejan','No la afectan'],1,'La Tierra le cede momento angular y pierde giro.']],
resumen:['La marea es una diferencia de gravedad y va con $1/r^3$.',r`Un giroscopio precesa con $\Omega=\frac{mgd}{I\omega}$.`,r`En general $\vec L=\mathbf I\vec\omega$, y solo es paralelo a $\vec\omega$ en los ejes principales.`,'El giro alrededor del eje intermedio es inestable.'],
fuentes:[['OpenStax · Física universitaria, 13.6 Fuerzas de marea',OS+'13-6-fuerzas-de-marea'],['OpenStax · Física universitaria, 11.4 Precesión de un giroscopio',OS+'11-4-precesion-de-un-giroscopio'],['Wikipedia · Tensor de inercia',wiki('Tensor_de_inercia')],['MIT OpenCourseWare · Dynamics 16.07, apuntes','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/pages/lecture-notes/']]
})
