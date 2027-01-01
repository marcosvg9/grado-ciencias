// Bloque F05 · Mecánica analítica
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const TONG='https://www.damtp.cam.ac.uk/user/tong/dynamics/dynhtml/'
const MIT='https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/resources/mit8_09f14_chapter_'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t

ampliar('F05.01',{
minutos:45,
pregunta:'¿Cuántos números hacen falta para decir dónde está un tren?',
clave:r`Uno: el punto kilométrico. El tren se mueve en un espacio de tres dimensiones, pero la vía le quita dos. Las condiciones que limitan un movimiento se llaman **ligaduras**, y los números que quedan libres, **coordenadas generalizadas**. Elegirlos bien es la mitad de cualquier problema de mecánica.`,
objetivos:['Contar los grados de libertad de un sistema.','Elegir coordenadas generalizadas.','Clasificar las ligaduras.','Escribir la energía cinética en esas coordenadas.'],
requiere:['F03.02','F04.02'],
abre:['F05.02','F05.03'],
matematicas:[
{t:'Pasar de ángulo a posición',p:[
r`Un punto a distancia $\ell$ de un clavo, con un ángulo $\theta$ respecto a la vertical, está en $x=\ell\sen\theta$ e $y=-\ell\cos\theta$. Con $\ell$ fija, un solo número, $\theta$, da los dos.`]},
{nivel:'intermedio',t:'Derivar una función de una función',p:[
r`Si $x=\ell\sen\theta$ y $\theta$ cambia con el tiempo, $\dot x=\ell\cos\theta\,\dot\theta$. El punto encima significa derivada respecto al tiempo. Es la **regla de la cadena**: primero la derivada del seno, y luego, por lo deprisa que cambia el ángulo.`]},
{nivel:'carrera',t:'Derivada parcial',p:[
r`$\frac{\partial f}{\partial x}$ es la derivada de $f$ respecto a $x$ con las demás variables quietas. Si $f(q_1,q_2,t)$, la derivada total suma todos los cambios: $\frac{\dd f}{\dd t}=\frac{\partial f}{\partial q_1}\dot q_1+\frac{\partial f}{\partial q_2}\dot q_2+\frac{\partial f}{\partial t}$.`]}],
niveles:{
base:[
{t:'Libertad y vías',p:[
'Para localizar un avión hacen falta tres números: latitud, longitud y altura. Para un barco, dos, porque está obligado a ir sobre el mar. Para un tren, uno. Esa cantidad son los **grados de libertad**.',
{tabla:{cab:['Sistema','Grados de libertad','Unos buenos números'],filas:[['Una cuenta en un alambre','1','La distancia recorrida por el alambre'],['Un péndulo en un plano','1','El ángulo'],['Un péndulo que va a cualquier lado','2','Dos ángulos'],['Una puerta','1','El ángulo de apertura'],['Una moneda plana en una mesa','3','Dos para el sitio y uno para el giro'],['Un dron','6','Tres de posición y tres de giro']]}},
'Lo que quita libertad es una **ligadura**: un hilo que no se estira, un raíl, una bisagra, una mesa. Cada condición independiente resta uno.']},
{t:'Elegir los números cómodos',p:[
'Con un péndulo se pueden usar la $x$ y la $y$ de la bola. Pero no son independientes: si cambias una, la otra tiene que cambiar para que el hilo no se estire. El **ángulo** no tiene ese problema. Puede valer lo que quiera.',
'Un número así, que describe el sistema sin violar nunca las ligaduras, es una **coordenada generalizada**. No tiene que ser una longitud. Puede ser un ángulo, un área o incluso una carga eléctrica.',
'Es lo que hace un brazo robótico. Su programa no guarda la posición de cada pieza, sino los seis o siete ángulos de sus articulaciones. Con ellos se sabe todo lo demás.']}],
intermedio:[
{t:'Contar bien',p:[
r`Un sistema de $N$ partículas en el espacio tiene $3N$ coordenadas. Con $k$ ligaduras independientes, quedan`,
{f:r`n=3N-k`},
r`Un **péndulo doble** en un plano tiene dos masas. En el plano son $4$ coordenadas, y dos varillas rígidas quitan $2$: quedan $2$, los dos ángulos. Un **sólido rígido** tiene muchísimas partículas y muchísimas ligaduras, pero siempre $6$ grados: tres para llevar un punto a su sitio y tres para orientarlo.`,
{figura:esquema({alto:260,titulo:'Péndulo doble con sus dos ángulos',piezas:[
['linea',200,30,360,30,{color:'var(--tinta)',grosor:4}],['linea',280,30,280,235,{color:'var(--gris)',raya:true}],['linea',280,30,340,120,{color:'var(--tinta)',grosor:2.5}],['linea',340,120,340,240,{color:'var(--gris)',raya:true}],['linea',340,120,440,195,{color:'var(--tinta)',grosor:2.5}],
['circulo',340,120,11,{color:'var(--c1)',relleno:'var(--c1)'}],['circulo',440,195,11,{color:'var(--c2)',relleno:'var(--c2)'}],
['texto',300,95,'θ₁',{color:'var(--c1)'}],['texto',365,175,'θ₂',{color:'var(--c2)'}],['texto',325,62,'ℓ₁'],['texto',402,150,'ℓ₂']]}),pie:'Dos masas, dos varillas rígidas y dos grados de libertad.'}]},
{t:'La energía cinética en las nuevas coordenadas',p:[
r`Es lo primero que hace falta escribir. Se expresan las posiciones con las coordenadas generalizadas, se derivan y se suman los cuadrados. Para el péndulo, $\dot x=\ell\cos\theta\,\dot\theta$ e $\dot y=\ell\sen\theta\,\dot\theta$, y`,
{f:r`T=\tfrac12m(\dot x^2+\dot y^2)=\tfrac12m\ell^2\dot\theta^2`},
r`En coordenadas polares, $T=\frac12m(\dot r^2+r^2\dot\theta^2)$. Con una cuenta en un aro que **gira** con velocidad $\omega$ alrededor de su diámetro vertical, hay además la velocidad del giro, $R\sen\theta\,\omega$:`,
{f:r`T=\tfrac12mR^2\left(\dot\theta^2+\omega^2\sen^2\theta\right)`},
r`Aunque la cuenta esté quieta en el aro, tiene energía cinética. La ligadura depende del tiempo.`]}],
carrera:[
{t:'Clases de ligaduras',p:[
r`Una ligadura es **holónoma** si se puede escribir como una ecuación entre las posiciones y el tiempo, $f(\vec r_1,\dots,\vec r_N,t)=0$. Cada una elimina una coordenada. Si no contiene el tiempo es **esclerónoma**, y si lo contiene, como en el aro que gira, **reónoma**.`,
r`Las que no se pueden escribir así son **no holónomas**. Hay dos clases frecuentes:`,
{lista:['Las **desigualdades**: una bola que está dentro de una caja o que se desliza sobre una esfera hasta que se despega.','Las que atan **velocidades** y no se pueden integrar. Un patín o una rueda no pueden moverse de lado, pero maniobrando llegan a cualquier sitio y con cualquier orientación. Es lo que se hace al aparcar.']},
r`Para una moneda que rueda de pie, sin deslizar, con ángulo de giro $\phi$ y rumbo $\theta$, $\dot x=R\dot\phi\cos\theta$ y $\dot y=R\dot\phi\sen\theta$. Quedan $4$ coordenadas posibles y solo $2$ velocidades libres. Ninguna función $f(x,y,\theta,\phi)$ se conserva. Si la moneda va siempre recta, sí: $x=R\phi$, holónoma.`]},
{t:'El espacio de configuración',p:[
r`Las coordenadas $q_1,\dots,q_n$ forman el **espacio de configuración**. Un punto de ese espacio es una foto completa del sistema, y su movimiento es una sola curva. Puede tener una forma curiosa: la de un péndulo es una circunferencia, la de un péndulo doble, la superficie de un **toro**, y la de un sólido con un punto fijo, el conjunto de las rotaciones.`,
r`Si las ligaduras no dependen del tiempo, la energía cinética es siempre una forma cuadrática,`,
{f:r`T=\tfrac12\sum_{i,j}M_{ij}(q)\,\dot q_i\,\dot q_j`},
r`con una **matriz de masas** $M$ simétrica que depende de la configuración. Hace de regla para medir distancias en ese espacio: sin fuerzas, el sistema sigue una **geodésica**, la línea más corta. Es la misma idea con la que la relatividad general describe la gravedad ([[F12.09]]).`,
r`Se definen también las **velocidades generalizadas** $\dot q_i$. Una igualdad que parece trivial va a ser la clave de lo que sigue: $\frac{\partial\dot{\vec r}}{\partial\dot q_i}=\frac{\partial\vec r}{\partial q_i}$. Se llama la cancelación de los puntos.`]}]},
formulas:[
{n:'Grados de libertad',f:r`n=3N-k`,d:r`$N$ partículas y $k$ ligaduras holónomas independientes.`},
{n:'Ligadura holónoma',f:r`f(\vec r_1,\dots,\vec r_N,t)=0`,d:'Solo posiciones y tiempo.'},
{n:'Energía cinética en polares',f:r`T=\tfrac12m(\dot r^2+r^2\dot\theta^2)`,d:r`Con $r=\ell$ fija, el péndulo.`},
{n:'Matriz de masas',f:r`T=\tfrac12\sum_{i,j}M_{ij}\,\dot q_i\,\dot q_j`,d:'Ligaduras que no dependen del tiempo.'}],
ejemplo:{t:'Una grúa que lleva una carga colgando',p:[
r`Un carro de $500\ud{kg}$ va por el brazo de una grúa. De él cuelga un cable de $8,0\ud{m}$ con una carga de $200\ud{kg}$ que oscila en el plano. ¿Cuántos grados de libertad hay? Escribe la energía cinética y calcúlala cuando el carro va a $1,5\ud{m/s}$ y el cable, a $20^\circ$ de la vertical, gira a $0,30\ud{rad/s}$ en el mismo sentido.`,
{pasos:[
['Grados de libertad',r`En el plano, $4$ coordenadas. El carro no cambia de altura y el cable no se estira: $4-2=2$. Elegimos la posición $x$ del carro y el ángulo $\theta$.`],
['Posición de la carga',r`$x_c=x+\ell\sen\theta$, $y_c=-\ell\cos\theta$.`],
['Velocidad',r`$\dot x_c=\dot x+\ell\cos\theta\,\dot\theta=1,5+8\cdot0,940\cdot0,30=3,76\ud{m/s}$, $\dot y_c=\ell\sen\theta\,\dot\theta=0,82\ud{m/s}$.`],
['Energía cinética',r`$T=\frac12(M+m)\dot x^2+m\ell\cos\theta\,\dot x\dot\theta+\frac12m\ell^2\dot\theta^2$.`],
['Resultado',r`$787,5+676,6+576=2040\ud{J}$.`]]}],
fin:[r`El término del medio mezcla las dos velocidades. No aparece si se suman por separado las energías del carro y del péndulo, y olvidarlo es el error más frecuente. La matriz de masas es $\begin{pmatrix}M+m&m\ell\cos\theta\\m\ell\cos\theta&m\ell^2\end{pmatrix}$.`],
comprueba:[['1.5[m/s]+8[m]*cos(20[°])*0.3[rad/s]',3.755,'m/s'],['8[m]*sen(20[°])*0.3[rad/s]',0.821,'m/s'],['0.5*700[kg]*(1.5[m/s])^2+200[kg]*8[m]*cos(20[°])*1.5[m/s]*0.3[rad/s]+0.5*200[kg]*(8[m]*0.3[rad/s])^2',2040,'J'],['0.5*500[kg]*(1.5[m/s])^2+0.5*200[kg]*((1.5[m/s]+8[m]*cos(20[°])*0.3[rad/s])^2+(8[m]*sen(20[°])*0.3[rad/s])^2)',2040,'J']]},
ejercicios:[
{nivel:'base',p:'Tres cuentas se mueven en un mismo alambre fijo. ¿Cuántos grados de libertad tiene el sistema?',calc:'3*1',r:3,u:'',pista:'Uno por cada cuenta.',sol:r`$3\cdot1=3$.`},
{nivel:'base',p:'Un barco navega y puede girar. ¿Cuántos números hacen falta para dar su posición y su rumbo?',calc:'2+1',r:3,u:'',pista:'Latitud, longitud y rumbo.',sol:r`$2+1=3$.`},
{nivel:'intermedio',p:'Dos bolas unidas por una varilla rígida se mueven libremente por el espacio. ¿Cuántos grados de libertad tienen?',calc:'3*2-1',r:5,u:'',pista:r`$3N-k$.`,sol:r`$6-1=5$: tres para el centro y dos para la dirección de la varilla. El giro sobre ella misma no cuenta con bolas puntuales.`},
{nivel:'intermedio',p:'Un péndulo de 2 kg y 1,5 m gira a 2 rad/s. ¿Qué energía cinética tiene?',calc:'0.5*2[kg]*(1.5[m]*2[rad/s])^2',r:9,u:'J',pista:r`$\frac12m\ell^2\dot\theta^2$.`,sol:r`$0,5\cdot2\cdot(1,5\cdot2)^2=9\ud{J}$.`},
{nivel:'carrera',p:'Una cuenta de 100 g está quieta respecto a un aro de 20 cm de radio, a 30° de la vertical. El aro gira a 10 rad/s alrededor de su diámetro vertical. ¿Qué energía cinética tiene, en milijulios?',calc:'0.5*0.1[kg]*(0.2[m]*10[rad/s]*sen(30[°]))^2',r:50,u:'mJ',pista:r`$\frac12mR^2\omega^2\sen^2\theta$.`,sol:r`$0,5\cdot0,1\cdot(0,2\cdot10\cdot0,5)^2=0,05\ud{J}=50\ud{mJ}$.`},
{nivel:'carrera',p:'Un péndulo triple se mueve en el espacio, con tres masas puntuales y tres varillas rígidas. ¿Cuántos grados de libertad tiene?',calc:'3*3-3',r:6,u:'',pista:'Cada varilla es una ligadura.',sol:r`$9-3=6$: dos ángulos por cada varilla.`}],
errores:[
['Usar coordenadas que no son independientes','Si al cambiar una hay que cambiar otra, sobra una.'],
['Sumar energías cinéticas relativas','La energía se calcula con la velocidad total de cada masa respecto a un sistema inercial.'],
['Pensar que una coordenada generalizada es siempre una longitud','Puede ser un ángulo o cualquier otra magnitud. Lo que importa es que describa el sistema.']],
test:[
['base','¿Qué es una ligadura?',['Una fuerza que frena','Una condición que limita el movimiento','Un número que da la posición'],1,'Como un raíl o un hilo.'],
['base','¿Cuántos grados de libertad tiene una puerta?',['Uno','Tres','Seis'],0,'Basta con su ángulo.'],
['base','¿Qué conviene usar para describir un péndulo?',['La altura','Las dos coordenadas de la bola','El ángulo'],2,'Puede variar sin violar la ligadura.'],
['intermedio','¿Cuántos grados de libertad tiene un sólido rígido libre?',['Tres por cada átomo','Seis','Tres'],1,'Tres de posición y tres de orientación.'],
['intermedio',r`Una cuenta está quieta en un aro que gira. ¿Vale cero su energía cinética?`,['Sí, porque no se desliza','Solo si no hay rozamiento','No, porque gira con el aro'],2,'La ligadura depende del tiempo.'],
['intermedio','¿Cuántos grados de libertad tiene un péndulo doble en un plano?',['Dos','Uno','Cuatro'],0,'Dos ángulos.'],
['carrera','¿Qué tipo de ligadura tiene una rueda que no puede ir de lado?',['Holónoma','Reónoma','No holónoma'],2,'Ata velocidades y no se puede integrar.'],
['carrera','¿Qué forma tiene el espacio de configuración de un péndulo doble?',['Un toro','Una esfera','Un plano'],0,'Dos ángulos independientes.'],
['carrera','¿Qué camino sigue un sistema sin fuerzas en su espacio de configuración?',['Una circunferencia','Una geodésica','Una parábola'],1,'La distancia la da la matriz de masas.']],
resumen:['Los grados de libertad son los números independientes que describen un sistema.',r`Con $k$ ligaduras holónomas quedan $3N-k$.`,'Unas buenas coordenadas generalizadas cumplen las ligaduras por sí solas.','La energía cinética se calcula con la velocidad total y puede mezclar velocidades.'],
fuentes:[['David Tong, Universidad de Cambridge · Classical Dynamics, The Lagrangian Formalism (en inglés)',TONG+'S2.html'],['Wikipedia · Coordenadas generalizadas',wiki('Coordenadas_generalizadas')],['Wikipedia · Ligadura (física)',wiki('Ligadura_(f%C3%ADsica)')]]
})

