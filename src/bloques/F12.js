// F12 · Relatividad. Diez fichas: las siete primeras, de relatividad especial; las tres últimas, de general.
// Cada ficha trae lo que pide check.mjs; los enlaces entre fichas se escriben [[F12.03]].
const r=String.raw
const wiki=t=>'https://es.wikipedia.org/wiki/'+t
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-3/pages/'
const TONG=['David Tong, Universidad de Cambridge · Dynamics and Relativity (en inglés)','https://www.damtp.cam.ac.uk/user/tong/relativity.html']
const TONGG=['David Tong, Universidad de Cambridge · General Relativity (en inglés)','https://www.damtp.cam.ac.uk/user/tong/gr.html']

ampliar('F12.01',{
minutos:45,
pregunta:'Si corres detrás de un rayo de luz, ¿lo ves ir más despacio?',
clave:r`No. Por deprisa que vayas, la luz siempre se aleja de ti a $299\,792\,458$ metros por segundo. Parece imposible, pero se ha medido de muchas maneras. Einstein lo tomó como punto de partida en $1905$, junto con otra idea: las leyes de la física son iguales para todos los que se mueven sin acelerar. Lo que tiene que ceder es nuestra idea del **tiempo** y del **espacio**.`,
objetivos:['Enunciar los dos postulados.','Explicar qué buscaba el experimento de Michelson y Morley.','Calcular el resultado que esperaban.','Entender por qué la velocidad de la luz no se suma.'],
requiere:['F02.09','F11.12'],
abre:['F12.02','F12.08'],
matematicas:[
{t:'Comparar con la velocidad de la luz',p:[
r`Se usa $\beta=\frac vc$, la velocidad como parte de la de la luz. Un avión a $300\ud{m/s}$ tiene $\beta=10^{-6}$, una millonésima. La Tierra alrededor del Sol, a $30\ud{km/s}$, $10^{-4}$.`]},
{nivel:'carrera',t:'Aproximar cuando β es pequeño',p:[
r`Si $x$ es muy pequeño, $\frac{1}{1-x}\approx1+x$ y $\frac{1}{\sqrt{1-x}}\approx1+\frac x2$. Con $x=0,01$: $1,0101$ frente a $1,01$, y $1,00504$ frente a $1,005$.`]}],
niveles:{
base:[
{t:'Las velocidades se suman, ¿no?',p:[
'Vas en un tren a 100 km/h y lanzas una pelota hacia delante a 20. Alguien en el andén la ve ir a 120. Las velocidades se suman. Es lo que hemos visto en cinemática.',
'Ahora enciendes una linterna. ¿Ve el del andén la luz ir a su velocidad **más** la del tren? No. Los dos medís exactamente lo mismo. Ni un metro por segundo de diferencia.',
{tabla:{cab:['Lo que lanzas desde el tren','Lo que ves tú','Lo que ve el del andén'],filas:[['Una pelota','20 km/h','120 km/h'],['Un sonido, con el aire quieto fuera','Depende de cómo vas','1235 km/h'],['Luz','299 792 458 m/s','299 792 458 m/s']]}},
'Con la pelota también falla la suma, pero en una cantidad tan ridícula que nadie la nota.']},
{t:'El viento que nadie encontró',p:[
'En el siglo XIX se pensaba que la luz era una onda de algo, como el sonido lo es del aire. A ese algo invisible lo llamaron **éter**. Si llenaba el espacio, la Tierra lo atravesaría a 30 kilómetros por segundo, y notaríamos un viento de éter.',
'En 1887, Albert Michelson y Edward Morley montaron un aparato finísimo sobre una losa de piedra que flotaba en mercurio. Comparaba dos rayos de luz, uno a favor del viento y otro de través. Giraron la losa. Nada. Lo repitieron a distintas horas y en distintas épocas del año. Nada. Es el experimento «fallido» más famoso de la historia.',
'Einstein sacó la conclusión más simple: **no hay éter**, y la luz va igual para todos.']}],
intermedio:[
{t:'Los dos postulados',p:[
{lista:['**Principio de relatividad.** Las leyes de la física son las mismas en todos los sistemas inerciales.','**Constancia de la velocidad de la luz.** En el vacío vale $c$ en todos los sistemas inerciales, sea cual sea el movimiento de la fuente o del observador.']},
'El primero ya lo dijo Galileo para la mecánica: encerrado en la bodega de un barco que avanza suave, no puedes saber si se mueve. Einstein lo amplió a **toda** la física, incluida la luz.',
r`El segundo sale del primero si se aceptan las ecuaciones de Maxwell. Predicen ondas de velocidad $c=\frac{1}{\sqrt{\varepsilon_0\mu_0}}$ ([[F11.12]]), sin decir respecto a qué. Si las ecuaciones valen para todos, $c$ también. Pero entonces la regla de Galileo para sumar velocidades no puede ser exacta.`,
'Desde 1983, $c$ no se mide: se **define**, y de ella sale el metro.']},
{t:'El interferómetro',p:[
r`Un espejo semitransparente parte la luz en dos, que recorren brazos perpendiculares de longitud $L$, vuelven y se superponen. Si tardan distinto, las franjas de interferencia se desplazan.`,
{figura:esquema({alto:250,titulo:'Interferómetro de Michelson',piezas:[['linea',60,150,250,150,{color:'var(--c1)'}],['flecha',60,150,150,150,'',{color:'var(--c1)'}],['linea',250,150,460,150,{color:'var(--c2)'}],['linea',250,150,250,35,{color:'var(--c3)'}],['linea',250,150,250,215,{color:'var(--c1)'}],['linea',228,172,272,128,{color:'var(--tinta)'}],['linea',460,125,460,175,{color:'var(--tinta)',grosor:5}],['linea',225,35,275,35,{color:'var(--tinta)',grosor:5}],['circulo',60,150,7,{color:'var(--c1)',relleno:'var(--c1)'}],['texto',60,180,'lámpara'],['texto',470,112,'espejo'],['texto',320,40,'espejo'],['texto',355,140,'brazo 1'],['texto',285,90,'brazo 2'],['texto',250,238,'pantalla con franjas'],['flecha',340,210,480,210,'',{color:'var(--gris)'}],['texto',410,232,'¿viento de éter?']]}),pie:'Al girar el aparato, los brazos cambian sus papeles y las franjas deberían moverse.'},
r`Si hubiera un viento de éter de velocidad $v$, la diferencia entre los brazos movería las franjas, al girar $90$ grados, en`,
{f:r`\Delta N=\frac{2L}{\lambda}\,\frac{v^2}{c^2}`},
r`Con $L=11\ud{m}$, gracias a muchas reflexiones, esperaban $0,4$ franjas. Vieron menos de $0,02$.`]}],
carrera:[
{t:'De dónde sale la fórmula',p:[
r`Brazo a lo largo del viento: la luz va a $c-v$ a la ida y a $c+v$ a la vuelta.`,
{f:r`t_\parallel=\frac{L}{c-v}+\frac{L}{c+v}=\frac{2L}{c}\,\frac{1}{1-\beta^2}\approx\frac{2L}{c}(1+\beta^2)`},
r`Brazo de través: la luz tiene que apuntar un poco contra el viento, y su velocidad útil es $\sqrt{c^2-v^2}$.`,
{f:r`t_\perp=\frac{2L}{\sqrt{c^2-v^2}}=\frac{2L}{c}\,\frac{1}{\sqrt{1-\beta^2}}\approx\frac{2L}{c}\left(1+\frac{\beta^2}{2}\right)`},
r`La diferencia es $\frac Lc\beta^2$. Al girar cambia de signo, y el cambio total, $\frac{2L}{c}\beta^2$, se divide entre el periodo $\frac\lambda c$. Es un efecto de **segundo orden**, de una parte en cien millones. Medirlo en $1887$ era una proeza.`,
r`FitzGerald y Lorentz propusieron que los cuerpos se **acortan** en la dirección del movimiento en un factor $\sqrt{1-\beta^2}$, justo lo necesario para igualar los tiempos. Era un parche. En la teoría de Einstein, la misma contracción sale sola de los postulados, y sin éter ([[F12.02]]).`]},
{t:'¿Y si la fuente se mueve?',p:[
r`Otra salida era que la luz fuera más rápida si la lanza algo que se mueve, como una pelota. Es la teoría de **emisión** de Ritz. Las **estrellas dobles** la descartan. Si la luz de la estrella que se acerca viajara más deprisa, tras siglos de camino adelantaría a la que salió antes, y veríamos órbitas absurdas y estrellas repetidas.`,
r`En $1964$, en el CERN, se midió la luz emitida por piones neutros que iban a $0,99975\,c$. Según Ritz habría ido a casi $2c$. Iba a $c$, con una precisión de una parte en diez mil.`]},
{t:'Hoy',p:[
r`Las versiones modernas del experimento comparan dos cavidades ópticas enfriadas que giran durante meses. Ponen a la diferencia de velocidad entre direcciones un límite de una parte en $10^{17}$ o $10^{18}$. El mismo interferómetro, con brazos de $4$ kilómetros, sirve para detectar ondas gravitacionales ([[F12.10]]).`,
r`Hay dos postulados, pero la primera parte tiene mucha más fuerza de la que parece. Si se pide solo el principio de relatividad, que el espacio y el tiempo sean homogéneos y que no haya direcciones especiales, se demuestra que existe **una** velocidad invariante. La única duda es si es finita, como en Einstein, o infinita, como en Galileo. Eso lo decide el experimento.`]}]},
formulas:[
{n:'Velocidad de la luz',f:r`c=\frac{1}{\sqrt{\varepsilon_0\mu_0}}=299\,792\,458\ud{m/s}`,d:'En el vacío. Exacta por definición.'},
{n:'Velocidad relativa a la luz',f:r`\beta=\frac vc`,d:'Sin unidades, entre 0 y 1.'},
{n:'Desplazamiento esperado',f:r`\Delta N=\frac{2L}{\lambda}\,\beta^2`,d:'Al girar 90 grados el interferómetro, si hubiera éter.'}],
ejemplo:{t:'Lo que esperaban Michelson y Morley',p:[
r`Brazos de $11\ud{m}$, luz de $500\ud{nm}$ y un viento de éter de $30\ud{km/s}$. ¿Cuánto más tardaría un rayo que el otro? ¿Cuántas franjas se moverían al girar?`,
{pasos:[
['Beta',r`$\frac{3,00\cdot10^4}{2,998\cdot10^8}=1,00\cdot10^{-4}$, y $\beta^2=1,00\cdot10^{-8}$.`],
['Tiempo de ida y vuelta',r`$\frac{2L}{c}=73,4\ud{ns}$.`],
['Diferencia',r`$\frac Lc\beta^2=36,7\cdot10^{-9}\cdot10^{-8}=3,67\cdot10^{-16}\ud{s}$.`],
['Franjas',r`$\frac{2\cdot11}{5,00\cdot10^{-7}}\cdot10^{-8}=0,44$.`]]}],
fin:['Ningún reloj distingue cuatro diezmilésimas de billonésima de segundo. Las franjas de interferencia, sí. Podían ver una centésima de franja, así que 0,44 habría saltado a la vista. El cero que obtuvieron no era un fallo del aparato.'],
comprueba:[['2*11[m]/(2.998e8[m/s])',73.4,'ns'],['11[m]/(2.998e8[m/s])*(3e4/2.998e8)^2*1e9',0.367,'μs'],['2*11[m]/(500[nm])*(3e4/2.998e8)^2',0.4406,''],['1/sqrt(8.8542e-12[F/m]*4e-7[H/m]*pi)/1e8',2.998,'m/s']]},
ejercicios:[
{nivel:'base',p:'Desde un tren a 90 km/h alguien lanza una pelota hacia atrás a 30 km/h. ¿A qué velocidad la ve el del andén, en km/h?',calc:'90-30',r:60,u:'',pista:'Hacia atrás, se resta.',sol:r`$90-30=60\ud{km/h}$, aún hacia delante.`},
{nivel:'base',p:'Una nave va a 100 000 km/s y enciende los faros. ¿A qué velocidad ve salir la luz alguien en un planeta, en miles de km/s? Usa 300 000 km/s para c.',calc:'300',r:300,u:'',pista:'Segundo postulado.',sol:r`A $300$ mil km/s. No se suma nada.`},
{nivel:'intermedio',p:'¿Cuánto vale β para un satélite a 7,5 km/s, en millonésimas?',calc:'7500/2.998e8*1e6',r:25,u:'',pista:r`$\frac vc$.`,sol:r`$\frac{7500}{2,998\cdot10^8}=2,50\cdot10^{-5}$, es decir, $25$ millonésimas.`},
{nivel:'intermedio',p:'El primer aparato de Michelson, de 1881, tenía brazos de 1,2 m. ¿Cuántas franjas esperaba ver con luz de 600 nm y 30 km/s?',calc:'2*1.2[m]/(600[nm])*(3e4/2.998e8)^2',r:0.04,u:'',pista:r`$\frac{2L}{\lambda}\beta^2$.`,sol:r`$4\cdot10^6\cdot10^{-8}=0,04$. Demasiado poco para estar seguro, y por eso lo repitió con Morley.`},
{nivel:'carrera',p:'Un nadador cruza y vuelve un río de 100 m a 2 m/s respecto al agua, con corriente de 1 m/s. ¿Cuánto tarda, llegando justo enfrente?',calc:'200[m]/sqrt((2[m/s])^2-(1[m/s])^2)',r:115.5,u:'s',pista:r`Velocidad útil, $\sqrt{c^2-v^2}$.`,sol:r`$\frac{200}{\sqrt3}=115,5\ud{s}$.`},
{nivel:'carrera',p:'¿Y si nada 100 m a favor de la corriente y vuelve?',calc:'100[m]/(3[m/s])+100[m]/(1[m/s])',r:133.3,u:'s',pista:r`$c+v$ a la ida y $c-v$ a la vuelta.`,sol:r`$33,3+100=133,3\ud{s}$, más que de través: es el efecto que buscaba Michelson.`}],
errores:[
['Creer que Michelson y Morley midieron mal','Su resultado nulo era correcto, y se ha confirmado con precisión millones de veces mayor.'],
['Decir que «todo es relativo»','La velocidad de la luz y las leyes de la física no lo son. La teoría trata justo de lo que no cambia.'],
['Aplicar el segundo postulado a la luz en el agua','Habla de la velocidad en el vacío. En un medio, la luz va más despacio, y ahí sí influye el movimiento.']],
test:[
['base','Viajas al 90 % de la velocidad de la luz y enciendes una linterna. ¿A qué velocidad ves alejarse la luz?',['Al 10 % de c',r`A $c$`,'Al 190 % de c'],1,'Siempre la misma.'],
['base','¿Qué era el éter?',['Un medio supuesto por el que viajaría la luz','Un gas de la atmósfera','Un tipo de lámpara'],0,'No existe.'],
['base','¿Qué vieron Michelson y Morley al girar su aparato?',['Un gran cambio','Que la luz se paraba','Casi nada'],2,'Y eso fue lo importante.'],
['intermedio','¿Qué dice el principio de relatividad?',['Que nada es cierto','Que el tiempo no existe','Que las leyes son las mismas en todos los sistemas inerciales'],2,'Toda la física, no solo la mecánica.'],
['intermedio','¿Por qué las ecuaciones de Maxwell apoyan el segundo postulado?',['Porque predicen $c$ sin decir respecto a qué','Porque hablan del éter','Porque solo valen en reposo'],0,'Si valen para todos, $c$ también.'],
['intermedio','¿Cómo se fija hoy el valor de c?',['Midiéndolo cada año','Por definición','Con relojes de péndulo'],1,'De él se deduce el metro.'],
['carrera','¿De qué orden en β es el efecto que buscaban?',['Primero','Segundo','Cuarto'],1,r`$\beta^2=10^{-8}$.`],
['carrera','¿Qué descarta que la velocidad de la luz dependa de la fuente?',['El color del cielo','El experimento de Michelson con su propia lámpara','Las estrellas dobles'],2,'Se verían órbitas deformadas.'],
['carrera','Con una hipótesis de contracción de Lorentz, ¿qué se explicaba?',['Que los dos brazos tarden lo mismo','Que la luz se frene','Que la Tierra esté quieta'],0,'Pero como un parche.']],
resumen:['Las leyes de la física son las mismas en todos los sistemas inerciales.',r`La luz en el vacío va a $c$ para todos, sin importar quién la emite ni quién la mide.`,'Michelson y Morley buscaron el movimiento de la Tierra por el éter y no lo encontraron.'],
fuentes:[['OpenStax · Física universitaria, 5.1 Invariancia de las leyes físicas',OS+'5-1-invariancia-de-las-leyes-fisicas'],['Wikipedia · Experimento de Michelson y Morley',wiki('Experimento_de_Michelson_y_Morley')],TONG]
})

