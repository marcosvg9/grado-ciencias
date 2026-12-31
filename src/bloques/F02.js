// Bloque F02 · Cinemática
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-1/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t
const FEYNMAN=['Feynman, Leighton y Sands · Lecciones de física, vol. I, cap. 8, Movimiento (inglés)','https://www.feynmanlectures.caltech.edu/I_08.html']

ampliar('F02.01',{
minutos:50,
pregunta:'Si das una vuelta entera a la manzana, ¿cuánto te has movido?',
clave:r`La posición solo tiene sentido respecto a una referencia. El **desplazamiento** compara dónde empiezas y dónde acabas. La **distancia recorrida** suma todo el camino. Son magnitudes distintas y a menudo tienen valores distintos.`,
objetivos:['Elegir un sistema de referencia y describir con él la posición de un cuerpo.','Distinguir desplazamiento, distancia recorrida y trayectoria.','Obtener la ecuación de la trayectoria a partir de las ecuaciones del movimiento.','Calcular la longitud de una trayectoria curva con una integral.'],
requiere:['F01.08'],
abre:['F02.02','F02.09'],
matematicas:[
{t:'Vectores en componentes',p:[
r`Un vector del plano se escribe con dos números, uno por eje: $\vec r=x\,\hat\imath+y\,\hat\jmath$. Los vectores $\hat\imath$ y $\hat\jmath$ miden 1 y señalan el sentido positivo de cada eje.`,
r`Para restar dos vectores se restan sus componentes. El tamaño o módulo sale del teorema de Pitágoras: $|\vec r|=\sqrt{x^2+y^2}$. Si $\vec r=3\,\hat\imath-4\,\hat\jmath$ en metros, su módulo es $\sqrt{9+16}=5\ud{m}$.`]},
{nivel:'carrera',t:'Longitud de una curva',p:[
r`Una curva dada por $x(t)$ e $y(t)$ se puede partir en trocitos casi rectos. Cada uno mide $\dd s=\sqrt{\dd x^2+\dd y^2}$. Al sumarlos todos queda una integral:`,
{f:r`s=\int_{t_1}^{t_2}\sqrt{\left(\frac{\dd x}{\dd t}\right)^2+\left(\frac{\dd y}{\dd t}\right)^2}\,\dd t`},
r`Una integral que aparece mucho aquí es $\int\sqrt{1+t^2}\,\dd t=\tfrac12\left[t\sqrt{1+t^2}+\ln\!\left(t+\sqrt{1+t^2}\right)\right]$.`]}],
niveles:{
base:[
{t:'Moverse es cambiar de sitio respecto a algo',p:[
'Vas sentado en un tren. Para quien viaja a tu lado estás quieto. Para quien mira desde el andén pasas a toda velocidad. Los dos tienen razón, porque cada uno usa una referencia distinta.',
r`Un **sistema de referencia** necesita tres cosas: un origen desde el que medir, unos ejes con sentido positivo y un reloj. En un movimiento recto basta un eje y la posición es un número con signo, $x$. Si $x=-20\ud{m}$, el cuerpo está a 20 metros del origen por el lado negativo.`,
'Tratamos el cuerpo como un punto, sin tamaño ni giro. Es un modelo. Vale para un coche en un viaje de 300 km y no vale para estudiar cómo aparca.']},
{t:'Desplazamiento y distancia',p:[
r`El **desplazamiento** es la posición final menos la inicial: $\Delta x=x_f-x_0$. Tiene signo. La **distancia recorrida** es la longitud del camino y nunca es negativa ni disminuye.`,
{tabla:{cab:['Recorrido en una calle recta','Desplazamiento','Distancia'],filas:[['Del número 0 al metro 80',r`$+80\ud{m}$`,r`$80\ud{m}$`],['Del metro 80 al metro 30',r`$-50\ud{m}$`,r`$50\ud{m}$`],['Los dos seguidos',r`$+30\ud{m}$`,r`$130\ud{m}$`]]}},
'Una vuelta completa a la manzana tiene desplazamiento cero, aunque tus piernas hayan recorrido 400 metros. La **trayectoria** es la línea que has dibujado sobre el suelo.']}],
intermedio:[
{t:'El vector de posición',p:[
r`En el plano o en el espacio, la posición es un vector que va del origen al cuerpo y cambia con el tiempo:`,
{f:r`\vec r(t)=x(t)\,\hat\imath+y(t)\,\hat\jmath+z(t)\,\hat k`},
r`El desplazamiento entre dos instantes es la diferencia $\Delta\vec r=\vec r(t_2)-\vec r(t_1)$. Va en línea recta de un punto al otro. Por eso su módulo es como mucho igual a la distancia recorrida: $|\Delta\vec r|\le s$. Solo coinciden si el camino es recto y sin retrocesos.`,
{figura:esquema({alto:250,titulo:'Vectores de posición inicial y final, desplazamiento recto y trayectoria curva entre dos puntos',piezas:[
['linea',60,210,520,210],['linea',60,220,60,20],['texto',512,232,'x'],['texto',42,30,'y'],
['trazo','M170 150C190 40 300 20 340 90S420 190 470 80',{color:'var(--gris)',raya:true}],
['flecha',60,210,170,150,'**r**_{1}',{color:'var(--c1)',dx:-32,dy:-8}],['flecha',60,210,470,80,'**r**_{2}',{color:'var(--c1)',dx:14,dy:30}],
['flecha',170,150,470,80,'',{color:'var(--c2)'}],['texto',255,118,'Δ**r**',{color:'var(--c2)'}],['texto',250,38,'trayectoria',{color:'var(--gris)'}],
['circulo',170,150,5,{relleno:'var(--tinta)',color:'var(--tinta)'}],['circulo',470,80,5,{relleno:'var(--tinta)',color:'var(--tinta)'}]]}),pie:'El desplazamiento une los dos puntos en línea recta. La trayectoria, a trazos, es más larga. La negrita indica un vector.'}]},
{t:'De las ecuaciones del movimiento a la trayectoria',p:[
r`Las funciones $x(t)$ e $y(t)$ dicen dónde está el cuerpo y cuándo. Si se elimina el tiempo queda una relación entre $x$ e $y$, que es la forma del camino.`,
r`Con $x=2t$ e $y=t^2$ (en metros y segundos), se despeja $t=x/2$ y se sustituye: $y=x^2/4$. Es una parábola. Al eliminar $t$ se pierde información: la misma parábola se puede recorrer deprisa, despacio o al revés.`]}],
carrera:[
{t:'Longitud de arco',p:[
r`La distancia recorrida es la longitud de la curva $\vec r(t)$, contada tantas veces como se pase por cada tramo:`,
{f:r`s(t)=\int_{t_0}^{t}\left|\frac{\dd\vec r}{\dd t'}\right|\dd t'`},
r`Si la curva es regular, es decir, si $\dd\vec r/\dd t$ no se anula, $s$ crece siempre con $t$ y puede sustituirlo como parámetro. La función $\vec r(s)$ describe la geometría del camino sin decir nada de la rapidez. Es la base de las componentes intrínsecas, en [[F02.08]].`]},
{t:'Qué cambia y qué no al cambiar de referencia',p:[
r`Si el origen se traslada un vector fijo $\vec a$, la posición pasa a ser $\vec r\,'=\vec r-\vec a$. El desplazamiento no cambia, porque $\vec a$ se cancela en la resta. Si los ejes se giran con una matriz $R$, las componentes de $\Delta\vec r$ cambian y su módulo no, porque $R^{T}R=1$.`,
r`Las leyes de la física se escriben con vectores justo por eso: una igualdad entre vectores que vale en unos ejes vale en todos los que se obtienen trasladando y girando los primeros. Si el segundo sistema se mueve respecto al primero, $\vec a$ depende del tiempo y el desplazamiento sí cambia. Es el tema de [[F02.09]].`,
r`Una partícula libre en el espacio necesita tres coordenadas: tiene tres **grados de libertad**. Si está obligada a moverse por un alambre le basta una, por ejemplo $s$. Esa idea se generaliza en [[F05.01]].`]}]},
formulas:[
{n:'Desplazamiento',f:r`\Delta\vec r=\vec r(t_2)-\vec r(t_1)`,d:r`Vector, en metros. En una recta se reduce a $\Delta x=x_f-x_0$, con signo.`},
{n:'Módulo en el espacio',f:r`|\Delta\vec r|=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}`,d:'Vale con ejes perpendiculares entre sí.'},
{n:'Distancia recorrida',f:r`s=\int_{t_1}^{t_2}\left|\frac{\dd\vec r}{\dd t}\right|\dd t\;\ge\;|\Delta\vec r|`,d:'Longitud del camino, en metros. La igualdad se da solo en un tramo recto sin retrocesos.'}],
ejemplo:{t:'El vuelo de un dron',p:[
'Un dron despega, sube 30 m en vertical, avanza 120 m hacia el este y después 50 m hacia el norte. ¿Cuánto ha recorrido y a qué distancia en línea recta está del punto de despegue?',
{pasos:[
['Ejes',r`Origen en el despegue, $x$ hacia el este, $y$ hacia el norte y $z$ hacia arriba.`],
['Distancia',r`Los tres tramos son rectos, así que se suman: $30+120+50=200\ud{m}$.`],
['Desplazamiento',r`$\Delta\vec r=120\,\hat\imath+50\,\hat\jmath+30\,\hat k$ en metros. Su módulo es $\sqrt{120^2+50^2+30^2}=\sqrt{17\,800}=133,4\ud{m}$.`],
['Rumbo',r`En el plano horizontal, el ángulo con el este cumple $\tg\theta=50/120$, de donde $\theta=22,6^\circ$ hacia el norte.`]]}],
fin:['Comprobación: 133 m es menos que los 200 m recorridos, como tiene que ser. Si el dron cambia el orden de los tramos, la trayectoria es otra y el desplazamiento es el mismo.'],
comprueba:[['30[m]+120[m]+50[m]',200,'m'],['sqrt((120[m])^2+(50[m])^2+(30[m])^2)',133.4,'m'],['atan(50/120)',22.6,'°']]},
ejercicios:[
{nivel:'base',p:'Un ascensor sube de la planta 2 a la 9 y después baja a la 5. Hay 3 m entre plantas. ¿Cuál es su desplazamiento, con el sentido positivo hacia arriba?',calc:'(5-2)*3[m]',r:9,u:'m',pista:'Solo importan la planta inicial y la final.',sol:r`Va de la planta 2 a la 5: $\Delta y=3\cdot3=9\ud{m}$. La distancia recorrida es mayor, $7\cdot3+4\cdot3=33\ud{m}$.`},
{nivel:'base',p:'Un ciclista sale del kilómetro 12 de una carretera, llega al 47 y vuelve hasta el 30. ¿Qué distancia recorre?',calc:'(47-12)*1[km]+(47-30)*1[km]',r:52,u:'km',pista:'Suma los dos tramos sin signo.',sol:r`A la ida, $47-12=35\ud{km}$. A la vuelta, $47-30=17\ud{km}$. En total, $52\ud{km}$. Su desplazamiento es de $+18\ud{km}$.`},
{nivel:'intermedio',p:'Un barco navega 7 km hacia el este y luego 4 km hacia el norte. ¿A qué distancia en línea recta queda del puerto?',calc:'sqrt((7[km])^2+(4[km])^2)',r:8.06,u:'km',pista:'Los dos tramos forman un ángulo recto.',sol:r`$|\Delta\vec r|=\sqrt{7^2+4^2}=\sqrt{65}=8,06\ud{km}$.`},
{nivel:'intermedio',p:r`Una partícula cumple $x=2t$ e $y=t^2$, en metros y segundos. Calcula el módulo de su desplazamiento entre $t=1\ud{s}$ y $t=3\ud{s}$.`,calc:'hypot(2[m/s]*(3[s]-1[s]), 1[m/s^2]*((3[s])^2-(1[s])^2))',r:8.94,u:'m',pista:'Calcula primero las dos posiciones y réstalas.',sol:r`$\vec r(1)=(2,\,1)$ y $\vec r(3)=(6,\,9)$. La diferencia es $(4,\,8)$ y su módulo, $\sqrt{16+64}=8,94\ud{m}$.`},
{nivel:'carrera',p:r`Para el mismo movimiento, $x=2t$ e $y=t^2$, calcula la distancia recorrida entre $t=0$ y $t=2\ud{s}$.`,calc:'(2*sqrt(1+2^2)+ln(2+sqrt(1+2^2)))*1[m]',r:5.92,u:'m',pista:r`$\sqrt{x'^2+y'^2}=2\sqrt{1+t^2}$. La integral está en el apartado de matemáticas.`,sol:[r`$s=\int_0^2 2\sqrt{1+t^2}\,\dd t=\left[t\sqrt{1+t^2}+\ln\!\left(t+\sqrt{1+t^2}\right)\right]_0^2=2\sqrt5+\ln(2+\sqrt5)=5,92\ud{m}$.`,r`El desplazamiento en ese intervalo es $\sqrt{4^2+4^2}=5,66\ud{m}$, algo menor.`]},
{nivel:'carrera',p:'¿Qué longitud de alambre hace falta para un muelle helicoidal de 10 vueltas, con 0,5 m de radio y 0,2 m de avance por vuelta?',calc:'10*sqrt((2*pi*0.5[m])^2+(0.2[m])^2)',r:31.5,u:'m',pista:'Desenrolla una vuelta: sale un triángulo rectángulo con la circunferencia como base y el avance como altura.',sol:r`La hélice sube de forma uniforme, así que cada vuelta desenrollada es una recta de longitud $\sqrt{(2\pi R)^2+p^2}=\sqrt{3,142^2+0,2^2}=3,148\ud{m}$. Diez vueltas son $31,5\ud{m}$.`}],
errores:[
['Usar distancia y desplazamiento como sinónimos','Solo coinciden cuando el camino es recto y no hay retrocesos. En un viaje de ida y vuelta, el desplazamiento es cero y la distancia no.'],
['Confundir la gráfica de la posición con la trayectoria',r`La gráfica de $x$ frente a $t$ puede subir y bajar aunque el cuerpo se mueva por una recta. La trayectoria se dibuja en el espacio, $y$ frente a $x$.`],
['Olvidar la referencia',r`Decir que algo está en $x=5\ud{m}$ no significa nada si no se sabe dónde está el origen y hacia dónde crece $x$.`]],
test:[
['base','Una atleta da una vuelta completa a una pista de 400 m. ¿Cuál es su desplazamiento?',['400 m','200 m','0 m'],2,'Termina donde empezó. Los 400 m son la distancia recorrida.'],
['base',r`Un coche pasa de $x=30\ud{m}$ a $x=-10\ud{m}$. ¿Cuánto vale $\Delta x$?`,[r`$-40\ud{m}$`,r`$+20\ud{m}$`,r`$+40\ud{m}$`],0,r`$\Delta x=-10-30=-40\ud{m}$. El signo dice que se ha movido en sentido negativo.`],
['base','¿Cuál de estas magnitudes no puede disminuir durante un viaje?',['La posición','La distancia recorrida','El módulo del desplazamiento'],1,'La distancia acumula todo el camino. Las otras dos pueden bajar si el cuerpo vuelve.'],
['intermedio','¿Qué relación se cumple siempre entre el módulo del desplazamiento y la distancia recorrida?',['Son iguales si la rapidez es constante','El módulo es menor o igual que la distancia','El módulo es mayor si el camino es curvo'],1,'La recta es el camino más corto entre dos puntos. Que la rapidez sea constante no hace recto el camino.'],
['intermedio',r`Un cuerpo cumple $x=3t$ e $y=6t$. ¿Qué forma tiene su trayectoria?`,['Una recta','Una parábola','Una circunferencia'],0,r`Al eliminar $t$ queda $y=2x$, que es una recta.`],
['intermedio','¿Qué información se pierde al pasar de las ecuaciones del movimiento a la ecuación de la trayectoria?',['La forma del camino','Las unidades','En qué instante pasa por cada punto'],2,'La trayectoria es la forma del camino. El tiempo se ha eliminado de las ecuaciones.'],
['carrera','Se traslada el origen de coordenadas a otro punto fijo. ¿Qué le ocurre al desplazamiento entre dos instantes?',['No cambia','Cambia de módulo, pero conserva la dirección','Cambia en el mismo vector que el origen'],0,'La traslación suma lo mismo a las dos posiciones y desaparece al restarlas.'],
['carrera',r`¿Cuándo puede usarse la longitud de arco $s$ como parámetro de la curva en lugar de $t$?`,['Solo si la rapidez es constante',r`Si $\dd\vec r/\dd t$ no se anula`,'Solo si la curva es plana'],1,r`Entonces $s(t)$ crece siempre y tiene inversa. No hace falta que la rapidez sea constante ni que la curva sea plana.`],
['carrera','¿Cuántos grados de libertad tiene una cuenta ensartada en un alambre rígido y fijo?',['Tres','Dos','Uno'],2,'Basta la distancia recorrida a lo largo del alambre para saber dónde está.']],
resumen:['La posición, el desplazamiento y la trayectoria dependen de la referencia elegida.',r`El desplazamiento es un vector, $\Delta\vec r=\vec r_2-\vec r_1$. La distancia es la longitud del camino.`,'Eliminar el tiempo de las ecuaciones del movimiento da la forma de la trayectoria.',r`La longitud de una curva se obtiene integrando $|\dd\vec r/\dd t|$.`],
fuentes:[['OpenStax · Física universitaria, 3.1 Posición, desplazamiento y velocidad media',OS+'3-1-posicion-desplazamiento-y-velocidad-media'],['OpenStax · Física universitaria, 4.1 Vectores de desplazamiento y velocidad',OS+'4-1-vectores-de-desplazamiento-y-velocidad'],['Wikipedia · Trayectoria',wiki('Trayectoria')]]
})