ampliar('F05.02',{
minutos:45,
pregunta:'¿Cómo se equilibra una báscula romana sin saber qué fuerza hace el gancho?',
clave:r`Se imagina un movimiento **diminuto** que respete las ligaduras y se mira el trabajo. Si el sistema está en equilibrio, el trabajo total es cero. Las fuerzas del gancho, de las bisagras o de los hilos no aparecen, porque no hacen trabajo. D'Alembert extendió la idea a los sistemas que se mueven.`,
objetivos:['Usar los trabajos virtuales en equilibrio.','Reconocer ligaduras ideales.','Aplicar el principio de D\'Alembert.','Calcular fuerzas generalizadas.'],
requiere:['F05.01','F04.01'],
abre:['F05.03'],
matematicas:[
{t:'Palancas y proporciones',p:[
r`Si un brazo mide cinco veces más que el otro, su punta recorre cinco veces más camino. Para que los trabajos se compensen, $F_1\,s_1=F_2\,s_2$, basta con una fuerza cinco veces menor.`]},
{nivel:'intermedio',t:'Variaciones pequeñas',p:[
r`Si $y=\ell\cos\theta$ y el ángulo cambia un poco, $\delta\theta$, la altura cambia $\delta y=-\ell\sen\theta\,\delta\theta$. Es la derivada por el pequeño cambio. El símbolo $\delta$ recuerda que es un cambio **imaginado**, sin que pase el tiempo.`]}],
niveles:{
base:[
{t:'La regla de oro de las máquinas',p:[
'Una palanca, una polea o un gato de coche permiten levantar mucho peso con poca fuerza. A cambio, hay que recorrer más camino. **Lo que se gana en fuerza se pierde en distancia**.',
{f:r`F_1\cdot s_1=F_2\cdot s_2`},
'Un gato en el que hay que mover la manivela 50 centímetros para que el coche suba un milímetro multiplica la fuerza por 500, si no hubiera rozamiento. Con él, una persona levanta un coche con una sola mano.',
'La **báscula romana** tiene un brazo corto, donde se cuelga la carne, y otro largo, por el que se desliza una pesa. Cuando está horizontal, basta con ver a qué distancia está la pesa.']},
{t:'Mover con la imaginación',p:[
'Para saber si algo está en equilibrio no hace falta que se mueva. Basta con pensar: «si esto girara un poquito, ¿cuánto subiría este peso y cuánto bajaría aquel?». Si el trabajo de uno compensa al del otro, hay equilibrio.',
{figura:esquema({alto:230,titulo:'Báscula romana con un desplazamiento imaginado',piezas:[
['linea',200,20,200,90,{color:'var(--tinta)',grosor:3}],['linea',130,90,480,90,{color:'var(--tinta)',grosor:5}],['linea',130.6,83,478,117,{color:'var(--gris)',raya:true}],
['linea',130,90,130,140,{color:'var(--tinta)'}],['trazo','M105 140H155V190H105Z',{color:'var(--c1)',relleno:'var(--c1)'}],['linea',410,90,410,125,{color:'var(--tinta)'}],['circulo',410,137,12,{color:'var(--c2)',relleno:'var(--c2)'}],
['texto',130,212,'carne'],['texto',410,172,'pesa'],['texto',165,76,'a'],['texto',310,76,'b']]}),pie:'Si gira un poco, la pesa baja más de lo que sube la carne, en la proporción de b a a.'},
'Lo mejor es lo que no hay que calcular. El gancho hace una fuerza grande, pero está quieto. Su trabajo es cero y se olvida.']}],
intermedio:[
{t:'Trabajos virtuales',p:[
r`Un **desplazamiento virtual** $\delta\vec r$ es un cambio pequeño, imaginado, a tiempo parado y compatible con las ligaduras. Una ligadura es **ideal** si sus fuerzas no hacen trabajo en ninguno de ellos: hilos que no se estiran, apoyos sin rozamiento, bisagras, ruedas que no deslizan. En equilibrio,`,
{f:r`\sum_i\vec F_i\cdot\delta\vec r_i=0`},
r`y en la suma entran solo las fuerzas **aplicadas**. Si todas son conservativas, equivale a que la energía potencial no cambie en primer orden: $\delta V=0$. El equilibrio es un máximo, un mínimo o un punto llano del potencial.`]},
{t:'Una escalera de mano',p:[
r`Una escalera de tijera, con dos lados de longitud $\ell$ y peso $P$ cada uno, forma un ángulo $\theta$ con la vertical en cada lado. Abajo la sujeta una cuerda horizontal. ¿Qué tensión tiene? Sin rozamiento en el suelo.`,
{pasos:[
['Se quita la cuerda',r`y se pone en su lugar la fuerza $T$ que hace en cada pie, hacia dentro.`],
['Se imagina',r`que el ángulo cambia $\delta\theta$. Los centros están a altura $\frac\ell2\cos\theta$, y cambian $-\frac\ell2\sen\theta\,\delta\theta$. Los pies, a $\ell\sen\theta$ del centro, se separan $\ell\cos\theta\,\delta\theta$.`],
['Trabajo total cero',r`$2P\cdot\frac\ell2\sen\theta\,\delta\theta-2T\,\ell\cos\theta\,\delta\theta=0$.`],
['Resultado',r`$T=\frac P2\tg\theta$. Ni la fuerza de la bisagra ni la del suelo han aparecido.`]]}]}],
carrera:[
{t:"El principio de D'Alembert",p:[
r`Con movimiento, $\vec F_i-\dot{\vec p}_i=0$ para cada partícula. Se trata $-\dot{\vec p}_i$ como una fuerza más, la **de inercia**, y se vuelve al equilibrio. Se proyecta sobre desplazamientos virtuales y las fuerzas de ligadura desaparecen:`,
{f:r`\sum_i\left(\vec F_i-m_i\ddot{\vec r}_i\right)\cdot\delta\vec r_i=0`},
r`No es solo la segunda ley escrita de otra forma. Añade una hipótesis: que las ligaduras no hacen trabajo **virtual**. Pueden hacer trabajo real. La tensión de un hilo que alguien acorta sí lo hace, pero el desplazamiento virtual es a tiempo parado, con el hilo de longitud fija.`,
r`En una **máquina de Atwood**, con dos masas unidas por un hilo, si una baja $\delta x$ la otra sube lo mismo: $(m_1g-m_1a)\,\delta x-(m_2g+m_2a)\,\delta x=0$, y $a=\frac{m_1-m_2}{m_1+m_2}g$. En una línea, y sin la tensión.`]},
{t:'Fuerzas generalizadas',p:[
r`Los $\delta\vec r_i$ no son independientes, pero los $\delta q_j$ sí. Con $\delta\vec r_i=\sum_j\frac{\partial\vec r_i}{\partial q_j}\delta q_j$, el trabajo virtual es $\sum_jQ_j\,\delta q_j$, donde`,
{f:r`Q_j=\sum_i\vec F_i\cdot\frac{\partial\vec r_i}{\partial q_j}`},
r`es la **fuerza generalizada**. Si $q_j$ es un ángulo, es un momento. Si es un volumen, una presión. $Q_j\,\delta q_j$ siempre es un trabajo. Si las fuerzas salen de un potencial, $Q_j=-\frac{\partial V}{\partial q_j}$.`]},
{t:'El paso a Lagrange',p:[
r`Falta escribir el término de inercia con las $q$. Con la cancelación de los puntos de [[F05.01]] y un poco de paciencia,`,
{f:r`\sum_im_i\ddot{\vec r}_i\cdot\frac{\partial\vec r_i}{\partial q_j}=\frac{\dd}{\dd t}\frac{\partial T}{\partial\dot q_j}-\frac{\partial T}{\partial q_j}`},
r`La demostración: $\ddot{\vec r}\cdot\frac{\partial\vec r}{\partial q}=\frac{\dd}{\dd t}\left(\dot{\vec r}\cdot\frac{\partial\vec r}{\partial q}\right)-\dot{\vec r}\cdot\frac{\partial\dot{\vec r}}{\partial q}$. En el primer paréntesis se cambia $\frac{\partial\vec r}{\partial q}$ por $\frac{\partial\dot{\vec r}}{\partial\dot q}$, y aparecen las derivadas de $\frac12m\dot r^2$. Como los $\delta q_j$ son independientes, cada coeficiente es cero:`,
{f:r`\frac{\dd}{\dd t}\frac{\partial T}{\partial\dot q_j}-\frac{\partial T}{\partial q_j}=Q_j`},
r`Son las ecuaciones de Lagrange en su forma más general, válidas también con rozamiento. La ficha siguiente les saca partido.`]}]},
formulas:[
{n:'Trabajos virtuales',f:r`\sum_i\vec F_i\cdot\delta\vec r_i=0`,d:'Equilibrio. Solo las fuerzas aplicadas.'},
{n:"Principio de D'Alembert",f:r`\sum_i(\vec F_i-m_i\ddot{\vec r}_i)\cdot\delta\vec r_i=0`,d:'Con ligaduras ideales.'},
{n:'Fuerza generalizada',f:r`Q_j=\sum_i\vec F_i\cdot\frac{\partial\vec r_i}{\partial q_j}`,d:r`$-\frac{\partial V}{\partial q_j}$ si es conservativa.`},
{n:'Lagrange con fuerzas cualesquiera',f:r`\frac{\dd}{\dd t}\frac{\partial T}{\partial\dot q_j}-\frac{\partial T}{\partial q_j}=Q_j`,d:'Una ecuación por grado de libertad.'}],
ejemplo:{t:'Un gato de tijera',p:[
r`Un gato de tijera es un rombo de cuatro barras de $20\ud{cm}$. Un tornillo horizontal acerca los dos vértices laterales. Sostiene $4000\ud{N}$ de un coche. ¿Qué fuerza hace el tornillo cuando las barras forman $30^\circ$ con la horizontal? ¿Y con $60^\circ$? Si el tornillo avanza $2,0\ud{mm}$ por vuelta y la manivela mide $15\ud{cm}$, ¿qué fuerza hay que hacer con la mano a $30^\circ$, sin rozamiento?`,
{pasos:[
['Coordenada',r`El ángulo $\theta$. Altura, $h=2\ell\sen\theta$. Anchura, $w=2\ell\cos\theta$.`],
['Desplazamiento virtual',r`$\delta h=2\ell\cos\theta\,\delta\theta$, $\delta w=-2\ell\sen\theta\,\delta\theta$.`],
['Trabajos',r`$-P\,\delta h-F\,\delta w=0$, y $F=\frac{P}{\tg\theta}$.`],
['A 30°',r`$\frac{4000}{0,577}=6930\ud{N}$. A $60^\circ$, $2310\ud{N}$.`],
['La mano',r`En una vuelta recorre $2\pi\cdot15=94,2\ud{cm}$, y el tornillo, $2,0\ud{mm}$: $6930\cdot\frac{2,0}{942}=14,7\ud{N}$.`]]}],
fin:['Quince newtons para levantar cuatro mil. En la realidad hay que hacer tres o cuatro veces más, porque el rozamiento del tornillo se lleva la mayor parte. Ese mismo rozamiento impide que el gato baje solo. Y cuanto más plano está, más cuesta: por eso el principio es lo más duro.'],
comprueba:[['4000[N]/tan(30[°])',6928,'N'],['4000[N]/tan(60[°])',2309,'N'],['4000[N]/tan(30[°])*2[mm]/(2*pi*15[cm])',14.70,'N']]},
ejercicios:[
{nivel:'base',p:'Una palanca tiene un brazo de 1,5 m y otro de 10 cm. ¿Qué fuerza hay que hacer en el largo para levantar 900 N con el corto?',calc:'900[N]*0.1[m]/(1.5[m])',r:60,u:'N',pista:'El camino es proporcional al brazo.',sol:r`$900\cdot\frac{0,1}{1,5}=60\ud{N}$.`},
{nivel:'base',p:'En una báscula romana, la carne cuelga a 4 cm del gancho y la pesa de 0,5 kg está a 36 cm. ¿Cuánto pesa la carne, en kilos?',calc:'0.5[kg]*36/4',r:4.5,u:'kg',pista:'Masa por distancia, igual en los dos lados.',sol:r`$0,5\cdot\frac{36}{4}=4,5\ud{kg}$.`},
{nivel:'intermedio',p:'Una escalera de tijera tiene dos lados de 60 N cada uno, a 25° de la vertical. ¿Qué tensión tiene la cuerda que une los pies, sin rozamiento?',calc:'60[N]/2*tan(25[°])',r:14,u:'N',pista:r`$\frac P2\tg\theta$.`,sol:r`$30\cdot0,466=14\ud{N}$.`},
{nivel:'intermedio',p:'Una masa de 3 kg cuelga y, con un hilo que pasa por una polea, tira de otra de 5 kg que desliza sin rozamiento en una mesa. ¿Qué aceleración tienen?',calc:'3[kg]*g/(8[kg])',r:3.68,u:'m/s^2',pista:r`$(m_1g-m_1a)\,\delta x-m_2a\,\delta x=0$.`,sol:r`$a=\frac{3\cdot9,81}{3+5}=3,68\ud{m/s^2}$.`},
{nivel:'carrera',p:'Un péndulo de 0,4 m y 2 kg está a 30°. ¿Qué fuerza generalizada corresponde al ángulo, en valor absoluto y en newtons por metro?',calc:'2[kg]*g*0.4[m]*sen(30[°])',r:3.92,u:'N*m',pista:r`$-\frac{\partial V}{\partial\theta}$ con $V=-mg\ell\cos\theta$.`,sol:r`$mg\ell\sen\theta=2\cdot9,81\cdot0,4\cdot0,5=3,92\ud{N\,m}$, el momento del peso.`},
{nivel:'carrera',p:'Un cilindro macizo rueda sin deslizar por una rampa de 20°. ¿Qué aceleración tiene su centro?',calc:'g*sen(20[°])/1.5',r:2.24,u:'m/s^2',pista:r`Fuerza de inercia $-ma$ y momento $-I\alpha$, con $\alpha=\frac aR$.`,sol:r`$mg\sen\beta\,\delta x-ma\,\delta x-\frac12mR^2\frac{a}{R}\frac{\delta x}{R}=0$. $a=\frac23g\sen20^\circ=2,24\ud{m/s^2}$. El rozamiento no ha aparecido.`}],
errores:[
['Confundir desplazamiento virtual y real','El virtual es imaginado y a tiempo parado. En un aro que gira, no coinciden.'],
['Incluir las fuerzas de ligadura','Con ligaduras ideales no hacen trabajo virtual. Si quieres una, quita esa ligadura y trátala como fuerza aplicada.'],
['Creer que la fuerza de inercia la hace alguien','Es un término de la ecuación, no una interacción.']],
test:[
['base','Una máquina multiplica la fuerza por diez. ¿Qué pasa con el camino?',['También se multiplica por diez lo que sube la carga','Es el mismo','Hay que recorrer diez veces más'],2,'El trabajo es el mismo.'],
['base','¿Por qué no hace falta conocer la fuerza del gancho?',['Porque su trabajo es cero','Porque es muy pequeña','Porque apunta hacia arriba'],0,'El gancho no se mueve.'],
['base','¿Qué es un desplazamiento virtual?',['Uno muy largo','Uno imaginado y pequeño','Uno que ya ha ocurrido'],1,'Respeta las ligaduras.'],
['intermedio','¿Cuándo es ideal una ligadura?',['Cuando no hace fuerza','Cuando no se rompe','Cuando no hace trabajo virtual'],2,'Puede hacer mucha fuerza.'],
['intermedio','En equilibrio y con fuerzas conservativas, ¿qué cumple la energía potencial?',['No cambia en primer orden','Vale cero','Es siempre mínima'],0,'Puede ser también un máximo.'],
['intermedio','Un gato de tijera está casi plano. ¿Cómo es la fuerza del tornillo?',['Muy pequeña','Muy grande','Igual al peso'],1,r`$\frac{P}{\tg\theta}$.`],
['carrera',"¿Qué añade el principio de D'Alembert a la segunda ley de Newton?",['Que la energía se conserva','Que no hay rozamiento con el aire','Que las ligaduras no hacen trabajo virtual'],2,'Es una hipótesis sobre ellas.'],
['carrera','Si la coordenada generalizada es un volumen, ¿qué es su fuerza generalizada?',['Una presión','Una fuerza','Una densidad'],0,'El producto tiene que ser un trabajo.'],
['carrera',r`¿Por qué cada coeficiente de $\delta q_j$ es cero?`,['Porque son muy pequeños','Porque son independientes','Porque no hay ligaduras'],1,'Se pueden mover de uno en uno.']],
resumen:['En equilibrio, el trabajo de las fuerzas aplicadas es cero para cualquier desplazamiento virtual.','Las fuerzas de las ligaduras ideales no aparecen.',"D'Alembert añade las fuerzas de inercia y lo extiende al movimiento.",'Con coordenadas generalizadas, conduce a las ecuaciones de Lagrange.'],
fuentes:[["Wikipedia · Principio de d'Alembert",wiki('Principio_de_d%27Alembert')],['Wikipedia · Principio de los trabajos virtuales',wiki('Principio_de_los_trabajos_virtuales')],["MIT OpenCourseWare · 8.09, A Review of Analytical Mechanics (en inglés)",MIT+'1/']]
})