ampliar('F12.02',{
minutos:50,
pregunta:'¿Puede un viajero volver más joven que su hermano gemelo?',
clave:r`Sí, y se ha comprobado con relojes. Un reloj que se mueve avanza **más despacio**, y un objeto que se mueve es **más corto** en la dirección en que va. Además, dos sucesos simultáneos para uno pueden no serlo para otro. Las tres cosas son consecuencia de que la luz vaya igual para todos.`,
objetivos:['Calcular la dilatación del tiempo.','Calcular la contracción de longitudes.','Explicar la relatividad de la simultaneidad.','Resolver la paradoja de los gemelos.'],
requiere:['F12.01'],
abre:['F12.03','F12.04'],
matematicas:[
{t:'El factor gamma',p:[
r`$\gamma=\frac{1}{\sqrt{1-\beta^2}}$. Para el $60\ud{\%}$ de la velocidad de la luz: $0,6^2=0,36$, $1-0,36=0,64$, $\sqrt{0,64}=0,8$, $\gamma=\frac{1}{0,8}=1,25$. Siempre es $1$ o más, y crece sin límite al acercarse a $c$.`]},
{nivel:'intermedio',t:'Números cómodos',p:[
r`Con $\beta=0,6$, $\gamma=1,25$. Con $0,8$, $\gamma=\frac53$. Con $0,98$, $\gamma\approx5$. A velocidades corrientes, $\gamma\approx1+\frac{\beta^2}{2}$.`]}],
niveles:{
base:[
{t:'El reloj de luz',p:[
'Imagina un reloj hecho de dos espejos y un destello que rebota entre ellos. Cada rebote es un tic. Si pasas a toda velocidad con el reloj, alguien desde fuera ve la luz ir en **diagonal**, un camino más largo. Como la luz no puede ir más deprisa, el tic dura más.',
{figura:esquema({alto:215,titulo:'Un reloj de luz quieto y otro en movimiento',piezas:[['linea',40,45,130,45,{color:'var(--tinta)',grosor:4}],['linea',40,160,130,160,{color:'var(--tinta)',grosor:4}],['linea',80,160,80,45,{color:'var(--c1)'}],['linea',90,45,90,160,{color:'var(--c1)'}],['texto',85,195,'quieto'],...[230,330,430].flatMap(x=>[['linea',x-35,45,x+35,45,{color:'var(--gris)',grosor:4}],['linea',x-35,160,x+35,160,{color:'var(--gris)',grosor:4}]]),['linea',230,160,330,45,{color:'var(--c2)'}],['linea',330,45,430,160,{color:'var(--c2)'}],['flecha',290,182,390,182,'',{color:'var(--gris)'}],['texto',340,205,'en movimiento']]}),pie:'El camino en diagonal es más largo, y la luz lo recorre a la misma velocidad.'},
'No es un defecto de ese reloj. Si los demás relojes de la nave fueran de otra manera, el viajero notaría que se mueve, y el primer postulado lo prohíbe. Así que **todo** va más lento: los relojes, los latidos, el pensamiento.',
'Lo curioso es que es mutuo. Para el viajero, el que se mueve eres tú, y es tu reloj el que se atrasa.']},
{t:'¿Cuánto?',p:[
{tabla:{cab:['Velocidad','1 hora del viajero son para ti','Una regla de 1 metro mide'],filas:[['Avión, 900 km/h','1 hora y una milmillonésima de segundo','1 metro menos un trozo cientos de veces menor que un átomo'],['60 % de la luz','1 hora y 15 minutos','80 cm'],['87 % de la luz','2 horas','50 cm'],['99,5 % de la luz','10 horas','10 cm']]}},
'Uno de los **gemelos** viaja a una estrella a 4 años luz al 80 % de la velocidad de la luz, y vuelve. En la Tierra han pasado 10 años. Para el viajero, 6. Ha vuelto cuatro años más joven que su hermano. No es una ilusión: en 1971 se dieron la vuelta al mundo unos relojes atómicos en avión, y al volver no marcaban lo mismo que los que se quedaron.']}],
intermedio:[
{t:'Las dos fórmulas',p:[
{f:r`\Delta t=\gamma\,\Delta\tau\qquad\qquad L=\frac{L_0}{\gamma}\qquad\qquad\gamma=\frac{1}{\sqrt{1-v^2/c^2}}`},
r`$\Delta\tau$ es el **tiempo propio**: el que mide un reloj que está presente en los dos sucesos. Siempre es el **menor**. $L_0$ es la **longitud propia**, medida por quien ve el objeto en reposo, y es la **mayor**. Solo se acorta la dimensión a lo largo del movimiento.`,
r`Se ve en los **muones** que crean los rayos cósmicos a $15\ud{km}$ de altura. Viven $2,2\ud{\mu s}$ de media, y a casi la velocidad de la luz recorrerían $660\ud{m}$. Pero llegan al suelo a montones. Para nosotros, su reloj va lento. Para ellos, su reloj va bien, pero la atmósfera mide solo unos cientos de metros. Las dos explicaciones dan el mismo número de muones.`]},
{t:'La simultaneidad',p:[
r`Un rayo cae en cada extremo de un tren en marcha, y para alguien del andén, a la vez. La persona que va en el centro del vagón avanza hacia la luz del rayo delantero, y la recibe **antes**. Como para ella la luz de los dos rayos va a la misma velocidad y ha recorrido media longitud de vagón, concluye que el rayo delantero cayó primero. Los dos tienen razón.`,
{f:r`\Delta t'=-\gamma\,\frac{v\,\Delta x}{c^2}`},
r`para dos sucesos simultáneos en el andén, separados $\Delta x$. Es la clave de casi todas las paradojas. Medir la longitud de algo que se mueve exige mirar los dos extremos **a la vez**, y no hay acuerdo sobre qué es «a la vez».`]}],
carrera:[
{t:'La deducción',p:[
r`En el reloj de luz, con espejos a distancia $h$, el tic propio es $\Delta\tau=\frac{2h}{c}$. Desde fuera, la luz recorre la hipotenusa: $\left(\frac{c\Delta t}{2}\right)^2=h^2+\left(\frac{v\Delta t}{2}\right)^2$. Al despejar,`,
{f:r`\Delta t=\frac{2h/c}{\sqrt{1-v^2/c^2}}=\gamma\,\Delta\tau`},
r`Que $h$ sea igual para los dos se demuestra por simetría. Si una regla transversal se encogiera al moverse, dos reglas iguales que se cruzan se marcarían la una a la otra de manera contradictoria.`,
r`La longitud sale del mismo viaje. Quien va en la nave cruza la distancia $L$ en $\Delta\tau$, con velocidad $v$. Desde fuera, $L_0=v\Delta t$. El cociente es $\gamma$.`]},
{t:'Los gemelos, en serio',p:[
r`¿Por qué no se puede decir que viajó la Tierra? Porque la situación no es simétrica: el viajero **da la vuelta**, cambia de sistema inercial y lo nota. El tiempo propio de cualquier trayectoria es`,
{f:r`\tau=\int\sqrt{1-\frac{v(t)^2}{c^2}}\,\dd t`},
r`medido en **un** sistema inercial. La trayectoria recta, sin acelerar, es la de **mayor** tiempo propio entre dos sucesos. Es lo contrario de la geometría corriente, donde la recta es la más corta ([[F12.04]]). Al dar la vuelta, lo que cambia de golpe es lo que el viajero llama «ahora en la Tierra»: salta varios años.`]},
{t:'Medidas',p:[
r`En un anillo del CERN, en $1977$, unos muones con $\gamma=29,3$ vivieron $64,4\ud{\mu s}$ en lugar de $2,2$, de acuerdo con la teoría a una parte en mil. Y daban vueltas con una aceleración de $10^{18}\ud{m/s^2}$, que no influyó: el reloj depende de la velocidad, no de la aceleración. En $2010$, dos relojes ópticos detectaron la dilatación a $10$ metros por segundo, la velocidad de una bicicleta rápida.`,
r`¿Se **vería** contraída una nave? No exactamente. Lo que llega al ojo en un instante salió de cada punto en momentos distintos. El resultado, calculado por Terrell y Penrose en $1959$, es que un objeto pequeño parece sobre todo **girado**. Una esfera se ve como una esfera.`]}]},
formulas:[
{n:'Factor de Lorentz',f:r`\gamma=\frac{1}{\sqrt{1-v^2/c^2}}`,d:'Siempre 1 o mayor.'},
{n:'Dilatación del tiempo',f:r`\Delta t=\gamma\,\Delta\tau`,d:r`$\Delta\tau$, tiempo propio: un solo reloj en los dos sucesos.`},
{n:'Contracción de longitudes',f:r`L=\frac{L_0}{\gamma}`,d:'Solo a lo largo del movimiento.'},
{n:'Falta de simultaneidad',f:r`\Delta t'=-\gamma\frac{v\,\Delta x}{c^2}`,d:'Sucesos simultáneos en el primer sistema.'}],
ejemplo:{t:'Los muones que no deberían llegar',p:[
r`Un muón se crea a $15,0\ud{km}$ de altura con $v=0,9990\,c$. Su vida media es $2,20\ud{\mu s}$. ¿Qué fracción llega al suelo según Galileo y según Einstein? ¿Qué grosor tiene la atmósfera para el muón?`,
{pasos:[
['Duración del viaje',r`$\frac{15\,000}{0,9990\cdot2,998\cdot10^8}=50,1\ud{\mu s}$.`],
['Según Galileo',r`$e^{-50,1/2,20}=e^{-22,8}=1,3\cdot10^{-10}$: uno de cada ocho mil millones.`],
['Gamma',r`$\frac{1}{\sqrt{1-0,9990^2}}=22,4$.`],
['Según Einstein',r`El muón solo vive $\frac{50,1}{22,4}=2,24\ud{\mu s}$. Llega $e^{-1,02}=36\ud{\%}$.`],
['Su atmósfera',r`$\frac{15,0}{22,4}=0,671\ud{km}$.`]]}],
fin:['Entre una predicción y otra hay un factor de casi tres mil millones. Por la palma de tu mano pasa más o menos un muón por segundo. Cada uno es una prueba de que el tiempo se dilata.'],
comprueba:[['15[km]/(0.9990*2.998e8[m/s])',50.08,'μs'],['exp(-50.08/2.2)*1e10',1.303,''],['1/sqrt(1-0.999^2)',22.37,''],['exp(-50.08/22.37/2.2)',0.3615,''],['15[km]/22.37',671,'m'],['1/sqrt(1-0.995^2)',10.01,'']]},
ejercicios:[
{nivel:'base',p:'Con γ = 2, pasan 3 años en la nave. ¿Cuántos en la Tierra?',calc:'3*2',r:6,u:'',pista:'Multiplica por gamma.',sol:r`$3\cdot2=6$ años.`},
{nivel:'base',p:'Una nave mide 90 m en reposo. ¿Cuánto mide para ti si pasa con γ = 3?',calc:'90[m]/3',r:30,u:'m',pista:'Divide entre gamma.',sol:r`$\frac{90}{3}=30\ud{m}$.`},
{nivel:'intermedio',p:'¿Cuánto vale γ al 80 % de la velocidad de la luz?',calc:'1/sqrt(1-0.8^2)',r:1.67,u:'',pista:r`$\frac{1}{\sqrt{1-0,64}}$.`,sol:r`$\frac{1}{0,6}=1,67$.`},
{nivel:'intermedio',p:'Una estrella está a 12 años luz. ¿Cuántos años dura el viaje para quien va al 96 % de c?',calc:'12/0.96*sqrt(1-0.96^2)',r:3.5,u:'',pista:'Años en la Tierra, divididos entre gamma.',sol:r`$\frac{12}{0,96}=12,5$ años en la Tierra. $\gamma=3,571$, y $\frac{12,5}{3,571}=3,5$ años.`},
{nivel:'carrera',p:'¿Cuánto se atrasa en un día el reloj de un satélite a 3874 m/s por su velocidad, en microsegundos?',calc:'86400[s]*(3874/2.998e8)^2/2',r:7.21,u:'μs',pista:r`$\frac{\beta^2}{2}\Delta t$.`,sol:r`$\frac{(1,292\cdot10^{-5})^2}{2}\cdot86\,400=7,21\cdot10^{-6}\ud{s}=7,21\ud{\mu s}$. Es un satélite de GPS.`},
{nivel:'carrera',p:'Dos sucesos ocurren a la vez en la Tierra, separados 3000 km. ¿Cuánto tiempo los separa para quien pasa a 0,6 c a lo largo de la línea que los une?',calc:'1.25*0.6*3000[km]/(2.998e8[m/s])',r:7.5,u:'ms',pista:r`$\gamma\frac{v\Delta x}{c^2}$.`,sol:r`$1,25\cdot0,6\cdot\frac{3\cdot10^6}{2,998\cdot10^8}=7,5\cdot10^{-3}\ud{s}=7,5\ud{ms}$.`}],
errores:[
['Pensar que el viajero nota que su reloj va lento','Para él, todo va como siempre. Son los demás los que van lentos.'],
['Aplicar la dilatación entre relojes que no están juntos','El tiempo propio es el de un solo reloj, presente en los dos sucesos.'],
['Creer que la aceleración es la que frena el reloj','Solo cuenta la velocidad. La aceleración sirve para saber quién cambió de sistema.']],
test:[
['base','¿Cómo avanza un reloj que pasa deprisa delante de ti?',['Más despacio','Más deprisa','Igual'],0,'Dilatación del tiempo.'],
['base','Una nave muy rápida pasa a tu lado. ¿Cómo la mides?',['Más larga','Más estrecha y más baja','Más corta'],2,'Solo a lo largo del movimiento.'],
['base','En la paradoja de los gemelos, ¿quién es más joven al final?',['El que se queda','El que viaja','Ninguno'],1,'Para él ha pasado menos tiempo.'],
['intermedio','¿Qué es el tiempo propio?',['El del observador que está en la Tierra','El más largo de todos','El de un reloj presente en los dos sucesos'],2,'Es el menor.'],
['intermedio','Para un muón, ¿por qué llega al suelo?',['Porque la atmósfera es muy delgada','Porque vive más','Porque va más deprisa que la luz'],0,'Contracción de longitudes vista desde el muón.'],
['intermedio','Dos sucesos simultáneos para ti y en sitios distintos, ¿lo son para quien se mueve?',['Siempre','En general, no','Solo si están lejos'],1,'La simultaneidad es relativa.'],
['carrera','Entre dos sucesos, ¿qué trayectoria tiene el mayor tiempo propio?',['La más rápida','La que no acelera','La de mayor recorrido'],1,'Al revés que la distancia en el plano.'],
['carrera','¿Qué rompe la simetría entre los gemelos?',['Que uno cambia de sistema inercial','Que uno está más lejos','Que la Tierra pesa más'],0,'Da la vuelta.'],
['carrera','Una esfera pasa casi a la velocidad de la luz. ¿Cómo se ve en una foto?',['Como un disco aplastado','Como una línea','Como una esfera'],2,'Efecto de Terrell y Penrose.']],
resumen:[r`Un reloj en movimiento se atrasa un factor $\gamma$.`,r`Un objeto en movimiento se acorta un factor $\gamma$ en la dirección en que va.`,'Que dos sucesos lejanos sean simultáneos depende de quién mira.','El gemelo que viaja vuelve más joven, porque cambia de sistema inercial.'],
fuentes:[['OpenStax · Física universitaria, 5.3 Dilatación del tiempo',OS+'5-3-dilatacion-del-tiempo'],['OpenStax · Física universitaria, 5.4 Contracción de longitud',OS+'5-4-contraccion-de-longitud'],['OpenStax · Física universitaria, 5.2 Relatividad de la simultaneidad',OS+'5-2-relatividad-de-la-simultaneidad'],['Wikipedia · Paradoja de los gemelos',wiki('Paradoja_de_los_gemelos')]]
})