ampliar('F02.02',{
minutos:55,
pregunta:'¿Qué mide exactamente el velocímetro de un coche?',
clave:r`La **velocidad media** resume un intervalo entero. La **velocidad instantánea** es a lo que tiende esa media cuando el intervalo se hace cada vez más corto: la derivada de la posición, o la pendiente de la gráfica en un punto.`,
objetivos:['Calcular velocidades medias y distinguirlas de la rapidez media.','Pasar de m/s a km/h y al revés.','Obtener la velocidad instantánea derivando la posición.','Recuperar el desplazamiento a partir de la velocidad, como área bajo la curva.'],
requiere:['F02.01'],
abre:['F02.03','F02.04'],
matematicas:[
{t:'Pendiente de una recta',p:[r`La pendiente dice cuánto sube una recta por cada unidad que avanza: $m=\Delta y/\Delta x$. En una gráfica de posición frente a tiempo, la pendiente se mide en metros por segundo.`]},
{nivel:'intermedio',t:'La derivada',p:[
r`La derivada de $x(t)$ es el límite de la pendiente $\Delta x/\Delta t$ cuando $\Delta t$ tiende a cero. Con $x=t^2$:`,
{f:r`\frac{(t+\Delta t)^2-t^2}{\Delta t}=2t+\Delta t\;\xrightarrow{\Delta t\to0}\;2t`},
r`Regla que más se usa aquí: la derivada de $c\,t^n$ es $c\,n\,t^{n-1}$. La de una constante es cero. La de una suma es la suma de las derivadas. Además, $\frac{\dd}{\dd t}\sen(\omega t)=\omega\cos(\omega t)$ y $\frac{\dd}{\dd t}\cos(\omega t)=-\omega\sen(\omega t)$.`]},
{nivel:'intermedio',t:'La integral como área',p:[r`La integral $\int_{t_1}^{t_2}v\,\dd t$ es el área entre la curva $v(t)$ y el eje del tiempo. Lo que queda por debajo del eje cuenta como negativo. Es la operación inversa de derivar: $\int c\,t^n\,\dd t=c\,t^{n+1}/(n+1)$.`]}],
niveles:{
base:[
{t:'Velocidad media',p:[
r`La velocidad media es el desplazamiento dividido entre el tiempo que ha durado:`,
{f:r`v_m=\frac{\Delta x}{\Delta t}=\frac{x_f-x_0}{t_f-t_0}`},
r`Lleva signo, el del desplazamiento. En el lenguaje diario solemos hablar de otra cosa, la **rapidez media**, que es la distancia recorrida entre el tiempo. En un viaje de ida y vuelta la velocidad media es cero y la rapidez media, no.`]},
{t:'Metros por segundo y kilómetros por hora',p:[
r`Un kilómetro son 1000 metros y una hora, 3600 segundos. Por tanto, $1\ud{m/s}=3,6\ud{km/h}$. Para pasar de km/h a m/s se divide entre 3,6. Para lo contrario se multiplica.`,
{tabla:{cab:['Movimiento','m/s','km/h'],filas:[['Persona que camina','1,4','5'],['Coche en ciudad','13,9','50'],['Coche en autovía','33,3','120'],['Sonido en el aire a 20 °C','343','1235']]}}]},
{t:'Leer la gráfica de la posición',p:[
r`En una gráfica de $x$ frente a $t$, cuanto más inclinada está la línea, más rápido va el cuerpo. Si sube, avanza. Si baja, retrocede. Si es horizontal, está parado.`]}],
intermedio:[
{t:'De la media al instante',p:[
r`Una media de 80 km/h no dice si en algún momento ibas a 120. Para saberlo hay que mirar intervalos cortos. La **velocidad instantánea** es el límite:`,
{f:r`v(t)=\lim_{\Delta t\to0}\frac{\Delta x}{\Delta t}=\frac{\dd x}{\dd t}`},
{figura:grafica({x:[0,4],y:[0,9],ejeX:'t (s)',ejeY:'x (m)',titulo:'Posición x igual a t al cuadrado partido por dos, con dos rectas secantes y la tangente en t igual a 1',series:[{f:t=>t*t/2,nombre:'$x=t^2/2$'},{puntos:[[1,.5],[4,8]],nombre:'media de 1 a 4 s: $2,5\\ud{m/s}$',raya:true},{puntos:[[1,.5],[2,2],[4,5]],nombre:'media de 1 a 2 s: $1,5\\ud{m/s}$',raya:true},{puntos:[[.5,0],[4,3.5]],nombre:'tangente en 1 s: $1\\ud{m/s}$'}],marcas:[{x:1,y:.5}]}),pie:'Al acortar el intervalo, la recta que corta la curva gira hasta convertirse en la tangente. Su pendiente es la velocidad en ese instante.'},
r`El velocímetro de un coche da una aproximación: cuenta el giro de las ruedas en un intervalo corto. Marca el módulo de la velocidad, la **rapidez**, sin signo ni dirección.`]},
{t:'El camino de vuelta: el área',p:[
r`Si en un intervalo muy corto $\Delta x\approx v\,\Delta t$, al sumar todos los trozos sale el desplazamiento:`,
{f:r`\Delta x=\int_{t_1}^{t_2}v(t)\,\dd t`},
r`Es el área bajo la gráfica de la velocidad, con signo. Para la distancia recorrida se integra $|v|$: hay que encontrar los instantes en que $v=0$, partir ahí el intervalo y sumar las áreas sin signo.`]}],
carrera:[
{t:'La velocidad como vector tangente',p:[
r`En el espacio, la velocidad es la derivada de un vector:`,
{f:r`\vec v=\frac{\dd\vec r}{\dd t}=\dot x\,\hat\imath+\dot y\,\hat\jmath+\dot z\,\hat k`},
r`El punto encima de una letra indica derivada respecto al tiempo. Como $\Delta\vec r$ une dos puntos cada vez más próximos de la curva, $\vec v$ es siempre tangente a la trayectoria. Su módulo es la rapidez, $|\vec v|=\dd s/\dd t$.`,
r`Los vectores $\hat\imath$, $\hat\jmath$ y $\hat k$ no se derivan porque son fijos. En coordenadas polares sí giran, y aparecen términos nuevos. Se ven en [[F02.10]].`]},
{t:'Medir una velocidad con datos discretos',p:[
r`Un sensor da posiciones cada $h$ segundos, no una función. La diferencia hacia delante, $[x(t+h)-x(t)]/h$, comete un error proporcional a $h$. La diferencia centrada lo mejora:`,
{f:r`v(t)=\frac{x(t+h)-x(t-h)}{2h}-\frac{h^2}{6}\,\dddot x(t)+\dots`},
r`Se deduce restando los desarrollos de Taylor de $x(t+h)$ y $x(t-h)$: los términos pares se cancelan. Pero acortar $h$ sin límite no sirve. Si cada posición tiene una incertidumbre $\sigma$, la de la velocidad es $\sigma/(\sqrt2\,h)$ y crece al acortar el intervalo. Hay un $h$ óptimo entre los dos errores.`]},
{t:'La media de las velocidades',p:[
r`La velocidad media es la media **en el tiempo**: $\vec v_m=\frac1T\int_0^T\vec v\,\dd t$. Si se recorren distancias iguales a velocidades $v_1$ y $v_2$, se pasa más tiempo a la más lenta, y la rapidez media es la media armónica, $2v_1v_2/(v_1+v_2)$, menor que la aritmética.`]}]},
formulas:[
{n:'Velocidad media',f:r`\vec v_m=\frac{\Delta\vec r}{\Delta t}`,d:'En m/s. Depende solo de las posiciones inicial y final y del tiempo.'},
{n:'Velocidad instantánea',f:r`\vec v=\frac{\dd\vec r}{\dd t}`,d:'Tangente a la trayectoria. Exige que la posición sea una función derivable del tiempo.'},
{n:'Desplazamiento a partir de la velocidad',f:r`\Delta x=\int_{t_1}^{t_2}v\,\dd t`,d:r`Área con signo bajo la curva. Con $|v|$ en lugar de $v$ se obtiene la distancia.`}],
ejemplo:{t:'Un carro que va, vuelve y va',p:[
r`Un carro se mueve por un carril según $x(t)=t^3-6t^2+9t$, en metros y segundos. Estudia el movimiento entre $t=0$ y $t=4\ud{s}$.`,
{pasos:[
['Velocidad',r`Se deriva: $v=3t^2-12t+9=3(t-1)(t-3)$.`],
['Cambios de sentido',r`La velocidad se anula en $t=1$ y $t=3\ud{s}$. Es positiva antes de 1 s, negativa entre 1 y 3 s y positiva después.`],
['Posiciones clave',r`$x(0)=0$, $x(1)=4$, $x(3)=0$ y $x(4)=4$, en metros.`],
['Desplazamiento y distancia',r`$\Delta x=4-0=4\ud{m}$. La distancia suma los tres tramos: $4+4+4=12\ud{m}$.`],
['Medias',r`Velocidad media, $4/4=1\ud{m/s}$. Rapidez media, $12/4=3\ud{m/s}$.`]]},
{figura:grafica({x:[0,4],y:[-4,10],ejeX:'t (s)',ejeY:'x (m), v (m/s)',titulo:'Posición y velocidad del carro entre 0 y 4 segundos',series:[{f:t=>t**3-6*t*t+9*t,nombre:'posición $x$'},{f:t=>3*t*t-12*t+9,nombre:'velocidad $v$',relleno:true}]}),pie:'La posición tiene un máximo y un mínimo justo donde la velocidad cruza el cero.'}],
fin:['Comprobación: la distancia (12 m) es mayor que el desplazamiento (4 m) porque hubo un retroceso.'],
comprueba:[['1[m/s^3]*(4[s])^3-6[m/s^2]*(4[s])^2+9[m/s]*4[s]',4,'m'],['1[m/s^3]*(1[s])^3-6[m/s^2]*(1[s])^2+9[m/s]*1[s]',4,'m'],['3[m/s^3]*(3[s])^2-12[m/s^2]*3[s]+9[m/s]',0,'m/s'],['12[m]/(4[s])',3,'m/s']]},
ejercicios:[
{nivel:'base',p:'Un maratón mide 42,195 km. ¿Cuál es la rapidez media de quien lo termina en 2 horas y media?',calc:'42.195[km]/(2.5[h])',r:16.88,u:'km/h',pista:'Pasa el tiempo a horas: 2 h 30 min son 2,5 h.',sol:r`$42,195/2,5=16,88\ud{km/h}$, que son $4,69\ud{m/s}$.`},
{nivel:'base',p:'Ves un relámpago y oyes el trueno 5 s después. Si el sonido viaja a 340 m/s, ¿a qué distancia ha caído el rayo?',calc:'340[m/s]*5[s]',r:1700,u:'m',pista:'La luz llega casi al instante. Todo el retraso es del sonido.',sol:r`$d=v\,t=340\cdot5=1700\ud{m}$. De ahí la regla de dividir entre tres los segundos para tener los kilómetros.`},
{nivel:'intermedio',p:'Recorres 72 km a 90 km/h y otros 72 km a 60 km/h. ¿Cuál es tu rapidez media en el viaje completo?',calc:'144[km]/(72[km]/90[km/h]+72[km]/60[km/h])',r:72,u:'km/h',pista:'No es 75. Calcula el tiempo de cada tramo.',sol:r`Los tiempos son $72/90=0,8\ud{h}$ y $72/60=1,2\ud{h}$. En total, $144\ud{km}$ en $2\ud{h}$: $72\ud{km/h}$. Pesa más el tramo lento porque dura más.`},
{nivel:'intermedio',p:r`La posición de un cuerpo es $x=2t^3-5t$, en metros y segundos. ¿Qué velocidad lleva en $t=2\ud{s}$?`,calc:'6[m/s^3]*(2[s])^2-5[m/s]',r:19,u:'m/s',pista:r`La derivada de $2t^3$ es $6t^2$.`,sol:r`$v=6t^2-5$. En $t=2\ud{s}$, $v=24-5=19\ud{m/s}$.`},
{nivel:'carrera',p:r`Una partícula cumple $\vec r=3\cos(2t)\,\hat\imath+3\sen(2t)\,\hat\jmath+4t\,\hat k$, en metros y segundos. ¿Cuál es su rapidez?`,calc:'hypot(3[m]*2[rad/s], 4[m/s])',r:7.21,u:'m/s',pista:r`Deriva cada componente y usa $\sen^2+\cos^2=1$.`,sol:r`$\vec v=-6\sen(2t)\,\hat\imath+6\cos(2t)\,\hat\jmath+4\,\hat k$. Su módulo es $\sqrt{36+16}=7,21\ud{m/s}$, constante aunque la dirección cambie.`},
{nivel:'carrera',p:r`La velocidad de un deslizador decae como $v=v_0e^{-t/\tau}$, con $v_0=12\ud{m/s}$ y $\tau=3\ud{s}$. ¿Cuánto avanza en los primeros 5 s?`,calc:'12[m/s]*3[s]*(1-exp(-5/3))',r:29.2,u:'m',pista:r`$\int e^{-t/\tau}\dd t=-\tau e^{-t/\tau}$.`,sol:r`$\Delta x=v_0\tau\left(1-e^{-t/\tau}\right)=36\,(1-e^{-5/3})=36\cdot0,811=29,2\ud{m}$. Aunque esperes siempre, nunca pasará de $v_0\tau=36\ud{m}$.`}],
errores:[
['Promediar velocidades sin más','La media de 90 y 60 km/h es 75 solo si se circula el mismo tiempo a cada una. Con distancias iguales, sale 72.'],
['Creer que una curva alta significa ir rápido',r`En la gráfica de $x$ frente a $t$ la rapidez es la pendiente. Un punto alto solo indica que el cuerpo está lejos del origen.`],
['Multiplicar por 3,6 en el sentido equivocado','El número en km/h es siempre mayor que en m/s. Si te sale al revés, has invertido el factor.']],
test:[
['base','¿Cuántos metros por segundo son 72 km/h?',['20 m/s','259 m/s','7,2 m/s'],0,r`$72/3,6=20\ud{m/s}$.`],
['base','Vas al colegio y vuelves a casa en media hora. ¿Cuál es tu velocidad media en el trayecto completo?',['Depende de la distancia al colegio','Cero','La misma que tu rapidez media'],1,'El desplazamiento total es cero. La rapidez media sí depende de la distancia.'],
['base',r`En una gráfica de $x$ frente a $t$ hay un tramo horizontal. ¿Qué hace el cuerpo?`,['Se mueve a velocidad constante','Frena poco a poco','Está parado'],2,'La posición no cambia, así que la pendiente y la velocidad son cero.'],
['intermedio',r`¿Qué representa la pendiente de la tangente a la curva $x(t)$?`,['La velocidad instantánea','El desplazamiento','La velocidad media desde el inicio'],0,'La velocidad media es la pendiente de la recta que une dos puntos de la curva.'],
['intermedio',r`¿Qué hay que hacer para obtener la distancia recorrida a partir de $v(t)$ si el cuerpo cambia de sentido?`,[r`Integrar $v$ en todo el intervalo`,r`Integrar $|v|$ en todo el intervalo`,r`Derivar $v$ y tomar el valor absoluto`],1,r`Integrar $v$ da el desplazamiento, donde ida y vuelta se restan.`],
['intermedio','Haces la mitad del camino a 30 km/h. ¿A qué velocidad tendrías que hacer la otra mitad para que la media fuera de 60 km/h?',['A 90 km/h','A 120 km/h','No es posible'],2,'Con una media de 60, todo el camino debe durar lo que ya has tardado en la primera mitad. No queda tiempo.'],
['carrera','¿Qué dirección tiene siempre el vector velocidad?',['La del vector de posición','Tangente a la trayectoria','Perpendicular a la trayectoria'],1,r`$\Delta\vec r$ entre dos puntos muy próximos se confunde con la tangente a la curva.`],
['carrera',r`¿Cómo depende del paso $h$ el error de aproximar la derivada con la diferencia centrada, sin contar el ruido?`,[r`Es proporcional a $h^2$`,r`Es proporcional a $h$`,'No depende del paso'],0,r`Los términos en $h$ se cancelan al restar los dos desarrollos de Taylor. El primero que queda es $h^2\,\dddot x/6$.`],
['carrera','La rapidez de una partícula es constante. ¿Qué se puede afirmar de su velocidad?',['Que es constante','Que su aceleración es cero','Que puede cambiar de dirección'],2,'Un movimiento circular uniforme tiene rapidez constante y velocidad variable.']],
resumen:['La velocidad media usa el desplazamiento. La rapidez media usa la distancia.',r`La velocidad instantánea es la derivada de la posición: la pendiente de $x(t)$.`,'El desplazamiento es el área con signo bajo la gráfica de la velocidad.',r`$1\ud{m/s}=3,6\ud{km/h}$.`],
fuentes:[['OpenStax · Física universitaria, 3.2 Velocidad y rapidez instantáneas',OS+'3-2-velocidad-y-rapidez-instantaneas'],FEYNMAN,['Wikipedia · Velocidad',wiki('Velocidad')]]
})

ampliar('F02.03',{
minutos:55,
pregunta:'¿Puede un cuerpo tener velocidad cero y estar acelerando?',
clave:r`La **aceleración** mide lo deprisa que cambia la velocidad. No dice si vas rápido, sino si tu velocidad está cambiando, ya sea en valor o en dirección. Una piedra en lo más alto de su vuelo tiene velocidad vertical cero y una aceleración de $9,81\ud{m/s^2}$.`,
objetivos:['Calcular aceleraciones medias e interpretar su signo.','Obtener la aceleración derivando y la velocidad integrando.','Explicar por qué hay aceleración al tomar una curva con rapidez constante.',r`Resolver movimientos en los que la aceleración depende de $t$, de $v$ o de $x$.`],
requiere:['F02.02'],
abre:['F02.04','F02.08','F03.01'],
matematicas:[
{t:'Dividir metros por segundo entre segundos',p:[r`Si la velocidad cambia $6\ud{m/s}$ en $2\ud{s}$, cambia $3\ud{m/s}$ cada segundo. Se escribe $3\ud{(m/s)/s}$ o, abreviado, $3\ud{m/s^2}$. El cuadrado no indica una superficie: es dividir dos veces entre el tiempo.`]},
{nivel:'intermedio',t:'Derivada segunda',p:[r`Derivar dos veces seguidas da la derivada segunda, $\frac{\dd^2x}{\dd t^2}$ o $\ddot x$. Con $x=5t^3$, la primera es $15t^2$ y la segunda, $30t$. Indica hacia dónde se curva la gráfica de $x(t)$: hacia arriba si es positiva y hacia abajo si es negativa.`]},
{nivel:'carrera',t:'Separar variables',p:[
r`Una ecuación como $\frac{\dd v}{\dd t}=-k\,v$ se resuelve poniendo cada variable en un lado y se integra:`,
{f:r`\int_{v_0}^{v}\frac{\dd v'}{v'}=-k\int_0^t\dd t'\;\Rightarrow\;\ln\frac{v}{v_0}=-kt\;\Rightarrow\;v=v_0\,e^{-kt}`},
r`Se usa que la integral de $1/v$ es $\ln v$ y que la exponencial deshace el logaritmo.`]}],
niveles:{
base:[
{t:'Cambiar de velocidad',p:[
r`Acelerar, en física, es cambiar de velocidad. La **aceleración media** es ese cambio dividido entre el tiempo:`,
{f:r`a_m=\frac{\Delta v}{\Delta t}`},
r`Un coche que pasa de 0 a $27,8\ud{m/s}$ (100 km/h) en 10 s tiene $a_m=2,78\ud{m/s^2}$. Cada segundo gana $2,78\ud{m/s}$.`,
{tabla:{cab:['Situación','Aceleración típica'],filas:[['Metro al arrancar',r`$1\ud{m/s^2}$`],['Coche en una frenada fuerte',r`$8\ud{m/s^2}$`],['Caída libre',r`$9,81\ud{m/s^2}$`],['Choque de un coche contra un muro',r`cientos de $\mathrm{m/s^2}$`]],pie:'Valores aproximados, para hacerse una idea.'}}]},
{t:'El signo de la aceleración',p:[
'Una aceleración negativa no significa siempre frenar. Hay que compararla con la velocidad.',
{lista:['Si velocidad y aceleración tienen el mismo signo, la rapidez aumenta.','Si tienen signos contrarios, la rapidez disminuye.','Si la velocidad es cero y la aceleración no, el cuerpo está a punto de ponerse en marcha o de dar la vuelta.']},
r`Un coche que da marcha atrás cada vez más deprisa tiene $v<0$ y $a<0$. Está ganando rapidez.`]}],
intermedio:[
{t:'Aceleración instantánea',p:[
r`Es la derivada de la velocidad y, por tanto, la derivada segunda de la posición:`,
{f:r`a=\frac{\dd v}{\dd t}=\frac{\dd^2x}{\dd t^2}`},
r`Las tres gráficas están encadenadas. La pendiente de $x(t)$ es $v$, y la pendiente de $v(t)$ es $a$. En sentido contrario, el área bajo $a(t)$ es el cambio de velocidad, $\Delta v=\int a\,\dd t$, y el área bajo $v(t)$ es el desplazamiento.`,
{figura:grafica({x:[0,6],y:[-4,9],ejeX:'t (s)',ejeY:'v (m/s), a (m/s²)',titulo:'Velocidad y aceleración de un cuerpo que acelera, mantiene la velocidad y frena',series:[{puntos:[[0,0],[2,6],[4,6],[6,0]],nombre:'velocidad'},{puntos:[[0,3],[2,3],[2,0],[4,0],[4,-3],[6,-3]],nombre:'aceleración',relleno:true}]}),pie:'El área bajo la aceleración en los dos primeros segundos vale 3·2 = 6 m/s, justo lo que gana la velocidad.'}]},
{t:'Acelerar sin ir más rápido',p:[
r`La velocidad es un vector. Si cambia su dirección, hay aceleración aunque el velocímetro no se mueva. La definición general es $\vec a=\dd\vec v/\dd t$.`,
r`Al girar en una rotonda a 30 km/h constantes, la velocidad apunta cada vez hacia un sitio distinto y la aceleración señala hacia el centro. Notas el efecto contra la puerta del coche. El cálculo está en [[F02.07]].`]}],
carrera:[
{t:'Integrar según de qué dependa la aceleración',p:[
r`Las leyes de Newton dan la aceleración en función del tiempo, de la velocidad o de la posición. En una dimensión, cada caso tiene su camino:`,
{tabla:{cab:['Se conoce','Qué se integra','Ejemplo'],filas:[
[r`$a(t)$`,r`$v=v_0+\int_0^t a\,\dd t'$`,'Un motor programado'],
[r`$a(v)$`,r`$t=\int_{v_0}^{v}\frac{\dd v'}{a(v')}$`,'Rozamiento con un fluido'],
[r`$a(x)$`,r`$\tfrac12v^2-\tfrac12v_0^2=\int_{x_0}^{x}a\,\dd x'$`,'Un muelle o la gravedad lejos de la Tierra']]}},
r`El tercero sale de la regla de la cadena, que elimina el tiempo:`,
{f:r`a=\frac{\dd v}{\dd t}=\frac{\dd v}{\dd x}\,\frac{\dd x}{\dd t}=v\,\frac{\dd v}{\dd x}`},
r`Multiplicado por la masa es el teorema del trabajo y la energía, de [[F04.02]].`]},
{t:'Rozamiento cuadrático, un caso con a(v)',p:[
r`Un cuerpo rápido en el aire frena con $a=-k\,v^2$. Con $a=v\,\dd v/\dd x$ queda $\dd v/v=-k\,\dd x$ y se obtiene $v=v_0e^{-kx}$: la velocidad cae de forma exponencial con la distancia. Con el tiempo cae más despacio, $v=v_0/(1+kv_0t)$.`,
r`El modelo predice que no se detiene nunca y que recorre una distancia infinita. Es un aviso de sus límites: a baja velocidad dominan otros rozamientos.`]},
{t:'La derivada de la aceleración',p:[
r`La **sobreaceleración** o tirón, $j=\dd a/\dd t$, se mide en $\mathrm{m/s^3}$. No aparece en las leyes de Newton, pero importa en ingeniería: un ascensor se nota brusco por el cambio repentino de aceleración, no por su valor. Las curvas de tren se enlazan con las rectas de forma gradual por el mismo motivo.`]}]},
formulas:[
{n:'Aceleración media e instantánea',f:r`\vec a_m=\frac{\Delta\vec v}{\Delta t}\qquad\vec a=\frac{\dd\vec v}{\dd t}=\frac{\dd^2\vec r}{\dd t^2}`,d:r`En $\mathrm{m/s^2}$. Vale en cualquier dirección del espacio.`},
{n:'Cambio de velocidad',f:r`\Delta v=\int_{t_1}^{t_2}a\,\dd t`,d:'Área con signo bajo la gráfica de la aceleración.'},
{n:'Aceleración y posición',f:r`a=v\,\frac{\dd v}{\dd x}`,d:'En una dimensión. Es útil cuando se busca la velocidad en un lugar y no en un instante.'}],
ejemplo:{t:'Una lancha que apaga el motor',p:[
r`Una lancha navega a $8\ud{m/s}$ cuando se para el motor. El agua la frena con $a=-k\,v$, con $k=0,25\ud{s^{-1}}$. ¿Cuánto tarda en bajar a $2\ud{m/s}$ y cuánto avanza mientras tanto?`,
{pasos:[
['Qué tipo de problema es',r`La aceleración depende de la velocidad. No es constante, así que las fórmulas del movimiento uniformemente acelerado no sirven.`],
['Tiempo',r`$\dd v/v=-k\,\dd t$ lleva a $v=v_0e^{-kt}$. Se despeja $t=\frac1k\ln\frac{v_0}{v}=\frac{\ln4}{0,25}=5,55\ud{s}$.`],
['Distancia',r`Con $a=v\,\dd v/\dd x=-k\,v$ queda $\dd v=-k\,\dd x$. La velocidad baja en línea recta con la distancia: $x=(v_0-v)/k=6/0,25=24\ud{m}$.`],
['Límite',r`Cuando $v\to0$, $x\to v_0/k=32\ud{m}$. La distancia total es finita aunque el tiempo sea infinito.`]]},
{figura:grafica({x:[0,20],y:[0,35],ejeX:'t (s)',ejeY:'x (m), v (m/s)',titulo:'Posición y velocidad de la lancha después de parar el motor',series:[{f:t=>32*(1-Math.exp(-t/4)),nombre:'posición'},{f:t=>8*Math.exp(-t/4),nombre:'velocidad'},{f:()=>32,nombre:'límite, 32 m',raya:true,color:'var(--gris)'}]}),pie:'La posición se acerca a 32 m sin llegar.'}],
fin:[r`Comprobación: a $8\ud{m/s}$ constantes habría recorrido 44 m en 5,55 s, y a $2\ud{m/s}$, 11 m. Los 24 m están entre los dos.`],
comprueba:[['ln(8/2)/(0.25[1/s])',5.55,'s'],['(8[m/s]-2[m/s])/(0.25[1/s])',24,'m'],['8[m/s]/(0.25[1/s])',32,'m']]},
ejercicios:[
{nivel:'base',p:'Un coche pasa de 0 a 100 km/h en 8 s. ¿Cuál es su aceleración media?',calc:'100[km/h]/(8[s])',r:3.47,u:'m/s^2',pista:'Pasa antes los km/h a m/s.',sol:r`$100/3,6=27,8\ud{m/s}$ y $27,8/8=3,47\ud{m/s^2}$.`},
{nivel:'base',p:'Una moto que va a 25 m/s se detiene en 5 s. ¿Cuál es su aceleración media, con su signo, si se mueve en sentido positivo?',calc:'(0[m/s]-25[m/s])/(5[s])',r:-5,u:'m/s^2',pista:'Final menos inicial.',sol:r`$a_m=(0-25)/5=-5\ud{m/s^2}$. El signo es contrario al de la velocidad: frena.`},
{nivel:'intermedio',p:r`La velocidad de un cuerpo es $v=3t^2-2t$, en m/s y s. ¿Qué aceleración tiene en $t=2\ud{s}$?`,calc:'6[m/s^3]*2[s]-2[m/s^2]',r:10,u:'m/s^2',pista:'Deriva la velocidad.',sol:r`$a=6t-2$. En $t=2\ud{s}$, $a=10\ud{m/s^2}$.`},
{nivel:'intermedio',p:r`Un cuerpo parte con $v_0=3\ud{m/s}$. Tiene una aceleración de $2\ud{m/s^2}$ durante 4 s y después de $-1\ud{m/s^2}$ durante 6 s. ¿Con qué velocidad acaba?`,calc:'3[m/s]+2[m/s^2]*4[s]-1[m/s^2]*6[s]',r:5,u:'m/s',pista:'Suma las áreas bajo la gráfica de la aceleración.',sol:r`$\Delta v=2\cdot4-1\cdot6=2\ud{m/s}$. La velocidad final es $3+2=5\ud{m/s}$.`},
{nivel:'carrera',p:r`Un cuerpo frena con $a=-k\,v^2$, con $k=0,02\ud{m^{-1}}$. ¿Qué distancia necesita para pasar de 30 a 15 m/s?`,calc:'ln(30/15)/(0.02[1/m])',r:34.7,u:'m',pista:r`Usa $a=v\,\dd v/\dd x$.`,sol:r`$v=v_0e^{-kx}$, de donde $x=\frac1k\ln\frac{v_0}{v}=\frac{\ln2}{0,02}=34,7\ud{m}$. Cada 34,7 m la velocidad se reduce a la mitad.`},
{nivel:'carrera',p:r`En un oscilador, $a=-\omega^2x$ con $\omega=5\ud{rad/s}$. Se suelta en reposo en $x=0,10\ud{m}$. ¿Qué rapidez lleva al pasar por $x=0,06\ud{m}$?`,calc:'5[rad/s]*sqrt((0.10[m])^2-(0.06[m])^2)',r:0.4,u:'m/s',pista:r`Integra $v\,\dd v=-\omega^2x\,\dd x$ entre las dos posiciones.`,sol:r`$\tfrac12v^2=\tfrac12\omega^2(A^2-x^2)$. Entonces $v=5\sqrt{0,10^2-0,06^2}=5\cdot0,08=0,4\ud{m/s}$.`}],
errores:[
['Pensar que aceleración negativa es frenar','Depende del signo de la velocidad. Si las dos son negativas, el cuerpo va cada vez más deprisa hacia el lado negativo.'],
['Creer que sin velocidad no hay aceleración','En el punto más alto de un lanzamiento vertical la velocidad es cero un instante, pero sigue cambiando. Si la aceleración fuera cero, la piedra se quedaría ahí.'],
['Usar fórmulas de aceleración constante cuando no lo es','Si la aceleración depende de la velocidad o de la posición, hay que integrar.']],
test:[
['base',r`Un tren pasa de 10 a 22 m/s en 6 s. ¿Cuál es su aceleración media?`,[r`$2\ud{m/s^2}$`,r`$3,7\ud{m/s^2}$`,r`$12\ud{m/s^2}$`],0,r`$(22-10)/6=2\ud{m/s^2}$.`],
['base','Un coche va marcha atrás y cada vez más rápido. Si el sentido positivo es hacia delante, ¿qué signo tiene su aceleración?',['Positivo','Negativo','Cero'],1,'Va hacia atrás, con velocidad negativa, y esa velocidad es cada vez más negativa.'],
['base','¿Qué indica una aceleración de cero?',['Que el cuerpo está parado','Que frena de forma suave','Que la velocidad no cambia'],2,'Puede estar parado o moverse en línea recta con rapidez constante.'],
['intermedio',r`¿Qué representa el área bajo la gráfica de $a(t)$?`,['El desplazamiento','El cambio de velocidad','La aceleración media'],1,r`$\int a\,\dd t=\Delta v$. El desplazamiento es el área bajo $v(t)$.`],
['intermedio',r`La gráfica de $x(t)$ se curva hacia abajo en un tramo. ¿Qué se sabe seguro en él?`,['Que la aceleración es negativa','Que la velocidad es negativa','Que el cuerpo retrocede'],0,'La curvatura es la derivada segunda. El cuerpo puede seguir avanzando mientras frena.'],
['intermedio','Un coche toma una rotonda a 30 km/h constantes. ¿Tiene aceleración?',['No, porque la rapidez no cambia','Solo al entrar y al salir','Sí, porque cambia la dirección de la velocidad'],2,'La aceleración es la derivada del vector velocidad, no de su módulo.'],
['carrera',r`Se conoce $a(x)$ y se busca $v(x)$. ¿Qué expresión conviene usar?`,[r`$a=v\,\dd v/\dd x$`,r`$a=\dd v/\dd t$`,r`$a=v/t$`],0,'Elimina el tiempo y deja una ecuación que se integra directamente en la posición.'],
['carrera',r`Un cuerpo frena solo con $a=-k\,v$. ¿Qué predice este modelo?`,['Que se detiene en un tiempo finito','Que recorre una distancia finita en un tiempo infinito','Que recorre una distancia infinita'],1,r`$v=v_0e^{-kt}$ nunca llega a cero, pero la distancia tiende a $v_0/k$.`],
['carrera','¿Qué unidades tiene la derivada de la aceleración respecto al tiempo?',[r`$\mathrm{m^2/s^3}$`,r`$\mathrm{m/s}$`,r`$\mathrm{m/s^3}$`],2,r`Se divide $\mathrm{m/s^2}$ entre segundos una vez más.`]],
resumen:['La aceleración mide el cambio de la velocidad, en valor o en dirección.','La rapidez aumenta si velocidad y aceleración tienen el mismo sentido y disminuye si son contrarias.',r`$a=\dd v/\dd t=\dd^2x/\dd t^2$. El área bajo $a(t)$ es $\Delta v$.`,r`Si la aceleración depende de la posición, $a=v\,\dd v/\dd x$ permite integrar sin el tiempo.`],
fuentes:[['OpenStax · Física universitaria, 3.3 Aceleración media e instantánea',OS+'3-3-aceleracion-media-e-instantanea'],['OpenStax · Física universitaria, 4.2 Vector de aceleración',OS+'4-2-vector-de-aceleracion'],FEYNMAN,['Wikipedia · Aceleración',wiki('Aceleraci%C3%B3n')]]
})