ampliar('F05.03',{
minutos:55,
pregunta:'¿Se puede resolver un péndulo sin hablar de la tensión del hilo?',
clave:r`Sí. Se escribe la energía cinética menos la potencial, $L=T-V$, y una sola receta da la ecuación del movimiento. Sin fuerzas, sin vectores y con las coordenadas que uno quiera. Es el método de **Lagrange**, y funciona igual para un péndulo, un robot o un circuito eléctrico.`,
objetivos:['Escribir el lagrangiano de un sistema.','Obtener las ecuaciones de movimiento.','Encontrar cantidades conservadas.','Calcular fuerzas de ligadura con multiplicadores.'],
requiere:['F05.01','F04.03'],
abre:['F05.04','F05.05','F05.06','F05.07','F05.08'],
matematicas:[
{t:'Qué cambia y qué no',p:[
r`En la receta de Lagrange, la posición $q$ y la velocidad $\dot q$ se tratan como si fueran dos variables sin relación. Al derivar $\frac12m\dot q^2$ respecto a $\dot q$ sale $m\dot q$. Al derivarla respecto a $q$, cero, porque $q$ no aparece.`]},
{nivel:'intermedio',t:'Derivada parcial y derivada en el tiempo',p:[
r`Con $L=\frac12m\ell^2\dot\theta^2+mg\ell\cos\theta$: $\frac{\partial L}{\partial\dot\theta}=m\ell^2\dot\theta$ y $\frac{\partial L}{\partial\theta}=-mg\ell\sen\theta$. Después se deriva la primera respecto al **tiempo**: $m\ell^2\ddot\theta$. Ahí ya cuenta todo lo que cambia.`]}],
niveles:{
base:[
{t:'Dos maneras de ver lo mismo',p:[
'Newton pregunta: ¿qué **fuerzas** hay? Hay que dibujarlas todas, también las que no interesan, como la tensión de un hilo o el empuje de un raíl.',
'Lagrange pregunta: ¿qué **energías** hay? La de movimiento y la de posición. Son números, no flechas, y no dependen de hacia dónde se mire. Se combinan así:',
{f:r`L=T-V`},
r`$T$ es la energía cinética, y $V$, la potencial. Se restan, no se suman. A $L$ se le llama **lagrangiano**. No es la energía total ni tiene un significado sencillo, pero contiene toda la física del sistema.`,
{tabla:{cab:['Sistema','T','V'],filas:[['Bola que cae',r`$\frac12mv^2$`,r`$mgh$`],['Muelle',r`$\frac12mv^2$`,r`$\frac12kx^2$`],['Péndulo',r`$\frac12m\ell^2\dot\theta^2$`,r`$-mg\ell\cos\theta$`]]}}]},
{t:'¿Para qué sirve?',p:[
'Joseph-Louis Lagrange publicó el método en 1788, en un libro sin un solo dibujo. Presumía de ello en el prólogo.',
{lista:['En **robótica**, un brazo con seis articulaciones tiene seis ecuaciones muy enredadas. Un programa las saca del lagrangiano sin equivocarse.','En **videojuegos** y películas, para mover telas y personajes.','En **física de partículas**, toda la teoría conocida se resume en un lagrangiano que cabe en una taza.']},
'¿Y cuándo conviene Newton? Cuando se quieren conocer las fuerzas, por ejemplo para saber si se rompe un cable, o cuando hay mucho rozamiento.']}],
intermedio:[
{t:'La receta',p:[
{pasos:[
['Coordenadas',r`Elige unas $q$ que cumplan las ligaduras.`],
['Energías',r`Escribe $T$ y $V$ con ellas y con sus velocidades. $L=T-V$.`],
['Ecuaciones',r`Una para cada coordenada.`]]},
{f:r`\frac{\dd}{\dd t}\left(\frac{\partial L}{\partial\dot q}\right)-\frac{\partial L}{\partial q}=0`},
r`**Péndulo.** $m\ell^2\ddot\theta+mg\ell\sen\theta=0$, es decir, $\ddot\theta=-\frac g\ell\sen\theta$. Es la ecuación de siempre, y la tensión no ha aparecido.`,
r`**Muelle.** $L=\frac12m\dot x^2-\frac12kx^2$ da $m\ddot x=-kx$.`]},
{t:'Un aro que gira',p:[
r`Una cuenta desliza sin rozamiento por un aro vertical de radio $R$ que gira con $\omega$ alrededor de su diámetro. Con Newton hay que pensar en dos componentes de la fuerza del aro. Con Lagrange,`,
{f:r`L=\tfrac12mR^2\left(\dot\theta^2+\omega^2\sen^2\theta\right)+mgR\cos\theta`},
{f:r`\ddot\theta=\left(\omega^2\cos\theta-\frac gR\right)\sen\theta`},
r`La cuenta puede quedarse quieta abajo, arriba o donde $\cos\theta=\frac{g}{R\omega^2}$. Esta última posición solo existe si $\omega>\sqrt{\frac gR}$. Con el aro lento, la cuenta se queda abajo. Al pasar de esa velocidad, el fondo se vuelve inestable y la cuenta **sube** sola.`,
{figura:grafica({x:[0,3],y:[-95,95],ejeX:'velocidad de giro / crítica',ejeY:'ángulo de equilibrio (°)',titulo:'Posiciones de equilibrio de una cuenta en un aro que gira',series:[{puntos:[[0,0],[1,0]],nombre:'estable',color:'var(--c1)'},{puntos:Array.from({length:201},(_,i)=>1+i/100).map(w=>[w,Math.acos(1/w/w)*180/Math.PI]),color:'var(--c1)'},{puntos:Array.from({length:201},(_,i)=>1+i/100).map(w=>[w,-Math.acos(1/w/w)*180/Math.PI]),color:'var(--c1)'},{puntos:[[1,0],[3,0]],nombre:'inestable',color:'var(--c2)',raya:true}]}),pie:'A la velocidad crítica, una posición estable se divide en dos. Se llama bifurcación.'}]}],
carrera:[
{t:'Momentos y coordenadas cíclicas',p:[
r`$p_j=\frac{\partial L}{\partial\dot q_j}$ es el **momento conjugado** de $q_j$. Si $L$ no contiene $q_j$, aunque contenga $\dot q_j$, la coordenada es **cíclica** y`,
{f:r`\frac{\dd p_j}{\dd t}=0`},
r`En polares y con un potencial $V(r)$, $L=\frac12m(\dot r^2+r^2\dot\theta^2)-V(r)$. El ángulo no aparece y $p_\theta=mr^2\dot\theta$, el momento angular, se conserva. Elegir bien las coordenadas es conseguir que haya muchas cíclicas.`]},
{t:'No es único, y admite más cosas',p:[
r`Si a $L$ se le suma la derivada total de una función, $\frac{\dd}{\dd t}F(q,t)$, las ecuaciones no cambian. Un ejemplo es cambiar a otro sistema inercial. Los sistemas no inerciales también valen, siempre que $T$ se escriba con las velocidades absolutas: las fuerzas centrífuga y de Coriolis salen solas.`,
r`Una **carga** en un campo electromagnético no tiene un potencial normal, porque la fuerza depende de la velocidad. Aun así,`,
{f:r`L=\tfrac12mv^2-qV+q\,\vec v\cdot\vec A`},
r`da la fuerza de Lorentz. El momento conjugado es $m\vec v+q\vec A$, y no $m\vec v$. Con **rozamiento** viscoso se añade al segundo miembro una fuerza generalizada $Q_j=-\frac{\partial D}{\partial\dot q_j}$, con la función de disipación de Rayleigh $D=\frac12b\dot q^2$. En un circuito, la carga hace de $q$, y $L=\frac12\mathcal L\dot q^2-\frac{q^2}{2C}$, con $\mathcal L$ la inductancia.`]},
{t:'Si se quiere la fuerza de ligadura',p:[
r`Se dejan más coordenadas de las necesarias y se añade cada ligadura $f(q)=0$ con un **multiplicador de Lagrange** $\lambda$:`,
{f:r`\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j}=\lambda\,\frac{\partial f}{\partial q_j}`},
r`El segundo miembro es la fuerza de ligadura. Con el péndulo, $r$ libre y $f=r-\ell$, la ecuación radial es $-m\ell\dot\theta^2-mg\cos\theta=\lambda$. La tensión es $-\lambda=mg\cos\theta+m\ell\dot\theta^2$. Cuando $\lambda$ cambia de signo, el hilo se afloja.`]}]},
formulas:[
{n:'Lagrangiano',f:r`L=T-V`,d:'Energía cinética menos potencial.'},
{n:'Ecuaciones de Lagrange',f:r`\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j}=0`,d:'Una por cada grado de libertad.'},
{n:'Momento conjugado',f:r`p_j=\frac{\partial L}{\partial\dot q_j}`,d:r`Se conserva si $q_j$ no aparece en $L$.`},
{n:'Con multiplicadores',f:r`\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j}=\lambda\,\frac{\partial f}{\partial q_j}`,d:r`Ligadura $f(q)=0$. El segundo miembro es su fuerza.`}],
ejemplo:{t:'Un regulador de velocidad',p:[
r`Una cuenta de $50\ud{g}$ desliza por un aro de $10\ud{cm}$ de radio que gira alrededor de su diámetro vertical. ¿A partir de qué velocidad se separa del fondo? ¿Dónde se queda a $120\ud{rpm}$? Si se aparta un poco de ahí, ¿con qué periodo oscila?`,
{pasos:[
['Velocidad crítica',r`$\omega_c=\sqrt{\frac gR}=\sqrt{\frac{9,81}{0,10}}=9,90\ud{rad/s}$, que son $94,6\ud{rpm}$.`],
['A 120 rpm',r`$\omega=12,57\ud{rad/s}$. $\cos\theta_0=\frac{9,81}{0,10\cdot12,57^2}=0,621$ y $\theta_0=51,6^\circ$.`],
['Pequeña desviación',r`Se pone $\theta=\theta_0+\varepsilon$ y se desarrolla: $\ddot\varepsilon=-\omega^2\sen^2\theta_0\,\varepsilon$.`],
['Frecuencia',r`$\omega\sen\theta_0=12,57\cdot0,784=9,85\ud{rad/s}$.`],
['Periodo',r`$\frac{2\pi}{9,85}=0,64\ud{s}$.`]]}],
fin:['La masa de la cuenta no interviene. Los reguladores de las máquinas de vapor funcionaban así: dos bolas que se separaban al girar más deprisa e iban cerrando la válvula. Fue uno de los primeros sistemas automáticos de control.'],
comprueba:[['sqrt(g/(10[cm]))',94.6,'rpm'],['g/(10[cm]*(120[rpm])^2)',0.621,''],['acos(g/(10[cm]*(120[rpm])^2))',51.6,'°'],['2*pi*1[rad]/(120[rpm]*sen(acos(g/(10[cm]*(120[rpm])^2))))',0.638,'s']]},
ejercicios:[
{nivel:'base',p:'Una bola de 2 kg va a 3 m/s a 1 m de altura. ¿Cuánto vale su lagrangiano, con V = mgh?',calc:'0.5*2[kg]*(3[m/s])^2-2[kg]*g*1[m]',r:-10.6,u:'J',pista:'Cinética menos potencial.',sol:r`$9-19,6=-10,6\ud{J}$. Puede ser negativo.`},
{nivel:'base',p:'Un muelle de 200 N/m está estirado 10 cm y su bola de 1 kg va a 2 m/s. ¿Cuánto vale T − V?',calc:'0.5*1[kg]*(2[m/s])^2-0.5*200[N/m]*(0.1[m])^2',r:1,u:'J',pista:r`$\frac12mv^2-\frac12kx^2$.`,sol:r`$2-1=1\ud{J}$.`},
{nivel:'intermedio',p:'El lagrangiano de un sistema es ½·3·q̇² − ½·48·q², en unidades del SI. ¿Con qué frecuencia angular oscila, en rad/s?',calc:'sqrt(48/3)',r:4,u:'',pista:r`$3\ddot q=-48q$.`,sol:r`$\ddot q=-16q$ y $\omega=\sqrt{16}=4\ud{rad/s}$.`},
{nivel:'intermedio',p:'Un aro de 25 cm de radio gira alrededor de su diámetro. ¿A qué velocidad se separa del fondo una cuenta, en rad/s?',calc:'sqrt(g/(25[cm]))',r:6.26,u:'rad/s',pista:r`$\sqrt{\frac gR}$.`,sol:r`$\sqrt{\frac{9,81}{0,25}}=6,26\ud{rad/s}$.`},
{nivel:'carrera',p:'Un péndulo de 1 m con una bola de 0,5 kg se suelta desde 60°. ¿Qué tensión tiene el hilo al pasar por abajo?',calc:'0.5[kg]*g*(1+2*(1-cos(60[°])))',r:9.81,u:'N',pista:r`$mg\cos\theta+m\ell\dot\theta^2$, con $\ell\dot\theta^2=2g(1-\cos\theta_0)$.`,sol:r`$mg(3-2\cos60^\circ)=2mg=9,81\ud{N}$, el doble del peso.`},
{nivel:'carrera',p:'Una carga de 2 μC y 1 mg se mueve a 100 m/s en un punto donde el potencial vector vale 0,5 T·m en su misma dirección. ¿Cuánto vale su momento conjugado, en kg·m/s y multiplicado por un millón?',calc:'(1e-6[kg]*100[m/s]+2e-6[C]*0.5[T*m])*1e6',r:101,u:'kg*m/s',pista:r`$mv+qA$.`,sol:r`$10^{-4}+10^{-6}=1,01\cdot10^{-4}\ud{kg\,m/s}$. Multiplicado por un millón, $101\ud{kg\,m/s}$.`}],
errores:[
['Escribir L = T + V','Es la diferencia. La suma es la energía total.'],
[r`Derivar respecto al tiempo antes que respecto a $\dot q$`,'Primero la derivada parcial y después la del tiempo.'],
['Usar la velocidad relativa en un sistema que gira','T se escribe con la velocidad respecto a un sistema inercial. Las fuerzas ficticias salen solas.']],
test:[
['base','¿Qué es el lagrangiano?',['La energía total','La energía cinética menos la potencial','La fuerza por la distancia'],1,'Una resta, no una suma.'],
['base','¿Qué ventaja tiene trabajar con energías?',['Que son números y no flechas','Que siempre se conservan','Que son más pequeñas'],0,'No dependen de la dirección.'],
['base','¿Cuándo es mejor el método de Newton?',['Cuando hay muchas piezas unidas','Nunca','Cuando se busca la fuerza en un cable'],2,'Lagrange la elimina desde el principio.'],
['intermedio','¿Cuántas ecuaciones de Lagrange tiene un péndulo doble en un plano?',['Dos','Cuatro','Una'],0,'Una por grado de libertad.'],
['intermedio','Un aro gira más despacio que la velocidad crítica. ¿Dónde se queda la cuenta?',['En lo más alto','A media altura','En el fondo'],2,'Es la única posición estable.'],
['intermedio',r`¿Qué sale al aplicar la receta a $\frac12m\dot x^2-mgx$?`,[r`$m\ddot x=mg$`,r`$m\ddot x=-mg$`,r`$m\dot x=-mg$`],1,'Caída libre, con x hacia arriba.'],
['carrera','¿Qué es una coordenada cíclica?',['Una que no aparece en L','Una que se repite con el tiempo','Un ángulo cualquiera'],0,'Su momento conjugado se conserva.'],
['carrera',r`Sumas a $L$ la derivada total $\frac{\dd F(q,t)}{\dd t}$. ¿Qué cambia en las ecuaciones de movimiento?`,['Aparece una fuerza nueva','Cambia la masa','Nada'],2,'El lagrangiano no es único.'],
['carrera',r`¿Qué significa el multiplicador $\lambda$ de un péndulo?`,['La energía perdida','La fuerza que hace el hilo','El periodo'],1,'Salvo el signo, la tensión.']],
resumen:[r`El lagrangiano es $L=T-V$.`,r`Cada coordenada cumple $\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q}=\frac{\partial L}{\partial q}$.`,'Si una coordenada no aparece, su momento se conserva.','Los multiplicadores devuelven las fuerzas de ligadura cuando se necesitan.'],
fuentes:[['David Tong, Universidad de Cambridge · Classical Dynamics, The Lagrangian Formalism (en inglés)',TONG+'S2.html'],['Wikipedia · Mecánica lagrangiana',wiki('Mec%C3%A1nica_lagrangiana')],['MIT OpenCourseWare · 8.09, A Review of Analytical Mechanics (en inglés)',MIT+'1/']]
})

ampliar('F05.04',{
minutos:50,
pregunta:'¿Qué camino elige una pelota entre todos los posibles?',
clave:r`Imagina todas las maneras de ir de aquí a allí en dos segundos: recta, dando un rodeo, parándose a la mitad. A cada una se le puede poner un número, la **acción**. La naturaleza sigue siempre una en la que ese número no cambia al modificar un poco el camino. De esa sola frase sale toda la mecánica.`,
objetivos:['Calcular la acción de un movimiento sencillo.','Deducir la ecuación de Euler-Lagrange.','Resolver un problema variacional.','Explicar por qué se dice acción estacionaria.'],
requiere:['F05.03','F10.02'],
abre:['F05.05','F13.04'],
matematicas:[
{t:'Mínimos y zonas llanas',p:[
r`En el fondo de un valle, dar un pasito casi no cambia la altura. En una ladera, sí. Un **mínimo** se reconoce por eso: al moverse un poco, el cambio es casi nulo. También ocurre en una cima o en un puerto de montaña. A todos se les llama puntos **estacionarios**.`]},
{nivel:'intermedio',t:'Funcionales',p:[
r`Una función toma un número y da otro. Un **funcional** toma una **curva** entera y da un número. La longitud de un camino es un funcional, y la acción, también. Se escribe con corchetes, $S[q]$.`]},
{nivel:'carrera',t:'Integrar por partes',p:[
r`$\int_a^b u\,\dot v\,\dd t=\big[uv\big]_a^b-\int_a^b\dot u\,v\,\dd t$. Si $v$ es cero en los dos extremos, el corchete desaparece y la derivada pasa de una función a otra cambiando el signo.`]}],
niveles:{
base:[
{t:'El socorrista y la luz',p:[
'Un socorrista ve a alguien en apuros en el agua, en diagonal. No va en línea recta: corre más por la arena, donde es rápido, y nada menos. Elige el camino de **menor tiempo**.',
'La luz hace lo mismo al pasar del aire al agua, y por eso se dobla ([[F10.02]]). Pierre de Fermat lo dijo en el siglo XVII. Un siglo después, Maupertuis, Euler y Lagrange se preguntaron si los objetos también seguían un camino «mejor». La respuesta es que sí, pero no es el más rápido ni el más corto.']},
{t:'La acción',p:[
'Para cada instante se resta la energía de posición a la de movimiento. Después se suma a lo largo de todo el viaje. Ese total es la **acción**.',
'Lanza una pelota y recógela dos segundos después. ¿Por qué sube y baja, y no se queda en tu mano? Si sube, gana energía de posición, que resta, y la acción baja. Pero si sube demasiado tiene que ir muy deprisa, y la acción aumenta. El punto justo es subir unos cinco metros, y es lo que hace.',
{figura:grafica({x:[0,2],y:[0,9.5],ejeX:'tiempo (s)',ejeY:'altura (m)',titulo:'Tres maneras de subir y volver en dos segundos',series:[{f:t=>4.905*t*(2-t),nombre:'la real'},{f:t=>1.7*4.905*t*(2-t),nombre:'demasiado alta',raya:true},{f:t=>.35*4.905*t*(2-t),nombre:'demasiado baja',raya:true}]}),pie:'Las tres empiezan y acaban en el mismo sitio y a la misma hora. La real tiene la menor acción.'},
'La pelota no calcula nada ni conoce el futuro. En cada instante obedece a la fuerza que siente. Lo asombroso es que las dos descripciones, instante a instante o de golpe, den siempre lo mismo.']}],
intermedio:[
{t:'Ponerle un número',p:[
{f:r`S=\int_{t_1}^{t_2}L\,\dd t=\int_{t_1}^{t_2}(T-V)\,\dd t`},
r`Se mide en julios por segundo de duración, $\mathrm{J\,s}$, como la constante de Planck. Se comparan solo caminos que salen y llegan a los **mismos sitios** y en los **mismos instantes**.`,
r`Con la pelota de masa $m$, prueba las trayectorias $y=\alpha\,t(\tau-t)$, donde $\tau$ es lo que dura y $\alpha$ decide la altura. La integral da`,
{f:r`S(\alpha)=\frac{m\tau^3}{6}\left(\alpha^2-g\,\alpha\right)`},
r`Es una parábola con el mínimo en $\alpha=\frac g2$. Es decir, $y=\frac g2t(\tau-t)$, la caída libre de siempre.`,
{figura:grafica({x:[0,10],y:[-35,5],ejeX:'α (m/s²)',ejeY:'acción (J·s)',titulo:'Acción de una pelota de un kilo según la trayectoria',series:[{f:a=>8/6*(a*a-9.81*a)}],marcas:[{x:4.905,y:8/6*(4.905**2-9.81*4.905),texto:'la real',color:'var(--c2)'}]}),pie:'Pelota de 1 kg y dos segundos de vuelo.'}]},
{t:'¿Mínima o estacionaria?',p:[
r`Lo que la naturaleza pide es que la acción sea **estacionaria**: que un cambio pequeño del camino no la modifique en primer orden. Para viajes cortos es un mínimo. Para otros más largos puede ser un punto de silla. En un muelle, deja de ser un mínimo cuando pasa más de medio periodo. Nunca es un máximo, porque siempre se puede aumentar la acción añadiendo temblores rápidos al camino.`]}],
carrera:[
{t:'De la acción a la ecuación',p:[
r`Se compara la trayectoria real $q(t)$ con una vecina $q(t)+\delta q(t)$, con $\delta q=0$ en los extremos. El cambio de la acción es`,
{f:r`\delta S=\int_{t_1}^{t_2}\left(\frac{\partial L}{\partial q}\,\delta q+\frac{\partial L}{\partial\dot q}\,\delta\dot q\right)\dd t`},
r`El segundo término se integra por partes, y lo que queda en los extremos es cero:`,
{f:r`\delta S=\int_{t_1}^{t_2}\left(\frac{\partial L}{\partial q}-\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q}\right)\delta q\;\dd t`},
r`Para que sea cero con **cualquier** $\delta q$, el paréntesis tiene que ser cero en cada instante. Es la ecuación de **Euler-Lagrange**. Como el argumento no usa ninguna coordenada concreta, la ecuación tiene la misma forma en todas. Ahí está la fuerza del método.`]},
{t:'La braquistócrona',p:[
r`En 1696, Johann Bernoulli retó a los matemáticos de Europa: ¿por qué tobogán se baja **antes** de un punto a otro más bajo? No es la recta. Con $v=\sqrt{2gy}$, midiendo $y$ hacia abajo, el tiempo es`,
{f:r`t=\int\frac{\sqrt{1+y'^2}}{\sqrt{2gy}}\,\dd x`},
r`El integrando no contiene $x$, y entonces se conserva $y'\frac{\partial F}{\partial y'}-F$ (identidad de Beltrami). Sale $y\,(1+y'^2)=2R$, y su solución es una **cicloide**: $x=R(\phi-\sen\phi)$, $y=R(1-\cos\phi)$, la curva que traza un punto de una rueda. Conviene bajar casi en vertical al principio, para ganar velocidad pronto. Desde cualquier punto de ella se tarda lo mismo en llegar al fondo, $\pi\sqrt{\frac Rg}$.`]},
{t:'Por qué funciona',p:[
r`La respuesta es cuántica. Según Feynman, una partícula **recorre todos los caminos**, y cada uno aporta un número complejo $e^{iS/\hbar}$. Los caminos cuya acción cambia al moverlos un poco se cancelan con sus vecinos. Solo sobreviven los próximos a la trayectoria de acción estacionaria. Para una pelota, $S$ es $10^{34}$ veces $\hbar$, y la cancelación es perfecta. Para un electrón en un átomo, $S\sim\hbar$, y no hay trayectoria que valga ([[F13.03]]).`,
r`El principio vale mucho más allá de la mecánica. Las ecuaciones de Maxwell, las de Einstein y las del modelo estándar salen todas de una acción. Hoy, proponer una teoría nueva es proponer un lagrangiano.`]}]},
formulas:[
{n:'Acción',f:r`S=\int_{t_1}^{t_2}L(q,\dot q,t)\,\dd t`,d:r`Se mide en $\mathrm{J\,s}$.`},
{n:'Principio de Hamilton',f:r`\delta S=0`,d:'Extremos e instantes fijos.'},
{n:'Euler-Lagrange',f:r`\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q}-\frac{\partial L}{\partial q}=0`,d:'Consecuencia de lo anterior.'},
{n:'Identidad de Beltrami',f:r`y'\frac{\partial F}{\partial y'}-F=\text{cte}`,d:r`Si $F(y,y')$ no contiene $x$.`},
{n:'Cicloide',f:r`x=R(\phi-\sen\phi)\quad y=R(1-\cos\phi)`,d:'Curva de descenso más rápido.'}],
ejemplo:{t:'Tobogán recto contra cicloide',p:[
r`Hay que bajar sin rozamiento desde un punto hasta otro situado $2,0\ud{m}$ más abajo y $\pi=3,14\ud{m}$ en horizontal. ¿Cuánto se tarda por una rampa recta y cuánto por la cicloide?`,
{pasos:[
['Longitud de la recta',r`$\sqrt{3,14^2+2,0^2}=3,72\ud{m}$.`],
['Aceleración',r`$g\sen\beta=9,81\cdot\frac{2,0}{3,72}=5,27\ud{m/s^2}$.`],
['Tiempo por la recta',r`$\sqrt{\frac{2\cdot3,72}{5,27}}=1,19\ud{s}$.`],
['La cicloide',r`Con $\phi=\pi$ y $R=1,0\ud{m}$, $x=\pi$ e $y=2,0$: pasa justo por el punto.`],
['Tiempo por la cicloide',r`$\pi\sqrt{\frac Rg}=\pi\sqrt{\frac{1,0}{9,81}}=1,00\ud{s}$.`]]}],
fin:['La cicloide mide 4,0 m, más que la recta, y aun así gana por dos décimas. En las dos se llega abajo con la misma velocidad, 6,3 m/s, porque eso solo depende de la altura.'],
comprueba:[['hypot(pi,2)',3.724,''],['sqrt(2*hypot(pi,2)*1[m]/(g*2/hypot(pi,2)))',1.189,'s'],['pi*sqrt(1[m]/g)',1.003,'s'],['sqrt(2*g*2[m])',6.26,'m/s'],['1[kg]*(2[s])^3/6*((g/2)^2-g*g/2)',-32.08,'J*s']]},
ejercicios:[
{nivel:'base',p:'Una partícula libre de 2 kg va a 3 m/s constantes durante 4 s, con V = 0. ¿Cuánto vale su acción, en J·s?',calc:'0.5*2[kg]*(3[m/s])^2*4[s]',r:36,u:'J*s',pista:'Energía cinética por tiempo.',sol:r`$9\cdot4=36\ud{J\,s}$.`},
{nivel:'base',p:'¿A qué altura máxima sube una pelota que vuelve a tu mano 2 s después?',calc:'g/8*(2[s])^2',r:4.91,u:'m',pista:'Tarda 1 s en caer desde lo alto.',sol:r`$\frac12\cdot9,81\cdot1^2=4,91\ud{m}$.`},
{nivel:'intermedio',p:'La misma partícula de 2 kg recorre los 12 m a 6 m/s durante 2 s y espera parada otros 2 s. ¿Cuánto vale ahora su acción, en J·s?',calc:'0.5*2[kg]*(6[m/s])^2*2[s]',r:72,u:'J*s',pista:'Quieta no suma nada.',sol:r`$36\cdot2=72\ud{J\,s}$, el doble que yendo a velocidad constante.`},
{nivel:'intermedio',p:'Una pelota de 0,5 kg vuela 1 s. ¿Cuánto vale la acción de su trayectoria real, en J·s?',calc:'-0.5[kg]*(1[s])^3/24*g^2',r:-2,u:'J*s',pista:r`$S(\alpha)$ con $\alpha=\frac g2$: $-\frac{m\tau^3g^2}{24}$.`,sol:r`$-\frac{0,5\cdot1\cdot96,2}{24}=-2\ud{J\,s}$.`},
{nivel:'carrera',p:'Un tobogán en forma de media cicloide baja 5 m. ¿Cuánto se tarda en llegar al fondo sin rozamiento?',calc:'pi*sqrt(2.5[m]/g)',r:1.59,u:'s',pista:r`La altura es $2R$.`,sol:r`$R=2,5\ud{m}$, y $\pi\sqrt{\frac{2,5}{9,81}}=1,59\ud{s}$.`},
{nivel:'carrera',p:'Un electrón va a 2200 km/s y recorre 0,33 nm. ¿Cuántas veces ħ es m·v·x, su acción aproximada?',calc:'9.109e-31[kg]*2200[km/s]*0.33[nm]/(1.0546e-34[J*s])',r:6.27,u:'',pista:r`$\frac{mvx}{\hbar}$.`,sol:r`$\frac{9,109\cdot10^{-31}\cdot2,2\cdot10^6\cdot3,3\cdot10^{-10}}{1,055\cdot10^{-34}}=6,27$, casi $2\pi$. A esa escala no hay trayectoria.`}],
errores:[
['Decir que la acción es siempre mínima','Es estacionaria. En recorridos largos puede ser un punto de silla.'],
['Comparar caminos de distinta duración','El principio de Hamilton fija los sitios y también los instantes de salida y llegada.'],
['Pensar que la partícula conoce el futuro','La condición sobre todo el camino equivale a una ecuación que se cumple en cada instante.']],
test:[
['base','¿Qué es la acción?',['La fuerza por la distancia','La suma de T − V a lo largo del viaje','El tiempo que se tarda'],1,'Depende del camino entero.'],
['base','¿Qué camino sigue la luz al cambiar de medio?',['El más corto','El de más energía','El de tiempo estacionario'],2,'Como el socorrista.'],
['base','¿Por qué no sube una pelota mucho más de lo que sube?',['Tendría que ir muy deprisa y la acción sería mayor','El aire se lo impide','Se acabaría la gravedad'],0,'Hay un punto justo.'],
['intermedio','¿Qué tienen en común los caminos que se comparan?',['La longitud','Los extremos y los instantes de salida y llegada','La velocidad inicial'],1,'Todo lo demás puede cambiar.'],
['intermedio','¿En qué unidades se mide la acción?',['Julios por segundo de duración','Vatios','Newtons'],0,r`$\mathrm{J\,s}$, como la constante de Planck.`],
['intermedio','¿Qué significa que la acción sea estacionaria?',['Que vale cero','Que no depende del tiempo','Que no cambia en primer orden al variar el camino'],2,'Como la altura en el fondo de un valle.'],
['carrera','¿Dónde se usa que los extremos están fijos?',['Al escribir la energía cinética','Al integrar por partes','Al elegir coordenadas'],1,'El término de los extremos se anula.'],
['carrera','¿Qué curva es la de descenso más rápido?',['Una cicloide','Una parábola','Un arco de circunferencia'],0,'La que traza un punto de una rueda.'],
['carrera','Según Feynman, ¿por qué se ve solo la trayectoria clásica en objetos grandes?',['Porque los demás caminos tienen energía infinita','Porque la partícula elige uno al azar','Porque los demás caminos se cancelan entre sí'],2,r`Sus fases $\frac S\hbar$ varían muy deprisa.`]],
resumen:[r`La acción es $S=\int L\,\dd t$ a lo largo de un camino.`,'El movimiento real la hace estacionaria, con extremos fijos.','De ahí salen las ecuaciones de Lagrange, iguales en cualquier coordenada.','El principio se extiende a los campos, a la relatividad y a la cuántica.'],
fuentes:[['The Feynman Lectures on Physics · Vol. II, cap. 19, The Principle of Least Action (en inglés)','https://www.feynmanlectures.caltech.edu/II_19.html'],['Wikipedia · Principio de mínima acción',wiki('Principio_de_m%C3%ADnima_acci%C3%B3n')],['Wikipedia · Curva braquistócrona',wiki('Curva_braquist%C3%B3crona')]]
})

