// Bloque F04 · Trabajo y energía
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-1/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t

ampliar('F04.01',{
minutos:55,
pregunta:'Sostienes una caja pesada un cuarto de hora sin moverla. ¿Has hecho trabajo?',
clave:r`En física, no. El **trabajo** es fuerza por camino recorrido en la dirección de esa fuerza. Mide la energía que una fuerza da o quita a un cuerpo. Tus músculos sí gastan energía, pero se queda en calor dentro de ti y no llega a la caja.`,
objetivos:['Calcular el trabajo de una fuerza constante, con su signo.','Reconocer cuándo el trabajo es cero o negativo.','Calcular el trabajo de una fuerza variable con un área o una integral.','Plantear el trabajo como integral de línea y ver si depende del camino.'],
requiere:['F01.08','F03.02','F03.03'],
abre:['F04.02','F04.03','F04.06'],
matematicas:[
{t:'El coseno, como sombra',p:[
r`Si una fuerza forma un ángulo $\varphi$ con el camino, solo cuenta su «sombra» sobre él, que mide $F\cos\varphi$. A $0^\circ$ es toda la fuerza, a $90^\circ$ no queda nada y a $180^\circ$ es toda, pero en contra. Es el producto escalar de [[F01.08]]: $\vec F\cdot\vec d=Fd\cos\varphi$.`]},
{nivel:'intermedio',t:'Sumar muchos trozos pequeños',p:[
r`Si la fuerza cambia por el camino, se parte en tramos tan cortos que en cada uno sea casi constante. Se suma $F\,\Delta x$ de todos. En el límite es la integral $\int F\,\dd x$, el área bajo la gráfica de $F$ frente a $x$. Para una potencia, $\int x^n\,\dd x=\frac{x^{n+1}}{n+1}$.`]}],
niveles:{
base:[
{t:'Fuerza por camino',p:[
r`Empujas un carro con $40\ud{N}$ a lo largo de $5\ud{m}$. Has hecho un trabajo de $200\ud{J}$. El **julio** es un newton por un metro, más o menos lo que cuesta subir una manzana de cien gramos hasta un metro de altura.`,
{f:r`W=F\,d\cos\varphi`},
{tabla:{cab:['Ángulo entre fuerza y camino','Trabajo','Ejemplo'],filas:[['Menos de 90°','Positivo: da energía','Empujar un coche averiado'],['90°','Cero','La normal del suelo al caminar'],['Más de 90°','Negativo: quita energía','El rozamiento al frenar']]}},
'Si no hay movimiento no hay trabajo, por mucha fuerza que hagas. Y si llevas una maleta en la mano por un pasillo llano, la fuerza con la que la sostienes es vertical y el camino, horizontal. Tampoco hace trabajo.']},
{t:'Las rampas no ahorran trabajo',p:[
r`Subir una caja de $20\ud{kg}$ a un camión, a $1,5\ud{m}$ de altura, cuesta como mínimo $20\cdot9,81\cdot1,5=294\ud{J}$. Con una rampa sin rozamiento cuesta exactamente lo mismo. Haces menos fuerza, pero durante más camino.`,
'Pasa igual con las palancas, las poleas y las marchas de la bicicleta. Cambian fuerza por distancia. Ninguna máquina da más trabajo del que recibe.']}],
intermedio:[
{t:'Fuerzas que cambian',p:[
r`Estirar un muelle cuesta cada vez más, porque la fuerza crece con el alargamiento: $F=kx$. La gráfica es una recta y el trabajo, el área del triángulo que queda debajo:`,
{f:r`W=\int_0^{x}kx'\,\dd x'=\tfrac12kx^2`},
{figura:grafica({x:[0,12],y:[0,40],ejeX:'x (cm)',ejeY:'F (N)',titulo:'Fuerza para estirar un muelle de 300 newtons por metro',series:[{f:x=>x<=10?3*x:NaN,nombre:'área hasta 10 cm: $1,5\\ud{J}$',relleno:true},{f:x=>3*x,nombre:'$F=kx$',raya:true}],marcas:[{x:10,y:30}]}),pie:'El área del triángulo es un medio de la base por la altura: 0,10 m por 30 N entre dos.'},
r`Estirarlo el doble cuesta cuatro veces más. No sirve multiplicar la fuerza final por el camino, porque al principio era mucho menor.`]},
{t:'El trabajo total',p:[
r`Si actúan varias fuerzas, el trabajo total es la suma de los trabajos con su signo, y coincide con el de la fuerza neta. El peso hace $-mgh$ al subir una altura $h$ y $+mgh$ al bajarla, sin que importe la forma del camino. El rozamiento hace casi siempre un trabajo negativo, pero no siempre: el que arrastra una caja apoyada en un camión que acelera es positivo, visto desde la carretera.`,
'Esto último avisa de otra cosa. El trabajo depende del sistema de referencia, porque el camino también depende. Para quien viaja en el camión, la caja no se ha movido.']}],
carrera:[
{t:'La integral de línea',p:[
r`Por un camino cualquiera $C$, se suma el producto escalar en cada tramo:`,
{f:r`W=\int_C\vec F\cdot\dd\vec r=\int_{t_1}^{t_2}\vec F\cdot\vec v\,\dd t`},
r`En coordenadas cartesianas es $\int F_x\,\dd x+F_y\,\dd y+F_z\,\dd z$. Para calcularla se describe el camino con un parámetro. Por ejemplo, con $\vec F=y\,\hat\imath$, en newtons y metros, de $(0,0)$ a $(1,1)$: por la recta $x=y=s$ sale $\int_0^1s\,\dd s=\tfrac12\ud{J}$. Si se va antes por el eje $x$ y luego en vertical, sale cero. Si se sube primero y luego se avanza, $1\ud{J}$.`,
'Con esta fuerza el trabajo depende del camino. Las que no dependen de él se llaman conservativas y son el tema de la ficha [[F04.03]].']},
{t:'Fuerzas que no trabajan nunca',p:[
r`Una fuerza siempre perpendicular a la velocidad no hace trabajo: $\vec F\cdot\vec v=0$. Cambia la dirección y no la rapidez. Es el caso de la normal en una superficie fija, la tensión de un péndulo y la fuerza magnética sobre una carga.`,
r`Atención a «fija». Si la superficie se mueve, la normal puede hacer trabajo: la de un ascensor que sube lo hace sobre ti. En la mecánica analítica, las ligaduras se llaman ideales si su trabajo total es cero en cualquier desplazamiento compatible con ellas, y esa condición es la que permite olvidarse de ellas ([[F05.02]]).`]},
{t:'Trabajo de un giro',p:[
r`Si una fuerza hace girar un cuerpo un ángulo $\dd\theta$, su punto de aplicación recorre $r\,\dd\theta$, y el trabajo es`,
{f:r`W=\int\tau\,\dd\theta`},
r`con el ángulo en radianes. Un tornillo se apoya en esto: en cada vuelta avanza su paso $p$, así que un momento $\tau$ se convierte, sin rozamiento, en una fuerza $\frac{2\pi\tau}{p}$. Con $20\ud{N\,m}$ y un paso de $1,5\ud{mm}$ serían $84\ud{kN}$. En la práctica el rozamiento se lleva más del $80\ud{\%}$, y es también lo que impide que se afloje.`]}]},
formulas:[
{n:'Trabajo de una fuerza constante',f:r`W=\vec F\cdot\vec d=Fd\cos\varphi`,d:r`En julios: $1\ud{J}=1\ud{N\,m}$. $\varphi$ es el ángulo entre la fuerza y el desplazamiento.`},
{n:'Trabajo de una fuerza variable',f:r`W=\int_{x_1}^{x_2}F(x)\,\dd x`,d:r`Movimiento en una recta. Es el área bajo la curva, con signo.`},
{n:'Integral de línea',f:r`W=\int_C\vec F\cdot\dd\vec r`,d:'En general depende del camino.'},
{n:'Trabajo para estirar un muelle',f:r`W=\tfrac12kx^2`,d:r`Desde su longitud natural. $k$ es la constante del muelle, en $\mathrm{N/m}$.`}],
ejemplo:{t:'Un trineo que se arrastra',p:[
r`Tiras de un trineo con una cuerda a $30^\circ$ sobre el suelo y una fuerza de $50\ud{N}$, durante $20\ud{m}$. El rozamiento es de $35\ud{N}$. ¿Qué trabajo hace cada fuerza?`,
{pasos:[
['Tu fuerza',r`$W=50\cdot20\cdot\cos30^\circ=866\ud{J}$.`],
['El rozamiento',r`Va en contra del movimiento, a $180^\circ$: $W=-35\cdot20=-700\ud{J}$.`],
['El peso y la normal','Son perpendiculares al camino. No hacen trabajo.'],
['El total',r`$866-700=166\ud{J}$. Es positivo, así que el trineo gana velocidad.`]]}],
fin:[r`Comprobación con la fuerza neta: en horizontal, $50\cos30^\circ-35=8,3\ud{N}$, que por $20\ud{m}$ dan $166\ud{J}$.`],
comprueba:[['50[N]*20[m]*cos(30[°])',866,'J'],['-35[N]*20[m]',-700,'J'],['(50[N]*cos(30[°])-35[N])*20[m]',166,'J'],['2*pi*20[N*m]/(1.5[mm])',83.8,'kN']]},
ejercicios:[
{nivel:'base',p:'Empujas un carro con 40 N en la dirección en que se mueve, a lo largo de 5 m. ¿Qué trabajo haces?',calc:'40[N]*5[m]',r:200,u:'J',pista:'Fuerza por camino.',sol:r`$40\cdot5=200\ud{J}$.`},
{nivel:'base',p:'¿Qué trabajo hay que hacer como mínimo para subir una caja de 20 kg a 1,5 m de altura?',calc:'20[kg]*g*1.5[m]',r:294,u:'J',pista:'La fuerza tiene que igualar al peso.',sol:r`$20\cdot9,81\cdot1,5=294\ud{J}$.`},
{nivel:'intermedio',p:'Tiras de una maleta con ruedas con 60 N, en una dirección que forma 40° con el suelo, durante 12 m. ¿Qué trabajo haces?',calc:'60[N]*12[m]*cos(40[°])',r:552,u:'J',pista:'Solo cuenta la componente horizontal.',sol:r`$60\cdot12\cdot0,766=552\ud{J}$.`},
{nivel:'intermedio',p:r`Un muelle tiene $k=300\ud{N/m}$. ¿Qué trabajo cuesta estirarlo 10 cm desde su longitud natural?`,calc:'0.5*300[N/m]*(10[cm])^2',r:1.5,u:'J',pista:r`$\tfrac12kx^2$, con $x$ en metros.`,sol:r`$\tfrac12\cdot300\cdot0,01=1,5\ud{J}$.`},
{nivel:'carrera',p:r`Una fuerza en la dirección del movimiento vale $F=3x^2$, en newtons y metros. ¿Qué trabajo hace de $x=1$ a $x=3\ud{m}$?`,calc:'1[N/m^2]*((3[m])^3-(1[m])^3)',r:26,u:'J',pista:r`$\int3x^2\,\dd x=x^3$.`,sol:r`$3^3-1^3=26\ud{J}$.`},
{nivel:'carrera',p:r`Una fuerza vale $\vec F=y\,\hat\imath+2x\,\hat\jmath$, en newtons y metros. ¿Qué trabajo hace por el camino que va de $(0,0)$ a $(2,0)$ y después a $(2,3)$?`,calc:'2[N/m]*2[m]*3[m]',r:12,u:'J',pista:r`En el primer tramo $y=0$ y en el segundo $\dd x=0$.`,sol:r`Primer tramo: $\int y\,\dd x=0$. Segundo: $\int_0^32\cdot2\,\dd y=12\ud{J}$. Pasando por $(0,3)$ serían $6\ud{J}$: el trabajo depende del camino.`}],
errores:[
['Confundir trabajo con cansancio','Sostener un peso cansa porque las fibras del músculo se contraen y se relajan sin parar. Una mesa lo sostiene sin gastar nada.'],
['Olvidar el signo','El trabajo no tiene dirección, pero sí signo. El rozamiento que frena quita energía.'],
['Multiplicar la fuerza final por el camino','Solo vale con una fuerza constante. En un muelle saldría el doble del valor correcto.']],
test:[
['base','Llevas una mochila al hombro por un suelo llano. ¿Qué trabajo hace la fuerza vertical con la que la sostienes?',['Ninguno','El peso por el camino','Depende de la velocidad'],0,'Es perpendicular al desplazamiento.'],
['base','¿En qué se mide el trabajo?',['En vatios','En newtons','En julios'],2,'Un julio es un newton por un metro.'],
['base','¿Qué ventaja da una rampa para subir una carga?',['Menos trabajo','Menos fuerza','Menos camino'],1,'El trabajo es el mismo si no hay rozamiento.'],
['intermedio','Estirar un muelle 2 cm cuesta 1 J. ¿Cuánto cuesta estirarlo 4 cm desde el principio?',['2 J','4 J','3 J'],1,r`Va con $x^2$.`],
['intermedio','Un satélite da una vuelta en una órbita circular. ¿Qué trabajo hace la gravedad?',['Cero','Positivo','Negativo'],0,'Es siempre perpendicular a la velocidad.'],
['intermedio','¿Puede ser positivo el trabajo del rozamiento?',['No, nunca','Solo en los fluidos','Sí, si va a favor del movimiento'],2,'Como en una caja apoyada en un camión que arranca.'],
['carrera','¿Qué fuerza no hace trabajo sobre una carga que se mueve?',['La eléctrica','La magnética','La gravitatoria'],1,'Es perpendicular a la velocidad.'],
['carrera','El trabajo entre dos puntos sale distinto por dos caminos. ¿Qué se deduce?',['Que hay un error de cálculo','Que la fuerza es constante','Que la fuerza no es conservativa'],2,'En una conservativa solo importan los extremos.'],
['carrera',r`¿Qué representa $\int\tau\,\dd\theta$?`,['El trabajo de un momento','El momento angular','La potencia de un motor'],0,'Es el equivalente de fuerza por camino en los giros.']],
resumen:[r`El trabajo es $Fd\cos\varphi$: da energía si es positivo y la quita si es negativo.`,'Una fuerza perpendicular al movimiento no hace trabajo.',r`Con una fuerza variable es el área bajo la curva. Para un muelle, $\tfrac12kx^2$.`,'Las máquinas simples cambian fuerza por camino, pero no ahorran trabajo.'],
fuentes:[['OpenStax · Física universitaria, 7.1 Trabajo',OS+'7-1-trabajo'],['OpenStax · Física universitaria, 7.3 Teorema de trabajo-energía',OS+'7-3-teorema-de-trabajo-energia']]
})