ampliar('F12.03',{
minutos:50,
pregunta:'¿Cabe una escalera larga en un garaje corto si entra muy deprisa?',
clave:r`Para el dueño del garaje, sí: la escalera está contraída. Para quien la lleva, no: es el garaje el que se ha acortado. Los dos tienen razón, porque no están de acuerdo en qué pasa **a la vez**. La traducción exacta entre lo que mide uno y lo que mide otro son las **transformaciones de Lorentz**.`,
objetivos:['Transformar las coordenadas de un suceso.','Deducir las transformaciones a partir de los postulados.','Recuperar las de Galileo a baja velocidad.','Resolver paradojas con sucesos.'],
requiere:['F12.02'],
abre:['F12.04','F12.05','F12.07'],
matematicas:[
{t:'Un suceso son dos números',p:[
r`«Estalla un petardo a $300$ metros, $2$ segundos después de empezar». Un suceso tiene un **dónde**, $x$, y un **cuándo**, $t$. Traducir a otro observador es calcular sus $x'$ y $t'$.`]},
{nivel:'intermedio',t:'Medir el tiempo en metros',p:[
r`$ct$ es lo que recorre la luz en el tiempo $t$. Así, espacio y tiempo se miden en la misma unidad. Un segundo son $300\,000\ud{km}$, y un metro de tiempo, $3,3$ milmillonésimas de segundo.`]}],
niveles:{
base:[
{t:'Dos diarios del mismo viaje',p:[
'Tú estás en el andén y tu amiga, en el tren. Los dos apuntáis en un cuaderno dónde y cuándo ocurre cada cosa. Ella escribe: «Se me ha caído el café en el asiento 12 a las 10:00». Tú escribes: «Se le cayó a 800 metros de la estación a las 10:00».',
'Para pasar de un cuaderno a otro hay una regla sencilla, la de **Galileo**: se suma lo que ha avanzado el tren. Las horas coinciden.',
'A velocidades enormes esa regla no funciona. Hay que corregir el **dónde** y también el **cuándo**. Y lo sorprendente: la hora que apunta ella depende del sitio en que ocurrió. Un tren largo, lleno de relojes bien sincronizados para ella, es para ti un tren con relojes descolocados: los de delante van atrasados.']},
{t:'La escalera y el garaje',p:[
'Una escalera de 5 metros entra en un garaje de 4, con una puerta delante y otra detrás, al 80 % de la velocidad de la luz. El dueño la ve medir 3 metros. Durante un instante está entera dentro, y puede cerrar las dos puertas **a la vez** y volver a abrirlas.',
'Quien lleva la escalera ve un garaje de 2 metros y medio. ¡Imposible que quepa! Y así es: para él, las puertas **no** se cierran a la vez. Primero se cierra y se abre la del fondo, cuando la punta aún no ha llegado. Luego avanza, y después se cierra la de atrás, cuando la cola ya ha entrado.',
'Nadie se choca en ninguna de las dos historias. Los hechos coinciden. Lo que no coincide es el orden de los que ocurren lejos uno de otro.']}],
intermedio:[
{t:'Las fórmulas',p:[
r`El sistema S' se mueve con velocidad $v$ en la dirección $x$, y los orígenes coinciden en $t=t'=0$.`,
{f:r`x'=\gamma\,(x-vt)\qquad\qquad t'=\gamma\left(t-\frac{vx}{c^2}\right)\qquad y'=y\qquad z'=z`},
r`Para deshacer el cambio, $v$ cambia de signo. Si $v\ll c$, $\gamma\to1$ y $\frac{vx}{c^2}\to0$, y quedan $x'=x-vt$ y $t'=t$: las de Galileo. Einstein no tira a Newton a la basura. Lo contiene.`,
{tabla:{cab:['De las fórmulas sale','Cómo'],filas:[['Dilatación del tiempo',r`Un reloj quieto en S': $\Delta x'=0$, y $\Delta t=\gamma\Delta t'$`],['Contracción',r`Los extremos, a la vez en S: $\Delta t=0$, y $\Delta x'=\gamma\Delta x$`],['Simultaneidad relativa',r`$\Delta t=0$ da $\Delta t'=-\gamma\frac{v\Delta x}{c^2}$`]]}}]},
{t:'Cómo resolver una paradoja',p:[
{lista:['Lista los **sucesos**: «la punta toca la puerta del fondo», «la cola cruza la de entrada».','Escribe $x$ y $t$ de cada uno en un sistema.','Transforma. No uses «longitudes» ni «tiempos» sueltos.','Compara. Si dos cosas pasan en el mismo sitio y a la vez, es así para todos.']},
r`Con la escalera: en el sistema del garaje, las puertas se cierran en $t=0$, en $x=0$ y $x=4\ud{m}$. En el de la escalera, $\gamma=\frac53$ y el cierre del fondo ocurre en $t'=-\frac53\cdot\frac{0,8\cdot4}{c}=-17,8\ud{ns}$, antes que el de la entrada.`]}],
carrera:[
{t:'Deducción',p:[
r`La transformación debe ser **lineal**, porque el espacio y el tiempo son homogéneos. El origen de S' cumple $x=vt$, así que $x'=A(x-vt)$. Por el principio de relatividad, la inversa tiene la misma forma con $-v$: $x=A(x'+vt')$. Un destello que sale del origen cumple $x=ct$ **y** $x'=ct'$:`,
{f:r`ct'=A(c-v)\,t\qquad ct=A(c+v)\,t'\quad\Rightarrow\quad c^2=A^2(c^2-v^2)\quad\Rightarrow\quad A=\gamma`},
r`Despejando $t'$ de las dos ecuaciones sale la segunda fórmula.`]},
{t:'Son rotaciones',p:[
r`Con la **rapidez** $\eta$, definida por $\operatorname{tgh}\eta=\beta$, $\gamma=\cosh\eta$ y $\gamma\beta=\operatorname{senh}\eta$:`,
{f:r`\begin{pmatrix}ct'\\x'\end{pmatrix}=\begin{pmatrix}\cosh\eta&-\operatorname{senh}\eta\\-\operatorname{senh}\eta&\cosh\eta\end{pmatrix}\begin{pmatrix}ct\\x\end{pmatrix}`},
r`Es como un giro, pero con funciones hiperbólicas. Un giro conserva $x^2+y^2$. Esto conserva`,
{f:r`s^2=(ct)^2-x^2-y^2-z^2`},
r`el **intervalo**, el mismo para todos. Es la «distancia» del espacio-tiempo. Dos cambios seguidos en la misma dirección suman sus rapideces. Las velocidades, no.`]},
{t:'El grupo de Lorentz',p:[
r`Los cambios de velocidad en tres direcciones y los tres giros forman el **grupo de Lorentz**, de seis parámetros. Con las cuatro traslaciones, el de **Poincaré**. Dos cambios de velocidad en direcciones distintas **no** dan otro cambio de velocidad puro, sino uno con un giro añadido. Es la **rotación de Wigner**, y produce la precesión de Thomas del espín de los electrones en los átomos.`,
r`Exigir que las leyes tengan la misma forma tras cualquier transformación de Lorentz es una guía poderosa. Las ecuaciones de Maxwell ya la cumplían, y Lorentz las descubrió ahí, antes que Einstein. Las de Newton, no, y hubo que cambiarlas ([[F12.06]]). Toda la física de partículas se construye con esa condición.`]}]},
formulas:[
{n:'Posición',f:r`x'=\gamma(x-vt)`,d:r`S' se mueve con velocidad $v$ a lo largo de $x$.`},
{n:'Tiempo',f:r`t'=\gamma\left(t-\frac{vx}{c^2}\right)`,d:'El término con x rompe la simultaneidad.'},
{n:'Inversas',f:r`x=\gamma(x'+vt')\qquad t=\gamma\left(t'+\frac{vx'}{c^2}\right)`,d:'Basta cambiar el signo de la velocidad.'},
{n:'Intervalo',f:r`s^2=(ct)^2-x^2-y^2-z^2`,d:'Igual en todos los sistemas inerciales.'}],
ejemplo:{t:'Una explosión vista desde la nave',p:[
r`En la base, estalla una baliza en $x=900\ud{m}$ y $t=5,00\ud{\mu s}$. Una nave que pasó por el origen en $t=0$ va a $0,600\,c$ hacia la baliza. ¿Dónde y cuándo estalla para la nave? Comprueba el intervalo.`,
{pasos:[
['Datos en metros',r`$ct=2,998\cdot10^8\cdot5,00\cdot10^{-6}=1499\ud{m}$. $\gamma=1,25$.`],
['Posición',r`$x'=1,25\,(900-0,6\cdot1499)=0,75\ud{m}$: casi en la misma nave.`],
['Tiempo',r`$ct'=1,25\,(1499-0,6\cdot900)=1199\ud{m}$, $t'=4,00\ud{\mu s}$.`],
['Intervalo',r`$1499^2-900^2=1,437\cdot10^6\ud{m^2}$ en la base. En la nave, $1199^2-0,75^2=1,437\cdot10^6$.`]]}],
fin:['La nave estaba pasando junto a la baliza cuando estalló. Por eso su reloj da el tiempo propio, 4 microsegundos, que es 5 dividido entre 1,25. El intervalo sirve para comprobar cualquier cálculo de este tipo: si no coincide, hay un error.'],
comprueba:[['2.998e8[m/s]*5[μs]',1499,'m'],['1.25*(900-0.6*1499)',0.75,''],['1.25*(1499-0.6*900)',1198.75,''],['1198.75[m]/(2.998e8[m/s])',3.998,'μs'],['(1499^2-900^2)/1e6',1.437,''],['(1198.75^2-0.75^2)/1e6',1.437,''],['5/3*0.8*4[m]/(2.998e8[m/s])',17.79,'ns']]},
ejercicios:[
{nivel:'base',p:'Según Galileo, un tren a 20 m/s pasa por tu lado en t = 0. ¿A qué distancia del origen del tren está, a los 5 s, un árbol que tú ves a 300 m?',calc:'300[m]-20[m/s]*5[s]',r:200,u:'m',pista:'Resta lo que ha avanzado el tren.',sol:r`$300-20\cdot5=200\ud{m}$.`},
{nivel:'base',p:'Una escalera de 10 m pasa con γ = 2,5. ¿Cuánto mide para el dueño del garaje?',calc:'10[m]/2.5',r:4,u:'m',pista:'Se divide entre gamma.',sol:r`$\frac{10}{2,5}=4\ud{m}$.`},
{nivel:'intermedio',p:'Un suceso ocurre en x = 600 m y ct = 1000 m. ¿Cuánto vale x′ en un sistema a 0,8 c?',calc:'1/sqrt(1-0.8^2)*(600[m]-0.8*1000[m])',r:-333.3,u:'m',pista:r`$\gamma(x-\beta ct)$.`,sol:r`$\frac53(600-800)=-333,3\ud{m}$.`},
{nivel:'intermedio',p:'¿Y cuánto vale ct′ para ese suceso?',calc:'1/sqrt(1-0.8^2)*(1000[m]-0.8*600[m])',r:866.7,u:'m',pista:r`$\gamma(ct-\beta x)$.`,sol:r`$\frac53(1000-480)=866,7\ud{m}$. El intervalo, $8\cdot10^5\cdot0,8=6,4\cdot10^5$, coincide.`},
{nivel:'carrera',p:'Dos sucesos tienen Δx = 500 m y cΔt = 300 m. ¿A qué velocidad, en unidades de c, son simultáneos?',calc:'300/500',r:0.6,u:'',pista:r`$c\Delta t'=\gamma(c\Delta t-\beta\Delta x)=0$.`,sol:r`$\beta=\frac{c\Delta t}{\Delta x}=\frac{300}{500}=0,6$.`},
{nivel:'carrera',p:'¿Qué rapidez corresponde a 0,9 c?',calc:'0.5*ln((1+0.9)/(1-0.9))',r:1.472,u:'',pista:r`$\eta=\frac12\ln\frac{1+\beta}{1-\beta}$.`,sol:r`$\frac12\ln19=1,472$.`}],
errores:[
['Transformar solo la posición','El tiempo también cambia, y depende del lugar.'],
['Usar la fórmula de contracción entre sucesos cualesquiera','Solo sirve si los extremos se miran a la vez en el sistema donde el objeto se mueve. Con sucesos, usa Lorentz.'],
['Buscar quién tiene razón en la paradoja del garaje','Los dos. Coinciden en todo lo que ocurre en un mismo sitio e instante.']],
test:[
['base','¿Qué hace falta para describir un suceso?',['Solo un lugar','Un lugar y un instante','Una velocidad'],1,'Dónde y cuándo.'],
['base','En la paradoja del garaje, ¿en qué no están de acuerdo los dos?',['En si las puertas se cierran a la vez','En si hubo choque','En quién llevaba la escalera'],0,'Simultaneidad.'],
['base','¿Cuándo sirve la regla de Galileo?',['Nunca','Solo con la luz','A velocidades pequeñas comparadas con la de la luz'],2,'Es casi exacta en la vida diaria.'],
['intermedio',r`¿Qué término rompe la simultaneidad en $t'=\gamma(t-\frac{vx}{c^2})$?`,[r`El que lleva $x$`,r`El que lleva $t$`,'Ninguno'],0,'La hora depende del lugar.'],
['intermedio','¿Cómo se obtienen las transformaciones inversas?',['Intercambiando x y t','Cambiando el signo de la velocidad','Dividiendo entre c'],1,'Por simetría entre los dos sistemas.'],
['intermedio','¿Qué les pasa a las dimensiones perpendiculares al movimiento?',['Se contraen','Se dilatan','No cambian'],2,r`$y'=y$.`],
['carrera','¿Qué cantidad conserva una transformación de Lorentz?',[r`$x^2+(ct)^2$`,r`$(ct)^2-x^2$`,r`$x+ct$`],1,'El intervalo.'],
['carrera','¿Qué se suma al encadenar dos cambios de velocidad en la misma dirección?',['Las velocidades','Los factores gamma','Las rapideces'],2,'Son el ángulo de este giro.'],
['carrera','¿Por qué la transformación debe ser lineal?',['Porque el espacio y el tiempo son homogéneos','Porque c es muy grande','Porque es más cómodo'],0,'Ningún punto es especial.']],
resumen:[r`$x'=\gamma(x-vt)$ y $t'=\gamma\left(t-\frac{vx}{c^2}\right)$.`,'A velocidades pequeñas se convierten en las de Galileo.',r`El intervalo $(ct)^2-x^2$ es igual para todos.`,'Las paradojas se deshacen describiendo sucesos, no longitudes.'],
fuentes:[['OpenStax · Física universitaria, 5.5 La transformación de Lorentz',OS+'5-5-la-transformacion-de-lorentz'],['Wikipedia · Transformación de Lorentz',wiki('Transformaci%C3%B3n_de_Lorentz')],TONG]
})

ampliar('F12.04',{
minutos:45,
pregunta:'¿Puede el efecto ocurrir antes que la causa para alguien que se mueva muy deprisa?',
clave:r`No, mientras nada viaje más rápido que la luz. El orden de dos sucesos solo es discutible si están tan separados que ni la luz puede ir del uno al otro. Un dibujo del **espacio-tiempo**, con el espacio en horizontal y el tiempo en vertical, lo deja ver de un golpe.`,
objetivos:['Dibujar líneas de universo y conos de luz.','Clasificar el intervalo entre dos sucesos.','Dibujar los ejes de otro observador.','Explicar por qué se conserva la causalidad.'],
requiere:['F12.03'],
abre:['F12.07','F12.09'],
matematicas:[
{t:'Un mapa con tiempo',p:[
r`En horizontal, los kilómetros. En vertical, las horas. Un coche parado es una línea **vertical**: pasa el tiempo y no cambia de sitio. Uno que se mueve, una línea inclinada. Cuanto más deprisa, más tumbada.`]},
{nivel:'intermedio',t:'Una resta en lugar de una suma',p:[
r`En un plano, la distancia al cuadrado es $x^2+y^2$. Aquí es $(ct)^2-x^2$. Con $ct=5$ y $x=3$: $25-9=16$, y el intervalo es $4$. Con $ct=3$ y $x=5$, sale negativo. Y con $5$ y $5$, cero, aunque los puntos estén separados.`]}],
niveles:{
base:[
{t:'Dibujar la historia',p:[
'La vida de cada cosa es una línea en el mapa del espacio y el tiempo, su **línea de universo**. Un encuentro es un cruce de dos líneas. Un saludo por la ventanilla, un punto.',
'Si medimos la distancia en años luz y el tiempo en años, la luz va siempre en **diagonal**, a 45 grados. Nada puede estar más tumbado que ella.',
{figura:esquema({alto:290,titulo:'Cono de luz de un suceso',piezas:[['trazo','M280 145L400 25L160 25Z',{color:'none',relleno:'var(--c1)'}],['trazo','M280 145L400 265L160 265Z',{color:'none',relleno:'var(--c2)'}],['linea',160,265,400,25,{color:'var(--c3)'}],['linea',160,25,400,265,{color:'var(--c3)'}],['flecha',60,145,520,145,'',{color:'var(--gris)'}],['flecha',280,285,280,8,'',{color:'var(--gris)'}],['circulo',280,145,6,{color:'var(--tinta)',relleno:'var(--tinta)'}],['texto',280,60,'futuro'],['texto',280,240,'pasado'],['texto',120,125,'ni pasado ni futuro'],['texto',445,125,'ni pasado ni futuro'],['texto',330,167,'aquí y ahora'],['texto',505,165,'espacio'],['texto',325,16,'tiempo'],['texto',420,45,'luz']]}),pie:'En la zona de arriba está todo lo que puedes influir. En la de abajo, todo lo que ha podido influirte.'}]},
{t:'El cono de luz',p:[
'Aquí y ahora estás en un punto. Lo que puedes llegar a tocar, ver o avisar está dentro del **cono** de arriba: tu futuro. Lo que ha podido llegar hasta ti, en el de abajo: tu pasado.',
'Fuera queda una zona extraña, «en otra parte». Si el Sol se hubiera apagado hace cinco minutos, no lo sabrías: su luz tarda ocho. Ese apagón no está ni en tu pasado ni en tu futuro. Para unos viajeros habría ocurrido ya, y para otros aún no.',
'Cuando miras el cielo de noche, ves la superficie de tu cono del pasado. La Luna, hace un segundo. Las estrellas, hace años o siglos. Andrómeda, hace dos millones y medio de años.']}],
intermedio:[
{t:'Tres clases de intervalo',p:[
{f:r`s^2=(c\Delta t)^2-\Delta x^2`},
{tabla:{cab:['Signo','Nombre','Qué significa'],filas:[['Positivo','Temporal',r`Uno puede causar el otro. Hay un sistema en que ocurren en el mismo sitio, y el reloj marca $\frac sc$`],['Cero','Luminoso','Los une un rayo de luz'],['Negativo','Espacial',r`Sin contacto posible. Hay un sistema en que son simultáneos, a distancia $\sqrt{-s^2}$`]]}},
r`Como $s^2$ es igual para todos, todos coinciden en la clase. Si es temporal, todos coinciden también en el **orden**. Si es espacial, el orden depende de quién mira, pero da igual, porque ninguno influye en el otro.`]},
{t:'Los ejes de otro observador',p:[
r`El eje de tiempos de alguien que se mueve es su línea de universo, $x=vt$. Su eje de espacio es el conjunto de sucesos que él llama simultáneos, $t'=0$, que es $ct=\beta x$. Los dos se cierran como unas **tijeras** hacia la línea de la luz, el mismo ángulo cada uno: $\operatorname{tg}\alpha=\beta$.`,
{figura:(()=>{
  // Ejes de un sistema a 0,5 c: los dos giran el mismo ángulo hacia la diagonal. Los puntos marcan la unidad de cada eje.
  const O=[190,255],e=62,b=.5,g=1/Math.sqrt(1-b*b),P=(x,t)=>[O[0]+e*x,O[1]-e*t],L=(a,c,o)=>['linea',...a,...c,o],p=[]
  p.push(['flecha',...P(-2.3,0),...P(4.2,0),'',{color:'var(--gris)'}],['flecha',...P(0,-.4),...P(0,3.9),'',{color:'var(--gris)'}],L(P(-.35,-.35),P(3.7,3.7),{color:'var(--c3)',raya:true}))
  p.push(['flecha',...P(0,0),...P(1.85,3.7),'',{color:'var(--c1)'}],['flecha',...P(0,0),...P(4,2),'',{color:'var(--c1)'}])
  for(const k of [1,2,3]){p.push(['circulo',...P(0,k),4,{color:'var(--gris)',relleno:'var(--gris)'}],['circulo',...P(k,0),4,{color:'var(--gris)',relleno:'var(--gris)'}]);if(k*g<3.7)p.push(['circulo',...P(k*g*b,k*g),4,{color:'var(--c1)',relleno:'var(--c1)'}],['circulo',...P(k*g,k*g*b),4,{color:'var(--c1)',relleno:'var(--c1)'}])}
  p.push(['texto',P(0,0)[0]-22,20,'ct'],['texto',P(1.85,0)[0]+14,24,'ct′'],['texto',P(4.2,0)[0]+2,245,'x'],['texto',P(4,0)[0]+16,128,'x′'],['texto',P(3.7,0)[0]+20,30,'luz'])
  return esquema({alto:290,titulo:'Ejes de un observador en movimiento',piezas:p})
})(),pie:'Ejes de alguien que va a la mitad de la velocidad de la luz. Sus unidades se ven más separadas.'},
r`Las unidades de los dos sistemas **no** miden lo mismo en el papel. Las une la hipérbola $(ct)^2-x^2=1$: todos los sucesos que están a una unidad de tiempo propio del origen.`]}],
carrera:[
{t:'Por qué nada puede ir más deprisa que la luz',p:[
r`Supón una señal de velocidad $u>c$ de A a B. El intervalo es espacial. Para un observador con $v>\frac{c^2}{u}$, menor que $c$,`,
{f:r`\Delta t'=\gamma\,\Delta t\left(1-\frac{uv}{c^2}\right)<0`},
r`y la señal llega **antes** de salir. Con dos señales así, una de ida y otra de vuelta entre observadores que se mueven, se construye un aviso que llega al emisor antes de enviarlo. Evitarías haberlo mandado. Es el «antiteléfono». O no hay señales más rápidas que la luz, o falla la relatividad, o falla la causalidad.`,
r`Sí hay **cosas** que van más deprisa, pero no llevan información. Pasa con el punto de un láser que barre la Luna, con la sombra de una hoja de tijeras o con la velocidad de fase de ciertas ondas ([[F09.08]]). También con la separación entre galaxias lejanas, en la que crece el espacio y nada adelanta a la luz local ([[F16.08]]).`]},
{t:'Tiempo propio y geometría',p:[
{f:r`c^2\dd\tau^2=c^2\dd t^2-\dd x^2-\dd y^2-\dd z^2\qquad\qquad\tau=\int\dd\tau`},
r`El tiempo propio es la **longitud** de la línea de universo. Un reloj es un cuentakilómetros del espacio-tiempo. Aquí la línea recta es la más **larga** entre dos sucesos, al revés que en un papel. Por eso el gemelo que no acelera envejece más.`,
r`Una nave con aceleración propia constante $a$ sigue una **hipérbola**, $x^2-(ct)^2=\left(\frac{c^2}{a}\right)^2$. Con $a=g$, tarda en hacerse relativista alrededor de un año: $\frac cg=0,97$ años. Y hay una sorpresa. La diagonal $x=ct$ es un **horizonte**: la luz que sale de detrás de ella nunca alcanza a la nave mientras siga acelerando. Es el pariente más sencillo del horizonte de un agujero negro.`]}]},
formulas:[
{n:'Intervalo',f:r`s^2=(c\Delta t)^2-\Delta x^2`,d:'Positivo, temporal. Negativo, espacial.'},
{n:'Tiempo propio',f:r`\Delta\tau=\frac sc=\sqrt{\Delta t^2-\frac{\Delta x^2}{c^2}}`,d:'Para un intervalo temporal y movimiento uniforme.'},
{n:'Inclinación de los ejes',f:r`\operatorname{tg}\alpha=\beta`,d:'Los dos ejes, hacia la línea de la luz.'},
{n:'Movimiento con aceleración propia constante',f:r`x^2-(ct)^2=\left(\frac{c^2}{a}\right)^2`,d:'Una hipérbola en el diagrama.'}],
ejemplo:{t:'¿Pudo uno causar el otro?',p:[
r`Suceso A: un fallo eléctrico en Madrid. Suceso B: otro, $4,00\ud{ms}$ después, en una estación espacial a $1500\ud{km}$. Suceso C: otro, también $4,00\ud{ms}$ después, en un satélite a $1000\ud{km}$. ¿Pudo A causar B o C? ¿Cuánto vale el intervalo?`,
{pasos:[
['Lo que recorre la luz',r`$2,998\cdot10^5\cdot4,00\cdot10^{-3}=1199\ud{km}$.`],
['B',r`$1199^2-1500^2=-8,1\cdot10^5\ud{km^2}$. Espacial: imposible.`],
['C',r`$1199^2-1000^2=4,38\cdot10^5\ud{km^2}$. Temporal: una señal de radio llegaría con tiempo de sobra.`],
['Simultáneos para alguien',r`A y B lo son para quien vaya a $\frac{1199}{1500}=0,799\,c$.`],
['Distancia para ese observador',r`$\sqrt{8,1\cdot10^5}=901\ud{km}$.`]]}],
fin:['Entre A y B no pudo viajar ni la señal más rápida posible. Aun así podrían tener una causa común, una tormenta solar por ejemplo, que esté en el pasado de los dos. Así razonan también los ingenieros de redes eléctricas, aunque con intervalos mucho más cortos.'],
comprueba:[['2.998e8[m/s]*4[ms]',1199.2,'km'],['(1199.2^2-1500^2)/1e5',-8.12,''],['(1199.2^2-1000^2)/1e5',4.381,''],['1199.2/1500',0.7995,''],['sqrt(1500^2-1199.2^2)',901,''],['2.998e8[m/s]/(9.81[m/s^2])/(3.156e7[s])',0.968,'']]},
ejercicios:[
{nivel:'base',p:'La luz del Sol tarda 8 minutos. Si se apaga a las 12:00, ¿cuántos minutos después de las 12:00 lo verías?',calc:'8',r:8,u:'',pista:'Hasta que llega la luz, no estás en su futuro.',sol:r`$8$ minutos. Hasta entonces, nada puede avisarte.`},
{nivel:'base',p:'Una estrella está a 25 años luz. Ves que estalla hoy. ¿Hace cuántos años ocurrió?',calc:'25/1',r:25,u:'',pista:'Un año por año luz.',sol:r`Hace $25$ años.`},
{nivel:'intermedio',p:'Dos sucesos tienen cΔt = 13 m y Δx = 5 m. ¿Cuánto vale el intervalo s, en metros?',calc:'sqrt((13[m])^2-(5[m])^2)',r:12,u:'m',pista:r`$\sqrt{(c\Delta t)^2-\Delta x^2}$.`,sol:r`$\sqrt{169-25}=12\ud{m}$. Es temporal.`},
{nivel:'intermedio',p:'¿Qué ángulo forman con los de un observador en reposo los ejes de otro a 0,75 c, en grados?',calc:'atan(0.75)',r:36.9,u:'°',pista:r`$\operatorname{tg}\alpha=\beta$.`,sol:r`$\operatorname{arctg}0,75=36,9\ud{^\circ}$.`},
{nivel:'carrera',p:'Una señal hipotética viaja a 4 c. ¿A partir de qué velocidad, en unidades de c, un observador la vería llegar antes de salir?',calc:'1/4',r:0.25,u:'',pista:r`$v>\frac{c^2}{u}$.`,sol:r`$\frac14=0,25$.`},
{nivel:'carrera',p:'Una nave acelera siempre a 9,81 m/s² propios. ¿A qué distancia por detrás de su salida está el horizonte, en años luz? Un año luz son 9,461·10¹⁵ m.',calc:'(2.998e8[m/s])^2/(9.81[m/s^2])/(9.461e15[m])',r:0.968,u:'',pista:r`$\frac{c^2}{a}$.`,sol:r`$\frac{8,988\cdot10^{16}}{9,81}=9,16\cdot10^{15}\ud{m}$: $0,968$ años luz.`}],
errores:[
['Pensar que «simultáneo» es un hecho','Entre sucesos con intervalo espacial, depende del observador. No hay un «ahora» del universo entero.'],
['Medir distancias en el diagrama con una regla','La geometría del papel es la de Pitágoras; la del espacio-tiempo lleva un signo menos.'],
['Decir que el orden de causa y efecto es relativo','Si uno puede causar el otro, todos los observadores están de acuerdo en el orden.']],
test:[
['base','¿Cómo es la línea de algo quieto en un diagrama con el tiempo hacia arriba?',['Horizontal','Vertical','Un punto'],1,'Cambia el tiempo y no el lugar.'],
['base','¿Qué hay dentro del cono de arriba?',['Lo que puedes influir','Lo que ves ahora','Lo que pasó ayer'],0,'Tu futuro posible.'],
['base','Cuando miras una estrella, ¿qué ves?',['Cómo es ahora','Cómo será','Cómo era'],2,'La luz ha tardado en llegar.'],
['intermedio','Si el intervalo es espacial, ¿qué es posible?',['Que los dos sucesos sean simultáneos para alguien','Que uno cause el otro','Que ocurran en el mismo sitio para alguien'],0,'Y nunca uno causa del otro.'],
['intermedio','¿Cómo se ven los ejes de un observador que se mueve?',['Girados los dos en el mismo sentido','Cerrados hacia la línea de la luz','Iguales'],1,'Como unas tijeras.'],
['intermedio','¿Cuánto vale el intervalo entre la salida y la llegada de un rayo de luz?',['Uno','Depende del observador','Cero'],2,r`$c\Delta t=\Delta x$.`],
['carrera','¿Qué es la longitud de una línea de universo?',['La distancia recorrida','El tiempo propio','La velocidad media'],1,'Lo que marca un reloj que la sigue.'],
['carrera','¿Qué prueba la existencia de señales más rápidas que la luz?',['Nada, no se conoce ninguna','El punto de un láser sobre la Luna','Las galaxias lejanas'],0,'Los otros casos no transportan información.'],
['carrera','¿Qué forma tiene la línea de una nave con aceleración propia constante?',['Una parábola','Una recta','Una hipérbola'],2,'Y tiene un horizonte detrás.']],
resumen:['En un diagrama de espacio-tiempo, la luz va a 45 grados y nada se inclina más.','El cono de luz separa lo que puede influir de lo que no.',r`El signo de $(c\Delta t)^2-\Delta x^2$ dice si un suceso puede causar otro, y es igual para todos.`],
fuentes:[['Wikipedia · Cono de luz',wiki('Cono_de_luz')],['Wikipedia · Espacio-tiempo de Minkowski',wiki('Espacio-tiempo_de_Minkowski')],TONG,['OpenStax · Física universitaria, 5.5 La transformación de Lorentz',OS+'5-5-la-transformacion-de-lorentz']]
})