ampliar('F02.04',{
minutos:65,
pregunta:'Un niño cruza de repente. Vas a 50 km/h. ¿Te da tiempo a parar?',
clave:r`Con velocidad constante, la posición crece en línea recta. Con aceleración constante, la velocidad crece en línea recta y la posición, con el cuadrado del tiempo. Por eso doblar la velocidad multiplica por cuatro la distancia de frenado.`,
objetivos:['Reconocer los dos movimientos en sus gráficas.',r`Deducir las ecuaciones de la aceleración constante y saber cuándo valen.`,'Calcular distancias de detención con tiempo de reacción.','Plantear encuentros y persecuciones entre dos móviles.'],
requiere:['F02.03'],
abre:['F02.05','F02.06','F03.01'],
matematicas:[
{t:'Área de un trapecio',p:[r`Bajo una recta que va de $v_0$ a $v$ en un tiempo $t$ hay un trapecio. Su área es la media de los dos lados por el ancho: $\frac{v_0+v}{2}\,t$. Es el rectángulo $v_0t$ más el triángulo $\frac12(v-v_0)t$.`]},
{nivel:'intermedio',t:'Ecuación de segundo grado',p:[r`Las soluciones de $At^2+Bt+C=0$ son $t=\frac{-B\pm\sqrt{B^2-4AC}}{2A}$. El radicando, llamado **discriminante**, tiene significado físico: si es negativo, los móviles no se encuentran nunca; si es cero, se tocan una vez.`]}],
niveles:{
base:[
{t:'Velocidad constante',p:[
r`En el **movimiento rectilíneo uniforme** la velocidad no cambia. En tiempos iguales se recorren distancias iguales:`,
{f:r`x=x_0+v\,t`},
r`La letra $x_0$ es la posición de partida. La gráfica de $x$ frente a $t$ es una recta y su pendiente es la velocidad.`]},
{t:'Aceleración constante',p:[
r`En el **movimiento rectilíneo uniformemente acelerado** la velocidad cambia lo mismo cada segundo:`,
{f:r`v=v_0+a\,t\qquad\qquad x=x_0+v_0\,t+\tfrac12\,a\,t^2`},
r`Si un cuerpo sale del reposo con $a=2\ud{m/s^2}$, sus velocidades al cabo de 1, 2 y 3 segundos son 2, 4 y 6 m/s. Las distancias son 1, 4 y 9 m. La velocidad crece como $t$ y la distancia como $t^2$.`,
{figura:grafica({x:[0,5],y:[0,26],ejeX:'t (s)',ejeY:'x (m), v (m/s)',titulo:'Posición y velocidad de un cuerpo que sale del reposo con aceleración de 2 metros por segundo al cuadrado',series:[{f:t=>t*t,nombre:'posición, $x=t^2$'},{f:t=>2*t,nombre:'velocidad, $v=2t$'}],marcas:[1,2,3,4].map(t=>({x:t,y:t*t,color:'var(--c1)'}))}),pie:'La velocidad es una recta y la posición, una parábola.'}]},
{t:'Frenar',p:[r`Al frenar, la aceleración tiene signo contrario a la velocidad. Las ecuaciones son las mismas. A 50 km/h, que son $13,9\ud{m/s}$, y con una frenada de $7\ud{m/s^2}$, se tarda $13,9/7=2\ud{s}$ en parar.`]}],
intermedio:[
{t:'De dónde salen las ecuaciones',p:[
r`La velocidad es una recta, así que el desplazamiento es el área de un trapecio: $\Delta x=\frac{v_0+v}{2}\,t$. Al sustituir $v=v_0+at$ sale la ecuación de la posición. Si en su lugar se elimina el tiempo con $t=(v-v_0)/a$, queda una tercera ecuación muy útil:`,
{f:r`v^2=v_0^2+2a\,\Delta x`},
r`Se usa cuando el problema no da el tiempo ni lo pide. No es una ley nueva: contiene la misma información que las otras dos.`]},
{t:'Distancia de detención',p:[
r`Entre ver el peligro y pisar el freno pasa un **tiempo de reacción** $t_r$, de alrededor de un segundo. En ese tiempo el coche sigue a velocidad constante. Después frena hasta $v=0$. La distancia total es`,
{f:r`d=v_0\,t_r+\frac{v_0^2}{2\,|a|}`},
{tabla:{cab:['Velocidad','Reacción (1 s)','Frenada (7 m/s²)','Total'],filas:[['30 km/h','8,3 m','5,0 m','13,3 m'],['50 km/h','13,9 m','13,8 m','27,7 m'],['100 km/h','27,8 m','55,1 m','82,9 m'],['120 km/h','33,3 m','79,4 m','112,7 m']],pie:'Con suelo seco y buenos frenos. Con lluvia, la frenada se alarga mucho.'}},
r`El primer término crece con la velocidad y el segundo, con su cuadrado. De 50 a 100 km/h la frenada se multiplica por cuatro.`]},
{t:'Dos móviles',p:[
r`Se escribe la posición de cada uno con **el mismo origen y el mismo reloj** y se igualan. Si el segundo sale $\Delta t$ más tarde, en su ecuación va $t-\Delta t$. Encontrarse es estar en el mismo sitio, no llevar la misma velocidad.`]}],
carrera:[
{t:'La solución general de una aceleración constante',p:[
r`La ecuación $\ddot x=a$ es diferencial de segundo orden. Al integrar dos veces aparecen dos constantes, que se fijan con las condiciones iniciales $x(0)=x_0$ y $\dot x(0)=v_0$. Hacen falta exactamente dos: conocer la posición y la velocidad en un instante determina todo el movimiento.`,
r`En forma vectorial, $\vec r=\vec r_0+\vec v_0t+\tfrac12\vec a\,t^2$. El movimiento queda en el plano que forman $\vec v_0$ y $\vec a$. Si son paralelos, es una recta. Si no, una parábola, como en [[F02.06]].`]},
{t:'El trayecto más rápido entre dos paradas',p:[
r`Un tren acelera como mucho con $a$ y frena como mucho con $b$. Para ir de una estación a otra a distancia $d$ en el menor tiempo posible, debe acelerar al máximo y luego frenar al máximo, sin tramo intermedio. La velocidad punta cumple $\frac{v_p^2}{2a}+\frac{v_p^2}{2b}=d$, y el tiempo es`,
{f:r`t_{\min}=\frac{v_p}{a}+\frac{v_p}{b}=\sqrt{2d\left(\frac1a+\frac1b\right)}`},
r`Se ve en la gráfica de $v(t)$: el área es siempre $d$ y el triángulo más alto posible es el más estrecho. Si hay un límite de velocidad menor que $v_p$, aparece un tramo a velocidad constante.`]},
{t:'Hasta dónde vale el modelo',p:[
r`Con $a=9,81\ud{m/s^2}$ constante, la fórmula $v=at$ alcanzaría la velocidad de la luz en algo menos de un año. No ocurre. Para velocidades próximas a $c$ hay que usar la relatividad: con aceleración propia constante, $v=at/\sqrt{1+(at/c)^2}$, que nunca llega a $c$. A las velocidades cotidianas las dos expresiones no se distinguen. Se deduce en [[F12.06]].`]}]},
formulas:[
{n:'Velocidad constante',f:r`x=x_0+v\,t`,d:r`Vale solo si $a=0$.`},
{n:'Aceleración constante',f:r`v=v_0+a\,t\qquad x=x_0+v_0\,t+\tfrac12\,a\,t^2`,d:r`$x_0$ y $v_0$ son los valores en $t=0$. Todas las magnitudes llevan signo.`},
{n:'Sin el tiempo',f:r`v^2=v_0^2+2a\,(x-x_0)`,d:'También exige aceleración constante. Pierde el signo de la velocidad, que hay que decidir aparte.'},
{n:'Distancia de detención',f:r`d=v_0\,t_r+\frac{v_0^2}{2|a|}`,d:r`$t_r$ es el tiempo de reacción y $|a|$, el valor de la frenada.`}],
ejemplo:{t:'Persecución con retraso',p:[
r`Un coche pasa a 50 km/h constantes junto a una patrulla parada. La patrulla arranca 2 s después con una aceleración de $3\ud{m/s^2}$. ¿Cuándo y dónde lo alcanza?`,
{pasos:[
['Referencia',r`Origen en la patrulla. El reloj, $t$, se pone en marcha cuando arranca ella. En ese momento el coche ya lleva 2 s de ventaja.`],
['Ecuaciones',r`Coche: $x_c=13,89\,(t+2)$. Patrulla: $x_p=\tfrac12\cdot3\,t^2$.`],
['Igualar',r`$1,5t^2-13,89t-27,78=0$. Las soluciones son $t=10,95\ud{s}$ y $t=-1,69\ud{s}$. La negativa es anterior a la salida y se descarta.`],
['Lugar y velocidad',r`$x_p=1,5\cdot10,95^2=180\ud{m}$. La patrulla lleva $v=3\cdot10,95=32,9\ud{m/s}$.`]]},
{figura:grafica({x:[0,13],y:[0,260],ejeX:'t (s)',ejeY:'x (m)',titulo:'Posición del coche y de la patrulla frente al tiempo, que se cruzan a los 10,95 segundos',series:[{f:t=>13.889*(t+2),nombre:'coche'},{f:t=>1.5*t*t,nombre:'patrulla'}],marcas:[{x:10.95,y:180,texto:'encuentro'}]}),pie:'El encuentro es el punto en que se cortan las dos curvas.'}],
fin:[r`Comprobación: el coche ha recorrido $13,89\cdot12,95=180\ud{m}$, lo mismo. La patrulla llega a 118 km/h, más del doble que el coche. Para alcanzarlo tiene que ir más rápido que él, no igual.`],
comprueba:[['v=50[km/h]; (v+sqrt(v^2+4*1.5[m/s^2]*v*2[s]))/(3[m/s^2])',10.95,'s'],['1.5[m/s^2]*(10.95[s])^2',180,'m'],['3[m/s^2]*10.95[s]',32.9,'m/s'],['50[km/h]*(10.95[s]+2[s])',180,'m'],['3[m/s^2]*10.95[s]',118,'km/h'],
['50[km/h]*1[s]+(50[km/h])^2/(2*7[m/s^2])',27.7,'m'],['30[km/h]*1[s]+(30[km/h])^2/(2*7[m/s^2])',13.3,'m'],['120[km/h]*1[s]+(120[km/h])^2/(2*7[m/s^2])',112.7,'m']]},
ejercicios:[
{nivel:'base',p:'Un tren circula a 90 km/h constantes. ¿Cuántos metros recorre en 4 minutos?',calc:'90[km/h]*4[min]',r:6000,u:'m',pista:'Pasa la velocidad a m/s y el tiempo a segundos.',sol:r`$25\ud{m/s}\cdot240\ud{s}=6000\ud{m}$.`},
{nivel:'base',p:r`Un coche sale del reposo con una aceleración de $2,5\ud{m/s^2}$. ¿Cuánto recorre en 6 s?`,calc:'0.5*2.5[m/s^2]*(6[s])^2',r:45,u:'m',pista:r`Con $v_0=0$, $x=\frac12at^2$.`,sol:r`$x=\tfrac12\cdot2,5\cdot6^2=45\ud{m}$.`},
{nivel:'intermedio',p:r`Un coche va a 100 km/h. El conductor tarda 1 s en reaccionar y frena a $7\ud{m/s^2}$. ¿Qué distancia total necesita para detenerse?`,calc:'100[km/h]*1[s]+(100[km/h])^2/(2*7[m/s^2])',r:82.9,u:'m',pista:'Suma la distancia de reacción y la de frenada.',sol:r`$v_0=27,8\ud{m/s}$. Reacción: $27,8\ud{m}$. Frenada: $27,8^2/14=55,1\ud{m}$. Total: $82,9\ud{m}$, casi un campo de fútbol.`},
{nivel:'intermedio',p:'Un avión necesita 80 m/s para despegar y dispone de 2000 m de pista. ¿Qué aceleración constante mínima necesita?',calc:'(80[m/s])^2/(2*2000[m])',r:1.6,u:'m/s^2',pista:'No conoces el tiempo ni te lo piden.',sol:r`$a=\frac{v^2}{2\,\Delta x}=\frac{6400}{4000}=1,6\ud{m/s^2}$. Tarda $80/1,6=50\ud{s}$.`},
{nivel:'carrera',p:r`Un metro acelera como máximo a $1,2\ud{m/s^2}$ y frena como máximo a $1,0\ud{m/s^2}$. ¿Cuál es el menor tiempo entre dos estaciones a 1200 m, si no hay límite de velocidad?`,calc:'sqrt(2*1200[m]*(1/1.2[m/s^2]+1/1.0[m/s^2]))',r:66.3,u:'s',pista:'Acelera al máximo y después frena al máximo.',sol:r`$t=\sqrt{2\cdot1200\left(\frac1{1,2}+\frac1{1,0}\right)}=\sqrt{4400}=66,3\ud{s}$. La velocidad punta sería de $36,2\ud{m/s}$. Con un límite real menor, tardaría más.`},
{nivel:'carrera',p:'Circulas a 30 m/s y ves, 40 m por delante, un camión que va a 20 m/s constantes. ¿Qué desaceleración constante mínima evita el choque?',calc:'(30[m/s]-20[m/s])^2/(2*40[m])',r:1.25,u:'m/s^2',pista:'Usa la velocidad relativa. En el caso límite, llegas a su altura con la misma velocidad.',sol:[r`Respecto al camión, te acercas a $10\ud{m/s}$ y tienes que anular esa velocidad en 40 m: $a=\frac{10^2}{2\cdot40}=1,25\ud{m/s^2}$.`,r`Equivale a pedir que el discriminante de $\tfrac12at^2-10t+40=0$ sea cero.`]}],
errores:[
['Usar las ecuaciones cuando la aceleración cambia','Si hay varios tramos, se aplica cada juego de ecuaciones a un tramo. La velocidad final de uno es la inicial del siguiente.'],
['Mezclar km/h con m/s²',r`Al sustituir 50 en vez de 13,9 en $v^2/(2a)$, el resultado sale 13 veces mayor.`],
['Igualar velocidades para buscar un encuentro','Dos móviles se encuentran cuando coinciden sus posiciones. Cuando coinciden sus velocidades, la distancia entre ellos es máxima o mínima.']],
test:[
['base',r`¿Qué forma tiene la gráfica de $x$ frente a $t$ en un movimiento con aceleración constante no nula?`,['Una recta inclinada','Una parábola','Una recta horizontal'],1,r`La posición depende de $t^2$.`],
['base',r`Un cuerpo sale del reposo con aceleración constante y recorre 3 m en el primer segundo. ¿Cuánto ha recorrido en total a los 2 s?`,['12 m','6 m','9 m'],0,'La distancia crece con el cuadrado del tiempo: el doble de tiempo, cuatro veces más.'],
['base','En un movimiento rectilíneo uniforme, ¿cuánto vale la aceleración?',['Es igual a la velocidad','Es constante y positiva','Cero'],2,'La velocidad no cambia.'],
['intermedio','Doblas la velocidad con la que circulas. ¿Por cuánto se multiplica la distancia de frenado, sin contar la reacción?',['Por dos','Por cuatro','Por ocho'],1,r`$d=v_0^2/(2|a|)$.`],
['intermedio',r`¿Qué ecuación conviene si se conocen $v_0$, $a$ y $\Delta x$ y se busca $v$?`,[r`$v^2=v_0^2+2a\Delta x$`,r`$v=v_0+at$`,r`$x=x_0+vt$`],0,'Es la única que no contiene el tiempo.'],
['intermedio','Una moto parada sale detrás de un coche a velocidad constante. ¿Cuándo es máxima la distancia entre ambos?',['Cuando la moto arranca','Cuando la moto alcanza al coche','Cuando llevan la misma velocidad'],2,'Hasta entonces el coche va más rápido y se aleja. Después, la moto recorta.'],
['carrera',r`¿Cuántas condiciones iniciales hacen falta para fijar una solución de $\ddot x=a$?`,['Dos','Una','Tres'],0,'La ecuación es de segundo orden. Se dan la posición y la velocidad en un instante.'],
['carrera',r`Un cuerpo tiene aceleración constante $\vec a$ y velocidad inicial $\vec v_0$ no paralela a ella. ¿Por dónde se mueve?`,['Por una recta','Por una parábola contenida en un plano','Por una hélice'],1,r`$\vec r-\vec r_0$ es siempre una combinación de $\vec v_0$ y $\vec a$.`],
['carrera',r`En el trayecto de tiempo mínimo entre dos paradas sin límite de velocidad, ¿qué forma tiene $v(t)$?`,['Un trapecio','Un rectángulo','Un triángulo'],2,'Se acelera al máximo hasta la velocidad punta y se frena al máximo. El trapecio aparece si hay límite de velocidad.']],
resumen:[r`Velocidad constante: $x=x_0+vt$.`,r`Aceleración constante: $v=v_0+at$, $x=x_0+v_0t+\frac12at^2$ y $v^2=v_0^2+2a\Delta x$.`,'La distancia de frenado crece con el cuadrado de la velocidad.','Para un encuentro se igualan posiciones, con un origen y un reloj comunes.'],
fuentes:[['OpenStax · Física universitaria, 3.4 Movimiento con aceleración constante',OS+'3-4-movimiento-con-aceleracion-constante'],['MIT OpenCourseWare · 8.01SC Mecánica clásica, semana 1: cinemática (inglés)','https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/week-1-kinematics/'],['Wikipedia · Distancia de frenado',wiki('Distancia_de_frenado')]]
})