ampliar('F04.02',{
minutos:55,
pregunta:'¿Por qué a 120 km/h hace falta mucho más del doble de frenada que a 60?',
clave:r`Porque lo que hay que quitarle al coche es su **energía cinética**, $\tfrac12mv^2$, y va con el cuadrado de la velocidad. A doble velocidad, cuatro veces más energía y, con los mismos frenos, cuatro veces más camino.`,
objetivos:['Calcular energías cinéticas.','Usar el teorema del trabajo y la energía para hallar velocidades y distancias.','Demostrar el teorema a partir de la segunda ley.','Aplicarlo a sistemas de partículas y conocer sus límites.'],
requiere:['F04.01','F03.01'],
abre:['F04.04','F04.08','F04.09'],
matematicas:[
{t:'Despejar un cuadrado',p:[
r`De $E=\tfrac12mv^2$ se despeja $v=\sqrt{\frac{2E}{m}}$. La raíz explica algo útil: para ir al doble de velocidad se necesita cuatro veces más energía, y con el doble de energía la velocidad solo sube un $41\ud{\%}$.`]},
{nivel:'intermedio',t:'La regla de la cadena, al revés',p:[
r`La derivada de $\tfrac12v^2$ respecto al tiempo es $v\frac{\dd v}{\dd t}$. Por eso $\int v\,\dd v=\tfrac12v^2$. Ese es todo el truco de la demostración.`]}],
niveles:{
base:[
{t:'La energía de moverse',p:[
{f:r`E_c=\tfrac12\,m\,v^2`},
r`Una pelota de $400$ gramos a $25\ud{m/s}$ lleva $125\ud{J}$. Un coche de $1200\ud{kg}$ a $90\ud{km/h}$, $375\,000\ud{J}$, tres mil veces más. La energía cinética nunca es negativa y no tiene dirección. Un coche que va hacia el norte y otro igual que va hacia el sur tienen la misma.`,
r`La masa cuenta de forma directa. La velocidad cuenta al cuadrado. Un atropello a 50 km/h lleva casi tres veces la energía de uno a 30.`]},
{t:'El trabajo cambia la energía cinética',p:[
{nota:'El trabajo total que recibe un cuerpo es igual a lo que cambia su energía cinética.'},
{f:r`W_{\text{total}}=\Delta E_c`},
'Si el trabajo total es positivo, el cuerpo va más deprisa. Si es negativo, frena. Si es cero, mantiene la rapidez.',
r`Para clavar un clavo, el martillo llega con cierta energía cinética y la pierde en unos milímetros. Como el camino es muy corto, la fuerza tiene que ser enorme: unos cientos de veces el peso del martillo. En un airbag se busca lo contrario: más camino para que la fuerza sea menor.`]}],
intermedio:[
{t:'De dónde sale',p:[
r`Se parte de la segunda ley y se multiplica por la velocidad: $\vec F\cdot\vec v=m\dot{\vec v}\cdot\vec v=\frac{\dd}{\dd t}\left(\tfrac12mv^2\right)$. Al integrar en el tiempo, a la izquierda queda el trabajo:`,
{f:r`\int_1^2\vec F\cdot\dd\vec r=\tfrac12mv_2^2-\tfrac12mv_1^2`},
r`No se ha supuesto que la fuerza sea constante ni que el camino sea recto. El trabajo de cada fuerza se puede calcular por separado y sumar al final, lo que ayuda cuando unas son constantes y otras no. Con fuerza constante en una recta, se reduce a $v_2^2-v_1^2=2ad$ ([[F02.05]]).`]},
{t:'Cuándo conviene usarlo',p:[
{tabla:{cab:['Preguntan por','Herramienta'],filas:[['Velocidad y camino, sin tiempo','Trabajo y energía'],['Velocidad y tiempo, sin camino','Impulso y momento lineal, [[F03.01]]'],['Aceleración o una fuerza de contacto','Segunda ley']]}},
r`En una frenada con las ruedas bloqueadas, $-\mu_cmg\,d=0-\tfrac12mv^2$ y $d=\frac{v^2}{2\mu_cg}$. Ha salido en una línea.`,
r`La energía cinética depende del sistema de referencia. En un tren, la maleta del pasillo no tiene ninguna para ti y mucha para quien está en el andén. El teorema vale en cada sistema inercial, con el trabajo calculado en ese mismo sistema.`]}],
carrera:[
{t:'Sistemas de partículas',p:[
r`Al sumar para todas las partículas, las fuerzas internas **no** se cancelan. Una pareja hace el trabajo $\vec F_{12}\cdot\dd(\vec r_1-\vec r_2)$, que solo es cero si la distancia entre las dos no cambia, como en un sólido rígido. Por eso una explosión puede crear energía cinética de la nada aparente: la pone la energía química.`,
r`La energía cinética se separa en la del centro de masas y la interna, que es la medida desde él. Es el **teorema de König**:`,
{f:r`E_c=\tfrac12Mv_{CM}^2+\sum\tfrac12m_iv_i'^2`}]},
{t:'El trabajo del centro de masas',p:[
r`Hay otra relación parecida. Como $\sum\vec F_{\text{ext}}=M\vec a_{CM}$,`,
{f:r`\int\sum\vec F_{\text{ext}}\cdot\dd\vec r_{CM}=\Delta\left(\tfrac12Mv_{CM}^2\right)`},
r`Parece el mismo teorema, pero a la izquierda está el camino del centro de masas y no el del punto donde se aplica la fuerza. La integral no es un trabajo de verdad.`,
r`Un saltador lo muestra bien. Mientras se impulsa, el suelo empuja sus pies, que no se mueven, así que el suelo no hace trabajo ni le da energía. La energía sale de sus músculos. Pero sin la fuerza del suelo el centro de masas no podría acelerar. Con un coche que arranca sin patinar ocurre lo mismo: el rozamiento lo empuja y el motor pone la energía.`]},
{t:'Con el momento lineal, y a gran velocidad',p:[
r`Escrita con el momento lineal, $E_c=\frac{p^2}{2m}$. A igual momento, tiene más energía el cuerpo más ligero. Al disparar, el arma y la bala se llevan el mismo momento, pero casi toda la energía va a la bala.`,
r`Cerca de la velocidad de la luz la fórmula falla. La correcta es $E_c=(\gamma-1)mc^2$, con $\gamma=\frac{1}{\sqrt{1-v^2/c^2}}$. Para velocidades pequeñas, su desarrollo empieza por $\tfrac12mv^2$, y el término siguiente es $\tfrac38\frac{mv^4}{c^2}$. A una décima parte de $c$, el error de la fórmula clásica es de un $0,75\ud{\%}$. El teorema del trabajo sigue valiendo si se usa la energía correcta ([[F12.06]]).`]}]},
formulas:[
{n:'Energía cinética',f:r`E_c=\tfrac12mv^2=\frac{p^2}{2m}`,d:'En julios. Válida a velocidades muy inferiores a la de la luz.'},
{n:'Teorema del trabajo y la energía',f:r`W_{\text{total}}=\Delta E_c`,d:'Se suman los trabajos de todas las fuerzas, con su signo.'},
{n:'Distancia de frenado',f:r`d=\frac{v^2}{2\mu_cg}`,d:'Ruedas bloqueadas en un suelo horizontal.'},
{n:'Teorema de König',f:r`E_c=\tfrac12Mv_{CM}^2+E_c'`,d:r`$E_c'$ es la energía cinética medida desde el centro de masas.`}],
ejemplo:{t:'Un coche que acelera',p:[
r`Un coche de $1000\ud{kg}$ va a $10\ud{m/s}$. Durante $100\ud{m}$ sus ruedas lo empujan con $3000\ud{N}$, y el aire y la rodadura lo frenan con $600\ud{N}$. ¿A qué velocidad acaba?`,
{pasos:[
['Trabajo total',r`$(3000-600)\cdot100=240\,000\ud{J}$.`],
['Energía al principio',r`$\tfrac12\cdot1000\cdot10^2=50\,000\ud{J}$.`],
['Energía al final',r`$50\,000+240\,000=290\,000\ud{J}$.`],
['Velocidad',r`$v=\sqrt{\frac{2\cdot290\,000}{1000}}=24,1\ud{m/s}$, unos $87\ud{km/h}$.`]]}],
fin:[r`Comprobación con cinemática: $a=2,4\ud{m/s^2}$ y $\sqrt{10^2+2\cdot2,4\cdot100}=24,1\ud{m/s}$. El teorema no pedía calcular la aceleración, y habría servido igual con una fuerza variable.`],
comprueba:[['(3000[N]-600[N])*100[m]',240000,'J'],['sqrt(2*290000[J]/(1000[kg]))',24.1,'m/s'],['sqrt((10[m/s])^2+2*2.4[m/s^2]*100[m])',86.7,'km/h']]},
ejercicios:[
{nivel:'base',p:'¿Qué energía cinética tiene un coche de 1200 kg a 90 km/h? Dala en kilojulios.',calc:'0.5*1200[kg]*(90[km/h])^2',r:375,u:'kJ',pista:'Pasa la velocidad a m/s.',sol:r`$\tfrac12\cdot1200\cdot25^2=375\,000\ud{J}=375\ud{kJ}$.`},
{nivel:'base',p:'¿Y una pelota de 400 g a 25 m/s, en julios?',calc:'0.5*400[g]*(25[m/s])^2',r:125,u:'J',pista:'La masa, en kilogramos.',sol:r`$\tfrac12\cdot0,4\cdot625=125\ud{J}$.`},
{nivel:'intermedio',p:'Un martillo de 0,5 kg llega a 6 m/s y hunde un clavo 5 mm. ¿Qué fuerza media ha hecho?',calc:'0.5*0.5[kg]*(6[m/s])^2/(5[mm])',r:1800,u:'N',pista:'Toda la energía cinética se gasta en esos 5 mm.',sol:r`$E_c=9\ud{J}$. $F=\frac{9}{0,005}=1800\ud{N}$.`},
{nivel:'intermedio',p:r`¿Qué distancia recorre un coche que bloquea las ruedas a 30 m/s, con $\mu_c=0,7$?`,calc:'(30[m/s])^2/(2*0.7*g)',r:65.5,u:'m',pista:r`$\mu_cmg\,d=\tfrac12mv^2$.`,sol:r`$d=\frac{900}{2\cdot0,7\cdot9,81}=65,5\ud{m}$.`},
{nivel:'carrera',p:r`Sobre un cuerpo de 2 kg en reposo en $x=0$ actúa la fuerza $F=12-3x$, en newtons y metros. ¿Qué rapidez lleva en $x=4\ud{m}$?`,calc:'sqrt(2*(12[N]*4[m]-1.5[N/m]*(4[m])^2)/(2[kg]))',r:4.9,u:'m/s',pista:'Integra la fuerza para tener el trabajo.',sol:r`$W=\int_0^4(12-3x)\,\dd x=48-24=24\ud{J}$. $v=\sqrt{\frac{2\cdot24}{2}}=4,90\ud{m/s}$. Es la rapidez máxima, porque ahí la fuerza se anula.`},
{nivel:'carrera',p:r`Una partícula tiene un momento lineal de $12\ud{kg\,m/s}$ y una energía cinética de $36\ud{J}$. ¿Cuál es su masa?`,calc:'(12[kg*m/s])^2/(2*36[J])',r:2,u:'kg',pista:r`$E_c=\frac{p^2}{2m}$.`,sol:r`$m=\frac{144}{72}=2\ud{kg}$, y va a $6\ud{m/s}$.`}],
errores:[
['Pensar que el doble de velocidad es el doble de energía','Es cuatro veces más.'],
['Usar solo el trabajo de una fuerza','El teorema pide el trabajo total. Si falta el rozamiento, la velocidad sale demasiado alta.'],
['Restar velocidades y elevar al cuadrado',r`$v_2^2-v_1^2$ no es $(v_2-v_1)^2$. Pasar de 20 a 30 m/s cuesta más que pasar de 0 a 10.`]],
test:[
['base','La velocidad de un coche se triplica. ¿Qué le pasa a su energía cinética?',['Se multiplica por 3','Se multiplica por 9','Se multiplica por 6'],1,r`Va con $v^2$.`],
['base','El trabajo total sobre un cuerpo es negativo. ¿Qué le pasa?',['Va más despacio','Va hacia atrás','Se calienta'],0,'Pierde energía cinética.'],
['base','¿Puede ser negativa la energía cinética?',['Sí, si va hacia atrás','Sí, si frena','No'],2,'La masa es positiva y la velocidad va al cuadrado.'],
['intermedio','Cuesta 50 kJ pasar de 0 a 10 m/s. ¿Cuánto cuesta pasar de 10 a 20?',['50 kJ','150 kJ','100 kJ'],1,r`La energía a 20 es $4\cdot50=200$, menos los 50 que ya tenía.`],
['intermedio','Quieres hallar la velocidad tras recorrer 30 m, sin saber el tiempo. ¿Qué conviene usar?',['Trabajo y energía','Impulso','El momento angular'],0,'Relaciona directamente camino y velocidad.'],
['intermedio','Un cuerpo da vueltas a rapidez constante. ¿Cuánto vale el trabajo total?',['Es positivo','Depende del radio','Cero'],2,'La energía cinética no cambia.'],
['carrera','¿Quién pone la energía cuando un coche arranca sin patinar?',['El rozamiento del suelo','El motor','La normal'],1,'El punto de contacto no se desliza y el rozamiento no hace trabajo.'],
['carrera','Un arma y su bala tienen el mismo momento lineal en módulo. ¿Quién tiene más energía cinética?',['El arma','Las dos la misma','La bala'],2,r`$E_c=\frac{p^2}{2m}$ y la bala tiene menos masa.`],
['carrera','¿Cuándo no hacen trabajo en total las fuerzas internas?',['En un sólido rígido','Siempre','En una explosión'],0,'Las distancias entre sus partículas no cambian.']],
resumen:[r`La energía cinética es $\tfrac12mv^2$ y crece con el cuadrado de la velocidad.`,'El trabajo total es igual al cambio de energía cinética.','Es la vía rápida cuando se relacionan fuerza, camino y velocidad.','En un sistema, las fuerzas internas también pueden cambiar la energía cinética.'],
fuentes:[['OpenStax · Física universitaria, 7.2 Energía cinética',OS+'7-2-energia-cinetica'],['OpenStax · Física universitaria, 7.3 Teorema de trabajo-energía',OS+'7-3-teorema-de-trabajo-energia'],['Wikipedia · Energía cinética',wiki('Energ%C3%ADa_cin%C3%A9tica')]]
})

ampliar('F04.03',{
minutos:60,
pregunta:'¿Dónde está la energía de un libro que has subido a una estantería?',
clave:r`Guardada en el sistema que forman el libro y la Tierra, como **energía potencial**. Se puede recuperar entera al dejarlo caer. Eso solo es posible con las fuerzas **conservativas**, como el peso o un muelle, cuyo trabajo depende del principio y del final, y no del camino.`,
objetivos:['Calcular la energía potencial del peso y de un muelle.','Distinguir fuerzas conservativas y no conservativas.','Obtener la fuerza a partir de la energía potencial.','Comprobar con el rotacional si un campo es conservativo y hallar su potencial.'],
requiere:['F04.01'],
abre:['F04.04','F04.07','F04.10'],
matematicas:[
{t:'Elegir el cero',p:[
r`La energía potencial se mide desde una altura elegida por ti: el suelo, la mesa o lo que convenga. Cambiar el cero suma la misma cantidad en todos los puntos, y las diferencias no varían. Solo ellas tienen efecto físico.`]},
{nivel:'carrera',t:'Derivadas parciales y rotacional',p:[
r`En una derivada parcial se deriva respecto a una variable y las demás se tratan como números. De $x^2y$, $\frac{\partial}{\partial x}=2xy$ y $\frac{\partial}{\partial y}=x^2$. El gradiente $\nabla U$ es el vector de las tres derivadas parciales. El rotacional $\nabla\times\vec F$ tiene como componente $z$ la resta $\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}$.`]}],
niveles:{
base:[
{t:'Energía guardada',p:[
r`Subir un cuerpo de $2\ud{kg}$ a $3\ud{m}$ cuesta $59\ud{J}$. Esa energía no se ha perdido. Si lo sueltas, la gravedad la devuelve en forma de movimiento. Mientras está arriba la llamamos **energía potencial gravitatoria**:`,
{f:r`E_p=m\,g\,h`},
r`Un muelle comprimido también guarda energía, la **elástica**, $\tfrac12kx^2$. Es la que lanza la bola de una máquina de pinball o la flecha de un arco.`,
r`La energía potencial es de un sistema, no de un cuerpo suelto. La comparten el libro y la Tierra. Se dice «la del libro» para abreviar.`]},
{t:'Unas fuerzas devuelven y otras no',p:[
'Sube una caja por una escalera, por una rampa o en un ascensor. El trabajo del peso es el mismo en los tres casos, porque solo cuenta la altura. Si la vuelves a bajar al punto de partida, el trabajo total del peso en el viaje es cero. El peso es una fuerza **conservativa**.',
'Arrastra ahora la caja por el suelo hasta el otro lado de la habitación y vuelve. El rozamiento ha quitado energía a la ida y también a la vuelta. Por el camino más largo, quita más. No es conservativo, y no existe una «energía potencial del rozamiento».']}],
intermedio:[
{t:'Tres maneras de decir lo mismo',p:[
{lista:['El trabajo entre dos puntos no depende del camino.','El trabajo en cualquier camino cerrado es cero.','Existe una energía potencial cuya bajada es igual al trabajo.']},
{f:r`W_{1\to2}=E_{p1}-E_{p2}=-\Delta E_p`},
r`El signo se entiende con el peso: al caer, el trabajo es positivo y la energía potencial baja. Son conservativas el peso, la fuerza de un muelle, la gravitación y la fuerza eléctrica de cargas quietas. No lo son el rozamiento, el arrastre del aire ni la fuerza de tus manos.`]},
{t:'De la energía a la fuerza',p:[
r`En una dimensión, la fuerza es menos la pendiente de la energía potencial:`,
{f:r`F=-\frac{\dd E_p}{\dd x}`},
{tabla:{cab:['Energía potencial','Fuerza'],filas:[[r`$mgy$`,r`$-mg$, hacia abajo`],[r`$\tfrac12kx^2$`,r`$-kx$, ley de Hooke`],[r`$-\frac{GMm}{r}$`,r`$-\frac{GMm}{r^2}$, hacia el astro`]]}},
r`La fuerza empuja siempre hacia donde la energía potencial baja, como una bola en una ladera. Donde la pendiente es cero, no hay fuerza: es un punto de equilibrio.`]}],
carrera:[
{t:'El criterio del rotacional',p:[
r`En tres dimensiones, $\vec F=-\nabla U$. Si las derivadas son continuas, el orden de derivación no importa, y eso obliga a que`,
{f:r`\nabla\times\vec F=0`},
r`Al revés también vale, con una condición: que la región no tenga agujeros que la atraviesen, es decir, que sea simplemente conexa. El contraejemplo clásico es $\vec F=\frac{-y\,\hat\imath+x\,\hat\jmath}{x^2+y^2}$. Su rotacional es cero en todo el plano menos el origen, pero el trabajo en una vuelta alrededor de él es $2\pi$. El teorema de Stokes lo explica: el trabajo en un camino cerrado es el flujo del rotacional a través de una superficie que se apoye en él, y aquí toda superficie se topa con el eje.`]},
{t:'Hallar el potencial',p:[
r`Con $\vec F=2xy\,\hat\imath+x^2\,\hat\jmath$ se comprueba primero: $\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}=2x-2x=0$. Después se integra una componente:`,
{pasos:[['Integrar en x',r`$-U=\int2xy\,\dd x=x^2y+h(y)$.`],['Usar la otra componente',r`$-\frac{\partial U}{\partial y}=x^2+h'(y)$ tiene que ser $x^2$, así que $h$ es constante.`],['Resultado',r`$U=-x^2y+\text{cte}$.`]]}]},
{t:'Fuerzas centrales y fuerzas con el tiempo',p:[
r`Toda fuerza central cuyo valor dependa solo de la distancia es conservativa, sea cual sea la función: $U(r)=-\int F(r)\,\dd r$. No basta con que apunte al centro. Si su intensidad cambiara con la dirección, al dar un rodeo se podría ganar energía.`,
r`Si el potencial depende también del tiempo, $U(\vec r,t)$, se sigue cumpliendo $\vec F=-\nabla U$ en cada instante, pero la energía mecánica ya no se conserva: $\frac{\dd E}{\dd t}=\frac{\partial U}{\partial t}$. Las sondas espaciales aprovechan algo parecido al pasar junto a un planeta en movimiento, y salen con más velocidad de la que traían, medida desde el Sol. La fuerza magnética es otro caso aparte. Depende de la velocidad y no tiene energía potencial de este tipo, aunque tampoco haga trabajo.`]}]},
formulas:[
{n:'Energía potencial del peso',f:r`E_p=mgh`,d:r`Cerca del suelo, con $g$ constante. $h$ se mide desde el nivel elegido como cero.`},
{n:'Energía potencial elástica',f:r`E_p=\tfrac12kx^2`,d:r`$x$ es el alargamiento o la compresión, desde la longitud natural.`},
{n:'Trabajo y energía potencial',f:r`W=-\Delta E_p`,d:'Solo para fuerzas conservativas.'},
{n:'Fuerza a partir del potencial',f:r`\vec F=-\nabla U,\quad F_x=-\frac{\partial U}{\partial x}`,d:r`Existe $U$ si $\nabla\times\vec F=0$ en una región simplemente conexa.`}],
ejemplo:{t:'Un campo por dos caminos',p:[
r`Una fuerza vale $\vec F=2xy\,\hat\imath+x^2\,\hat\jmath$, en newtons y metros. Calcula su trabajo desde $(0,0)$ hasta $(2,3)$ por dos caminos y con el potencial.`,
{pasos:[
['Primero por el eje x, luego en vertical',r`En el primer tramo $y=0$ y no hay trabajo. En el segundo, $x=2$: $\int_0^3 2^2\,\dd y=12\ud{J}$.`],
['Primero en vertical, luego en horizontal',r`En el primero $x=0$ y no hay trabajo. En el segundo, $y=3$: $\int_0^2 6x\,\dd x=12\ud{J}$.`],
['Con el potencial',r`$U=-x^2y$. $W=U(0,0)-U(2,3)=0-(-12)=12\ud{J}$.`],
['Comprobar que es conservativa',r`$\frac{\partial(x^2)}{\partial x}=2x$ y $\frac{\partial(2xy)}{\partial y}=2x$. El rotacional es cero.`]]}],
fin:['Que dos caminos den lo mismo no demuestra nada, porque podría ser casualidad. Lo que lo garantiza para todos es el rotacional.'],
comprueba:[['1[N/m^2]*(2[m])^2*3[m]',12,'J'],['6[N/m]*(2[m])^2/2',12,'J'],['0.5*300[N/m]*(0.1[m])^2',1.5,'J']]},
ejercicios:[
{nivel:'base',p:'¿Cuánta energía potencial gana un libro de 2 kg al subirlo 3 m?',calc:'2[kg]*g*3[m]',r:58.9,u:'J',pista:r`$mgh$.`,sol:r`$2\cdot9,81\cdot3=58,9\ud{J}$.`},
{nivel:'base',p:r`Un muelle de $k=400\ud{N/m}$ está comprimido 5 cm. ¿Qué energía guarda?`,calc:'0.5*400[N/m]*(5[cm])^2',r:0.5,u:'J',pista:r`$\tfrac12kx^2$, en metros.`,sol:r`$\tfrac12\cdot400\cdot0,0025=0,5\ud{J}$.`},
{nivel:'intermedio',p:r`Un muelle de $k=500\ud{N/m}$ ya está comprimido 2 cm. ¿Cuánta energía más hace falta para llevarlo a 4 cm?`,calc:'0.5*500[N/m]*((4[cm])^2-(2[cm])^2)',r:0.3,u:'J',pista:'Resta las dos energías. No uses la diferencia de longitudes al cuadrado.',sol:r`$\tfrac12\cdot500\cdot(0,0016-0,0004)=0,3\ud{J}$. Los primeros 2 cm costaron solo $0,1\ud{J}$.`},
{nivel:'intermedio',p:r`Una energía potencial vale $U=3x^2-x^3$, en julios y metros. ¿Qué fuerza actúa en $x=1\ud{m}$, con su signo?`,calc:'-(6[N/m]*1[m]-3[N/m^2]*(1[m])^2)',r:-3,u:'N',pista:r`$F=-\frac{\dd U}{\dd x}$.`,sol:r`$F=-(6x-3x^2)=-(6-3)=-3\ud{N}$. Tira hacia $x=0$, donde $U$ es menor.`},
{nivel:'carrera',p:r`¿Qué trabajo hace $\vec F=2xy\,\hat\imath+x^2\,\hat\jmath$, en newtons y metros, de $(1,1)$ a $(3,2)$?`,calc:'1[N/m^2]*((3[m])^2*2[m]-(1[m])^2*1[m])',r:17,u:'J',pista:r`$U=-x^2y$.`,sol:r`$W=x^2y\big|_{(3,2)}-x^2y\big|_{(1,1)}=18-1=17\ud{J}$.`},
{nivel:'carrera',p:r`Una partícula tiene $U=\frac{4}{x^2}-\frac2x$, en julios y metros, con $x>0$. ¿En qué posición está en equilibrio?`,calc:'2*4[J*m^2]/(2[J*m])',r:4,u:'m',pista:r`Iguala a cero la derivada.`,sol:r`$-\frac{8}{x^3}+\frac{2}{x^2}=0$, luego $x=4\ud{m}$. Allí $U=-0,25\ud{J}$, el mínimo.`}],
errores:[
['Creer que la energía potencial tiene un valor absoluto','Depende del cero elegido. Puede ser negativa sin ningún problema.'],
['Poner una energía potencial al rozamiento','Su trabajo depende del camino, así que no hay función que valga.'],
[r`Olvidar el signo en $F=-\frac{\dd U}{\dd x}$`,'La fuerza empuja cuesta abajo en la gráfica, no cuesta arriba.']],
test:[
['base','Subes una maleta por la escalera o en ascensor. ¿Cuándo gana más energía potencial?',['Por la escalera','En el ascensor','Igual en los dos casos'],2,'Solo cuenta la altura.'],
['base','¿Cuál de estas fuerzas no es conservativa?',['El peso','El rozamiento','La de un muelle'],1,'Su trabajo depende del camino.'],
['base','Un muelle se comprime el doble. ¿Cuánta energía guarda?',['Cuatro veces más','El doble','La misma'],0,r`$\tfrac12kx^2$.`],
['intermedio','¿Qué trabajo hace una fuerza conservativa en un camino cerrado?',['Positivo','Depende del camino','Cero'],2,'Es una de las definiciones.'],
['intermedio',r`¿Hacia dónde empuja la fuerza en una gráfica de energía potencial?`,['Hacia donde sube','Hacia donde baja','Siempre hacia el origen'],1,r`$F=-\frac{\dd U}{\dd x}$.`],
['intermedio','Cambias el cero de alturas del suelo al tejado. ¿Qué cambia?',['El valor de la energía potencial','La velocidad de caída','La fuerza del peso'],0,'Las diferencias, que son lo físico, se mantienen.'],
['carrera',r`¿Qué hay que comprobar además de $\nabla\times\vec F=0$?`,['Que la fuerza sea constante','Que la región no tenga agujeros','Que la fuerza sea central'],1,'La región tiene que ser simplemente conexa.'],
['carrera',r`Una fuerza central vale $F(r)=-r^5$. ¿Es conservativa?`,['Sí','No','Solo en el plano'],0,'Lo es cualquier fuerza central que dependa solo de la distancia.'],
['carrera',r`El potencial depende del tiempo. ¿Qué pasa con la energía mecánica?`,['Se conserva','Es siempre cero','No se conserva'],2,r`$\frac{\dd E}{\dd t}=\frac{\partial U}{\partial t}$.`]],
resumen:['La energía potencial es trabajo que una fuerza conservativa puede devolver.',r`Cerca del suelo vale $mgh$ y en un muelle, $\tfrac12kx^2$.`,r`La fuerza es menos la pendiente: $\vec F=-\nabla U$.`,'Un campo es conservativo si su rotacional es cero en una región sin agujeros.'],
fuentes:[['OpenStax · Física universitaria, 8.1 Energía potencial de un sistema',OS+'8-1-energia-potencial-de-un-sistema'],['OpenStax · Física universitaria, 8.2 Fuerzas conservativas y no conservativas',OS+'8-2-fuerzas-conservativas-y-no-conservativas'],['Wikipedia · Fuerza conservativa',wiki('Fuerza_conservativa')]]
})