ampliar('F12.05',{
minutos:45,
pregunta:'Si dos naves se acercan cada una a 0,9 c, ¿a qué velocidad ve una a la otra?',
clave:r`A $0,994\,c$, no a $1,8$. Las velocidades no se suman como creíamos, y nunca se pasa de $c$. Y el color de la luz que se envían cambia: más azul al acercarse, más roja al alejarse. Con ese cambio de color medimos desde el exceso de velocidad hasta la expansión del universo.`,
objetivos:['Componer velocidades relativistas.','Comprobar que nunca se supera la velocidad de la luz.','Calcular el efecto Doppler de la luz.','Interpretar el corrimiento al rojo.'],
requiere:['F12.03','F09.10'],
abre:['F12.10','F16.08'],
matematicas:[
{t:'Una suma con freno',p:[
r`La regla es sumar y dividir entre $1+$ el producto. Con $0,5$ y $0,5$: $\frac{1}{1+0,25}=0,8$. Con $0,9$ y $0,9$: $\frac{1,8}{1,81}=0,994$. Con $1$ y cualquier otra, siempre $1$. El divisor no deja pasar de $1$.`]},
{nivel:'intermedio',t:'El corrimiento z',p:[
r`$z=\frac{\lambda_{\text{recibida}}-\lambda_{\text{emitida}}}{\lambda_{\text{emitida}}}$. Si una luz de $500\ud{nm}$ llega con $550$, $z=0,1$. Positivo es corrimiento al rojo, y negativo, al azul.`]}],
niveles:{
base:[
{t:'Sumar velocidades de verdad',p:[
'En una autopista, si tú vas a 100 y el coche de enfrente a 100, os acercáis a 200. Falta un poquito: la cuenta exacta da dos billonésimas de km/h menos. Nadie lo notará jamás.',
{tabla:{cab:['Las dos naves van a','Galileo diría','Lo que se mide'],filas:[['0,1 c','0,2 c','0,198 c'],['0,5 c','1 c','0,8 c'],['0,9 c','1,8 c','0,994 c'],['c (dos rayos de luz)','2 c','c']]}},
'Ojo con una cosa. Alguien en el medio sí ve que la distancia **entre** las dos naves se reduce a 1,8 c. Eso no rompe ninguna regla: nada va más deprisa que la luz para él. Lo que no puede ser es que una nave vea a la otra pasar a más de c.']},
{t:'El color del movimiento',p:[
'El sonido de una ambulancia es más agudo cuando se acerca y más grave cuando se aleja. A la luz le ocurre algo parecido con el **color**. Si la fuente se acerca, las ondas llegan más juntas: más **azul**. Si se aleja, más separadas: más **roja**.',
'Para verlo a simple vista harían falta velocidades enormes. Hay un viejo chiste sobre un físico que se salta un semáforo y dice que lo vio verde. Tendría que ir al 20 % de la velocidad de la luz.',
'También se encuentran así planetas que no se pueden ver. Una estrella con un planeta grande se bambolea, y su luz se pone un pelín más azul y un pelín más roja, una y otra vez. El primer planeta alrededor de una estrella como el Sol se descubrió de ese modo en 1995.',
'Los aparatos notan cambios diminutos. El radar de tráfico mide tu velocidad por este efecto. Y casi todas las galaxias se ven más rojas de lo que deberían: se alejan. Así supimos que el universo **crece**.']}],
intermedio:[
{t:'Composición de velocidades',p:[
r`Un objeto se mueve con velocidad $u'$ dentro de una nave que va a $v$. Desde fuera,`,
{f:r`u=\frac{u'+v}{1+\frac{u'v}{c^2}}`},
r`Si $u'=c$, $u=\frac{c+v}{1+v/c}=c$. Para velocidades perpendiculares, $u_y=\frac{u'_y}{\gamma\left(1+\frac{u'_xv}{c^2}\right)}$: cambian por la dilatación del tiempo.`,
r`En $1851$, Fizeau midió la velocidad de la luz en agua **en movimiento**. No era $\frac cn+v$, sino $\frac cn+v\left(1-\frac{1}{n^2}\right)$. Se explicó con un arrastre parcial del éter. Es solo la fórmula de arriba con $u'=\frac cn$.`]},
{t:'Doppler de la luz',p:[
{f:r`f_{\text{recibida}}=f_{\text{emitida}}\sqrt{\frac{1-\beta}{1+\beta}}\qquad\text{(se aleja)}`},
r`Si se acerca, se cambia el signo de $\beta$. A diferencia del sonido, solo cuenta la velocidad **relativa**: no hay aire respecto al que moverse. Si $\beta$ es pequeña, $\frac{\Delta f}{f}\approx\beta$ y $z\approx\beta$.`,
{figura:grafica({x:[-.95,.95],y:[0,6.5],ejeX:'β (negativa, se acerca; positiva, se aleja)',ejeY:'longitud de onda recibida / emitida',titulo:'Efecto Doppler de la luz',series:[{f:b=>Math.sqrt((1+b)/(1-b)),nombre:'relativista'},{f:b=>1+b,nombre:'aproximación, 1 + β',raya:true}],marcas:[{x:0,y:1}]}),pie:'Al alejarse cerca de la velocidad de la luz, el corrimiento al rojo no tiene límite.'}]}],
carrera:[
{t:'Las dos deducciones',p:[
r`**Velocidades.** De $\dd x=\gamma(\dd x'+v\,\dd t')$ y $\dd t=\gamma\left(\dd t'+\frac{v\,\dd x'}{c^2}\right)$, el cociente da la fórmula. Con rapideces es inmediato, porque se suman: $\operatorname{tgh}(\eta_1+\eta_2)=\frac{\beta_1+\beta_2}{1+\beta_1\beta_2}$.`,
r`**Doppler.** La fuente emite crestas cada $\Delta\tau$. En nuestro sistema, cada $\gamma\Delta\tau$, y entre una y otra se ha alejado $v\gamma\Delta\tau$, que la luz tarda $\beta\gamma\Delta\tau$ en recorrer. Llegan cada`,
{f:r`\Delta t=\gamma(1+\beta)\,\Delta\tau=\sqrt{\frac{1+\beta}{1-\beta}}\,\Delta\tau`},
r`El $1+\beta$ es el Doppler de siempre, y $\gamma$, la dilatación del tiempo.`]},
{t:'Doppler transversal y aberración',p:[
r`En general, con $\theta$ el ángulo entre la velocidad de la fuente y la línea que va de ella a nosotros, medido en nuestro sistema,`,
{f:r`f=\frac{f_0}{\gamma\,(1-\beta\cos\theta)}`},
r`A $90$ grados queda $\frac{f_0}{\gamma}$: hay corrimiento al rojo aunque la fuente no se acerque ni se aleje. Es dilatación del tiempo pura, y no existe en el sonido. Lo midieron Ives y Stilwell en $1938$ con átomos de hidrógeno.`,
r`La **dirección** también cambia: $\cos\theta'=\frac{\cos\theta-\beta}{1-\beta\cos\theta}$. Es la **aberración**, que Bradley vio en $1728$: las estrellas se desplazan $20$ segundos de arco a lo largo del año. Para una fuente muy rápida, la mitad de toda su luz sale en un cono de ángulo $\frac1\gamma$. Ese **efecto faro** da a los sincrotrones sus haces de rayos X y hace que los chorros de algunas galaxias brillen miles de veces más si apuntan hacia nosotros.`]},
{t:'No todo corrimiento es Doppler',p:[
r`Hay tres causas de corrimiento al rojo: el movimiento de la fuente, la **gravedad** ([[F12.08]]) y la **expansión** del espacio. En la última, $1+z$ es el factor en que ha crecido el universo desde que salió la luz. Solo si $z\ll1$ se puede traducir en una velocidad. Las galaxias con $z=10$ no «van» a una velocidad calculada con la fórmula de arriba ([[F16.08]]).`]}]},
formulas:[
{n:'Composición de velocidades',f:r`u=\frac{u'+v}{1+u'v/c^2}`,d:'En la misma dirección.'},
{n:'Doppler, alejamiento',f:r`f=f_0\sqrt{\frac{1-\beta}{1+\beta}}`,d:r`Al acercarse, $\beta\to-\beta$.`},
{n:'Corrimiento al rojo',f:r`1+z=\frac{\lambda}{\lambda_0}=\sqrt{\frac{1+\beta}{1-\beta}}`,d:'Solo por movimiento, en línea recta.'},
{n:'Doppler general',f:r`f=\frac{f_0}{\gamma(1-\beta\cos\theta)}`,d:r`$\theta=0$ si viene hacia nosotros.`}],
ejemplo:{t:'El semáforo en rojo',p:[
r`¿A qué velocidad hay que acercarse a un semáforo rojo, de $650\ud{nm}$, para verlo verde, de $530$? ¿Cuánto cambia ese rojo a $120\ud{km/h}$?`,
{pasos:[
['Cociente',r`$\frac{\lambda}{\lambda_0}=\frac{530}{650}=0,815$, y al cuadrado, $0,665$.`],
['Beta',r`$\frac{1-\beta}{1+\beta}=0,665$, y $\beta=\frac{1-0,665}{1+0,665}=0,201$.`],
['Velocidad',r`$0,201\cdot2,998\cdot10^8=6,03\cdot10^7\ud{m/s}$: $60\,300\ud{km/s}$.`],
['A 120 km/h',r`$\beta=1,11\cdot10^{-7}$. La luz cambia $650\cdot1,11\cdot10^{-7}=7\cdot10^{-5}\ud{nm}$.`]]}],
fin:['La multa por exceso de velocidad sería peor que la del semáforo. A velocidad de coche, el cambio es de una parte en diez millones. Un radar lo mide sin problemas, porque compara la onda que emite con el eco y cuenta las pulsaciones entre las dos.'],
comprueba:[['(530/650)^2',0.6649,''],['(1-0.6649)/(1+0.6649)',0.2013,''],['0.2013*2.998e8[m/s]/1e7',6.035,'m/s'],['650[nm]*(120/3.6)/2.998e8*1e6',72.3,'nm'],['1.8/1.81',0.9945,''],['2*0.1/(1+0.01)',0.198,'']]},
ejercicios:[
{nivel:'base',p:'Con la regla «sumar y dividir entre 1 más el producto», ¿qué dan 0,2 y 0,2? Usa tres decimales.',calc:'0.4/(1+0.04)',r:0.385,u:'',pista:r`$\frac{0,4}{1,04}$.`,sol:r`$\frac{0,4}{1,04}=0,385$.`},
{nivel:'base',p:'Una luz de 400 nm llega con 480 nm. ¿Cuánto vale z?',calc:'(480-400)/400',r:0.2,u:'',pista:'Lo que ha crecido, partido por lo que era.',sol:r`$\frac{80}{400}=0,2$. Se aleja.`},
{nivel:'intermedio',p:'Una nave a 0,7 c lanza hacia delante una sonda a 0,5 c respecto a ella. ¿A qué velocidad la ve la Tierra, en unidades de c?',calc:'1.2/(1+0.35)',r:0.889,u:'',pista:r`$\frac{u'+v}{1+u'v}$.`,sol:r`$\frac{1,2}{1,35}=0,889$.`},
{nivel:'intermedio',p:'Una fuente se aleja a 0,6 c. ¿Por cuánto se multiplica la longitud de onda que recibes?',calc:'sqrt(1.6/0.4)',r:2,u:'',pista:r`$\sqrt{\frac{1+\beta}{1-\beta}}$.`,sol:r`$\sqrt{\frac{1,6}{0,4}}=2$.`},
{nivel:'carrera',p:'El agua, de índice 1,333, se mueve a 7 m/s a favor de la luz. ¿Cuánto se acelera la luz respecto al agua quieta, en m/s?',calc:'7[m/s]*(1-1/1.333^2)',r:3.06,u:'m/s',pista:r`$v\left(1-\frac{1}{n^2}\right)$.`,sol:r`$7\cdot0,437=3,06\ud{m/s}$, y no $7$. Es lo que midió Fizeau.`},
{nivel:'carrera',p:'Un átomo pasa de través a 0,1 c. ¿Cuánto vale su corrimiento transversal z, en milésimas?',calc:'1000*(1/sqrt(1-0.01)-1)',r:5.04,u:'',pista:r`$z=\gamma-1$.`,sol:r`$\gamma-1=0,00504$: $5,04$ milésimas.`}],
errores:[
['Sumar velocidades cercanas a la de la luz como siempre','El denominador es imprescindible. El resultado nunca supera $c$.'],
['Creer que dos naves no pueden acercarse a 1,8 c para un tercero','Ese número no es la velocidad de nada respecto a nadie. No hay problema.'],
['Usar la fórmula del sonido para la luz','Con la luz no hay medio. Solo cuenta la velocidad relativa.']],
test:[
['base','Dos rayos de luz van en sentidos contrarios. ¿Qué da su suma relativista?',[r`$2c$`,r`$c$`,'Cero'],1,r`$\frac{2}{1+1}=1$.`],
['base','¿De qué color tira la luz de algo que se aleja?',['Al rojo','Al azul','No cambia'],0,'Ondas más separadas.'],
['base','¿Qué indica que casi todas las galaxias lejanas se vean más rojas?',['Que están frías','Que son viejas','Que se alejan'],2,'El universo crece.'],
['intermedio','¿Qué midió Fizeau?',['El color del agua','La rotación de la Tierra','La luz en agua en movimiento'],2,'Con un resultado que nadie entendía del todo.'],
['intermedio','¿En qué se diferencia el Doppler de la luz del del sonido?',['En que solo cuenta la velocidad relativa','En que no cambia la frecuencia','En que solo ocurre al alejarse'],0,'No hay medio.'],
['intermedio',r`A velocidades pequeñas, ¿cuánto vale $z$?`,['Cero siempre','Más o menos β','Más o menos β²'],1,'Por eso el corrimiento da la velocidad.'],
['carrera','¿Qué causa el Doppler transversal?',['La aberración','La dilatación del tiempo','El medio'],1,r`$f=\frac{f_0}{\gamma}$.`],
['carrera','¿Qué magnitud se suma sin más en velocidades paralelas?',['La rapidez','El factor gamma','La energía'],0,r`$\operatorname{tgh}\eta=\beta$.`],
['carrera','¿Qué significa $1+z$ en cosmología?',['La velocidad en unidades de c','La temperatura de la galaxia','Cuánto ha crecido el universo desde que salió la luz'],2,'No es un Doppler corriente.']],
resumen:[r`$u=\frac{u'+v}{1+u'v/c^2}$: nunca se pasa de $c$.`,'La luz se corre al azul si la fuente se acerca y al rojo si se aleja.','Solo importa la velocidad relativa, porque la luz no necesita medio.','También hay corrimientos al rojo por gravedad y por la expansión del universo.'],
fuentes:[['OpenStax · Física universitaria, 5.6 Transformación relativista de la velocidad',OS+'5-6-transformacion-relativista-de-la-velocidad'],['OpenStax · Física universitaria, 5.7 Efecto Doppler para la luz',OS+'5-7-efecto-doppler-para-la-luz'],['Wikipedia · Efecto Doppler relativista',wiki('Efecto_Doppler_relativista')]]
})