ampliar('F02.05',{
minutos:60,
pregunta:'¿Por qué un martillo y una pluma caen a la vez en la Luna y aquí no?',
clave:r`Cerca del suelo y sin aire, todos los cuerpos caen con la misma aceleración, $g\approx9,81\ud{m/s^2}$, tengan la masa que tengan. Subir y bajar es un solo movimiento con aceleración constante hacia abajo. El aire es lo que distingue a la pluma del martillo.`,
objetivos:['Calcular tiempos, alturas y velocidades en caídas y lanzamientos verticales.','Elegir ejes y signos y mantenerlos en todo el problema.','Decidir cuándo se puede despreciar el aire.','Deducir la velocidad límite con rozamiento cuadrático.'],
requiere:['F02.04'],
abre:['F02.06','F03.03','F03.10'],
matematicas:[
{t:'Raíz cuadrada para despejar el tiempo',p:[r`De $h=\tfrac12gt^2$ se despeja $t^2=2h/g$ y después $t=\sqrt{2h/g}$. Como $t$ crece con la raíz de $h$, caer desde el cuádruple de altura dura solo el doble.`]},
{nivel:'carrera',t:'Tangente hiperbólica',p:[
r`Es la función $\tanh u=\frac{e^u-e^{-u}}{e^u+e^{-u}}$. Vale cero en $u=0$, al principio crece como $u$ y se acerca a 1 sin pasarlo. Describe bien algo que arranca libre y acaba en un límite.`,
r`Aparece aquí porque $\int\frac{\dd w}{1-w^2}=\operatorname{artanh}w$. También se usa que $\int\tanh u\,\dd u=\ln\cosh u$, con $\cosh u=\frac{e^u+e^{-u}}2$.`]}],
niveles:{
base:[
{t:'Todos caen igual',p:[
r`Deja caer a la vez una moneda y una bola de papel bien apretada: llegan casi juntas. Si estiras el papel, tarda más. La diferencia la pone el aire, no el peso.`,
r`Sin aire, todos los cuerpos caen con la misma aceleración, que se llama $g$. En la superficie de la Tierra vale unos $9,81\ud{m/s^2}$. En la Luna, unos $1,62\ud{m/s^2}$. Allí un astronauta del Apolo 15 soltó un martillo y una pluma en 1971 y cayeron a la par.`]},
{t:'Soltar un cuerpo',p:[
r`Si se suelta desde el reposo, a los $t$ segundos lleva una velocidad $v=g\,t$ y ha bajado $h=\tfrac12\,g\,t^2$.`,
{tabla:{cab:['Tiempo','Velocidad','Distancia caída'],filas:[['1 s','9,8 m/s','4,9 m'],['2 s','19,6 m/s','19,6 m'],['3 s','29,4 m/s','44,1 m']]}},
r`Para la velocidad al llegar al suelo desde una altura $h$ no hace falta el tiempo: $v=\sqrt{2gh}$. Desde 5 m son $9,9\ud{m/s}$, casi 36 km/h.`]}],
intermedio:[
{t:'Lanzar hacia arriba',p:[
r`Toma el eje $y$ hacia arriba, con el origen en el suelo. La gravedad apunta hacia abajo, de modo que $a=-g$ **durante todo el vuelo**, también al subir y en el punto más alto:`,
{f:r`v=v_0-g\,t\qquad\qquad y=y_0+v_0\,t-\tfrac12\,g\,t^2`},
r`En lo más alto $v=0$. De ahí salen el tiempo de subida, $t_s=v_0/g$, y la altura ganada, $h=v_0^2/(2g)$.`,
{figura:grafica({x:[0,3.6],y:[-24,26],ejeX:'t (s)',ejeY:'y (m), v (m/s)',titulo:'Altura y velocidad de una pelota lanzada hacia arriba a 12 metros por segundo desde 15 metros',series:[{puntos:Array.from({length:60},(_,i)=>{const t=3.357*i/59;return [t,15+12*t-4.905*t*t]}),nombre:'altura'},{puntos:[[0,12],[3.357,12-9.81*3.357]],nombre:'velocidad'}],marcas:[{x:12/9.81,y:22.34,texto:'punto más alto'}]}),pie:'La velocidad es una recta sin saltos. Cruza el cero en el punto más alto con la misma pendiente que en el resto.'}]},
{t:'La simetría de la subida y la bajada',p:[
r`Al pasar por una misma altura, el cuerpo lleva la misma rapidez subiendo que bajando. Se ve en $v^2=v_0^2-2g(y-y_0)$: a cada altura le corresponde un solo valor de $v^2$, con dos signos posibles. Si vuelve al punto de partida, tarda lo mismo en subir que en bajar.`,
r`Con aire no hay simetría. Baja más despacio de lo que subió, porque ha perdido energía.`]}],
carrera:[
{t:'Caída con rozamiento cuadrático',p:[
r`Para un cuerpo de tamaño corriente en el aire, la fuerza de arrastre es proporcional a $v^2$. Con el eje hacia abajo:`,
{f:r`\frac{\dd v}{\dd t}=g\left(1-\frac{v^2}{v_L^2}\right)\qquad v_L=\sqrt{\frac{2mg}{\rho\,C_D\,A}}`},
r`Aquí $\rho$ es la densidad del aire, $A$ el área frontal y $C_D$ un coeficiente sin unidades que depende de la forma. Cuando $v=v_L$, la aceleración es cero: es la **velocidad límite**. Al separar variables desde el reposo:`,
{f:r`v(t)=v_L\tanh\frac{g\,t}{v_L}\qquad\qquad y(t)=\frac{v_L^2}{g}\ln\cosh\frac{g\,t}{v_L}`},
r`Si $t\ll v_L/g$, queda $v\approx gt$, la caída libre. Si $t\gg v_L/g$, $v\approx v_L$. El tiempo característico es $v_L/g$: unos 5,6 s para un paracaidista con $v_L=55\ud{m/s}$.`,
{figura:grafica({x:[0,20],y:[0,100],ejeX:'t (s)',ejeY:'v (m/s)',titulo:'Velocidad de caída con aire y sin aire',series:[{f:t=>55*Math.tanh(9.81*t/55),nombre:'con aire, $v_L=55\\ud{m/s}$'},{f:t=>9.81*t,nombre:'sin aire',raya:true},{f:()=>55,nombre:'velocidad límite',color:'var(--gris)',raya:true}]}),pie:'Al principio las dos curvas van juntas. A los 5 s ya se han separado.'},
r`El valor de $v_L$ contiene la masa. Por eso la pluma, con poca masa y mucha superficie, llega enseguida a una velocidad límite pequeña.`]},
{t:'g no es una constante universal',p:[
r`A nivel del mar, $g$ va de unos $9,780\ud{m/s^2}$ en el ecuador a $9,832\ud{m/s^2}$ en los polos, por la rotación y el achatamiento de la Tierra. El valor normalizado es $9,80665\ud{m/s^2}$. Con la altura $h$ disminuye como`,
{f:r`g(h)=g_0\left(\frac{R}{R+h}\right)^2\approx g_0\left(1-\frac{2h}{R}\right)`},
r`Con $R=6371\ud{km}$, a 10 km de altura baja un 0,3 %. En casi todos los problemas de caída, el aire importa mucho más que ese cambio. El origen de $g$ está en la gravitación, en [[F03.10]].`]}]},
formulas:[
{n:'Caída desde el reposo',f:r`v=g\,t\qquad h=\tfrac12\,g\,t^2\qquad v=\sqrt{2gh}`,d:'Eje hacia abajo. Sin aire y con alturas pequeñas frente al radio de la Tierra.'},
{n:'Lanzamiento vertical',f:r`y=y_0+v_0\,t-\tfrac12\,g\,t^2`,d:r`Eje hacia arriba. $v_0$ es positiva si se lanza hacia arriba. Una sola ecuación sirve para subir y para bajar.`},
{n:'Altura máxima',f:r`h_{\max}=y_0+\frac{v_0^2}{2g}`,d:r`Se alcanza en $t=v_0/g$.`},
{n:'Velocidad límite',f:r`v_L=\sqrt{\frac{2mg}{\rho\,C_D\,A}}`,d:'En m/s. Para arrastre proporcional al cuadrado de la velocidad.'}],
ejemplo:{t:'Una pelota desde un balcón',p:[
r`Desde un balcón a 15 m de altura se lanza una pelota hacia arriba a $12\ud{m/s}$. ¿Hasta dónde sube, cuándo llega al suelo y con qué velocidad?`,
{pasos:[
['Ejes',r`Origen en el suelo y eje hacia arriba: $y_0=15\ud{m}$, $v_0=+12\ud{m/s}$, $a=-9,81\ud{m/s^2}$.`],
['Altura máxima',r`$h=15+\frac{12^2}{2\cdot9,81}=15+7,34=22,3\ud{m}$.`],
['Tiempo hasta el suelo',r`Se pone $y=0$: $0=15+12t-4,905t^2$. La solución positiva es $t=\frac{12+\sqrt{144+294,3}}{9,81}=3,36\ud{s}$.`],
['Velocidad de llegada',r`$v=12-9,81\cdot3,36=-20,9\ud{m/s}$. El signo indica que baja.`]]}],
fin:[r`Comprobación con otra ecuación: $\sqrt{12^2+2\cdot9,81\cdot15}=20,9\ud{m/s}$. No hace falta partir el problema en subida y bajada. Si la lanzaras hacia abajo a $12\ud{m/s}$, llegaría con la misma rapidez, aunque antes.`],
comprueba:[['15[m]+(12[m/s])^2/(2*g)',22.3,'m'],['(12[m/s]+sqrt((12[m/s])^2+2*g*15[m]))/g',3.36,'s'],['12[m/s]-g*3.357[s]',-20.9,'m/s'],['55[m/s]/g',5.6,'s'],['2*10[km]/(6371[km])',0.314,'%']]},
ejercicios:[
{nivel:'base',p:'Se suelta una maceta desde 20 m de altura. ¿Cuánto tarda en llegar al suelo, sin contar el aire?',calc:'sqrt(2*20[m]/g)',r:2.02,u:'s',pista:r`Despeja $t$ de $h=\frac12gt^2$.`,sol:r`$t=\sqrt{2\cdot20/9,81}=2,02\ud{s}$.`},
{nivel:'base',p:'Una piedra tarda 2,5 s en llegar al fondo de un pozo. ¿Qué profundidad tiene, sin contar lo que tarda el sonido?',calc:'0.5*g*(2.5[s])^2',r:30.7,u:'m',pista:'Sale del reposo.',sol:r`$h=\tfrac12\cdot9,81\cdot2,5^2=30,7\ud{m}$.`},
{nivel:'intermedio',p:'¿Con qué velocidad hay que lanzar unas llaves hacia arriba para que lleguen justo a una ventana 5 m más alta?',calc:'sqrt(2*g*5[m])',r:9.9,u:'m/s',pista:'Justo al llegar, la velocidad es cero.',sol:r`$v_0=\sqrt{2gh}=\sqrt{2\cdot9,81\cdot5}=9,9\ud{m/s}$.`},
{nivel:'intermedio',p:'Sueltas una piedra en un pozo y oyes el golpe 3 s después. El sonido viaja a 340 m/s. ¿Qué profundidad tiene el pozo?',calc:'c=340[m/s]; t=(sqrt(c^2+2*g*c*3[s])-c)/g; 0.5*g*t^2',r:40.7,u:'m',pista:r`Los 3 s son la caída más la subida del sonido: $\frac12gt^2=340\,(3-t)$.`,sol:[r`$4,905t^2+340t-1020=0$ da $t=2,88\ud{s}$ de caída.`,r`La profundidad es $4,905\cdot2,88^2=40,7\ud{m}$. Sin contar el sonido habrías dicho 44,1 m.`]},
{nivel:'carrera',p:r`Un paracaidista tiene una velocidad límite de $55\ud{m/s}$ antes de abrir el paracaídas. ¿Qué velocidad lleva a los 5 s de saltar, con rozamiento cuadrático?`,calc:'55[m/s]*tanh(g*5[s]/55[m/s])',r:39.2,u:'m/s',pista:r`$v=v_L\tanh(gt/v_L)$.`,sol:r`$gt/v_L=49,05/55=0,892$ y $\tanh0,892=0,712$. Entonces $v=39,2\ud{m/s}$, frente a los $49,1\ud{m/s}$ de la caída libre.`},
{nivel:'carrera',p:'¿Cuántos metros ha bajado ese paracaidista en los mismos 5 s?',calc:'(55[m/s])^2/g*ln(cosh(g*5[s]/55[m/s]))',r:109,u:'m',pista:r`$y=\frac{v_L^2}{g}\ln\cosh\frac{gt}{v_L}$.`,sol:r`$\frac{55^2}{9,81}=308\ud{m}$ y $\ln\cosh0,892=0,354$. El producto es $109\ud{m}$. Sin aire serían 123 m.`}],
errores:[
['Poner aceleración cero en el punto más alto','Lo que se anula ahí es la velocidad. La aceleración es la misma en todo el vuelo.'],
['Cambiar el signo de g al empezar a bajar','El signo depende del eje elegido, no del sentido en que se mueve el cuerpo. Se elige una vez y se mantiene.'],
['Decir que los cuerpos pesados caen más deprisa','Su peso es mayor y su masa también, en la misma proporción. En el aire puede haber diferencias, pero las causa el rozamiento.']],
test:[
['base','Se sueltan a la vez una bola de 1 kg y otra de 5 kg, sin aire. ¿Cuál llega antes al suelo?',['La de 5 kg','Llegan a la vez','La de 1 kg'],1,'La aceleración de la gravedad no depende de la masa.'],
['base','Un cuerpo en caída libre desde el reposo tarda 1 s en caer desde cierta altura. ¿Desde qué altura tardaría 2 s?',['Desde el doble','Desde el triple','Desde el cuádruple'],2,'La altura crece con el cuadrado del tiempo.'],
['base','¿Qué velocidad gana cada segundo un cuerpo que cae sin aire?',['9,81 m/s','4,9 m/s','Cada vez más'],0,'Ese es el significado de la aceleración. Los 4,9 m son la distancia del primer segundo.'],
['intermedio','Una pelota lanzada hacia arriba está en su punto más alto. ¿Cuánto valen su velocidad y su aceleración?',['Las dos son cero',r`Velocidad cero y aceleración $g$ hacia abajo`,'Velocidad y aceleración hacia abajo'],1,'Si también la aceleración fuera cero, la pelota se quedaría quieta en el aire.'],
['intermedio','Lanzas dos piedras desde un acantilado con la misma rapidez, una hacia arriba y otra hacia abajo. ¿Cuál llega al agua con más rapidez, sin aire?',['Llegan con la misma','La lanzada hacia abajo','La lanzada hacia arriba'],0,'La que sube vuelve a pasar por el punto de partida con la rapidez inicial, ya hacia abajo.'],
['intermedio','Doblas la velocidad con la que lanzas una pelota hacia arriba. ¿Cuánto más sube?',['El doble',r`$\sqrt2$ veces más`,'Cuatro veces más'],2,r`$h=v_0^2/(2g)$.`],
['carrera',r`En la caída con arrastre cuadrático, ¿cuánto vale la aceleración cuando $v=v_L/2$?`,[r`$\tfrac12g$`,r`$\tfrac34g$`,r`$\tfrac14g$`],1,r`$a=g\,(1-v^2/v_L^2)=g\,(1-\tfrac14)$.`],
['carrera','Dos esferas del mismo tamaño y la misma superficie, una con cuatro veces más masa. ¿Qué relación hay entre sus velocidades límite?',['Son iguales','La pesada, cuatro veces mayor','La pesada, el doble'],2,r`$v_L$ es proporcional a $\sqrt m$ si no cambian $A$ ni $C_D$.`],
['carrera',r`¿Dónde es mayor $g$ a nivel del mar?`,['En los polos','En el ecuador','Es igual en todas partes'],0,'En los polos no hay efecto de la rotación y la superficie está más cerca del centro de la Tierra.']],
resumen:[r`Sin aire, todos los cuerpos caen con aceleración $g\approx9,81\ud{m/s^2}$.`,r`Subida y bajada son un único movimiento: $y=y_0+v_0t-\frac12gt^2$.`,'En el punto más alto se anula la velocidad, no la aceleración.',r`Con arrastre cuadrático la velocidad tiende a $v_L$ en un tiempo del orden de $v_L/g$.`],
fuentes:[['OpenStax · Física universitaria, 3.5 Caída libre',OS+'3-5-caida-libre'],['Wikipedia · Velocidad terminal',wiki('Velocidad_terminal')],['Wikipedia · Intensidad del campo gravitatorio',wiki('Intensidad_del_campo_gravitatorio')]]
})