ampliar('F05.05',{
minutos:45,
pregunta:'¿Por qué se conserva la energía?',
clave:r`Porque las leyes de la física son iguales hoy que mañana. En 1918, Emmy Noether demostró que detrás de cada **ley de conservación** hay una **simetría**. Que dé igual el momento conserva la energía. Que dé igual el sitio, el momento lineal. Que dé igual hacia dónde se mire, el momento angular.`,
objetivos:['Relacionar cada simetría con su ley de conservación.','Encontrar qué se conserva en un sistema dado.','Enunciar y aplicar el teorema de Noether.','Distinguir la energía de la función que se conserva.'],
requiere:['F05.03','F05.04','F03.07'],
abre:['F05.06','F05.08','F15.10'],
matematicas:[
{t:'Qué es una simetría',p:[
r`Algo tiene una **simetría** si, después de cambiarlo de cierta forma, queda igual. Un cuadrado se puede girar $90^\circ$. Un círculo, cualquier ángulo: es una simetría **continua**. Las que dan leyes de conservación son las continuas.`]},
{nivel:'carrera',t:'Transformaciones pequeñas',p:[
r`Una simetría continua se estudia con un paso diminuto $\varepsilon$: $q\to q+\varepsilon K(q)$. Para un giro pequeño, $x\to x-\varepsilon y$, $y\to y+\varepsilon x$. Las funciones $K$ dicen hacia dónde se mueve cada coordenada.`]}],
niveles:{
base:[
{t:'Tres simetrías, tres leyes',p:[
{tabla:{cab:['Da igual…','Porque el espacio y el tiempo…','Se conserva…'],filas:[['**cuándo** se hace el experimento','no tienen instantes especiales','la energía'],['**dónde** se hace','no tienen sitios especiales','el momento lineal'],['**hacia dónde** se orienta','no tienen direcciones especiales','el momento angular']]}},
'Si la gravedad fuera más débil los martes, se podría subir agua a un pantano el martes y soltarla el miércoles. Saldría más energía de la que se gastó. Que eso no se pueda hacer es lo mismo que decir que las leyes no cambian con los días.',
'Si solo cambia el **sitio**, pasa igual. Una mesa de billar perfecta y sin inclinar es la misma en toda su superficie, y una bola sigue con la misma velocidad. Si tiene una cuesta, ya no todos los sitios son iguales, y la bola acelera hacia abajo. A lo largo de la cuesta, sí: esa componente del momento se conserva.']},
{t:'Emmy Noether',p:[
'Emmy Noether nació en Alemania en 1882. Era de las mejores matemáticas de su época. La universidad de Gotinga no le permitió enseñar con su nombre durante años por ser mujer: las clases se anunciaban a nombre de un colega. Trabajó mucho tiempo sin sueldo. En 1933 los nazis la expulsaron por ser judía y se marchó a Estados Unidos.',
'Demostró el teorema para resolver una duda de Einstein sobre la energía en la relatividad general. Hoy es una guía para toda la física: cuando algo se conserva, se busca la simetría, y al revés.']}],
intermedio:[
{t:'Mirar el problema antes de calcular',p:[
r`Basta con preguntar qué se puede cambiar sin que cambie $L$.`,
{tabla:{cab:['Sistema','Simetrías','Se conserva'],filas:[['Proyectil sin aire','tiempo, horizontal',r`$E$, $p_x$, $p_y$`],['Planeta','tiempo, giros',r`$E$, $\vec J$`],['Carga cerca de un hilo cargado infinito','tiempo, a lo largo del hilo, giro alrededor',r`$E$, $p_z$, $J_z$`],['Cuenta en un aro que gira a la fuerza','ninguna de las del espacio',r`una función que no es $E$`],['Dos partículas que se atraen','tiempo, mover las dos a la vez, giros',r`$E$, $\vec p$ total, $\vec J$ total`]]}},
r`Una trampa habitual es un sistema que se mueve por una **hélice**, como una cuenta en un muelle vertical. Ni subir ni girar dejan todo igual, pero hacer las dos cosas a la vez, sí. Se conserva una combinación, $J_z+\frac{h}{2\pi}p_z$, con $h$ el paso de la hélice.`]},
{t:'Con coordenadas cíclicas',p:[
r`Es el caso más sencillo del teorema. Si $L$ no contiene $x$, desplazar $x$ es una simetría y $p_x=\frac{\partial L}{\partial\dot x}$ se conserva. Con dos partículas de potencial $V(x_1-x_2)$, ninguna de las dos es cíclica. Pero al mover ambas lo mismo, $L$ no cambia, y se conserva $p_1+p_2$. Es la tercera ley de Newton vista de otra manera.`]}],
carrera:[
{t:'El teorema',p:[
r`Si el cambio $q_j\to q_j+\varepsilon K_j(q)$ deja $L$ igual, o lo cambia solo en una derivada total $\varepsilon\frac{\dd F}{\dd t}$, entonces se conserva`,
{f:r`G=\sum_j\frac{\partial L}{\partial\dot q_j}\,K_j-F`},
r`La demostración cabe en una línea. $\delta L=\sum\left(\frac{\partial L}{\partial q_j}K_j+\frac{\partial L}{\partial\dot q_j}\dot K_j\right)$. Con la ecuación de Lagrange, el primer término es $\frac{\dd}{\dd t}\left(\frac{\partial L}{\partial\dot q_j}\right)K_j$, y todo junto es $\frac{\dd}{\dd t}\sum p_jK_j$. Como también vale $\frac{\dd F}{\dd t}$, la diferencia no cambia.`,
{lista:[r`**Traslación**: $K=\hat n$ para todas las partículas. $G=\hat n\cdot\sum\vec p_i$.`,r`**Rotación**: $\vec K_i=\hat n\times\vec r_i$. $G=\hat n\cdot\sum\vec r_i\times\vec p_i$.`,r`**Cambio de sistema inercial**: $\vec K=\vec u\,t$, y $L$ cambia en una derivada total. Se conserva $\vec p\,t-M\vec r_{cm}$: el centro de masas va a velocidad constante.`]}]},
{t:'El tiempo es un caso aparte',p:[
r`Si $L$ no depende **explícitamente** del tiempo, se conserva la **función energía**`,
{f:r`h=\sum_j\dot q_j\,\frac{\partial L}{\partial\dot q_j}-L`},
r`En general, $\frac{\dd h}{\dd t}=-\frac{\partial L}{\partial t}$. Si las ligaduras no dependen del tiempo y el potencial no depende de la velocidad, $h=T+V$, la energía. Si no, pueden no coincidir. En el aro que gira a $\omega$ constante,`,
{f:r`h=\tfrac12mR^2\dot\theta^2-\tfrac12mR^2\omega^2\sen^2\theta-mgR\cos\theta`},
r`se conserva y no es la energía, que sí cambia, porque el motor que mantiene el giro hace trabajo.`]},
{t:'Hasta dónde llega',p:[
r`Las simetrías **discretas**, como la imagen en un espejo, no dan leyes de conservación en mecánica clásica, aunque sí en cuántica. En una teoría de **campos**, cada simetría continua da una corriente conservada, $\partial_\mu j^\mu=0$. La conservación de la carga eléctrica viene de que la fase de la función de onda se puede elegir libremente ([[F15.10]]).`,
r`Y el teorema dice también cuándo una ley **falla**. En un universo que se expande, el tiempo sí tiene una dirección con historia, y la energía de la luz que viaja por él no se conserva: se enrojece y la pierde ([[F16.08]]). El potencial de Kepler tiene una simetría escondida, más allá de los giros. Es la causa de que las órbitas se cierren, y su cantidad conservada es el **vector de Laplace-Runge-Lenz**, $\vec A=\vec p\times\vec J-GMm^2\,\hat r$, que apunta siempre al perihelio.`]}]},
formulas:[
{n:'Teorema de Noether',f:r`G=\sum_j\frac{\partial L}{\partial\dot q_j}\,K_j-F=\text{cte}`,d:r`Si $q_j\to q_j+\varepsilon K_j$ cambia $L$ en $\varepsilon\frac{\dd F}{\dd t}$, o nada.`},
{n:'Función energía',f:r`h=\sum_j\dot q_j\frac{\partial L}{\partial\dot q_j}-L`,d:r`Constante si $\frac{\partial L}{\partial t}=0$.`},
{n:'Momento total',f:r`\sum_i\vec p_i=\text{cte}`,d:'Simetría al trasladar todo el sistema.'},
{n:'Momento angular total',f:r`\sum_i\vec r_i\times\vec p_i=\text{cte}`,d:'Simetría al girar todo el sistema.'}],
ejemplo:{t:'La cuenta en la hélice',p:[
r`Una cuenta de $20\ud{g}$ desliza sin rozamiento por una hélice vertical de radio $5,0\ud{cm}$ y paso $4,0\ud{cm}$. Se suelta en reposo. ¿Qué velocidad lleva tras bajar $30\ud{cm}$? ¿Cuánto tarda? ¿Se conserva su momento angular respecto al eje?`,
{pasos:[
['Coordenada',r`El ángulo $\phi$. La altura es $z=-\frac{h}{2\pi}\phi=-b\phi$, con $b=0,637\ud{cm}$.`],
['Lagrangiano',r`$L=\frac12m(R^2+b^2)\dot\phi^2+mgb\,\phi$.`],
['Energía',r`$L$ no contiene el tiempo: $T+V$ se conserva. $v=\sqrt{2\cdot9,81\cdot0,30}=2,43\ud{m/s}$.`],
['Aceleración en vertical',r`$\ddot z=\frac{g\,b^2}{R^2+b^2}=\frac{9,81\cdot0,405}{25,4}=0,156\ud{m/s^2}$.`],
['Tiempo',r`$\sqrt{\frac{2\cdot0,30}{0,156}}=1,96\ud{s}$, ocho veces más que en caída libre.`],
['Momento angular',r`$mR^2\dot\phi$ crece. Con la gravedad, ni el giro ni la hélice son simetrías.`]]}],
fin:['Sin gravedad, la hélice sí sería una simetría, y la cuenta iría a velocidad constante. La velocidad final no depende de la forma del alambre. Eso lo garantiza la simetría en el tiempo, sin resolver la ecuación.'],
comprueba:[['sqrt(2*g*30[cm])',2.426,'m/s'],['g*(4/(2*pi))^2/(25+(4/(2*pi))^2)',0.1565,'m/s^2'],['sqrt(2*30[cm]/(g*(4/(2*pi))^2/(25+(4/(2*pi))^2)))',1.958,'s'],['sqrt(2*30[cm]/g)',0.247,'s']]},
ejercicios:[
{nivel:'base',p:'Un patinador de 60 kg y otro de 80 kg, parados, se empujan. El primero sale a 2 m/s. ¿A qué velocidad sale el segundo?',calc:'60[kg]*2[m/s]/(80[kg])',r:1.5,u:'m/s',pista:'El momento total sigue siendo cero.',sol:r`$\frac{60\cdot2}{80}=1,5\ud{m/s}$, en sentido contrario.`},
{nivel:'base',p:'Una patinadora gira a 2 vueltas por segundo con un momento de inercia de 3 kg·m² y lo baja a 1,2. ¿A cuántas vueltas por segundo gira después?',calc:'2*3/1.2',r:5,u:'',pista:'Se conserva el momento angular.',sol:r`$2\cdot\frac{3}{1,2}=5$ vueltas por segundo.`},
{nivel:'intermedio',p:'Un cometa pasa a 0,6 ua del Sol a 54 km/s. ¿A qué velocidad va en su punto más lejano, a 35 ua?',calc:'54[km/s]*0.6/35',r:0.926,u:'km/s',pista:r`$rv$ es igual en los dos puntos, porque la velocidad es perpendicular al radio.`,sol:r`$54\cdot\frac{0,6}{35}=0,926\ud{km/s}$.`},
{nivel:'intermedio',p:'Un proyectil de 3 kg sale a 40 m/s con 60° de elevación. ¿Cuánto vale la componente de su momento que se conserva?',calc:'3[kg]*40[m/s]*cos(60[°])',r:60,u:'kg*m/s',pista:'La horizontal.',sol:r`$3\cdot40\cdot0,5=60\ud{kg\,m/s}$.`},
{nivel:'carrera',p:'Una cuenta de 0,1 kg está en un aro de 0,5 m que gira a 6 rad/s, quieta respecto a él a 90°. ¿Cuánto vale la función energía h?',calc:'-0.5*0.1[kg]*(0.5[m]*6[rad/s])^2',r:-0.45,u:'J',pista:r`$-\frac12mR^2\omega^2\sen^2\theta-mgR\cos\theta$.`,sol:r`$-0,5\cdot0,1\cdot9=-0,45\ud{J}$. La energía, con el mismo origen, es de $+0,45\ud{J}$.`},
{nivel:'carrera',p:'Una cuenta de 10 g se mueve sin gravedad por una hélice de 3 cm de radio y 8π cm de paso. Gira a 20 rad/s. ¿Cuánto vale su energía cinética, en milijulios?',calc:'0.5*0.01[kg]*((3[cm])^2+(4[cm])^2)*(20[rad/s])^2',r:5,u:'mJ',pista:r`$b=\frac{h}{2\pi}=4\ud{cm}$ y $T=\frac12m(R^2+b^2)\dot\phi^2$.`,sol:r`$0,5\cdot0,01\cdot0,0025\cdot400=0,005\ud{J}=5\ud{mJ}$, constante.`}],
errores:[
['Decir que la energía se conserva siempre','Solo si las leyes que rigen el sistema no dependen del tiempo. Con un motor que mueve una ligadura, cambia.'],
['Buscar la simetría en la trayectoria','Es de las leyes, no del movimiento. Una elipse no es simétrica al girarla, y el momento angular se conserva.'],
['Creer que cualquier simetría sirve','Tiene que ser continua. La de un espejo no da una ley en mecánica clásica.']],
test:[
['base','¿Qué se conserva porque las leyes son iguales hoy y mañana?',['El momento lineal','La energía','La masa'],1,'Simetría en el tiempo.'],
['base','¿Qué se conserva porque no hay direcciones especiales?',['La energía','La velocidad','El momento angular'],2,'Simetría al girar.'],
['base','¿Qué demostró Emmy Noether?',['Que las simetrías dan leyes de conservación','Que la energía es masa','Que el espacio es curvo'],0,'En 1918.'],
['intermedio','¿Qué componente del momento conserva un proyectil sin aire?',['La vertical','Todas','La horizontal'],2,'En vertical, la altura no da igual.'],
['intermedio','Una partícula va por una hélice sin gravedad. ¿Qué transformación deja todo igual?',['Solo subir','Girar y subir a la vez','Solo girar'],1,'Se conserva una combinación.'],
['intermedio',r`Dos partículas interactúan con $V(x_1-x_2)$. ¿Qué se conserva?`,['El momento total','El momento de cada una','La energía de cada una'],0,'Mover las dos a la vez no cambia nada.'],
['carrera',r`¿Cuándo coincide $h$ con la energía?`,['Siempre','Cuando L no contiene las coordenadas','Cuando las ligaduras no dependen del tiempo'],2,'Y el potencial no depende de la velocidad.'],
['carrera','¿Qué se conserva en un aro que gira a velocidad fija?',['h, pero no la energía','La energía, pero no h','Las dos'],0,'El motor hace trabajo.'],
['carrera','¿Por qué pierde energía la luz de las galaxias lejanas?',['Porque choca con el polvo','Porque el universo cambia con el tiempo','Porque los fotones se cansan'],1,'Falta la simetría que la conservaría.']],
resumen:['Cada simetría continua da una cantidad conservada.','Tiempo, energía. Espacio, momento lineal. Giros, momento angular.',r`La función $h=\sum\dot qp-L$ se conserva si $L$ no depende del tiempo, y a veces no es la energía.`,'El teorema de Noether dice también cuándo una ley deja de valer.'],
fuentes:[['Wikipedia · Teorema de Noether',wiki('Teorema_de_Noether')],['David Tong, Universidad de Cambridge · Classical Dynamics, The Lagrangian Formalism (en inglés)',TONG+'S2.html'],['MIT OpenCourseWare · 8.09, A Review of Analytical Mechanics (en inglés)',MIT+'1/']]
})