ampliar('F04.04',{
minutos:60,
pregunta:'¿Por qué la primera cuesta de una montaña rusa es la más alta?',
clave:r`Porque ahí se carga toda la energía del viaje. Después, la energía potencial y la cinética se intercambian, pero su suma, la **energía mecánica**, no puede aumentar. Si solo trabajan fuerzas conservativas, se mantiene constante.`,
objetivos:['Usar la conservación de la energía para hallar velocidades y alturas.','Combinar energía gravitatoria y elástica.','Unir la energía con la condición de movimiento circular.','Reconocer cuándo no se conserva y resolver problemas con varias etapas.'],
requiere:['F04.02','F04.03','F03.04'],
abre:['F04.05','F04.07','F05.05'],
matematicas:[
{t:'Comparar dos instantes',p:[
r`El método consiste en escribir la energía en dos momentos y ponerlas iguales: $\tfrac12mv_1^2+mgh_1=\tfrac12mv_2^2+mgh_2$. Muchos términos son cero si se eligen bien los instantes: lo que se suelta no tiene velocidad y el punto más bajo puede ser la altura cero. La masa suele desaparecer.`]},
{nivel:'intermedio',t:'La altura en un péndulo',p:[
r`Un péndulo de longitud $\ell$ separado un ángulo $\theta$ de la vertical está a una altura $\ell-\ell\cos\theta=\ell(1-\cos\theta)$ sobre su punto más bajo.`]}],
niveles:{
base:[
{t:'Una suma que no cambia',p:[
r`Lanza una pelota hacia arriba. Al subir pierde velocidad y gana altura. Arriba del todo solo tiene energía potencial. Al bajar la recupera como energía cinética, y vuelve a tu mano casi con la misma rapidez.`,
{f:r`E_m=E_c+E_p=\text{constante}`},
{figura:grafica({x:[0,5],y:[0,110],ejeX:'altura (m)',ejeY:'energía (J)',titulo:'Energía cinética, potencial y total de un cuerpo de 2 kg que cae desde 5 metros',series:[{f:h=>19.62*(5-h),nombre:'cinética'},{f:h=>19.62*h,nombre:'potencial'},{f:()=>98.1,nombre:'total',color:'var(--gris)',raya:true}]}),pie:'Un cuerpo de 2 kg que se suelta desde 5 m. Lo que baja una energía lo sube la otra.'},
r`Al caer desde una altura $h$ se llega con $v=\sqrt{2gh}$. Desde $5\ud{m}$, $9,9\ud{m/s}$. La masa no importa: un cuerpo el doble de pesado tiene el doble de las dos energías, y la velocidad sale igual.`]},
{t:'Da igual por dónde',p:[
'Tres niños bajan sin rozamiento desde la misma altura, uno por un tobogán recto, otro por uno con curvas y otro en caída libre. Llegan abajo con la misma **rapidez**. No tardan lo mismo ni llevan la misma dirección, pero eso no lo dice la energía.',
'En una montaña rusa, ninguna cuesta puede ser más alta que la primera. En la práctica cada una es más baja, porque el aire y las ruedas se van quedando con una parte.']}],
intermedio:[
{t:'Las condiciones',p:[
r`La energía mecánica se conserva si las fuerzas que hacen trabajo son conservativas. Puede haber otras, siempre que no trabajen: la normal de una superficie fija, la tensión de un péndulo. La demostración junta dos fichas: $W=\Delta E_c$ y $W=-\Delta E_p$, luego $\Delta E_c+\Delta E_p=0$.`,
{pasos:[['Elegir el sistema','Incluye la Tierra y el muelle si vas a usar sus energías potenciales.'],['Mirar qué fuerzas trabajan','Si alguna no es conservativa, pasa a la ficha siguiente.'],['Elegir dos instantes','Uno en el que lo sepas todo y otro con lo que buscas.'],['Igualar','Cinética, gravitatoria y elástica en los dos lados.']]}]},
{t:'Energía y curvas',p:[
r`La energía da la velocidad, y con ella la segunda ley da las fuerzas. Un vagón se suelta desde una altura $H$ y entra en un rizo de radio $R$. Arriba necesita $v^2\ge gR$ ([[F03.04]]). Como $mgH=\tfrac12mv^2+mg\,2R$,`,
{f:r`H_{\min}=2R+\frac R2=\frac52R`},
r`Soltarlo desde $2R$, la altura del propio rizo, no basta. Llegaría arriba sin velocidad y se habría despegado antes.`]}],
carrera:[
{t:'Un cuerpo que se despega',p:[
r`Un bloque resbala sin rozamiento desde lo alto de una esfera de radio $R$. Ha bajado un ángulo $\theta$. Energía: $v^2=2gR(1-\cos\theta)$. Segunda ley hacia el centro: $mg\cos\theta-N=\frac{mv^2}{R}$. Al sustituir,`,
{f:r`N=mg\,(3\cos\theta-2)`},
r`Se despega cuando $N=0$, en $\cos\theta=\tfrac23$, a $48,2^\circ$ de la vertical, tras bajar $\frac R3$. No depende ni de $g$ ni del radio. La energía sola no lo habría visto: hay que preguntar siempre por el contacto.`]},
{t:'De la energía a la ecuación del movimiento',p:[
r`Con un solo grado de libertad, derivar la energía da la ecuación del movimiento. Para un muelle vertical, $E=\tfrac12m\dot y^2+\tfrac12ky^2+mgy$ y`,
{f:r`\dot E=\dot y\,(m\ddot y+ky+mg)=0`},
r`de donde $m\ddot y=-ky-mg$. Las fuerzas de ligadura no aparecen, y por eso es tan cómodo en sistemas con poleas o engranajes. En una máquina de Atwood basta escribir $E=\tfrac12(m_1+m_2)\dot y^2+(m_1-m_2)gy$.`,
r`Al revés, la energía es una **primera integral**: baja un orden la ecuación, y queda $\dot x=\pm\sqrt{\frac2m(E-U(x))}$, que se resuelve con una integral ([[F04.07]]).`]},
{t:'Por qué se conserva',p:[
r`La conservación de la energía está ligada a que las leyes no cambian con el tiempo. Si un experimento da lo mismo hoy que mañana, hay una cantidad que se conserva, y es la energía. Es otro caso del teorema de Noether ([[F05.05]]).`,
r`La energía mecánica es solo una parte. Al incluir la térmica, la química, la eléctrica y las demás, el total de un sistema aislado no ha cambiado en ningún experimento hecho hasta hoy. Esa ley más amplia es el primer principio de la termodinámica ([[F07.05]]).`,
r`También depende del sistema de referencia. Vista desde un ascensor que sube a velocidad constante, la energía de una pelota tiene otro valor, y también se conserva, siempre que el potencial se escriba en ese sistema.`]}]},
formulas:[
{n:'Conservación de la energía mecánica',f:r`\tfrac12mv_1^2+U_1=\tfrac12mv_2^2+U_2`,d:'Si solo hacen trabajo fuerzas conservativas.'},
{n:'Velocidad de caída',f:r`v=\sqrt{2gh}`,d:'Desde el reposo, por cualquier camino sin rozamiento.'},
{n:'Altura para un rizo',f:r`H_{\min}=\tfrac52R`,d:'Desde el punto más bajo. Cuerpo que desliza sin rozamiento, sin girar.'},
{n:'Péndulo',f:r`v=\sqrt{2g\ell(1-\cos\theta_0)}`,d:r`Rapidez en el punto más bajo, soltado desde $\theta_0$.`}],
ejemplo:{t:'Un lanzador de muelle',p:[
r`Un muelle vertical de $200\ud{N/m}$ se comprime $10\ud{cm}$ con una bola de $50\ud{g}$ encima y se suelta. ¿Hasta qué altura sube la bola, medida desde el punto de partida? ¿Con qué velocidad se separa del muelle?`,
{pasos:[
['Energía al empezar',r`Solo elástica, con el cero de alturas en la bola: $\tfrac12\cdot200\cdot0,10^2=1,00\ud{J}$.`],
['Arriba del todo',r`Solo gravitatoria: $0,050\cdot9,81\cdot h=1,00$, luego $h=2,04\ud{m}$.`],
['Al separarse',r`El muelle recupera su longitud, $10\ud{cm}$ más arriba: $1,00=\tfrac12\cdot0,050\,v^2+0,050\cdot9,81\cdot0,10$.`],
['Velocidad',r`$v=\sqrt{\frac{2\cdot0,951}{0,050}}=6,17\ud{m/s}$.`]]}],
fin:[r`Comprobación: desde ahí sube $\frac{v^2}{2g}=1,94\ud{m}$ más, y con los $0,10\ud{m}$ del muelle son $2,04\ud{m}$.`],
comprueba:[['0.5*200[N/m]*(10[cm])^2',1,'J'],['1[J]/(50[g]*g)',2.04,'m'],['sqrt(2*(1[J]-50[g]*g*10[cm])/(50[g]))',6.17,'m/s'],['(6.167[m/s])^2/(2*g)',1.94,'m']]},
ejercicios:[
{nivel:'base',p:'Dejas caer una piedra desde 5 m. ¿Con qué rapidez llega al suelo?',calc:'sqrt(2*g*5[m])',r:9.9,u:'m/s',pista:r`$mgh=\tfrac12mv^2$.`,sol:r`$\sqrt{2\cdot9,81\cdot5}=9,90\ud{m/s}$.`},
{nivel:'base',p:'Lanzas una pelota hacia arriba a 12 m/s. ¿Hasta qué altura sube sobre tu mano?',calc:'(12[m/s])^2/(2*g)',r:7.34,u:'m',pista:'Arriba no tiene velocidad.',sol:r`$h=\frac{144}{19,62}=7,34\ud{m}$.`},
{nivel:'intermedio',p:'Un péndulo de 2 m se suelta a 60° de la vertical. ¿Qué rapidez tiene abajo?',calc:'sqrt(2*g*2[m]*(1-cos(60[°])))',r:4.43,u:'m/s',pista:r`La altura es $\ell(1-\cos\theta)$.`,sol:r`$h=2\cdot0,5=1\ud{m}$. $v=\sqrt{2\cdot9,81\cdot1}=4,43\ud{m/s}$.`},
{nivel:'intermedio',p:'¿Desde qué altura mínima hay que soltar un vagón, sin rozamiento, para que complete un rizo de 8 m de radio?',calc:'2.5*8[m]',r:20,u:'m',pista:r`Arriba, $v^2=gR$.`,sol:r`$H=2R+\frac R2=\frac52\cdot8=20\ud{m}$.`},
{nivel:'carrera',p:'Un bloque resbala sin rozamiento desde lo alto de una cúpula esférica. ¿A cuántos grados de la vertical se despega?',calc:'acos(2/3)',r:48.2,u:'°',pista:r`$N=0$ junto con la conservación de la energía.`,sol:r`$\cos\theta=\frac23$ y $\theta=48,2^\circ$.`},
{nivel:'carrera',p:'Dos masas de 3 y 5 kg cuelgan de una polea ideal y se sueltan. ¿Qué rapidez llevan cuando la de 5 kg ha bajado 1,2 m?',calc:'sqrt(2*2[kg]*g*1.2[m]/(8[kg]))',r:2.43,u:'m/s',pista:'La energía potencial que se pierde es la de la diferencia de masas.',sol:r`$(5-3)\cdot9,81\cdot1,2=\tfrac12\cdot8\,v^2$. $v=\sqrt{5,886}=2,43\ud{m/s}$. La tensión no ha hecho falta.`}],
errores:[
['Aplicarla cuando hay rozamiento','La energía mecánica disminuye. Hay que restar lo que se disipa.'],
['Pedirle a la energía una dirección o un tiempo','Da la rapidez. Para saber hacia dónde va o cuánto tarda se necesita otra ecuación.'],
['Suponer que en lo alto de un rizo basta con llegar','Tiene que llegar con velocidad suficiente para no despegarse.']],
test:[
['base','¿Dónde es mayor la energía cinética de un columpio?',['En el punto más bajo','En los extremos','Es igual en todos'],0,'Allí la potencial es mínima.'],
['base','Dos toboganes lisos parten de la misma altura. Uno es más empinado. ¿En cuál se llega con más rapidez?',['En el empinado','En el tendido','Igual en los dos'],2,'Solo importa la altura.'],
['base','Un cuerpo cae sin aire. ¿Qué cantidad no cambia?',['La energía cinética','La energía mecánica','La energía potencial'],1,'Es la suma de las otras dos.'],
['intermedio','¿Desde qué altura hay que caer para llegar al doble de velocidad?',['El doble','Raíz de dos veces más','Cuatro veces más'],2,r`$h=\frac{v^2}{2g}$.`],
['intermedio','¿Por qué la tensión de un péndulo no estropea la conservación?',['Porque es conservativa','Porque no hace trabajo','Porque es pequeña'],1,'Es perpendicular a la velocidad.'],
['intermedio','Se suelta un vagón a la altura justa de lo alto del rizo. ¿Qué ocurre?',['Se despega antes de llegar arriba','Lo completa','Se queda parado arriba'],0,'Hace falta media vez el radio más de altura.'],
['carrera','¿Con qué simetría está relacionada la conservación de la energía?',['Con los giros','Con las traslaciones en el espacio','Con el paso del tiempo'],2,'Las leyes son las mismas hoy y mañana.'],
['carrera',r`Un bloque se despega de una esfera lisa a $48^\circ$. ¿Y en la Luna?`,['A un ángulo mayor','Al mismo ángulo','A un ángulo menor'],1,r`$\cos\theta=\frac23$ no contiene $g$.`],
['carrera',r`¿Qué se obtiene al derivar la energía de un sistema con un grado de libertad?`,['La ecuación del movimiento','La tensión de las ligaduras','El momento lineal'],0,'Las ligaduras ideales no aparecen.']],
resumen:['La energía mecánica es la suma de la cinética y la potencial.','Se conserva si solo trabajan fuerzas conservativas.','Compara dos instantes y no pregunta por el camino.','Da rapideces. Para el contacto o el tiempo hay que añadir la segunda ley.'],
fuentes:[['OpenStax · Física universitaria, 8.3 Conservación de la energía',OS+'8-3-conservacion-de-la-energia'],['Wikipedia · Energía mecánica',wiki('Energ%C3%ADa_mec%C3%A1nica')]]
})