ampliar('F12.06',{
minutos:55,
pregunta:'¿Cuánta energía hay en un gramo de cualquier cosa?',
clave:r`La de una bomba como la de Nagasaki: $90$ billones de julios. La **masa es energía** en reposo, $E=mc^2$. Casi siempre está encerrada, y solo sale una pizca: una parte en diez mil millones al quemar gasolina, una parte en mil en una central nuclear. Y al empujar algo que ya va casi a la velocidad de la luz, gana energía, pero apenas velocidad.`,
objetivos:['Usar el momento y la energía relativistas.','Aplicar la relación entre energía, momento y masa.','Interpretar la equivalencia entre masa y energía.','Calcular con unidades de electronvoltios.'],
requiere:['F12.02','F04.08'],
abre:['F12.07','F15.01','F15.05','F16.03'],
matematicas:[
{t:'Electronvoltios para todo',p:[
r`Un **electronvoltio**, $1,602\cdot10^{-19}\ud{J}$, es la energía que gana un electrón con $1\ud{V}$. La masa se da en $\ud{MeV}/c^2$: $0,511$ el electrón, $938,3$ el protón. El momento, en $\ud{MeV}/c$. Con esas unidades, las $c$ desaparecen de las cuentas.`]},
{nivel:'intermedio',t:'Un triángulo rectángulo',p:[
r`$E^2=(pc)^2+(mc^2)^2$ es Pitágoras. Un cateto es $mc^2$, el otro $pc$ y la hipotenusa, $E$. Con $mc^2=3$ y $pc=4$, $E=5$, y la energía cinética es $5-3=2$.`]}],
niveles:{
base:[
{t:'La velocidad tiene un tope; la energía, no',p:[
'Empuja un carrito sin rozamiento, siempre con la misma fuerza. Según Newton, su velocidad crece sin fin. En realidad, cuando va cerca de la velocidad de la luz, el empujón sirve para darle más energía, pero casi nada más de velocidad.',
{tabla:{cab:['Energía que le das a un electrón','Velocidad'],filas:[['Como en un tubo de televisión antiguo, 20 000 eV','27 % de c'],['1 millón de eV','94 % de c'],['10 millones de eV','99,9 % de c'],['50 000 millones de eV','99,999 999 995 % de c']]}},
'Por eso nada con masa alcanza la velocidad de la luz: haría falta una energía infinita. Y al revés: lo que no tiene masa, como la luz, **siempre** va a esa velocidad.']},
{t:'La masa es energía',p:[
r`$E=mc^2$ dice que una cosa quieta ya tiene energía, por el hecho de tener masa. Como $c^2$ es un número descomunal, un poco de masa es muchísima energía.`,
{tabla:{cab:['Proceso','Parte de la masa que se convierte'],filas:[['Quemar gasolina','Una diezmilmillonésima'],['Fisión del uranio','Una milésima'],['Fusión del hidrógeno, como en el Sol','Siete milésimas'],['Materia con antimateria','Toda']]}},
'El Sol pierde más de cuatro millones de toneladas de masa por segundo, convertidas en luz. Y aun así, en toda su vida no perderá ni una milésima.',
'También vale al revés. Un muelle comprimido pesa más que suelto. Una taza de café caliente pesa más que fría. La diferencia es demasiado pequeña para una balanza, pero en los núcleos atómicos se mide sin problemas.']}],
intermedio:[
{t:'Las fórmulas',p:[
{f:r`\vec p=\gamma m\vec v\qquad\qquad E=\gamma mc^2\qquad\qquad E_c=(\gamma-1)\,mc^2`},
{f:r`E^2=(pc)^2+(mc^2)^2\qquad\qquad\beta=\frac{pc}{E}`},
r`$m$ es la masa, un número fijo para cada partícula. Hay libros antiguos que hablan de una «masa que crece con la velocidad», $\gamma m$. Hoy no se usa: lo que crece son la energía y el momento.`,
r`A baja velocidad, $\gamma-1\approx\frac{v^2}{2c^2}$, y $E_c\approx\frac12mv^2$. Para una partícula **sin masa**, $E=pc$: la luz tiene momento y empuja.`,
{figura:grafica({x:[0,1],y:[0,3],ejeX:'velocidad / c',ejeY:'energía cinética / mc²',titulo:'Energía cinética de Newton y de Einstein',series:[{puntos:Array.from({length:400},(_,i)=>i/400*.9683).map(b=>[b,1/Math.sqrt(1-b*b)-1]),nombre:'Einstein'},{f:b=>b*b/2,nombre:'Newton',raya:true},{puntos:[[1,0],[1,3]],color:'var(--gris)',raya:true}]}),pie:'Coinciden hasta un 30 % de la velocidad de la luz. Después, la de Einstein se dispara.'}]},
{t:'Qué se conserva',p:[
r`La energía **total** y el momento se conservan en todos los choques. La **masa**, no. Cuando un núcleo se parte, la suma de las masas de los trozos es menor, y la diferencia $\Delta m\,c^2$ aparece como energía cinética.`,
r`Y la masa de un sistema no es la suma de sus partes. Un protón tiene $938\ud{MeV}/c^2$, y sus tres quarks suman unos $9$. El otro $99\ud{\%}$ es la energía de los campos y del movimiento de dentro. Casi toda tu masa es energía de ese tipo ([[F15.09]]).`]}],
carrera:[
{t:'De dónde salen',p:[
r`Con $\vec p=m\vec v$, el momento conservado en un sistema no lo sería en otro, porque las velocidades no se transforman sumando. Si se define con el **tiempo propio**, $\vec p=m\frac{\dd\vec x}{\dd\tau}=\gamma m\vec v$, se transforma como la posición, y se conserva para todos. La segunda ley sigue siendo $\vec F=\frac{\dd\vec p}{\dd t}$.`,
r`El trabajo hecho desde el reposo es $\int\vec F\cdot\dd\vec x=\int v\,\dd p$. Con $\dd p=\gamma^3m\,\dd v$,`,
{f:r`E_c=\int_0^v\gamma^3mv\,\dd v=\gamma mc^2-mc^2`},
r`Para una fuerza en la dirección del movimiento, $a=\frac{F}{\gamma^3m}$. Para una perpendicular, $a=\frac{F}{\gamma m}$. Por eso la fuerza y la aceleración ya no son siempre paralelas, y no tiene sentido una «masa relativista» única.`]},
{t:'Masa invariante',p:[
r`Para un conjunto de partículas,`,
{f:r`M^2c^4=\Big(\sum E_i\Big)^2-\Big(\sum\vec p_i\,c\Big)^2`},
r`es igual para todos los observadores. Es la energía en el sistema del centro de masas. Así se descubren partículas que viven demasiado poco para verse: se miden sus productos y se calcula $M$. El bosón de Higgs apareció en $2012$ como un exceso de parejas de fotones con $M\approx125\ud{GeV}/c^2$.`,
r`Dos fotones sueltos no tienen masa, pero una **pareja** que no vaya en la misma dirección, sí. Un fotón solo no puede convertirse en un electrón y un positrón en el vacío: $M=0$ no puede dar $M\ge2m_e$. Necesita un núcleo cerca que se lleve momento.`]},
{t:'Límite ultrarrelativista',p:[
r`Si $E\gg mc^2$, $E\approx pc$ y $1-\beta\approx\frac{1}{2\gamma^2}$. Un **neutrino** de unos MeV tiene $\gamma$ de más de un millón. Los de la supernova de $1987$, a $168\,000$ años luz, llegaron unas tres horas antes que la luz visible, no por ser más rápidos, sino porque la luz tardó en salir de la estrella. Esa coincidencia limita su diferencia de velocidad con la luz a unas pocas partes en mil millones.`]}]},
formulas:[
{n:'Momento',f:r`p=\gamma mv`,d:'Crece sin límite al acercarse a c.'},
{n:'Energía total',f:r`E=\gamma mc^2`,d:r`En reposo, $mc^2$.`},
{n:'Energía cinética',f:r`E_c=(\gamma-1)mc^2`,d:r`A baja velocidad, $\frac12mv^2$.`},
{n:'Energía, momento y masa',f:r`E^2=(pc)^2+(mc^2)^2`,d:r`Sin masa, $E=pc$.`},
{n:'Masa invariante',f:r`M^2c^4=E_{\text{total}}^2-(p_{\text{total}}c)^2`,d:'Igual para todos los observadores.'}],
ejemplo:{t:'Un protón del gran colisionador',p:[
r`Un protón, de $938,3\ud{MeV}/c^2$, tiene $6,80\ud{TeV}$ de energía. ¿Cuánto vale $\gamma$? ¿Cuántos metros por segundo le faltan para ir a la velocidad de la luz? ¿Qué energía lleva un haz de $3,2\cdot10^{14}$ protones?`,
{pasos:[
['Gamma',r`$\frac{6,80\cdot10^6}{938,3}=7247$.`],
['Lo que falta',r`$1-\beta\approx\frac{1}{2\gamma^2}=9,52\cdot10^{-9}$.`],
['En velocidad',r`$9,52\cdot10^{-9}\cdot2,998\cdot10^8=2,85\ud{m/s}$.`],
['El haz',r`$6,80\cdot10^{12}\cdot1,602\cdot10^{-19}=1,09\cdot10^{-6}\ud{J}$ por protón. En total, $3,49\cdot10^8\ud{J}$.`]]}],
fin:['Una luz iría solo 3 metros por segundo más deprisa que ese protón: el paso de alguien que corre. Cada protón lleva la energía de un mosquito en vuelo. Todos juntos, la de un tren de 400 toneladas a 150 por hora, en un haz más fino que un pelo.'],
comprueba:[['6.8[TeV]/(938.3[MeV])',7247,''],['2.998e8[m/s]/(2*7247^2)',2.854,'m/s'],['3.2e14*6.8[TeV]',348.6,'MJ'],['0.5*4e5[kg]*(150/3.6)^2*1[m^2/s^2]',347,'MJ'],['1e-3[kg]*(2.998e8[m/s])^2/1e13',8.99,'J'],['3.828e26[W]/(2.998e8[m/s])^2/1e9',4.259,'kg/s'],['sqrt(1-1/(1+20/511)^2)',0.2719,'']]},
ejercicios:[
{nivel:'base',p:'Si 1 g equivale a 90 billones de julios, ¿cuántos gramos equivalen a 450 billones?',calc:'450/90',r:5,u:'',pista:'Divide.',sol:r`$\frac{450}{90}=5$ gramos.`},
{nivel:'base',p:'En una reacción desaparecen 2 unidades de masa de cada 1000. ¿Cuántos gramos desaparecen de 500 g?',calc:'500*2/1000',r:1,u:'',pista:'Dos milésimas de 500.',sol:r`$500\cdot\frac{2}{1000}=1$ gramo.`},
{nivel:'intermedio',p:'¿Qué energía cinética tiene un electrón (0,511 MeV) con γ = 3, en MeV?',calc:'2*0.511',r:1.022,u:'',pista:r`$(\gamma-1)mc^2$.`,sol:r`$2\cdot0,511=1,022\ud{MeV}$.`},
{nivel:'intermedio',p:'Una partícula tiene mc² = 140 MeV y pc = 480 MeV. ¿Cuánta energía total tiene, en MeV?',calc:'sqrt(140^2+480^2)',r:500,u:'',pista:'Pitágoras.',sol:r`$\sqrt{140^2+480^2}=500\ud{MeV}$.`},
{nivel:'carrera',p:'Un pión en reposo (139,6 MeV) se parte en un muón (105,7 MeV) y un neutrino sin masa. ¿Qué energía tiene el neutrino, en MeV?',calc:'(139.6^2-105.7^2)/(2*139.6)',r:29.8,u:'',pista:r`$E_\nu=p c$ y $E_\mu=\sqrt{p^2c^2+m_\mu^2c^4}$ suman $m_\pi c^2$.`,sol:r`$E_\nu=\frac{m_\pi^2-m_\mu^2}{2m_\pi}c^2=\frac{19\,488-11\,172}{279,2}=29,8\ud{MeV}$.`},
{nivel:'carrera',p:'Dos fotones de 60 y 80 MeV salen formando 90 grados. ¿Qué masa invariante tienen, en MeV/c²?',calc:'sqrt((60+80)^2-(60^2+80^2))',r:98,u:'',pista:r`$M^2=(E_1+E_2)^2-|\vec p_1+\vec p_2|^2$.`,sol:r`$\sqrt{140^2-100^2}=98,0\ud{MeV}/c^2$.`}],
errores:[
[r`Usar $\frac12mv^2$ cerca de la velocidad de la luz`,r`La energía cinética es $(\gamma-1)mc^2$. Cambiar $m$ por $\gamma m$ en la de Newton tampoco vale.`],
['Decir que un cuerpo rápido tiene más masa','La masa no cambia. Crecen su energía y su momento.'],
['Creer que solo lo nuclear convierte masa en energía','Una cerilla también. La parte convertida es demasiado pequeña para notarla.']],
test:[
['base','¿Por qué nada con masa llega a la velocidad de la luz?',['Porque se rompería','Porque haría falta una energía infinita','Porque el aire lo frena'],1,'Cada empujón da menos velocidad.'],
['base','¿Qué pesa más?',['Un muelle comprimido','El mismo muelle suelto','Pesan exactamente igual'],0,'Por muy poco: tiene más energía.'],
['base','¿De dónde sale la energía del Sol?',['De quemarse, como el carbón','De girar','De perder un poco de masa'],2,'Fusión nuclear.'],
['intermedio','¿Qué se conserva siempre en un choque relativista?',['La suma de las masas','La energía cinética','La energía total y el momento'],2,'La masa puede cambiar.'],
['intermedio','¿Qué momento tiene un fotón?',['Ninguno, porque no tiene masa',r`$\frac Ec$`,r`$mc$`],1,r`$E=pc$.`],
['intermedio','¿De dónde viene casi toda la masa de un protón?',['De la energía de los quarks y sus campos','De la masa de los quarks','De los electrones'],0,'Un 99 %.'],
['carrera','¿Por qué no puede un fotón solo crear un par electrón-positrón en el vacío?',['Porque no tiene carga','Porque su masa invariante es cero','Porque va demasiado deprisa'],1,'No se conservarían a la vez energía y momento.'],
['carrera',r`Si $\gamma\gg1$, ¿cuánto vale $1-\beta$?`,[r`$\frac1\gamma$`,r`$\gamma$`,r`$\frac{1}{2\gamma^2}$`],2,'Muy poco.'],
['carrera','¿Cómo se identifica una partícula que vive un instante?',['Por la masa invariante de sus productos','Pesándola','Por su color'],0,'Así apareció el bosón de Higgs.']],
resumen:[r`$p=\gamma mv$ y $E=\gamma mc^2$.`,r`$E^2=(pc)^2+(mc^2)^2$. Sin masa, $E=pc$.`,'La masa es una forma de energía, y se convierte en otras.','Cerca de la velocidad de la luz se gana energía, no velocidad.'],
fuentes:[['OpenStax · Física universitaria, 5.9 Energía relativista',OS+'5-9-energia-relativista'],['OpenStax · Física universitaria, 5.8 Momento relativista',OS+'5-8-momento-relativista'],['Wikipedia · Equivalencia entre masa y energía',wiki('Equivalencia_entre_masa_y_energ%C3%ADa')]]
})