ampliar('F02.06',{
minutos:70,
pregunta:'¿Con qué ángulo hay que lanzar para llegar más lejos? La respuesta no siempre es 45°.',
clave:r`Un tiro parabólico son dos movimientos a la vez que no se estorban: uno horizontal con velocidad constante y otro vertical con aceleración $-g$. Solo comparten el tiempo.`,
objetivos:['Separar un lanzamiento en sus componentes horizontal y vertical.','Calcular alcance, altura máxima y tiempo de vuelo.','Obtener la ecuación de la trayectoria y usarla para saber si se salva un obstáculo.','Encontrar el ángulo óptimo desde una altura y valorar el efecto del aire.'],
requiere:['F02.04','F02.05'],
abre:['F02.08','F03.03'],
matematicas:[
{t:'Componentes de una velocidad inclinada',p:[r`Una velocidad de módulo $v_0$ que forma un ángulo $\theta$ con la horizontal es la hipotenusa de un triángulo rectángulo. Sus catetos son $v_{0x}=v_0\cos\theta$ y $v_{0y}=v_0\sen\theta$. A 30°, $\cos\theta=0,866$ y $\sen\theta=0,5$.`]},
{nivel:'intermedio',t:'Seno del ángulo doble',p:[r`La identidad $2\sen\theta\cos\theta=\sen2\theta$ junta dos funciones en una. El seno llega a su máximo, 1, en 90°. Por eso $\sen2\theta$ es máximo cuando $\theta=45^\circ$. Además $\sen(180^\circ-\alpha)=\sen\alpha$, y de ahí que $\theta$ y $90^\circ-\theta$ den el mismo valor.`]},
{nivel:'carrera',t:'Envolvente de una familia de curvas',p:[r`Si para cada valor de un parámetro hay una curva, la envolvente es la línea que las toca a todas y separa los puntos alcanzables de los inalcanzables. Cuando la condición de pasar por un punto es una ecuación de segundo grado en el parámetro, la envolvente es el lugar donde su discriminante vale cero.`]}],
niveles:{
base:[
{t:'Dos movimientos en uno',p:[
'Una bola rueda por una mesa y cae por el borde. En el mismo instante se deja caer otra desde la misma altura. Las dos llegan al suelo a la vez. La primera ha avanzado mientras caía, pero avanzar no retrasa la caída.',
r`En horizontal no hay ninguna fuerza, si no se cuenta el aire, y la velocidad se mantiene. En vertical actúa la gravedad. Para un lanzamiento horizontal a $v_0$ desde una altura $h$:`,
{f:r`x=v_0\,t\qquad\qquad y=h-\tfrac12\,g\,t^2`},
r`El tiempo lo decide la caída: $t=\sqrt{2h/g}$. Con él se calcula lo que avanza, $x=v_0t$.`]},
{t:'Lanzar hacia arriba y hacia delante',p:[
r`Si se lanza con un ángulo, la velocidad inicial se reparte. Una parte, $v_{0x}$, sirve para avanzar y no cambia. La otra, $v_{0y}$, sirve para subir y va disminuyendo hasta anularse en lo más alto. En ese punto el cuerpo **no está parado**: conserva $v_{0x}$.`]}],
intermedio:[
{t:'Las ecuaciones',p:[
r`Con el origen en el punto de lanzamiento y el eje $y$ hacia arriba:`,
{f:r`\begin{aligned}x&=v_0\cos\theta\;t&\qquad v_x&=v_0\cos\theta\\ y&=v_0\sen\theta\;t-\tfrac12\,g\,t^2&v_y&=v_0\sen\theta-g\,t\end{aligned}`},
r`Si cae a la misma altura de la que salió, se pone $y=0$ y se obtienen el tiempo de vuelo y el alcance:`,
{f:r`T=\frac{2v_0\sen\theta}{g}\qquad R=\frac{v_0^2\sen2\theta}{g}\qquad H=\frac{v_0^2\sen^2\theta}{2g}`},
r`El alcance es máximo a 45°. Los ángulos que suman 90° dan el mismo alcance: a 30° la bola va baja y rápida, y a 60°, alta y lenta.`,
{figura:grafica({x:[0,42],y:[0,20],ejeX:'x (m)',ejeY:'y (m)',igual:true,titulo:'Trayectorias a 20 metros por segundo con ángulos de 30, 45, 60 y 75 grados',series:[30,45,60,75].map(a=>{const t=a*Math.PI/180,R=400*Math.sin(2*t)/9.81;return {nombre:a+'°',puntos:Array.from({length:60},(_,i)=>{const x=R*i/59;return [x,x*Math.tan(t)-9.81*x*x/(800*Math.cos(t)**2)]})}})}),pie:'Lanzamientos a 20 m/s sin aire. Los de 30° y 60° caen en el mismo sitio.'}]},
{t:'La trayectoria',p:[
r`Al eliminar el tiempo con $t=x/(v_0\cos\theta)$ sale una parábola:`,
{f:r`y=x\,\tg\theta-\frac{g\,x^2}{2v_0^2\cos^2\theta}`},
r`Sirve para saber a qué altura pasa por un lugar dado, por ejemplo una red o una valla, sin calcular el tiempo.`]}],
carrera:[
{t:'La parábola de seguridad',p:[
r`Fijada $v_0$, ¿qué puntos se pueden alcanzar? Con $1/\cos^2\theta=1+\tg^2\theta$, la trayectoria es una ecuación de segundo grado en $\tg\theta$:`,
{f:r`\frac{g x^2}{2v_0^2}\tg^2\theta-x\,\tg\theta+\left(y+\frac{g x^2}{2v_0^2}\right)=0`},
r`Dentro de la zona alcanzable hay dos ángulos posibles; fuera, ninguno. El borde es donde el discriminante se anula:`,
{f:r`y=\frac{v_0^2}{2g}-\frac{g\,x^2}{2v_0^2}`},
r`Es la **parábola de seguridad**. En el espacio, un paraboloide de revolución.`]},
{t:'Ángulo óptimo desde una altura',p:[
r`Si se lanza desde una altura $h$ sobre el suelo, el punto más lejano está donde la envolvente corta $y=-h$. De ahí salen el alcance máximo y el ángulo que lo consigue:`,
{f:r`R_{\max}=\frac{v_0}{g}\sqrt{v_0^2+2gh}\qquad\qquad\tg\theta_{\text{ópt}}=\frac{v_0}{\sqrt{v_0^2+2gh}}`},
r`El ángulo es menor que 45°. Se acerca a 45° si $v_0^2\gg2gh$, es decir, cuando la altura importa poco. En este óptimo la velocidad de salida y la de llegada son perpendiculares.`]},
{t:'Con aire ya no es una parábola',p:[
r`El arrastre cuadrático actúa en sentido contrario a la velocidad y mezcla las dos componentes:`,
{f:r`\dot v_x=-k\,v\,v_x\qquad \dot v_y=-g-k\,v\,v_y\qquad v=\sqrt{v_x^2+v_y^2}`},
r`Con $k=g/v_L^2$. Las ecuaciones están acopladas y no tienen solución con funciones elementales. Se resuelven por pasos cortos en un ordenador. La trayectoria deja de ser simétrica: cae más vertical de lo que sube, el alcance se reduce y el ángulo óptimo baja de 45°. El laboratorio de esta ficha hace esa cuenta con el método de Runge-Kutta de cuarto orden.`,
r`En una pelota que gira aparece además una fuerza lateral, el efecto Magnus, que aquí no se tiene en cuenta.`]}]},
formulas:[
{n:'Componentes iniciales',f:r`v_{0x}=v_0\cos\theta\qquad v_{0y}=v_0\sen\theta`,d:r`$\theta$ se mide desde la horizontal.`},
{n:'Alcance y altura máxima',f:r`R=\frac{v_0^2\sen2\theta}{g}\qquad H=\frac{v_0^2\sen^2\theta}{2g}`,d:'Sin aire. El alcance vale solo si el punto de caída está a la misma altura que el de lanzamiento.'},
{n:'Trayectoria',f:r`y=x\,\tg\theta-\frac{g\,x^2}{2v_0^2\cos^2\theta}`,d:'Origen en el punto de lanzamiento y eje vertical hacia arriba.'},
{n:'Alcance máximo desde una altura h',f:r`R_{\max}=\frac{v_0}{g}\sqrt{v_0^2+2gh}`,d:r`Se consigue con $\tg\theta=v_0/\sqrt{v_0^2+2gh}$.`}],
ejemplo:{t:'Lanzamiento de peso',p:[
r`Un atleta suelta el peso a 2,1 m del suelo, a $13\ud{m/s}$ y con 40° de inclinación. ¿A qué distancia cae? ¿Cuánto ganaría con el ángulo óptimo?`,
{pasos:[
['Componentes',r`$v_{0x}=13\cos40^\circ=9,96\ud{m/s}$ y $v_{0y}=13\sen40^\circ=8,36\ud{m/s}$.`],
['Tiempo de vuelo',r`Con el origen en el suelo, $0=2,1+8,36\,t-4,905\,t^2$. La solución positiva es $t=1,93\ud{s}$.`],
['Alcance',r`$x=9,96\cdot1,926=19,18\ud{m}$.`],
['Ángulo óptimo',r`$\tg\theta=\frac{13}{\sqrt{169+41,2}}=0,897$, de donde $\theta=41,9^\circ$.`],
['Alcance óptimo',r`$R_{\max}=\frac{13}{9,81}\cdot14,50=19,21\ud{m}$.`]]}],
fin:['Con dos grados de diferencia respecto al óptimo solo se pierden 3 cm. Cerca de un máximo, los cambios pequeños casi no se notan. En cambio, un 1 % más de velocidad añade unos 35 cm. Por eso los lanzadores buscan velocidad antes que ángulo.'],
comprueba:[['13[m/s]*cos(40[°])',9.96,'m/s'],['13[m/s]*sen(40[°])',8.36,'m/s'],['vy=13[m/s]*sen(40[°]); (vy+sqrt(vy^2+2*g*2.1[m]))/g',1.93,'s'],['vy=13[m/s]*sen(40[°]); 13[m/s]*cos(40[°])*(vy+sqrt(vy^2+2*g*2.1[m]))/g',19.18,'m'],['v=13[m/s]; atan(v/sqrt(v^2+2*g*2.1[m]))',41.9,'°'],['v=13[m/s]; v/g*sqrt(v^2+2*g*2.1[m])',19.21,'m'],['v=13[m/s]; w=1.01*v; w/g*sqrt(w^2+2*g*2.1[m])-v/g*sqrt(v^2+2*g*2.1[m])',0.348,'m']]},
ejercicios:[
{nivel:'base',p:r`Una bola sale rodando en horizontal de una mesa de 0,9 m de altura a $2\ud{m/s}$. ¿A qué distancia de la base de la mesa cae?`,calc:'2[m/s]*sqrt(2*0.9[m]/g)',r:0.857,u:'m',pista:'Calcula primero cuánto tarda en caer.',sol:r`$t=\sqrt{2\cdot0,9/9,81}=0,428\ud{s}$ y $x=2\cdot0,428=0,857\ud{m}$.`},
{nivel:'base',p:'Se lanza un balón a 25 m/s con 30° sobre la horizontal. ¿Qué velocidad lleva en el punto más alto, sin aire?',calc:'25[m/s]*cos(30[°])',r:21.7,u:'m/s',pista:'En lo más alto solo se anula la componente vertical.',sol:r`Queda la horizontal: $25\cos30^\circ=21,7\ud{m/s}$.`},
{nivel:'intermedio',p:'Una pelota sale del suelo a 20 m/s con 30° y cae al mismo nivel. ¿Cuál es su alcance, sin aire?',calc:'(20[m/s])^2*sen(60[°])/g',r:35.3,u:'m',pista:r`$R=v_0^2\sen2\theta/g$.`,sol:r`$R=400\cdot\sen60^\circ/9,81=35,3\ud{m}$. Con 60° sale lo mismo.`},
{nivel:'intermedio',p:'Desde el suelo se lanza una pelota a 20 m/s con 45°. ¿A qué altura pasa por un muro situado a 15 m?',calc:'15[m]*tan(45[°])-g*(15[m])^2/(2*(20[m/s]*cos(45[°]))^2)',r:9.48,u:'m',pista:'Usa la ecuación de la trayectoria.',sol:r`$y=15\cdot1-\frac{9,81\cdot225}{2\cdot400\cdot0,5}=15-5,52=9,48\ud{m}$.`},
{nivel:'carrera',p:'Un aspersor lanza agua a 20 m/s en cualquier dirección desde el suelo. ¿Cuál es la mayor altura que puede mojar en una pared vertical a 20 m, sin aire?',calc:'(20[m/s])^2/(2*g)-g*(20[m])^2/(2*(20[m/s])^2)',r:15.5,u:'m',pista:'El punto más alto alcanzable está en la parábola de seguridad.',sol:r`$y=\frac{v_0^2}{2g}-\frac{gx^2}{2v_0^2}=20,39-4,91=15,5\ud{m}$.`},
{nivel:'carrera',p:'Se lanza una piedra a 15 m/s desde un acantilado de 10 m. ¿Qué ángulo sobre la horizontal da el mayor alcance en la playa, sin aire?',calc:'v=15[m/s]; atan(v/sqrt(v^2+2*g*10[m]))',r:36.2,u:'°',pista:r`$\tg\theta=v_0/\sqrt{v_0^2+2gh}$.`,sol:r`$\tg\theta=\frac{15}{\sqrt{225+196,2}}=0,731$ y $\theta=36,2^\circ$. Con 45° caería antes.`}],
errores:[
['Usar la fórmula del alcance con alturas distintas',r`$R=v_0^2\sen2\theta/g$ supone que sale y cae al mismo nivel. Si no es así, hay que resolver $y(t)$ para la altura del suelo.`],
['Creer que en lo más alto está parado',r`Conserva la velocidad horizontal. Solo es cero $v_y$.`],
['Poner 45° como respuesta universal','Solo es el óptimo sin aire y con la misma altura de salida y de llegada.']],
test:[
['base','Una bala sale horizontal de un rifle y otra se deja caer a la vez desde la misma altura. Sin aire y en terreno llano, ¿cuál toca antes el suelo?',['La que se deja caer','Llegan a la vez','La disparada'],1,'El movimiento vertical es idéntico en las dos.'],
['base','¿Qué componente de la velocidad se mantiene constante en un tiro parabólico sin aire?',['La horizontal','La vertical','Ninguna'],0,'La gravedad es vertical y solo cambia la componente vertical.'],
['base','¿Qué fuerza actúa sobre una pelota en el aire, después de lanzarla, si no se cuenta el rozamiento?',['La del lanzamiento y el peso','La del lanzamiento, cada vez menor','Solo el peso'],2,'La mano deja de empujar cuando la suelta. Lo que conserva es velocidad, no una fuerza.'],
['intermedio','Una pelota lanzada a 35° llega a cierta distancia, al mismo nivel. ¿Con qué otro ángulo llega igual de lejos?',['55°','45°','70°'],0,r`Los ángulos que suman 90° tienen el mismo $\sen2\theta$.`],
['intermedio','Doblas la velocidad inicial sin cambiar el ángulo. ¿Qué le pasa al alcance en terreno llano?',['Se dobla','Se cuadruplica','No cambia, porque depende solo del ángulo'],1,r`El alcance es proporcional a $v_0^2$.`],
['intermedio','¿Qué pareja de magnitudes determina el tiempo de vuelo sobre terreno llano?',[r`$v_{0x}$ y la distancia al objetivo`,r`$v_{0x}$ y $g$`,r`$v_{0y}$ y $g$`],2,r`$T=2v_{0y}/g$. La componente horizontal decide hasta dónde llega, no cuánto tarda.`],
['carrera','Un punto está dentro de la parábola de seguridad. ¿Con cuántos ángulos se puede alcanzar para esa velocidad?',['Con uno','Con dos','Con infinitos'],1,r`La ecuación en $\tg\theta$ tiene dos soluciones. Sobre el borde solo queda una.`],
['carrera','Se lanza desde una altura sobre el suelo, sin aire. ¿Cómo es el ángulo de alcance máximo?',['Menor que 45°','Igual a 45°','Mayor que 45°'],0,'Hay tiempo extra de caída y conviene más velocidad horizontal.'],
['carrera','¿Por qué no se pueden tratar por separado los dos ejes si el arrastre es cuadrático?',['Porque la gravedad deja de ser constante','Porque la masa cambia durante el vuelo','Porque el arrastre en cada eje depende del módulo de la velocidad'],2,r`$\dot v_x=-k\,v\,v_x$ contiene $v=\sqrt{v_x^2+v_y^2}$, donde entran las dos componentes.`]],
resumen:['El movimiento horizontal es uniforme y el vertical, uniformemente acelerado. Los une el tiempo.',r`En terreno llano, $R=v_0^2\sen2\theta/g$, con máximo a 45°.`,'Desde una altura o con aire, el ángulo óptimo es menor que 45°.','La parábola de seguridad separa lo alcanzable de lo inalcanzable con una velocidad dada.'],
fuentes:[['OpenStax · Física universitaria, 4.3 Movimiento de proyectil',OS+'4-3-movimiento-de-proyectil'],['Wikipedia · Movimiento parabólico',wiki('Movimiento_parab%C3%B3lico')],['Wikipedia · Balística exterior',wiki('Bal%C3%ADstica_exterior')]]
})