ampliar('F04.05',{
minutos:55,
pregunta:'Cuando un coche frena, ¿dónde va a parar su energía?',
clave:r`A los discos de freno, que pueden ponerse al rojo. El rozamiento no destruye la energía: la convierte en **energía térmica**, repartida entre billones de moléculas y difícil de recuperar. La energía mecánica que falta es justo la que se ha disipado.`,
objetivos:['Calcular la energía disipada por el rozamiento.','Hacer balances de energía con fuerzas no conservativas.','Calcular la disipación en rebotes y oscilaciones.','Explicar por qué el trabajo del rozamiento no es siempre el calor producido.'],
requiere:['F04.04','F03.03'],
abre:['F04.06','F07.05'],
matematicas:[
{t:'Un balance, como el de una cuenta',p:[
r`Lo que hay al final es lo que había al principio, más lo que entra, menos lo que sale: $E_2=E_1+W_{\text{entra}}-E_{\text{disipada}}$. Es más seguro que memorizar una fórmula con signos.`]},
{nivel:'intermedio',t:'Perder siempre la misma fracción',p:[
r`Si en cada paso queda una fracción $q$, tras $n$ pasos queda $q^n$. Para saber cuántos hacen falta hasta la mitad se toman logaritmos: $n=\frac{\ln0,5}{\ln q}$.`]}],
niveles:{
base:[
{t:'Energía que se dispersa',p:[
'Frota las manos con fuerza. Se calientan. El trabajo de tus brazos se ha convertido en energía térmica. Pasa lo mismo en una frenada, en una caja que se arrastra y en una nave que entra en la atmósfera.',
r`Una caja que se arrastra $5\ud{m}$ contra un rozamiento de $100\ud{N}$ disipa $500\ud{J}$:`,
{f:r`E_{\text{disipada}}=F_r\cdot d`},
'Aquí sí importa el camino. Cuanto más largo, más energía se pierde. Y no se puede recuperar entera. Nadie ha visto una caja que se enfríe sola y empiece a moverse.']},
{t:'Hacer las cuentas',p:[
r`Un objeto de $2\ud{kg}$ cae desde $10\ud{m}$ y llega al suelo a $12\ud{m/s}$. Al principio tenía $196\ud{J}$. Al final, $144\ud{J}$. Los $52\ud{J}$ que faltan se los ha quedado el aire.`,
'Sirve también al revés. Si sabes lo que se disipa, puedes hallar la velocidad final. Muchos coches eléctricos hacen algo mejor: al frenar usan el motor como generador y devuelven una buena parte de la energía a la batería.']}],
intermedio:[
{t:'El balance con rozamiento',p:[
r`Se separa el trabajo en dos partes, el de las fuerzas conservativas, que ya está en la energía potencial, y el resto:`,
{f:r`\Delta(E_c+E_p)=W_{nc}`},
r`$W_{nc}$ puede ser positivo, si empuja un motor, o negativo, si hay rozamiento. En una cuesta de ángulo $\theta$ y longitud $d$, la disipación es $\mu_cmg\cos\theta\cdot d$. La longitud horizontal es $d\cos\theta$, así que se disipa lo mismo que en el llano al recorrer la misma distancia medida en el mapa.`]},
{t:'Rebotes y oscilaciones',p:[
r`Una pelota que cae desde $2\ud{m}$ y sube a $1,5$ pierde un $25\ud{\%}$ de su energía en cada bote. La altura tras $n$ botes es $h_0\,0,75^n$.`,
r`Un péndulo pierde también una fracción casi constante en cada oscilación. Se resume con el **factor de calidad** $Q$, que es $2\pi$ por la energía almacenada entre la que se pierde en un ciclo. Un columpio tiene un $Q$ de unas decenas y un diapasón, de unos mil. Un oscilador de cuarzo de laboratorio puede pasar del millón.`]}],
carrera:[
{t:'Por qué el calor no es «el trabajo del rozamiento»',p:[
r`Un bloque desliza hasta pararse sobre una mesa. El teorema del centro de masas dice $-F_r\,d=-\tfrac12mv^2$, y es correcto. Pero $F_r\,d$ no es el trabajo real hecho **sobre el bloque**. Si lo fuera, el bloque perdería toda su energía y no podría calentarse, y sí se calienta.`,
r`Lo que ocurre es que las fuerzas de rozamiento actúan en puntas microscópicas que se deforman y se rompen, y su punto de aplicación no avanza lo mismo que el bloque. Lo que se puede afirmar con seguridad es el balance del sistema completo, bloque y mesa: la energía térmica total es`,
{f:r`\Delta E_{\text{térmica}}=F_r\,d_{\text{relativa}}`},
r`donde $d_{\text{relativa}}$ es lo que ha deslizado una superficie sobre la otra. Cómo se reparte entre las dos depende de los materiales. No depende del sistema de referencia, como debe ser: todos los observadores están de acuerdo en cuánto se calientan.`]},
{t:'Disipación viscosa',p:[
r`Con un arrastre $\vec F=-b\vec v$, la energía mecánica baja a un ritmo`,
{f:r`\frac{\dd E}{\dd t}=\vec F\cdot\vec v=-b\,v^2\le0`},
r`En un oscilador poco amortiguado, la media de $v^2$ en un ciclo es $\frac Em$, así que $\frac{\dd E}{\dd t}\approx-\frac bmE$ y la energía decae como $e^{-bt/m}$. La amplitud, como $e^{-bt/2m}$. De ahí $Q=\frac{m\omega}{b}$.`]},
{t:'Fricción y flecha del tiempo',p:[
r`Las fuerzas entre moléculas son conservativas y sus leyes valen igual hacia delante que hacia atrás en el tiempo. ¿De dónde sale entonces la irreversibilidad? De los números. Hay muchísimas más maneras de repartir una energía entre $10^{23}$ moléculas desordenadas que de concentrarla en el movimiento conjunto de todas. El camino de vuelta no está prohibido. Es tan improbable que no se ve nunca.`,
r`Esa idea se convierte en el segundo principio de la termodinámica ([[F07.09]]). Pone un precio a cada disipación: al ceder un calor $Q$ a un ambiente a temperatura $T$, la entropía sube en $\frac QT$.`]}]},
formulas:[
{n:'Energía disipada por rozamiento',f:r`E_{\text{dis}}=\mu_cN\,d`,d:r`$d$ es la distancia que desliza una superficie sobre la otra.`},
{n:'Balance general',f:r`\Delta(E_c+E_p)=W_{nc}`,d:r`$W_{nc}$ es el trabajo de las fuerzas no conservativas, con su signo.`},
{n:'Altura tras varios rebotes',f:r`h_n=h_0\,e^{2n}`,d:r`$e$ es el coeficiente de restitución. La fracción que queda en cada bote es $e^2$.`},
{n:'Disipación viscosa',f:r`\frac{\dd E}{\dd t}=-b\,v^2`,d:r`Arrastre lineal $F=-bv$.`}],
ejemplo:{t:'Una bajada en trineo',p:[
r`Un trineo con su pasajero, $70\ud{kg}$ en total, sale del reposo desde $20\ud{m}$ de altura. La cuesta es de $30^\circ$ y acaba en un llano. $\mu_c=0,10$ en todo el recorrido. ¿Con qué velocidad llega abajo? ¿Cuánto avanza por el llano?`,
{pasos:[
['Longitud de la cuesta',r`$\frac{20}{\sen30^\circ}=40\ud{m}$.`],
['Energía al empezar',r`$70\cdot9,81\cdot20=13\,734\ud{J}$.`],
['Disipada en la cuesta',r`$0,10\cdot70\cdot9,81\cdot\cos30^\circ\cdot40=2379\ud{J}$.`],
['Velocidad abajo',r`Quedan $11\,355\ud{J}$. $v=\sqrt{\frac{2\cdot11\,355}{70}}=18,0\ud{m/s}$.`],
['En el llano',r`$0,10\cdot70\cdot9,81\cdot d=11\,355$, luego $d=165\ud{m}$.`]]}],
fin:[r`Hay un atajo. En total se disipa $\mu_cmg$ por cada metro medido en horizontal, así que la distancia horizontal completa es $\frac{h}{\mu_c}=200\ud{m}$: $34,6$ de la cuesta y $165,4$ del llano. La masa no importa.`],
comprueba:[['70[kg]*g*20[m]',13734,'J'],['0.1*70[kg]*g*cos(30[°])*40[m]',2379,'J'],['sqrt(2*11355[J]/(70[kg]))',18,'m/s'],['11355[J]/(0.1*70[kg]*g)',165.4,'m'],['20[m]/0.1-40[m]*cos(30[°])',165.4,'m']]},
ejercicios:[
{nivel:'base',p:'Arrastras un mueble 5 m contra un rozamiento de 100 N. ¿Cuánta energía se disipa?',calc:'100[N]*5[m]',r:500,u:'J',pista:'Rozamiento por camino.',sol:r`$100\cdot5=500\ud{J}$.`},
{nivel:'base',p:'Un objeto de 2 kg cae desde 10 m y llega al suelo a 12 m/s. ¿Cuánta energía se ha quedado el aire?',calc:'2[kg]*g*10[m]-0.5*2[kg]*(12[m/s])^2',r:52.2,u:'J',pista:'Resta la energía final de la inicial.',sol:r`$196,2-144=52,2\ud{J}$.`},
{nivel:'intermedio',p:'Un coche de 1200 kg baja un puerto con un desnivel de 100 m a velocidad constante y sin que el motor frene. ¿Cuántos megajulios disipan los frenos y el aire?',calc:'1200[kg]*g*100[m]',r:1.18,u:'MJ',pista:'La energía cinética no cambia.',sol:r`Toda la potencial: $1200\cdot9,81\cdot100=1,18\cdot10^6\ud{J}=1,18\ud{MJ}$. Por eso se baja con una marcha corta.`},
{nivel:'intermedio',p:'Una pelota cae desde 2 m y tras el primer bote sube a 1,5 m. ¿Qué porcentaje de su energía ha perdido?',calc:'1-1.5/2',r:25,u:'%',pista:'La energía es proporcional a la altura.',sol:r`$1-\frac{1,5}{2}=0,25$, un $25\ud{\%}$.`},
{nivel:'carrera',p:'Una pelota con coeficiente de restitución 0,8 cae desde 2 m. ¿Hasta qué altura sube tras el tercer bote?',calc:'2[m]*0.8^6',r:0.524,u:'m',pista:r`Cada bote multiplica la altura por $e^2$.`,sol:r`$2\cdot0,8^6=0,524\ud{m}$.`},
{nivel:'carrera',p:'Un péndulo pierde un 2 % de su energía en cada oscilación. ¿Tras cuántas oscilaciones le queda la mitad?',calc:'ln(0.5)/ln(0.98)',r:34.3,u:'',pista:r`$0,98^n=0,5$.`,sol:r`$n=\frac{\ln0,5}{\ln0,98}=34,3$. Su factor de calidad es $\frac{2\pi}{0,02}\approx310$.`}],
errores:[
['Decir que la energía se pierde','Deja de ser mecánica, pero sigue ahí, sobre todo como energía térmica.'],
['Usar la altura en vez de la longitud de la cuesta','El peso trabaja con la altura. El rozamiento, con el camino.'],
[r`Poner $N=mg$ en la cuesta`,r`En una rampa la normal es $mg\cos\theta$.`]],
test:[
['base','¿En qué se convierte la energía de un coche que frena?',['En energía potencial','En energía térmica','Desaparece'],1,'Los frenos y el aire se calientan.'],
['base','Vas de A a B arrastrando una caja, por un camino corto o por uno largo. ¿Cuándo se disipa más?',['Por el largo','Por el corto','Igual'],0,'El rozamiento no es conservativo.'],
['base','Una pelota bota cada vez más bajo. ¿Qué indica?',['Que pierde masa','Que la gravedad aumenta','Que se disipa energía en cada bote'],2,'Se calienta y produce sonido.'],
['intermedio','Un cuerpo baja una rampa a velocidad constante. ¿Qué energía se disipa?',['Ninguna','Toda la potencial que pierde','La mitad de la potencial'],1,'La cinética no cambia.'],
['intermedio','¿Cuánta energía queda si una pelota conserva el 90 % de su velocidad al botar?',['El 81 %','El 90 %','El 95 %'],0,'La energía va con el cuadrado.'],
['intermedio','¿Qué recupera el freno regenerativo de un coche eléctrico?',['El calor de los discos','La energía del aire','Parte de la energía cinética'],2,'El motor hace de generador.'],
['carrera',r`En $\Delta E_{\text{térmica}}=F_rd$, ¿qué es $d$?`,['Lo que avanza el centro de masas','Lo que desliza una superficie sobre la otra','El camino medido desde el suelo'],1,'Así todos los observadores obtienen lo mismo.'],
['carrera',r`La amplitud de un oscilador decae como $e^{-\gamma t}$. ¿Cómo decae su energía?`,[r`$e^{-\gamma t}$`,r`$e^{-\gamma t/2}$`,r`$e^{-2\gamma t}$`],2,'La energía va con el cuadrado de la amplitud.'],
['carrera','¿Por qué no vuelve sola la energía disipada?',['Es enormemente improbable','Lo prohíbe la conservación de la energía','Porque ha desaparecido'],0,'Lo explica el segundo principio de la termodinámica.']],
resumen:['El rozamiento convierte energía mecánica en térmica.',r`El balance es $\Delta(E_c+E_p)=W_{nc}$.`,r`En una cuesta y un llano, la disipación es $\mu_cmg$ por metro horizontal.`,'La disipación es irreversible porque reparte la energía entre muchísimas partículas.'],
fuentes:[['OpenStax · Física universitaria, 8.2 Fuerzas conservativas y no conservativas',OS+'8-2-fuerzas-conservativas-y-no-conservativas'],['OpenStax · Física universitaria, 8.3 Conservación de la energía',OS+'8-3-conservacion-de-la-energia'],['OpenStax · Física universitaria, 6.2 Fricción',OS+'6-2-friccion']]
})