ampliar('F05.06',{
minutos:55,
pregunta:'¿Gira la Luna alrededor de la Tierra, o las dos alrededor de otra cosa?',
clave:r`Las dos giran alrededor de su **centro de masas**, que está dentro de la Tierra, a unos $4700\ud{km}$ de su centro. El problema parece de dos cuerpos, pero se puede convertir en el de uno solo que se mueve en un potencial. Con las leyes de conservación, se resuelve en una línea.`,
objetivos:['Reducir dos cuerpos a uno.','Usar el potencial efectivo.','Clasificar órbitas por su energía.','Deducir la forma de las órbitas de Kepler.'],
requiere:['F05.03','F05.05','F03.11'],
abre:['F13.09','F15.05','F16.06'],
matematicas:[
{t:'Centro de masas',p:[
r`Con dos masas a distancia $r$, el centro de masas está a $\frac{m_2}{m_1+m_2}r$ de la primera. Si la primera pesa $81$ veces más, a $\frac{1}{82}$ de la distancia: casi encima de ella.`]},
{nivel:'intermedio',t:'Leer un potencial',p:[
r`Se dibuja $V(r)$ y una línea horizontal a la altura de la energía. El cuerpo solo puede estar donde la línea va **por encima** de la curva. Donde se cruzan, se para y da la vuelta: son los **puntos de retorno**.`]},
{nivel:'carrera',t:'Cónicas en polares',p:[
r`$r=\frac{p}{1+e\cos\varphi}$ es una circunferencia si $e=0$, una elipse si $e<1$, una parábola si $e=1$ y una rama de hipérbola si $e>1$. El origen está en un **foco**. El punto más próximo está en $\varphi=0$, a $\frac{p}{1+e}$.`]}],
niveles:{
base:[
{t:'Un baile de dos',p:[
'La Tierra atrae a la Luna, y la Luna a la Tierra con la misma fuerza. Las dos se mueven. Es como una persona mayor que hace girar a un niño agarrado de las manos: el niño describe un círculo grande, y el adulto, uno pequeño, pero nadie está quieto.',
'El punto alrededor del cual giran es el **centro de masas**. Con el Sol y Júpiter cae justo fuera de la superficie del Sol. Desde otra estrella, no se vería a Júpiter, pero sí al Sol tambaleándose cada doce años. Así se encontró en 1995 el primer planeta alrededor de otra estrella parecida al Sol.',
{figura:esquema({alto:230,titulo:'Dos cuerpos girando alrededor de su centro de masas',piezas:[
['circulo',280,115,95,{color:'var(--c1)',raya:true}],['circulo',280,115,32,{color:'var(--c2)',raya:true}],['linea',248,115,375,115,{color:'var(--gris)',raya:true}],['circulo',248,115,18,{color:'var(--c2)',relleno:'var(--c2)'}],['circulo',375,115,9,{color:'var(--c1)',relleno:'var(--c1)'}],['circulo',280,115,3,{color:'var(--tinta)',relleno:'var(--tinta)'}],
['flecha',375,106,375,66,'',{color:'var(--c1)'}],['flecha',248,133,248,160,'',{color:'var(--c2)'}],['texto',280,62,'centro de masas',{}]]}),pie:'El pesado se mueve poco y el ligero, mucho. Siempre están en lados opuestos.'}]},
{t:'Órbitas para todos los gustos',p:[
'Si lanzas algo desde una montaña altísima, sin aire, lo que hace depende de la velocidad.',
{lista:['**Poca**: cae.','**La justa**: da vueltas en círculo.','**Algo más**: una elipse.','**La de escape o más**: se va y no vuelve.']},
'Todas las que vuelven son elipses con el cuerpo central en un **foco**, no en el centro. Cerca de él va deprisa, y lejos, despacio. ¿Y por qué no se cae en línea recta? Porque ya se mueve de lado. Para caer del todo tendría que perder el giro, y nadie se lo quita.']}],
intermedio:[
{t:'De dos a uno',p:[
r`Se usan la posición del centro de masas y la **separación** $\vec r=\vec r_1-\vec r_2$. La energía cinética se parte en dos trozos que no se mezclan:`,
{f:r`T=\tfrac12M\,v_{cm}^2+\tfrac12\mu\,\dot r^{\,2}\qquad\mu=\frac{m_1m_2}{m_1+m_2}`},
r`$\mu$ es la **masa reducida**. El centro de masas va en línea recta a velocidad constante y se olvida. Queda **una** partícula de masa $\mu$ en el potencial $V(r)$. Si una masa es mucho mayor, $\mu$ es casi la pequeña. Si son iguales, la mitad de una.`,
r`En un átomo de hidrógeno, $\mu$ es un $0,05\ud{\%}$ menor que la masa del electrón. En el deuterio, con doble núcleo, algo menos. La diferencia desplaza las líneas de su luz, y así se descubrió el deuterio.`]},
{t:'El potencial efectivo',p:[
r`El momento angular $J=\mu r^2\dot\varphi$ se conserva: el movimiento está en un plano, y se barren áreas iguales en tiempos iguales. Se despeja $\dot\varphi$ y se mete en la energía:`,
{f:r`E=\tfrac12\mu\,\dot r^2+V_{ef}(r)\qquad V_{ef}=V(r)+\frac{J^2}{2\mu r^2}`},
r`El segundo término es la **barrera centrífuga**. Aleja del centro. Todo queda como un movimiento en **una sola dimensión**.`,
{figura:grafica({x:[0,8],y:[-.7,.7],ejeX:'distancia (relativa a la órbita circular)',ejeY:'energía (relativa)',titulo:'Potencial efectivo de una órbita de Kepler',series:[{puntos:Array.from({length:381},(_,i)=>.4+i/50).map(r=>[r,.5/r/r-1/r]).filter(p=>p[1]<=.7),nombre:'potencial efectivo'},{puntos:Array.from({length:331},(_,i)=>1.4+i/50).map(r=>[r,-1/r]),nombre:'gravedad sola',raya:true,color:'var(--gris)'},{puntos:[[4-Math.sqrt(8),-.125],[4+Math.sqrt(8),-.125]],nombre:'órbita elíptica',color:'var(--c2)'}],marcas:[{x:1,y:-.5,texto:'circular'}]}),pie:'Con energía negativa, el cuerpo va y viene entre dos distancias. Con energía cero o positiva, se escapa.'}]}],
carrera:[
{t:'La forma de la órbita',p:[
r`Se busca $r(\varphi)$ y no $r(t)$. Con $u=\frac1r$ y $\dot\varphi=\frac{Ju^2}{\mu}$, la ecuación radial se convierte en la de **Binet**:`,
{f:r`\frac{\dd^2u}{\dd\varphi^2}+u=-\frac{\mu}{J^2u^2}\,F\!\left(\frac1u\right)`},
r`Con $F=-\frac{k}{r^2}$, el segundo miembro es una constante, $\frac{\mu k}{J^2}$, y es un oscilador armónico desplazado. La solución es una cónica:`,
{f:r`r=\frac{p}{1+e\cos\varphi}\qquad p=\frac{J^2}{\mu k}\qquad e=\sqrt{1+\frac{2EJ^2}{\mu k^2}}`},
r`El semieje mayor depende solo de la energía, $a=-\frac{k}{2E}$, y el periodo, solo de $a$: $T=2\pi\sqrt{\frac{\mu a^3}{k}}$. Con la gravedad, $k=Gm_1m_2$, y la tercera ley de Kepler lleva la **suma** de las masas: $T^2=\frac{4\pi^2a^3}{G(m_1+m_2)}$. Así se pesan las estrellas dobles.`]},
{t:'¿Por qué se cierran las órbitas?',p:[
r`En un potencial cualquiera, la distancia oscila con un periodo y el ángulo avanza con otro, y sale una **roseta**. Para una órbita casi circular en $V\propto r^n$, entre dos perihelios se avanza`,
{f:r`\Delta\varphi=\frac{2\pi}{\sqrt{n+2}}`},
r`Con $n=-1$, $2\pi$: una elipse cerrada. Con $n=2$, el muelle, $\pi$: una elipse con el centro en el origen. El **teorema de Bertrand** demuestra que son los únicos potenciales en los que toda órbita limitada se cierra. Cualquier desviación hace girar la elipse. La de Mercurio gira $574$ segundos de arco por siglo. Los demás planetas explican $531$. Los $43$ que faltaban fueron la primera prueba de la relatividad general ([[F12.10]]).`,
r`Si el potencial es más atractivo que $-\frac{1}{r^2}$, la barrera centrífuga ya no protege, y con poco momento angular se **cae al centro**. Cerca de un agujero negro ocurre eso.`]},
{t:'Dispersión',p:[
r`Con $E>0$ el cuerpo llega de lejos, se desvía y se va. $b$ es el **parámetro de impacto**, la distancia a la que pasaría sin fuerza. Para $V=\frac kr$, el ángulo de desviación cumple`,
{f:r`\tg\frac\theta2=\frac{|k|}{2Eb}\qquad\qquad\frac{\dd\sigma}{\dd\Omega}=\left(\frac{k}{4E}\right)^2\frac{1}{\sen^4(\theta/2)}`},
r`La segunda es la **sección eficaz de Rutherford**. En $1911$ explicó por qué algunas partículas alfa rebotaban en una lámina de oro: la carga positiva del átomo está concentrada en un núcleo diminuto. Es la fórmula con la que se empezó a mirar dentro de la materia.`]}]},
formulas:[
{n:'Masa reducida',f:r`\mu=\frac{m_1m_2}{m_1+m_2}`,d:'Siempre menor que la menor de las dos.'},
{n:'Potencial efectivo',f:r`V_{ef}(r)=V(r)+\frac{J^2}{2\mu r^2}`,d:r`$J$, momento angular.`},
{n:'Órbita de Kepler',f:r`r=\frac{p}{1+e\cos\varphi}`,d:r`$p=\frac{J^2}{\mu k}$, para $V=-\frac kr$.`},
{n:'Energía y tamaño',f:r`E=-\frac{k}{2a}`,d:r`$a$, semieje mayor. No depende de la excentricidad.`},
{n:'Tercera ley de Kepler',f:r`T^2=\frac{4\pi^2a^3}{G(m_1+m_2)}`,d:'Con la suma de las masas.'}],
ejemplo:{t:'De la Tierra a Marte',p:[
r`Una nave sale de la órbita de la Tierra, de $1,00\ud{ua}$ de radio, por una elipse que roza la de Marte, de $1,524\ud{ua}$. Es la **transferencia de Hohmann**. ¿Qué velocidad necesita al salir, respecto al Sol, y cuánto tarda? La Tierra va a $29,8\ud{km/s}$.`,
{pasos:[
['Semieje mayor',r`$a=\frac{1,00+1,524}{2}=1,262\ud{ua}$.`],
['Energía por unidad de masa',r`$\frac{v^2}{2}-\frac{GM}{r}=-\frac{GM}{2a}$, y $v^2=GM\left(\frac2r-\frac1a\right)$.`],
['En unidades de la Tierra',r`$v_T^2=\frac{GM}{1\ud{ua}}$. $\frac{v}{v_T}=\sqrt{2-\frac{1}{1,262}}=1,099$.`],
['Velocidad',r`$1,099\cdot29,8=32,7\ud{km/s}$, $2,9\ud{km/s}$ más que la Tierra.`],
['Tiempo',r`Medio periodo: $\frac12\cdot1,262^{3/2}=0,709$ años, $259$ días.`],
['Excentricidad',r`$\frac{1,524-1,00}{1,524+1,00}=0,208$.`]]}],
fin:['Es el camino que gasta menos combustible, y por eso las sondas tardan entre siete y nueve meses. Marte tiene que estar en el sitio justo al llegar, y esa ocasión se repite solo cada 26 meses.'],
comprueba:[['sqrt(2-1/1.262)*29.8[km/s]',32.75,'km/s'],['0.5*sqrt(1.262^3)*365.25[d]',258.9,'d'],['0.524/2.524',0.2076,''],['384400[km]*7.342e22/(5.972e24+7.342e22)',4668,'km'],['1/(1-1/1.881)/1[Hz]*1[Hz]*12',25.6,'']]},
ejercicios:[
{nivel:'base',p:'Un adulto de 80 kg y un niño de 20 kg giran cogidos de las manos, con sus centros a 1,5 m. ¿A qué distancia del adulto está el punto alrededor del que giran, en centímetros?',calc:'1.5[m]*20/100',r:30,u:'cm',pista:r`$\frac{m_2}{m_1+m_2}r$.`,sol:r`$1,5\cdot\frac{20}{100}=0,3\ud{m}=30\ud{cm}$.`},
{nivel:'base',p:'Una estrella da vueltas a otra en una órbita cuyo punto más cercano está a 2 ua y el más lejano a 8. ¿Cuánto mide el semieje mayor, en ua?',calc:'(2+8)/2',r:5,u:'',pista:'La mitad de la distancia entre los extremos.',sol:r`$\frac{2+8}{2}=5\ud{ua}$.`},
{nivel:'intermedio',p:'Una molécula de monóxido de carbono tiene un carbono de 12 unidades de masa y un oxígeno de 16. ¿Cuánto vale su masa reducida, en esas unidades?',calc:'12*16/28',r:6.86,u:'',pista:r`$\frac{m_1m_2}{m_1+m_2}$.`,sol:r`$\frac{192}{28}=6,86$.`},
{nivel:'intermedio',p:'Dos estrellas giran una alrededor de otra cada 50 años con un semieje mayor de 20 ua. ¿Cuánto suman sus masas, en masas del Sol?',calc:'20^3/50^2',r:3.2,u:'',pista:r`En años, ua y masas solares, $m_1+m_2=\frac{a^3}{T^2}$.`,sol:r`$\frac{8000}{2500}=3,2$. Es casi el caso de Sirio.`},
{nivel:'carrera',p:'¿Cuántos grados avanza el perihelio en cada vuelta en una órbita casi circular con V proporcional a r, es decir, fuerza constante?',calc:'360/sqrt(3)',r:208,u:'',pista:r`$\frac{360}{\sqrt{n+2}}$ con $n=1$ es el ángulo entre dos perihelios.`,sol:r`$\frac{360}{\sqrt3}=208$ grados entre un perihelio y el siguiente. No se cierra.`},
{nivel:'carrera',p:'Una partícula alfa de 5 MeV se acerca de frente a un núcleo de oro, de carga 79. ¿A qué distancia mínima llega, en femtómetros, si el núcleo no se mueve?',calc:'8.988e9[N*m^2/C^2]*2*79*(1.602e-19[C])^2/(5[MeV])',r:45.5,u:'fm',pista:r`$E=\frac kr$, con $k=\frac{2\cdot79\,e^2}{4\pi\varepsilon_0}$.`,sol:r`$\frac{158\cdot1,44\ud{MeV\,fm}}{5\ud{MeV}}=45,5\ud{fm}$, seis veces el radio del núcleo.`}],
errores:[
['Poner el Sol en el centro de la elipse','Está en un foco. En el centro está solo para un muelle.'],
['Creer que la fuerza centrífuga es otra fuerza que añadir','El término centrífugo ya es la energía cinética del giro. Contarlo dos veces es un error.'],
['Usar la masa de un cuerpo cuando son parecidos','En la tercera ley entra la suma, y en la energía, la masa reducida.']],
test:[
['base','¿Alrededor de qué gira la Tierra por culpa de la Luna?',['De la Luna','De nada, porque la Tierra no se mueve','Del centro de masas de las dos'],2,'Está dentro de la Tierra.'],
['base','¿En qué parte de su órbita va más deprisa un planeta?',['Cuando está más cerca del Sol','Cuando está más lejos','Siempre va igual'],0,'Barre áreas iguales en tiempos iguales.'],
['base','¿Dónde está el Sol en una órbita elíptica?',['En el centro','En un foco','En un extremo'],1,'Primera ley de Kepler.'],
['intermedio','¿Cuánto vale la masa reducida de dos cuerpos iguales?',['El doble de uno','La mitad de uno','Lo mismo que uno'],1,r`$\frac{m^2}{2m}$.`],
['intermedio','¿Qué energía total tiene un cuerpo en una órbita que se cierra?',['Positiva','Cero','Negativa'],2,'Con el cero en el infinito.'],
['intermedio','¿Qué impide que un planeta caiga al Sol?',['El término centrífugo del potencial efectivo','La presión de la luz','La atracción de los demás planetas'],0,'Es la conservación del momento angular.'],
['carrera','¿De qué depende el semieje mayor de una órbita de Kepler?',['Solo del momento angular','Solo de la energía','De los dos'],1,r`$a=-\frac{k}{2E}$.`],
['carrera','¿En qué potenciales se cierran todas las órbitas limitadas?',['En todos los atractivos','Solo en el de la gravedad','En el de Kepler y en el del muelle'],2,'Teorema de Bertrand.'],
['carrera','¿Qué mostró el experimento de Rutherford?',['Que la carga positiva está concentrada en un núcleo','Que los electrones giran en órbitas','Que los átomos son macizos'],0,'Algunas partículas rebotaban.']],
resumen:['Dos cuerpos equivalen a uno de masa reducida que se mueve en el potencial mutuo.',r`El momento angular aporta una barrera $\frac{J^2}{2\mu r^2}$.`,'Con la gravedad, las órbitas son cónicas con un foco en el otro cuerpo.','El tamaño lo fija la energía, y la forma, también el momento angular.'],
fuentes:[['Wikipedia · Problema de los dos cuerpos',wiki('Problema_de_los_dos_cuerpos')],['Wikipedia · Teorema de Bertrand',wiki('Teorema_de_Bertrand')],['David Tong, Universidad de Cambridge · Classical Dynamics, The Lagrangian Formalism (en inglés)',TONG+'S2.html']]
})