ampliar('F02.07',{
minutos:60,
pregunta:'Si una noria gira siempre igual de rápido, ¿por qué decimos que sus cabinas aceleran?',
clave:r`En un movimiento circular, el ángulo hace el papel de la posición. Aunque la rapidez sea constante, la dirección de la velocidad cambia sin parar, y eso exige una aceleración hacia el centro de valor $v^2/R$.`,
objetivos:['Relacionar periodo, frecuencia, velocidad angular y velocidad lineal.','Deducir la aceleración normal y calcularla.','Resolver giros con aceleración angular constante.','Escribir la velocidad y la aceleración de un punto en rotación con productos vectoriales.'],
requiere:['F02.03','F02.04'],
abre:['F02.08','F02.10','F03.04','F03.08'],
matematicas:[
{t:'El radián',p:[
r`Un ángulo en radianes es el arco dividido entre el radio, $\varphi=s/R$. Como es un cociente de longitudes, no tiene dimensiones. Una vuelta completa mide $2\pi R$ de arco, es decir, $2\pi$ radianes: $360^\circ=2\pi\ud{rad}$ y $1\ud{rad}=57,3^\circ$.`,
r`Las fórmulas $s=R\varphi$ y $v=\omega R$ solo son ciertas si el ángulo está en radianes.`]},
{nivel:'carrera',t:'Producto vectorial',p:[
r`El producto $\vec A\times\vec B$ es un vector perpendicular a los dos, con módulo $AB\sen\alpha$, donde $\alpha$ es el ángulo entre ellos. Su sentido lo da la regla de la mano derecha: de $\vec A$ a $\vec B$ con los dedos, y el pulgar marca el resultado. En componentes:`,
{f:r`\vec A\times\vec B=(A_yB_z-A_zB_y,\;A_zB_x-A_xB_z,\;A_xB_y-A_yB_x)`},
r`Cambia de signo al cambiar el orden y es cero si los vectores son paralelos.`]}],
niveles:{
base:[
{t:'Dar vueltas a ritmo constante',p:[
r`El **periodo** $T$ es lo que dura una vuelta, en segundos. La **frecuencia** $f=1/T$ es el número de vueltas por segundo, en hercios. En un aparato que gira a 1200 revoluciones por minuto, $f=20\ud{Hz}$ y $T=0,05\ud{s}$.`,
r`La **velocidad angular** es el ángulo girado por segundo, $\omega=2\pi/T=2\pi f$, en radianes por segundo. Es la misma para todos los puntos de una rueda.`,
r`La velocidad lineal no es la misma. Un punto más alejado del eje recorre una circunferencia mayor en el mismo tiempo:`,
{f:r`v=\omega\,R`},
'En un tiovivo, el caballo de fuera va más deprisa que el de dentro, aunque los dos den las mismas vueltas.']},
{t:'La aceleración hacia el centro',p:[
r`Ata una bola a una cuerda y hazla girar. Tienes que tirar de ella hacia dentro todo el tiempo. Si sueltas, sale recta, por la tangente. Ese tirón curva la trayectoria y produce una aceleración dirigida al centro, llamada **normal** o **centrípeta**: $a_n=v^2/R$.`]}],
intermedio:[
{t:'De dónde sale v²/R',p:[
r`Entre dos instantes próximos, el radio gira un ángulo $\Delta\varphi$. La velocidad es perpendicular al radio y gira ese mismo ángulo. El triángulo que forman $\vec r_1$, $\vec r_2$ y $\Delta\vec r$ es semejante al que forman $\vec v_1$, $\vec v_2$ y $\Delta\vec v$. Entonces`,
{f:r`\frac{|\Delta\vec v|}{v}=\frac{|\Delta\vec r|}{R}\;\Rightarrow\;a_n=\lim_{\Delta t\to0}\frac{|\Delta\vec v|}{\Delta t}=\frac{v}{R}\lim_{\Delta t\to0}\frac{|\Delta\vec r|}{\Delta t}=\frac{v^2}{R}`},
{figura:esquema({alto:270,titulo:'Un punto en una circunferencia con su velocidad tangente y su aceleración hacia el centro, en dos posiciones',piezas:[
['circulo',280,140,100,{}],['circulo',280,140,4,{relleno:'var(--tinta)'}],['texto',268,158,'O'],
['linea',280,140,380,140,{raya:true}],['linea',280,140,330,53.4,{raya:true}],['arco',280,140,34,0,60,'Δφ'],
['flecha',380,140,380,55,'**v**_{1}',{color:'var(--c1)',dx:20,dy:0}],['flecha',330,53.4,256,10.9,'**v**_{2}',{color:'var(--c1)',dx:-16,dy:0}],
['flecha',380,140,325,140,'**a**_{n}',{color:'var(--c2)',dx:14,dy:22}],['flecha',330,53.4,303,100.2,'',{color:'var(--c2)'}],
['circulo',380,140,5,{relleno:'var(--tinta)',color:'var(--tinta)'}],['circulo',330,53.4,5,{relleno:'var(--tinta)',color:'var(--tinta)'}],['texto',352,158,'R',{color:'var(--gris)'}]]}),pie:'La velocidad es tangente y la aceleración normal apunta al centro. Al girar el radio un ángulo Δφ, la velocidad gira lo mismo.'},
r`Con $v=\omega R$ hay dos formas equivalentes: $a_n=v^2/R=\omega^2R$. Una dice que la aceleración baja con el radio y la otra, que sube. No se contradicen: en la primera se mantiene fija $v$ y en la segunda, $\omega$.`]},
{t:'Girar cada vez más deprisa',p:[
r`La **aceleración angular** es $\alpha=\dd\omega/\dd t$, en $\mathrm{rad/s^2}$. Si es constante, las ecuaciones son las del movimiento rectilíneo con otras letras:`,
{tabla:{cab:['Rectilíneo','Circular'],filas:[[r`$x$, $v$, $a$`,r`$\varphi$, $\omega$, $\alpha$`],[r`$v=v_0+at$`,r`$\omega=\omega_0+\alpha t$`],[r`$x=x_0+v_0t+\tfrac12at^2$`,r`$\varphi=\varphi_0+\omega_0t+\tfrac12\alpha t^2$`],[r`$v^2=v_0^2+2a\,\Delta x$`,r`$\omega^2=\omega_0^2+2\alpha\,\Delta\varphi$`]]}},
r`Ahora la rapidez también cambia, y aparece una aceleración **tangencial**, $a_t=\alpha R$. La aceleración total suma las dos, que son perpendiculares: $a=\sqrt{a_t^2+a_n^2}$.`]}],
carrera:[
{t:'La velocidad angular como vector',p:[
r`Se define $\vec\omega$ en la dirección del eje, con el sentido de la mano derecha. Para un punto en $\vec r$, medido desde cualquier punto del eje:`,
{f:r`\vec v=\vec\omega\times\vec r`},
r`Si se deriva y se usa la regla del producto:`,
{f:r`\vec a=\underbrace{\vec\alpha\times\vec r}_{\text{tangencial}}+\underbrace{\vec\omega\times(\vec\omega\times\vec r)}_{\text{centrípeta}}`},
r`El doble producto vale $\vec\omega(\vec\omega\cdot\vec r)-\omega^2\vec r=-\omega^2\vec r_\perp$, donde $\vec r_\perp$ es la parte de $\vec r$ perpendicular al eje. Señala hacia el eje, no hacia el origen.`]},
{t:'Los giros finitos no son vectores',p:[
r`La velocidad angular es un vector porque los giros infinitesimales se pueden sumar en cualquier orden. Los giros grandes, no. Gira un libro 90° sobre un eje horizontal y después 90° sobre el vertical. Repítelo al revés: acaba en otra postura. Por eso no existe un vector $\vec\varphi$ cuya derivada sea $\vec\omega$ cuando el eje cambia.`,
r`Una cantidad como $\vec\omega$ que sale de un producto vectorial es un **pseudovector**: al reflejarla en un espejo no se comporta como una posición o una velocidad.`]},
{t:'La fórmula de Poisson',p:[
r`Lo anterior vale para cualquier vector $\vec u$ de módulo constante que gire con velocidad angular $\vec\omega$:`,
{f:r`\frac{\dd\vec u}{\dd t}=\vec\omega\times\vec u`},
r`Es la herramienta con la que se derivan los ejes móviles en [[F02.08]] y [[F02.10]].`]}]},
formulas:[
{n:'Velocidad angular',f:r`\omega=\frac{\dd\varphi}{\dd t}=\frac{2\pi}{T}=2\pi f`,d:r`En rad/s. Las igualdades con $T$ y $f$ valen si $\omega$ es constante.`},
{n:'Velocidad y aceleraciones',f:r`v=\omega R\qquad a_n=\frac{v^2}{R}=\omega^2R\qquad a_t=\alpha R`,d:r`$R$ es la distancia al eje de giro. Los ángulos van en radianes.`},
{n:'Aceleración angular constante',f:r`\omega=\omega_0+\alpha t\qquad\varphi=\varphi_0+\omega_0t+\tfrac12\alpha t^2`,d:r`Para pasar de radianes a vueltas se divide entre $2\pi$.`},
{n:'Forma vectorial',f:r`\vec v=\vec\omega\times\vec r\qquad\vec a=\vec\alpha\times\vec r+\vec\omega\times(\vec\omega\times\vec r)`,d:'Origen en un punto fijo del eje. Rotación de un sólido rígido.'}],
ejemplo:{t:'El centrifugado de una lavadora',p:[
r`El tambor de una lavadora tiene 25 cm de radio y pasa del reposo a 1200 rpm en 10 s con aceleración angular constante. Calcula la aceleración angular, las vueltas que da al arrancar y la aceleración de la ropa pegada a la pared al final.`,
{pasos:[
['Unidades',r`$\omega=1200\cdot\frac{2\pi}{60}=125,7\ud{rad/s}$.`],
['Aceleración angular',r`$\alpha=125,7/10=12,57\ud{rad/s^2}$.`],
['Vueltas',r`$\varphi=\tfrac12\cdot12,57\cdot10^2=628\ud{rad}$. Son $628/2\pi=100$ vueltas.`],
['Aceleraciones al final',r`Normal: $\omega^2R=125,7^2\cdot0,25=3950\ud{m/s^2}$. Tangencial: $\alpha R=3,14\ud{m/s^2}$, despreciable a su lado.`]]}],
fin:[r`La ropa sufre una aceleración de unas 400 veces $g$. Comprobación de las vueltas: la velocidad media es la mitad de la final, 600 rpm, que son 10 vueltas por segundo durante 10 s.`],
comprueba:[['1200[rpm]',125.7,'rad/s'],['1200[rpm]/(10[s])',12.57,'rad/s^2'],['0.5*1200[rpm]*10[s]',100,'rev'],['(1200[rpm])^2*0.25[m]',3950,'m/s^2'],['1200[rpm]/(10[s])*0.25[m]',3.14,'m/s^2'],['(1200[rpm])^2*0.25[m]/g',402,'']]},
ejercicios:[
{nivel:'base',p:'Un motor gira a 3000 rpm. ¿Cuál es su velocidad angular?',calc:'3000[rpm]',r:314,u:'rad/s',pista:r`Una vuelta son $2\pi$ radianes y un minuto, 60 segundos.`,sol:r`$\omega=3000\cdot\frac{2\pi}{60}=314\ud{rad/s}$.`},
{nivel:'base',p:'Una noria de 60 m de radio tarda 30 minutos en dar una vuelta. ¿A qué velocidad se mueven las cabinas?',calc:'2*pi*60[m]/(30[min])',r:0.209,u:'m/s',pista:'Divide la longitud de la circunferencia entre el periodo.',sol:r`$v=\frac{2\pi\cdot60}{1800}=0,209\ud{m/s}$. Es tan lenta que se puede subir sin que pare.`},
{nivel:'intermedio',p:'La Tierra gira una vez cada 86 164 s y su radio en el ecuador es de 6378 km. ¿Qué aceleración normal tiene un punto del ecuador por esa rotación?',calc:'(2*pi/86164[s])^2*6378[km]',r:0.0339,u:'m/s^2',pista:r`$a_n=\omega^2R$, con el radio en metros.`,sol:r`$\omega=2\pi/86\,164=7,292\cdot10^{-5}\ud{rad/s}$ y $a_n=\omega^2R=0,0339\ud{m/s^2}$. Es un 0,35 % de $g$. Se usa el periodo respecto a las estrellas, 23 h 56 min, y no las 24 h del día solar.`},
{nivel:'intermedio',p:'Un disco que gira a 45 rad/s frena de manera uniforme y se detiene después de 30 vueltas. ¿Cuál es su aceleración angular, con su signo?',calc:'-(45[rad/s])^2/(2*30[rev])',r:-5.37,u:'rad/s^2',pista:r`Usa $\omega^2=\omega_0^2+2\alpha\,\Delta\varphi$ con el ángulo en radianes.`,sol:r`$\Delta\varphi=30\cdot2\pi=188,5\ud{rad}$. Entonces $\alpha=-\frac{45^2}{2\cdot188,5}=-5,37\ud{rad/s^2}$.`},
{nivel:'carrera',p:r`Un sólido gira con $\vec\omega=3\,\hat k\ud{rad/s}$. ¿Qué rapidez tiene el punto $\vec r=(1,\,2,\,2)\ud{m}$, con el origen en el eje?`,calc:'3[rad/s]*hypot(1[m],2[m])',r:6.71,u:'m/s',pista:r`Calcula $\vec\omega\times\vec r$, o usa solo la distancia al eje.`,sol:r`$\vec\omega\times\vec r=(-6,\,3,\,0)$, con módulo $\sqrt{45}=6,71\ud{m/s}$. La componente $z$ no influye: la distancia al eje es $\sqrt5\ud{m}$.`},
{nivel:'carrera',p:'¿A qué rapidez se mueve, por la rotación de la Tierra, un punto a 40° de latitud norte? Toma un radio de 6371 km y un periodo de 86 164 s.',calc:'2*pi/86164[s]*6371[km]*cos(40[°])',r:356,u:'m/s',pista:r`La distancia al eje es $R\cos\lambda$.`,sol:r`$v=\omega R\cos\lambda=7,292\cdot10^{-5}\cdot6,371\cdot10^6\cdot0,766=356\ud{m/s}$, unos 1280 km/h.`}],
errores:[
['Olvidar los radianes',r`Con $\omega$ en revoluciones por minuto o en grados por segundo, $v=\omega R$ da un resultado falso.`],
['Decir que el movimiento circular uniforme no tiene aceleración','Es uniforme la rapidez. La velocidad, como vector, cambia de dirección en todo momento.'],
['Dibujar la aceleración hacia fuera','La que apunta hacia fuera es la impresión de quien gira. Vista desde el suelo, la aceleración normal señala siempre el centro.']],
test:[
['base','Dos niños van en un tiovivo, uno cerca del eje y otro en el borde. ¿Qué tienen igual?',['La velocidad lineal','La velocidad angular','La aceleración'],1,r`Los dos dan las mismas vueltas por minuto. La velocidad y la aceleración crecen con la distancia al eje.`],
['base','Una rueda da 5 vueltas por segundo. ¿Cuál es su periodo?',['5 s','2 s','0,2 s'],2,r`$T=1/f=1/5\ud{s}$.`],
['base','Se rompe la cuerda que hace girar una bola. ¿Hacia dónde sale?',['Por la tangente','Hacia fuera, en la dirección del radio','Sigue la curva un rato'],0,'Sin nada que curve su camino, sigue recta con la velocidad que llevaba.'],
['intermedio','Un coche toma la misma curva al doble de velocidad. ¿Por cuánto se multiplica su aceleración normal?',['Por dos','Por cuatro','Por la raíz de dos'],1,r`$a_n=v^2/R$.`],
['intermedio',r`En un giro con aceleración angular constante desde el reposo, ¿cómo crece la aceleración normal?`,['Con el tiempo','No crece','Con el cuadrado del tiempo'],2,r`$a_n=\omega^2R=\alpha^2t^2R$.`],
['intermedio','¿Cuándo es cero la aceleración tangencial?',['Cuando la rapidez es constante','Cuando el radio es constante','En cualquier movimiento circular'],0,r`$a_t=\dd v/\dd t$.`],
['carrera',r`¿Hacia dónde apunta $\vec\omega\times(\vec\omega\times\vec r)$?`,['Hacia el origen de coordenadas','Hacia el eje de giro, perpendicular a él',r`En la dirección de $\vec\omega$`],1,r`Vale $-\omega^2\vec r_\perp$, con $\vec r_\perp$ la componente perpendicular al eje.`],
['carrera','¿Por qué un giro de 90° no se representa con un vector que se pueda sumar?',['Porque el ángulo no tiene unidades','Porque el módulo depende del origen','Porque el resultado de dos giros depende del orden'],2,'La suma de vectores no depende del orden. Los giros finitos sobre ejes distintos, sí.'],
['carrera',r`Un vector $\vec u$ de módulo constante gira con velocidad angular $\vec\omega$. ¿Cuál es su derivada?`,[r`$\vec\omega\times\vec u$`,r`$\vec\omega\cdot\vec u$`,r`$\vec u\times\vec\omega$`],0,r`Es la fórmula de Poisson. El orden importa: $\vec u\times\vec\omega$ tiene el signo contrario.`]],
resumen:[r`$v=\omega R$, con $\omega=2\pi/T$ en radianes por segundo.`,r`La aceleración normal, $a_n=v^2/R=\omega^2R$, apunta al centro y cambia la dirección de la velocidad.`,r`Si $\omega$ cambia hay además aceleración tangencial, $a_t=\alpha R$.`,r`En forma vectorial, $\vec v=\vec\omega\times\vec r$.`],
fuentes:[['OpenStax · Física universitaria, 4.4 Movimiento circular uniforme',OS+'4-4-movimiento-circular-uniforme'],['OpenStax · Física universitaria, 10.2 Rotación con aceleración angular constante',OS+'10-2-rotacion-con-aceleracion-angular-constante'],['OpenStax · Física universitaria, 10.3 Relacionar cantidades angulares y traslacionales',OS+'10-3-relacionar-cantidades-angulares-y-traslacionales'],['Wikipedia · Movimiento circular',wiki('Movimiento_circular')]]
})

ampliar('F02.08',{
minutos:60,
pregunta:'¿Qué parte de la aceleración te hace ir más rápido y qué parte te hace girar?',
clave:r`En cualquier curva, la aceleración se divide en dos trabajos. La **tangencial** cambia la rapidez. La **normal** cambia la dirección y vale $v^2/\rho$, donde $\rho$ es el radio de la circunferencia que mejor se ajusta a la curva en ese punto.`,
objetivos:['Separar la aceleración en sus componentes tangencial y normal.','Deducir el tipo de movimiento a partir de esas componentes.','Calcular el radio de curvatura de una trayectoria.','Usar el triedro de Frenet para describir una curva en el espacio.'],
requiere:['F02.06','F02.07'],
abre:['F02.10','F03.04'],
matematicas:[
{t:'Proyectar un vector',p:[r`Proyectar $\vec a$ sobre una dirección es ver cuánto de $\vec a$ va en esa dirección. Si forman un ángulo $\beta$, la proyección es $a\cos\beta$ y la parte perpendicular, $a\sen\beta$. Con componentes se usa el producto escalar: $\vec a\cdot\vec v=a_xv_x+a_yv_y=a\,v\cos\beta$.`]},
{nivel:'carrera',t:'La derivada de un vector unitario es perpendicular a él',p:[
r`Si $\hat u\cdot\hat u=1$ en todo momento, al derivar queda $2\,\hat u\cdot\frac{\dd\hat u}{\dd t}=0$. Un vector que no cambia de longitud solo puede girar, y su derivada es perpendicular a él.`,
r`El módulo de esa derivada es la velocidad con la que gira: $\left|\frac{\dd\hat u}{\dd t}\right|=\left|\frac{\dd\varphi}{\dd t}\right|$ si se mueve en un plano.`]}],
niveles:{
base:[
{t:'Dos maneras de cambiar la velocidad',p:[
r`Vas en coche. Si pisas el acelerador en una recta, cambia la rapidez. Si giras el volante sin tocar los pedales, cambia la dirección. Si haces las dos cosas, hay dos aceleraciones a la vez.`,
{lista:[r`La **aceleración tangencial**, $a_t$, va en la dirección del movimiento. Mide lo que cambia la rapidez cada segundo. Es negativa al frenar.`,r`La **aceleración normal**, $a_n$, es perpendicular al movimiento y apunta hacia el lado interior de la curva. Vale $v^2/R$ si la curva es un arco de circunferencia de radio $R$.`]},
r`Como son perpendiculares, la aceleración total sale de Pitágoras: $a=\sqrt{a_t^2+a_n^2}$.`]},
{t:'Clasificar movimientos',p:[
{tabla:{cab:['Tangencial','Normal','Movimiento'],filas:[['Cero','Cero','Rectilíneo uniforme'],['Constante','Cero','Rectilíneo uniformemente acelerado'],['Cero',r`Constante, no nula`,'Circular uniforme, si es plano'],['Distinta de cero','Distinta de cero','Curvilíneo con rapidez variable']]}},
'Si la aceleración normal es cero en todo momento, el camino es recto. No hay curva sin aceleración normal.']}],
intermedio:[
{t:'Curvas que no son circunferencias',p:[
r`Cerca de cada punto, una curva suave se parece a un arco de circunferencia. Su radio es el **radio de curvatura**, $\rho$. Es pequeño en una curva cerrada, grande en una abierta e infinito en una recta.`,
{f:r`a_t=\frac{\dd v}{\dd t}\qquad\qquad a_n=\frac{v^2}{\rho}`},
r`Aquí $v$ es la rapidez, el módulo de la velocidad. Atención: $\frac{\dd v}{\dd t}$ no es el módulo de $\frac{\dd\vec v}{\dd t}$. Lo primero es $a_t$ y lo segundo, la aceleración total.`]},
{t:'Un proyectil visto por partes',p:[
r`En un tiro parabólico la aceleración es siempre $g$ hacia abajo. Su reparto cambia a lo largo del vuelo:`,
{figura:(()=>{
  // Parábola a 20 m/s y 60° dibujada a escala, con el reparto de g en tres puntos.
  const k=13,g=9.81,vx=10,vy=20*Math.sin(Math.PI/3),X=t=>45+vx*t*k,Y=t=>240-(vy*t-g*t*t/2)*k,T=2*vy/g
  const piezas=[['linea',30,240,530,240],['trazo',Array.from({length:50},(_,i)=>{const t=T*i/49;return (i?'L':'M')+X(t).toFixed(1)+' '+Y(t).toFixed(1)}).join(''),{color:'var(--gris)'}]]
  for(const f of [.17,.5,.83]){
    const t=T*f,w=vy-g*t,v=Math.hypot(vx,w),ut=[vx/v,-w/v],at=-g*w/v,an=g*vx/v,e=6.5,x=X(t),y=Y(t)
    piezas.push(['flecha',x,y,x,y+g*e,f===.5?'':'**g**',{color:'var(--c2)',dx:f<.5?14:-14}])
    if(Math.abs(at)>1)piezas.push(['flecha',x,y,x+ut[0]*at*e,y+ut[1]*at*e,'**a**_{t}',{color:'var(--c1)',dx:f<.5?-20:20,dy:0}])
    const n=[-ut[1]*-1,ut[0]*1].map(z=>z),lado=n[1]>0?1:-1
    piezas.push(['flecha',x,y,x+(-ut[1])*lado*an*e,y+ut[0]*lado*an*e,f===.5?'**g** = **a**_{n}':'**a**_{n}',{color:'var(--c3)',...(f===.5?{dx:52,dy:-6}:{})}])
    piezas.push(['circulo',x,y,4,{relleno:'var(--tinta)',color:'var(--tinta)'}])
  }
  return esquema({alto:255,titulo:'Aceleración de la gravedad repartida en componente tangencial y normal en tres puntos de una parábola',piezas})
})(),pie:'Al subir, la componente tangencial va contra el movimiento y frena. En lo más alto toda la gravedad es normal. Al bajar, la tangencial va a favor.'},
r`En el punto más alto, $a_n=g$ y la velocidad es $v_{0x}$. El radio de curvatura ahí es $\rho=v_{0x}^2/g$.`]},
{t:'Calcular las componentes sin conocer la curva',p:[
r`Si se tienen los vectores $\vec v$ y $\vec a$ en un instante, no hace falta la geometría:`,
{f:r`a_t=\frac{\vec a\cdot\vec v}{v}\qquad\qquad a_n=\sqrt{a^2-a_t^2}`},
r`Después, $\rho=v^2/a_n$.`]}],
carrera:[
{t:'Deducción',p:[
r`Se escribe la velocidad como $\vec v=v\,\ut$, donde $\ut$ es el vector unitario tangente. Al derivar el producto:`,
{f:r`\vec a=\frac{\dd v}{\dd t}\,\ut+v\,\frac{\dd\ut}{\dd t}`},
r`La derivada de $\ut$ es perpendicular a $\ut$. Con la regla de la cadena, $\frac{\dd\ut}{\dd t}=\frac{\dd\ut}{\dd s}\frac{\dd s}{\dd t}=\frac{v}{\rho}\,\un$. Aquí se define la **curvatura** $\kappa=1/\rho=|\dd\ut/\dd s|$. Resulta`,
{f:r`\vec a=\dot v\,\ut+\frac{v^2}{\rho}\,\un`},
r`No se ha supuesto que la trayectoria sea plana. La aceleración está siempre en el plano de $\ut$ y $\un$, llamado **osculador**.`]},
{t:'Cómo se calcula la curvatura',p:[
r`Para una curva dada por $\vec r(t)$ y para una función $y(x)$:`,
{f:r`\kappa=\frac{|\dot{\vec r}\times\ddot{\vec r}|}{|\dot{\vec r}|^3}\qquad\qquad\kappa=\frac{|y''|}{\left(1+y'^2\right)^{3/2}}`},
r`La primera se deduce de $\vec v\times\vec a=v\cdot a_n\,(\ut\times\un)$, cuyo módulo es $v^3/\rho$. La curvatura es una propiedad de la forma: no depende de la rapidez con que se recorra.`]},
{t:'El triedro de Frenet',p:[
r`Con un tercer vector, la **binormal** $\hat b=\ut\times\un$, hay una base que viaja con la partícula. Sus derivadas respecto al arco son`,
{f:r`\frac{\dd\ut}{\dd s}=\kappa\,\un\qquad\frac{\dd\un}{\dd s}=-\kappa\,\ut+\tau\,\hat b\qquad\frac{\dd\hat b}{\dd s}=-\tau\,\un`},
r`La **torsión** $\tau$ mide cuánto se sale la curva de su plano osculador. Es cero en las curvas planas. En una hélice de radio $R$ que avanza $2\pi b$ por vuelta, las dos son constantes: $\kappa=\frac{R}{R^2+b^2}$ y $\tau=\frac{b}{R^2+b^2}$. Conocer $\kappa(s)$ y $\tau(s)$ determina la curva, salvo su posición y orientación.`,
r`En carreteras y vías se intercala entre la recta y el arco una **clotoide**, con curvatura proporcional a la distancia recorrida. Así $a_n$ crece poco a poco en lugar de aparecer de golpe.`]}]},
formulas:[
{n:'Componentes intrínsecas',f:r`\vec a=\frac{\dd v}{\dd t}\,\ut+\frac{v^2}{\rho}\,\un`,d:r`$v$ es la rapidez. $\ut$ es tangente en el sentido del movimiento y $\un$ apunta hacia el centro de curvatura.`},
{n:'A partir de los vectores',f:r`a_t=\frac{\vec a\cdot\vec v}{v}\qquad a_n=\frac{|\vec v\times\vec a|}{v}`,d:r`Exige $v\ne0$. El signo de $a_t$ dice si la rapidez aumenta o disminuye.`},
{n:'Radio de curvatura',f:r`\rho=\frac{v^2}{a_n}=\frac{\left(1+y'^2\right)^{3/2}}{|y''|}`,d:r`En metros. La segunda forma es para una curva plana $y(x)$.`}],
ejemplo:{t:'La curvatura de un tiro parabólico',p:[
r`Se lanza un proyectil a $20\ud{m/s}$ con 60°. Calcula las componentes de la aceleración y el radio de curvatura al salir y en el punto más alto.`,
{pasos:[
['Al salir',r`La gravedad forma con la velocidad un ángulo de $60^\circ+90^\circ=150^\circ$. La proyección sobre la velocidad es $a_t=9,81\cos150^\circ=-8,50\ud{m/s^2}$.`],
['Normal al salir',r`$a_n=9,81\sen150^\circ=4,91\ud{m/s^2}$. Entonces $\rho=20^2/4,905=81,5\ud{m}$.`],
['En lo más alto',r`La velocidad es horizontal, $20\cos60^\circ=10\ud{m/s}$, y perpendicular a la gravedad: $a_t=0$ y $a_n=9,81\ud{m/s^2}$.`],
['Radio en lo más alto',r`$\rho=10^2/9,81=10,2\ud{m}$.`]]}],
fin:[r`Comprobación: $\sqrt{8,50^2+4,905^2}=9,81\ud{m/s^2}$, como debe ser. La parábola es mucho más cerrada arriba que en los extremos, tal como se dibuja.`],
comprueba:[['g*cos(150[°])',-8.50,'m/s^2'],['g*sen(150[°])',4.91,'m/s^2'],['(20[m/s])^2/(g*sen(150[°]))',81.5,'m'],['(20[m/s]*cos(60[°]))^2/g',10.2,'m'],['hypot(g*cos(150[°]),g*sen(150[°]))',9.81,'m/s^2']]},
ejercicios:[
{nivel:'base',p:'Un coche toma una curva de 50 m de radio a 15 m/s constantes. ¿Cuál es su aceleración normal?',calc:'(15[m/s])^2/(50[m])',r:4.5,u:'m/s^2',pista:r`$a_n=v^2/R$.`,sol:r`$a_n=225/50=4,5\ud{m/s^2}$. La tangencial es cero.`},
{nivel:'base',p:r`Una moto tiene en cierto instante $a_t=2,5\ud{m/s^2}$ y $a_n=4,5\ud{m/s^2}$. ¿Cuánto vale su aceleración total?`,calc:'hypot(2.5[m/s^2],4.5[m/s^2])',r:5.15,u:'m/s^2',pista:'Son perpendiculares.',sol:r`$a=\sqrt{2,5^2+4,5^2}=\sqrt{26,5}=5,15\ud{m/s^2}$.`},
{nivel:'intermedio',p:r`Un coche entra a $10\ud{m/s}$ en una curva de 80 m de radio y acelera a razón de $2\ud{m/s^2}$ en la dirección de la marcha. ¿Cuál es su aceleración total 3 s después?`,calc:'v=10[m/s]+2[m/s^2]*3[s]; hypot(2[m/s^2], v^2/(80[m]))',r:3.77,u:'m/s^2',pista:'Calcula primero la rapidez a los 3 s.',sol:r`$v=16\ud{m/s}$, $a_n=256/80=3,2\ud{m/s^2}$ y $a=\sqrt{2^2+3,2^2}=3,77\ud{m/s^2}$.`},
{nivel:'intermedio',p:r`Los neumáticos aguantan una aceleración normal máxima de $0,8\,g$. ¿A qué velocidad máxima se puede tomar una curva llana de 120 m de radio?`,calc:'sqrt(0.8*g*120[m])',r:30.7,u:'m/s',pista:r`Iguala $v^2/R$ a la aceleración máxima.`,sol:r`$v=\sqrt{0,8\cdot9,81\cdot120}=30,7\ud{m/s}$, unos 110 km/h. Si además frena en la curva, le queda menos margen.`},
{nivel:'carrera',p:r`Un cable cuelga con la forma $y=x^2/(10\ud{m})$. ¿Cuál es su radio de curvatura en $x=5\ud{m}$?`,calc:'(1+(2*5[m]/10[m])^2)^1.5/(2/10[m])',r:14.1,u:'m',pista:r`$y'=2x/10$ e $y''=2/10$, con $x$ en metros.`,sol:r`En $x=5\ud{m}$, $y'=1$ e $y''=0,2\ud{m^{-1}}$. Entonces $\rho=\frac{(1+1)^{3/2}}{0,2}=14,1\ud{m}$. En el vértice serían 5 m.`},
{nivel:'carrera',p:r`Una partícula recorre una hélice de radio $R=0,5\ud{m}$ con $b=0,1\ud{m}$ (avanza $2\pi b$ por vuelta). ¿Cuál es su radio de curvatura?`,calc:'((0.5[m])^2+(0.1[m])^2)/(0.5[m])',r:0.52,u:'m',pista:r`$\kappa=R/(R^2+b^2)$.`,sol:r`$\rho=\frac{R^2+b^2}{R}=\frac{0,26}{0,5}=0,52\ud{m}$. Es algo mayor que el radio del cilindro porque la hélice está estirada.`}],
errores:[
[r`Confundir $\dd v/\dd t$ con el módulo de la aceleración`,'La derivada de la rapidez es solo la componente tangencial. En un movimiento circular uniforme es cero y la aceleración no.'],
['Usar el radio de la Tierra o el de la curva entera en cualquier punto',r`$\rho$ es el radio local. En una parábola cambia de un punto a otro.`],
['Pensar que un proyectil no tiene aceleración tangencial',r`La tiene en todo el vuelo menos en el punto más alto. Por eso su rapidez disminuye y luego aumenta.`]],
test:[
['base','Un coche toma una curva con el velocímetro fijo en 60 km/h. ¿Qué aceleración tiene?',['Ninguna','Solo normal','Solo tangencial'],1,'La rapidez no cambia, así que no hay tangencial. La dirección sí cambia.'],
['base','¿Qué efecto tiene la aceleración tangencial?',['Cambia la rapidez','Cambia la dirección','Curva la trayectoria'],0,'Lo que curva la trayectoria es la componente normal.'],
['base','La aceleración normal de un cuerpo es siempre cero. ¿Cómo se mueve?',['Con velocidad constante','Está parado','En línea recta'],2,'Puede ir recto y cambiar de rapidez.'],
['intermedio','En un tiro parabólico sin aire, ¿dónde es máxima la aceleración normal?',['Al salir','En el punto más alto','Es la misma en todo el vuelo'],1,'Arriba la gravedad es perpendicular a la velocidad y toda ella es normal.'],
['intermedio',r`En un instante, $\vec v=(3,\,0)\ud{m/s}$ y $\vec a=(-2,\,4)\ud{m/s^2}$. ¿Qué le pasa a la rapidez?`,['Aumenta','No cambia','Disminuye'],2,r`$\vec a\cdot\vec v=-6<0$: la componente tangencial va contra el movimiento.`],
['intermedio','Con el mismo dato del vector velocidad (3, 0) y aceleración (−2, 4), ¿cuánto vale la aceleración normal?',[r`$4\ud{m/s^2}$`,r`$2\ud{m/s^2}$`,r`$4,5\ud{m/s^2}$`],0,r`La velocidad va por el eje $x$. Lo perpendicular es la componente $y$.`],
['carrera','Una curva se recorre primero despacio y luego al triple de velocidad. ¿Qué le ocurre a la curvatura en un punto dado?',['Se multiplica por nueve','No cambia','Se divide entre tres'],1,r`La curvatura es geométrica. Lo que se multiplica por nueve es $a_n$.`],
['carrera','¿Qué significa que la torsión de una curva sea cero en todos sus puntos?',['Que está contenida en un plano','Que es una recta','Que su curvatura es constante'],0,'La torsión mide cómo gira el plano osculador.'],
['carrera',r`¿En qué plano está siempre el vector aceleración?`,['En el que forman la normal y la binormal','En el perpendicular a la velocidad','En el que forman la tangente y la normal'],2,r`$\vec a=\dot v\,\ut+(v^2/\rho)\,\un$ no tiene componente en la binormal.`]],
resumen:[r`$a_t=\dd v/\dd t$ cambia la rapidez y $a_n=v^2/\rho$, la dirección.`,r`Con los vectores: $a_t=\vec a\cdot\vec v/v$ y $a_n=\sqrt{a^2-a_t^2}$.`,r`El radio de curvatura es local y no depende de la rapidez.`,'La curvatura y la torsión determinan la forma de una curva en el espacio.'],
fuentes:[['OpenStax · Física universitaria, 4.4 Movimiento circular uniforme (aceleración tangencial)',OS+'4-4-movimiento-circular-uniforme'],['Wikipedia · Radio de curvatura',wiki('Radio_de_curvatura')],['Wikipedia · Geometría diferencial de curvas',wiki('Geometr%C3%ADa_diferencial_de_curvas')],['MIT OpenCourseWare · 16.07 Dinámica, apuntes de clase (inglés)','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/pages/lecture-notes/']]
})