ampliar('F04.06',{
minutos:50,
pregunta:'Subir andando o corriendo por la misma escalera cuesta el mismo trabajo. ¿Qué cambia?',
clave:r`La **potencia**: la energía que se transfiere en cada segundo. Corriendo haces el mismo trabajo en menos tiempo. Y ninguna máquina entrega toda la energía que recibe. Lo que sí aprovecha, comparado con lo que gasta, es su **rendimiento**.`,
objetivos:['Calcular potencias y pasar de vatios a kilovatios hora.','Usar el rendimiento de una máquina y de varias en cadena.',r`Aplicar $P=Fv$ a vehículos.`,'Resolver el movimiento a potencia constante.'],
requiere:['F04.02','F04.05'],
abre:['F07.07','F11.09'],
matematicas:[
{t:'Vatios y kilovatios hora',p:[
r`Un vatio es un julio cada segundo. Un **kilovatio hora** no es una potencia, sino una energía: la de $1000\ud{W}$ durante $3600\ud{s}$, es decir, $3,6\ud{MJ}$. Es lo que aparece en la factura de la luz.`]},
{nivel:'intermedio',t:'Rendimientos en cadena',p:[
r`Si una máquina aprovecha el $90\ud{\%}$ y la siguiente el $80\ud{\%}$, el conjunto aprovecha $0,9\cdot0,8=0,72$. Se multiplican, no se suman. El conjunto es siempre peor que su pieza más floja.`]}],
niveles:{
base:[
{t:'Trabajo por segundo',p:[
{f:r`P=\frac Wt`},
r`Una persona de $60\ud{kg}$ que sube $12\ud{m}$ en $40\ud{s}$ desarrolla $177\ud{W}$ contra la gravedad. Si sube en $20\ud{s}$, el doble.`,
{tabla:{cab:['Qué','Potencia'],filas:[['Bombilla LED','unos 10 W'],['Persona pedaleando con calma','unos 100 W'],['Ciclista profesional en un puerto','unos 400 W'],['Secador de pelo','unos 2000 W'],['Coche a 120 km/h en llano','unos 20 kW'],['Aerogenerador grande con buen viento','varios MW']]}},
r`El **caballo de vapor**, que aún se usa en los coches, son $735,5\ud{W}$. Un motor de 100 CV da unos $74\ud{kW}$.`]},
{t:'Lo que se aprovecha',p:[
r`El **rendimiento** es la parte útil entre lo que se gasta:`,
{f:r`\eta=\frac{E_{\text{útil}}}{E_{\text{gastada}}}`},
'Nunca pasa de 1. Un motor eléctrico aprovecha alrededor del 90 % y uno de gasolina, entre el 25 y el 40. Tus músculos, un 25 % aproximadamente. Por eso entras en calor al hacer deporte.',
r`Una estufa eléctrica de $2000\ud{W}$ encendida 3 horas gasta $6\ud{kW\,h}$. Para comparar consumos hay que mirar la potencia y también las horas.`]}],
intermedio:[
{t:'Fuerza por velocidad',p:[
r`En un tiempo $\dd t$ el trabajo es $\vec F\cdot\vec v\,\dd t$, así que la potencia en cada instante es`,
{f:r`P=\vec F\cdot\vec v`},
r`De ahí salen dos cosas que se notan al conducir. Con la potencia fija, a más velocidad queda menos fuerza, y por eso se acelera peor a 120 que a 50. Y para subir una cuesta se reduce de marcha: a menos velocidad, más fuerza en las ruedas.`,
r`Para los giros, $P=\tau\omega$. Un motor que da $200\ud{N\,m}$ a $3000\ud{rpm}$ entrega $62,8\ud{kW}$.`]},
{t:'A dónde va la potencia de un coche',p:[
r`A velocidad constante, el motor tiene que vencer tres fuerzas: el aire, la rodadura y la cuesta.`,
{f:r`P=\frac{v}{\eta}\left(\tfrac12\varrho C_dA\,v^2+C_r\,mg+mg\sen\theta\right)`},
{figura:grafica({x:[0,160],y:[0,60],ejeX:'velocidad (km/h)',ejeY:'potencia (kW)',titulo:'Potencia necesaria para vencer el aire y la rodadura en función de la velocidad',series:[{f:v=>.5*1.2*.65*(v/3.6)**3/1000,nombre:'aire'},{f:v=>.012*1400*9.81*v/3.6/1000,nombre:'rodadura'},{f:v=>(.5*1.2*.65*(v/3.6)**3+.012*1400*9.81*v/3.6)/1000,nombre:'total'}]}),pie:'Coche de 1400 kg en llano. A partir de unos 75 km/h manda el aire.'},
r`La parte del aire crece con $v^3$. En energía por kilómetro, que es lo que decide el consumo, crece con $v^2$.`]},
{t:'Potencia media y potencia máxima',p:[
r`Una misma energía se puede entregar de golpe o poco a poco. El flash de una cámara gasta apenas $10\ud{J}$, pero en una milésima de segundo: son $10\ud{kW}$. La batería no podría dar esa potencia. Lo que hace es cargar despacio un condensador durante unos segundos, y es él quien la suelta deprisa. Los volantes y los embalses de bombeo cumplen el mismo papel a otra escala.`,
r`Por eso, al elegir un motor o contratar electricidad, hay dos preguntas distintas. La potencia máxima decide el tamaño de la máquina y de los cables. La media, multiplicada por el tiempo, decide cuánta energía se gasta. Una persona consume al día unos $8\ud{MJ}$ de alimentos, que repartidos en 24 horas son unos $100\ud{W}$, como una bombilla de las antiguas, y sin embargo puede dar más de $1000\ud{W}$ en un salto.`]}],
carrera:[
{t:'Movimiento a potencia constante',p:[
r`Si un motor entrega siempre la misma potencia y no hay resistencia, $\frac{\dd}{\dd t}\left(\tfrac12mv^2\right)=P$, y desde el reposo`,
{f:r`v=\sqrt{\frac{2Pt}{m}}\qquad\qquad x=\sqrt{\frac{8P}{9m}}\;t^{3/2}`},
r`La aceleración, $\sqrt{\frac{P}{2mt}}$, sería infinita al empezar. En la realidad el arranque está limitado por el agarre: $F\le\mu_eN$. Un coche acelera primero a fuerza casi constante, y a potencia casi constante después.`,
r`Con arrastre cuadrático, la velocidad máxima cumple $P=kv^3$. Para ir un $10\ud{\%}$ más deprisa hace falta un $33\ud{\%}$ más de potencia.`]},
{t:'Máxima potencia frente a máximo rendimiento',p:[
r`Un generador con resistencia interna $R_i$ entrega la máxima potencia cuando la carga vale lo mismo, $R=R_i$. En ese punto el rendimiento es solo del $50\ud{\%}$. Las redes eléctricas trabajan muy lejos de ahí, con poca pérdida. Un amplificador de radio busca lo contrario.`,
r`En las máquinas térmicas hay un techo distinto. Aunque no hubiera rozamientos, el rendimiento no puede superar $1-\frac{T_f}{T_c}$, con las temperaturas absolutas del foco frío y del caliente ([[F07.08]]). Los aerogeneradores tienen el suyo, el **límite de Betz**: como mucho aprovechan $\frac{16}{27}$, el $59,3\ud{\%}$, de la energía del viento que cruza sus palas. Si lo pararan del todo, el aire se acumularía y no pasaría más.`]},
{t:'Bombear un fluido',p:[
r`Para mover un caudal $\dot V$ de densidad $\varrho$ hasta una altura $h$, la potencia es $P=\varrho g\dot Vh$. De forma general, presión por caudal, $P=\Delta p\,\dot V$. El corazón es un ejemplo: con unos $13\ud{kPa}$ de presión media y $5$ litros por minuto, entrega algo más de $1\ud{W}$. Lo hace unos cien mil latidos al día.`]}]},
formulas:[
{n:'Potencia media',f:r`P=\frac{W}{\Delta t}`,d:r`En vatios: $1\ud{W}=1\ud{J/s}$.`},
{n:'Potencia instantánea',f:r`P=\vec F\cdot\vec v,\quad P=\tau\,\omega`,d:'La segunda, para los giros, con la velocidad angular en radianes por segundo.'},
{n:'Rendimiento',f:r`\eta=\frac{P_{\text{útil}}}{P_{\text{gastada}}}`,d:'Entre 0 y 1. En cadena se multiplican.'},
{n:'Bombeo',f:r`P=\varrho\,g\,\dot V\,h`,d:r`$\dot V$ es el caudal, en $\mathrm{m^3/s}$. Sin contar el rozamiento en la tubería.`}],
ejemplo:{t:'Un coche en una cuesta',p:[
r`Un coche de $1400\ud{kg}$ sube una pendiente del $6\ud{\%}$ a $90\ud{km/h}$ constantes. $C_dA=0,65\ud{m^2}$, el aire tiene $1,2\ud{kg/m^3}$ y $C_r=0,012$. ¿Qué potencia hace falta en las ruedas?`,
{pasos:[
['Velocidad',r`$90\ud{km/h}=25\ud{m/s}$.`],
['Aire',r`$\tfrac12\cdot1,2\cdot0,65\cdot25^2=244\ud{N}$.`],
['Rodadura',r`$0,012\cdot1400\cdot9,81=165\ud{N}$.`],
['Cuesta',r`Con una pendiente pequeña, $\sen\theta\approx0,06$: $0,06\cdot1400\cdot9,81=824\ud{N}$.`],
['Potencia',r`$(244+165+824)\cdot25=30\,800\ud{W}=30,8\ud{kW}$, unos 42 CV.`]]}],
fin:[r`Dos tercios se van en la cuesta. En llano bastarían $10,2\ud{kW}$. A cambio, la energía de subir queda guardada y se puede aprovechar en la bajada.`],
comprueba:[['0.5*1.2[kg/m^3]*0.65[m^2]*(90[km/h])^2',243.75,'N'],['0.012*1400[kg]*g',164.8,'N'],['0.06*1400[kg]*g',824,'N'],['(243.75[N]+164.8[N]+824[N])*25[m/s]',30.8,'kW'],['(243.75[N]+164.8[N])*25[m/s]',10.2,'kW'],['30.8[kW]/(735.5[W])',41.9,'']]},
ejercicios:[
{nivel:'base',p:'Una persona de 60 kg sube 12 m de escaleras en 40 s. ¿Qué potencia desarrolla contra la gravedad?',calc:'60[kg]*g*12[m]/(40[s])',r:177,u:'W',pista:r`$\frac{mgh}{t}$.`,sol:r`$\frac{60\cdot9,81\cdot12}{40}=177\ud{W}$.`},
{nivel:'base',p:'Una estufa de 2000 W está encendida 3 horas. ¿Cuántos megajulios gasta?',calc:'2000[W]*3[h]',r:21.6,u:'MJ',pista:'Pasa las horas a segundos.',sol:r`$2000\cdot10\,800=21,6\ud{MJ}$, que son $6\ud{kW\,h}$.`},
{nivel:'intermedio',p:'Una bomba sube 5 litros de agua por segundo a 20 m de altura. Su rendimiento es del 60 %. ¿Qué potencia consume?',calc:'1000[kg/m^3]*g*5[L/s]*20[m]/0.6',r:1635,u:'W',pista:'Calcula la útil y divide entre el rendimiento.',sol:r`Útil: $5\cdot9,81\cdot20=981\ud{W}$. Consumida: $\frac{981}{0,6}=1635\ud{W}$.`},
{nivel:'intermedio',p:'Un motor de 3 kW con un rendimiento del 80 % levanta 500 kg. ¿A qué velocidad constante, en cm/s?',calc:'0.8*3[kW]/(500[kg]*g)',r:48.9,u:'cm/s',pista:r`$P=Fv$.`,sol:r`$v=\frac{2400}{4905}=0,489\ud{m/s}=48,9\ud{cm/s}$.`},
{nivel:'carrera',p:'Un coche de 1000 kg acelera desde el reposo a una potencia constante de 50 kW, sin resistencias. ¿Qué velocidad lleva a los 5 s?',calc:'sqrt(2*50[kW]*5[s]/(1000[kg]))',r:22.4,u:'m/s',pista:r`$Pt=\tfrac12mv^2$.`,sol:r`$v=\sqrt{\frac{2\cdot50\,000\cdot5}{1000}}=22,4\ud{m/s}$, unos 80 km/h.`},
{nivel:'carrera',p:'La velocidad máxima de un coche es de 150 km/h y casi toda la resistencia es del aire. ¿Cuál sería, en km/h, con el doble de potencia?',calc:'150[km/h]*exp(ln(2)/3)',r:189,u:'km/h',pista:r`$P\propto v^3$.`,sol:r`$150\cdot\sqrt[3]2=189\ud{km/h}$. El doble de motor da solo un $26\ud{\%}$ más.`}],
errores:[
['Confundir kW y kWh','El kilovatio es potencia y el kilovatio hora, energía. «Kilovatios por hora» no es lo que se paga.'],
['Multiplicar por el rendimiento cuando hay que dividir','Para hallar lo que consume se divide. El resultado tiene que ser mayor que la potencia útil.'],
['Sumar rendimientos en una cadena','Se multiplican.']],
test:[
['base','Dos grúas suben la misma carga a la misma altura. Una tarda la mitad. ¿Qué tiene de diferente?',['Hace el doble de trabajo','Desarrolla el doble de potencia','Gasta la mitad de energía'],1,'El trabajo es el mismo.'],
['base','¿Qué mide un kilovatio hora?',['Una potencia','Un tiempo','Una energía'],2,r`Son $3,6\ud{MJ}$.`],
['base','Una máquina gasta 200 J y entrega 150. ¿Cuál es su rendimiento?',['75 %','50 %','133 %'],0,r`$\frac{150}{200}$.`],
['intermedio','¿Por qué se usa una marcha corta para subir una cuesta?',['Para tener más potencia','Para gastar menos energía','Para tener más fuerza'],2,r`$F=\frac Pv$ aumenta al bajar la velocidad.`],
['intermedio','¿Por cuánto se multiplica la potencia contra el aire al duplicar la velocidad?',['2','8','4'],1,r`$P\propto v^3$.`],
['intermedio','Dos máquinas con un rendimiento del 50 % trabajan en cadena. ¿Qué rendimiento tienen juntas?',['25 %','50 %','100 %'],0,'Se multiplican.'],
['carrera','Con potencia constante y sin resistencias, ¿cómo crece la velocidad desde el reposo?',[r`Como $t$`,r`Como $\sqrt t$`,r`Como $t^2$`],1,r`$Pt=\tfrac12mv^2$.`],
['carrera','¿Cuál es el rendimiento de un generador cuando entrega su máxima potencia?',['100 %','90 %','50 %'],2,'La mitad se queda en su resistencia interna.'],
['carrera','¿Qué fracción de la energía del viento puede aprovechar como mucho un aerogenerador?',['El 59 %','El 80 %','El 100 %'],0,'Es el límite de Betz, 16/27.']],
resumen:['La potencia es energía por unidad de tiempo.',r`En cada instante, $P=\vec F\cdot\vec v$ o $P=\tau\omega$.`,'El rendimiento compara lo útil con lo gastado y nunca llega a 1.',r`Vencer al aire cuesta una potencia que crece con $v^3$.`],
fuentes:[['OpenStax · Física universitaria, 7.4 Potencia',OS+'7-4-potencia'],['Wikipedia · Potencia (física)',wiki('Potencia_(f%C3%ADsica)')]]
})