ampliar('F12.07',{
minutos:55,
pregunta:'¿Es el magnetismo solo electricidad vista en movimiento?',
clave:r`En buena parte, sí. Un campo que para ti es solo eléctrico, para quien pasa a tu lado es eléctrico **y** magnético. Son dos caras de lo mismo, como lo son el espacio y el tiempo, o la energía y el momento. Los **cuadrivectores** juntan esas parejas y hacen que las cuentas de relatividad quepan en dos líneas.`,
objetivos:['Manejar cuadrivectores y sus productos.','Calcular energías umbral.','Transformar campos eléctricos y magnéticos.','Reconocer los invariantes del campo.'],
requiere:['F12.06','F11.12'],
abre:['F12.09','F15.08'],
matematicas:[
{t:'La sombra de un palo',p:[
r`Un palo de $5$ metros hace una sombra de $3$ en una pared y de $4$ en el suelo. Al girarlo, las sombras cambian, pero $3^2+4^2=5^2$ no. Las sombras dependen de cómo mires. El palo, no.`]},
{nivel:'intermedio',t:'El producto con un signo cambiado',p:[
r`Un cuadrivector tiene una parte temporal y tres espaciales: $A=(A^0,\vec A)$. El producto de dos es $A\cdot B=A^0B^0-\vec A\cdot\vec B$. Con $A=(5,3,0,0)$, $A\cdot A=25-9=16$. Da lo mismo en todos los sistemas inerciales.`]}],
niveles:{
base:[
{t:'Parejas que van juntas',p:[
'Ya hemos visto que tiempo y espacio se mezclan al cambiar de observador. Les pasa también a otras parejas:',
{tabla:{cab:['Parte «temporal»','Parte «espacial»','Lo que no cambia'],filas:[['Tiempo','Posición','El intervalo'],['Energía','Momento','La masa'],['Densidad de carga','Corriente eléctrica','La densidad de carga en reposo'],['Frecuencia de una onda','Dirección y longitud de onda','Cero, si es luz']]}},
'Son como el alto y el ancho de un objeto según desde dónde lo mires. Si giras la cabeza, cambian los dos, pero el objeto es el mismo. Aquí, «girar la cabeza» es cambiar de velocidad.']},
{t:'Un imán que es electricidad',p:[
'Un cable con corriente tiene tantas cargas positivas como negativas, y por eso no atrae a una carga quieta a su lado. Pero si esa carga **se mueve** junto al cable, nota una fuerza. Decimos que es magnética.',
'Ponte en el lugar de la carga. Tú estás quieto, y ves moverse el cable. Las cargas positivas y las negativas del cable van a velocidades distintas, y se **contraen** distinto. Ya no se compensan, y el cable aparece cargado. La fuerza que notas es eléctrica, sin más.',
'Lo asombroso es que los electrones de un cable van despacísimo, menos de un milímetro por segundo. La contracción es ridícula. Pero hay tantísimos que la diferencia mueve motores. Cada vez que usas un imán, estás viendo la relatividad.']}],
intermedio:[
{t:'Energía y momento en un solo objeto',p:[
{f:r`P=\left(\frac Ec,\;\vec p\right)\qquad\qquad P\cdot P=\frac{E^2}{c^2}-p^2=m^2c^2`},
r`En un choque, el cuadrimomento total se conserva, y su cuadrado es el mismo para todos. El truco: se calcula **antes** en el laboratorio y **después** en el sistema del centro de masas, donde todo es más fácil.`,
r`**Energía umbral.** Un protón choca con otro quieto. ¿Qué energía hace falta para crear un protón y un antiprotón más? Al final, como poco, hay cuatro partículas de masa $m$ quietas en el centro de masas: $(P_1+P_2)^2=(4mc)^2$. Al desarrollar, $2m^2c^2+2Em=16m^2c^2$, y $E=7mc^2$. Descontada la masa, hay que dar $6mc^2=5,6\ud{GeV}$, no $1,9$. Para eso se construyó el Bevatrón, que encontró el antiprotón en $1955$.`]},
{t:'Cómo cambian los campos',p:[
r`Para un observador que se mueve con velocidad $\vec v$:`,
{f:r`\vec E'_\parallel=\vec E_\parallel\qquad\vec E'_\perp=\gamma\left(\vec E+\vec v\times\vec B\right)_\perp`},
{f:r`\vec B'_\parallel=\vec B_\parallel\qquad\vec B'_\perp=\gamma\left(\vec B-\frac{\vec v\times\vec E}{c^2}\right)_\perp`},
r`Un imán y una espira que se acercan dan corriente. Si se mueve la espira, la explicación es la fuerza magnética sobre sus cargas. Si se mueve el imán, un campo eléctrico inducido. Dos explicaciones para un solo hecho. Einstein empieza con esa asimetría su artículo de $1905$.`,
r`Hay dos cantidades que no cambian: $\vec E\cdot\vec B$ y $E^2-c^2B^2$. Si en un sistema solo hay campo eléctrico, en ningún otro habrá solo magnético.`]}],
carrera:[
{t:'Notación de índices',p:[
r`Con la métrica $\eta_{\mu\nu}=\operatorname{diag}(1,-1,-1,-1)$, $A\cdot B=\eta_{\mu\nu}A^\mu B^\nu=A_\mu B^\mu$. Se suma en los índices repetidos. Una ecuación entre tensores con los índices libres iguales a los dos lados, si vale en un sistema, vale en todos. Es lo que se llama ser **covariante**.`,
r`La cuadrivelocidad es $U^\mu=\frac{\dd x^\mu}{\dd\tau}=\gamma(c,\vec v)$, y su cuadrado, $c^2$. Derivando, la cuadriaceleración es perpendicular a ella: $U\cdot A=0$.`]},
{t:'El tensor del campo',p:[
r`Los potenciales forman $A^\mu=\left(\frac\phi c,\vec A\right)$, y las cargas y corrientes, $J^\mu=(c\rho,\vec J)$. El campo es un tensor antisimétrico:`,
{f:r`F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu=\begin{pmatrix}0&-E_x/c&-E_y/c&-E_z/c\\E_x/c&0&-B_z&B_y\\E_y/c&B_z&0&-B_x\\E_z/c&-B_y&B_x&0\end{pmatrix}`},
r`Las cuatro ecuaciones de Maxwell se quedan en dos, y la fuerza de Lorentz, en una:`,
{f:r`\partial_\mu F^{\mu\nu}=\mu_0J^\nu\qquad\partial_{[\lambda}F_{\mu\nu]}=0\qquad\frac{\dd P^\mu}{\dd\tau}=qF^{\mu\nu}U_\nu`},
r`Como $F$ es antisimétrico, $\partial_\nu\partial_\mu F^{\mu\nu}=0$, y la conservación de la carga, $\partial_\nu J^\nu=0$, sale sin pedirla. Los dos invariantes son $F_{\mu\nu}F^{\mu\nu}=2\left(B^2-\frac{E^2}{c^2}\right)$ y uno proporcional a $\vec E\cdot\vec B$.`]},
{t:'El efecto Compton en tres líneas',p:[
r`Un fotón $K$ choca con un electrón quieto $P$ y sale $K'$. De $P+K-K'=P'$, al elevar al cuadrado con $K^2=K'^2=0$ y $P^2=P'^2=m^2c^2$: $P\cdot K-P\cdot K'-K\cdot K'=0$. Con $K=\frac{h}{\lambda}(1,\hat n)$,`,
{f:r`\lambda'-\lambda=\frac{h}{mc}\,(1-\cos\theta)`},
r`Sin cuadrivectores, son dos páginas de álgebra. La misma técnica da el límite de los rayos cósmicos: por encima de unos $5\cdot10^{19}\ud{eV}$, un protón tiene energía de sobra para crear piones al chocar con los fotones del fondo de microondas, y pierde energía por el camino. Es el corte **GZK**.`]}]},
formulas:[
{n:'Cuadrimomento',f:r`P=\left(\frac Ec,\vec p\right)\qquad P\cdot P=m^2c^2`,d:'Su suma se conserva en todos los choques.'},
{n:'Producto invariante',f:r`A\cdot B=A^0B^0-\vec A\cdot\vec B`,d:'Igual en todos los sistemas inerciales.'},
{n:'Campos transversales',f:r`\vec E'_\perp=\gamma(\vec E+\vec v\times\vec B)_\perp`,d:r`La parte paralela a $\vec v$ no cambia.`},
{n:'Invariantes del campo',f:r`\vec E\cdot\vec B\qquad E^2-c^2B^2`,d:'En una onda de luz, los dos son cero.'},
{n:'Dispersión de Compton',f:r`\lambda'-\lambda=\frac{h}{mc}(1-\cos\theta)`,d:r`$\frac{h}{m_ec}=2,426\ud{pm}$.`}],
ejemplo:{t:'Chocar de frente o contra algo quieto',p:[
r`Se dispone de protones de $6800\ud{GeV}$, con $mc^2=0,938\ud{GeV}$. ¿Qué energía hay disponible en el centro de masas si chocan dos de frente? ¿Y si uno choca contra un protón quieto? ¿Qué energía haría falta con blanco fijo para igualar el choque de frente?`,
{pasos:[
['De frente',r`El momento total es cero: $2\cdot6800=13\,600\ud{GeV}$.`],
['Blanco fijo',r`$Mc^2=\sqrt{2m^2c^4+2Emc^2}=\sqrt{1,76+12\,757}=113\ud{GeV}$.`],
['Para igualar',r`$E=\frac{13\,600^2}{2\cdot0,938}=9,86\cdot10^7\ud{GeV}$: cien mil TeV.`]]}],
fin:['De frente se aprovecha toda la energía. Contra un blanco fijo, casi toda se va en que los restos sigan hacia delante. Por eso los grandes aceleradores hacen chocar dos haces, aunque acertar sea muchísimo más difícil.'],
comprueba:[['sqrt(2*0.938^2+2*6800*0.938)',112.95,''],['13600^2/(2*0.938)/1e7',9.86,''],['6*0.93827',5.63,''],['6.626e-34[J*s]/(9.109e-31[kg]*2.998e8[m/s])',2.426,'pm']]},
ejercicios:[
{nivel:'base',p:'Un palo proyecta sombras de 6 m y 8 m en dos paredes perpendiculares. ¿Cuánto mide?',calc:'sqrt((6[m])^2+(8[m])^2)',r:10,u:'m',pista:'Pitágoras.',sol:r`$\sqrt{36+64}=10\ud{m}$.`},
{nivel:'base',p:'Dos coches iguales chocan de frente con 300 kJ cada uno y quedan parados. ¿Cuánta energía se gasta en aplastarlos, en kJ?',calc:'300+300',r:600,u:'',pista:'Se aprovecha toda.',sol:r`$300+300=600\ud{kJ}$. Contra uno parado, la mitad de la energía se quedaría en movimiento.`},
{nivel:'intermedio',p:'Para A = (7, 2, 3, 0), ¿cuánto vale A · A?',calc:'49-4-9',r:36,u:'',pista:'Resta las partes espaciales al cuadrado.',sol:r`$49-4-9=36$.`},
{nivel:'intermedio',p:'En el laboratorio solo hay un campo magnético de 0,5 T. ¿Qué campo eléctrico nota una carga que lo cruza perpendicularmente a 300 m/s?',calc:'300[m/s]*0.5[T]',r:150,u:'V/m',pista:r`$\gamma vB$, con $\gamma\approx1$.`,sol:r`$300\cdot0,5=150\ud{V/m}$.`},
{nivel:'carrera',p:'Un fotón de 20 pm rebota hacia atrás en un electrón quieto. ¿Qué longitud de onda tiene después?',calc:'20[pm]+2*2.426[pm]',r:24.85,u:'pm',pista:r`$1-\cos180^\circ=2$.`,sol:r`$20+2\cdot2,426=24,85\ud{pm}$.`},
{nivel:'carrera',p:'¿Qué energía cinética mínima necesita un protón contra otro quieto para crear un pión neutro (135 MeV)? Usa 938,3 MeV para el protón. En MeV.',calc:'((2*938.3+135)^2-4*938.3^2)/(2*938.3)',r:279.7,u:'',pista:r`$2m^2+2Em=(2m+m_\pi)^2$, con $E=E_c+m$.`,sol:r`$E_c=2m_\pi+\frac{m_\pi^2}{2m}=270+9,7=279,7\ud{MeV}$, más del doble de la masa del pión.`}],
errores:[
['Sumar los cuadrados en lugar de restarlos',r`$P\cdot P=\frac{E^2}{c^2}-p^2$. El signo menos es lo que hace que el resultado sea invariante.`],
['Creer que el campo magnético no existe','Hay campos, como los de una onda o dos hilos, en los que ningún observador ve solo campo eléctrico. Son dos partes de un mismo objeto.'],
['Calcular el umbral con solo la masa nueva','Parte de la energía se queda en el movimiento del conjunto, que no puede pararse.']],
test:[
['base','¿Qué pareja va junta en relatividad?',['Energía y momento','Masa y color','Carga y temperatura'],0,'Como tiempo y espacio.'],
['base','Una carga se mueve junto a un cable con corriente. ¿Qué ve ella?',['Un cable neutro','Un cable que brilla','Un cable con carga'],2,'Por la contracción distinta de sus cargas.'],
['base','¿Por qué chocan dos haces de frente en los grandes aceleradores?',['Para que no se escapen','Para aprovechar toda la energía','Para ahorrar sitio'],1,'Contra un blanco quieto se pierde casi toda.'],
['intermedio',r`¿Cuánto vale $P\cdot P$ para un fotón?`,[r`$\frac{E^2}{c^2}$`,'Cero','Depende del sistema'],1,'No tiene masa.'],
['intermedio','¿Qué componente del campo no cambia?',['La perpendicular al movimiento','Ninguna','La paralela al movimiento'],2,'Tanto en E como en B.'],
['intermedio',r`Si $\vec E=0$ en un sistema y $\vec B\ne0$, ¿puede ser $\vec B=0$ en otro?`,['No','Sí, yendo deprisa','Solo a la velocidad de la luz'],0,r`$E^2-c^2B^2$ es negativo para todos.`],
['carrera','¿Qué ventaja tiene una ecuación covariante?',['Que no tiene derivadas','Que no depende de c','Que si vale en un sistema, vale en todos'],2,'Por eso se escriben con índices.'],
['carrera',r`¿De dónde sale la conservación de la carga en $\partial_\mu F^{\mu\nu}=\mu_0J^\nu$?`,['De que F es antisimétrico','De que la carga es entera','De la fuerza de Lorentz'],0,'La doble derivada se anula.'],
['carrera','¿Qué es el corte GZK?',['Un tipo de acelerador','Un límite a la energía de los rayos cósmicos lejanos','Un defecto de los detectores'],1,'Por los fotones del fondo de microondas.']],
resumen:['Un cuadrivector junta una parte temporal y una espacial que se mezclan al cambiar de sistema.',r`El producto $A^0B^0-\vec A\cdot\vec B$ es igual para todos.`,'Los campos eléctrico y magnético son partes de un solo tensor.','Las energías umbral y el efecto Compton salen en pocas líneas.'],
fuentes:[['Wikipedia · Cuadrivector',wiki('Cuadrivector')],['Wikipedia · Tensor de campo electromagnético',wiki('Tensor_de_campo_electromagn%C3%A9tico')],TONG,['OpenStax · Física universitaria, 6.3 El efecto Compton',OS+'6-3-el-efecto-compton']]
})

ampliar('F12.08',{
minutos:45,
pregunta:'¿Por qué flotan los astronautas, si allí arriba casi hay la misma gravedad?',
clave:r`Porque están **cayendo**, ellos y la nave, igual de deprisa. Quien cae no siente su peso. Einstein lo llamó «la idea más feliz de mi vida»: caer es lo natural, y el peso que sientes es el suelo empujándote hacia arriba. De ahí se deduce que la gravedad curva la luz y frena los relojes.`,
objetivos:['Enunciar el principio de equivalencia.','Distinguir caída libre y peso aparente.','Calcular el corrimiento al rojo gravitacional.','Reconocer las fuerzas de marea como el signo real de la gravedad.'],
requiere:['F12.02','F03.05','F03.10'],
abre:['F12.09','F12.10'],
matematicas:[
{t:'Porcentajes minúsculos',p:[
r`Un reloj que gana $10^{-16}$ por metro de altura adelanta $3$ nanosegundos en un año si está un metro más alto. $10^{-16}\cdot3,16\cdot10^7\ud{s}=3\cdot10^{-9}\ud{s}$.`]},
{nivel:'intermedio',t:'El potencial gravitatorio',p:[
r`$\Phi$ es la energía potencial por kilo. Cerca del suelo, $\Delta\Phi=gh$. Lejos, $\Phi=-\frac{GM}{r}$. Dividido entre $c^2$ es un número sin unidades que mide lo intensa que es la gravedad: $7\cdot10^{-10}$ en la superficie de la Tierra y $2\cdot10^{-6}$ en la del Sol.`]}],
niveles:{
base:[
{t:'El ascensor de Einstein',p:[
'Estás en una caja sin ventanas. Sueltas una llave y cae. ¿Estás en la Tierra, o en una nave lejos de todo que **acelera** hacia arriba? No hay manera de saberlo. En la nave, es el suelo el que sube hacia la llave, y todo parece igual.',
'Ahora, sueltas la llave y se queda flotando a tu lado. ¿Estás en el espacio lejano o dentro de un ascensor al que le han cortado el cable? Tampoco puedes saberlo, al menos hasta el final.',
{figura:esquema({alto:235,titulo:'Una caja en la Tierra y otra en una nave que acelera',piezas:[['trazo','M90 30h130v150h-130z',{color:'var(--tinta)'}],['linea',30,182,280,182,{color:'var(--gris)',grosor:5}],['circulo',155,70,8,{color:'var(--c1)',relleno:'var(--c1)'}],['flecha',155,85,155,150,'',{color:'var(--c1)'}],['texto',155,212,'quieta en la Tierra'],['trazo','M340 30h130v150h-130z',{color:'var(--tinta)'}],['circulo',405,70,8,{color:'var(--c1)',relleno:'var(--c1)'}],['flecha',405,85,405,150,'',{color:'var(--c1)'}],['flecha',500,170,500,50,'',{color:'var(--c2)'}],['texto',405,212,'acelerando en el vacío']]}),pie:'Dentro de la caja, los dos casos son idénticos.'},
'Por eso flotan los astronautas. A 400 kilómetros de altura, la gravedad es un 11 % menor que aquí, nada más. Pero la nave cae alrededor de la Tierra, y ellos con ella.']},
{t:'Luz que cae y relojes que se frenan',p:[
'Si una caja que acelera y la gravedad son lo mismo, también para la luz. En la nave que acelera, un rayo que entra por una pared llega a la otra un poco más abajo, porque el suelo ha subido. Conclusión: la gravedad **desvía** la luz.',
'Y hay otra consecuencia más rara. Un reloj en el sótano va **más lento** que otro en la azotea. Tu cabeza envejece más deprisa que tus pies. En toda la vida, la diferencia es de una millonésima de segundo, o menos. Pero los relojes modernos la notan con subirlos un centímetro, y los satélites de navegación tienen que tenerla en cuenta.']}],
intermedio:[
{t:'Dos masas iguales',p:[
r`La masa **inercial** dice cuánto cuesta acelerar algo: $F=m_ia$. La **gravitatoria**, cuánto lo atrae la Tierra: $F=m_gg$. Que todo caiga igual exige que sean proporcionales. Para Newton es una coincidencia. Para Einstein, la pista de que la gravedad no es una fuerza como las demás.`,
r`Se ha comprobado con muchísima precisión. Eötvös llegó a una parte en $10^8$ hacia $1900$. El satélite MICROSCOPE, en $2022$, a unas partes en $10^{15}$, comparando titanio y platino en caída libre.`,
r`**Principio de equivalencia.** En un laboratorio pequeño en caída libre y durante un rato corto, todas las leyes de la física son las de la relatividad especial.`]},
{t:'El corrimiento gravitacional',p:[
r`Un fotón sube una altura $h$ y llega con menos frecuencia:`,
{f:r`\frac{\Delta f}{f}=-\frac{gh}{c^2}\qquad\qquad\frac{\Delta\tau}{\tau}=\frac{\Delta\Phi}{c^2}`},
r`En la Tierra son $1,1\cdot10^{-16}$ por metro. **Pound y Rebka** lo midieron en $1960$ en una torre de $22,5\ud{m}$ de Harvard. Hoy los relojes ópticos lo ven con diferencias de altura de un **milímetro**, y se empiezan a usar para medir altitudes.`]}],
carrera:[
{t:'La deducción',p:[
r`Un laboratorio en caída libre se suelta cuando el fotón sale del suelo. Dentro de él no hay gravedad, y la frecuencia no cambia. El detector está a una altura $h$, y el fotón tarda $\frac hc$. Para entonces el laboratorio cae a $v=\frac{gh}{c}$, de modo que, visto desde él, el detector se aleja del fotón a esa velocidad. El detector ve un Doppler al rojo de $\frac vc=\frac{gh}{c^2}$.`,
r`Otro argumento, con energías. Si la frecuencia no bajara al subir, se podría construir un móvil perpetuo: dejar caer masa, convertirla abajo en luz, mandarla arriba y volverla a convertir en masa, con ganancia en cada vuelta.`,
r`De las dos cosas se sigue que los **relojes** van distintos. Las crestas que salen y las que llegan son las mismas, y el camino es siempre igual. Si abajo se cuentan $N$ en un segundo y arriba se tarda más en recibirlas, el segundo de arriba no es el de abajo. El espacio-tiempo no puede ser plano.`]},
{t:'Local quiere decir local',p:[
r`En un ascensor grande que cae, dos bolas separadas en horizontal se **acercan**, porque cada una cae hacia el centro de la Tierra. Separadas en vertical se alejan. Son las **mareas**:`,
{f:r`\Delta a\approx\frac{2GM}{r^3}\,\Delta r`},
r`Ningún cambio de sistema las elimina. La gravedad uniforme se puede borrar cayendo, pero la marea, no. Es lo que tiene de real la gravedad, y se identifica con la **curvatura** ([[F12.09]]). Un laboratorio es «pequeño» si sus instrumentos no la detectan.`]},
{t:'Versiones del principio',p:[
{lista:['**Débil.** Todo cae igual, sin importar de qué esté hecho.','**De Einstein.** Además, los experimentos no gravitatorios dan igual en cualquier laboratorio en caída libre, esté donde esté y vaya como vaya.','**Fuerte.** Vale también para la propia gravedad: la energía gravitatoria que mantiene unida a la Luna también cae igual.']},
r`La fuerte distingue la relatividad general de casi todas sus rivales. Se comprueba con **láseres** que rebotan en los espejos que dejaron las misiones Apolo. La Tierra y la Luna, con distinta proporción de energía gravitatoria, caen igual hacia el Sol con una precisión de una parte en $10^{13}$.`]}]},
formulas:[
{n:'Corrimiento gravitacional',f:r`\frac{\Delta f}{f}=-\frac{gh}{c^2}`,d:r`Un fotón que sube una altura $h$ pequeña.`},
{n:'Relojes a distinta altura',f:r`\frac{\Delta\tau}{\tau}=\frac{\Delta\Phi}{c^2}`,d:'El de arriba adelanta. Gravedad débil.'},
{n:'Aceleración de marea',f:r`\Delta a=\frac{2GM}{r^3}\,\Delta r`,d:'En la dirección del astro. Estira.'},
{n:'Desnivel de un rayo de luz',f:r`\delta=\frac{g\,d^2}{2c^2}`,d:r`Tras recorrer $d$ en horizontal. Solo la parte que da el principio de equivalencia.`}],
ejemplo:{t:'La torre de Harvard',p:[
r`Se envían rayos gamma de $14,4\ud{keV}$ de abajo arriba por una torre de $22,5\ud{m}$. ¿Cuánto cambian? ¿A qué velocidad hay que mover el detector para compensarlo?`,
{pasos:[
['Cambio relativo',r`$\frac{9,81\cdot22,5}{(2,998\cdot10^8)^2}=2,46\cdot10^{-15}$.`],
['En energía',r`$14\,400\cdot2,46\cdot10^{-15}=3,54\cdot10^{-11}\ud{eV}$.`],
['Velocidad',r`$\frac vc=2,46\cdot10^{-15}$, y $v=7,36\cdot10^{-7}\ud{m/s}$: menos de una micra por segundo.`]]}],
fin:['Un caracol va mil veces más deprisa. Pound y Rebka lo consiguieron con el efecto Mössbauer: los núcleos de hierro en un cristal absorben una energía tan precisa que notan un Doppler de milésimas de milímetro por segundo. Movieron la fuente adelante y atrás y buscaron dónde se absorbía más.'],
comprueba:[['9.81[m/s^2]*22.5[m]/(2.998e8[m/s])^2*1e15',2.456,''],['14.4[keV]*2.456e-15*1e11',3.537,'eV'],['9.81[m/s^2]*22.5[m]/(2.998e8[m/s])',0.7362,'μm/s'],['(6371/6771)^2',0.8853,'']]},
ejercicios:[
{nivel:'base',p:'En un ascensor en caída libre, una báscula bajo tus pies marca… ¿cuántos kilos menos que tus 70 habituales?',calc:'70-0',r:70,u:'',pista:'Tú y la báscula caéis igual.',sol:r`Marca $0$: $70$ menos.`},
{nivel:'base',p:'Un reloj gana 3 ns al año por cada metro de altura. ¿Cuántos gana en un piso 30 m más alto?',calc:'3*30',r:90,u:'',pista:'Multiplica.',sol:r`$3\cdot30=90\ud{ns}$ al año.`},
{nivel:'intermedio',p:'¿Cuántos nanosegundos adelanta en un día un reloj en la Torre de Tokio Skytree, a 450 m, respecto a otro en el suelo?',calc:'9.81[m/s^2]*450[m]/(2.998e8[m/s])^2*86400[s]',r:4.24,u:'ns',pista:r`$\frac{gh}{c^2}\Delta t$.`,sol:r`$4,91\cdot10^{-14}\cdot86\,400=4,24\cdot10^{-9}\ud{s}=4,24\ud{ns}$. Se midió allí con relojes ópticos en 2020.`},
{nivel:'intermedio',p:'¿Qué porcentaje de la gravedad del suelo hay a 400 km de altura? Radio de la Tierra, 6371 km.',calc:'(6371/6771)^2',r:88.5,u:'%',pista:'Inversa del cuadrado de la distancia al centro.',sol:r`$\left(\frac{6371}{6771}\right)^2=88,5\ud{\%}$.`},
{nivel:'carrera',p:'¿Qué diferencia de aceleración hay entre los pies y la cabeza de alguien de 1,8 m que cae hacia un agujero negro de 10 masas solares, a 1000 km? GM del Sol, 1,327·10²⁰ m³/s².',calc:'2*1.327e21[m^3/s^2]/(1e6[m])^3*1.8[m]',r:4777,u:'m/s^2',pista:r`$\frac{2GM}{r^3}\Delta r$.`,sol:r`$\frac{2\cdot1,327\cdot10^{21}}{10^{18}}\cdot1,8=4777\ud{m/s^2}$, casi $500\,g$.`},
{nivel:'carrera',p:'¿Cuánto baja, por el principio de equivalencia, un rayo de luz horizontal tras 300 km, en micrómetros?',calc:'9.81[m/s^2]*(3e5[m])^2/(2*(2.998e8[m/s])^2)',r:4.91,u:'μm',pista:r`$\frac{gd^2}{2c^2}$.`,sol:r`$\frac{9,81\cdot9\cdot10^{10}}{2\cdot8,988\cdot10^{16}}=4,91\cdot10^{-6}\ud{m}=4,91\ud{\mu m}$.`}],
errores:[
['Decir que en la estación espacial no hay gravedad','Hay casi un 90 % de la de aquí. Flotan porque caen.'],
['Creer que un acelerómetro mide la gravedad','En caída libre marca cero. Quieto en el suelo marca 9,8 hacia arriba: el empuje del suelo.'],
['Aplicar el principio de equivalencia a regiones grandes','Las mareas delatan la gravedad. Solo vale en un laboratorio pequeño.']],
test:[
['base','¿Por qué flotan los astronautas?',['Porque no hay gravedad','Porque caen con la nave','Porque no hay aire'],1,'Caída libre permanente.'],
['base','¿Qué reloj va más deprisa?',['El de la azotea','El del sótano','Los dos igual'],0,'La gravedad frena los relojes.'],
['base','En una caja que acelera en el espacio, ¿qué hace una llave que sueltas?',['Flota','Sube','Cae, como en la Tierra'],2,'No podrías distinguirlo.'],
['intermedio','¿Qué igualdad está detrás del principio de equivalencia?',['La de energía y masa','La de acción y reacción','La de masa inercial y masa gravitatoria'],2,'Comprobada a unas partes en mil billones.'],
['intermedio','Un fotón sube desde el suelo. ¿Qué le pasa?',['Su frecuencia baja','Su velocidad baja','Nada'],0,'Corrimiento al rojo gravitacional.'],
['intermedio','¿Qué midieron Pound y Rebka?',['La curvatura de la luz junto al Sol','El cambio de frecuencia en una torre','La órbita de Mercurio'],1,'En 22,5 metros.'],
['carrera','¿Qué no se puede eliminar cayendo?',['El peso','Las mareas','La gravedad uniforme'],1,'Son la curvatura.'],
['carrera','¿Qué añade la versión fuerte del principio?',['Que la energía gravitatoria también cae igual','Que la luz pesa','Que el tiempo es absoluto'],0,'Se comprueba con láseres hacia la Luna.'],
['carrera','¿Por qué el corrimiento gravitacional indica que el espacio-tiempo no es plano?',['Porque la luz se frena','Porque los fotones se pierden','Porque los relojes de arriba y abajo no marchan igual'],2,'Se reciben las mismas crestas en otro tiempo.']],
resumen:['En caída libre no se siente la gravedad: localmente, todo es como en relatividad especial.','Por eso la gravedad desvía la luz y frena los relojes.',r`Entre dos alturas, los relojes difieren en $\frac{gh}{c^2}$.`,'Las mareas son lo que la caída libre no puede borrar.'],
fuentes:[['Wikipedia · Principio de equivalencia',wiki('Principio_de_equivalencia')],['Wikipedia · Experimento de Pound y Rebka',wiki('Experimento_de_Pound_y_Rebka')],TONGG]
})