ampliar('F02.09',{
minutos:60,
pregunta:'¿Cómo cruzas un río en línea recta si la corriente te arrastra?',
clave:r`No existe la velocidad de un cuerpo a secas, sino su velocidad respecto a algo. Para pasar de un observador a otro se suman vectores: la velocidad respecto a la orilla es la velocidad respecto al agua más la del agua respecto a la orilla.`,
objetivos:['Sumar velocidades en una recta y en el plano.','Nombrar cada velocidad con dos subíndices y usarlos para no equivocarse.','Escribir la transformación de Galileo y decir qué magnitudes conserva.','Calcular la distancia mínima entre dos móviles.'],
requiere:['F02.01','F02.04'],
abre:['F02.10','F03.05','F12.01'],
matematicas:[
{t:'Sumar vectores',p:[r`Se suman componente a componente. Dibujados, se pone uno a continuación del otro y la suma une el principio del primero con el final del último. Si son perpendiculares, el módulo sale de Pitágoras y el ángulo, de la tangente. Restar un vector es sumar el opuesto.`]},
{nivel:'carrera',t:'Mínimo de una distancia',p:[r`Buscar el mínimo de $|\vec R|$ equivale a buscar el de $R^2=\vec R\cdot\vec R$, que no tiene raíces. Se deriva y se iguala a cero: $\vec R\cdot\dot{\vec R}=0$. En el momento de máxima cercanía, la posición relativa es perpendicular a la velocidad relativa.`]}],
niveles:{
base:[
{t:'Depende de quién mire',p:[
r`Caminas a $1,5\ud{m/s}$ por el pasillo de un tren que va a $30\ud{m/s}$. Para quien está sentado te mueves a 1,5. Para quien está en el andén, a $31,5$ si vas hacia la cabeza del tren y a $28,5$ si vas hacia la cola.`,
r`En una recta basta sumar con signo. Las velocidades en el mismo sentido se suman y las de sentidos contrarios se restan.`]},
{t:'Acercarse y alejarse',p:[
r`La velocidad de un coche **vista desde otro** es la diferencia de sus velocidades. Dos coches que van a 100 y 120 km/h en el mismo sentido se separan o se acercan a 20 km/h. Si van uno contra otro, se acercan a 220 km/h. Por eso un choque frontal es mucho peor que un alcance.`]}],
intermedio:[
{t:'La regla de los subíndices',p:[
r`Se llama $\vec v_{A/B}$ a la velocidad de A respecto a B. Las velocidades se encadenan como fichas de dominó, con el subíndice repetido en medio:`,
{f:r`\vec v_{A/C}=\vec v_{A/B}+\vec v_{B/C}\qquad\qquad\vec v_{B/A}=-\vec v_{A/B}`},
r`Para la barca: $\vec v_{\text{barca/orilla}}=\vec v_{\text{barca/agua}}+\vec v_{\text{agua/orilla}}$. Es una suma de vectores, no de números.`,
{figura:esquema({alto:230,titulo:'Dos formas de cruzar un río: apuntar perpendicular y ser arrastrado, o apuntar río arriba y cruzar recto',piezas:[
['linea',20,30,540,30],['linea',20,200,540,200],['texto',280,20,'orilla de llegada',{color:'var(--gris)'}],['texto',280,220,'orilla de salida',{color:'var(--gris)'}],
['flecha',95,200,95,80,'barca/agua',{color:'var(--c1)',dx:-34,dy:-10}],['flecha',95,80,140,80,'agua',{color:'var(--c3)',dx:10,dy:-12}],['flecha',95,200,140,80,'barca/orilla',{color:'var(--c2)',dx:52,dy:12}],
['flecha',430,200,385,88.8,'barca/agua',{color:'var(--c1)',dx:-20,dy:-12}],['flecha',385,88.8,430,88.8,'agua',{color:'var(--c3)',dx:14,dy:-12}],['flecha',430,200,430,88.8,'barca/orilla',{color:'var(--c2)',dx:54,dy:24}]]}),pie:'A la izquierda, la barca apunta a la otra orilla y el agua la arrastra. A la derecha, apunta río arriba y cruza recta. La suma se hace siempre igual.'}]},
{t:'Las dos preguntas del río',p:[
r`Un río de ancho $L$ con corriente $u$ y una barca que se mueve a $v$ respecto al agua. **Para cruzar en el menor tiempo** hay que apuntar perpendicular a la orilla: $t=L/v$. La corriente arrastra la barca $u\,L/v$, pero no la retrasa.`,
r`**Para llegar justo enfrente** hay que apuntar río arriba un ángulo $\theta$ con $\sen\theta=u/v$. La velocidad que queda para cruzar es $\sqrt{v^2-u^2}$, menor que $v$, y se tarda más. Solo es posible si $v>u$.`]}],
carrera:[
{t:'La transformación de Galileo',p:[
r`Dos sistemas con ejes paralelos, $S$ y $S'$, cuyo origen se mueve respecto a $S$ con velocidad constante $\vec V$. Si coinciden en $t=0$:`,
{f:r`\vec r\,'=\vec r-\vec V\,t\qquad t'=t\qquad\Rightarrow\qquad\vec v\,'=\vec v-\vec V\qquad\vec a\,'=\vec a`},
r`La posición y la velocidad son relativas. La **aceleración es la misma** en los dos sistemas. Como las leyes de Newton relacionan fuerzas con aceleraciones, tienen la misma forma en ambos. Ningún experimento de mecánica hecho dentro de un tren sin ventanas distingue si está parado o si va a velocidad constante. Es el **principio de relatividad de Galileo**.`,
r`También se conservan las diferencias: la distancia entre dos cuerpos en un mismo instante y su velocidad relativa.`]},
{t:'Si el segundo sistema acelera',p:[
r`Cuando el origen de $S'$ se mueve con una aceleración $\vec A$ sin que los ejes giren, $\vec a\,'=\vec a-\vec A$. Quien viaja dentro ve aceleraciones que no puede atribuir a ninguna fuerza real. Para usar las leyes de Newton tiene que añadir una **fuerza de inercia**, $-m\vec A$. Se estudia en [[F03.05]]. Si además los ejes giran, hay más términos: están en [[F02.10]].`]},
{t:'Máxima aproximación',p:[
r`Dos móviles con velocidad constante están en $\vec r_A$ y $\vec r_B$. En el sistema de A, B se mueve en línea recta con velocidad $\vec w=\vec v_B-\vec v_A$ desde $\vec R_0=\vec r_B-\vec r_A$. La distancia mínima es la que hay de A a esa recta:`,
{f:r`t^*=-\frac{\vec R_0\cdot\vec w}{w^2}\qquad\qquad d_{\min}=\frac{|\vec R_0\times\vec w|}{w}`},
r`Si $t^*<0$, ya se están alejando. En navegación aérea y marítima se usa esta cuenta para detectar riesgo de colisión.`]},
{t:'El límite de Galileo',p:[
r`Suponer $t'=t$ parece evidente y no es exacto. La velocidad de la luz es la misma para todos los observadores inerciales, algo imposible si las velocidades se suman sin más. La relatividad especial da, para velocidades paralelas, $v=\frac{v'+V}{1+v'V/c^2}$. Con un avión a $250\ud{m/s}$, la corrección es de menos de una parte en un billón. Se ve en [[F12.05]].`]}]},
formulas:[
{n:'Composición de velocidades',f:r`\vec v_{A/C}=\vec v_{A/B}+\vec v_{B/C}`,d:'Suma vectorial. Vale si las velocidades son pequeñas frente a la de la luz.'},
{n:'Transformación de Galileo',f:r`\vec r\,'=\vec r-\vec V\,t\qquad\vec v\,'=\vec v-\vec V\qquad\vec a\,'=\vec a`,d:r`$\vec V$ es la velocidad constante de $S'$ respecto a $S$. Los ejes no giran.`},
{n:'Distancia mínima entre dos móviles',f:r`d_{\min}=\frac{|\vec R_0\times\vec w|}{w}`,d:r`$\vec R_0$ y $\vec w$ son la posición y la velocidad de uno respecto al otro. Con velocidades constantes y si $\vec R_0\cdot\vec w<0$.`}],
ejemplo:{t:'Cruzar el río de dos maneras',p:[
r`Un río tiene 120 m de ancho y su corriente es de $1,5\ud{m/s}$. Una barca se mueve a $4\ud{m/s}$ respecto al agua. Compara cruzar apuntando de frente con cruzar para llegar justo enfrente.`,
{pasos:[
['Apuntar de frente',r`La velocidad perpendicular a la orilla es $4\ud{m/s}$. Tarda $t=120/4=30\ud{s}$.`],
['Arrastre',r`En ese tiempo el agua la lleva $1,5\cdot30=45\ud{m}$ río abajo.`],
['Llegar enfrente',r`La barca debe compensar la corriente: $\sen\theta=1,5/4$, es decir, $\theta=22,0^\circ$ río arriba.`],
['Tiempo',r`Velocidad de cruce: $\sqrt{4^2-1,5^2}=3,71\ud{m/s}$. Tarda $120/3,708=32,4\ud{s}$.`]]}],
fin:[r`Comprobación: llegar enfrente cuesta 2,4 s más. Si la barca fuera a menos de $1,5\ud{m/s}$, el seno saldría mayor que 1. No hay solución: el agua la arrastraría siempre.`],
comprueba:[['120[m]/(4[m/s])',30,'s'],['1.5[m/s]*30[s]',45,'m'],['asen(1.5/4)',22.0,'°'],['sqrt((4[m/s])^2-(1.5[m/s])^2)',3.71,'m/s'],['120[m]/sqrt((4[m/s])^2-(1.5[m/s])^2)',32.4,'s']]},
ejercicios:[
{nivel:'base',p:'En una cinta de aeropuerto de 60 m que se mueve a 1,2 m/s, caminas en el mismo sentido a 0,8 m/s respecto a la cinta. ¿Cuánto tardas en recorrerla?',calc:'60[m]/(1.2[m/s]+0.8[m/s])',r:30,u:'s',pista:'Suma las dos velocidades.',sol:r`Respecto al suelo vas a $2\ud{m/s}$. Tardas $60/2=30\ud{s}$.`},
{nivel:'base',p:'Dos trenes circulan por vías paralelas en sentidos contrarios, a 90 y 110 km/h. ¿Cuál es la velocidad de uno respecto al otro, en m/s?',calc:'90[km/h]+110[km/h]',r:55.6,u:'m/s',pista:'En sentidos contrarios, las rapideces se suman.',sol:r`$200\ud{km/h}=200/3,6=55,6\ud{m/s}$.`},
{nivel:'intermedio',p:'La lluvia cae en vertical a 8 m/s y corres a 3 m/s. ¿Qué ángulo con la vertical debe tener tu paraguas para que las gotas lleguen de frente a él?',calc:'atan(3/8)',r:20.6,u:'°',pista:'Calcula la velocidad de la lluvia respecto a ti.',sol:r`Respecto a ti, la lluvia baja a $8\ud{m/s}$ y viene hacia ti a $3\ud{m/s}$. $\tg\theta=3/8$ da $\theta=20,6^\circ$, inclinado hacia delante.`},
{nivel:'intermedio',p:'Un avión apunta al norte y se mueve a 800 km/h respecto al aire. Sopla un viento hacia el este de 100 km/h. ¿Cuál es su rapidez respecto al suelo?',calc:'hypot(800[km/h],100[km/h])',r:806,u:'km/h',pista:'Los dos vectores son perpendiculares.',sol:r`$\sqrt{800^2+100^2}=806\ud{km/h}$. Se desvía $\arctan(100/800)=7,1^\circ$ hacia el este.`},
{nivel:'carrera',p:'Un barco A sale del origen hacia el este a 10 m/s. En ese momento, un barco B está 1000 m al norte y navega hacia el sur a 8 m/s. ¿A qué distancia mínima pasan uno del otro?',calc:'1000[m]*10[m/s]/hypot(10[m/s],8[m/s])',r:781,u:'m',pista:r`En el sistema de A, $\vec w=(-10,\,-8)\ud{m/s}$ y $\vec R_0=(0,\,1000)\ud{m}$.`,sol:r`$|\vec R_0\times\vec w|=1000\cdot10=10\,000\ud{m^2/s}$ y $w=\sqrt{164}=12,8\ud{m/s}$. La distancia mínima es $781\ud{m}$.`},
{nivel:'carrera',p:'En la misma situación, ¿cuántos segundos después de la salida se produce esa máxima aproximación?',calc:'1000[m]*8[m/s]/((10[m/s])^2+(8[m/s])^2)',r:48.8,u:'s',pista:r`$t^*=-\vec R_0\cdot\vec w/w^2$.`,sol:r`$\vec R_0\cdot\vec w=-8000\ud{m^2/s}$ y $w^2=164\ud{m^2/s^2}$. $t^*=8000/164=48,8\ud{s}$.`}],
errores:[
['Sumar módulos de velocidades que no son paralelas',r`Una barca a 4 m/s con una corriente perpendicular de 1,5 m/s va a $\sqrt{4^2+1,5^2}=4,27\ud{m/s}$, no a 5,5.`],
['Creer que la corriente cambia el tiempo de cruce','Si la barca apunta perpendicular a la orilla, la corriente no tiene componente en esa dirección. Desplaza el punto de llegada y nada más.'],
['Olvidar respecto a qué se mide cada dato','«Vuela a 800 km/h» puede ser respecto al aire o al suelo. Los dos subíndices evitan la confusión.']],
test:[
['base','Vas en un coche a 90 km/h y adelantas a un camión que va a 80. ¿A qué velocidad lo ves moverse respecto a ti?',['A 10 km/h hacia atrás','A 10 km/h hacia delante','A 170 km/h hacia atrás'],0,r`$80-90=-10\ud{km/h}$.`],
['base','Un pasajero deja caer una moneda en un tren que va a velocidad constante. ¿Dónde cae, según él?',['Un poco detrás de su mano','Justo debajo de su mano','Un poco delante de su mano'],1,'La moneda lleva la misma velocidad horizontal que el tren.'],
['base','Un ciclista va a 20 km/h con viento en contra de 15 km/h. ¿Qué viento nota?',['De 5 km/h','De 20 km/h','De 35 km/h'],2,'En sentidos contrarios, las rapideces se suman.'],
['intermedio','Quieres cruzar un río en el menor tiempo posible. ¿Hacia dónde apuntas la barca?',['Río arriba, para compensar','Perpendicular a la orilla','Río abajo, para aprovechar la corriente'],1,'Así toda la velocidad de la barca respecto al agua se emplea en cruzar.'],
['intermedio',r`¿Cuál de estas igualdades es correcta?`,[r`$\vec v_{A/C}=\vec v_{A/B}+\vec v_{B/C}$`,r`$\vec v_{A/C}=\vec v_{B/A}+\vec v_{B/C}$`,r`$\vec v_{A/C}=\vec v_{A/B}-\vec v_{B/C}$`],0,'El subíndice repetido queda en el centro y desaparece.'],
['intermedio','La corriente de un río es más rápida que la barca. ¿Se puede llegar justo enfrente?',['Sí, apuntando mucho río arriba','Solo si el río es estrecho','No'],2,r`Haría falta $\sen\theta=u/v>1$.`],
['carrera','¿Qué magnitud es igual en dos sistemas que se mueven uno respecto a otro con velocidad constante, según Galileo?',['La energía cinética','La aceleración','La velocidad'],1,r`Al derivar $\vec v\,'=\vec v-\vec V$ con $\vec V$ constante desaparece $\vec V$.`],
['carrera','En el instante de máxima aproximación entre dos móviles con velocidad constante, ¿cómo son la posición relativa y la velocidad relativa?',['Perpendiculares','Paralelas','Iguales en módulo'],0,r`La derivada de $R^2$ es $2\vec R\cdot\vec w$ y se anula en el mínimo.`],
['carrera','¿Qué hipótesis de la transformación de Galileo abandona la relatividad especial?',['Que el espacio tiene tres dimensiones','Que las leyes físicas son iguales en los sistemas inerciales','Que el tiempo es el mismo para todos los observadores'],2,'El principio de relatividad se mantiene. Lo que cambia es el tiempo absoluto.']],
resumen:['Toda velocidad se mide respecto a algo.',r`$\vec v_{A/C}=\vec v_{A/B}+\vec v_{B/C}$, como suma de vectores.`,'Entre sistemas con velocidad relativa constante, la aceleración no cambia.','La transformación de Galileo falla cerca de la velocidad de la luz.'],
fuentes:[['OpenStax · Física universitaria, 4.5 Movimiento relativo en una y dos dimensiones',OS+'4-5-movimiento-relativo-en-una-y-dos-dimensiones'],['Wikipedia · Transformación de Galileo',wiki('Transformaci%C3%B3n_de_Galileo')],['Wikipedia · Sistema de referencia',wiki('Sistema_de_referencia')]]
})