ampliar('F04.07',{
minutos:60,
pregunta:'¿Se puede saber cómo se mueve algo solo con mirar una gráfica de su energía?',
clave:r`Casi todo. En una gráfica de $U(x)$, la energía total es una recta horizontal. El cuerpo solo puede estar donde la curva queda por debajo. Donde se cortan, da la vuelta. En los valles hay equilibrio estable y en las cimas, inestable.`,
objetivos:['Leer en la gráfica dónde se mueve un cuerpo, dónde se para y dónde va más deprisa.','Clasificar los equilibrios.','Hallar la frecuencia de las oscilaciones pequeñas.','Calcular el periodo con una integral y usar el potencial efectivo.'],
requiere:['F04.04'],
abre:['F05.07','F09.01','Q03.10'],
matematicas:[
{t:'Pendiente y curvatura',p:[
r`Donde la curva es horizontal, la primera derivada es cero. Si ahí la curva se abre hacia arriba, como una taza, es un mínimo y la segunda derivada es positiva. Si se abre hacia abajo, es un máximo y es negativa.`]},
{nivel:'carrera',t:'Desarrollo cerca de un mínimo',p:[
r`Cerca de un mínimo $x_0$, cualquier curva suave se parece a una parábola: $U(x)\approx U(x_0)+\tfrac12U''(x_0)(x-x_0)^2$. El término lineal no aparece porque la pendiente es cero.`]}],
niveles:{
base:[
{t:'Leer el paisaje',p:[
'Imagina una bola en un terreno con valles y colinas. La gráfica de la energía potencial es ese perfil. La energía total es una línea horizontal, el nivel hasta el que la bola podría subir.',
{figura:grafica({x:[-2.3,2.3],y:[-5,5],ejeX:'x (m)',ejeY:'energía (J)',titulo:'Energía potencial con dos valles y una energía total de menos 3 julios',series:[{f:x=>x**4-4*x*x,nombre:'energía potencial'},{f:()=>-3,nombre:'energía total, $-3\\ud{J}$',raya:true}],marcas:[{x:1,y:-3},{x:Math.sqrt(3),y:-3}]}),pie:'La bola queda atrapada en uno de los dos valles. En los puntos marcados se para y da la vuelta.'},
{lista:['**Distancia entre la recta y la curva**: la energía cinética. Cuanto mayor, más rápido va.','**Cortes**: puntos de retorno. Ahí se para y vuelve.','**Curva por encima de la recta**: zona prohibida. No tiene energía para llegar.']}]},
{t:'Tres clases de equilibrio',p:[
{tabla:{cab:['Equilibrio','En la gráfica','Si lo apartas un poco'],filas:[['Estable','Fondo de un valle','Vuelve'],['Inestable','Cima de una colina','Se aleja'],['Indiferente','Zona llana','Se queda donde lo dejes']]}},
'Un lápiz tumbado está en equilibrio indiferente si rueda. Uno de pie sobre la punta, en uno inestable. Uno colgado de un hilo, en uno estable.',
'Para sacar la bola de un valle hay que darle energía suficiente para superar la colina que lo separa del siguiente. Es la **barrera**. Una cerilla no se enciende sola por eso: aunque arder libera energía, antes hay que superar una barrera.']}],
intermedio:[
{t:'Encontrar los equilibrios',p:[
r`Los equilibrios están donde $\frac{\dd U}{\dd x}=0$, y el signo de la segunda derivada dice de qué tipo son. Con $U=x^4-4x^2$, en julios y metros:`,
{pasos:[['Derivar',r`$U'=4x^3-8x=4x(x^2-2)$. Se anula en $x=0$ y en $x=\pm\sqrt2$.`],['Segunda derivada',r`$U''=12x^2-8$.`],['Clasificar',r`En $x=0$ vale $-8$: inestable. En $\pm\sqrt2$ vale $16$: estable.`],['Barrera',r`$U(0)-U(\sqrt2)=0-(-4)=4\ud{J}$.`]]},
r`Con $E<0$ el cuerpo se queda en un valle. Con $E>0$ pasa por los dos.`]},
{t:'Oscilaciones pequeñas',p:[
r`Cerca de un mínimo la curva es casi una parábola, igual que la de un muelle con $k=U''(x_0)$. Por eso casi todo lo que está en equilibrio estable oscila de la misma manera cuando se lo aparta poco:`,
{f:r`\omega=\sqrt{\frac{U''(x_0)}{m}}`},
'Sirve para un puente, para un átomo dentro de un cristal o para los dos átomos de una molécula. Cuanto más estrecho es el valle, más rápida es la vibración.']}],
carrera:[
{t:'El tiempo, a partir de la gráfica',p:[
r`De $E=\tfrac12m\dot x^2+U$ se despeja el tiempo. El periodo entre dos puntos de retorno $a$ y $b$ es`,
{f:r`T=2\int_a^b\frac{\dd x}{\sqrt{\frac2m\,(E-U(x))}}`},
r`La integral es impropia, porque el denominador se anula en los extremos, pero converge si la curva los corta con pendiente. Si la energía coincide justo con la de un máximo, no converge: el cuerpo tarda un tiempo infinito en llegar a la cima. Esa trayectoria se llama **separatriz**, y divide el espacio de fases en regiones con movimientos distintos.`,
r`En un potencial parabólico el periodo no depende de la amplitud. En cualquier otro, normalmente sí. En un péndulo crece con la amplitud: $T\approx T_0\left(1+\frac{\theta_0^2}{16}\right)$.`]},
{t:'El potencial efectivo',p:[
r`Con una fuerza central, el momento angular se conserva y la energía se puede escribir solo con $r$:`,
{f:r`E=\tfrac12m\dot r^2+U_{\text{ef}}(r)\qquad\qquad U_{\text{ef}}=U(r)+\frac{L^2}{2mr^2}`},
r`El segundo término es una barrera centrífuga que impide llegar al centro. Para la gravedad, $U_{\text{ef}}$ tiene un mínimo: la órbita circular. Un poco por encima, $r$ oscila entre dos valores y sale una elipse. Con $E\ge0$ el cuerpo se escapa. Todo el problema de Kepler se ve en una gráfica ([[F03.11]]).`,
r`En el mínimo, la frecuencia de las oscilaciones en $r$ es igual a la de giro si la fuerza va con $\frac1{r^2}$. Por eso la elipse se cierra en una vuelta.`]},
{t:'Moléculas y barreras',p:[
r`Dos átomos neutros se atraen de lejos y se repelen de cerca. Un modelo sencillo es el potencial de Lennard-Jones, $U=4\varepsilon\left[\left(\frac\sigma r\right)^{12}-\left(\frac\sigma r\right)^6\right]$. Su mínimo está en $r=2^{1/6}\sigma$ y tiene una profundidad $\varepsilon$, la energía que cuesta separarlos. Como la curva sube más despacio por fuera que por dentro, al calentar un sólido la distancia media aumenta. Es el origen de la dilatación.`,
r`En la mecánica cuántica la zona prohibida no lo es del todo. Una partícula puede atravesar una barrera más alta que su energía, con una probabilidad que cae muy deprisa con la anchura. Es el efecto túnel ([[F13.05]]).`]}]},
formulas:[
{n:'Zona permitida',f:r`U(x)\le E`,d:r`Los puntos de retorno cumplen $U(x)=E$.`},
{n:'Equilibrio',f:r`U'(x_0)=0`,d:r`Estable si $U''(x_0)>0$ e inestable si $U''(x_0)<0$.`},
{n:'Oscilaciones pequeñas',f:r`\omega=\sqrt{\frac{U''(x_0)}{m}}`,d:'Alrededor de un mínimo, con amplitud pequeña.'},
{n:'Potencial efectivo',f:r`U_{\text{ef}}(r)=U(r)+\frac{L^2}{2mr^2}`,d:'Reduce un movimiento con fuerza central a uno en una sola dimensión.'}],
ejemplo:{t:'Dos valles',p:[
r`Una bola de $1\ud{kg}$ se mueve sin rozamiento con $U=x^4-4x^2$, en julios y metros. Está en el valle de la derecha con $E=-3\ud{J}$. ¿Entre qué puntos se mueve? ¿Cuál es su rapidez máxima? ¿Con qué periodo oscilaría si la amplitud fuera muy pequeña?`,
{pasos:[
['Puntos de retorno',r`$x^4-4x^2=-3$. Con $u=x^2$, $u^2-4u+3=0$, así que $u=1$ o $u=3$. Entre $1$ y $1,73\ud{m}$.`],
['Fondo del valle',r`$x=\sqrt2=1,41\ud{m}$, donde $U=4-8=-4\ud{J}$.`],
['Rapidez máxima',r`$E_c=-3-(-4)=1\ud{J}$. $v=\sqrt{\frac{2\cdot1}{1}}=1,41\ud{m/s}$.`],
['Oscilaciones pequeñas',r`$U''=12\cdot2-8=16\ud{N/m}$. $\omega=\sqrt{\frac{16}{1}}=4\ud{rad/s}$ y $T=\frac{2\pi}{4}=1,57\ud{s}$.`]]}],
fin:[r`Los puntos de retorno no son simétricos respecto al fondo: $0,41\ud{m}$ a un lado y $0,32$ al otro. El valle no es una parábola perfecta, y con esta amplitud el periodo real es algo mayor. Puedes medirlo en el laboratorio de abajo.`],
comprueba:[['sqrt(3)',1.732,''],['1[N/m^3]*4[m^2]*1[m^2]-4[N/m]*2[m^2]',-4,'J'],['sqrt(2*1[J]/(1[kg]))',1.414,'m/s'],['2*pi/sqrt(16[N/m]/(1[kg]))',1.571,'s']]},
ejercicios:[
{nivel:'base',p:'Un cuerpo de 3 kg tiene una energía total de 10 J. ¿Qué rapidez lleva en un punto donde su energía potencial es de 4 J?',calc:'sqrt(2*(10[J]-4[J])/(3[kg]))',r:2,u:'m/s',pista:'La diferencia es la energía cinética.',sol:r`$E_c=6\ud{J}$. $v=\sqrt{\frac{12}{3}}=2\ud{m/s}$.`},
{nivel:'base',p:'Una bola tiene una energía total de 9 J y está en un valle rodeado de colinas de 15 J. ¿Cuánta energía hay que darle, como mínimo, para que salga?',calc:'15[J]-9[J]',r:6,u:'J',pista:'Tiene que llegar justo a la cima.',sol:r`$15-9=6\ud{J}$.`},
{nivel:'intermedio',p:r`Con $U=2x^2-8x$, en julios y metros, ¿dónde está el equilibrio?`,calc:'8[N]/(4[N/m])',r:2,u:'m',pista:'Deriva e iguala a cero.',sol:r`$4x-8=0$, luego $x=2\ud{m}$. $U''=4>0$: es estable.`},
{nivel:'intermedio',p:r`Un cuerpo de 2 kg se mueve con $U=x^4-4x^2$ y energía total cero. ¿Qué rapidez tiene en el fondo del valle?`,calc:'sqrt(2*4[J]/(2[kg]))',r:2,u:'m/s',pista:r`Allí $U=-4\ud{J}$.`,sol:r`$E_c=0-(-4)=4\ud{J}$. $v=\sqrt{\frac{8}{2}}=2\ud{m/s}$.`},
{nivel:'carrera',p:r`¿Con qué pulsación oscila un cuerpo de 4 kg cerca de $x=\sqrt2$ en $U=x^4-4x^2$?`,calc:'sqrt(16[N/m]/(4[kg]))',r:2,u:'rad/s',pista:r`$U''=12x^2-8$.`,sol:r`$U''(\sqrt2)=16$. $\omega=\sqrt{\frac{16}{4}}=2\ud{rad/s}$.`},
{nivel:'carrera',p:r`Para el argón, en el potencial de Lennard-Jones $\sigma=0,34\ud{nm}$. ¿A qué distancia está el mínimo, en nanómetros?`,calc:'0.34[nm]*exp(ln(2)/6)',r:0.382,u:'nm',pista:r`$2^{1/6}\sigma$.`,sol:r`$1,122\cdot0,34=0,382\ud{nm}$.`}],
errores:[
['Leer la gráfica como un camino en el espacio',r`El eje horizontal es la posición y el vertical, energía. La bola se mueve de lado, no sube por el papel.`],
['Creer que en un punto de retorno hay equilibrio','Está parada un instante, pero la fuerza no es cero y la devuelve.'],
[r`Decidir solo con $U''$ cuando sale cero`,r`Con $U=x^4$, $U''(0)=0$ y el equilibrio es estable. Hay que mirar la función.`]],
test:[
['base','¿Dónde va más deprisa el cuerpo?',['En los puntos de retorno','Donde la curva está más alta','Donde la curva está más baja'],2,'La energía cinética es la distancia hasta la recta de energía total.'],
['base','Una canica está en el fondo de un cuenco. ¿Qué equilibrio es?',['Estable','Inestable','Indiferente'],0,'Si se aparta, vuelve.'],
['base','¿Qué pasa donde la energía potencial supera a la total?',['El cuerpo va muy rápido','El cuerpo no puede llegar','El cuerpo se detiene y se queda'],1,'Es una zona prohibida.'],
['intermedio',r`En un punto, $U'=0$ y $U''<0$. ¿Qué es?`,['Un equilibrio estable','Un punto de retorno','Un equilibrio inestable'],2,'Es un máximo.'],
['intermedio','Dos valles tienen el mismo fondo, pero uno es más estrecho. ¿Dónde se oscila más deprisa?',['En el estrecho','En el ancho','Igual'],0,r`Tiene mayor $U''$.`],
['intermedio',r`¿Qué hace el papel de $k$ en las oscilaciones pequeñas?`,[r`$U(x_0)$`,r`$U''(x_0)$`,r`$U'(x_0)$`],1,'La curvatura del valle.'],
['carrera','La energía es justo la de la cima de una colina. ¿Cuánto tarda en llegar a ella?',['Medio periodo','Un tiempo infinito','Cero'],1,'Se mueve sobre la separatriz.'],
['carrera','¿Qué representa el mínimo del potencial efectivo en la gravedad?',['El choque con el astro','El punto de escape','La órbita circular'],2,r`Allí $r$ no cambia.`],
['carrera','¿Por qué se dilatan los sólidos al calentarse?',['El valle no es simétrico','Los átomos crecen','La energía baja'],0,'La posición media se desplaza hacia fuera.']],
resumen:[r`El movimiento solo es posible donde $U\le E$.`,'Los mínimos son equilibrios estables y los máximos, inestables.',r`Cerca de un mínimo todo oscila, con $\omega=\sqrt{U''/m}$.`,'El potencial efectivo convierte las órbitas en un problema de una dimensión.'],
fuentes:[['OpenStax · Física universitaria, 8.4 Diagramas de energía potencial y estabilidad',OS+'8-4-diagramas-de-energia-potencial-y-estabilidad'],['Wikipedia · Energía potencial',wiki('Energ%C3%ADa_potencial')]]
})

ampliar('F04.08',{
minutos:55,
pregunta:'Dos coches chocan y quedan parados. El momento lineal se ha conservado. ¿Y la energía?',
clave:r`También, pero no como movimiento: ha doblado la chapa y la ha calentado. En un choque, la parte de energía cinética que se puede perder es la del **movimiento relativo**. La del centro de masas no se puede tocar, porque el momento lineal se conserva.`,
objetivos:['Calcular la energía que se pierde en un choque.','Usar el coeficiente de restitución.','Hallar cuánta energía se transfiere en un choque elástico.','Aplicar la energía disponible a explosiones y a reacciones.'],
requiere:['F03.06','F04.02'],
abre:['F15.05'],
matematicas:[
{t:'Dos ecuaciones a la vez',p:[
r`En un choque hay dos incógnitas, las velocidades finales, y hacen falta dos ecuaciones. La primera es siempre la conservación del momento. La segunda depende del choque: quedan unidos, conserva la energía cinética o se conoce el coeficiente de restitución.`]},
{nivel:'intermedio',t:'La masa reducida',p:[
r`$\mu=\frac{m_1m_2}{m_1+m_2}$. Es siempre menor que la más pequeña de las dos. Con masas iguales vale $\frac m2$. Si una es enorme, $\mu$ es casi igual a la otra: es lo que ocurre al chocar con una pared.`]}],
niveles:{
base:[
{t:'Qué se conserva y qué no',p:[
r`Un carrito de $2\ud{kg}$ a $3\ud{m/s}$ choca con otro igual, parado, y se quedan enganchados. El momento se conserva y salen los dos a $1,5\ud{m/s}$. Antes había $9\ud{J}$ de energía cinética. Después, $4,5\ud{J}$. Se ha perdido la mitad.`,
'No depende de lo blandos que sean ni de cómo se enganchen. Si quedan unidos y pesan lo mismo, siempre se pierde la mitad. El momento lineal obliga a que el conjunto siga moviéndose, y para eso necesita algo de energía.',
'La energía que falta se convierte en deformación, calor y sonido. En un coche, las zonas de la carrocería que se arrugan existen para eso. Absorben energía y alargan el choque.']},
{t:'Rebotar bien o mal',p:[
r`Una pelota que cae desde $1\ud{m}$ y sube a $64\ud{cm}$ ha conservado el $64\ud{\%}$ de su energía. Su velocidad al salir es el $80\ud{\%}$ de la que traía. Ese $0,8$ es el **coeficiente de restitución**:`,
{f:r`e=\frac{\text{rapidez con la que se separan}}{\text{rapidez con la que se acercaban}}`},
{tabla:{cab:['Pelota sobre suelo duro',r`$e$, aproximado`],filas:[['Superbola de goma','0,9'],['Baloncesto','0,8'],['Tenis','0,7'],['Plastilina','0']]}}]}],
intermedio:[
{t:'Cuánta energía se pierde',p:[
r`La energía cinética de dos cuerpos se separa en la del centro de masas y la del movimiento relativo. El choque solo afecta a la segunda, que queda multiplicada por $e^2$:`,
{f:r`Q=\tfrac12\,\mu\,v_{\text{rel}}^2\,(1-e^2)`},
r`Si quedan unidos, $e=0$ y se pierde toda la relativa. Es lo máximo que se puede perder. Dos coches iguales que chocan de frente a $50\ud{km/h}$ pierden lo mismo que si cada uno chocara contra un muro rígido a $50$, y no a $100$.`]},
{t:'Pasar energía de uno a otro',p:[
r`En un choque elástico y de frente contra un cuerpo parado, la fracción de energía que pasa es`,
{f:r`f=\frac{4m_1m_2}{(m_1+m_2)^2}`},
{figura:grafica({x:[0,10],y:[0,1],ejeX:'m₂/m₁',ejeY:'fracción transferida',titulo:'Fracción de energía que pasa en un choque elástico de frente según la relación de masas',series:[{f:q=>4*q/(1+q)**2,nombre:'fracción de energía'}],marcas:[{x:1,y:1}]}),pie:'Con masas iguales pasa toda. Con masas muy distintas, casi nada.'},
r`En los reactores nucleares hay que frenar neutrones. Contra un núcleo de plomo rebotan sin perder casi nada. Contra los hidrógenos del agua, que tienen su misma masa, pueden perderla toda en un solo choque.`]}],
carrera:[
{t:'Explosiones y desintegraciones',p:[
r`Una explosión es un choque al revés: la energía interna se convierte en cinética. Si un cuerpo en reposo se parte en dos, los momentos son opuestos, y como $E=\frac{p^2}{2m}$, el reparto es inverso a las masas:`,
{f:r`E_1=\frac{m_2}{m_1+m_2}\,Q\qquad\qquad E_2=\frac{m_1}{m_1+m_2}\,Q`},
r`El ligero se lleva casi todo. En la desintegración alfa del radio, la partícula alfa se queda con el $98\ud{\%}$. Con dos fragmentos, las energías están fijadas. Con tres, no. En la desintegración beta los electrones salían con energías de todos los valores, y Pauli propuso en 1930 que había una tercera partícula sin detectar, el neutrino.`]},
{t:'La energía umbral',p:[
r`Para romper o transformar algo hace falta una energía $Q$. Si un proyectil de masa $m$ choca con un blanco de masa $M$ en reposo, solo está disponible la energía relativa, $\frac{M}{m+M}E$. La mínima que debe llevar es`,
{f:r`E_{\text{umbral}}=Q\left(1+\frac mM\right)`},
r`Si el blanco es mucho más pesado, casi toda sirve. Si es más ligero, casi toda se desperdicia. Con dos haces iguales de frente el centro de masas está parado y se aprovecha el total. A energías relativistas la diferencia es aún mayor, y por eso los colisionadores han sustituido a los blancos fijos en la frontera de la física de partículas.`]},
{t:'Choques en el plano',p:[
r`En un choque elástico de una masa $m_1$ contra $m_2$ en reposo, la dirección final depende de cómo se toquen. Desde el centro de masas, la velocidad solo gira un ángulo $\chi$, y la fracción de energía transferida es`,
{f:r`\frac{\Delta E}{E}=\frac{4m_1m_2}{(m_1+m_2)^2}\,\sen^2\frac\chi2`},
r`El máximo, con $\chi=180^\circ$, es el choque de frente. Si $m_1>m_2$, el proyectil no puede desviarse más de un ángulo dado por $\sen\theta_{\max}=\frac{m_2}{m_1}$. Fue la clave del experimento de Rutherford: que las partículas alfa rebotaran hacia atrás en el oro solo era posible si chocaban con algo más pesado que ellas, y no con electrones ([[F15.01]]).`]}]},
formulas:[
{n:'Coeficiente de restitución',f:r`e=\frac{v_2'-v_1'}{v_1-v_2}`,d:r`$e=1$ en un choque elástico y $e=0$ si quedan unidos. En un bote, $e=\sqrt{h'/h}$.`},
{n:'Energía perdida en un choque',f:r`Q=\tfrac12\mu v_{\text{rel}}^2(1-e^2)`,d:r`$\mu=\frac{m_1m_2}{m_1+m_2}$. Choque en una dimensión.`},
{n:'Transferencia elástica de frente',f:r`f=\frac{4m_1m_2}{(m_1+m_2)^2}`,d:'Fracción de energía que recibe el cuerpo que estaba parado.'},
{n:'Energía umbral',f:r`E_{\text{umbral}}=Q\left(1+\frac mM\right)`,d:r`Blanco $M$ en reposo y velocidades no relativistas.`}],
ejemplo:{t:'Un alcance en un semáforo',p:[
r`Un coche de $1200\ud{kg}$ a $20\ud{m/s}$ choca por detrás con otro de $1800\ud{kg}$ parado. Quedan enganchados. ¿Cuánta energía se va en deformar los coches?`,
{pasos:[
['Velocidad final',r`$1200\cdot20=3000\,v$, luego $v=8\ud{m/s}$.`],
['Energía antes',r`$\tfrac12\cdot1200\cdot20^2=240\,000\ud{J}$.`],
['Energía después',r`$\tfrac12\cdot3000\cdot8^2=96\,000\ud{J}$.`],
['Pérdida',r`$144\,000\ud{J}$, el $60\ud{\%}$.`],
['Con la masa reducida',r`$\mu=\frac{1200\cdot1800}{3000}=720\ud{kg}$. $\tfrac12\cdot720\cdot20^2=144\,000\ud{J}$. Coincide.`]]}],
fin:[r`Los $96\ud{kJ}$ restantes no estaban disponibles en el choque. Los disipan después los neumáticos, cuando el conjunto derrapa hasta pararse. Los peritos recorren el camino inverso: miden las marcas, sacan los $8\ud{m/s}$ y de ahí los $20$.`],
comprueba:[['1200[kg]*20[m/s]/(3000[kg])',8,'m/s'],['0.5*1200[kg]*(20[m/s])^2-0.5*3000[kg]*(8[m/s])^2',144,'kJ'],['0.5*720[kg]*(20[m/s])^2',144,'kJ'],['144/240',60,'%']]},
ejercicios:[
{nivel:'base',p:'Un carrito de 2 kg a 3 m/s choca con otro igual, parado, y quedan unidos. ¿Cuánta energía cinética se pierde?',calc:'0.5*2[kg]*(3[m/s])^2-0.5*4[kg]*(1.5[m/s])^2',r:4.5,u:'J',pista:'Halla primero la velocidad final.',sol:r`$v=1,5\ud{m/s}$. $9-4,5=4,5\ud{J}$.`},
{nivel:'base',p:'Una pelota cae desde 1 m y sube a 64 cm. ¿Cuál es su coeficiente de restitución?',calc:'sqrt(0.64)',r:0.8,u:'',pista:'La velocidad va con la raíz de la altura.',sol:r`$e=\sqrt{\frac{0,64}{1}}=0,8$.`},
{nivel:'intermedio',p:'Dos cuerpos de 2 y 3 kg se acercan con una velocidad relativa de 5 m/s y chocan con e = 0,5. ¿Cuánta energía se pierde?',calc:'0.5*(2*3/5)*1[kg]*(5[m/s])^2*(1-0.5^2)',r:11.25,u:'J',pista:r`$\tfrac12\mu v_{\text{rel}}^2(1-e^2)$.`,sol:r`$\mu=1,2\ud{kg}$. $\tfrac12\cdot1,2\cdot25\cdot0,75=11,25\ud{J}$.`},
{nivel:'intermedio',p:'Un neutrón choca de frente y de forma elástica con un núcleo de carbono en reposo, 12 veces más pesado. ¿Qué porcentaje de su energía le pasa?',calc:'4*12/13^2',r:28.4,u:'%',pista:r`$\frac{4m_1m_2}{(m_1+m_2)^2}$.`,sol:r`$\frac{48}{169}=0,284$, el $28,4\ud{\%}$.`},
{nivel:'carrera',p:'Un cuerpo de 5 kg en reposo estalla en dos trozos de 2 y 3 kg, y se liberan 300 J de energía cinética. ¿Qué rapidez tiene el de 2 kg?',calc:'sqrt(2*300[J]*3/5/(2[kg]))',r:13.4,u:'m/s',pista:'El reparto de energía es inverso a las masas.',sol:r`Se lleva $\frac35\cdot300=180\ud{J}$. $v=\sqrt{\frac{360}{2}}=13,4\ud{m/s}$. El otro va a $8,94\ud{m/s}$ y los momentos se compensan.`},
{nivel:'carrera',p:'Para romper un objeto de 6 kg en reposo hacen falta 30 J. ¿Qué energía cinética mínima debe llevar un proyectil de 2 kg que quede clavado en él?',calc:'30[J]*(1+2/6)',r:40,u:'J',pista:'No toda la energía está disponible.',sol:r`$30\left(1+\frac26\right)=40\ud{J}$. Los otros $10$ siguen como movimiento del conjunto.`}],
errores:[
['Decir que en un choque inelástico no se conserva el momento','Se conserva en todos. Lo que baja es la energía cinética.'],
['Creer que toda la energía cinética se puede convertir en calor','Solo la del movimiento relativo. La del centro de masas permanece.'],
['Suponer que e es una propiedad de un solo objeto','Depende de los dos materiales y también de la velocidad.']],
test:[
['base','Dos cuerpos chocan y quedan pegados. ¿Qué se conserva?',['La energía cinética','El momento lineal','Las dos cosas'],1,'La energía cinética disminuye.'],
['base','¿Para qué se arruga la parte delantera de un coche en un choque?',['Para absorber energía','Para no perder momento','Para ir más ligero'],0,'También alarga la frenada y reduce la fuerza.'],
['base',r`Una pelota con $e=1$ bota en el suelo. ¿Hasta dónde sube?`,['No sube','Hasta la mitad','Hasta donde se soltó'],2,'No pierde energía.'],
['intermedio','¿Qué cuerpo frena mejor a un neutrón?',['Un protón','Un núcleo de plomo','Un núcleo de carbono'],0,'Tiene casi su misma masa.'],
['intermedio',r`¿Qué parte de la energía relativa queda tras un choque con $e=0,5$?`,['La mitad','El 75 %','La cuarta parte'],2,r`Queda $e^2$.`],
['intermedio','Dos coches iguales chocan de frente, cada uno a 50 km/h. ¿A qué equivale para cada uno?',['A chocar con un muro a 100','A chocar con un muro a 50','A chocar con un muro a 25'],1,'Cada uno pasa de 50 a 0.'],
['carrera','Un núcleo en reposo emite una partícula alfa. ¿Quién se lleva más energía cinética?',['El núcleo','La partícula alfa','La mitad cada uno'],1,'Con el mismo momento, el más ligero.'],
['carrera','¿Qué indicó a Pauli que faltaba una partícula en la desintegración beta?',['La carga no cuadraba','La masa del electrón variaba','La energía del electrón no era fija'],2,'Con solo dos fragmentos, estaría determinada.'],
['carrera','Un proyectil pesado choca con un blanco muy ligero en reposo. ¿Cuánta de su energía está disponible para romperlo?',['Muy poca','Casi toda','La mitad'],0,r`La fracción es $\frac{M}{m+M}$.`]],
resumen:['El momento se conserva siempre. La energía cinética, solo en los choques elásticos.',r`La pérdida es $\tfrac12\mu v_{\text{rel}}^2(1-e^2)$.`,'La transferencia es máxima entre masas iguales.','La energía del centro de masas no está disponible para romper ni para crear nada.'],
fuentes:[['OpenStax · Física universitaria, 9.4 Tipos de colisiones',OS+'9-4-tipos-de-colisiones'],['Wikipedia · Coeficiente de restitución',wiki('Coeficiente_de_restituci%C3%B3n')],['Wikipedia · Choque inelástico',wiki('Choque_inel%C3%A1stico')]]
})