ampliar('F05.07',{
minutos:55,
pregunta:'¿Por qué dos péndulos unidos se pasan el movimiento el uno al otro?',
clave:r`Cuelga dos péndulos iguales de una cuerda floja y empuja uno. Al rato se para, y el otro oscila con toda la energía. Después vuelve. Detrás de ese vaivén hay dos movimientos sencillos, los **modos normales**, cada uno con su frecuencia. Cualquier vibración, por enredada que parezca, es una suma de ellos.`,
objetivos:['Reconocer los modos normales de un sistema.','Calcular sus frecuencias con matrices.','Construir un movimiento sumando modos.','Aplicarlo a una cadena de átomos.'],
requiere:['F05.03','F09.01'],
abre:['F14.04','Q11.05'],
matematicas:[
{t:'Sumar dos vaivenes',p:[
r`Dos oscilaciones de frecuencias casi iguales, sumadas, dan una que crece y se apaga despacio: las **pulsaciones** de [[F09.08]]. El ritmo del vaivén lento es la diferencia de las dos frecuencias.`]},
{nivel:'intermedio',t:'Determinante de dos por dos',p:[
r`El sistema $ax+by=0$, $cx+dy=0$ tiene siempre la solución $x=y=0$. Solo tiene otras si $ad-bc=0$. Ese número es el **determinante**. Al exigir que valga cero, salen las frecuencias.`]},
{nivel:'carrera',t:'Valores y vectores propios',p:[
r`Un vector $\vec a$ es **propio** de una matriz $A$ si $A\vec a=\lambda\vec a$: la matriz solo lo estira. Una matriz simétrica tiene tantos vectores propios perpendiculares entre sí como dimensiones. En las direcciones de esos vectores, el problema se separa en trozos independientes.`]}],
niveles:{
base:[
{t:'Dos maneras tranquilas de moverse',p:[
'Dos péndulos iguales, unidos por un muelle suave. Hay dos formas especiales de soltarlos.',
{lista:['**Juntos.** Los dos hacia el mismo lado. El muelle no se estira ni se encoge, y oscilan como si no existiera.','**Enfrentados.** Uno a cada lado. El muelle ayuda a volver, y oscilan un poco más deprisa.']},
'En ambos casos el movimiento se repite siempre igual. Son los **modos normales**. Si en cambio apartas solo uno, estás haciendo mitad de cada. Como sus ritmos son distintos, se van desfasando, y la energía pasa de un péndulo al otro y vuelve.',
{figura:grafica({x:[0,40],y:[-2.6,2.6],ejeX:'tiempo (periodos)',ejeY:'desplazamiento (cada uno en su sitio)',titulo:'Dos péndulos acoplados: al soltar solo uno, se turnan',series:[{puntos:Array.from({length:1601},(_,i)=>i/40).map(t=>[t,1.3+.5*(Math.cos(2*Math.PI*t)+Math.cos(2*Math.PI*1.05*t))]),nombre:'péndulo 1'},{puntos:Array.from({length:1601},(_,i)=>i/40).map(t=>[t,-1.3+.5*(Math.cos(2*Math.PI*t)-Math.cos(2*Math.PI*1.05*t))]),nombre:'péndulo 2',color:'var(--c2)'}]}),pie:'Cuando uno se para, el otro oscila al máximo. Aquí el modo enfrentado va un 5 % más deprisa.'}]},
{t:'Todo vibra en sus modos',p:[
{lista:['Un **puente** o un **rascacielos** tiene los suyos. Los ingenieros los calculan para que ni el viento ni los pasos coincidan con ninguno.','Una **molécula** de agua tiene tres. La de dióxido de carbono, cuatro, y con ellos absorbe el calor que la Tierra emite. Es el efecto invernadero.','El **Sol** y la **Tierra** suenan como campanas, y por sus modos se sabe cómo son por dentro.','El **altavoz**, la guitarra o el cuerpo de un violín suenan como suenan por la mezcla de sus modos.']},
'La regla es sencilla: hay tantos modos como maneras independientes de moverse.']}],
intermedio:[
{t:'Dos masas y tres muelles',p:[
r`Dos masas $m$ entre dos paredes, con muelles $k$ en los extremos y $k'$ en el centro. Las ecuaciones son`,
{f:r`m\ddot x_1=-kx_1-k'(x_1-x_2)\qquad m\ddot x_2=-kx_2-k'(x_2-x_1)`},
r`Están acopladas, pero al **sumarlas** y al **restarlas** se separan:`,
{f:r`m(\ddot x_1+\ddot x_2)=-k\,(x_1+x_2)`},
{f:r`m(\ddot x_1-\ddot x_2)=-(k+2k')\,(x_1-x_2)`},
r`Las frecuencias son $\omega_1=\sqrt{\frac km}$, juntos, y $\omega_2=\sqrt{\frac{k+2k'}{m}}$, enfrentados. $x_1+x_2$ y $x_1-x_2$ son las **coordenadas normales**.`]},
{t:'El método general',p:[
r`Se busca una solución en la que todo oscile con la misma frecuencia, $x_j=a_j\cos\omega t$. Las ecuaciones pasan a ser algebraicas:`,
{f:r`(k+k'-m\omega^2)\,a_1-k'a_2=0\qquad -k'a_1+(k+k'-m\omega^2)\,a_2=0`},
r`Solo hay solución si el determinante es cero, $(k+k'-m\omega^2)^2=k'^2$. Salen las dos frecuencias, y para cada una, la proporción $\frac{a_2}{a_1}$: $1$ o $-1$. El movimiento general es la suma de los dos, con las amplitudes y las fases que pidan las condiciones iniciales.`]}],
carrera:[
{t:'Pequeñas oscilaciones, en general',p:[
r`Alrededor de un equilibrio estable, con $\eta_j$ las desviaciones, basta con quedarse en el segundo orden:`,
{f:r`L=\tfrac12\,\dot\eta^{\mathsf T}M\,\dot\eta-\tfrac12\,\eta^{\mathsf T}K\,\eta\qquad K_{ij}=\left.\frac{\partial^2V}{\partial q_i\,\partial q_j}\right|_0`},
{f:r`(K-\omega^2M)\,\vec a=0\qquad\Rightarrow\qquad\det(K-\omega^2M)=0`},
r`$M$ y $K$ son simétricas, y $M$ es definida positiva. Entonces todas las $\omega^2$ son **reales**, y los modos son ortogonales con la masa como regla: $\vec a_r^{\mathsf T}M\,\vec a_s=0$. En coordenadas normales, $L=\sum\frac12(\dot Q_r^2-\omega_r^2Q_r^2)$: osciladores **independientes**, cada uno con su energía. Un valor $\omega^2<0$ indica que el equilibrio es inestable, y $\omega=0$, que el sistema puede desplazarse o girar entero sin esfuerzo.`]},
{t:'Una molécula lineal',p:[
r`En el CO₂, dos oxígenos de masa $m$ y un carbono de masa $M$ en línea, unidos por muelles $k$. A lo largo de la línea hay tres modos:`,
{tabla:{cab:['Modo',r`$\omega^2$`,'Movimiento'],filas:[['Traslación','0','los tres a la vez'],['Simétrico',r`$\frac km$`,'los oxígenos se alejan del carbono, que está quieto'],['Antisimétrico',r`$\frac km\left(1+\frac{2m}{M}\right)$`,'el carbono va contra los dos oxígenos']]}},
r`El cociente de frecuencias que se predice es $\sqrt{1+\frac{32}{12}}=1,91$. El medido, $\frac{2349}{1333}=1,76$: bastante bien para un modelo con un solo muelle. El simétrico no cambia el momento dipolar y no absorbe luz infrarroja. Los demás, sí ([[Q11.05]]).`]},
{t:'Una cadena infinita',p:[
r`Con $N$ masas iguales a distancia $d$ se prueba $x_n=A\,e^{i(qnd-\omega t)}$, y sale`,
{f:r`\omega(q)=2\sqrt{\frac km}\,\left|\sen\frac{qd}{2}\right|`},
r`Es la **relación de dispersión** de un cristal. Para ondas largas, $\omega\approx qd\sqrt{\frac km}$, y es el sonido. Hay una frecuencia máxima, y por encima de ella no se propaga nada. Al pasar a la cuántica, cada modo solo admite energías en saltos de $\hbar\omega$: son los **fonones**, que explican el calor específico de los sólidos ([[F14.04]]). Y si $d\to0$, la cadena se convierte en una cuerda, y el sistema de partículas, en un **campo**.`]}]},
formulas:[
{n:'Dos masas acopladas',f:r`\omega_1=\sqrt{\frac km}\qquad\omega_2=\sqrt{\frac{k+2k'}{m}}`,d:'Juntas y enfrentadas.'},
{n:'Frecuencias propias',f:r`\det(K-\omega^2M)=0`,d:r`$K$, derivadas segundas del potencial. $M$, matriz de masas.`},
{n:'Movimiento general',f:r`\vec\eta(t)=\sum_rC_r\,\vec a_r\cos(\omega_rt+\varphi_r)`,d:'Una suma de modos.'},
{n:'Cadena de átomos',f:r`\omega=2\sqrt{\frac km}\left|\sen\frac{qd}{2}\right|`,d:r`$q$, número de onda. $d$, separación.`}],
ejemplo:{t:'Dos péndulos que se turnan',p:[
r`Dos péndulos de $1,00\ud{m}$ y $0,50\ud{kg}$ están unidos por un muelle de $0,25\ud{N/m}$ a la altura de las bolas. Se aparta uno y se suelta, con el otro quieto en su sitio. ¿Qué frecuencias tienen los modos? ¿Cuánto tarda el primero en pararse?`,
{pasos:[
['Modo conjunto',r`$\omega_1=\sqrt{\frac g\ell}=\sqrt{9,81}=3,132\ud{rad/s}$, un periodo de $2,01\ud{s}$.`],
['Modo enfrentado',r`$\omega_2=\sqrt{\frac g\ell+\frac{2k}{m}}=\sqrt{9,81+1,00}=3,288\ud{rad/s}$, y $1,91\ud{s}$.`],
['Movimiento',r`$x_1=\frac A2(\cos\omega_1t+\cos\omega_2t)=A\cos\frac{(\omega_2-\omega_1)t}{2}\cos\frac{(\omega_1+\omega_2)t}{2}$.`],
['Se para',r`cuando el primer coseno es cero: $\frac{\omega_2-\omega_1}{2}t=\frac\pi2$.`],
['Tiempo',r`$t=\frac{\pi}{3,288-3,132}=20,2\ud{s}$, unas diez oscilaciones.`]]}],
fin:['Con un muelle más flojo tardaría más, pero la transferencia sería igual de completa. Eso ocurre solo si los dos péndulos son idénticos. Si sus longitudes son distintas, el primero nunca llega a pararse. Es la misma física del salto de energía entre dos moléculas o entre dos tipos de neutrino.'],
comprueba:[['sqrt(9.81)',3.132,''],['sqrt(9.81+2*0.25/0.5)',3.288,''],['pi/(sqrt(10.81)-sqrt(9.81))',20.17,''],['sqrt(1+32/12)',1.915,''],['2349/1333',1.762,'']]},
ejercicios:[
{nivel:'base',p:'Un sistema tiene cuatro masas que solo se mueven en línea recta. ¿Cuántos modos normales tiene?',calc:'4*1',r:4,u:'',pista:'Uno por grado de libertad.',sol:r`$4\cdot1=4$.`},
{nivel:'base',p:'Dos modos oscilan a 2 Hz y a 2,1 Hz. ¿Cada cuántos segundos vuelve toda la energía al primer péndulo?',calc:'1/(2.1[Hz]-2[Hz])',r:10,u:'s',pista:'La inversa de la diferencia.',sol:r`$\frac{1}{0,1}=10\ud{s}$.`},
{nivel:'intermedio',p:'Dos masas de 1 kg están entre tres muelles iguales de 100 N/m. ¿Qué frecuencia angular tiene el modo enfrentado?',calc:'sqrt(300[N/m]/(1[kg]))',r:17.3,u:'rad/s',pista:r`$\sqrt{\frac{k+2k'}{m}}$.`,sol:r`$\sqrt{300}=17,3\ud{rad/s}$, frente a $10$ del modo conjunto.`},
{nivel:'intermedio',p:'Las frecuencias angulares de dos péndulos acoplados son 4 y 5 rad/s, y las bolas pesan 2 kg. ¿Cuánto vale la constante del muelle que las une?',calc:'2[kg]*((5[rad/s])^2-(4[rad/s])^2)/2',r:9,u:'N/m',pista:r`$\omega_2^2-\omega_1^2=\frac{2k}{m}$.`,sol:r`$\frac{2\cdot(25-16)}{2}=9\ud{N/m}$.`},
{nivel:'carrera',p:'Un péndulo doble con masas y varillas iguales de 1 m tiene ω² = (2 ± √2)·g/ℓ. ¿Qué periodo tiene su modo lento?',calc:'2*pi/sqrt((2-sqrt(2))*g/(1[m]))',r:2.62,u:'s',pista:'Usa el signo menos.',sol:r`$\omega^2=0,586\cdot9,81=5,75$. $T=\frac{2\pi}{2,40}=2,62\ud{s}$.`},
{nivel:'carrera',p:'En una cadena, k = 50 N/m y cada átomo pesa 5·10⁻²⁶ kg. ¿Qué frecuencia máxima puede propagarse, en terahercios?',calc:'2*sqrt(50[N/m]/(5e-26[kg]))/(2*pi*1[rad])',r:10.1,u:'THz',pista:r`$\omega_{\max}=2\sqrt{\frac km}$, y $f=\frac{\omega}{2\pi}$.`,sol:r`$2\sqrt{10^{27}}=6,32\cdot10^{13}\ud{rad/s}$, y $f=10,1\ud{THz}$, en el infrarrojo.`}],
errores:[
['Pensar que en un modo cada masa va a su ritmo','En un modo normal todas oscilan con la misma frecuencia. Lo que cambia es la amplitud y el signo.'],
['Creer que la energía pasa de un modo a otro','Pasa de una masa a otra. En un sistema lineal, cada modo conserva la suya.'],
['Usar el método con amplitudes grandes','Es una aproximación de pequeñas oscilaciones. Con amplitudes grandes los modos se mezclan.']],
test:[
['base','¿Qué es un modo normal?',['El movimiento más frecuente','Un movimiento sin rozamiento','Un movimiento en que todo oscila a la vez con una misma frecuencia'],2,'Se repite siempre igual.'],
['base','Dos péndulos iguales unidos por un muelle oscilan juntos hacia el mismo lado. ¿Qué hace el muelle?',['Nada','Los frena','Los acelera'],0,'No se estira ni se encoge.'],
['base','¿Qué modo es más rápido?',['El conjunto','El enfrentado','Los dos son iguales'],1,'El muelle ayuda a volver.'],
['intermedio','¿Cómo se encuentran las frecuencias propias?',['Igualando a cero un determinante','Sumando las masas','Midiendo la amplitud'],0,'Es la condición para que haya movimiento.'],
['intermedio',r`En dos masas iguales y simétricas, ¿cuáles son las coordenadas normales?`,[r`$x_1$ y $x_2$`,r`$x_1x_2$ y $\frac{x_1}{x_2}$`,r`$x_1+x_2$ y $x_1-x_2$`],2,'Sus ecuaciones no se mezclan.'],
['intermedio','Haces más flojo el muelle que une dos péndulos. ¿Qué le ocurre al tiempo que tardan en intercambiar la energía?',['Disminuye','Aumenta','No cambia'],1,'Las frecuencias se acercan.'],
['carrera',r`¿Qué indica un modo con $\omega^2<0$?`,['Que el equilibrio es inestable','Que hay rozamiento','Que el sistema puede trasladarse'],0,'La desviación crece como una exponencial.'],
['carrera','¿Por qué no absorbe infrarrojo el modo simétrico del CO₂?',['Tiene una frecuencia demasiado alta','El carbono no se mueve','No cambia el momento dipolar'],2,'La luz no tiene de qué tirar.'],
['carrera','¿Qué son los fonones?',['Electrones que vibran','Los cuantos de los modos de vibración de un cristal','Ondas de sonido muy fuertes'],1,r`Saltos de energía de $\hbar\omega$.`]],
resumen:['En un modo normal, todas las partes oscilan con la misma frecuencia.','Hay tantos modos como grados de libertad.',r`Se hallan con $\det(K-\omega^2M)=0$.`,'Cualquier movimiento pequeño es una suma de modos independientes.'],
fuentes:[['Wikipedia · Modo normal',wiki('Modo_normal')],['MIT OpenCourseWare · 8.09, Vibrations & Oscillations (en inglés)',MIT+'3/'],['David Tong, Universidad de Cambridge · Classical Dynamics, The Lagrangian Formalism (en inglés)',TONG+'S2.html']]
})