ampliar('F02.10',{
minutos:75,
pregunta:'¿Por qué los huracanes del hemisferio norte giran en sentido contrario a las agujas del reloj?',
clave:r`Para lo que gira conviene medir con distancia y ángulo. El precio es que los ejes se mueven con el cuerpo y aparecen términos nuevos en la aceleración. Los mismos términos, vistos desde una plataforma giratoria como la Tierra, son la aceleración centrífuga y la de Coriolis.`,
objetivos:['Pasar de coordenadas polares a cartesianas y al revés.','Escribir la velocidad y la aceleración en polares.','Relacionar las aceleraciones medidas en un sistema fijo y en otro que gira.','Estimar el efecto de Coriolis en la Tierra y decidir cuándo importa.'],
requiere:['F02.07','F02.08','F02.09'],
abre:['F03.05','F03.11','F05.06'],
matematicas:[
{t:'Coordenadas polares',p:[
r`Un punto del plano se fija con su distancia al origen, $r$, y el ángulo con el eje $x$, $\theta$. El paso a cartesianas es $x=r\cos\theta$ e $y=r\sen\theta$. En sentido contrario, $r=\sqrt{x^2+y^2}$ y $\tg\theta=y/x$.`,
r`La calculadora solo da ángulos entre −90° y 90° al usar $\arctan(y/x)$. Si $x$ es negativa hay que sumar 180°.`]},
{nivel:'intermedio',t:'Los vectores unitarios polares giran',p:[
r`$\ur$ apunta hacia fuera desde el origen y $\uth$, en el sentido en que crece el ángulo:`,
{f:r`\ur=\cos\theta\,\hat\imath+\sen\theta\,\hat\jmath\qquad\uth=-\sen\theta\,\hat\imath+\cos\theta\,\hat\jmath`},
r`Al derivar respecto al tiempo con la regla de la cadena sale $\dot{\ur}=\dot\theta\,\uth$ y $\dot{\uth}=-\dot\theta\,\ur$. Ese es el origen de todos los términos nuevos.`]}],
niveles:{
base:[
{t:'Distancia y ángulo',p:[
r`Un radar no dice «el avión está 3 km al este y 4 km al norte». Dice «está a 5 km, con rumbo tal». Usa **coordenadas polares**, que son las naturales para lo que gira alrededor de un punto.`,
r`Hay dos maneras de moverse. Alejarse o acercarse cambia $r$: es la velocidad **radial**. Dar vueltas cambia el ángulo: es la velocidad **transversal**, que vale $r$ por la velocidad angular. Una mosca que camina del centro al borde de un disco que gira hace las dos cosas a la vez y, vista desde el suelo, dibuja una espiral.`]},
{t:'El mundo visto desde un tiovivo',p:[
r`Dos personas en un tiovivo en marcha se lanzan una pelota. Quien mira desde fuera ve que la pelota va recta. Ellas la ven desviarse hacia un lado. No hay ninguna fuerza que la tuerza: son ellas las que giran.`,
r`La Tierra es una plataforma giratoria muy lenta, de una vuelta al día. En una pelota de tenis el efecto no se nota. En el viento, que recorre miles de kilómetros durante días, sí. Se llama **efecto Coriolis**. En el hemisferio norte desvía hacia la derecha del movimiento y en el sur, hacia la izquierda.`]}],
intermedio:[
{t:'Velocidad y aceleración en polares',p:[
r`Se parte de $\vec r=r\,\ur$ y se deriva, recordando que $\ur$ también cambia:`,
{f:r`\vec v=\dot r\,\ur+r\dot\theta\,\uth`},
r`Al derivar otra vez salen cinco términos, que se agrupan en dos componentes:`,
{f:r`\vec a=\underbrace{\left(\ddot r-r\dot\theta^2\right)}_{a_r}\ur+\underbrace{\left(r\ddot\theta+2\dot r\dot\theta\right)}_{a_\theta}\uth`},
r`Con $r$ constante queda el movimiento circular: $a_r=-r\dot\theta^2$, hacia el centro, y $a_\theta=r\ddot\theta$. El término $2\dot r\dot\theta$ solo aparece si el cuerpo gira y a la vez se aleja o se acerca.`,
{figura:esquema({alto:240,titulo:'Vectores unitarios radial y transversal en un punto de una curva, con la velocidad separada en dos componentes',piezas:[
['linea',60,205,520,205],['linea',60,225,60,20],['texto',512,226,'x'],['texto',42,30,'y'],['texto',46,222,'O'],
['linea',60,205,250,110,{raya:true}],['arco',60,205,60,0,26.6,'θ'],['texto',150,145,'r'],
['flecha',250,110,330.5,69.8,'**v**_{r}',{color:'var(--c1)'}],['flecha',250,110,227.6,65.3,'**v**_{θ}',{color:'var(--c3)'}],['flecha',250,110,308,25.1,'',{color:'var(--c2)'}],
['linea',330.5,69.8,308,25.1,{raya:true}],['linea',227.6,65.3,308,25.1,{raya:true}],['texto',322,22,'**v**',{color:'var(--c2)'}],['circulo',250,110,5,{relleno:'var(--tinta)',color:'var(--tinta)'}]]}),pie:r`La velocidad es la suma de una parte radial, de valor $\dot r$, y otra transversal, de valor $r\dot\theta$. Siempre son perpendiculares entre sí.`},
r`No confundas estas componentes con las intrínsecas de [[F02.08]]. Las radiales se refieren al origen y las tangencial y normal, a la trayectoria. Solo coinciden en un movimiento circular con centro en el origen.`]},
{t:'Una línea recta escrita en polares',p:[
r`Un avión vuela en línea recta a velocidad constante $v$ y pasa a una distancia $b$ de un radar. No tiene aceleración. Aun así, para el radar $r$ y $\theta$ cambian de forma nada sencilla. Con $\theta$ medido desde el punto de máxima cercanía y $t=0$ en ese punto:`,
{f:r`r=\sqrt{b^2+v^2t^2}\qquad\dot r=\frac{v^2t}{r}\qquad\dot\theta=\frac{b\,v}{r^2}`},
r`Se pueden comprobar con números pequeños: $b=3\ud{m}$, $v=4\ud{m/s}$ y $t=1\ud{s}$. Entonces $r=5\ud{m}$, $\dot r=3,2\ud{m/s}$ y $r\dot\theta=5\cdot0,48=2,4\ud{m/s}$. El módulo es $\sqrt{3,2^2+2,4^2}=4\ud{m/s}$, como debe ser.`,
r`Que la aceleración sea nula obliga a que $\ddot r=r\dot\theta^2$, que no es cero. Es decir, $\ddot r$ por sí sola **no** es la aceleración radial. La otra componente nula, $r\ddot\theta+2\dot r\dot\theta=0$, equivale a que $r^2\dot\theta$ sea constante. Esa cantidad reaparece en las órbitas de los planetas, en [[F03.11]].`]}],
carrera:[
{t:'Derivar en un sistema que gira',p:[
r`Un sistema $S'$ gira respecto a uno fijo con velocidad angular $\vec\Omega$ y comparten origen. La derivada de cualquier vector $\vec A$ vista desde cada uno se relaciona así:`,
{f:r`\left(\frac{\dd\vec A}{\dd t}\right)_{\text{fijo}}=\left(\frac{\dd\vec A}{\dd t}\right)_{\text{gira}}+\vec\Omega\times\vec A`},
r`Se aplica dos veces a $\vec r$ y se obtiene la relación entre aceleraciones. Despejada la que mide quien gira:`,
{f:r`\vec a\,'=\vec a-\underbrace{2\,\vec\Omega\times\vec v\,'}_{\text{Coriolis}}-\underbrace{\vec\Omega\times(\vec\Omega\times\vec r)}_{\text{centrífuga}}-\underbrace{\dot{\vec\Omega}\times\vec r}_{\text{Euler}}`},
{lista:[r`La **de Coriolis**, $-2\vec\Omega\times\vec v\,'$, solo existe si el cuerpo se mueve respecto a la plataforma. Es perpendicular a $\vec v\,'$, así que cambia la dirección y no la rapidez.`,r`La **centrífuga** apunta hacia fuera del eje y vale $\Omega^2r_\perp$.`,'La **de Euler** aparece si la velocidad de giro cambia.']}]},
{t:'En la Tierra',p:[
r`La Tierra gira con $\Omega=7,292\cdot10^{-5}\ud{rad/s}$. La parte centrífuga va incluida en el valor de $g$ que se mide. Para un movimiento horizontal a velocidad $v$ en la latitud $\lambda$, la componente horizontal de la aceleración de Coriolis es`,
{f:r`a_C=2\,\Omega\,v\sen\lambda`},
r`Es máxima en los polos y nula en el ecuador. El aire que acude hacia una zona de baja presión en el hemisferio norte se desvía a su derecha y acaba girando alrededor en sentido antihorario. En el sur es al revés.`,
r`¿Cuándo importa? Se compara la rotación con la duración del movimiento mediante el **número de Rossby**, $\mathrm{Ro}=\frac{v}{f\,L}$, con $f=2\Omega\sen\lambda$ y $L$ el tamaño del sistema. En una borrasca de 1000 km con vientos de $10\ud{m/s}$, a 45°, $\mathrm{Ro}\approx0,1$ y Coriolis domina. En un lavabo, $\mathrm{Ro}$ es de miles o más: el sentido del remolino lo deciden la forma de la pila y el agua que ya se movía.`]},
{t:'Una piedra que cae se desvía hacia el este',p:[
r`Al soltar un cuerpo desde una altura $h$, con $v'\approx gt$ hacia abajo, la aceleración de Coriolis apunta al este y vale $2\,\Omega\,g\,t\cos\lambda$. Al integrar dos veces y poner $t=\sqrt{2h/g}$:`,
{f:r`d=\frac13\,\Omega\,g\cos\lambda\left(\frac{2h}{g}\right)^{3/2}`},
r`Es una aproximación de primer orden en $\Omega$ y sin aire. Visto desde fuera, lo alto de la torre está más lejos del eje y va más deprisa hacia el este que su base, y la piedra conserva esa ventaja. El factor exacto, un tercio, exige hacer la cuenta completa, porque la gravedad cambia un poco de dirección durante la caída.`]},
{t:'Tres dimensiones',p:[
r`En **cilíndricas** se añade una altura $z$ a las polares: $\vec v=\dot\varrho\,\hat u_\varrho+\varrho\dot\varphi\,\hat u_\varphi+\dot z\,\hat k$. En **esféricas**, con $\theta$ medido desde el eje $z$, $\vec v=\dot r\,\ur+r\dot\theta\,\uth+r\sen\theta\,\dot\varphi\,\hat u_\varphi$. Se elige el sistema que respeta la simetría del problema: cilíndricas para un eje y esféricas para un centro.`]}]},
formulas:[
{n:'Velocidad en polares',f:r`\vec v=\dot r\,\ur+r\dot\theta\,\uth`,d:r`$r$ en metros y $\dot\theta$ en rad/s. Su módulo es $\sqrt{\dot r^2+r^2\dot\theta^2}$.`},
{n:'Aceleración en polares',f:r`\vec a=\left(\ddot r-r\dot\theta^2\right)\ur+\left(r\ddot\theta+2\dot r\dot\theta\right)\uth`,d:'Vale para cualquier movimiento plano, con el origen en un punto fijo.'},
{n:'Sistema en rotación',f:r`\vec a\,'=\vec a-2\,\vec\Omega\times\vec v\,'-\vec\Omega\times(\vec\Omega\times\vec r)-\dot{\vec\Omega}\times\vec r`,d:r`$\vec v\,'$ y $\vec a\,'$ se miden desde el sistema que gira. Los dos orígenes coinciden.`},
{n:'Coriolis horizontal en la Tierra',f:r`a_C=2\,\Omega\,v\sen\lambda`,d:r`$\Omega=7,292\cdot10^{-5}\ud{rad/s}$ y $\lambda$ es la latitud.`}],
ejemplo:{t:'Caminar por un carrusel',p:[
r`Un carrusel gira a $0,6\ud{rad/s}$ constantes. Una persona camina por él desde el centro hacia fuera a $1,2\ud{m/s}$ respecto al suelo del carrusel. Calcula su velocidad y su aceleración vistas desde fuera cuando está a 3 m del centro.`,
{pasos:[
['Datos en polares',r`$r=3\ud{m}$, $\dot r=1,2\ud{m/s}$, $\ddot r=0$, $\dot\theta=0,6\ud{rad/s}$ y $\ddot\theta=0$.`],
['Velocidad',r`$v_r=1,2\ud{m/s}$ y $v_\theta=3\cdot0,6=1,8\ud{m/s}$. El módulo es $\sqrt{1,2^2+1,8^2}=2,16\ud{m/s}$.`],
['Aceleración radial',r`$a_r=0-3\cdot0,6^2=-1,08\ud{m/s^2}$, hacia el centro.`],
['Aceleración transversal',r`$a_\theta=0+2\cdot1,2\cdot0,6=1,44\ud{m/s^2}$.`],
['Total',r`$a=\sqrt{1,08^2+1,44^2}=1,8\ud{m/s^2}$.`]]}],
fin:[r`Para ella misma, camina en línea recta y a velocidad constante: $\vec a\,'=0$. Aun así, nota que tiene que apoyarse hacia un lado. Es el término de Coriolis, de $1,44\ud{m/s^2}$, que aquí supera al centrífugo.`],
comprueba:[['hypot(1.2[m/s],3[m]*0.6[rad/s])',2.16,'m/s'],['-3[m]*(0.6[rad/s])^2',-1.08,'m/s^2'],['2*1.2[m/s]*0.6[rad/s]',1.44,'m/s^2'],['hypot(3[m]*(0.6[rad/s])^2,2*1.2[m/s]*0.6[rad/s])',1.8,'m/s^2'],['10[m/s]/(2*2*pi/86164[s]*sen(45[°])*1000[km])',0.097,''],['r=hypot(3[m],4[m/s]*1[s]); (4[m/s])^2*1[s]/r',3.2,'m/s'],['r=hypot(3[m],4[m/s]*1[s]); 3[m]*4[m/s]/r',2.4,'m/s']]},
ejercicios:[
{nivel:'base',p:r`Un punto está en $r=8\ud{m}$ y $\theta=35^\circ$. ¿Cuánto vale su coordenada $x$?`,calc:'8[m]*cos(35[°])',r:6.55,u:'m',pista:r`$x=r\cos\theta$.`,sol:r`$x=8\cos35^\circ=6,55\ud{m}$.`},
{nivel:'base',p:r`¿Qué ángulo polar, entre 0° y 360°, tiene el punto $x=-3\ud{m}$, $y=4\ud{m}$?`,calc:'atan2(4[m],-3[m])',r:127,u:'°',pista:'Haz un dibujo. Está en el segundo cuadrante.',sol:r`$\arctan(4/{-3})=-53,1^\circ$. Como $x<0$, se suman 180°: $126,9^\circ$, que redondeado es $127^\circ$.`},
{nivel:'intermedio',p:r`Una hormiga se mueve según $r=0,5\,t$ y $\theta=2t$, en metros, radianes y segundos. ¿Qué rapidez lleva en $t=3\ud{s}$?`,calc:'hypot(0.5[m/s], 0.5[m/s]*3[s]*2[rad/s])',r:3.04,u:'m/s',pista:r`$v_r=\dot r$ y $v_\theta=r\dot\theta$.`,sol:r`$v_r=0,5\ud{m/s}$. Con $r=1,5\ud{m}$, $v_\theta=1,5\cdot2=3\ud{m/s}$. La rapidez es $\sqrt{0,25+9}=3,04\ud{m/s}$.`},
{nivel:'intermedio',p:r`Un cuerpo cumple $r=2+t^2$ (en metros, con $t$ en segundos) y gira con $\dot\theta=1,5\ud{rad/s}$ constante. ¿Cuánto vale su aceleración radial en $t=1\ud{s}$, con su signo?`,calc:'2[m/s^2]-3[m]*(1.5[rad/s])^2',r:-4.75,u:'m/s^2',pista:r`$a_r=\ddot r-r\dot\theta^2$.`,sol:r`$\ddot r=2\ud{m/s^2}$ y $r=3\ud{m}$. $a_r=2-3\cdot2,25=-4,75\ud{m/s^2}$. Se aleja y, aun así, su aceleración radial apunta hacia dentro.`},
{nivel:'carrera',p:'Un tren de alta velocidad circula a 300 km/h a 40° de latitud norte. ¿Cuánto vale la componente horizontal de la aceleración de Coriolis? Usa un periodo de rotación de 86 164 s.',calc:'2*2*pi/86164[s]*300[km/h]*sen(40[°])',r:0.00781,u:'m/s^2',pista:r`$a_C=2\Omega v\sen\lambda$, con la velocidad en m/s.`,sol:r`$2\cdot7,292\cdot10^{-5}\cdot83,3\cdot0,643=0,00781\ud{m/s^2}$, hacia la derecha de la marcha. Es menos de una milésima de $g$.`},
{nivel:'carrera',p:'Se suelta una bola desde 100 m de altura a 40° de latitud. ¿Cuántos centímetros se desvía hacia el este, sin aire? Usa un periodo de rotación de 86 164 s.',calc:'(1/3)*2*pi/86164[s]*g*cos(40[°])*(2*100[m]/g)^1.5',r:1.68,u:'cm',pista:r`$d=\frac13\Omega g\cos\lambda\,(2h/g)^{3/2}$.`,sol:r`$(200/9,81)^{3/2}=92,1\ud{s^3}$. $d=\frac13\cdot7,292\cdot10^{-5}\cdot9,81\cdot0,766\cdot92,1=0,0168\ud{m}=1,68\ud{cm}$. Cualquier brisa lo tapa.`}],
errores:[
[r`Escribir $a_r=\ddot r$`,r`Falta $-r\dot\theta^2$. En un movimiento circular $\ddot r=0$ y, sin embargo, hay aceleración hacia el centro.`],
['Atribuir a Coriolis el remolino del lavabo','A esa escala el efecto es miles de veces menor que los movimientos casuales del agua.'],
['Mezclar el punto de vista fijo con el que gira','La aceleración centrífuga y la de Coriolis solo se añaden al trabajar desde el sistema en rotación. En el sistema fijo no aparecen.']],
test:[
['base',r`Un punto tiene $r=2\ud{m}$ y $\theta=90^\circ$. ¿Cuáles son sus coordenadas cartesianas?`,[r`$(2,\,0)\ud{m}$`,r`$(0,\,2)\ud{m}$`,r`$(2,\,90)\ud{m}$`],1,r`$x=2\cos90^\circ=0$ e $y=2\sen90^\circ=2$.`],
['base','Una mosca está parada sobre un disco que gira. Vista desde el suelo, ¿qué velocidad tiene?',['Solo transversal','Solo radial','Ninguna'],0,'Su distancia al centro no cambia. Solo cambia el ángulo.'],
['base','¿Hacia qué lado desvía el efecto Coriolis a los cuerpos en movimiento en el hemisferio sur?',['Hacia la derecha','Hacia arriba','Hacia la izquierda'],2,'En el norte es hacia la derecha y en el sur, al revés.'],
['intermedio',r`En un movimiento circular uniforme con centro en el origen, ¿cuánto vale $a_r$?`,['Cero',r`$-r\dot\theta^2$`,r`$2\dot r\dot\theta$`],1,r`$\ddot r=0$ y queda el término hacia el centro.`],
['intermedio',r`¿Por qué aparecen términos nuevos en la aceleración en polares?`,['Porque los ángulos no tienen unidades','Porque se usa otro origen',r`Porque $\ur$ y $\uth$ cambian de dirección`],2,'Las derivadas de los vectores unitarios no son cero, a diferencia de los cartesianos.'],
['intermedio',r`¿Cuándo es distinto de cero el término $2\dot r\dot\theta$?`,['Cuando el cuerpo gira y cambia su distancia al origen','Siempre que el cuerpo gira','Siempre que el cuerpo se aleja'],0,'Hacen falta las dos cosas a la vez.'],
['carrera','¿Puede la aceleración de Coriolis cambiar la rapidez medida en el sistema que gira?',['Sí, siempre la aumenta','No, porque es perpendicular a la velocidad relativa','Solo en el ecuador'],1,r`$\vec v\,'\cdot(\vec\Omega\times\vec v\,')=0$.`],
['carrera','¿En qué lugar de la Tierra es nula la componente horizontal de Coriolis para un movimiento horizontal?',['En el ecuador','En los polos','En los trópicos'],0,r`Es proporcional a $\sen\lambda$.`],
['carrera','El número de Rossby de un movimiento es mucho mayor que 1. ¿Qué indica?',['Que la rotación de la Tierra domina','Que el movimiento es turbulento','Que la rotación de la Tierra apenas influye'],2,r`$\mathrm{Ro}=v/(fL)$ grande significa que el movimiento dura mucho menos que un giro.`]],
resumen:[r`En polares, $\vec v=\dot r\,\ur+r\dot\theta\,\uth$.`,r`La aceleración añade los términos $-r\dot\theta^2$ y $2\dot r\dot\theta$ porque los ejes giran.`,'Desde un sistema en rotación se ven aceleraciones centrífuga, de Coriolis y de Euler.','Coriolis importa en movimientos largos y lentos, como los vientos, no en un lavabo.'],
fuentes:[['Wikipedia · Coordenadas polares',wiki('Coordenadas_polares')],['Wikipedia · Efecto Coriolis',wiki('Efecto_Coriolis')],['MIT OpenCourseWare · 16.07 Dinámica, apuntes de clase (inglés)','https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/pages/lecture-notes/']]
})