ampliar('F04.09',{
minutos:50,
pregunta:'Un cilindro rueda por una cuesta y un bloque resbala sin rozamiento por otra igual. ¿Por qué llega antes el bloque?',
clave:r`Porque el cilindro tiene que repartir su energía entre avanzar y **girar**. Un cuerpo que gira tiene energía cinética aunque no vaya a ninguna parte, $\tfrac12I\omega^2$. Lo que se gasta en girar no se usa para correr.`,
objetivos:['Calcular la energía de un cuerpo que gira.','Resolver la rodadura con la conservación de la energía.','Calcular el trabajo y la potencia de un momento.','Combinar energía y rotación en varillas, péndulos y volantes.'],
requiere:['F03.08','F04.04'],
abre:['F05.03'],
matematicas:[
{t:'De v a ω',p:[
r`Si algo rueda sin deslizar, $v=\omega R$. Con eso, la energía de giro se escribe con $v$ y el radio desaparece: $\tfrac12I\omega^2=\tfrac12\frac{I}{R^2}v^2$. Para un cilindro, $\frac{I}{R^2}=\frac m2$.`]},
{nivel:'carrera',t:'El centro de masas basta para el peso',p:[
r`La energía potencial de un cuerpo grande es la suma de la de todos sus trozos: $\sum m_igh_i=Mg\,h_{CM}$. Se puede tratar como si toda la masa estuviera en el centro de masas. Para la energía cinética de giro no vale ese atajo, hay que usar $I$.`]}],
niveles:{
base:[
{t:'Energía de girar',p:[
{f:r`E_{\text{giro}}=\tfrac12\,I\,\omega^2`},
r`Es la misma idea que $\tfrac12mv^2$, con el momento de inercia en lugar de la masa y la velocidad angular en lugar de la velocidad. Una rueda con $I=0,5\ud{kg\,m^2}$ que gira a $20\ud{rad/s}$ guarda $100\ud{J}$.`,
r`Al duplicar la velocidad de giro, la energía se multiplica por cuatro. Y con la misma masa, guarda más quien la tiene lejos del eje.`]},
{t:'Volantes',p:[
'Un **volante de inercia** es una rueda pesada que guarda energía al girar. En los motores de los coches suaviza los tirones de cada cilindro. En algunas ciudades, los trenes aprovechan volantes en las estaciones: guardan la energía de la frenada de uno y se la dan al siguiente para que arranque.',
'También es la razón de que un yoyó baje despacio. Casi toda su energía potencial se convierte en giro y muy poca en bajar.']}],
intermedio:[
{t:'Rodar con energía',p:[
r`Un cuerpo que rueda tiene las dos energías a la vez:`,
{f:r`E_c=\tfrac12mv^2+\tfrac12I\omega^2=\tfrac12mv^2\left(1+\frac{I}{mR^2}\right)`},
r`En la rodadura sin deslizar el rozamiento es estático y no disipa. Se conserva la energía mecánica, y tras bajar una altura $h$:`,
{f:r`v=\sqrt{\frac{2gh}{1+\dfrac{I}{mR^2}}}`},
{tabla:{cab:['Cuerpo',r`$I/(mR^2)$`,'Parte de la energía en girar'],filas:[['Bloque que resbala','0','0'],['Esfera maciza','2/5','29 %'],['Cilindro macizo','1/2','33 %'],['Aro','1','50 %']]}}]},
{t:'Trabajo y potencia al girar',p:[
r`El trabajo de un momento constante es $W=\tau\,\theta$, y cambia la energía de giro: $\tau\theta=\Delta\left(\tfrac12I\omega^2\right)$. La potencia es $P=\tau\omega$.`,
r`De ahí la razón de ser de una caja de cambios. A igual potencia, girar más despacio da más momento. Una batidora y un torno pueden tener motores parecidos y hacer cosas muy distintas.`,
r`También permite medir un momento de inercia sin conocer la forma del cuerpo. Se enrolla un hilo en su eje, se cuelga una pesa y se la deja bajar una altura $h$. La energía que pierde la pesa se reparte entre su propio movimiento y el giro: $mgh=\tfrac12mv^2+\tfrac12I\frac{v^2}{r^2}$, con $r$ el radio del eje. Basta cronometrar la caída, porque $v=\frac{2h}{t}$ si parte del reposo, y despejar $I$. Si el rozamiento del eje no es despreciable, se repite con pesas distintas y se ajusta una recta, como en [[F01.07]].`]}],
carrera:[
{t:'Dos maneras de contar la energía de rodar',p:[
r`La rueda se puede ver como avance más giro alrededor del centro, o como puro giro alrededor del punto de contacto, que está quieto en ese instante. Con el teorema de Steiner,`,
{f:r`\tfrac12(I+mR^2)\,\omega^2=\tfrac12I\omega^2+\tfrac12mv^2`},
r`Dan lo mismo. En general, para un sólido que se mueve en el espacio, $E_c=\tfrac12Mv_{CM}^2+\tfrac12\vec\omega\cdot\mathbf I_{CM}\vec\omega$. Es el teorema de König de [[F04.02]].`]},
{t:'Una varilla que cae',p:[
r`Una varilla de longitud $L$ se sostiene de pie con el extremo inferior articulado y se deja caer. Al llegar abajo, el centro de masas ha bajado $\frac L2$:`,
{f:r`Mg\frac L2=\tfrac12\cdot\tfrac13ML^2\,\omega^2\qquad\Rightarrow\qquad\omega=\sqrt{\frac{3g}{L}}`},
r`La punta llega a $\sqrt{3gL}$, más deprisa que los $\sqrt{2gL}$ de un objeto en caída libre desde la misma altura. No hay contradicción: otras partes de la varilla van más despacio y le ceden energía. Las chimeneas altas que se derriban suelen partirse por el camino, porque la parte de arriba tendría que caer con una aceleración mayor que $g$ y el propio material tiene que tirar de ella.`]},
{t:'Cambiar I sin momento externo',p:[
r`Una patinadora encoge los brazos. $L=I\omega$ se conserva, pero su energía, $E=\frac{L^2}{2I}$, aumenta al bajar $I$. La pone ella, al tirar de sus brazos hacia dentro contra la tendencia a separarse. El trabajo es $\frac{L^2}{2}\left(\frac1{I_2}-\frac1{I_1}\right)$.`,
r`Al revés, si dos discos que giran se acoplan por rozamiento hasta ir juntos, $L$ se conserva y la energía baja. Es el equivalente de un choque inelástico, con momentos de inercia en vez de masas: $Q=\tfrac12\frac{I_1I_2}{I_1+I_2}(\omega_1-\omega_2)^2$.`]},
{t:'Cuánta energía cabe en un volante',p:[
r`El límite lo pone el material, que se rompe si gira demasiado. En un aro fino la tensión es $\sigma=\varrho v^2$ y la energía por kilogramo, $\tfrac12v^2=\frac{\sigma}{2\varrho}$. No cuenta lo pesado que sea, sino lo resistente y ligero. Por eso los volantes modernos son de fibra de carbono y no de acero, giran en el vacío y flotan sobre imanes.`]}]},
formulas:[
{n:'Energía cinética de rotación',f:r`E=\tfrac12I\omega^2=\frac{L^2}{2I}`,d:r`$\omega$ en radianes por segundo.`},
{n:'Energía de un cuerpo que rueda',f:r`E_c=\tfrac12mv^2\left(1+\frac{I}{mR^2}\right)`,d:'Sin deslizar.'},
{n:'Trabajo de un momento',f:r`W=\int\tau\,\dd\theta=\Delta\left(\tfrac12I\omega^2\right)`,d:'Eje fijo.'},
{n:'Punta de una varilla que cae',f:r`v=\sqrt{3gL}`,d:'Articulada abajo, soltada en vertical desde el reposo.'}],
ejemplo:{t:'Tres maneras de bajar dos metros',p:[
r`Un bloque resbala sin rozamiento, una esfera maciza rueda y un aro rueda. Los tres bajan $2,0\ud{m}$ de altura. ¿Con qué velocidad llega cada uno?`,
{pasos:[
['Bloque',r`$v=\sqrt{2gh}=\sqrt{39,2}=6,26\ud{m/s}$.`],
['Esfera',r`$1+\frac25=1,4$. $v=\sqrt{\frac{39,2}{1,4}}=5,29\ud{m/s}$.`],
['Aro',r`$1+1=2$. $v=\sqrt{\frac{39,2}{2}}=4,43\ud{m/s}$.`],
['Reparto en la esfera',r`$\frac{0,4}{1,4}=28,6\ud{\%}$ en girar y el resto en avanzar.`]]}],
fin:['Los tres tienen la misma energía por kilogramo al llegar abajo. Solo cambia el reparto. Ni la masa ni el radio influyen.'],
comprueba:[['sqrt(2*g*2[m])',6.26,'m/s'],['sqrt(2*g*2[m]/1.4)',5.29,'m/s'],['sqrt(g*2[m])',4.43,'m/s'],['0.4/1.4',28.6,'%']]},
ejercicios:[
{nivel:'base',p:r`¿Qué energía guarda una rueda con $I=0,5\ud{kg\,m^2}$ que gira a 20 rad/s?`,calc:'0.5*0.5[kg*m^2]*(20[rad/s])^2',r:100,u:'J',pista:r`$\tfrac12I\omega^2$.`,sol:r`$\tfrac12\cdot0,5\cdot400=100\ud{J}$.`},
{nivel:'base',p:'Un motor hace un momento de 30 N·m durante 5 vueltas. ¿Qué trabajo realiza?',calc:'30[N*m]*5*2*pi',r:942,u:'J',pista:r`Cada vuelta son $2\pi$ radianes.`,sol:r`$30\cdot10\pi=942\ud{J}$.`},
{nivel:'intermedio',p:'Un cilindro macizo rueda sin deslizar y baja 3 m de altura desde el reposo. ¿Con qué velocidad llega?',calc:'sqrt(4/3*g*3[m])',r:6.26,u:'m/s',pista:r`$1+\frac12=\frac32$.`,sol:r`$v=\sqrt{\frac{2\cdot9,81\cdot3}{1,5}}=6,26\ud{m/s}$.`},
{nivel:'intermedio',p:'¿Qué potencia da un motor que gira a 3000 rpm con un momento de 200 N·m? En kilovatios.',calc:'200[N*m]*3000[rpm]',r:62.8,u:'kW',pista:r`$P=\tau\omega$, en rad/s.`,sol:r`$200\cdot314,2=62\,800\ud{W}=62,8\ud{kW}$.`},
{nivel:'carrera',p:'Una varilla de 1,2 m, articulada en el suelo, cae desde la vertical. ¿Con qué rapidez llega su punta?',calc:'sqrt(3*g*1.2[m])',r:5.94,u:'m/s',pista:r`El centro de masas baja $L/2$ e $I=\tfrac13ML^2$.`,sol:r`$\sqrt{3\cdot9,81\cdot1,2}=5,94\ud{m/s}$. En caída libre desde $1,2\ud{m}$ serían $4,85$.`},
{nivel:'carrera',p:'Un volante es un disco macizo de 100 kg y 40 cm de radio que gira a 6000 rpm. ¿Cuántos megajulios guarda?',calc:'0.5*0.5*100[kg]*(40[cm])^2*(6000[rpm])^2',r:1.58,u:'MJ',pista:r`$I=\tfrac12MR^2$.`,sol:r`$I=8\ud{kg\,m^2}$ y $\omega=628\ud{rad/s}$. $\tfrac12\cdot8\cdot628^2=1,58\ud{MJ}$, unos $0,44\ud{kW\,h}$.`}],
errores:[
['Olvidar la energía de giro al rodar',r`Con $v=\sqrt{2gh}$ se sobrestima la velocidad. Un aro llega a un $71\ud{\%}$ de ella.`],
['Restar una pérdida por rozamiento en la rodadura ideal','El punto de contacto no desliza. El rozamiento estático no disipa.'],
['Poner las rpm en la fórmula','Hay que pasar a radianes por segundo.']],
test:[
['base','Una peonza gira sin moverse del sitio. ¿Tiene energía cinética?',['No, porque no avanza','Solo si se cae','Sí, la de giro'],2,'Todas sus partes se mueven.'],
['base','La velocidad de giro se duplica. ¿Qué le pasa a la energía?',['Se cuadruplica','Se duplica','No cambia'],0,r`$\tfrac12I\omega^2$.`],
['base','¿Para qué sirve un volante de inercia?',['Para dirigir el coche','Para guardar energía','Para enfriar el motor'],1,'La guarda en su giro.'],
['intermedio','¿Qué cuerpo dedica más parte de su energía a girar cuando rueda?',['Una esfera maciza','Un cilindro macizo','Un aro'],2,'La mitad exacta.'],
['intermedio','Una esfera rueda sin deslizar cuesta abajo. ¿Cuánta energía disipa el rozamiento estático?',['Ninguna','La de giro','La mitad'],0,'El punto de contacto está quieto.'],
['intermedio','Una esfera rueda hasta una segunda cuesta, sin rozamiento, y sube sin dejar de girar. ¿Hasta dónde llega?',['A la misma altura que salió','Menos que la altura de salida','Más que la altura de salida'],1,'Arriba sigue girando y esa energía no se ha convertido en altura.'],
['carrera','Una patinadora encoge los brazos. ¿Qué le ocurre a su energía cinética?',['Se conserva','Aumenta','Disminuye'],1,r`$\frac{L^2}{2I}$ con $I$ menor.`],
['carrera','¿Por qué la punta de una varilla articulada llega más deprisa que en caída libre?',['Porque pesa más','Porque el eje la empuja hacia abajo','Porque el resto de la varilla le cede energía'],2,'Las partes cercanas al eje van más despacio.'],
['carrera','¿Qué material guarda más energía por kilogramo en un volante?',['Uno resistente y ligero','Uno muy denso','Uno muy blando'],0,r`El límite es $\frac{\sigma}{2\varrho}$.`]],
resumen:[r`Girar cuesta una energía $\tfrac12I\omega^2$.`,r`Al rodar, la energía se reparte según $\frac{I}{mR^2}$.`,r`El trabajo de un momento es $\int\tau\,\dd\theta$ y la potencia, $\tau\omega$.`,r`Si $L$ se conserva y baja $I$, la energía aumenta.`],
fuentes:[['OpenStax · Física universitaria, 10.4 Momento de inercia y energía cinética rotacional',OS+'10-4-momento-de-inercia-y-energia-cinetica-rotacional'],['OpenStax · Física universitaria, 11.1 Movimiento rodadura',OS+'11-1-movimiento-rodadura'],['Wikipedia · Energía rotacional',wiki('Energ%C3%ADa_rotacional')]]
})