ampliar('F05.08',{
minutos:50,
pregunta:'¿Se puede dibujar todo el futuro de un péndulo en una sola hoja?',
clave:r`Sí. En un eje se pone el ángulo, y en el otro, el momento. Cada punto de la hoja es un estado completo, y desde él sale **una sola** curva, que cuenta todo lo que va a pasar. Es el **espacio de fases**. Hamilton encontró las ecuaciones que lo gobiernan, y con ellas se escribió después la mecánica cuántica.`,
objetivos:['Interpretar un espacio de fases.','Pasar del lagrangiano al hamiltoniano.','Usar las ecuaciones de Hamilton.','Explicar el teorema de Liouville.'],
requiere:['F05.03','F05.05'],
abre:['F05.09','F05.10','F08.03','F13.04'],
matematicas:[
{t:'Un punto que resume un estado',p:[
r`Una foto de un péndulo no basta para saber qué hará: hay que saber también hacia dónde va y a qué velocidad. Dos números, posición y **momento**, $p=mv$, lo dicen todo. Son las dos coordenadas de un punto en un plano.`]},
{nivel:'intermedio',t:'Cambiar una variable por otra',p:[
r`$L$ depende de $q$ y $\dot q$. Se quiere una función de $q$ y $p$ que tenga la misma información. Se consigue con $H=p\dot q-L$, después de despejar $\dot q$ en función de $p$. Es una **transformación de Legendre**, la misma que en termodinámica lleva de la energía interna a la entalpía ([[F07.10]]).`]}],
niveles:{
base:[
{t:'El mapa de un péndulo',p:[
{figura:(()=>{
  // Curvas de energía constante de un péndulo: p²/2 − cos θ = E, en unidades de la gravedad.
  const c=(E,s)=>Array.from({length:801},(_,i)=>-Math.PI+i*Math.PI/400).map(t=>[t*180/Math.PI,E+Math.cos(t)>=0?s*Math.sqrt(2*(E+Math.cos(t))):NaN]),series=[]
  const cerrada=E=>{const m=Math.acos(-E),a=[];for(let i=0;i<=200;i++){const t=m*Math.cos(Math.PI*i/100);a.push([t*180/Math.PI,(i<=100?1:-1)*Math.sqrt(Math.max(0,2*(E+Math.cos(t))))])}return a}
  ;[-.9,-.5,.3].forEach((E,i)=>series.push({puntos:cerrada(E),color:'var(--c1)',...(i||{nombre:'va y viene'})}))
  ;[1,-1].forEach((s,i)=>series.push({puntos:c(1,s),color:'var(--tinta)',raya:true,...(i||{nombre:'llega justo arriba'})}))
  ;[1.6,2.6].forEach((E,i)=>[1,-1].forEach((s,j)=>series.push({puntos:c(E,s),color:'var(--c2)',...(i||j||{nombre:'da vueltas'})})))
  return grafica({x:[-180,180],y:[-3,3],ejeX:'ángulo (°)',ejeY:'momento (relativo)',titulo:'Espacio de fases de un péndulo',series,alto:320})
})(),pie:'Cada curva es un movimiento posible. Arriba va hacia la derecha, y abajo, hacia la izquierda.'},
'En el **centro**, el péndulo está quieto abajo. A su alrededor, curvas cerradas: va y viene, y vuelve siempre al mismo estado. Fuera, curvas que cruzan de lado a lado: tiene tanta energía que da vueltas completas. En la frontera está el caso límite, llegar arriba con la velocidad justa para pararse.',
'Las curvas **nunca se cruzan**. Si lo hicieran, desde ese punto habría dos futuros posibles, y la mecánica clásica no lo permite.']},
{t:'Con rozamiento',p:[
'Un péndulo real pierde energía, y su curva ya no se cierra: es una **espiral** que acaba en el centro. Los médicos dibujan espacios de fases con los latidos del corazón, y los ecólogos, con zorros y conejos: un eje para cada población. La forma del dibujo dice más que mil gráficas en el tiempo.',
'Con dos péndulos hacen falta cuatro números, y el dibujo ya no cabe en una hoja. Con las moléculas de un vaso de agua, un uno seguido de veinticinco ceros. La idea sigue siendo la misma: **un punto y una sola curva**.']}],
intermedio:[
{t:'El hamiltoniano',p:[
{f:r`H(q,p,t)=p\,\dot q-L\qquad\qquad p=\frac{\partial L}{\partial\dot q}`},
{f:r`\dot q=\frac{\partial H}{\partial p}\qquad\qquad\dot p=-\frac{\partial H}{\partial q}`},
r`Son las **ecuaciones de Hamilton**. Donde Lagrange daba una ecuación de segundo orden, hay dos de primero. En los casos corrientes, $H=T+V$: la energía, escrita con **momentos** y no con velocidades.`,
r`**Partícula en un potencial**: $H=\frac{p^2}{2m}+V(q)$. Salen $\dot q=\frac pm$, que define el momento, y $\dot p=-V'(q)$, la segunda ley de Newton.`,
r`**Péndulo**: $H=\frac{p^2}{2m\ell^2}-mg\ell\cos\theta$. $\dot\theta=\frac{p}{m\ell^2}$ y $\dot p=-mg\ell\sen\theta$.`]},
{t:'Leer el dibujo',p:[
r`Si $H$ no depende del tiempo, se conserva: el sistema recorre una **curva de nivel** de $H$, como quien camina por una ladera sin subir ni bajar. Para un muelle son elipses. El área que encierra una curva es $\oint p\,\dd q$, y para un muelle vale $\frac{2\pi E}{\omega}=ET$.`,
r`Los puntos donde $\dot q=\dot p=0$ son de **equilibrio**. Un mínimo de $H$ es un **centro**, rodeado de curvas cerradas: estable. Un punto de silla es inestable, y de él salen las **separatrices**, que en el péndulo dividen los vaivenes de las vueltas.`]}],
carrera:[
{t:'De dónde salen las ecuaciones',p:[
r`$\dd H=\sum(\dot q_j\,\dd p_j+p_j\,\dd\dot q_j)-\dd L$. En $\dd L$ hay un término $\frac{\partial L}{\partial\dot q_j}\dd\dot q_j=p_j\,\dd\dot q_j$, que se cancela, y otro $\frac{\partial L}{\partial q_j}\dd q_j=\dot p_j\,\dd q_j$. Queda`,
{f:r`\dd H=\sum_j\left(\dot q_j\,\dd p_j-\dot p_j\,\dd q_j\right)-\frac{\partial L}{\partial t}\,\dd t`},
r`y se leen las derivadas. Además, $\frac{\dd H}{\dd t}=\frac{\partial H}{\partial t}$. Si $q_j$ es cíclica, $p_j$ es una constante y ese grado de libertad **desaparece** del problema. Con Lagrange, la velocidad seguía ahí. Para una carga en un campo electromagnético,`,
{f:r`H=\frac{(\vec p-q\vec A)^2}{2m}+qV`},
r`y así se escribe también en cuántica.`]},
{t:'El teorema de Liouville',p:[
r`Se toma una nube de muchos estados iniciales y se deja evolucionar. Cambia de forma, se estira y se dobla, pero su **volumen** en el espacio de fases es siempre el mismo. La velocidad del fluido de puntos es $(\dot q,\dot p)$, y su divergencia,`,
{f:r`\sum_j\left(\frac{\partial\dot q_j}{\partial q_j}+\frac{\partial\dot p_j}{\partial p_j}\right)=\sum_j\left(\frac{\partial^2H}{\partial q_j\,\partial p_j}-\frac{\partial^2H}{\partial p_j\,\partial q_j}\right)=0`},
r`Es un fluido incompresible. Consecuencias: no hay **atractores** en un sistema sin rozamiento. Un haz de partículas no se puede concentrar a la vez en posición y en dirección usando solo lentes. Lo mismo vale para la luz, y por eso ninguna lente da una imagen del Sol más caliente que el Sol. Y es el punto de partida de la **física estadística**: todos los estados con la misma energía cuentan igual ([[F08.03]]).`]},
{t:'Volver al principio, y pasar a la cuántica',p:[
r`Si el espacio de fases accesible es limitado, el sistema vuelve tan cerca como se quiera de su estado inicial. Es el teorema de **recurrencia de Poincaré**. ¿Volverá entonces todo el aire a un rincón de la habitación? Sí, en un tiempo ante el que la edad del universo no es nada.`,
r`Bohr propuso que solo existen las curvas cerradas cuya área es un múltiplo de la constante de Planck, $\oint p\,\dd q=nh$. Para un muelle da $E=n\hbar\omega$. La idea final es otra: $q$ y $p$ no pueden estar definidos a la vez, y un estado ocupa una celda de área $h$. $H$ se convierte en el operador que rige la **ecuación de Schrödinger** ([[F13.04]]).`]}]},
formulas:[
{n:'Hamiltoniano',f:r`H=\sum_jp_j\,\dot q_j-L`,d:r`En los casos corrientes, $T+V$, escrito con $q$ y $p$.`},
{n:'Ecuaciones de Hamilton',f:r`\dot q_j=\frac{\partial H}{\partial p_j}\qquad\dot p_j=-\frac{\partial H}{\partial q_j}`,d:'Dos por grado de libertad.'},
{n:'Partícula en un potencial',f:r`H=\frac{p^2}{2m}+V(q)`,d:'Coordenada cartesiana.'},
{n:'Área de un oscilador',f:r`\oint p\,\dd q=\frac{2\pi E}{\omega}`,d:'Elipse en el espacio de fases.'}],
ejemplo:{t:'La frontera de un péndulo',p:[
r`Un péndulo tiene una varilla ligera de $50\ud{cm}$ y una bola de $200\ud{g}$. ¿Qué momento angular $p$ necesita abajo para llegar justo arriba? ¿Qué velocidad es? Con $p=0,08\ud{kg\,m^2/s}$ abajo, ¿hasta qué ángulo llega?`,
{pasos:[
['Constantes',r`$m\ell^2=0,050\ud{kg\,m^2}$ y $mg\ell=0,981\ud{J}$.`],
['Arriba y parado',r`$H=+mg\ell=0,981\ud{J}$.`],
['Abajo',r`$\frac{p^2}{2\cdot0,050}-0,981=0,981$, y $p=0,443\ud{kg\,m^2/s}$.`],
['Velocidad',r`$v=\frac{p}{m\ell}=\frac{0,443}{0,10}=4,43\ud{m/s}$, igual a $2\sqrt{g\ell}$.`],
['Con p = 0,08',r`$H=0,064-0,981=-0,917\ud{J}$. Se para donde $\cos\theta=\frac{0,917}{0,981}=0,935$: $20,8^\circ$.`]]}],
fin:['En la separatriz, el péndulo tarda un tiempo infinito en llegar arriba: cuanto más se acerca, más despacio va. Un poco de energía de menos y vuelve, un poco de más y pasa. Cerca de esa frontera, el rozamiento más pequeño decide el resultado.'],
comprueba:[['sqrt(2*0.2[kg]*(0.5[m])^2*2*0.2[kg]*g*0.5[m])',0.4429,'kg*m^2/s'],['2*sqrt(g*0.5[m])',4.429,'m/s'],['acos((0.2[kg]*g*0.5[m]-(0.08[kg*m^2/s])^2/(2*0.2[kg]*(0.5[m])^2))/(0.2[kg]*g*0.5[m]))',20.8,'°']]},
ejercicios:[
{nivel:'base',p:'Un sistema tiene tres grados de libertad. ¿Cuántos números hacen falta para fijar su estado completo?',calc:'2*3',r:6,u:'',pista:'Una posición y un momento por cada uno.',sol:r`$2\cdot3=6$.`},
{nivel:'base',p:'Una bola de 0,2 kg va a 5 m/s. ¿Qué momento tiene?',calc:'0.2[kg]*5[m/s]',r:1,u:'kg*m/s',pista:r`$p=mv$.`,sol:r`$0,2\cdot5=1\ud{kg\,m/s}$.`},
{nivel:'intermedio',p:'Una partícula tiene H = p²/(2·4) + 50·q², en unidades del SI. ¿Con qué frecuencia angular oscila, en rad/s?',calc:'sqrt(100/4)',r:5,u:'',pista:r`$\dot q=\frac p4$ y $\dot p=-100q$.`,sol:r`$\ddot q=-\frac{100}{4}q$ y $\omega=\sqrt{25}=5\ud{rad/s}$.`},
{nivel:'intermedio',p:'Una masa en un muelle oscila a 2 Hz con 3 J. ¿Qué área encierra su curva en el espacio de fases, en J·s?',calc:'3[J]/(2[Hz])',r:1.5,u:'J*s',pista:r`$\oint p\,\dd q=\frac Ef$.`,sol:r`$\frac{3}{2}=1,5\ud{J\,s}$.`},
{nivel:'carrera',p:'Ese oscilador de 1,5 J·s, ¿en qué número cuántico está? Da el orden de n dividido entre 10³³.',calc:'1.5[J*s]/(6.626e-34[J*s])/1e33',r:2.26,u:'',pista:r`$\oint p\,\dd q=nh$.`,sol:r`$\frac{1,5}{6,626\cdot10^{-34}}=2,26\cdot10^{33}$. Dividido entre $10^{33}$, $2,26$. Los saltos no se notan.`},
{nivel:'carrera',p:'Un haz tiene 1 mm de ancho y una dispersión de momentos transversales de 4 (en ciertas unidades). Unas lentes lo reducen a 0,2 mm. ¿Cuánto vale entonces la dispersión de momentos, como mínimo?',calc:'1*4/0.2',r:20,u:'',pista:'El área en el espacio de fases no cambia.',sol:r`$\frac{1\cdot4}{0,2}=20$, cinco veces mayor.`}],
errores:[
[r`Dejar $\dot q$ dentro de $H$`,'El hamiltoniano se escribe con q y p. Hay que despejar las velocidades antes de derivar.'],
['Olvidar el signo menos de la segunda ecuación','Sin él, la energía no se conservaría.'],
['Confundir la curva de fases con la trayectoria','Es la historia del estado, no el camino por el espacio. Un péndulo va por un arco y dibuja un óvalo.']],
test:[
['base','¿Qué representa un punto del espacio de fases?',['Un estado completo del sistema','Un lugar del espacio','Un instante'],0,'Posición y momento.'],
['base','¿Pueden cruzarse dos curvas en el espacio de fases?',['Sí, a menudo','No','Solo si hay rozamiento'],1,'Habría dos futuros desde un mismo estado.'],
['base','¿Qué dibuja un péndulo con rozamiento?',['Una curva cerrada','Una recta','Una espiral que va al centro'],2,'Acaba parado abajo.'],
['intermedio','¿Con qué variables se escribe el hamiltoniano?',['Posiciones y velocidades','Posiciones y momentos','Velocidades y aceleraciones'],1,'Es la diferencia con el lagrangiano.'],
['intermedio',r`¿Qué curva recorre un sistema si $H$ no depende del tiempo?`,[r`Una con $H$ constante`,r`Una con $p$ constante`,r`Una con $q$ constante`],0,'La energía se conserva.'],
['intermedio','¿Qué separa la separatriz de un péndulo?',['Lo estable de lo que se rompe','La ida de la vuelta','Los vaivenes de las vueltas completas'],2,'Pasa por la posición vertical hacia arriba.'],
['carrera','¿Qué dice el teorema de Liouville?',['Que la energía se conserva','Que el volumen en el espacio de fases no cambia','Que toda curva se cierra'],1,'Es un fluido incompresible.'],
['carrera','¿Por qué no hay atractores en un sistema sin rozamiento?',['Porque las curvas se cruzan','Porque la energía crece','Porque el volumen no puede encogerse'],2,'Un atractor reúne muchos estados en pocos.'],
['carrera',r`En la primera teoría cuántica, ¿cuánto vale $\oint p\,\dd q$?`,['Un múltiplo entero de h','La energía','Cero'],0,'Condición de Bohr.']],
resumen:['Un punto del espacio de fases es un estado completo, y por él pasa una sola curva.',r`$H=p\dot q-L$, normalmente la energía escrita con momentos.`,r`$\dot q=\frac{\partial H}{\partial p}$ y $\dot p=-\frac{\partial H}{\partial q}$.`,'El volumen en el espacio de fases se conserva (Liouville).'],
fuentes:[['David Tong, Universidad de Cambridge · Classical Dynamics, The Hamiltonian Formalism (en inglés)',TONG+'S4.html'],['Wikipedia · Mecánica hamiltoniana',wiki('Mec%C3%A1nica_hamiltoniana')],['Wikipedia · Espacio fásico',wiki('Espacio_f%C3%A1sico')]]
})

ampliar('F05.09',{
minutos:55,
pregunta:'¿Hay unas coordenadas en las que cualquier vaivén sea una línea recta?',
clave:r`Para muchos sistemas, sí. Un péndulo, un planeta o un muelle pueden describirse con un ángulo que avanza a ritmo constante y una cantidad que no cambia. Encontrar ese cambio de coordenadas equivale a **resolver** el problema. Los cambios permitidos son los que respetan las ecuaciones de Hamilton: las **transformaciones canónicas**.`,
objetivos:['Calcular corchetes de Poisson.','Comprobar si una transformación es canónica.','Usar variables de acción y ángulo.','Relacionar los corchetes con la mecánica cuántica.'],
requiere:['F05.08'],
abre:['F05.10','F13.07'],
matematicas:[
{t:'Cambiar el punto de vista',p:[
r`Un punto que gira en un círculo tiene dos coordenadas que suben y bajan, $x$ e $y$. Descrito con el radio y el ángulo, una no cambia y la otra crece siempre igual. Es el mismo movimiento visto con mejores números.`]},
{nivel:'intermedio',t:'El corchete, con un ejemplo',p:[
r`$\{f,g\}=\frac{\partial f}{\partial q}\frac{\partial g}{\partial p}-\frac{\partial f}{\partial p}\frac{\partial g}{\partial q}$. Con $f=q^2$ y $g=p$: $2q\cdot1-0\cdot0=2q$. Si se cambian de orden, cambia el signo, y $\{f,f\}=0$.`]}],
niveles:{
base:[
{t:'Mejores números para el mismo baile',p:[
'Un muelle va y viene. Su posición sube y baja, y su momento también. En el espacio de fases, el punto da vueltas por una elipse. Si se estira la hoja hasta que la elipse sea un círculo, el punto gira como la aguja de un reloj.',
'Entonces basta con dos números. El **ángulo** de la aguja, que avanza siempre al mismo ritmo, y el **tamaño** del círculo, que no cambia. Con ellos, predecir el futuro es sumar: dentro de un segundo, el ángulo será tanto más.',
{figura:(()=>{
  const E=(cx,rx,ry,s,c)=>['trazo',`M${cx+rx} 120A${rx} ${ry} 0 1 0 ${cx-rx} 120A${rx} ${ry} 0 1 0 ${cx+rx} 120`,{color:c,...s}]
  return esquema({alto:245,titulo:'La elipse de un muelle convertida en un círculo',piezas:[
    ['flecha',40,120,230,120,'',{color:'var(--gris)'}],['flecha',130,220,130,20,'',{color:'var(--gris)'}],['texto',238,140,'q'],['texto',146,28,'p'],E(130,80,42,{grosor:2.5},'var(--c1)'),E(130,46,24,{raya:true},'var(--c1)'),
    ['flecha',255,120,315,120,'',{color:'var(--tinta)'}],
    ['flecha',335,120,535,120,'',{color:'var(--gris)'}],['flecha',430,220,430,20,'',{color:'var(--gris)'}],E(430,58,58,{grosor:2.5},'var(--c1)'),E(430,33,33,{raya:true},'var(--c1)'),['flecha',430,120,471,79,'',{color:'var(--c2)'}],['texto',462,108,'θ',{color:'var(--c2)'}],['texto',500,72,'radio fijo',{}]]})
})(),pie:'Al estirar un eje y encoger el otro en la misma proporción, el área no cambia.'}]},
{t:'No vale cualquier cambio',p:[
'Hay una condición: no perder ni ganar **área**. Si se estira un eje al doble, el otro tiene que encogerse a la mitad. Los cambios que respetan esa regla conservan toda la física, y las ecuaciones siguen teniendo la misma forma.',
{lista:['Con ellos se calculan las órbitas de los planetas durante millones de años.','Los programas que simulan moléculas o galaxias usan pasos que cumplen exactamente la regla. Si no, la energía se iría escapando poco a poco.','Los aceleradores de partículas se diseñan con ellos.']},
'Y una sorpresa. Si se hace un cambio muy lento en el sistema, como acortar poco a poco el hilo de un péndulo, la energía cambia, pero el **área** casi no. Se llama invariante adiabático.']}],
intermedio:[
{t:'Los corchetes de Poisson',p:[
{f:r`\{f,g\}=\sum_j\left(\frac{\partial f}{\partial q_j}\frac{\partial g}{\partial p_j}-\frac{\partial f}{\partial p_j}\frac{\partial g}{\partial q_j}\right)`},
r`Con ellos, el ritmo de cambio de **cualquier** magnitud es`,
{f:r`\frac{\dd f}{\dd t}=\{f,H\}+\frac{\partial f}{\partial t}`},
r`Si $\{f,H\}=0$ y $f$ no depende explícitamente del tiempo, se conserva. Se comprueba sin resolver nada. Los tres básicos son`,
{f:r`\{q_i,p_j\}=\delta_{ij}\qquad\{q_i,q_j\}=0\qquad\{p_i,p_j\}=0`},
r`con $\delta_{ij}=1$ si $i=j$ y $0$ si no. Con el momento angular sale $\{J_x,J_y\}=J_z$: si se conservan dos componentes, se conserva la tercera.`]},
{t:'¿Es canónica?',p:[
r`Un cambio $(q,p)\to(Q,P)$ es **canónico** si $\{Q,P\}=1$. Entonces las ecuaciones de Hamilton conservan su forma con las variables nuevas.`,
{lista:[r`$Q=2q$, $P=\frac p2$: $\{Q,P\}=2\cdot\frac12=1$. Sí.`,r`$Q=2q$, $P=2p$: vale $4$. No.`,r`$Q=p$, $P=-q$: $0\cdot0-1\cdot(-1)=1$. Sí. Posición y momento son intercambiables, y la diferencia entre ellos es cosa nuestra.`]}]}],
carrera:[
{t:'Funciones generatrices',p:[
r`Un cambio es canónico si $p\,\dd q-H\,\dd t$ y $P\,\dd Q-K\,\dd t$ se diferencian en una derivada total. Con una función $F_2(q,P,t)$,`,
{f:r`p=\frac{\partial F_2}{\partial q}\qquad Q=\frac{\partial F_2}{\partial P}\qquad K=H+\frac{\partial F_2}{\partial t}`},
r`Cualquier $F_2$ razonable produce una transformación canónica. $F_2=qP$ es no hacer nada. $F_2=qP+\varepsilon G(q,P)$ da un cambio pequeño: $\delta q=\varepsilon\{q,G\}$ y $\delta p=\varepsilon\{p,G\}$. **Toda magnitud genera una transformación.** El momento genera traslaciones, el momento angular, giros, y $H$, el paso del tiempo. Una cantidad $G$ se conserva, $\{G,H\}=0$, si y solo si $H$ no cambia bajo la transformación que genera $G$. Es el teorema de Noether, en los dos sentidos.`]},
{t:'Hamilton-Jacobi y acción-ángulo',p:[
r`¿Y si se busca una $F_2=S(q,P,t)$ que haga $K=0$? Todo quedaría quieto. Tiene que cumplir`,
{f:r`H\left(q,\frac{\partial S}{\partial q},t\right)+\frac{\partial S}{\partial t}=0`},
r`la ecuación de **Hamilton-Jacobi**. $S$ es la acción de [[F05.04]]. Sus superficies de nivel son como frentes de onda, y las trayectorias, los rayos. Schrödinger llegó a su ecuación tirando de ese hilo.`,
r`Para un movimiento periódico, la **variable de acción** es`,
{f:r`I=\frac{1}{2\pi}\oint p\,\dd q\qquad\dot\theta=\frac{\partial H}{\partial I}=\omega(I)`},
r`$I$ no cambia y su ángulo $\theta$ avanza a ritmo constante. Se obtiene la frecuencia **sin resolver** el movimiento. Para un muelle, $H=\omega I$. En un sistema con $n$ grados y $n$ cantidades conservadas con corchetes nulos entre sí, **integrable**, el movimiento se enrolla en un toro de $n$ dimensiones. Con pocas excepciones, todo lo que se resuelve con lápiz y papel es integrable.`,
r`$I$ es un **invariante adiabático**: si un parámetro cambia despacio, $\frac E\omega$ de un péndulo se mantiene. Por eso se cuantiza $I=n\hbar$, porque un número entero no puede cambiar poco a poco.`]},
{t:'El puente con la cuántica',p:[
r`Dirac se dio cuenta en $1925$ de que los corchetes tienen la misma álgebra que los **conmutadores** de Heisenberg:`,
{f:r`\{f,g\}\quad\longrightarrow\quad\frac{1}{i\hbar}\left[\hat f,\hat g\right]`},
r`De $\{q,p\}=1$ sale $[\hat q,\hat p]=i\hbar$, y de ahí, el principio de incertidumbre ([[F13.03]]). La ecuación $\frac{\dd f}{\dd t}=\{f,H\}$ es la de Heisenberg. La mecánica clásica, escrita de esta forma, ya tenía la estructura de la cuántica cien años antes.`]}]},
formulas:[
{n:'Corchete de Poisson',f:r`\{f,g\}=\sum_j\left(\frac{\partial f}{\partial q_j}\frac{\partial g}{\partial p_j}-\frac{\partial f}{\partial p_j}\frac{\partial g}{\partial q_j}\right)`,d:'Cambia de signo al cambiar el orden.'},
{n:'Evolución',f:r`\frac{\dd f}{\dd t}=\{f,H\}+\frac{\partial f}{\partial t}`,d:r`Si es cero, $f$ se conserva.`},
{n:'Transformación canónica',f:r`\{Q,P\}=1`,d:'Con un grado de libertad.'},
{n:'Variable de acción',f:r`I=\frac{1}{2\pi}\oint p\,\dd q`,d:r`$\omega=\frac{\partial H}{\partial I}$.`},
{n:'Hamilton-Jacobi',f:r`H\left(q,\frac{\partial S}{\partial q},t\right)+\frac{\partial S}{\partial t}=0`,d:r`$S$, función principal.`}],
ejemplo:{t:'Un péndulo que se acorta',p:[
r`Un péndulo de $2,00\ud{m}$ oscila con $5,0^\circ$ de amplitud. Se recoge el hilo muy despacio hasta $1,00\ud{m}$. ¿Qué amplitud tiene al final? La bola pesa $1,0\ud{kg}$. ¿Cuánto cambia la energía de la oscilación?`,
{pasos:[
['Invariante',r`$\frac E\omega$ constante, con $\omega=\sqrt{\frac g\ell}$.`],
['Frecuencias',r`$2,215$ y $3,132\ud{rad/s}$: el cociente es $\sqrt2$.`],
['Energía inicial',r`$\frac12mg\ell\theta_0^2=0,5\cdot9,81\cdot2,00\cdot0,0873^2=0,0747\ud{J}$.`],
['Energía final',r`$0,0747\cdot\sqrt2=0,106\ud{J}$. La diferencia la pone quien tira del hilo.`],
['Amplitud',r`$\theta_0^2=\frac{2E}{mg\ell}$ crece en $2\sqrt2$: $5,0\cdot2^{3/4}=8,4^\circ$.`]]}],
fin:['Si se recogiera de golpe, el resultado dependería del momento elegido. Despacio, no. En 1911, Lorentz preguntó a Einstein por este péndulo en el primer congreso Solvay, y la respuesta orientó la búsqueda de las reglas cuánticas.'],
comprueba:[['sqrt(9.81/2)',2.215,''],['0.5*1[kg]*g*2[m]*(5*pi/180)^2',0.0747,'J'],['0.5*1[kg]*g*2[m]*(5*pi/180)^2*sqrt(2)',0.1056,'J'],['5*exp(0.75*ln(2))',8.41,'']]},
ejercicios:[
{nivel:'base',p:'Se estira el eje de las posiciones cuatro veces. ¿Por cuánto hay que multiplicar los momentos para no cambiar el área?',calc:'1/4',r:0.25,u:'',pista:'El producto tiene que ser 1.',sol:r`$\frac14=0,25$.`},
{nivel:'base',p:'Un ángulo de fase avanza 40 grados por segundo y ahora vale 30. ¿Cuántos grados vale dentro de 6 segundos?',calc:'30+40*6',r:270,u:'',pista:'Basta con sumar.',sol:r`$30+240=270$ grados.`},
{nivel:'intermedio',p:'¿Cuánto vale {q³, p} en q = 2?',calc:'3*2^2',r:12,u:'',pista:r`$\frac{\partial f}{\partial q}\cdot1$.`,sol:r`$3q^2=12$.`},
{nivel:'intermedio',p:'¿Qué valor debe tener a para que Q = 5q + 2p, P = a·p sea una transformación canónica?',calc:'1/5',r:0.2,u:'',pista:r`$\{Q,P\}=5\cdot a-2\cdot0$.`,sol:r`$5a=1$ y $a=0,2$. El término $2p$ no molesta.`},
{nivel:'carrera',p:'Una partícula de 1 kg rebota entre dos paredes separadas 2 m, a 3 m/s. Las paredes se acercan muy despacio hasta 1 m. ¿A qué velocidad acaba?',calc:'3[m/s]*2/1',r:6,u:'m/s',pista:r`$\oint p\,\dd q=2mvd$ se conserva.`,sol:r`$v\,d$ es constante: $3\cdot2=6\ud{m/s}$. Es un gas de una partícula que se calienta al comprimirlo.`},
{nivel:'carrera',p:'Un sistema tiene H = 3·I², en unidades del SI. ¿Qué frecuencia angular tiene cuando I = 2 J·s, en rad/s?',calc:'2*3*2',r:12,u:'',pista:r`$\omega=\frac{\partial H}{\partial I}$.`,sol:r`$6I=12\ud{rad/s}$. La frecuencia depende de la amplitud.`}],
errores:[
['Creer que Q tiene que ser una posición','Puede ser un momento, un ángulo o una mezcla. En el espacio de fases, q y p están al mismo nivel.'],
['Olvidar el orden en un corchete',r`$\{f,g\}=-\{g,f\}$.`],
['Aplicar el invariante adiabático a cambios bruscos','El cambio tiene que ser lento comparado con un periodo.']],
test:[
['base','¿Qué debe conservar un cambio de coordenadas en el espacio de fases?',['El área','La longitud de los ejes','El color'],0,'Es la condición para no cambiar la física.'],
['base','En las mejores coordenadas, ¿cómo se mueve un muelle?',['Va y viene','Está parado','Un ángulo avanza a ritmo constante'],2,'Y el tamaño del círculo no cambia.'],
['base','Acortas muy despacio el hilo de un péndulo. ¿Qué se mantiene casi igual?',['La energía','El área en el espacio de fases','El periodo'],1,'Es un invariante adiabático.'],
['intermedio',r`¿Qué significa $\{f,H\}=0$?`,[r`Que $f$ se conserva`,r`Que $f$ vale cero`,r`Que $H$ depende del tiempo`],0,r`Si $f$ no depende explícitamente del tiempo.`],
['intermedio',r`¿Es canónica $Q=3q$, $P=3p$?`,['Sí','Solo si hay rozamiento','No'],2,'El corchete vale 9.'],
['intermedio',r`¿Cuánto vale $\{q,p\}$?`,['Cero','Uno',r`$H$`],1,'Es la regla básica.'],
['carrera','¿Qué transformación genera el hamiltoniano?',['Un giro','La evolución en el tiempo','Una traslación'],1,r`$\delta q=\varepsilon\{q,H\}=\varepsilon\dot q$.`],
['carrera','¿Por qué son útiles las variables de acción y ángulo?',['Eliminan el rozamiento','Hacen que la energía sea cero','Dan la frecuencia sin resolver el movimiento'],2,r`$\omega=\frac{\partial H}{\partial I}$.`],
['carrera','¿En qué se convierten los corchetes de Poisson en mecánica cuántica?',['En conmutadores','En probabilidades','En funciones de onda'],0,r`Divididos entre $i\hbar$.`]],
resumen:['Una transformación canónica conserva las ecuaciones de Hamilton y las áreas.',r`El corchete de Poisson da la evolución: $\dot f=\{f,H\}$.`,'Con variables de acción y ángulo, un movimiento periódico es una rotación uniforme.','Los corchetes se convierten en los conmutadores de la cuántica.'],
fuentes:[['David Tong, Universidad de Cambridge · Classical Dynamics, The Hamiltonian Formalism (en inglés)',TONG+'S4.html'],['MIT OpenCourseWare · 8.09, Canonical Transformations, Hamilton-Jacobi Equations, and Action-Angle Variables (en inglés)',MIT+'4/'],['Wikipedia · Corchete de Poisson',wiki('Corchete_de_Poisson')],['Wikipedia · Transformación canónica',wiki('Transformaci%C3%B3n_can%C3%B3nica')]]
})