ampliar('F12.09',{
minutos:60,
pregunta:'Si la gravedad no es una fuerza, ¿qué hace girar a la Tierra alrededor del Sol?',
clave:r`La forma del espacio-tiempo. La masa y la energía lo **curvan**, y la Tierra sigue el camino más recto posible en ese espacio curvado. John Wheeler lo resumió así: el espacio-tiempo le dice a la materia cómo moverse, y la materia le dice al espacio-tiempo cómo curvarse. Las ecuaciones de Einstein ponen números a las dos mitades de la frase.`,
objetivos:['Interpretar una métrica.','Explicar qué es una geodésica.','Leer las ecuaciones de Einstein.','Usar la solución de Schwarzschild.'],
requiere:['F12.08','F12.04'],
abre:['F12.10','F16.05','F16.08'],
matematicas:[
{t:'Geometría en una naranja',p:[
r`En un papel, los ángulos de un triángulo suman $180$ grados. En una esfera, más. Del Polo Norte baja al ecuador, recorre un cuarto de él y vuelve: tres ángulos de $90$, $270$ grados. Midiendo ángulos sabes que la superficie es curva sin salir de ella.`]},
{nivel:'carrera',t:'Índices y métrica',p:[
r`Una **métrica** dice cuánto mide un paso pequeño. En el plano, $\dd s^2=\dd r^2+r^2\dd\theta^2$. En una esfera, $\dd s^2=R^2(\dd\theta^2+\operatorname{sen}^2\theta\,\dd\varphi^2)$. En general, $\dd s^2=g_{\mu\nu}\,\dd x^\mu\dd x^\nu$, con suma en los índices repetidos. $g_{\mu\nu}$ es una tabla de números que cambia de un punto a otro.`]}],
niveles:{
base:[
{t:'Rectas en un mundo curvo',p:[
'Dos barcos salen del ecuador hacia el norte, paralelos, a cien kilómetros uno de otro. Ninguno gira el timón. Poco a poco se acercan, y en el polo chocan. ¿Los ha atraído una fuerza? No. Cada uno fue recto. Lo que pasa es que la Tierra es **redonda**.',
{figura:(()=>{
  // Esfera vista de lado: dos meridianos que salen paralelos del ecuador y se juntan en el polo.
  const c=[280,135],R=110,mer=a=>{const p=[];for(let i=0;i<=40;i++){const f=Math.PI/2*i/40;p.push([c[0]+R*Math.cos(f)*Math.sin(a),c[1]+40-(R)*Math.sin(f)*1.0*.95-40*.0+14*Math.cos(f)*Math.cos(a)])}return p.map((q,i)=>(i?'L':'M')+q.map(v=>v.toFixed(1)).join(' ')).join('')}
  const ec=[];for(let i=0;i<=60;i++){const a=-Math.PI/2+Math.PI*i/60;ec.push([c[0]+R*Math.sin(a),c[1]+40+14*Math.cos(a)])}
  const b=[];for(let i=0;i<=60;i++){const a=Math.PI*i/60;b.push([c[0]-R*Math.cos(a),c[1]+40-R*.95*Math.sin(a)])}
  const t=p=>p.map((q,i)=>(i?'L':'M')+q.map(v=>v.toFixed(1)).join(' ')).join('')
  return esquema({alto:225,titulo:'Dos caminos rectos que se juntan en una esfera',piezas:[['trazo',t(b),{color:'var(--gris)'}],['trazo',t(ec),{color:'var(--gris)'}],['trazo',mer(-.45),{color:'var(--c1)'}],['trazo',mer(.45),{color:'var(--c2)'}],['circulo',280,70.5,5,{color:'var(--tinta)',relleno:'var(--tinta)'}],['texto',280,55,'polo'],['texto',280,215,'ecuador: salen paralelos']]})
})(),pie:'Nadie tira de ellos. Se acercan porque la superficie es curva.'},
'Con la gravedad ocurre igual. Dos piedras que caen una junto a otra se acercan, porque van hacia el centro de la Tierra. Newton diría que hay una fuerza. Einstein, que van rectas por un espacio-tiempo curvo.']},
{t:'La cama elástica, con cuidado',p:[
'Se suele dibujar una cama elástica hundida por una bola pesada, con canicas que giran a su alrededor. Ayuda, pero engaña en dos cosas. La cama se hunde por la gravedad de verdad, así que explica la gravedad con gravedad. Y, sobre todo, lo que más se curva cerca de la Tierra no es el espacio, sino el **tiempo**.',
'Una manzana cae porque abajo los relojes van más lentos que arriba. Entre todos los caminos posibles, sigue el que hace que su propio reloj marque **más** tiempo. Subir un poco le da un reloj más rápido, y moverse deprisa se lo frena. El equilibrio entre las dos cosas es justo la parábola del tiro.']}],
intermedio:[
{t:'Las dos mitades',p:[
r`**Cómo se mueve la materia.** En caída libre sigue una **geodésica**, la línea de mayor tiempo propio entre dos sucesos.`,
r`**Cómo se curva el espacio-tiempo.** Lo dicen las ecuaciones de Einstein, de noviembre de $1915$:`,
{f:r`G_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}\,T_{\mu\nu}`},
r`A la izquierda, geometría: $G_{\mu\nu}$ mide la curvatura, y $\Lambda$ es la constante cosmológica. A la derecha, lo que hay: $T_{\mu\nu}$ reúne la energía, el momento, la presión y las tensiones. El factor es $\frac{8\pi G}{c^4}=2,1\cdot10^{-43}\ud{N^{-1}}$. El espacio-tiempo es **rigidísimo**: hace falta una barbaridad de masa para curvarlo un poco.`]},
{t:'Alrededor de una esfera',p:[
r`Karl Schwarzschild encontró la primera solución exacta en $1916$, mientras servía en el frente ruso. Fuera de una masa esférica, un reloj quieto a distancia $r$ va más lento que otro muy lejano:`,
{f:r`\frac{\Delta\tau}{\Delta t}=\sqrt{1-\frac{r_s}{r}}\qquad\qquad r_s=\frac{2GM}{c^2}`},
{tabla:{cab:['Objeto','Radio de Schwarzschild','Radio real'],filas:[['La Tierra','8,9 mm','6371 km'],['El Sol','3,0 km','696 000 km'],['Estrella de neutrones de 1,4 soles','4,1 km','unos 12 km'],['Agujero negro del centro de la galaxia','12,7 millones de km','Sin superficie']]}},
r`Si algo cabe dentro de su $r_s$, es un **agujero negro**. En $r=r_s$ está el **horizonte**: desde dentro, ni la luz sale.`]}],
carrera:[
{t:'De la métrica a la curvatura',p:[
r`La métrica da las geodésicas:`,
{f:r`\frac{\dd^2x^\lambda}{\dd\tau^2}+\Gamma^\lambda_{\mu\nu}\frac{\dd x^\mu}{\dd\tau}\frac{\dd x^\nu}{\dd\tau}=0\qquad\Gamma^\lambda_{\mu\nu}=\tfrac12g^{\lambda\sigma}\left(\partial_\mu g_{\sigma\nu}+\partial_\nu g_{\sigma\mu}-\partial_\sigma g_{\mu\nu}\right)`},
r`En un punto siempre se pueden elegir coordenadas con $\Gamma=0$: es la caída libre. Lo que no se puede anular son sus derivadas, que forman el tensor de **Riemann**, $R^\rho{}_{\sigma\mu\nu}$. Mide cuánto gira un vector al llevarlo paralelo por un circuito, y cuánto se aceleran entre sí dos geodésicas vecinas: las mareas. Al contraerlo salen el tensor de Ricci, $R_{\mu\nu}$, y el escalar $R$, y $G_{\mu\nu}=R_{\mu\nu}-\frac12Rg_{\mu\nu}$.`,
r`¿Por qué esa combinación? Porque cumple $\nabla^\mu G_{\mu\nu}=0$ de forma automática, y eso obliga a que $\nabla^\mu T_{\mu\nu}=0$: la energía y el momento se conservan localmente. Salvo el término $\Lambda g_{\mu\nu}$, en cuatro dimensiones es la única posibilidad con derivadas hasta segundo orden (teorema de Lovelock).`]},
{t:'El límite de Newton',p:[
r`Con gravedad débil y velocidades bajas solo cuenta $g_{00}\approx1+\frac{2\Phi}{c^2}$. La geodésica da $\ddot{\vec x}=-\nabla\Phi$, y la ecuación $00$, $\nabla^2\Phi=4\pi G\rho$. Ahí se fija el $8\pi$. También se ve otra cosa: la **presión** gravita, porque la fuente es $\rho+\frac{3p}{c^2}$. En una estrella que se hunde, la presión que debería sostenerla acaba ayudando al colapso.`]},
{t:'Schwarzschild',p:[
{f:r`\dd s^2=\left(1-\frac{r_s}{r}\right)c^2\dd t^2-\frac{\dd r^2}{1-r_s/r}-r^2\left(\dd\theta^2+\operatorname{sen}^2\theta\,\dd\varphi^2\right)`},
r`En $r=r_s$ falla la **coordenada**, no el espacio-tiempo. Quien cae cruza el horizonte sin notar nada especial, en un tiempo propio finito. Desde lejos se le ve frenarse y enrojecer sin llegar a cruzar. En $r=0$ la curvatura sí es infinita, y ahí la teoría deja de valer.`,
r`El movimiento radial se reduce a un potencial efectivo:`,
{f:r`V(r)=-\frac{GMm}{r}+\frac{L^2}{2mr^2}-\frac{GML^2}{mc^2r^3}`},
r`El último término es nuevo. Hace girar las elipses, como la de Mercurio, y vence a la barrera centrífuga cerca del centro. No hay órbitas circulares estables por debajo de $3r_s$, y la luz da vueltas en $\frac32r_s$. El teorema de **Birkhoff** dice que esta es la única solución esférica en el vacío: una estrella que late sin perder la forma esférica no emite ondas gravitacionales.`]}]},
formulas:[
{n:'Ecuaciones de Einstein',f:r`G_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}`,d:'Diez ecuaciones acopladas y no lineales.'},
{n:'Radio de Schwarzschild',f:r`r_s=\frac{2GM}{c^2}`,d:'Unos 3 km por cada masa solar.'},
{n:'Reloj quieto junto a una masa',f:r`\Delta\tau=\Delta t\sqrt{1-\frac{r_s}{r}}`,d:r`$\Delta t$, el de un reloj muy lejano.`},
{n:'Corrimiento al rojo desde una superficie',f:r`1+z=\frac{1}{\sqrt{1-r_s/r}}`,d:'Para quien recibe la luz muy lejos.'},
{n:'Exceso de ángulos en una esfera',f:r`\alpha+\beta+\gamma-\pi=\frac{A}{R^2}`,d:r`Triángulo de área $A$, en radianes.`}],
ejemplo:{t:'El tiempo en una estrella de neutrones',p:[
r`Una estrella de neutrones tiene $1,40$ masas solares y $12,0\ud{km}$ de radio. Halla su radio de Schwarzschild, cuánto marca un reloj en su superficie mientras lejos pasa una hora, y dónde se recibe una luz emitida a $500\ud{nm}$. $GM$ del Sol, $1,327\cdot10^{20}\ud{m^3/s^2}$.`,
{pasos:[
['Radio de Schwarzschild',r`$\frac{2\cdot1,40\cdot1,327\cdot10^{20}}{(2,998\cdot10^8)^2}=4,13\ud{km}$.`],
['Factor',r`$\sqrt{1-\frac{4,13}{12,0}}=\sqrt{0,656}=0,810$.`],
['Reloj',r`$60\cdot0,810=48,6$ minutos.`],
['Luz',r`$\frac{500}{0,810}=617\ud{nm}$: sale verde azulada y llega naranja.`]]}],
fin:['Cada hora se pierden más de once minutos. En la superficie de la Tierra, el mismo factor difiere de 1 en siete partes en diez mil millones: dos centésimas de segundo al año. La gravedad que conocemos es el límite suavísimo de esta teoría.'],
comprueba:[['2*1.4*1.327e20[m^3/s^2]/(2.998e8[m/s])^2',4.134,'km'],['sqrt(1-4.134/12)',0.8097,''],['60*0.8097',48.58,''],['500[nm]/0.8097',617.5,'nm'],['2*3.986e14[m^3/s^2]/(2.998e8[m/s])^2',8.87,'mm'],['3.986e14/(6.371e6*2.998e8^2)*3.156e7',0.02197,''],['8*pi*6.674e-11/(2.998e8)^4*1e43',2.076,'']]},
ejercicios:[
{nivel:'base',p:'Un triángulo en una esfera tiene ángulos de 90, 90 y 60 grados. ¿Cuántos grados pasa de 180?',calc:'90+90+60-180',r:60,u:'',pista:'Suma y resta.',sol:r`$240-180=60$ grados.`},
{nivel:'base',p:'Por cada masa solar, el radio de Schwarzschild crece 3 km. ¿Cuántos kilómetros mide el de un agujero negro de 20 soles?',calc:'20*3',r:60,u:'',pista:'Multiplica.',sol:r`$20\cdot3=60\ud{km}$.`},
{nivel:'intermedio',p:'El agujero negro del centro de la galaxia tiene 4,3 millones de masas solares. ¿Cuál es su radio de Schwarzschild en millones de km?',calc:'2*4.3e6*1.327e20[m^3/s^2]/(2.998e8[m/s])^2/1e6',r:12.7,u:'km',pista:r`$\frac{2GM}{c^2}$.`,sol:r`$4,3\cdot10^6\cdot2,953\ud{km}=1,27\cdot10^7\ud{km}$: $12,7$ millones de km.`},
{nivel:'intermedio',p:'¿A cuántos radios de Schwarzschild del centro va un reloj a la mitad de velocidad que uno lejano?',calc:'1/(1-0.25)',r:1.33,u:'',pista:r`$1-\frac{r_s}{r}=\frac14$.`,sol:r`$\frac{r}{r_s}=\frac{1}{0,75}=1,33$.`},
{nivel:'carrera',p:'¿A qué distancia del centro está la última órbita circular estable de un agujero negro de 10 masas solares sin rotación?',calc:'3*2*1.327e21[m^3/s^2]/(2.998e8[m/s])^2',r:88.6,u:'km',pista:r`$3r_s$.`,sol:r`$r_s=29,5\ud{km}$, y $3r_s=88,6\ud{km}$.`},
{nivel:'carrera',p:'¿Qué exceso de ángulos tiene un triángulo de 100 000 km² en la superficie de la Tierra (6371 km), en grados?',calc:'1e5/6371^2*180/pi',r:0.141,u:'',pista:r`$\frac{A}{R^2}$ radianes.`,sol:r`$\frac{10^5}{4,059\cdot10^7}=2,46\cdot10^{-3}\ud{rad}=0,141\ud{^\circ}$.`}],
errores:[
['Pensar que solo se curva el espacio','Cerca de la Tierra, lo que hace caer las cosas es la curvatura del tiempo.'],
['Creer que un agujero negro lo aspira todo','Lejos de él, su gravedad es la de cualquier cuerpo de la misma masa. Si el Sol lo fuera, la Tierra seguiría en su órbita.'],
['Decir que en el horizonte la gravedad es infinita','Para quien cae, el horizonte no tiene nada de especial. La curvatura infinita está en el centro.']],
test:[
['base','Dos barcos van rectos hacia el norte y acaban juntos. ¿Por qué?',['Se atraen','Por la curvatura de la Tierra','Por el viento'],1,'Sin ninguna fuerza.'],
['base','Según Einstein, ¿qué hace una manzana que cae?',['Seguir el camino más recto por un espacio-tiempo curvo','Obedecer a una fuerza a distancia','Resistirse al movimiento'],0,'Una geodésica.'],
['base','¿Qué es un agujero negro?',['Un hueco vacío en el espacio','Una estrella apagada y fría','Una región de la que no sale ni la luz'],2,'Dentro de su horizonte.'],
['intermedio',r`En las ecuaciones de Einstein, ¿qué representa $T_{\mu\nu}$?`,['La temperatura','El tiempo','La energía, el momento y la presión'],2,'Lo que curva.'],
['intermedio','¿Cómo es de rígido el espacio-tiempo?',['Muchísimo','Nada','Como una goma'],0,'Hace falta mucha masa para curvarlo un poco.'],
['intermedio',r`¿Qué hay en $r=r_s$?`,['La superficie del agujero negro','El horizonte','La singularidad'],1,'Una frontera, no un objeto.'],
['carrera','¿Qué magnitud contiene las mareas?',['Los símbolos de Christoffel','El tensor de Riemann','La métrica en un punto'],1,'No se puede anular con un cambio de coordenadas.'],
['carrera',r`¿Por qué se usa $G_{\mu\nu}$ y no solo $R_{\mu\nu}$?`,['Porque su divergencia es cero','Porque es más corto','Porque no depende de la métrica'],0,'Y así la energía se conserva localmente.'],
['carrera','Una estrella esférica late sin dejar de ser esférica. ¿Qué ondas gravitacionales emite?',['Muy intensas','Solo al contraerse','Ninguna'],2,'Teorema de Birkhoff.']],
resumen:['La masa y la energía curvan el espacio-tiempo, y todo cae siguiendo sus líneas más rectas.',r`$G_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}$: geometría igual a materia.`,r`Una masa dentro de $r_s=\frac{2GM}{c^2}$ es un agujero negro.`,'Con gravedad débil se recupera la ley de Newton.'],
fuentes:[['Wikipedia · Relatividad general',wiki('Relatividad_general')],['Wikipedia · Ecuaciones del campo de Einstein',wiki('Ecuaciones_del_campo_de_Einstein')],['Wikipedia · Métrica de Schwarzschild',wiki('M%C3%A9trica_de_Schwarzschild')],TONGG]
})