ampliar('F04.10',{
minutos:60,
pregunta:'¿Con qué velocidad hay que lanzar algo para que no vuelva nunca?',
clave:r`Desde la Tierra, a $11,2\ud{km/s}$, sin contar el aire. La gravedad se debilita con la distancia, y sacar un cuerpo del todo cuesta una energía **finita**, $\frac{GMm}{R}$. Si su energía cinética llega a ese valor, se escapa.`,
objetivos:['Explicar por qué mgh deja de valer a gran altura.','Calcular velocidades de escape.','Hallar la energía de una órbita y el coste de cambiar de ella.','Calcular la energía de enlace de un astro y el radio de Schwarzschild.'],
requiere:['F03.10','F03.11','F04.04'],
abre:['F16.05','F12.10'],
matematicas:[
{t:'Energías negativas',p:[
r`El cero se pone muy lejos, donde los dos cuerpos ya no se notan. Al acercarse, la energía potencial baja, así que es **negativa**. Es como una deuda: cuanto más cerca del astro, más energía hay que devolver para quedar en cero.`]},
{nivel:'intermedio',t:'Integrar una fuerza en 1/r²',p:[
r`$\int\frac{\dd r}{r^2}=-\frac1r$. El trabajo para ir de $R$ a $r$ es $GMm\left(\frac1R-\frac1r\right)$. Cuando $r$ crece sin límite, $\frac1r$ se hace cero y queda $\frac{GMm}{R}$, un número finito.`]}],
niveles:{
base:[
{t:'Escapar',p:[
'Lanza una piedra hacia arriba. Vuelve. Lánzala más deprisa y sube más, pero también vuelve. ¿Será así siempre? No, porque al alejarse la gravedad es cada vez más débil. A partir de cierta velocidad, la frena cada vez menos y ya no llega a pararla.',
r`Es la **velocidad de escape**:`,
{f:r`v_e=\sqrt{\frac{2GM}{R}}`},
{tabla:{cab:['Desde','Velocidad de escape'],filas:[['Luna','2,4 km/s'],['Marte','5,0 km/s'],['Tierra','11,2 km/s'],['Júpiter','59,5 km/s'],['Sol','618 km/s']]}},
'No depende de la masa del cuerpo ni de la dirección en que se lance, mientras no choque con el suelo.']},
{t:'Por qué unos astros tienen aire',p:[
'Las moléculas de un gas se mueven a cientos de metros por segundo, y algunas mucho más rápido. En la Luna, con una velocidad de escape pequeña, se han ido escapando y no queda atmósfera. La Tierra retiene el nitrógeno y el oxígeno, pero pierde poco a poco el hidrógeno y el helio, que son más ligeros y se mueven más deprisa.',
r`Un cohete no necesita ir a $11,2\ud{km/s}$ si mantiene el motor encendido. Podría salir despacio, si tuviera combustible para eso. La velocidad de escape es para lo que se lanza y ya no recibe más empuje.`]}],
intermedio:[
{t:'La energía potencial a cualquier distancia',p:[
{f:r`U(r)=-\frac{GMm}{r}`},
{figura:grafica({x:[0,6],y:[-70,10],ejeX:'r/R',ejeY:'energía por kilo (MJ/kg)',titulo:'Energía potencial por kilogramo alrededor de la Tierra y energía de una órbita circular',series:[{f:x=>x>=1?-62.56/x:NaN,nombre:'potencial'},{f:x=>x>=1?-31.28/x:NaN,nombre:'total en órbita circular'},{f:()=>0,nombre:'escape',color:'var(--gris)',raya:true}],marcas:[{x:1,y:-62.56,texto:'superficie'}]}),pie:'Salir de la superficie de la Tierra cuesta 62,6 millones de julios por kilo.'},
r`Cerca del suelo se recupera la fórmula de siempre. Con $h\ll R$, $GMm\left(\frac1R-\frac{1}{R+h}\right)\approx\frac{GMm}{R^2}h=mgh$. A $100\ud{km}$ el error de $mgh$ es de un $1,6\ud{\%}$, y a $400\ud{km}$, de un $6\ud{\%}$.`]},
{t:'La energía de una órbita',p:[
r`En una órbita circular $\tfrac12mv^2=\frac{GMm}{2r}$: la energía cinética es la mitad de la potencial, cambiada de signo. La total es`,
{f:r`E=-\frac{GMm}{2r}`},
r`En una elipse vale lo mismo con el semieje mayor $a$ en lugar de $r$. Negativa significa ligada. Con cero o más, se escapa.`,
r`Aquí aparece una paradoja. El aire frena un satélite bajo, y el satélite **acelera**. Al perder energía cae a una órbita más baja, y en ella la velocidad es mayor. La energía potencial baja el doble de lo que sube la cinética.`]}],
carrera:[
{t:'El teorema del virial',p:[
r`Que $\langle E_c\rangle=-\tfrac12\langle U\rangle$ no es una casualidad del círculo. Vale en promedio para cualquier sistema ligado y estable con fuerzas en $\frac{1}{r^2}$. Es el **teorema del virial**, y sirve para pesar cosas que no se dejan pesar: de la dispersión de velocidades de las galaxias de un cúmulo sale su masa. En 1933, Fritz Zwicky lo aplicó al cúmulo de Coma y encontró que faltaba muchísima masa visible. Fue uno de los primeros indicios de la materia oscura ([[F16.10]]).`,
r`Una estrella que se contrae cumple lo mismo. Al perder energía por radiación se encoge, y la mitad de la energía gravitatoria liberada la calienta. Tiene, en cierto modo, una capacidad calorífica negativa.`]},
{t:'La energía de enlace de un astro',p:[
r`Se construye una esfera homogénea por capas, trayendo cada una desde muy lejos. Con $m(r)=M\frac{r^3}{R^3}$ y $\dd m=\frac{3Mr^2}{R^3}\dd r$,`,
{f:r`U=-\int_0^R\frac{G\,m(r)}{r}\,\dd m=-\frac35\,\frac{GM^2}{R}`},
r`Para la Tierra son unos $2,2\cdot10^{32}\ud{J}$, lo que el Sol emite en una semana. En el siglo XIX, Kelvin y Helmholtz pensaron que el Sol brillaba porque se encogía. Pero la energía gravitatoria disponible solo da para unas decenas de millones de años, y las rocas de la Tierra son más viejas. Faltaba la fusión nuclear.`]},
{t:'Cuando la velocidad de escape es la de la luz',p:[
r`Al igualar $v_e=c$ se obtiene`,
{f:r`R_s=\frac{2GM}{c^2}`},
r`Es el **radio de Schwarzschild**. La deducción newtoniana no es legítima, porque a esas velocidades no vale, y sin embargo el resultado coincide con el de la relatividad general. Para el Sol son $3\ud{km}$ y para la Tierra, $9\ud{mm}$. Un cuerpo encogido por debajo de ese radio es un agujero negro ([[F16.05]]).`]},
{t:'Desde un planeta que gira y se mueve',p:[
r`Para salir del sistema solar desde la órbita de la Tierra hacen falta $42,1\ud{km/s}$ respecto al Sol, pero la Tierra ya se mueve a $29,8$. Si se lanza en su misma dirección, faltan $12,3$. Y hay que salir además de la gravedad terrestre. Las energías se suman, no las velocidades: $v=\sqrt{11,2^2+12,3^2}=16,6\ud{km/s}$. Es la tercera velocidad cósmica. Lanzar hacia el este cerca del ecuador ahorra otros $0,46\ud{km/s}$, y por eso muchos puertos espaciales están donde están.`]}]},
formulas:[
{n:'Energía potencial gravitatoria',f:r`U=-\frac{GMm}{r}`,d:'Con el cero en el infinito. Fuera de un astro esférico.'},
{n:'Velocidad de escape',f:r`v_e=\sqrt{\frac{2GM}{R}}`,d:r`Es $\sqrt2$ veces la de la órbita circular a esa distancia.`},
{n:'Energía de una órbita',f:r`E=-\frac{GMm}{2a}`,d:r`$a$ es el semieje mayor. En una órbita circular, el radio.`},
{n:'Radio de Schwarzschild',f:r`R_s=\frac{2GM}{c^2}`,d:'Tamaño por debajo del cual un cuerpo sin rotación es un agujero negro.'}],
ejemplo:{t:'Cuánto cuesta poner un satélite en órbita',p:[
r`Un satélite de $500\ud{kg}$ se lleva desde el suelo a una órbita circular a $400\ud{km}$ de altura. ¿Qué energía mínima hace falta? ¿Cuánta es por subir y cuánta por moverse? $GM=3,986\cdot10^{14}\ud{m^3/s^2}$ y $R=6371\ud{km}$. No se cuenta la rotación de la Tierra.`,
{pasos:[
['En el suelo',r`$U=-\frac{3,986\cdot10^{14}\cdot500}{6,371\cdot10^6}=-31,28\ud{GJ}$.`],
['Potencial en la órbita',r`Con $r=6771\ud{km}$, $U=-29,43\ud{GJ}$. Subir cuesta $1,85\ud{GJ}$.`],
['Total en la órbita',r`La mitad: $E=-14,72\ud{GJ}$.`],
['Energía necesaria',r`$-14,72-(-31,28)=16,6\ud{GJ}$.`],
['Cinética',r`$16,6-1,85=14,7\ud{GJ}$, el $89\ud{\%}$.`]]}],
fin:[r`Lo difícil de llegar a la órbita no es subir, es alcanzar $7,67\ud{km/s}$ de lado. En la práctica se gasta muchísimo más, porque hay que acelerar también el combustible y los depósitos.`],
comprueba:[['-3.986e14[m^3/s^2]*500[kg]/(6371[km])',-31.28,'GJ'],['-3.986e14[m^3/s^2]*500[kg]/(6771[km])',-29.43,'GJ'],['3.986e14[m^3/s^2]*500[kg]*(1/(6371[km])-1/(2*6771[km]))',16.57,'GJ'],['0.5*500[kg]*(7.673[km/s])^2',14.72,'GJ'],['14.72/16.57',88.8,'%'],['sqrt(11.2^2+12.3^2)',16.6,'']]},
ejercicios:[
{nivel:'base',p:r`Calcula en km/s la velocidad de escape de la Luna. $GM=4,90\cdot10^{12}\ud{m^3/s^2}$ y $R=1737\ud{km}$.`,calc:'sqrt(2*4.90e12[m^3/s^2]/(1737[km]))',r:2.38,u:'km/s',pista:'El radio, en metros.',sol:r`$\sqrt{\frac{9,80\cdot10^{12}}{1,737\cdot10^6}}=2375\ud{m/s}=2,38\ud{km/s}$.`},
{nivel:'base',p:'La velocidad de escape de la Tierra es de 11,2 km/s. ¿Cuál sería la de un planeta con el mismo radio y cuatro veces más masa?',calc:'11.2[km/s]*sqrt(4)',r:22.4,u:'km/s',pista:'Va con la raíz de la masa.',sol:r`$11,2\cdot\sqrt4=22,4\ud{km/s}$.`},
{nivel:'intermedio',p:'Se lanza un proyectil en vertical desde el suelo a 5 km/s, sin aire ni rotación. ¿A qué altura llega, en kilómetros? Usa los datos de la Tierra del ejemplo.',calc:'1/(1/(6371[km])-(5[km/s])^2/(2*3.986e14[m^3/s^2]))-6371[km]',r:1590,u:'km',pista:r`$\tfrac12v^2-\frac{GM}{R}=-\frac{GM}{r}$.`,sol:r`$\frac1r=\frac1R-\frac{v^2}{2GM}=1,256\cdot10^{-7}\ud{m^{-1}}$, $r=7962\ud{km}$ y $h=1590\ud{km}$. Con $g$ constante saldrían $1274$.`},
{nivel:'intermedio',p:'¿Qué energía total tiene un satélite de 1000 kg en la órbita geoestacionaria, de 42 164 km de radio? En gigajulios y con su signo.',calc:'-3.986e14[m^3/s^2]*1000[kg]/(2*42164[km])',r:-4.73,u:'GJ',pista:r`$-\frac{GMm}{2r}$.`,sol:r`$-\frac{3,986\cdot10^{17}}{8,433\cdot10^7}=-4,73\cdot10^9\ud{J}=-4,73\ud{GJ}$.`},
{nivel:'carrera',p:r`¿Cuántos kilómetros mide el radio de Schwarzschild del Sol? $GM=1,327\cdot10^{20}\ud{m^3/s^2}$ y $c=2,998\cdot10^8\ud{m/s}$.`,calc:'2*1.327e20[m^3/s^2]/(2.998e8[m/s])^2',r:2.95,u:'km',pista:r`$\frac{2GM}{c^2}$.`,sol:r`$\frac{2,654\cdot10^{20}}{8,988\cdot10^{16}}=2953\ud{m}=2,95\ud{km}$.`},
{nivel:'carrera',p:r`El Sol emite $3,83\cdot10^{26}\ud{W}$. Si gastara una energía $\frac35\frac{GM^2}{R}$, ¿cuántos millones de años podría brillar? $GM=1,327\cdot10^{20}\ud{m^3/s^2}$, $M=1,99\cdot10^{30}\ud{kg}$ y $R=6,96\cdot10^8\ud{m}$.`,calc:'0.6*1.327e20[m^3/s^2]*1.99e30[kg]/(6.96e8[m])/(3.83e26[W])/(1e6*365.25*86400[s])',r:18.8,u:'',pista:'Divide la energía entre la potencia y pasa a años.',sol:r`$\frac{2,28\cdot10^{41}}{3,83\cdot10^{26}}=5,94\cdot10^{14}\ud{s}$, unos $18,8$ millones de años. El sistema solar tiene 4600 millones.`}],
errores:[
[r`Usar $mgh$ con alturas de miles de kilómetros`,r`Supone $g$ constante. Para llegar al infinito daría una energía infinita.`],
['Creer que la velocidad de escape depende de la masa del cohete','La masa se cancela. Lo que depende de ella es la energía.'],
['Pensar que un satélite frenado por el aire va más despacio','Cae a una órbita más baja y en ella va más deprisa.']],
test:[
['base','¿Qué objeto necesita más velocidad para escapar de la Tierra?',['Una piedra','Un camión','Los dos la misma'],2,'La masa se cancela.'],
['base','¿Por qué no tiene atmósfera la Luna?',['Su velocidad de escape es pequeña','Está muy lejos del Sol','No gira'],0,'Las moléculas de gas se le escapan.'],
['base','¿Dónde es cero la energía potencial con el convenio habitual?',['En la superficie','Muy lejos del astro','En el centro del astro'],1,'Por eso es negativa en cualquier otro punto.'],
['intermedio','Un satélite tiene una energía total negativa. ¿Qué significa?',['Que está ligado al astro','Que está cayendo','Que va marcha atrás'],0,'Le falta energía para escapar.'],
['intermedio','El rozamiento del aire baja la órbita de un satélite. ¿Qué hace su velocidad?',['Disminuye','No cambia','Aumenta'],2,r`$v=\sqrt{GM/r}$, con $r$ menor.`],
['intermedio','¿En qué se gasta la mayor parte de la energía al poner un satélite en una órbita baja?',['En subirlo','En darle velocidad','En vencer al viento'],1,'Cerca del 90 %, sin contar pérdidas.'],
['carrera','¿Qué relación da el teorema del virial en un sistema ligado por la gravedad?',[r`$E_c=-U$`,r`$E_c=-\tfrac12U$`,r`$E_c=-2U$`],1,'En promedio temporal.'],
['carrera','¿Por qué se descartó que el Sol brillara por contracción gravitatoria?',['Daría pocos millones de años','El Sol no se puede encoger','No produciría luz'],0,'Las rocas terrestres son mucho más antiguas.'],
['carrera',r`¿Por cuánto se multiplica $R_s$ si se duplica la masa?`,['4',r`$\sqrt2$`,'2'],2,'Es proporcional a la masa.']],
resumen:[r`$U=-\frac{GMm}{r}$, con el cero en el infinito.`,r`La velocidad de escape es $\sqrt{\frac{2GM}{R}}$ y no depende de la masa que se lanza.`,r`Una órbita tiene $E=-\frac{GMm}{2a}$. Negativa significa ligada.`,'Al perder energía, un satélite baja y va más deprisa.'],
fuentes:[['OpenStax · Física universitaria, 13.3 Energía potencial gravitacional y energía total',OS+'13-3-energia-potencial-gravitacional-y-energia-total'],['OpenStax · Física universitaria, 13.4 Órbita satelital y energía',OS+'13-4-orbita-satelital-y-energia'],['Wikipedia · Velocidad de escape',wiki('Velocidad_de_escape')]]
})