ampliar('F05.10',{
minutos:50,
pregunta:'¿Por qué no se puede saber qué tiempo hará dentro de un mes?',
clave:r`No es que falten ecuaciones ni que haya azar. Es que un error minúsculo en los datos de hoy **crece** hasta estropearlo todo. A eso se le llama **caos**: leyes exactas y futuro imprevisible a la vez. Aparece en cosas tan sencillas como un péndulo colgado de otro.`,
objetivos:['Distinguir caos y azar.','Usar el exponente de Lyapunov para estimar un horizonte.','Analizar puntos fijos y bifurcaciones.','Leer una sección de Poincaré.'],
requiere:['F05.08','F05.07'],
abre:['F08.03','B14.02'],
matematicas:[
{t:'Crecer duplicándose',p:[
r`Un error de un milímetro que se duplica cada día es de un metro a los diez días, y de un kilómetro a los veinte. Medir **mil veces mejor** al principio solo compra otros diez días.`]},
{nivel:'intermedio',t:'Una regla que se repite',p:[
r`Una **aplicación** toma un número y da el siguiente: $x_{n+1}=f(x_n)$. Un **punto fijo** cumple $f(x)=x$. Es estable si $|f'(x)|<1$, porque entonces las desviaciones se encogen en cada paso.`]}],
niveles:{
base:[
{t:'La mariposa',p:[
'En 1961, Edward Lorenz simulaba el tiempo en un ordenador. Quiso repetir un cálculo y tecleó 0,506 en vez de 0,506127. Se fue a por un café. Al volver, la predicción no se parecía en nada a la anterior. Una diferencia de una parte en cinco mil lo había cambiado todo.',
'Lo contó después con una pregunta: ¿puede el aleteo de una mariposa en Brasil provocar un tornado en Texas? No quiere decir que las mariposas causen tornados. Quiere decir que nunca se conocen los datos lo bastante bien.',
{figura:(()=>{
  // Dos historias de la regla x → 3,9·x·(1−x) que empiezan casi igual.
  const h=x=>{const a=[[0,x]];for(let i=1;i<=40;i++){x=3.9*x*(1-x);a.push([i,x])}return a}
  return grafica({x:[0,40],y:[0,1.05],ejeX:'pasos',ejeY:'valor',titulo:'Dos historias que empiezan casi en el mismo punto',series:[{puntos:h(.3),nombre:'empieza en 0,3'},{puntos:h(.300001),nombre:'empieza en 0,300001',color:'var(--c2)',raya:true}]})
})(),pie:'Van juntas durante unos veinte pasos. Después no tienen nada que ver.'}]},
{t:'Caos no es azar',p:[
'Un dado perfecto es azar para nosotros. Un sistema caótico sigue una **regla exacta**: si repites el comienzo exactamente igual, repite todo. El problema es que «exactamente» no existe.',
{lista:['**Péndulo doble**: un péndulo colgado de otro. Con poca energía se porta bien. Con mucha, es imposible de seguir.','**El tiempo**: se predice bien a una semana, y casi nada a tres.','**El sistema solar**: es caótico, pero muy despacio. No se sabe dónde estará cada planeta dentro de cien millones de años.','**El corazón**, las poblaciones de insectos o una bola de billar que rebota en otras.']},
'¿Y el clima? Es distinto. No sabemos si lloverá el 3 de marzo de 2060, pero sí que en agosto hará más calor que en enero. La **media** de un sistema caótico se puede predecir aunque no se pueda predecir el detalle.']}],
intermedio:[
{t:'El horizonte de predicción',p:[
r`Dos estados muy próximos se separan, en promedio, como`,
{f:r`\delta(t)\approx\delta_0\,e^{\lambda t}\qquad\qquad t_h\approx\frac1\lambda\ln\frac{\Delta}{\delta_0}`},
r`$\lambda$ es el **exponente de Lyapunov**. Si es positivo, hay caos. $\delta_0$ es el error inicial, $\Delta$, el que se tolera, y $t_h$, hasta cuándo sirve la predicción. El logaritmo es la mala noticia: mejorar los datos diez veces solo alarga el horizonte $\frac{2,3}{\lambda}$.`,
r`Para que haya caos en un sistema que evoluciona de forma continua hacen falta ecuaciones **no lineales** y al menos **tres** variables. Con dos, las curvas del espacio de fases no se pueden cruzar en un plano, y no tienen sitio para enredarse.`]},
{t:'Del orden al caos',p:[
r`La **aplicación logística** es un modelo de población con comida limitada:`,
{f:r`x_{n+1}=a\,x_n\,(1-x_n)`},
{lista:[r`Con $a<1$, se extingue.`,r`Con $1<a<3$, se estabiliza en $x^*=1-\frac1a$.`,r`Desde $3$, salta entre dos valores. Desde $3,449$, entre cuatro. Después ocho, dieciséis…`,r`Desde $3,56995$, caos, con algunas ventanas de orden.`]},
{figura:(()=>{
  // Diagrama de bifurcaciones: tras 300 pasos, los valores que visita la regla para cada a.
  const p=[];for(let i=0;i<=420;i++){const a=2.6+1.4*i/420;let x=.4;for(let k=0;k<300;k++)x=a*x*(1-x);for(let k=0;k<70;k++){x=a*x*(1-x);p.push([a,x])}}
  const sx=a=>60+480*(a-2.6)/1.4,sy=x=>215-195*x
  // Cada punto es un trazo de un píxel, para que quepan todos en un solo camino.
  const d=[...new Set(p.map(([a,x])=>`M${sx(a).toFixed(0)} ${sy(x).toFixed(0)}h1`))].join('')
  return esquema({alto:265,titulo:'Diagrama de bifurcaciones de la aplicación logística',piezas:[['linea',60,215,545,215,{color:'var(--tinta)'}],['linea',60,215,60,15,{color:'var(--tinta)'}],['trazo',d,{color:'var(--c1)',grosor:1}],...[2.8,3.2,3.6,4].flatMap(a=>[['linea',sx(a),215,sx(a),220,{color:'var(--tinta)'}],['texto',sx(a),236,String(a).replace('.',',')]]),['texto',300,257,'parámetro a'],['texto',45,25,'1'],['texto',45,219,'0'],['texto',32,122,'x']]})
})(),pie:'Para cada valor de a, los números que la regla acaba visitando.'},
r`La distancia entre cada duplicación y la siguiente se encoge siempre en el mismo factor, $\delta=4,669$, la constante de **Feigenbaum**. Aparece igual en grifos que gotean, láseres y circuitos.`]}],
carrera:[
{t:'Puntos fijos y ciclos',p:[
r`En un sistema $\dot{\vec x}=\vec f(\vec x)$, cerca de un punto fijo se linealiza con la matriz jacobiana, $J_{ij}=\frac{\partial f_i}{\partial x_j}$. Sus valores propios lo deciden todo: con parte real negativa, **estable**. Si alguna es positiva, inestable. Si son complejos, hay espiral. En un sistema de Hamilton la suma de los valores propios es cero, y solo caben **centros** y **puntos de silla**.`,
r`Con rozamiento y algo que aporte energía aparecen **ciclos límite**: oscilaciones con una amplitud propia, sea cual sea el comienzo. Es lo que hacen un reloj, un silbato o el corazón. El modelo clásico es el de **Van der Pol**, $\ddot x-\mu(1-x^2)\dot x+x=0$.`]},
{t:'Atractores extraños',p:[
r`El sistema de Lorenz es un modelo mínimo de aire calentado por debajo:`,
{f:r`\dot x=\sigma(y-x)\qquad\dot y=x(\varrho-z)-y\qquad\dot z=xy-\beta z`},
r`Con $\sigma=10$, $\varrho=28$ y $\beta=\frac83$, la divergencia es $-\sigma-1-\beta=-13,7$: el volumen se encoge muy deprisa. Todo acaba en un **atractor** de volumen nulo. Pero sobre él las trayectorias se separan, con $\lambda\approx0,9$. Estirar y doblar, como al hacer hojaldre. El resultado es un **fractal**, de dimensión $2,06$: más que una superficie y menos que un volumen.`]},
{t:'Caos sin rozamiento',p:[
r`En un sistema integrable, el movimiento se enrolla en toros ([[F05.09]]). ¿Qué pasa si se le añade una pequeña perturbación? El teorema **KAM**, de Kolmogórov, Arnold y Moser, dice que la mayoría de los toros sobrevive, un poco deformada. Se rompen los que tienen frecuencias en proporción sencilla, y en su lugar aparecen islas rodeadas de un mar de caos.`,
r`Se ve con una **sección de Poincaré**. En vez de dibujar toda la curva, se marca un punto cada vez que atraviesa un plano. Un movimiento periódico deja unos pocos puntos. Uno regular, una curva. Uno caótico, una nube. Los huecos del cinturón de asteroides, donde el periodo sería $\frac13$ o $\frac12$ del de Júpiter, son toros rotos.`,
r`El caos explica también por qué funciona la estadística. Un sistema caótico explora todo lo que su energía le permite, y la media en el tiempo se puede cambiar por la media sobre los estados ([[F08.03]]).`]}]},
formulas:[
{n:'Separación de dos estados',f:r`\delta(t)\approx\delta_0\,e^{\lambda t}`,d:r`$\lambda$, exponente de Lyapunov. Caos si $\lambda>0$.`},
{n:'Horizonte de predicción',f:r`t_h\approx\frac1\lambda\ln\frac{\Delta}{\delta_0}`,d:r`$\Delta$, error que se tolera.`},
{n:'Aplicación logística',f:r`x_{n+1}=a\,x_n(1-x_n)`,d:r`Punto fijo, $1-\frac1a$, estable si $1<a<3$.`},
{n:'Lyapunov de una aplicación',f:r`\lambda=\lim_{N\to\infty}\frac1N\sum_{n=1}^{N}\ln\left|f'(x_n)\right|`,d:'Por cada paso.'}],
ejemplo:{t:'¿Hasta cuándo sirve el parte del tiempo?',p:[
r`En un modelo del tiempo, los errores pequeños se duplican cada $1,5$ días. Hoy la temperatura se conoce con $0,2\ud{K}$ de error, y una predicción deja de servir cuando el error es de $6\ud{K}$. ¿Cuál es el horizonte? ¿Cuánto se gana si se mide diez veces mejor?`,
{pasos:[
['Exponente',r`$\lambda=\frac{\ln2}{1,5}=0,462$ por día.`],
['Horizonte',r`$\frac{1}{0,462}\ln\frac{6}{0,2}=2,164\cdot3,401=7,4$ días.`],
['Diez veces mejor',r`$2,164\cdot\ln300=12,3$ días.`],
['Ganancia',r`$2,164\cdot\ln10=5,0$ días.`],
['Mil veces mejor',r`Quince días más, y nada más.`]]}],
fin:['Es lo que ha pasado: con satélites y mejores ordenadores se ha ganado más o menos un día de predicción por década. Pero cuanto más pequeño es el detalle, más deprisa crece su error, y se cree que hay un límite de unas dos semanas que ninguna mejora puede pasar.'],
comprueba:[['ln(2)/1.5',0.462,''],['1.5/ln(2)*ln(30)',7.36,''],['1.5/ln(2)*ln(300)',12.34,''],['1.5/ln(2)*ln(1000)',14.95,''],['10+1+8/3',13.67,'']]},
ejercicios:[
{nivel:'base',p:'Un error de 1 mm se duplica cada segundo. ¿Cuánto vale a los 10 segundos, en metros?',calc:'2^10*1[mm]',r:1.02,u:'m',pista:'Dos multiplicado por sí mismo diez veces.',sol:r`$1024\ud{mm}=1,02\ud{m}$.`},
{nivel:'base',p:'Con la regla «multiplica por 3 y por lo que le falta para llegar a 1», ¿qué número sigue a 0,5?',calc:'3*0.5*(1-0.5)',r:0.75,u:'',pista:r`$3\cdot0,5\cdot0,5$.`,sol:r`$3\cdot0,5\cdot0,5=0,75$.`},
{nivel:'intermedio',p:'¿En qué valor se estabiliza la aplicación logística con a = 2,5?',calc:'1-1/2.5',r:0.6,u:'',pista:r`$x=ax(1-x)$.`,sol:r`$1-\frac{1}{2,5}=0,6$.`},
{nivel:'intermedio',p:'El sistema solar interior tiene un tiempo de Lyapunov (1/λ) de 5 millones de años. Un error de 15 m en la posición de la Tierra, ¿en cuántos millones de años llega a 150 millones de kilómetros?',calc:'5*ln(1.5e11/15)',r:115,u:'',pista:r`$\frac1\lambda\ln\frac{\Delta}{\delta_0}$.`,sol:r`$5\cdot\ln10^{10}=5\cdot23,03=115$ millones de años.`},
{nivel:'carrera',p:'¿Cuánto vale la derivada de la aplicación logística en su punto fijo cuando a = 3,2, en valor absoluto?',calc:'3.2-2',r:1.2,u:'',pista:r`$f'(x^*)=2-a$.`,sol:r`$|2-3,2|=1,2$, mayor que $1$: ese punto ya es inestable, y la población salta entre dos valores.`},
{nivel:'carrera',p:'Con a = 4, el exponente de Lyapunov de la aplicación logística es ln 2 por paso. ¿Cuántos pasos aguanta un ordenador que redondea en 10⁻¹⁶ hasta un error de 1?',calc:'16*ln(10)/ln(2)',r:53.2,u:'',pista:r`$\frac{\ln10^{16}}{\ln2}$.`,sol:r`$\frac{36,84}{0,693}=53,2$. A partir de ahí, el ordenador calcula una historia que no es la pedida.`}],
errores:[
['Confundir caos con azar o con desorden','Hay una regla exacta. Lo que falta es precisión infinita en los datos.'],
['Creer que un ordenador mayor lo arregla','El horizonte crece con el logaritmo de la precisión. Un poco, y cada vez más caro.'],
['Pensar que todo lo complicado es caótico','Hacen falta no linealidad y sensibilidad a las condiciones iniciales. Millones de osciladores lineales no son caóticos.']],
test:[
['base','¿Qué es el efecto mariposa?',['Que una causa mínima cambia el futuro de un sistema sensible','Que las mariposas causan tornados','Que el tiempo depende del azar'],0,'Los errores pequeños crecen.'],
['base','Repites un sistema caótico con el mismo comienzo exacto. ¿Qué pasa?',['Cualquier cosa','Lo mismo','Lo contrario'],1,'Sigue una regla.'],
['base','¿Por qué se puede hablar del clima de 2060 y no del tiempo de ese día?',['Porque hay más satélites','Porque el clima no cambia','Porque las medias se predicen mejor que los detalles'],2,'Son preguntas distintas.'],
['intermedio','¿Qué indica un exponente de Lyapunov positivo?',['Que la energía crece','Que los estados próximos se separan','Que hay rozamiento'],1,'De forma exponencial.'],
['intermedio','Mides cien veces mejor los datos iniciales. ¿Qué le ocurre al horizonte de predicción?',['Se multiplica por cien','No cambia','Aumenta en una cantidad fija'],2,r`$\frac{\ln100}{\lambda}$.`],
['intermedio','¿Cuántas variables necesita como mínimo un sistema continuo para ser caótico?',['Tres','Una','Dos'],0,'En un plano, las curvas no tienen sitio.'],
['carrera','¿Qué dice el teorema KAM?',['Que toda perturbación produce caos','Que los sistemas integrables no existen','Que la mayoría de los toros sobrevive a una perturbación pequeña'],2,'Se rompen los resonantes.'],
['carrera','¿Qué deja un movimiento regular en una sección de Poincaré?',['Una curva','Una nube de puntos','Nada'],0,'El corte de un toro.'],
['carrera','¿Cómo puede encogerse el volumen y separarse a la vez las trayectorias?',['No puede','Estirándose en una dirección y encogiéndose más en otra','Ganando energía'],1,'Es lo que hace un atractor extraño.']],
resumen:['Un sistema caótico sigue leyes exactas y es imprevisible a largo plazo.',r`Los errores crecen como $e^{\lambda t}$, y el horizonte, solo con el logaritmo de la precisión.`,'La aplicación logística llega al caos duplicando su periodo una y otra vez.','Con una perturbación pequeña, orden y caos conviven en el espacio de fases.'],
fuentes:[['MIT OpenCourseWare · 8.09, Chaos and Non-Linear Dynamics (en inglés)',MIT+'7/'],['Wikipedia · Teoría del caos',wiki('Teor%C3%ADa_del_caos')],['Wikipedia · Atractor de Lorenz',wiki('Atractor_de_Lorenz')],['Wikipedia · Aplicación logística',wiki('Aplicaci%C3%B3n_log%C3%ADstica')]]
})