ampliar('F12.10',{
minutos:50,
pregunta:'¿Qué tiene que ver Einstein con el mapa de tu móvil?',
clave:r`Sin la relatividad, el GPS se equivocaría en once kilómetros **al día**. Los relojes de los satélites adelantan $38$ millonésimas de segundo cada día. Es la prueba más cotidiana de una teoría que ha pasado todas las demás: la órbita de Mercurio, la luz que se curva junto al Sol, las ondas gravitacionales y la fotografía de la sombra de un agujero negro.`,
objetivos:['Calcular la corrección relativista del GPS.','Conocer las pruebas clásicas.','Explicar qué es una onda gravitacional y cómo se detecta.','Valorar los límites de la teoría.'],
requiere:['F12.08','F12.09'],
abre:['F16.05','F16.10'],
matematicas:[
{t:'De tiempo a distancia',p:[
r`La luz recorre $30$ centímetros en un nanosegundo y $300$ metros en una millonésima de segundo. Un error de reloj se convierte en un error de posición al multiplicarlo por $c$.`]},
{nivel:'intermedio',t:'Ángulos pequeñísimos',p:[
r`Un grado tiene $3600$ **segundos de arco**. Uno es el tamaño de una moneda de euro vista a casi $5$ kilómetros. Un radián son $206\,265$. Para pasar de radianes a segundos de arco, se multiplica por ese número.`]}],
niveles:{
base:[
{t:'Tu móvil y los satélites',p:[
'Cada satélite de navegación lleva un reloj atómico y grita la hora sin parar. Tu móvil escucha a varios, mira cuánto ha tardado cada grito y calcula dónde estás.',
'Dos efectos desajustan esos relojes. Van a casi 4 kilómetros por segundo, y por eso **atrasan** 7 millonésimas de segundo al día. Están a 20 000 kilómetros de altura, donde la gravedad es menor, y por eso **adelantan** 46. En total, adelantan 38 al día.',
'¿Poca cosa? La luz recorre 11 kilómetros en ese tiempo. Los relojes se fabrican para marchar un poco más lentos en tierra, y así en órbita van bien.']},
{t:'El eclipse que hizo famoso a Einstein',p:[
'Einstein predijo que la luz de una estrella que pasa rozando el Sol se desvía un poquito. Solo se pueden ver estrellas junto al Sol durante un **eclipse**. En 1919, dos expediciones inglesas las fotografiaron, una en Brasil y otra en la isla de Príncipe. Las estrellas estaban desplazadas, más o menos, lo que él decía. Salió en las portadas de todo el mundo.',
'Hoy ese efecto es una herramienta. Una galaxia enorme delante de otra actúa como una **lupa** y nos deja ver cosas lejanísimas, a veces repetidas o dobladas en arcos.']},
{t:'El espacio que tiembla',p:[
'Cuando dos agujeros negros giran uno alrededor del otro y se funden, sacuden el espacio-tiempo. Salen **ondas gravitacionales**, que estiran y encogen todo lo que atraviesan. El 14 de septiembre de 2015 se detectó la primera. Había viajado unos 1300 millones de años. Cambió la longitud de unos tubos de 4 kilómetros en menos de una milésima del tamaño de un protón, y aun así se midió.']}],
intermedio:[
{t:'Las pruebas clásicas',p:[
{tabla:{cab:['Prueba','Predicción','Lo medido'],filas:[['Giro de la órbita de Mercurio que sobra','43,0″ por siglo','43,0″, a una parte en diez mil'],['Desvío de la luz junto al Sol','1,75″','Con radio, a una parte en diez mil'],['Retraso de un eco de radar que roza el Sol','Hasta 250 μs','Con la sonda Cassini, a 2 partes en cien mil'],['Relojes a distinta altura','1,1·10⁻¹⁶ por metro','Hasta en un milímetro']]}},
{f:r`\Delta\varphi=\frac{6\pi GM}{c^2a(1-e^2)}\qquad\qquad\alpha=\frac{4GM}{c^2b}`},
r`La primera es lo que gira la elipse en cada vuelta. La segunda, lo que se desvía la luz que pasa a distancia $b$. El principio de equivalencia solo daría la **mitad**. La otra mitad es la curvatura del espacio, y por eso el eclipse decidía entre las dos ideas.`]},
{t:'Ondas gravitacionales',p:[
r`Son ondas transversales que van a $c$. Al pasar, estiran una dirección y acortan la perpendicular, y luego al revés. Se miden por su **deformación**, $h=\frac{\Delta L}{L}$. La primera tenía $h\approx10^{-21}$. Un interferómetro como el de Michelson, con brazos de $4\ud{km}$, notó $\Delta L\approx4\cdot10^{-18}\ud{m}$.`,
r`Eran dos agujeros negros, de unas $36$ y $29$ masas solares. Quedó uno de $62$. Las $3$ que faltan se fueron en ondas en unas décimas de segundo, con más potencia que toda la luz de las estrellas del universo visible. En $2017$ se vio la fusión de dos estrellas de neutrones. La señal gravitacional y los rayos gamma llegaron con $1,7$ segundos de diferencia tras $130$ millones de años: viajan a la misma velocidad.`]}],
carrera:[
{t:'Las cuentas del GPS',p:[
r`Por velocidad, $-\frac{v^2}{2c^2}$. Por gravedad, $\frac{GM}{c^2}\left(\frac1R-\frac1r\right)$. Con $r=26\,560\ud{km}$ y $v^2=\frac{GM}{r}$, sale $-8,3\cdot10^{-11}$ y $+5,29\cdot10^{-10}$. Al sumar y multiplicar por $86\,400\ud{s}$, $+38,5\ud{\mu s}$ al día.`,
r`Ese valor medio se compensa de fábrica: el reloj se ajusta a $10,229\,999\,995\,43\ud{MHz}$ en lugar de $10,23$. Como la órbita no es del todo circular, el receptor aplica además una corrección variable de hasta $23\ud{ns}$. Y hay un tercer efecto, el de **Sagnac**: la Tierra gira mientras llega la señal.`]},
{t:'De dónde sale una onda gravitacional',p:[
r`Con una métrica casi plana, $g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}$, las ecuaciones se convierten en una de ondas, $\Box\bar h_{\mu\nu}=-\frac{16\pi G}{c^4}T_{\mu\nu}$. Hay dos polarizaciones, **más** y **cruz**, giradas $45$ grados. La fuente es la segunda derivada del momento **cuadrupolar**: no hay radiación dipolar, porque el momento total se conserva. Un par de masas en órbita circular pierde`,
{f:r`P=\frac{32}{5}\,\frac{G^4}{c^5}\,\frac{(m_1m_2)^2(m_1+m_2)}{r^5}`},
r`Para la Tierra y el Sol son unos $200$ vatios. El **púlsar binario** de Hulse y Taylor, descubierto en $1974$, se va acercando a su compañera justo al ritmo que predice la fórmula, a dos partes en mil. Fue la primera prueba, indirecta, y mereció el Nobel de $1993$.`]},
{t:'Campo intenso, y lo que no sabemos',p:[
r`En $2019$, el Telescopio del Horizonte de Sucesos mostró el anillo de luz alrededor del agujero negro de M87. Su **sombra** tiene un diámetro de unos $5,2r_s$, $\sqrt{27}\,r_s$, como corresponde a la luz que apenas escapa. La estrella S2 pasa a $120$ unidades astronómicas del centro de nuestra galaxia, y en ella se han visto el corrimiento gravitacional y el giro de la órbita.`,
r`La teoría ha pasado todas las pruebas. Pero no es la última palabra. Predice **singularidades**, donde deja de valer. No se sabe unir a la cuántica: a escalas de $\sqrt{\frac{\hbar G}{c^3}}=1,6\cdot10^{-35}\ud{m}$, la longitud de Planck, hará falta otra cosa. Y a escala cósmica solo cuadra si hay materia y energía **oscuras** que no hemos identificado ([[F16.10]]).`]}]},
formulas:[
{n:'Giro del perihelio, por vuelta',f:r`\Delta\varphi=\frac{6\pi GM}{c^2a(1-e^2)}`,d:r`En radianes. $a$, semieje; $e$, excentricidad.`},
{n:'Desvío de la luz',f:r`\alpha=\frac{4GM}{c^2b}`,d:r`$b$, distancia a la que pasa del centro.`},
{n:'Reloj en órbita circular',f:r`\frac{\Delta\tau}{\tau}=\frac{GM}{c^2}\left(\frac1R-\frac{3}{2r}\right)`,d:'Respecto a uno en la superficie, sin contar el giro de la Tierra.'},
{n:'Deformación',f:r`h=\frac{\Delta L}{L}`,d:'La amplitud de una onda gravitacional.'},
{n:'Potencia radiada por un par en órbita circular',f:r`P=\frac{32}{5}\frac{G^4}{c^5}\frac{(m_1m_2)^2(m_1+m_2)}{r^5}`,d:'Crece muchísimo al acercarse.'}],
ejemplo:{t:'Los 43 segundos de Mercurio',p:[
r`Mercurio tiene $a=5,791\cdot10^{10}\ud{m}$, $e=0,2056$ y da una vuelta en $87,97$ días. ¿Cuánto gira su órbita en un siglo por la relatividad general? $GM=1,3271\cdot10^{20}\ud{m^3/s^2}$.`,
{pasos:[
['Por vuelta',r`$\frac{6\pi\cdot1,3271\cdot10^{20}}{8,988\cdot10^{16}\cdot5,791\cdot10^{10}\cdot0,9577}=5,02\cdot10^{-7}\ud{rad}$.`],
['Vueltas en un siglo',r`$\frac{36\,525}{87,97}=415,2$.`],
['Total',r`$415,2\cdot5,02\cdot10^{-7}=2,084\cdot10^{-4}\ud{rad}$.`],
['En segundos de arco',r`$2,084\cdot10^{-4}\cdot206\,265=43,0''$.`]]}],
fin:['La órbita de Mercurio gira 574 segundos de arco por siglo. Los demás planetas explican 531. Le Verrier vio en 1859 que sobraba algo, y buscó un planeta nuevo, Vulcano, que nunca apareció. Cuando a Einstein le salió el 43 en noviembre de 1915, contó que tuvo palpitaciones.'],
comprueba:[['6*pi*1.3271e20/(2.99792e8^2*5.791e10*(1-0.2056^2))*1e7',5.018,''],['36525/87.97',415.2,''],['415.2*5.018e-7*206265',42.98,''],['4*1.3271e20/(2.99792e8^2*6.957e8)*206265',1.751,''],['3.986e14[m^3/s^2]/(2.998e8[m/s])^2*(1/(6.371e6[m])-1.5/(2.656e7[m]))*86400[s]',38.5,'μs'],['38.5[μs]*2.998e8[m/s]',11.54,'km'],['32/5*(6.674e-11)^4/(2.998e8)^5*(1.989e30*5.972e24)^2*1.989e30/(1.496e11)^5',196,''],['sqrt(1.0546e-34*6.674e-11/2.998e8^3)*1e35',1.616,'']]},
ejercicios:[
{nivel:'base',p:'La luz recorre 300 m en 1 μs. ¿Cuántos metros de error da un reloj que falla 5 μs?',calc:'300*5',r:1500,u:'',pista:'Multiplica.',sol:r`$300\cdot5=1500\ud{m}$.`},
{nivel:'base',p:'El reloj de un satélite adelanta 46 μs al día por la altura y atrasa 7 por la velocidad. ¿Cuánto adelanta en 10 días, en μs?',calc:'(46-7)*10',r:390,u:'',pista:'Resta y multiplica.',sol:r`$39\cdot10=390\ud{\mu s}$.`},
{nivel:'intermedio',p:'¿Cuánto se desvía la luz que pasa a dos radios solares del centro del Sol, en segundos de arco, si rozándolo son 1,75″?',calc:'1.75/2',r:0.875,u:'',pista:'Es inversamente proporcional a la distancia.',sol:r`$\frac{1,75}{2}=0,875''$.`},
{nivel:'intermedio',p:'Una onda de h = 4·10⁻²² llega a brazos de 3 km. ¿Cuánto cambian, en attómetros (10⁻¹⁸ m)?',calc:'4e-22*3000*1e18',r:1.2,u:'',pista:r`$\Delta L=hL$.`,sol:r`$4\cdot10^{-22}\cdot3000=1,2\cdot10^{-18}\ud{m}$: $1,2$ attómetros.`},
{nivel:'carrera',p:'En una fusión se pierden 3 masas solares en ondas. ¿Cuánta energía es, en unidades de 10⁴⁷ J?',calc:'3*1.989e30*2.998e8^2/1e47',r:5.36,u:'',pista:r`$E=mc^2$.`,sol:r`$5,97\cdot10^{30}\cdot8,988\cdot10^{16}=5,36\cdot10^{47}\ud{J}$.`},
{nivel:'carrera',p:'La estación espacial está a 6771 km del centro de la Tierra. ¿Cuántos microsegundos atrasa al día su reloj respecto al suelo? (Da el valor con su signo.)',calc:'3.986e14[m^3/s^2]/(2.998e8[m/s])^2*(1/(6.371e6[m])-1.5/(6.771e6[m]))*86400[s]',r:-24.7,u:'μs',pista:r`$\frac{GM}{c^2}\left(\frac1R-\frac{3}{2r}\right)$.`,sol:r`$4,435\cdot10^{-3}\,(1,5696-2,2153)\cdot10^{-7}\cdot86\,400=-24,7\ud{\mu s}$. A poca altura gana la velocidad, y los astronautas vuelven un poco más jóvenes.`}],
errores:[
['Pensar que la relatividad solo importa a los físicos','Los sistemas de navegación no funcionarían sin ella.'],
['Creer que los relojes de los satélites siempre atrasan','Depende de la altura. Por debajo de unos 3200 km gana la velocidad, y por encima, la gravedad.'],
['Llamar «viento» o «rayo» a una onda gravitacional','Es una deformación del propio espacio-tiempo. Atraviesa la Tierra casi sin cambiar.']],
test:[
['base','Sin relatividad, ¿cuánto fallaría el GPS al cabo de un día?',['Unos milímetros','Unos 11 kilómetros','Nada'],1,'38 μs por la velocidad de la luz.'],
['base','¿Por qué se esperó a un eclipse para ver desviarse la luz?',['Porque tapa el brillo del Sol','Porque la Luna atrae la luz','Porque hace más frío'],0,'Solo así se ven las estrellas de al lado.'],
['base','¿Qué produjo la primera onda gravitacional detectada?',['Un terremoto','Una explosión solar','La fusión de dos agujeros negros'],2,'En septiembre de 2015.'],
['intermedio','¿Qué parte del desvío de la luz da el principio de equivalencia solo?',['Todo','Nada','La mitad'],2,'La otra mitad viene del espacio curvo.'],
['intermedio','¿Qué le hace una onda gravitacional a un interferómetro?',['Alarga un brazo y acorta el otro','Empuja todo hacia un lado','Calienta los espejos'],0,'Y luego al revés.'],
['intermedio','¿Qué se vio en 2017?',['Un planeta nuevo','Ondas gravitacionales y luz del mismo suceso','Que la luz va más lenta'],1,'Dos estrellas de neutrones.'],
['carrera','¿Por qué no hay radiación gravitacional dipolar?',['Porque la gravedad es débil','Por la conservación del momento','Porque no hay cargas'],1,'La fuente es cuadrupolar.'],
['carrera','¿Qué mostró el púlsar de Hulse y Taylor?',['Que su órbita se encoge como predice la teoría','Que no gira','Que emite luz visible'],0,'Por emisión de ondas gravitacionales.'],
['carrera','¿Dónde se espera que falle la relatividad general?',['En el sistema solar','En los satélites','En las singularidades y a la escala de Planck'],2,'Hace falta una teoría cuántica de la gravedad.']],
resumen:['Los relojes del GPS adelantan 38 μs al día y hay que corregirlos.','Mercurio, la luz junto al Sol, los ecos de radar y los relojes confirman la teoría.','Las ondas gravitacionales se detectan desde 2015 con interferómetros.','Falla en las singularidades, y nadie la ha unido aún a la física cuántica.'],
fuentes:[['Wikipedia · GPS',wiki('GPS')],['Wikipedia · Onda gravitatoria',wiki('Onda_gravitatoria')],['Wikipedia · Lente gravitatoria',wiki('Lente_gravitatoria')],TONGG]
})
