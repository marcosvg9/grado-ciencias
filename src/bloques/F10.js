// Bloque F10 · Óptica
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-3/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t
const MIT=['MIT OpenCourseWare · 2.71 Optics, diapositivas de clase','https://ocw.mit.edu/courses/2-71-optics-spring-2009/pages/lecture-slides/']

ampliar('F10.01',{
minutos:50,
pregunta:'¿Qué es la luz, si unas veces parece un rayo y otras una onda?',
clave:r`Es una **onda electromagnética**, y además reparte su energía en paquetes, los **fotones**. Si los objetos son mucho mayores que su longitud de onda, media milésima de milímetro, basta con dibujar rayos rectos. En un material avanza más despacio que en el vacío, y ese retraso se mide con el **índice de refracción**.`,
objetivos:['Elegir entre rayos, ondas y fotones según el problema.','Relacionar color, frecuencia, longitud de onda y energía.','Usar el índice de refracción y el camino óptico.','Explicar de dónde sale el índice.'],
requiere:['F09.04','F09.05'],
abre:['F10.02','F10.06','F13.01'],
matematicas:[
{t:'Potencias de diez y nanómetros',p:[
r`$1\ud{nm}=10^{-9}\ud{m}$. Al dividir potencias se restan los exponentes: $\frac{3\cdot10^8}{5\cdot10^{-7}}=0,6\cdot10^{15}=6\cdot10^{14}$. Con la luz visible salen siempre frecuencias de unos $10^{14}\ud{Hz}$. Si sale otra cosa, hay un error de unidades.`]},
{nivel:'carrera',t:'Índice complejo',p:[
r`Si $n=n'+i\kappa$, la onda $e^{i(nk_0x-\omega t)}$ se separa en $e^{i(n'k_0x-\omega t)}\,e^{-\kappa k_0x}$. La parte real cambia la velocidad y la imaginaria apaga la onda.`]}],
niveles:{
base:[
{t:'Tres maneras de mirarla',p:[
{lista:['**Rayos.** La luz va en línea recta y deja sombras con bordes nítidos. Sirve para espejos, lentes y cámaras.','**Ondas.** Al pasar por agujeros muy pequeños se abre, y dos luces pueden anularse. Sirve para los colores de una pompa de jabón o el límite de un microscopio.','**Fotones.** Cuando un material absorbe o emite luz, lo hace en paquetes enteros. Sirve para placas solares, cámaras digitales y la vista.']},
'No son teorías enfrentadas. Cada una incluye a la anterior, y se elige la más sencilla que explique lo que se ve.']},
{t:'Colores y velocidad',p:[
r`Lo que llamamos luz es una rendija estrecha dentro de una familia enorme, que va de las ondas de radio a los rayos gamma. El ojo ve entre unos $400\ud{nm}$, violeta, y $700\ud{nm}$, rojo.`,
{tabla:{cab:['Radiación','Longitud de onda'],filas:[['Radio','de 1 mm a kilómetros'],['Infrarrojo','de 700 nm a 1 mm'],['Visible','de 400 a 700 nm'],['Ultravioleta','de 10 a 400 nm'],['Rayos X','de 0,01 a 10 nm'],['Rayos gamma','menos de 0,01 nm']]}},
r`En el vacío todas van a $c=299\,792\,458\ud{m/s}$. Tardan $8,3$ minutos en llegar desde el Sol. En el agua, la luz va a las tres cuartas partes de esa velocidad, y en el vidrio, a dos tercios. El **índice de refracción** es`,
{f:r`n=\frac cv`},
r`Vale $1$ en el vacío, $1,0003$ en el aire, $1,33$ en el agua, unos $1,52$ en el vidrio corriente y $2,42$ en el diamante.`]}],
intermedio:[
{t:'Frecuencia, longitud de onda y energía',p:[
{f:r`c=\lambda_0f\qquad\qquad E=hf=\frac{hc}{\lambda_0}`},
r`con $h=6,626\cdot10^{-34}\ud{J\,s}$. En la práctica, $E(\text{eV})=\frac{1240}{\lambda_0(\text{nm})}$. Un fotón rojo lleva $1,8\ud{eV}$ y uno violeta, $3,1$. Uno ultravioleta ya puede romper enlaces, y por eso el sol quema y una bombilla roja, por fuerte que sea, no.`,
r`Al entrar en un material, la frecuencia **no cambia**: los electrones del material oscilan al ritmo que les impone la onda. Cambian la velocidad y la longitud de onda, $\lambda=\frac{\lambda_0}{n}$. El color que se percibe es el mismo.`]},
{t:'El camino óptico',p:[
r`Un trozo de material de grosor $d$ retrasa la luz tanto como una distancia $nd$ de vacío. A $nd$ se le llama **camino óptico**, y es lo que cuenta en las interferencias. El tiempo es $t=\frac{nd}{c}$.`,
r`**Principio de Fermat**: entre dos puntos, la luz sigue el camino cuyo tiempo es estacionario, casi siempre el mínimo. Es como un socorrista que corre más rápido de lo que nada: no va en línea recta hacia el bañista, sino que hace más camino por la arena. De este principio salen la reflexión, la refracción y los espejismos.`]}],
carrera:[
{t:'De dónde sale el índice',p:[
r`De las ecuaciones de Maxwell en un material ([[F11.12]]), $n=\sqrt{\varepsilon_r\mu_r}\approx\sqrt{\varepsilon_r}$. La onda hace oscilar a los electrones, y estos emiten su propia onda, retrasada. La suma de todas avanza más despacio. No es que los fotones se paren en cada átomo.`,
r`Si cada electrón está sujeto como un oscilador ([[F09.03]]), con frecuencia propia $\omega_0$ y rozamiento $\gamma$, y hay $N$ por unidad de volumen,`,
{f:r`n^2=1+\frac{Ne^2}{\varepsilon_0m}\,\frac{1}{\omega_0^2-\omega^2-i\gamma\omega}`},
r`Es el **modelo de Lorentz**. Explica casi todo a la vez. Lejos de la resonancia el material es transparente y $n$ crece con la frecuencia: la **dispersión normal**. En la resonancia absorbe. En un metal los electrones están libres, $\omega_0=0$, y por debajo de la frecuencia de plasma $n^2<0$: la onda no entra y se refleja. Por eso brillan los metales, y por eso la radio rebota en la ionosfera.`]},
{t:'Cuándo valen los rayos',p:[
r`Al sustituir $\psi=A\,e^{ik_0S(\vec r)}$ en la ecuación de ondas y hacer $\lambda\to0$ queda la **ecuación iconal**, $|\nabla S|^2=n^2$. Los rayos son las líneas perpendiculares a las superficies $S=$ constante. Donde el índice cambia poco a poco, se curvan:`,
{f:r`\frac{\dd}{\dd s}\left(n\frac{\dd\vec r}{\dd s}\right)=\nabla n`},
r`hacia donde $n$ es mayor. El aire caliente sobre el asfalto tiene menos índice y curva la luz del cielo hacia arriba: se ve un charco que no existe. La aproximación de rayos falla si una abertura $a$ deja de ser grande frente a $\sqrt{\lambda L}$, con $L$ la distancia a la pantalla.`,
r`La luz puede ir en un material con $v_f>c$, como ocurre con los rayos X, cuyo índice es un poco menor que $1$. La información sigue sin superar $c$ ([[F09.08]]).`]}]},
formulas:[
{n:'Índice de refracción',f:r`n=\frac cv`,d:r`$c=299\,792\,458\ud{m/s}$, exacta por definición del metro.`},
{n:'Longitud de onda en un medio',f:r`\lambda=\frac{\lambda_0}{n}`,d:'La frecuencia no cambia.'},
{n:'Energía de un fotón',f:r`E=\frac{hc}{\lambda_0}`,d:r`$\frac{1240}{\lambda}$ en electronvoltios, con $\lambda$ en nanómetros.`},
{n:'Camino óptico',f:r`\Lambda=\int n\,\dd s`,d:'Distancia equivalente en el vacío. Estacionario según Fermat.'}],
ejemplo:{t:'Un láser verde en el agua',p:[
r`Un puntero láser de $532\ud{nm}$ y $1,0\ud{mW}$ atraviesa un acuario de $40\ud{cm}$ de agua, con $n=1,333$. Halla la frecuencia, la longitud de onda en el agua, el retraso respecto al vacío y los fotones que emite por segundo.`,
{pasos:[
['Frecuencia',r`$\frac{2,998\cdot10^8}{532\cdot10^{-9}}=5,64\cdot10^{14}\ud{Hz}$, igual dentro y fuera.`],
['En el agua',r`$\frac{532}{1,333}=399\ud{nm}$. Sigue siendo verde.`],
['Retraso',r`$\frac{(n-1)d}{c}=\frac{0,333\cdot0,40}{2,998\cdot10^8}=0,44\ud{ns}$.`],
['Energía de un fotón',r`$\frac{1240}{532}=2,33\ud{eV}=3,73\cdot10^{-19}\ud{J}$.`],
['Fotones por segundo',r`$\frac{1,0\cdot10^{-3}}{3,73\cdot10^{-19}}=2,7\cdot10^{15}$.`]]}],
fin:['Con tantos fotones, la luz de un puntero parece continua. En la oscuridad total, el ojo puede notar un destello del que solo llegan a la retina unos pocos fotones.'],
comprueba:[['2.998e8[m/s]/(532[nm])/1e14',5.635,'Hz'],['532[nm]/1.333',399.1,'nm'],['0.333*40[cm]/(2.998e8[m/s])',0.4443,'ns'],['6.626e-34[J*s]*2.998e8[m/s]/(532[nm])',2.331,'eV'],['1[mW]*532[nm]/(6.626e-34[J*s]*2.998e8[m/s])/1e15',2.678,'1/s']]},
ejercicios:[
{nivel:'base',p:'¿A qué velocidad va la luz en el diamante, en miles de kilómetros por segundo? n = 2,42.',calc:'299.792/2.42',r:123.9,u:'',pista:r`$v=\frac cn$.`,sol:r`$\frac{299,8}{2,42}=123,9$ miles de kilómetros por segundo.`},
{nivel:'base',p:'La Luna está a 384 000 km. ¿Cuánto tarda su luz en llegar?',calc:'384000[km]/(2.998e8[m/s])',r:1.28,u:'s',pista:'Distancia entre velocidad.',sol:r`$\frac{3,84\cdot10^8}{2,998\cdot10^8}=1,28\ud{s}$.`},
{nivel:'intermedio',p:'¿Qué energía tiene un fotón ultravioleta de 300 nm, en electronvoltios?',calc:'6.626e-34[J*s]*2.998e8[m/s]/(300[nm])',r:4.13,u:'eV',pista:r`$\frac{1240}{\lambda}$.`,sol:r`$\frac{1240}{300}=4,13\ud{eV}$. Basta para dañar el ADN.`},
{nivel:'intermedio',p:'Una luz tiene 450 nm en un vidrio de índice 1,50. ¿Cuál es su longitud de onda en el vacío?',calc:'450[nm]*1.5',r:675,u:'nm',pista:'Dentro del vidrio es más corta.',sol:r`$450\cdot1,50=675\ud{nm}$, roja.`},
{nivel:'carrera',p:'¿Por debajo de qué longitud de onda deja de reflejar un metal con una energía de plasma de 5,9 eV, como el sodio?',calc:'6.626e-34[J*s]*2.998e8[m/s]/(5.9[eV])',r:210,u:'nm',pista:'Un fotón con esa energía.',sol:r`$\frac{1240}{5,9}=210\ud{nm}$. El sodio es transparente en el ultravioleta lejano.`},
{nivel:'carrera',p:'¿Cuántas longitudes de onda más caben en 1 mm de vidrio de índice 1,52 que en 1 mm de vacío? λ₀ = 600 nm.',calc:'0.52*1[mm]/(600[nm])',r:867,u:'',pista:r`$\frac{(n-1)d}{\lambda_0}$.`,sol:r`$\frac{0,52\cdot10^{-3}}{600\cdot10^{-9}}=867$. Un cambio minúsculo del grosor se nota enseguida.`}],
errores:[
['Creer que la luz cambia de color al entrar en el agua','El ojo responde a la frecuencia, que es la misma.'],
['Pensar que un haz láser se ve de lado en el vacío','Solo se ve si algo, como el polvo, desvía luz hacia el ojo.'],
['Tratar fotones y ondas como dos cosas que se turnan','Es un solo objeto cuántico. Cambia lo que se mide.']],
test:[
['base','¿Qué mide el índice de refracción?',['Cuánto brilla un material','Cuántas veces más despacio va la luz','Cuánta luz absorbe por metro'],1,r`$n=\frac cv$.`],
['base','¿Cuál tiene mayor longitud de onda?',['La luz roja','La luz azul','Los rayos X'],0,'Unos 700 nm.'],
['base','¿Qué modelo basta para diseñar un espejo de baño?',['El de fotones','El de ondas','El de rayos'],2,'El espejo es enorme comparado con la longitud de onda.'],
['intermedio','¿Qué no cambia cuando la luz pasa del aire al vidrio?',['La frecuencia','La longitud de onda','La velocidad'],0,'El material oscila al ritmo de la onda.'],
['intermedio','Dos fotones, uno rojo y uno azul. ¿Cuál lleva más energía?',['El rojo','Los dos la misma','El azul'],2,r`$E=\frac{hc}{\lambda}$.`],
['intermedio','¿Qué dice el principio de Fermat?',['Que la luz sigue el camino más corto','Que la luz sigue un camino de tiempo estacionario','Que la luz siempre viaja en línea recta'],1,'El más rápido no siempre es el más corto.'],
['carrera','¿Por qué refleja la luz un metal pulido?',['Porque sus átomos están muy juntos','Porque $n^2$ es negativo por debajo de la frecuencia de plasma','Porque tiene un índice muy alto en el visible'],1,'La onda no puede propagarse dentro.'],
['carrera','¿Hacia dónde se curva un rayo en un medio no uniforme?',['Hacia donde el índice es mayor','Hacia donde el índice es menor','Siempre hacia abajo'],0,'Hacia donde va más despacio.'],
['carrera',r`¿Qué indica la parte imaginaria de $n$?`,['La velocidad de grupo','Un error del modelo','La absorción'],2,'La amplitud cae de forma exponencial.']],
resumen:['La luz visible es una onda electromagnética de 400 a 700 nm, y su energía va en fotones.',r`En un medio va a $\frac cn$ y su longitud de onda es $\frac{\lambda_0}{n}$. La frecuencia no cambia.`,r`Un fotón lleva $\frac{hc}{\lambda_0}$.`,'Los rayos son la aproximación para objetos grandes frente a la longitud de onda.'],
fuentes:[['OpenStax · Física universitaria, 1.1 La propagación de la luz',OS+'1-1-la-propagacion-de-la-luz'],['OpenStax · Física universitaria, 1.6 Principio de Huygens',OS+'1-6-principio-de-huygens'],['Wikipedia · Refracción',wiki('Refracci%C3%B3n')]]
})

ampliar('F10.02',{
minutos:50,
pregunta:'¿Por qué una piscina parece menos honda de lo que es?',
clave:r`Porque los rayos se **doblan** al salir del agua, y el cerebro los prolonga en línea recta hasta un punto que está más arriba. La luz cambia de dirección siempre que cambia de velocidad. Cuánto se dobla lo dice la ley de Snell, y si sale muy inclinada, ya no puede salir: se refleja entera.`,
objetivos:['Aplicar las leyes de la reflexión y de Snell.','Calcular el ángulo límite.','Hallar profundidades aparentes.','Usar las ecuaciones de Fresnel para saber cuánta luz se refleja.'],
requiere:['F10.01'],
abre:['F10.03','F10.08','F10.10'],
matematicas:[
{t:'Seno e inverso del seno',p:[
r`En óptica los ángulos se miden desde la **normal**, la perpendicular a la superficie. $\arcsen x$ da el ángulo cuyo seno es $x$, y solo existe si $x\le1$. Cuando una cuenta pide el $\arcsen$ de $1,2$, la calculadora da error y la física también: ese rayo no existe.`]},
{nivel:'carrera',t:'Un mínimo con derivadas',p:[
r`El tiempo por un camino que cruza la superficie en $x$ es $t=\frac{n_1\sqrt{a^2+x^2}+n_2\sqrt{b^2+(d-x)^2}}{c}$. Al derivar aparecen $\frac{x}{\sqrt{a^2+x^2}}=\sen\theta_1$ y su análogo. Igualar a cero da $n_1\sen\theta_1=n_2\sen\theta_2$.`]}],
niveles:{
base:[
{t:'Rebotar',p:[
'En una superficie lisa, la luz rebota como una bola de billar: el ángulo con el que llega es el mismo con el que sale. Es la reflexión **especular**, la de un espejo.',
'Una pared blanca también refleja casi toda la luz, pero su superficie es rugosa a escala microscópica y cada rayo sale por un lado. Es la reflexión **difusa**. Gracias a ella vemos los objetos desde cualquier sitio, y por eso de noche deslumbra una carretera mojada: el agua alisa el asfalto.']},
{t:'Doblarse',p:[
'Al entrar en el agua, la luz va más despacio y se acerca a la normal. Al salir, se aleja. Es como un carrito que pasa de lado del asfalto a la arena: la rueda que entra primero se frena, y el carrito gira.',
{figura:esquema({alto:280,titulo:'Un rayo de luz que pasa del aire al agua, con su reflejo',piezas:[
['trazo','M20 140H540V270H20Z',{color:'none',relleno:'var(--c1)'}],['linea',20,140,540,140,{color:'var(--tinta)'}],['linea',280,20,280,260,{raya:true}],
['flecha',130,20,280,140,'',{color:'var(--c2)'}],['flecha',280,140,430,20,'',{color:'var(--gris)'}],['flecha',280,140,367,260,'',{color:'var(--c2)'}],
['texto',235,70,'\u03b8_{1}',{}],['texto',325,70,'\u03b8_{1}',{}],['texto',298,220,'\u03b8_{2}',{}],['texto',60,125,'aire',{}],['texto',60,165,'agua',{}]]}),pie:'Parte de la luz se refleja con el mismo ángulo y parte entra, más cerca de la normal.'},
'Por eso una pajita parece partida en un vaso, y un pez está más hondo y más cerca de lo que parece. Un pescador con arpón apunta por debajo del pez.',
r`Si la luz va del agua al aire con mucha inclinación, no sale: el agua actúa como un espejo perfecto. Es la **reflexión total**. Un buzo que mira arriba ve todo el exterior metido en un círculo, y alrededor, el fondo reflejado. Las fibras ópticas guían la luz así.`]}],
intermedio:[
{t:'La ley de Snell',p:[
{f:r`n_1\sen\theta_1=n_2\sen\theta_2`},
r`El rayo incidente, el reflejado, el refractado y la normal están en un mismo plano. Al pasar a un medio de índice mayor, el rayo se acerca a la normal.`,
r`El **ángulo límite** se da cuando el rayo refractado sale rasante, $\theta_2=90^\circ$:`,
{f:r`\sen\theta_c=\frac{n_2}{n_1}\qquad(n_1>n_2)`},
{tabla:{cab:['De … al aire','Índice','Ángulo límite'],filas:[['Agua','1,333','48,6°'],['Vidrio corriente','1,52','41,1°'],['Diamante','2,419','24,4°']]}},
r`En el diamante es tan pequeño que la luz rebota varias veces antes de encontrar una salida. El tallado la dirige hacia arriba, y de ahí su brillo.`]},
{t:'Profundidad aparente',p:[
r`Si se mira casi en vertical, los ángulos son pequeños y $\sen\theta\approx\tg\theta$. Un objeto a profundidad $h$ parece estar a`,
{f:r`h'=\frac{n_2}{n_1}h`},
r`En el agua, $h'\approx\frac34h$. Al atravesar un cristal de caras paralelas, el rayo sale paralelo al que entró, solo un poco desplazado. Por eso una ventana no deforma lo que se ve.`]}],
carrera:[
{t:'Por qué es así',p:[
r`Las ondas a los dos lados tienen que coincidir en toda la superficie, en todo momento. Eso obliga a que la frecuencia y la componente de $\vec k$ **paralela** a la superficie sean las mismas: $k_1\sen\theta_1=k_2\sen\theta_2$. Con $k=nk_0$, es la ley de Snell. Vale para cualquier onda, también para el sonido o un terremoto.`,
r`En la reflexión total, la componente perpendicular es imaginaria. Hay una onda **evanescente** que se apaga en una fracción de la longitud de onda y no lleva energía. Si se acerca otro vidrio a esa distancia, parte de la luz pasa. Es el equivalente del efecto túnel ([[F13.05]]), y se usa en algunos lectores de huellas.`]},
{t:'Cuánta luz se refleja',p:[
r`Las condiciones de Maxwell en la superficie dan las **ecuaciones de Fresnel** para las dos polarizaciones, perpendicular ($s$) y paralela ($p$) al plano de incidencia:`,
{f:r`r_s=\frac{n_1\cos\theta_1-n_2\cos\theta_2}{n_1\cos\theta_1+n_2\cos\theta_2}`},
{f:r`r_p=\frac{n_2\cos\theta_1-n_1\cos\theta_2}{n_2\cos\theta_1+n_1\cos\theta_2}`},
r`La parte de energía que se refleja es $R=r^2$. De frente, $R=\left(\frac{n_1-n_2}{n_1+n_2}\right)^2$: un $4\ud{\%}$ en cada cara de un vidrio.`,
{figura:grafica({x:[0,90],y:[0,1],ejeX:'ángulo de incidencia (°)',ejeY:'parte reflejada',titulo:'Reflexión en un vidrio de índice 1,5 según el ángulo y la polarización',series:[['perpendicular (s)',0],['paralela (p)',1]].map(([nombre,p])=>({nombre,f:g=>{const a=g*Math.PI/180,b=Math.asin(Math.sin(a)/1.5),c=Math.cos(a),d=Math.cos(b);return (p?(1.5*c-d)/(1.5*c+d):(c-1.5*d)/(c+1.5*d))**2}})),marcas:[{x:56.3,y:0,texto:'Brewster'}]}),pie:'A 56° no se refleja nada de luz con polarización paralela. Rasante, se refleja todo.'},
r`En el **ángulo de Brewster**, $\tg\theta_B=\frac{n_2}{n_1}$, $r_p=0$: la luz reflejada queda polarizada ([[F10.08]]). Al acercarse a $90^\circ$, cualquier superficie lisa se convierte en un espejo. Se comprueba mirando una mesa casi a ras.`,
r`El signo de $r$ también cuenta. Al reflejarse en un medio de índice **mayor**, a incidencia normal, la onda se invierte: es un salto de fase de $\pi$, decisivo en las interferencias de láminas finas.`]}]},
formulas:[
{n:'Ley de Snell',f:r`n_1\sen\theta_1=n_2\sen\theta_2`,d:'Ángulos medidos desde la normal.'},
{n:'Ángulo límite',f:r`\sen\theta_c=\frac{n_2}{n_1}`,d:r`Solo si $n_1>n_2$. Por encima, reflexión total.`},
{n:'Profundidad aparente',f:r`h'=\frac{n_2}{n_1}h`,d:'Mirando casi en perpendicular.'},
{n:'Reflexión de frente',f:r`R=\left(\frac{n_1-n_2}{n_1+n_2}\right)^2`,d:'Parte de la energía reflejada.'},
{n:'Ángulo de Brewster',f:r`\tg\theta_B=\frac{n_2}{n_1}`,d:'La luz reflejada sale polarizada por completo.'}],
ejemplo:{t:'Una linterna en el fondo',p:[
r`En una piscina de $2,0\ud{m}$ de profundidad, una linterna en el fondo apunta hacia arriba con distintos ángulos. ¿Con qué ángulo sale un rayo que llega a la superficie a $30^\circ$ de la vertical? ¿Desde qué ángulo ya no sale? ¿Qué radio tiene el círculo de luz en la superficie? ¿Qué profundidad aparenta?`,
{pasos:[
['Rayo a 30°',r`$\sen\theta_2=1,333\cdot0,5=0,667$, y $\theta_2=41,8^\circ$.`],
['Ángulo límite',r`$\arcsen\frac{1}{1,333}=48,6^\circ$.`],
['Radio del círculo',r`$2,0\cdot\tg48,6^\circ=2,27\ud{m}$.`],
['Profundidad aparente',r`$\frac{2,0}{1,333}=1,50\ud{m}$, vista desde arriba.`],
['Luz que se pierde de frente',r`$\left(\frac{0,333}{2,333}\right)^2=2,0\ud{\%}$.`]]}],
fin:['Medio metro de diferencia entre lo que se ve y lo que hay. Es una de las razones por las que alguien que no sabe nadar se confía en una piscina.'],
comprueba:[['asen(1.333*0.5)',41.8,'°'],['asen(1/1.333)',48.6,'°'],['2[m]*tan(asen(1/1.333))',2.269,'m'],['(0.333/2.333)^2',2.04,'%'],['asen(1/2.419)',24.4,'°'],['atan(1.5)',56.3,'°']]},
ejercicios:[
{nivel:'base',p:'Un rayo llega a un espejo a 25° de la normal. ¿Qué ángulo forman el rayo que llega y el que sale?',calc:'2*25[°]',r:50,u:'°',pista:'Sale con el mismo ángulo, al otro lado.',sol:r`$25+25=50^\circ$.`},
{nivel:'base',p:'Una moneda está bajo 60 cm de agua. ¿A qué profundidad parece estar, vista desde arriba? n = 1,33. En centímetros.',calc:'60[cm]/1.33',r:45.1,u:'cm',pista:'Divide entre el índice.',sol:r`$\frac{60}{1,33}=45,1\ud{cm}$.`},
{nivel:'intermedio',p:'Un rayo entra del aire a un vidrio de índice 1,52 con 50° de incidencia. ¿Con qué ángulo se refracta?',calc:'asen(sen(50[°])/1.52)',r:30.3,u:'°',pista:'Ley de Snell.',sol:r`$\sen\theta_2=\frac{0,766}{1,52}=0,504$. $\theta_2=30,3^\circ$.`},
{nivel:'intermedio',p:'¿Cuál es el ángulo límite de un vidrio de índice 1,52 sumergido en agua, de índice 1,333?',calc:'asen(1.333/1.52)',r:61.3,u:'°',pista:'Fuera hay agua, no aire.',sol:r`$\arcsen\frac{1,333}{1,52}=61,3^\circ$. Mojado, el vidrio brilla menos.`},
{nivel:'carrera',p:'¿Qué tanto por ciento de la luz atraviesa, de frente, las seis superficies de tres lentes sin tratar, de índice 1,5? No cuentes reflexiones múltiples.',calc:'(1-0.04)^6',r:78.3,u:'%',pista:'Cada cara deja pasar un 96 %.',sol:r`$0,96^6=0,783$. Pasa el $78,3\ud{\%}$.`},
{nivel:'carrera',p:'¿Qué ángulo de Brewster tiene el agua, de índice 1,333, vista desde el aire?',calc:'atan(1.333)',r:53.1,u:'°',pista:r`$\tg\theta_B=\frac{n_2}{n_1}$.`,sol:r`$\operatorname{arctg}1,333=53,1^\circ$ desde la vertical.`}],
errores:[
['Medir los ángulos desde la superficie','Se miden desde la perpendicular a ella.'],
['Buscar reflexión total al pasar del aire al agua','Solo ocurre al ir hacia un índice menor.'],
['Suponer que un cristal transparente no refleja','Refleja un 4 % por cara de frente, y mucho más si está inclinado.']],
test:[
['base','Un rayo pasa del aire al agua. ¿Qué hace?',['Se acerca a la normal','Se aleja de la normal','Sigue recto con cualquier ángulo'],0,'Va más despacio.'],
['base','¿Por qué vemos una pared desde cualquier sitio?',['Porque emite su propia luz','Porque absorbe la luz','Porque la refleja en todas direcciones'],2,'Reflexión difusa.'],
['base','¿Qué mantiene la luz dentro de una fibra óptica?',['Un espejo de metal','La reflexión total','El vacío del interior'],1,'Llega a la pared muy inclinada.'],
['intermedio','¿Cuándo puede haber reflexión total?',['Al ir hacia un índice menor','Al ir hacia un índice mayor','En cualquier cambio de medio'],0,r`$\sen\theta_c=\frac{n_2}{n_1}<1$.`],
['intermedio','Un rayo cruza un cristal de caras paralelas. ¿Cómo sale?',['Con el doble de ángulo','Perpendicular al cristal','Paralelo al que entró'],2,'Lo que se dobla al entrar se deshace al salir.'],
['intermedio','¿Por qué brilla tanto un diamante?',['Porque es muy duro','Porque su ángulo límite es muy pequeño','Porque no refleja nada en la superficie'],1,'La luz rebota dentro hasta salir por arriba.'],
['carrera','¿Qué se conserva al cruzar una superficie plana?',['La componente perpendicular de $\\vec k$','La componente paralela de $\\vec k$','El módulo de $\\vec k$'],1,'De ahí sale la ley de Snell.'],
['carrera','¿Qué ocurre en el ángulo de Brewster?',['Se refleja toda la luz','La luz entra sin desviarse','No se refleja la polarización paralela'],2,r`$r_p=0$.`],
['carrera','¿Qué hay al otro lado en una reflexión total?',['Una onda que se apaga enseguida','Un rayo muy débil que se aleja','Nada, ni siquiera campo eléctrico'],0,'La onda evanescente.']],
resumen:['El ángulo de reflexión es igual al de incidencia.',r`$n_1\sen\theta_1=n_2\sen\theta_2$.`,'Por encima del ángulo límite, la luz que va a un medio de menor índice se refleja entera.','Las ecuaciones de Fresnel dan la parte reflejada, que depende del ángulo y de la polarización.'],
fuentes:[['OpenStax · Física universitaria, 1.3 Refracción',OS+'1-3-refraccion'],['OpenStax · Física universitaria, 1.4 Reflexión interna total',OS+'1-4-reflexion-interna-total'],['OpenStax · Física universitaria, 1.2 La ley de reflexión',OS+'1-2-la-ley-de-reflexion'],['Wikipedia · Ley de Snell',wiki('Ley_de_Snell')]]
})

ampliar('F10.03',{
minutos:55,
pregunta:'¿Cómo hace una lente para dibujar una imagen?',
clave:r`Recoge los rayos que salen de cada punto del objeto en muchas direcciones y los dobla justo lo necesario para que se junten de nuevo en un punto. Si pasa con todos los puntos, aparece una **imagen**. Una sola ecuación dice dónde, y sirve igual para lentes y para espejos curvos.`,
objetivos:['Trazar los rayos principales de lentes y espejos.','Usar la ecuación de las lentes con sus signos.','Distinguir imagen real y virtual.','Trabajar con matrices de rayos.'],
requiere:['F10.02'],
abre:['F10.04','F10.05'],
matematicas:[
{t:'Sumar inversos',p:[
r`En $\frac1s+\frac{1}{s'}=\frac1f$ no se pueden sumar $s$ y $s'$ directamente. Con $f=10$ y $s=30$: $\frac{1}{s'}=\frac{1}{10}-\frac{1}{30}=\frac{2}{30}$, y $s'=15$. El último paso, dar la vuelta a la fracción, es el que más se olvida.`]},
{nivel:'carrera',t:'Matrices de dos por dos',p:[
r`Un rayo se describe con su altura $y$ y su ángulo $\theta$. Un elemento óptico lo cambia por $\begin{pmatrix}y'\\\theta'\end{pmatrix}=\begin{pmatrix}A&B\\C&D\end{pmatrix}\begin{pmatrix}y\\\theta\end{pmatrix}$, es decir, $y'=Ay+B\theta$ y $\theta'=Cy+D\theta$. Varios elementos seguidos son un producto, con el **último** a la izquierda.`]}],
niveles:{
base:[
{t:'Convergentes y divergentes',p:[
'Una lupa junta los rayos del sol en un punto que puede quemar un papel. Es una lente **convergente**, más gruesa por el centro. La distancia de la lente a ese punto es su **distancia focal**, $f$. Una lente más fina por el centro separa los rayos: es **divergente**, como las de las gafas para miopes.',
'Para saber dónde se forma la imagen bastan tres rayos que salen de la punta del objeto:',
{lista:['El que va paralelo al eje sale pasando por el foco del otro lado.','El que pasa por el centro de la lente sigue recto.','El que pasa por el foco de delante sale paralelo al eje.']},
{figura:esquema({alto:270,titulo:'Tres rayos que forman la imagen de una flecha en una lente convergente',piezas:[
['linea',15,130,545,130,{raya:true}],['trazo','M250 25Q272 130 250 235Q228 130 250 25Z',{color:'var(--c1)',relleno:'var(--c1)'}],
['flecha',70,130,70,70,'',{color:'var(--tinta)'}],
['linea',70,70,250,70,{color:'var(--c2)'}],['flecha',250,70,478,206,'',{color:'var(--c2)'}],
['flecha',70,70,502,214,'',{color:'var(--c3)'}],
['linea',70,70,250,190,{color:'var(--gris)'}],['flecha',250,190,470,190,'',{color:'var(--gris)'}],
['flecha',430,130,430,190,'',{color:'var(--tinta)'}],
['circulo',160,130,4,{color:'var(--tinta)',relleno:'var(--tinta)'}],['circulo',350,130,4,{color:'var(--tinta)',relleno:'var(--tinta)'}],
['texto',152,155,'F',{}],['texto',350,120,'F',{}],['texto',70,58,'objeto',{}],['texto',430,120,'imagen',{}]]}),pie:'Con el objeto al doble de la distancia focal, la imagen es del mismo tamaño y está invertida.'}]},
{t:'Real o virtual',p:[
'Si los rayos se juntan de verdad, la imagen es **real**: se puede recoger en una pantalla, como en un cine o en el sensor de una cámara. Sale invertida. Si solo **parece** que vienen de un punto, es **virtual**: se ve mirando a través de la lente, pero no hay nada en ese sitio. Es la imagen de un espejo plano o de una lupa.',
'Los espejos curvos hacen lo mismo. Uno cóncavo, hacia dentro, aumenta la cara de cerca: sirve para maquillarse. Uno convexo, hacia fuera, hace ver las cosas más pequeñas y abarca más. Es el de los cruces y el de los retrovisores del lado derecho. Con él, los coches están **más cerca** de lo que parecen.']}],
intermedio:[
{t:'Una ecuación para todo',p:[
{f:r`\frac1s+\frac{1}{s'}=\frac1f\qquad\qquad m=\frac{y'}{y}=-\frac{s'}{s}`},
r`$s$ es la distancia del objeto y $s'$, la de la imagen. Con el criterio más usado en física general, la imagen real tiene $s'>0$ y la virtual, $s'<0$. Si $m$ es negativo, está invertida.`,
{tabla:{cab:['Elemento','Signo de $f$'],filas:[['Lente convergente, espejo cóncavo','positivo'],['Lente divergente, espejo convexo','negativo'],['Espejo esférico de radio $R$',r`$|f|=\frac R2$`]]}},
{tabla:{cab:['Objeto ante una lente convergente','Imagen'],filas:[['Muy lejos','en el foco, muy pequeña'],[r`A más de $2f$`,'real, menor'],[r`Entre $f$ y $2f$`,'real, mayor. Un proyector'],[r`A menos de $f$`,'virtual, derecha y mayor. Una lupa']]}},
r`La **potencia** es $P=\frac1f$, con $f$ en metros, y se mide en **dioptrías**. Las de dos lentes finas pegadas se suman.`]},
{t:'Fabricar una lente',p:[
{f:r`\frac1f=\left(\frac{n}{n_0}-1\right)\left(\frac{1}{R_1}-\frac{1}{R_2}\right)`},
r`Es la **ecuación del fabricante de lentes**, con $n_0$ el índice de fuera. Un radio es positivo si el centro de esa cara está al otro lado de donde viene la luz. En una lente biconvexa, $R_1>0$ y $R_2<0$, y los dos términos suman.`,
r`Dentro del agua, el cociente $\frac{n}{n_0}$ baja de $1,5$ a $1,13$ y la lente pierde casi tres cuartas partes de su potencia. Al ojo le pasa igual, y por eso sin gafas de bucear se ve borroso.`]}],
carrera:[
{t:'De dónde sale',p:[
r`En la aproximación **paraxial**, con $\sen\theta\approx\theta$, una superficie esférica de radio $R$ entre dos medios cumple`,
{f:r`\frac{n_1}{s}+\frac{n_2}{s'}=\frac{n_2-n_1}{R}`},
r`Al aplicarla a las dos caras de una lente fina y sumar sale la ecuación del fabricante. Según Fermat, todos los caminos del objeto a la imagen tardan **lo mismo**: el rayo que va por el borde recorre más aire y menos vidrio. Una lente es un aparato para igualar tiempos.`]},
{t:'Matrices de rayos',p:[
r`Dos bloques bastan para casi todo: el espacio libre de longitud $d$ y la lente fina.`,
{f:r`T=\begin{pmatrix}1&d\\0&1\end{pmatrix}\qquad\qquad L=\begin{pmatrix}1&0\\-\frac1f&1\end{pmatrix}`},
r`Entre el objeto y la imagen, $M=T(s')\,L\,T(s)$. Hay imagen si $y'$ no depende del ángulo con que salió el rayo, o sea $B=0$. Al multiplicar, $B=s+s'-\frac{ss'}{f}=0$, que es la ecuación de las lentes, y $A=1-\frac{s'}{f}=m$. Si al principio y al final hay el mismo medio, $\det M=1$.`,
r`Dos lentes a una distancia $d$ equivalen a una de potencia`,
{f:r`\frac1f=\frac{1}{f_1}+\frac{1}{f_2}-\frac{d}{f_1f_2}`},
r`Un sistema grueso se maneja igual que una lente fina si las distancias se miden desde sus **planos principales**. En un teleobjetivo están por delante del cristal, y así el aparato mide menos que su distancia focal.`]},
{t:'Aumento longitudinal e invariante',p:[
r`Al derivar la ecuación de las lentes, $\frac{\dd s'}{\dd s}=-m^2$. En la profundidad la imagen se estira con el **cuadrado** del aumento: las fotos muy ampliadas tienen poca profundidad enfocada. Por otra parte, el producto $n\,y\,\theta$ es el mismo en el objeto y en la imagen, el **invariante de Lagrange**. Ampliar una imagen obliga a estrechar los ángulos. Por eso ninguna lente puede concentrar la luz del Sol hasta una temperatura mayor que la de su superficie.`]}]},
formulas:[
{n:'Lentes delgadas y espejos',f:r`\frac1s+\frac{1}{s'}=\frac1f`,d:r`$s'<0$, imagen virtual. En un espejo esférico, $|f|=\frac R2$.`},
{n:'Aumento lateral',f:r`m=-\frac{s'}{s}`,d:'Negativo, imagen invertida.'},
{n:'Fabricante de lentes',f:r`\frac1f=(n-1)\left(\frac{1}{R_1}-\frac{1}{R_2}\right)`,d:'En el aire. Lente fina.'},
{n:'Potencia',f:r`P=\frac1f`,d:'En dioptrías, con $f$ en metros. Se suman en lentes finas pegadas.'},
{n:'Dos lentes separadas',f:r`\frac1f=\frac{1}{f_1}+\frac{1}{f_2}-\frac{d}{f_1f_2}`,d:r`$d$, distancia entre ellas.`}],
ejemplo:{t:'Un proyector casero',p:[
r`Se quiere proyectar la pantalla de un móvil, de $7,0\ud{cm}$ de alto, en una pared a $2,0\ud{m}$ de una lente de $15\ud{cm}$ de distancia focal. ¿Dónde se pone el móvil y qué tamaño tiene la imagen? ¿Qué se vería con el móvil a $10\ud{cm}$?`,
{pasos:[
['Distancia del móvil',r`$\frac1s=\frac{1}{15}-\frac{1}{200}=0,0617$, y $s=16,2\ud{cm}$.`],
['Aumento',r`$m=-\frac{200}{16,2}=-12,3$. Invertida: se pone el móvil boca abajo.`],
['Tamaño',r`$12,3\cdot7,0=86\ud{cm}$.`],
['A 10 cm',r`$\frac{1}{s'}=\frac{1}{15}-\frac{1}{10}=-\frac{1}{30}$, y $s'=-30\ud{cm}$: virtual.`],
['Aumento a 10 cm',r`$m=+3$. No se proyecta nada, pero mirando por la lente se ve tres veces mayor.`]]}],
fin:['El enfoque es muy sensible. Mover el móvil un milímetro lleva la imagen más de 12 cm atrás o adelante. Y la luz se reparte en una superficie 150 veces mayor, así que hace falta una habitación muy oscura.'],
comprueba:[['1/(1/(15[cm])-1/(200[cm]))',16.22,'cm'],['200[cm]*(1/(15[cm])-1/(200[cm]))*7[cm]',86.3,'cm'],['1/(1/(15[cm])-1/(10[cm]))',-30,'cm'],['(1.5/1.333-1)/(1.5-1)',0.2506,'']]},
ejercicios:[
{nivel:'base',p:'Una lente tiene 25 cm de distancia focal. ¿Cuántas dioptrías son?',calc:'1/0.25',r:4,u:'',pista:'Pasa la distancia a metros.',sol:r`$\frac{1}{0,25}=4$ dioptrías.`},
{nivel:'base',p:'Te miras en un espejo plano a 1,5 m. ¿A qué distancia de ti está tu imagen?',calc:'2*1.5[m]',r:3,u:'m',pista:'Está detrás del espejo, a la misma distancia.',sol:r`$1,5+1,5=3\ud{m}$. Una cámara tiene que enfocar a esa distancia.`},
{nivel:'intermedio',p:'Un objeto está a 60 cm de una lente de f = 20 cm. ¿A qué distancia se forma la imagen? En centímetros.',calc:'1/(1/(20[cm])-1/(60[cm]))',r:30,u:'cm',pista:r`$\frac{1}{s'}=\frac1f-\frac1s$.`,sol:r`$\frac{1}{20}-\frac{1}{60}=\frac{1}{30}$. Está a $30\ud{cm}$, y mide la mitad.`},
{nivel:'intermedio',p:'Un retrovisor convexo tiene f = −1,2 m. Un coche está a 12 m. ¿Cuál es el aumento?',calc:'(1/(1/(1.2[m])+1/(12[m])))/(12[m])',r:0.0909,u:'',pista:r`Halla $s'$, que es negativa.`,sol:r`$s'=-1,09\ud{m}$ y $m=\frac{1,09}{12}=0,0909$. Derecha y once veces menor.`},
{nivel:'carrera',p:'Dos lentes de 10 y 20 cm de distancia focal están separadas 5 cm. ¿Cuál es la focal del conjunto? En centímetros.',calc:'1/(1/(10[cm])+1/(20[cm])-5[cm]/(10[cm]*20[cm]))',r:8,u:'cm',pista:'Usa la fórmula de dos lentes separadas.',sol:r`$\frac{1}{10}+\frac{1}{20}-\frac{5}{200}=\frac{25}{200}$. Son $8\ud{cm}$.`},
{nivel:'carrera',p:'Una lente biconvexa de índice 1,6 tiene radios de 30 cm en las dos caras. ¿Cuál es su distancia focal?',calc:'1/(0.6*2/(30[cm]))',r:25,u:'cm',pista:r`$R_2=-30\ud{cm}$.`,sol:r`$\frac1f=0,6\cdot\frac{2}{30}=0,04$. Son $25\ud{cm}$.`}],
errores:[
['Olvidar invertir al final',r`La ecuación da $\frac{1}{s'}$, no $s'$.`],
['Creer que media lente da media imagen','Cada trozo de la lente forma la imagen entera. Al tapar la mitad, solo se oscurece.'],
['Decir que un espejo cambia la izquierda por la derecha','Cambia delante por detrás. Tu mano derecha sigue a la derecha.']],
test:[
['base','¿Qué imagen se puede recoger en una pantalla?',['La virtual','La real','Las dos'],1,'Los rayos se juntan de verdad.'],
['base','¿Qué lente usa un miope?',['Divergente','Convergente','Plana'],0,'Más fina por el centro.'],
['base','Tapas media lente de un proyector. ¿Qué se ve?',['Media imagen','Nada','La imagen entera, más oscura'],2,'Los rayos de cada punto pasan por toda la lente.'],
['intermedio','¿Dónde hay que poner un objeto para usar una lente como lupa?',['Al doble de la distancia focal','En cualquier sitio más allá del foco','Más cerca que el foco'],2,'La imagen es virtual y mayor.'],
['intermedio',r`¿Qué significa un aumento de $-0,5$?`,['Invertida y la mitad de grande','Derecha y la mitad de grande','Virtual y más pequeña'],0,'El signo indica la inversión.'],
['intermedio','¿Qué le ocurre a una lente de vidrio dentro del agua?',['Gana potencia','Pierde potencia','No cambia, porque la forma es la misma'],1,'Los índices se parecen más.'],
['carrera','¿Qué condición de la matriz indica que hay imagen?',['$B=0$','$A=0$','$C=0$'],0,'La altura no depende del ángulo de salida.'],
['carrera','Según Fermat, ¿qué tienen en común todos los rayos del objeto a su imagen?',['El mismo ángulo de salida','La misma longitud','El mismo tiempo de viaje'],2,'La lente lo iguala.'],
['carrera',r`Con un aumento lateral de $10$, ¿cuánto se estira la imagen en profundidad?`,['10 veces','100 veces','Nada'],1,r`$m^2$.`]],
resumen:[r`$\frac1s+\frac{1}{s'}=\frac1f$ vale para lentes finas y espejos, con sus signos.`,'Una imagen real se puede proyectar. Una virtual solo se ve mirando.',r`El aumento es $-\frac{s'}{s}$.`,'Cada elemento óptico es una matriz, y un sistema, su producto.'],
fuentes:[['OpenStax · Física universitaria, 2.4 Lentes delgadas',OS+'2-4-lentes-delgadas'],['OpenStax · Física universitaria, 2.2 Espejos esféricos',OS+'2-2-espejos-esfericos'],['Wikipedia · Lente',wiki('Lente')],MIT]
})

ampliar('F10.04',{
minutos:50,
pregunta:'¿Por qué a partir de los cuarenta y tantos hay que alejar el libro para leer?',
clave:r`Porque para enfocar de cerca el ojo tiene que abombar su lente, el cristalino, que se va endureciendo con la edad. Cada año cuesta más. Las gafas, la lupa, el microscopio y el telescopio hacen todos lo mismo: preparan los rayos para que el ojo, relajado, los pueda enfocar con más ángulo.`,
objetivos:['Explicar cómo enfoca el ojo y qué falla en cada defecto.','Calcular unas gafas.','Hallar el aumento de lupas, microscopios y telescopios.','Relacionar diafragma, luz y profundidad de campo.'],
requiere:['F10.03'],
abre:['F10.05','F10.07','B12.06'],
matematicas:[
{t:'Tamaño y ángulo',p:[
r`Lo que cuenta para ver detalles no es el tamaño de un objeto, sino el **ángulo** que ocupa. Si es pequeño, $\theta\approx\frac yd$, en radianes. Una moneda de $2\ud{cm}$ a $2\ud{m}$ ocupa $0,01\ud{rad}$, lo mismo que la Luna, más o menos. Un radián son $57,3^\circ$.`]}],
niveles:{
base:[
{t:'Una cámara viva',p:[
'La luz entra por la **córnea**, que es la que más la dobla, pasa por la **pupila**, que regula cuánta entra, y por el **cristalino**, que ajusta el enfoque. En el fondo está la **retina**, con sus células sensibles. La imagen se forma boca abajo, y el cerebro la interpreta.',
{tabla:{cab:['Defecto','Qué pasa','Gafas'],filas:[['Miopía','La imagen se forma delante de la retina. Se ve mal de lejos','Divergentes, dioptrías negativas'],['Hipermetropía','Se formaría detrás. Cuesta enfocar de cerca','Convergentes, dioptrías positivas'],['Astigmatismo','La córnea no es igual de curva en todas direcciones','Cilíndricas'],['Presbicia o vista cansada','El cristalino pierde flexibilidad','Convergentes, solo para cerca']]}},
'Un ojo joven enfoca desde el infinito hasta unos 10 centímetros. Con la edad, ese punto cercano se aleja: unos 25 cm a los cuarenta y más de un metro a los setenta.']},
{t:'Ver más grande',p:[
'Para ver un detalle hay que acercárselo, porque así ocupa más ángulo. Pero hay un límite, porque muy cerca no se puede enfocar. Una **lupa** permite acercarlo más: enfoca por el ojo.',
{lista:['Un **microscopio** tiene dos lentes. La primera forma una imagen muy ampliada, y la segunda es una lupa para mirarla.','Un **telescopio** hace lo mismo con objetos lejanos. Lo importante no es tanto que aumente como que **recoja luz**: un espejo de 20 cm recoge unas ochocientas veces más que tu pupila de noche.']},
'Los grandes telescopios usan espejos, no lentes. Un espejo se puede sujetar por detrás, no pierde luz en el vidrio y refleja igual todos los colores.']}],
intermedio:[
{t:'Las gafas',p:[
r`Unas gafas no cambian el ojo. Forman una imagen virtual en un sitio que ese ojo **sí** puede enfocar. Un miope que no ve más allá de $d$ necesita que lo infinito aparezca a esa distancia, $s=\infty$ y $s'=-d$:`,
{f:r`P=-\frac1d\qquad\qquad P=\frac{1}{0,25\ud{m}}-\frac{1}{d_c}`},
r`La primera es para la miopía. La segunda, para quien solo enfoca a partir de $d_c$ y quiere leer a $25\ud{cm}$. Si no se ve bien más allá de $50\ud{cm}$, hacen falta $-2$ dioptrías.`,
r`El ojo entero tiene unas $60$ dioptrías, y dos tercios son de la córnea, donde está el gran cambio de índice, del aire a la lágrima. La cirugía láser la talla para corregirla.`]},
{t:'Aumentos',p:[
r`El **aumento angular** compara el ángulo con el instrumento y el que se tendría a simple vista. Para lo cercano, a simple vista se toma a $25\ud{cm}$:`,
{f:r`M_{\text{lupa}}=\frac{25\ud{cm}}{f}\qquad\qquad M_{\text{telescopio}}=-\frac{f_{\text{ob}}}{f_{\text{oc}}}`},
{f:r`M_{\text{microscopio}}=-\frac{L}{f_{\text{ob}}}\cdot\frac{25\ud{cm}}{f_{\text{oc}}}`},
r`con el ojo relajado y $L$ la longitud del tubo, unos $16\ud{cm}$. En un telescopio se cambia el aumento cambiando el **ocular**. El haz que sale tiene un diámetro $\frac{D}{|M|}$. Si es mayor que la pupila, unos $7\ud{mm}$ a oscuras, se pierde luz. Unos prismáticos $7\times50$ dan justo $7,1\ud{mm}$.`]}],
carrera:[
{t:'Diafragmas y pupilas',p:[
r`En todo sistema hay un hueco que limita la luz, el **diafragma de apertura**. Su imagen vista desde el objeto es la **pupila de entrada**, y desde la imagen, la **de salida**, donde hay que poner el ojo. El **número $f$** es $N=\frac fD$, y la iluminación del sensor va como $\frac{1}{N^2}$. Los pasos de una cámara, $2$, $2,8$, $4$, $5,6$, $8$, se multiplican por $\sqrt2$, y cada uno deja pasar la mitad de luz.`,
r`Un punto fuera de foco da una mancha. Si es menor que un diámetro tolerable $c$, se ve nítido. La **profundidad de campo**, para un objeto a distancia $s$ y lejos de la hiperfocal, es`,
{f:r`\Delta s\approx\frac{2Nc\,s^2}{f^2}`},
r`Aumenta al cerrar el diafragma, al alejarse y con focales cortas. Los móviles, con focales de unos milímetros, lo enfocan casi todo, y el fondo borroso de sus retratos se calcula por ordenador.`]},
{t:'Lo que limita a cada uno',p:[
r`Aumentar más no siempre enseña más. El detalle está limitado por la **difracción** ([[F10.07]]): en un microscopio óptico, unos $200\ud{nm}$, y con más de unos $1000$ aumentos solo se agranda el borrón. En un telescopio en tierra manda la turbulencia del aire, que da manchas de alrededor de $1''$. La **óptica adaptativa** la mide con una estrella guía, muchas veces artificial, y deforma un espejo cientos de veces por segundo para deshacerla.`,
r`Un ojo sano distingue líneas separadas $1'$, tres diezmilésimas de radián. Coincide con lo que permiten la difracción de una pupila de unos $2\ud{mm}$ y la separación de los conos en la fóvea, unos $2,5\ud{\mu m}$. Las tres cosas están ajustadas entre sí. A $25\ud{cm}$, ese ángulo son $0,07\ud{mm}$, y de ahí los $300$ puntos por pulgada de una buena impresión.`]},
{t:'El campo de visión',p:[
r`Una focal $f$ delante de un sensor de anchura $w$ abarca un ángulo $2\operatorname{arctg}\frac{w}{2f}$. Con un sensor de $36\ud{mm}$, un objetivo de $50\ud{mm}$ cubre $40^\circ$, y uno de $200$, $10^\circ$. La perspectiva no depende del objetivo, sino de **dónde** se pone la cámara. El teleobjetivo parece aplastar las distancias solo porque se usa desde lejos.`]}]},
formulas:[
{n:'Gafas para miopía',f:r`P=-\frac1d`,d:r`$d$, punto más lejano que se ve nítido, en metros.`},
{n:'Aumento de una lupa',f:r`M=\frac{25\ud{cm}}{f}`,d:'Con el ojo relajado.'},
{n:'Aumento de un telescopio',f:r`M=-\frac{f_{\text{ob}}}{f_{\text{oc}}}`,d:'Negativo: imagen invertida, si el ocular es convergente.'},
{n:'Aumento de un microscopio',f:r`M=-\frac{L}{f_{\text{ob}}}\cdot\frac{25\ud{cm}}{f_{\text{oc}}}`,d:r`$L$, longitud del tubo.`},
{n:'Número f',f:r`N=\frac fD`,d:r`La iluminación va como $\frac{1}{N^2}$.`}],
ejemplo:{t:'Un telescopio de aficionado',p:[
r`Un telescopio tiene un espejo de $200\ud{mm}$ de diámetro y $1200\ud{mm}$ de focal, con un ocular de $10\ud{mm}$. ¿Qué aumento da? ¿Cuánto mide el haz de salida? ¿Cuánta más luz recoge que una pupila de $7\ud{mm}$? ¿Con qué ángulo se ve Júpiter, que ocupa $45''$?`,
{pasos:[
['Aumento',r`$\frac{1200}{10}=120$.`],
['Haz de salida',r`$\frac{200}{120}=1,67\ud{mm}$. Entra entero en la pupila.`],
['Luz',r`$\left(\frac{200}{7}\right)^2=816$ veces más.`],
['Júpiter',r`$120\cdot45''=5400''=1,5^\circ$, tres veces la Luna a simple vista.`],
['Número f',r`$\frac{1200}{200}=6$.`]]}],
fin:['El ocular de menos aumento da imágenes más brillantes y es mejor para las nebulosas. En una noche normal, con aire inquieto, pasar de unos 200 aumentos no enseña nada nuevo.'],
comprueba:[['1200/10',120,''],['200[mm]/120',1.667,'mm'],['(200/7)^2',816,''],['120*45/3600',1.5,''],['2*atan(36/100)',39.6,'°'],['50[mm]/7',7.14,'mm'],['25[cm]*2.9e-4',0.0725,'mm']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos aumentos da una lupa de 5 cm de distancia focal?',calc:'25/5',r:5,u:'',pista:r`$\frac{25}{f}$.`,sol:r`$\frac{25}{5}=5$.`},
{nivel:'base',p:'Un telescopio tiene 900 mm de focal. ¿Qué aumento da con un ocular de 25 mm?',calc:'900/25',r:36,u:'',pista:'Divide las focales.',sol:r`$\frac{900}{25}=36$.`},
{nivel:'intermedio',p:'Una persona no ve nítido más allá de 40 cm. ¿Cuántas dioptrías necesita, en valor absoluto?',calc:'1/0.4',r:2.5,u:'',pista:r`$P=-\frac1d$.`,sol:r`$-\frac{1}{0,40}=-2,5$ dioptrías.`},
{nivel:'intermedio',p:'Una persona solo enfoca a partir de 80 cm. ¿Qué dioptrías necesita para leer a 25 cm?',calc:'1/0.25-1/0.8',r:2.75,u:'',pista:'La imagen virtual tiene que estar a 80 cm.',sol:r`$\frac{1}{0,25}-\frac{1}{0,80}=2,75$ dioptrías.`},
{nivel:'carrera',p:'Un objetivo de 50 mm a f/2 enfoca una cara a 2 m. ¿Qué profundidad de campo tiene, en centímetros, si se tolera un círculo de 0,03 mm?',calc:'2*2*0.03[mm]*(2[m])^2/(50[mm])^2',r:19.2,u:'cm',pista:r`$\frac{2Ncs^2}{f^2}$.`,sol:r`$\frac{2\cdot2\cdot3\cdot10^{-5}\cdot4}{0,0025}=0,192\ud{m}=19,2\ud{cm}$.`},
{nivel:'carrera',p:'Pasas de f/2,8 a f/8. ¿Por cuánto hay que multiplicar el tiempo de exposición?',calc:'(8/2.8)^2',r:8.16,u:'',pista:'Va con el cuadrado del número f.',sol:r`$\left(\frac{8}{2,8}\right)^2=8,16$: tres pasos de diafragma.`}],
errores:[
['Pensar que el cristalino es la lente principal','La córnea aporta unos dos tercios de la potencia. El cristalino afina.'],
['Valorar un telescopio por sus aumentos','Lo que importa es el diámetro. Los aumentos se cambian con un ocular.'],
['Creer que la miopía y la vista cansada se compensan','Son problemas distintos. Un miope también pierde acomodación, aunque puede leer si se quita las gafas.']],
test:[
['base','¿Qué parte del ojo dobla más la luz?',['El cristalino','La córnea','La pupila'],1,'Es donde más cambia el índice.'],
['base','¿Dónde se forma la imagen en un ojo miope que mira lejos?',['Delante de la retina','Detrás de la retina','En la córnea'],0,'Por eso lleva lentes divergentes.'],
['base','¿Para qué sirve, sobre todo, un espejo de telescopio grande?',['Para aumentar más','Para ver más ancho','Para recoger más luz'],2,'El área crece con el cuadrado del diámetro.'],
['intermedio','¿Cómo se cambia el aumento de un telescopio?',['Con otro ocular','Alargando el tubo','Tapando parte del espejo'],0,r`$\frac{f_{\text{ob}}}{f_{\text{oc}}}$.`],
['intermedio','¿Qué hacen unas gafas?',['Refuerzan el músculo del ojo','Aumentan el tamaño de la retina','Llevan la imagen a donde el ojo puede enfocar'],2,'Forman una imagen virtual a la distancia adecuada.'],
['intermedio','¿Qué lente de cámara deja pasar más luz por unidad de área del sensor?',['f/8','f/2','f/4'],1,'El número f más pequeño.'],
['carrera','¿Qué aumenta la profundidad de campo?',['Cerrar el diafragma','Usar una focal más larga','Acercarse al objeto'],0,r`Crece con $N$.`],
['carrera','¿Por qué no sirven 5000 aumentos en un microscopio óptico?',['No existen lentes así','La imagen quedaría invertida','La difracción ya limita el detalle'],2,'Se agranda el borrón.'],
['carrera','¿Qué corrige la óptica adaptativa?',['El movimiento de la Tierra','La turbulencia del aire','El color de la luz del cielo'],1,'Deforma un espejo cientos de veces por segundo.']],
resumen:['El ojo enfoca cambiando la forma del cristalino, y esa capacidad se pierde con la edad.',r`Para la miopía, $P=-\frac1d$.`,'Lupa, microscopio y telescopio aumentan el ángulo con que se ve un objeto.','El diámetro decide la luz y el detalle. El aumento, no.'],
fuentes:[['OpenStax · Física universitaria, 2.5 El ojo',OS+'2-5-el-ojo'],['OpenStax · Física universitaria, 2.8 Microscopios y telescopios',OS+'2-8-microscopios-y-telescopios'],['OpenStax · Física universitaria, 2.6 La cámara',OS+'2-6-la-camara'],['Wikipedia · Ojo humano',wiki('Ojo_humano')]]
})

ampliar('F10.05',{
minutos:45,
pregunta:'¿Por qué un objetivo de cámara lleva diez lentes, si con una basta?',
clave:r`Porque una lente de verdad no junta todos los rayos en el mismo punto. Los del borde caen más cerca que los del centro, y los azules más cerca que los rojos. Son las **aberraciones**. Se combinan varias lentes para que los defectos de unas deshagan los de otras.`,
objetivos:['Reconocer las aberraciones principales.','Diseñar una pareja de lentes acromática.','Estimar la mancha de la aberración esférica.','Explicar las ventajas de las superficies no esféricas.'],
requiere:['F10.03','F10.04'],
abre:['F10.07'],
matematicas:[
{t:'Mejorar una aproximación',p:[
r`Las lentes finas usan $\sen\theta\approx\theta$. A $5^\circ$ el error es del $0,13\ud{\%}$, y a $20^\circ$, del $2\ud{\%}$. El término siguiente es $\sen\theta\approx\theta-\frac{\theta^3}{6}$. De ese cubo salen todas las aberraciones que no son de color.`]},
{nivel:'intermedio',t:'Dos condiciones y dos incógnitas',p:[
r`Para que dos lentes den una potencia total $P$ y cancelen el color hay que resolver $P_1+P_2=P$ y $\frac{P_1}{V_1}+\frac{P_2}{V_2}=0$. De la segunda, $P_2=-P_1\frac{V_2}{V_1}$. Al sustituir en la primera, $P_1=P\frac{V_1}{V_1-V_2}$.`]}],
niveles:{
base:[
{t:'Rayos que no se ponen de acuerdo',p:[
'Mira con una lupa grande y corriente un papel cuadriculado. En el centro se ve bien. Hacia el borde las líneas se curvan, se emborronan y les salen orillas de colores. No es un defecto de fabricación: una superficie esférica perfecta hace eso.',
{figura:esquema({alto:260,titulo:'Aberración esférica: los rayos del borde cruzan el eje antes que los centrales',piezas:[
['linea',15,130,545,130,{raya:true}],['trazo','M160 25Q195 130 160 235Q125 130 160 25Z',{color:'var(--c1)',relleno:'var(--c1)'}],
...[[-88,330],[88,330],[-50,390],[50,390],[-18,420],[18,420]].flatMap(([h,x],i)=>{const c=['var(--c2)','var(--c3)','var(--gris)'][i>>1],y=130+h,yf=y-h*(500-160)/(x-160);return [['linea',30,y,160,y,{color:c}],['linea',160,y,500,+yf.toFixed(1),{color:c}]]}),
['texto',330,240,'borde',{color:'var(--c2)'}],['texto',430,240,'centro',{}],['linea',330,130,330,222,{raya:true}],['linea',420,130,420,222,{raya:true}]]}),pie:'No hay un sitio donde se junten todos. Lo mejor que se consigue es una mancha.'},
{lista:['**Aberración esférica.** Los rayos del borde se doblan demasiado. Todo sale algo borroso.','**Aberración cromática.** Cada color tiene su foco. Aparecen bordes morados o verdes.','**Distorsión.** Las líneas rectas del borde salen curvas. Se ve mucho en los grandes angulares.']}]},
{t:'Cómo se arregla',p:[
'Hay tres trucos. El más sencillo es **tapar los bordes** con un diafragma: menos luz y más nitidez. Por eso entornamos los ojos para ver mejor. El segundo es **combinar** lentes de vidrios distintos. El tercero, tallar superficies que **no son esféricas**.',
'El telescopio Hubble se lanzó en 1990 con un espejo muy bien pulido, pero con una forma equivocada: el borde estaba unas dos micras más plano de lo debido, varias decenas de veces menos que el grosor de un pelo. Las fotos salían borrosas por aberración esférica. En 1993, unos astronautas le colocaron una óptica que la compensaba. Unas gafas, en realidad.']}],
intermedio:[
{t:'El color',p:[
r`El índice de un vidrio es mayor para el azul que para el rojo. Se resume en el **número de Abbe**, $V=\frac{n_d-1}{n_F-n_C}$, con el índice en amarillo, azul y rojo. Un vidrio *crown* tiene unos $60$ y uno *flint*, unos $35$. Cuanto menor, más dispersa.`,
r`Los focos azul y rojo de una lente se separan aproximadamente $\Delta f=\frac fV$. Una de $500\ud{mm}$ de *crown* tiene $8\ud{mm}$ de diferencia. Se corrige con un **doblete acromático**, una convergente de *crown* pegada a una divergente de *flint*:`,
{f:r`\frac{P_1}{V_1}+\frac{P_2}{V_2}=0\qquad\Rightarrow\qquad P_1=P\,\frac{V_1}{V_1-V_2}`},
r`Dos colores coinciden, y queda un error residual mucho menor. Con tres vidrios se juntan tres colores: es un **apocromático**.`]},
{t:'Las otras',p:[
{tabla:{cab:['Aberración','Dónde aparece','Aspecto de un punto'],filas:[['Esférica','En todo el campo','Mancha redonda con halo'],['Coma','Fuera del centro','Un cometa'],['Astigmatismo','Fuera del centro','Una raya, o una cruz al enfocar'],['Curvatura de campo','Fuera del centro','Nítido en una superficie curva, no en un plano'],['Distorsión','Hacia el borde','Nítido, pero fuera de su sitio']]}},
r`El astigmatismo de esta tabla lo tiene cualquier lente perfecta con rayos inclinados. El del ojo es otra cosa: se debe a que la córnea no es redonda. La distorsión no emborrona nada, y se puede deshacer después con un programa. Los móviles lo hacen siempre.`]}],
carrera:[
{t:'El orden de los defectos',p:[
r`Con $\sen\theta\approx\theta-\frac{\theta^3}{6}$, la desviación de un rayo depende de su altura en la lente, $h$, y del ángulo de campo, $\alpha$. Al tercer orden solo hay cinco términos posibles, las **aberraciones de Seidel**:`,
{tabla:{cab:['Aberración','Tamaño de la mancha'],filas:[['Esférica',r`$h^3$`],['Coma',r`$h^2\,\alpha$`],['Astigmatismo y curvatura',r`$h\,\alpha^2$`],['Distorsión',r`$\alpha^3$`]]}},
r`Cerrar el diafragma a la mitad reduce la esférica ocho veces y no toca la distorsión. Hay que buscar un equilibrio, porque al cerrar aumenta la difracción, que va como $\frac1h$. En muchos objetivos el mejor resultado está hacia f/5,6 u f/8.`]},
{t:'La forma importa',p:[
r`Dos lentes con la misma focal y distinta forma no tienen la misma aberración esférica. Es mínima cuando el trabajo de doblar el rayo se reparte entre las dos caras. Para luz que viene de lejos y $n=1,5$, conviene la cara más curva **hacia el infinito**, con $\frac{R_2}{R_1}=-6$. Una plano-convexa bien puesta se queda muy cerca. Al revés, es casi cuatro veces peor.`,
r`En un **espejo esférico**, un rayo paralelo a altura $h$ cruza el eje a una distancia del centro de curvatura`,
{f:r`d=\frac{R}{2\cos\theta}\qquad\sen\theta=\frac hR`},
r`Solo con $h\ll R$ es $\frac R2$. Una **parábola** lleva todos los rayos paralelos al mismo punto, y por eso es la forma de los telescopios y de las antenas. A cambio tiene mucha coma: solo es perfecta en el centro. El diseño **Ritchey-Chrétien**, con dos espejos hiperbólicos, elimina la esférica y la coma a la vez. Es el del Hubble y el de casi todos los grandes telescopios actuales.`]},
{t:'El frente de onda',p:[
r`En óptica moderna no se habla tanto de rayos como del **frente de onda**. Una lente ideal convierte un plano en una esfera perfecta centrada en la imagen. La aberración $W$ es lo que se aparta de esa esfera, y se describe con los **polinomios de Zernike**. Según el criterio de Rayleigh, si $W<\frac\lambda4$ la imagen es casi tan buena como permite la difracción. Con la desviación típica $\sigma$, el máximo de luz se reduce en un factor`,
{f:r`S\approx e^{-(2\pi\sigma/\lambda)^2}`},
r`la **razón de Strehl**. Un sistema se considera limitado por difracción si $S>0,8$, o sea $\sigma<\frac{\lambda}{14}$, unos $40\ud{nm}$ en el visible. Con esa precisión se pulen los espejos de los telescopios, y el oftalmólogo mide así la córnea.`]}]},
formulas:[
{n:'Número de Abbe',f:r`V=\frac{n_d-1}{n_F-n_C}`,d:'Índices en 588, 486 y 656 nm.'},
{n:'Separación de focos',f:r`\Delta f=\frac fV`,d:'Entre el azul y el rojo, en una lente simple.'},
{n:'Doblete acromático',f:r`\frac{P_1}{V_1}+\frac{P_2}{V_2}=0`,d:r`Lentes finas pegadas, con $P_1+P_2=P$.`},
{n:'Foco de un espejo esférico',f:r`d=\frac{R}{2\cos\theta}`,d:r`Desde el centro de curvatura, con $\sen\theta=\frac hR$.`},
{n:'Razón de Strehl',f:r`S\approx e^{-(2\pi\sigma/\lambda)^2}`,d:r`$\sigma$, desviación típica del frente de onda.`}],
ejemplo:{t:'Un doblete para un anteojo',p:[
r`Se quiere un objetivo de $1000\ud{mm}$ de focal sin aberración cromática, con un *crown* de $V_1=64$ y un *flint* de $V_2=36$. Halla las dos focales y compara con una lente simple de *crown*.`,
{pasos:[
['Potencia total',r`$1,0$ dioptría.`],
['Lente de crown',r`$P_1=1,0\cdot\frac{64}{64-36}=2,29$ dioptrías, $f_1=437\ud{mm}$.`],
['Lente de flint',r`$P_2=1,0-2,29=-1,29$ dioptrías, $f_2=-778\ud{mm}$.`],
['Comprobación',r`$\frac{2,286}{64}-\frac{1,286}{36}=0,0357-0,0357=0$.`],
['Lente simple',r`$\Delta f=\frac{1000}{64}=15,6\ud{mm}$ entre el azul y el rojo.`]]}],
fin:['La lente de crown tiene que ser más del doble de fuerte que el conjunto, porque la otra resta. Es el precio del color. Newton creyó que no tenía arreglo y por eso construyó un telescopio de espejo. Los dobletes llegaron en el siglo XVIII.'],
comprueba:[['1/(1/(1000[mm])*64/28)',437.5,'mm'],['1/(1/(1000[mm])-1/(1000[mm])*64/28)',-777.8,'mm'],['1000[mm]/64',15.6,'mm'],['exp(-(2*pi/14)^2)',0.8176,''],['1-sen(20[°])/(20*pi/180)',2.02,'%']]},
ejercicios:[
{nivel:'base',p:'Una lente enfoca el azul a 98,5 mm y el rojo a 100,2 mm. ¿Cuánto se separan los focos?',calc:'100.2[mm]-98.5[mm]',r:1.7,u:'mm',pista:'Resta.',sol:r`$100,2-98,5=1,7\ud{mm}$.`},
{nivel:'base',p:'La aberración esférica va con el cubo de la abertura. Si cierras el diafragma a un tercio del diámetro, ¿cuántas veces se reduce la mancha?',calc:'3^3',r:27,u:'',pista:'Eleva al cubo.',sol:r`$3^3=27$ veces.`},
{nivel:'intermedio',p:'Un vidrio tiene índices de 1,517 en amarillo, 1,522 en azul y 1,514 en rojo. ¿Cuál es su número de Abbe?',calc:'0.517/(1.522-1.514)',r:64.6,u:'',pista:r`$\frac{n_d-1}{n_F-n_C}$.`,sol:r`$\frac{0,517}{0,008}=64,6$. Con tan pocos decimales, el resultado es solo aproximado.`},
{nivel:'intermedio',p:'¿Qué separación hay entre los focos azul y rojo de una lente de 200 mm hecha de un vidrio con V = 40?',calc:'200[mm]/40',r:5,u:'mm',pista:r`$\frac fV$.`,sol:r`$\frac{200}{40}=5\ud{mm}$.`},
{nivel:'carrera',p:'Un espejo esférico tiene R = 2 m. ¿A qué distancia de su centro de curvatura cruza el eje un rayo paralelo que llega a 60 cm del eje?',calc:'2[m]/(2*cos(asen(0.3)))',r:1.048,u:'m',pista:r`$\sen\theta=0,3$.`,sol:r`$\cos\theta=0,954$, y $\frac{2}{2\cdot0,954}=1,048\ud{m}$. Los rayos centrales, a $1$: hay casi $5\ud{cm}$ de diferencia.`},
{nivel:'carrera',p:r`¿Qué razón de Strehl tiene un espejo cuyo frente de onda se desvía $\sigma=50\ud{nm}$, con luz de 550 nm?`,calc:'exp(-(2*pi*50/550)^2)',r:0.722,u:'',pista:'Sustituye en la exponencial.',sol:r`$e^{-0,326}=0,722$: algo por debajo del límite de difracción.`}],
errores:[
['Creer que una lente bien pulida no tiene aberraciones','Son propias de la forma esférica y del vidrio, no de la fabricación.'],
['Pensar que un espejo tiene aberración cromática','La ley de la reflexión no depende del color.'],
['Cerrar el diafragma al máximo para ganar nitidez','A partir de cierto punto manda la difracción y empeora.']],
test:[
['base','¿Qué causa los bordes de colores en una lupa?',['El polvo de la superficie','Que cada color tiene su foco','La luz que se refleja dentro'],1,'Aberración cromática.'],
['base','¿Por qué se ve mejor al entornar los ojos?',['Se eliminan los rayos del borde','Entra más luz','El ojo se alarga'],0,'Actúa como un diafragma.'],
['base','¿Qué le pasaba al Hubble al principio?',['Tenía una lente rota','Estaba demasiado cerca de la Tierra','Su espejo tenía una forma equivocada'],2,'Aberración esférica.'],
['intermedio','¿De qué se compone un doblete acromático?',['De dos lentes iguales','De dos espejos','De una convergente y una divergente de vidrios distintos'],2,'Los colores se compensan.'],
['intermedio','¿Qué aberración no emborrona la imagen?',['La distorsión','La coma','La esférica'],0,'Solo cambia de sitio los puntos.'],
['intermedio','¿Qué indica un número de Abbe alto?',['Un índice muy alto','Poca dispersión','Mucha dispersión'],1,'Los colores se separan poco.'],
['carrera','¿Qué forma lleva los rayos paralelos al eje a un único punto?',['Una parábola','Una esfera','Un cono'],0,'Es la de los telescopios y las antenas.'],
['carrera','Al reducir la abertura a la mitad, ¿qué aberración no mejora?',['La coma','La distorsión','La esférica'],1,r`Va como $\alpha^3$, sin $h$.`],
['carrera',r`¿Qué significa una razón de Strehl de $0,9$?`,['Que se pierde un 90 % de la luz','Que hay mucha aberración cromática','Que la imagen es casi la mejor posible'],2,r`Por encima de $0,8$ se considera limitada por difracción.`]],
resumen:['Las aberraciones aparecen porque los ángulos no son pequeños y porque el índice depende del color.','Un doblete de dos vidrios junta el foco de dos colores.','Un diafragma reduce la aberración esférica, pero aumenta la difracción.','Una parábola enfoca perfectamente en el eje, y con dos espejos se corrige también la coma.'],
fuentes:[MIT,['Wikipedia · Aberración cromática',wiki('Aberraci%C3%B3n_crom%C3%A1tica')],['Wikipedia · Aberración esférica',wiki('Aberraci%C3%B3n_esf%C3%A9rica')],['OpenStax · Física universitaria, 2.8 Microscopios y telescopios',OS+'2-8-microscopios-y-telescopios']]
})

ampliar('F10.06',{
minutos:55,
pregunta:'¿De dónde salen los colores de una pompa de jabón, si el jabón no tiene color?',
clave:r`De la suma de dos reflejos. Una parte de la luz rebota en la cara de fuera y otra en la de dentro. Según el grosor de la pared, para unos colores los dos reflejos se refuerzan y para otros se anulan. Lo que ves es la luz blanca **menos** los colores que se han cancelado.`,
objetivos:['Calcular las franjas de una doble rendija.','Decidir qué colores refuerza o anula una lámina fina.','Diseñar una capa antirreflectante.','Usar la longitud de coherencia y el interferómetro de Michelson.'],
requiere:['F09.06','F10.01'],
abre:['F10.07','F10.10','F13.02'],
matematicas:[
{t:'Ángulos pequeños',p:[
r`Si una pantalla está mucho más lejos que el tamaño de lo que se mira, $\sen\theta\approx\tg\theta=\frac yL$. Con $L=2\ud{m}$ e $y=1\ud{cm}$, los tres valores coinciden en cinco cifras. Eso convierte una condición sobre ángulos en una distancia que se mide con una regla.`]},
{nivel:'intermedio',t:'Entero o entero y medio',p:[
r`Dos ondas se refuerzan si su desfase es un número **entero** de vueltas. Un salto de fase de $\pi$ en una reflexión equivale a media longitud de onda más de camino. Con un salto, las condiciones de máximo y de mínimo se intercambian. Con dos o con ninguno, no.`]}],
niveles:{
base:[
{t:'El experimento de Young',p:[
'En 1801, Thomas Young hizo pasar luz por dos rendijas muy juntas. Con partículas, detrás habría dos rayas brillantes. Aparecieron muchas, alternando luz y sombra. Donde llegaban dos crestas juntas había luz. Donde llegaba una cresta con un valle, oscuridad. **Luz más luz podía dar sombra**, y eso solo lo hacen las ondas.',
{figura:grafica({x:[-12,12],y:[0,1.08],ejeX:'posición en la pantalla (mm)',ejeY:'intensidad (relativa)',titulo:'Franjas de dos rendijas separadas 0,25 mm, a un metro, con luz de 633 nm',series:[{puntos:Array.from({length:1201},(_,i)=>-12+i*.02).map(y=>{const s=y*1e-3,b=Math.PI*.05e-3*s/633e-9,d=Math.PI*.25e-3*s/633e-9;return [y,(Math.abs(b)<1e-9?1:(Math.sin(b)/b)**2)*Math.cos(d)**2]})}]}),pie:'Las franjas están a 2,5 mm unas de otras. Las de los lados son más débiles porque cada rendija tiene su propia anchura.'},
r`Las franjas se separan más si las rendijas están más juntas. Con luz roja están más separadas que con azul. Midiéndolas con una regla se obtiene la longitud de onda de la luz, que es de media milésima de milímetro.`]},
{t:'Pompas, aceite y gafas',p:[
'En una pompa, los reflejos de las dos caras se suman. El grosor va cambiando y cada zona refuerza un color. La pompa se adelgaza por arriba, porque el líquido escurre. Justo antes de romperse, esa zona se ve **negra**: es tan fina que los dos reflejos se anulan para todos los colores.',
'Pasa lo mismo en una mancha de aceite en un charco, en el interior de una concha, en las alas de algunas mariposas y en la parte de atrás de un disco. No hay pigmento. Son **colores estructurales**, y cambian al moverte.',
'Las gafas y los objetivos usan la misma idea al revés. Se les pone una capa finísima para que los dos reflejos se anulen, y así pasa más luz. El tono verde o morado que queda es lo que la capa no consigue cancelar.']}],
intermedio:[
{t:'Doble rendija',p:[
r`Con las rendijas a una distancia $d$ y la pantalla a $L\gg d$, la diferencia de camino es $d\sen\theta$:`,
{f:r`d\sen\theta=m\lambda\quad\text{(máximos)}\qquad\Delta y=\frac{\lambda L}{d}`},
r`$\Delta y$ es la distancia entre dos franjas. Cerca del centro son iguales y equidistantes. La intensidad es $I=4I_1\cos^2\frac{\pi d\sen\theta}{\lambda}$.`]},
{t:'Láminas finas',p:[
r`Una lámina de índice $n$ y grosor $e$ añade un camino óptico $2ne$, si se mira de frente. Además hay que contar los saltos de fase: la reflexión en un medio de índice **mayor** invierte la onda.`,
{tabla:{cab:['Caso','Saltos','Reflejo reforzado'],filas:[['Pompa en el aire','uno',r`$2ne=\left(m+\frac12\right)\lambda_0$`],['Aceite (1,45) en agua (1,33)','uno',r`$2ne=\left(m+\frac12\right)\lambda_0$`],['Capa (1,38) en vidrio (1,52)','dos',r`$2ne=m\lambda_0$`]]}},
r`En la capa **antirreflectante** se busca anular: $2ne=\frac{\lambda_0}{2}$, un grosor de $\frac{\lambda_0}{4n}$. Con fluoruro de magnesio, unos $100\ud{nm}$. El reflejo baja del $4,3$ al $1,3\ud{\%}$. Para que se anule del todo, los dos tienen que ser iguales, y eso pide $n=\sqrt{n_{\text{vidrio}}}\approx1,23$. No hay un sólido corriente con ese índice, y por eso se usan varias capas.`]}],
carrera:[
{t:'Coherencia',p:[
r`Una fuente real no emite una onda infinita, sino trenes. Si su espectro tiene una anchura $\Delta\lambda$, el tren mide`,
{f:r`\ell_c\approx\frac{\lambda^2}{\Delta\lambda}`},
r`la **longitud de coherencia**. Si la diferencia de camino es mayor, las franjas desaparecen. La luz del Sol tiene menos de una micra, y por eso solo da colores en láminas finísimas. Una lámpara de sodio, décimas de milímetro. Un láser de laboratorio, metros o kilómetros.`,
r`Hay también una coherencia **espacial**. Una fuente de tamaño angular $\alpha$ solo da franjas en dos rendijas si $d\lesssim\frac{\lambda}{\alpha}$. Al revés, midiendo a qué separación desaparecen, se obtiene el tamaño de la fuente. Michelson midió así en 1920 el diámetro de la estrella Betelgeuse. Hoy se combinan telescopios separados cientos de metros.`]},
{t:'El interferómetro de Michelson',p:[
r`Un espejo semitransparente divide un haz en dos. Cada uno va a un espejo, vuelve, y se juntan. Al mover un espejo una distancia $\Delta x$, el camino cambia $2\Delta x$ y pasan`,
{f:r`N=\frac{2\,\Delta x}{\lambda}`},
r`franjas. Una centésima de franja son $3\ud{nm}$. Con él, Michelson y Morley buscaron en $1887$ el movimiento de la Tierra respecto al éter, y no encontraron nada: es una de las bases de la relatividad ([[F12.01]]). LIGO es un interferómetro con brazos de $4\ud{km}$, en los que la luz va y viene cientos de veces.`,
r`Si se registra la intensidad al mover el espejo con una luz cualquiera, la transformada de Fourier de esa señal es el **espectro**. Así funcionan los espectrómetros infrarrojos de los laboratorios químicos, los FTIR ([[Q11.05]]).`]},
{t:'Muchos reflejos: Fabry-Perot',p:[
r`Entre dos espejos paralelos de reflectividad $R$, la luz rebota muchas veces y todos los haces interfieren. La parte que pasa es`,
{f:r`T=\frac{1}{1+F\sen^2(\delta/2)}\qquad F=\frac{4R}{(1-R)^2}`},
{figura:grafica({x:[0,3],y:[0,1.05],ejeX:'camino de ida y vuelta (longitudes de onda)',ejeY:'parte de la luz que pasa',titulo:'Transmisión entre dos espejos paralelos',series:[.04,.5,.9].map(R=>({puntos:Array.from({length:1501},(_,i)=>i/500).map(x=>[x,1/(1+4*R/(1-R)**2*Math.sin(Math.PI*x)**2)]),nombre:'refleja el '+Math.round(100*R)+' %'}))}),pie:'Con espejos muy buenos solo pasan longitudes de onda muy precisas. Dos espejos casi opacos se vuelven transparentes para ellas.'},
r`con $\delta=\frac{4\pi ne\cos\theta}{\lambda_0}$. Cuantos más rebotes, más estrecho el pico. Es la misma relación entre calidad y anchura que en cualquier resonancia ([[F09.03]]). La cavidad de un láser es un Fabry-Perot ([[F10.10]]). Con decenas de capas alternas se fabrican espejos que reflejan el $99,999\ud{\%}$ de un color concreto.`]}]},
formulas:[
{n:'Franjas de Young',f:r`\Delta y=\frac{\lambda L}{d}`,d:r`$d$, distancia entre rendijas. $L$, distancia a la pantalla.`},
{n:'Máximos de la doble rendija',f:r`d\sen\theta=m\lambda`,d:r`$m$ entero.`},
{n:'Lámina con un salto de fase',f:r`2ne=\left(m+\tfrac12\right)\lambda_0`,d:'Reflejo reforzado, de frente. Con cero o dos saltos, es la condición de anulación.'},
{n:'Capa antirreflectante',f:r`e=\frac{\lambda_0}{4n}`,d:'Índice de la capa entre el del aire y el del vidrio.'},
{n:'Longitud de coherencia',f:r`\ell_c\approx\frac{\lambda^2}{\Delta\lambda}`,d:'Máxima diferencia de camino con franjas visibles.'}],
ejemplo:{t:'Una pompa verde',p:[
r`Una zona de una pompa de jabón, con $n=1,33$, tiene un grosor de $310\ud{nm}$. ¿Qué colores refuerza y cuáles anula, vista de frente? ¿De qué color se ve? ¿Y si se adelgaza a $15\ud{nm}$?`,
{pasos:[
['Camino óptico',r`$2ne=2\cdot1,33\cdot310=825\ud{nm}$.`],
['Reforzados',r`$\lambda_0=\frac{825}{m+1/2}$: $1649$, $550$ y $330\ud{nm}$. Solo $550$, verde, es visible.`],
['Anulados',r`$\lambda_0=\frac{825}{m}$: $825$, $412$ y $275\ud{nm}$. Se pierde el violeta de $412$.`],
['Color',r`Verde amarillento. Se puede comprobar en el laboratorio de la pompa.`],
['Con 15 nm',r`$2ne=40\ud{nm}$, muy poco frente a $\lambda$. Solo queda el salto de fase: todos los colores casi se anulan, y se ve negra.`]]}],
fin:['Sin contar el salto de fase, el resultado sería el contrario: violeta y no verde. Que la parte más fina sea negra y no brillante es la prueba de que ese salto existe.'],
comprueba:[['2*1.33*310[nm]/1.5',549.7,'nm'],['2*1.33*310[nm]/2',412.3,'nm'],['633[nm]*1[m]/(0.25[mm])',2.532,'mm'],['550[nm]/(4*1.38)',99.6,'nm'],['((1.52-1.38^2)/(1.52+1.38^2))^2',1.26,'%'],['(0.52/2.52)^2',4.26,'%']]},
ejercicios:[
{nivel:'base',p:'Dos rendijas dan franjas cada 3 mm. Si acercas las rendijas a la mitad de distancia, ¿cada cuánto salen?',calc:'2*3[mm]',r:6,u:'mm',pista:'La separación es inversa a la distancia entre rendijas.',sol:r`$2\cdot3=6\ud{mm}$.`},
{nivel:'base',p:'Una luz da franjas cada 2,1 mm y otra, con el mismo montaje, cada 1,4 mm. ¿Cuántas veces mayor es la longitud de onda de la primera?',calc:'2.1/1.4',r:1.5,u:'',pista:'La separación es proporcional a la longitud de onda.',sol:r`$\frac{2,1}{1,4}=1,5$. Por ejemplo, roja y azul.`},
{nivel:'intermedio',p:'Unas rendijas separadas 0,20 mm dan franjas cada 5,3 mm en una pared a 2,0 m. ¿Qué longitud de onda tiene la luz?',calc:'5.3[mm]*0.2[mm]/(2[m])',r:530,u:'nm',pista:r`$\lambda=\frac{\Delta y\,d}{L}$.`,sol:r`$\frac{5,3\cdot10^{-3}\cdot2,0\cdot10^{-4}}{2,0}=5,3\cdot10^{-7}\ud{m}=530\ud{nm}$, verde.`},
{nivel:'intermedio',p:'¿Qué grosor mínimo de una película de aceite, de índice 1,45 y flotando en agua, refuerza el reflejo rojo de 650 nm?',calc:'650[nm]/(4*1.45)',r:112,u:'nm',pista:'Hay un solo salto de fase.',sol:r`$2ne=\frac{\lambda_0}{2}$, y $e=\frac{650}{4\cdot1,45}=112\ud{nm}$.`},
{nivel:'carrera',p:'Un led verde de 530 nm tiene una anchura de 30 nm. ¿Cuál es su longitud de coherencia, en micras?',calc:'(530[nm])^2/(30[nm])',r:9.36,u:'μm',pista:r`$\frac{\lambda^2}{\Delta\lambda}$.`,sol:r`$\frac{530^2}{30}=9363\ud{nm}=9,36\ud{\mu m}$.`},
{nivel:'carrera',p:'En un interferómetro de Michelson con luz de 632,8 nm pasan 250 franjas al mover un espejo. ¿Cuánto se ha movido, en micras?',calc:'250*632.8[nm]/2',r:79.1,u:'μm',pista:'La luz recorre dos veces el desplazamiento.',sol:r`$\frac{250\cdot632,8}{2}=79\,100\ud{nm}=79,1\ud{\mu m}$.`}],
errores:[
['Olvidar el salto de fase al reflejarse','Cambia máximos por mínimos. Se cuentan las reflexiones en un medio de mayor índice.'],
['Usar la longitud de onda del aire dentro de la lámina',r`Dentro es $\frac{\lambda_0}{n}$, y por eso aparece $2ne$ y no $2e$.`],
['Creer que la energía se pierde en las zonas oscuras','Va a las brillantes. Lo que una capa antirreflectante no refleja, pasa.']],
test:[
['base','¿Qué demostró el experimento de Young?',['Que la luz viaja en línea recta','Que la luz se comporta como una onda','Que la luz blanca tiene muchos colores'],1,'Luz más luz puede dar oscuridad.'],
['base','¿Por qué se ve negra una pompa a punto de romperse?',['Los dos reflejos se anulan','Ya no queda jabón','Absorbe toda la luz'],0,'Es mucho más fina que la longitud de onda.'],
['base','¿Qué franjas están más separadas, con las mismas rendijas?',['Las azules','Las verdes','Las rojas'],2,'Mayor longitud de onda.'],
['intermedio','¿Dónde se invierte la onda al reflejarse?',['En un medio de mayor índice','En un medio de menor índice','En cualquier superficie'],0,'Como un pulso en una cuerda atada a otra más pesada.'],
['intermedio','¿Qué grosor óptico tiene una capa antirreflectante?',['Media longitud de onda','Una longitud de onda entera','Un cuarto de longitud de onda'],2,'Ida y vuelta, media.'],
['intermedio','Sumerges en agua un montaje de doble rendija. ¿Qué hacen las franjas?',['Se separan','Se juntan','No cambian'],1,'La longitud de onda es menor.'],
['carrera','¿Por qué la luz del Sol no da franjas en un cristal de ventana?',['El vidrio la absorbe','El cristal no refleja en la cara de dentro','Su longitud de coherencia es muy corta'],2,'Menos de una micra, frente a milímetros.'],
['carrera','¿Qué hace más estrechos los picos de un Fabry-Perot?',['Unos espejos más reflectantes','Un espacio vacío entre espejos','Una luz más intensa'],0,'La luz da más vueltas.'],
['carrera','Mueves media longitud de onda un espejo de un Michelson. ¿Cuántas franjas pasan?',['Media','Una','Dos'],1,r`$\frac{2\Delta x}{\lambda}$.`]],
resumen:[r`En la doble rendija, las franjas se separan $\frac{\lambda L}{d}$.`,'En una lámina fina interfieren los reflejos de las dos caras, y hay que contar los saltos de fase.',r`Una capa de $\frac{\lambda}{4n}$ reduce los reflejos.`,'Solo hay franjas si la diferencia de camino es menor que la longitud de coherencia.'],
fuentes:[['OpenStax · Física universitaria, 3.1 Interferencia de doble rendija de Young',OS+'3-1-interferencia-de-doble-rendija-de-young'],['OpenStax · Física universitaria, 3.4 Interferencia de película delgada',OS+'3-4-interferencia-de-pelicula-delgada'],['OpenStax · Física universitaria, 3.5 El interferómetro de Michelson',OS+'3-5-el-interferometro-de-michelson'],['Wikipedia · Experimento de Young',wiki('Experimento_de_Young')]]
})

ampliar('F10.07',{
minutos:55,
pregunta:'¿Por qué ningún microscopio de luz puede ver un virus?',
clave:r`Porque la luz se abre al pasar por cualquier abertura, también por la lente. Un punto se convierte en una manchita de tamaño parecido a la **longitud de onda**. Dos puntos más juntos que eso se funden en uno, por muchos aumentos que se pongan. Un virus es varias veces más pequeño.`,
objetivos:['Calcular el patrón de una rendija.','Aplicar el criterio de Rayleigh.','Usar una red de difracción para separar colores.','Interpretar la difracción como una transformada de Fourier.'],
requiere:['F10.06'],
abre:['F10.10','F13.02','F14.02'],
matematicas:[
{t:'Segundos de arco',p:[
r`Un grado tiene $60'$ y un minuto, $60''$. Un radián son $206\,265''$. Con ángulos tan pequeños, distancia por ángulo en radianes da el tamaño: a $400\ud{km}$, $10^{-6}\ud{rad}$ son $40\ud{cm}$.`]},
{nivel:'carrera',t:'La función sinc',p:[
r`$\frac{\sen\beta}{\beta}$ vale $1$ en $\beta=0$, porque $\sen\beta\approx\beta$, y se anula en $\beta=\pi$, $2\pi$... Sale de sumar ondas a lo largo de una rendija: $\frac1a\int_{-a/2}^{a/2}e^{iqx}\,\dd x=\frac{\sen(qa/2)}{qa/2}$.`]}],
niveles:{
base:[
{t:'La luz dobla las esquinas',p:[
'Oyes a alguien que habla detrás de una esquina, pero no lo ves. El sonido se abre al pasar por una puerta, porque su longitud de onda es parecida al hueco. La de la luz es un millón de veces menor, y la puerta le parece enorme.',
'Pero si el hueco es muy estrecho, la luz también se abre. Es la **difracción**. Mira una farola lejana entre dos dedos casi juntos: verás rayitas oscuras. Cuanto **más estrecho** es el hueco, **más** se abre la luz. Justo lo contrario de lo que harían unas bolitas.',
{figura:grafica({x:[-30,30],y:[0,1.05],ejeX:'ángulo (°)',ejeY:'intensidad (relativa a su máximo)',titulo:'Difracción de dos rendijas de distinta anchura',series:[3,10].map(q=>({puntos:Array.from({length:601},(_,i)=>-30+i/10).map(g=>{const b=Math.PI*q*Math.sin(g*Math.PI/180);return [g,Math.abs(b)<1e-9?1:(Math.sin(b)/b)**2]}),nombre:'rendija de '+q+' longitudes de onda'}))}),pie:'La rendija más estrecha da la mancha más ancha.'}]},
{t:'El límite de lo que se puede ver',p:[
'Toda lente es también un agujero. La imagen de una estrella no es un punto, sino un disquito rodeado de anillos muy tenues, el **disco de Airy**. Si dos estrellas están tan juntas que sus discos se pisan, se ve una sola.',
{lista:['Cuanto **mayor** es la lente o el espejo, menor es el disco y más detalle hay. Por eso se construyen telescopios enormes.','Cuanto **menor** es la longitud de onda, más detalle. Un microscopio electrónico usa electrones, con una longitud de onda miles de veces menor que la de la luz, y ve virus e incluso átomos.']},
'La superficie de un disco compacto tiene surcos cada milésima y media de milímetro. Cada uno devuelve la luz abierta, y al sumarse todas, cada color sale en una dirección. De ahí su arcoíris.']}],
intermedio:[
{t:'Una rendija',p:[
r`Una rendija de anchura $a$ da **mínimos** en`,
{f:r`a\sen\theta=m\lambda\qquad m=\pm1,\pm2,\dots`},
r`Se ve dividiendo la rendija en dos mitades: en el primer mínimo, cada punto de una se anula con el correspondiente de la otra. La mancha central ocupa entre $m=-1$ y $m=1$, y es el doble de ancha que las demás. Para una abertura circular de diámetro $D$, el primer mínimo está en`,
{f:r`\theta\approx1,22\,\frac{\lambda}{D}`},
r`El **criterio de Rayleigh** dice que dos puntos se distinguen si su separación angular es al menos esa. Un ojo con una pupila de $3\ud{mm}$ puede separar unos $0,8'$. El Hubble, de $2,4\ud{m}$, $0,06''$: una moneda de un euro a unos $80\ud{km}$.`]},
{t:'Redes de difracción',p:[
r`Una **red** tiene cientos de rendijas por milímetro, separadas $d$. Los máximos están donde los de la doble rendija, pero son finísimos:`,
{f:r`d\sen\theta=m\lambda\qquad\qquad\frac{\lambda}{\Delta\lambda}=mN`},
r`$N$ es el número de rendijas iluminadas, y $\Delta\lambda$, la diferencia más pequeña que se distingue. Una red de $2\ud{cm}$ con $600$ líneas por milímetro tiene $12\,000$ rendijas, y en el primer orden separa longitudes de onda que difieren en $0,05\ud{nm}$. Con redes se lee la composición de las estrellas en su luz ([[Q01.03]]).`,
r`Un cristal es una red en tres dimensiones para los rayos X. Se refuerzan si $2d\sen\theta=m\lambda$, la **ley de Bragg** ([[F14.02]]). Así se encontró la estructura del ADN.`]}],
carrera:[
{t:'Huygens y Fresnel',p:[
r`Cada punto de una abertura actúa como una fuente de ondas, y en la pantalla se suman todas con su fase. Lejos, si $L\gg\frac{a^2}{\lambda}$, los rayos son casi paralelos: es la difracción de **Fraunhofer**. El campo es la **transformada de Fourier** de la abertura $t(x)$:`,
{f:r`E(q)\propto\int t(x)\,e^{-iqx}\,\dd x\qquad q=\frac{2\pi}{\lambda}\sen\theta`},
r`Para una rendija, $I=I_0\left(\frac{\sen\beta}{\beta}\right)^2$ con $\beta=\frac{\pi a\sen\theta}{\lambda}$. Que estrecho en un lado sea ancho en el otro es la propiedad ya vista de Fourier ([[F09.08]]). Dos rendijas de anchura $a$ separadas $d$ son una convolución, y su patrón, un **producto**: las franjas de Young dentro de la envolvente de una sola.`,
r`Dos consecuencias elegantes. Una lente hace esta transformada en su plano focal, y tapando allí unos puntos se filtra la imagen. Y según el **principio de Babinet**, un obstáculo difracta igual que un agujero de su misma forma, salvo en la dirección central. Con un láser y una regla se mide así el grosor de un pelo.`]},
{t:'Cerca: Fresnel',p:[
r`A distancias menores, la curvatura de los frentes cuenta. Lo decide el **número de Fresnel**, $N_F=\frac{a^2}{\lambda L}$: mucho mayor que $1$, sombra nítida. Alrededor de $1$, Fresnel. Mucho menor, Fraunhofer.`,
r`En $1818$, Poisson quiso ridiculizar la teoría ondulatoria: según ella, en el centro de la sombra de un disco debía haber un **punto brillante**. Arago hizo el experimento, y allí estaba.`]},
{t:'Resolución de un microscopio',p:[
r`Ernst Abbe calculó en $1873$ que el detalle más pequeño que resuelve un microscopio es`,
{f:r`d_{\min}=\frac{\lambda}{2\,n\sen\alpha}=\frac{\lambda}{2\,\mathrm{NA}}`},
r`$\alpha$ es el semiángulo del cono de luz que recoge el objetivo, y $\mathrm{NA}$, su **apertura numérica**. Un detalle de tamaño $d$ difracta la luz en ángulos con $\sen\theta=\frac\lambda d$. Si esos rayos no entran, su información se pierde. Con aceite de $n=1,5$ se llega a $\mathrm{NA}=1,4$ y a unos $200\ud{nm}$.`,
r`Ese límite se ha rodeado, no roto. En la microscopia **STED** un segundo haz apaga el borde de la mancha. En **PALM** y **STORM** se encienden pocas moléculas fluorescentes cada vez y se localiza el centro de cada una, con un error $\frac{\sigma}{\sqrt N}$ para $N$ fotones. Se llega a $20\ud{nm}$, y recibió el Nobel de Química en $2014$.`]}]},
formulas:[
{n:'Mínimos de una rendija',f:r`a\sen\theta=m\lambda`,d:r`$m$ entero, distinto de cero.`},
{n:'Criterio de Rayleigh',f:r`\theta_{\min}=1,22\,\frac{\lambda}{D}`,d:'Abertura circular. En radianes.'},
{n:'Red de difracción',f:r`d\sen\theta=m\lambda`,d:'Luz que llega de frente. Son máximos.'},
{n:'Poder de resolución de una red',f:r`\frac{\lambda}{\Delta\lambda}=mN`,d:r`$N$, líneas iluminadas.`},
{n:'Límite de Abbe',f:r`d_{\min}=\frac{\lambda}{2\,\mathrm{NA}}`,d:r`$\mathrm{NA}=n\sen\alpha$.`}],
ejemplo:{t:'¿Se puede leer una matrícula desde el espacio?',p:[
r`Un satélite a $250\ud{km}$ de altura lleva un telescopio de $2,4\ud{m}$. ¿Cuál es el menor detalle que distingue en el suelo con luz de $550\ud{nm}$? ¿Qué diámetro haría falta para ver trazos de $1\ud{cm}$?`,
{pasos:[
['Ángulo mínimo',r`$1,22\cdot\frac{550\cdot10^{-9}}{2,4}=2,80\cdot10^{-7}\ud{rad}$, que son $0,058''$.`],
['En el suelo',r`$2,80\cdot10^{-7}\cdot250\,000=0,070\ud{m}=7,0\ud{cm}$.`],
['Matrícula',r`Los trazos miden alrededor de $1\ud{cm}$: no se pueden leer.`],
['Diámetro necesario',r`$1,22\cdot\frac{550\cdot10^{-9}\cdot250\,000}{0,01}=16,8\ud{m}$.`]]}],
fin:['Es el límite ideal. La atmósfera y el movimiento del satélite lo empeoran. Se distingue un coche de una furgoneta y se cuentan personas, pero no se leen matrículas ni se reconocen caras.'],
comprueba:[['1.22*550[nm]/(2.4[m])*250[km]',6.99,'cm'],['1.22*550[nm]*250[km]/(1[cm])',16.8,'m'],['1.22*550e-9/2.4*206265',0.0577,''],['1.22*550e-9/0.003*206265/60',0.769,''],['550/12000',0.0458,''],['550[nm]/(2*1.4)',196,'nm'],['0.02325[m]/(1.22*550e-9/2.4)',83.2,'km']]},
ejercicios:[
{nivel:'base',p:'Un telescopio distingue detalles de 0,5″. ¿Qué distinguiría uno con el triple de diámetro, en segundos de arco y sin atmósfera?',calc:'0.5/3',r:0.167,u:'',pista:'El ángulo es inverso al diámetro.',sol:r`$\frac{0,5}{3}=0,167$ segundos de arco.`},
{nivel:'base',p:'Un microscopio resuelve 280 nm con luz roja de 700 nm. ¿Qué resolvería con luz azul de 450 nm?',calc:'280[nm]*450/700',r:180,u:'nm',pista:'Es proporcional a la longitud de onda.',sol:r`$280\cdot\frac{450}{700}=180\ud{nm}$.`},
{nivel:'intermedio',p:'Una rendija de 0,10 mm se ilumina con luz de 633 nm. ¿Qué anchura tiene la mancha central en una pantalla a 3,0 m? En centímetros.',calc:'2*633[nm]*3[m]/(0.1[mm])',r:3.8,u:'cm',pista:'Va del mínimo de un lado al del otro.',sol:r`$2\cdot\frac{633\cdot10^{-9}\cdot3,0}{10^{-4}}=0,038\ud{m}=3,8\ud{cm}$.`},
{nivel:'intermedio',p:'Una red tiene 500 líneas por milímetro. ¿A qué ángulo sale el primer orden de una luz de 589 nm?',calc:'asen(589e-9*500000)',r:17.1,u:'°',pista:r`$d=\frac{1}{500}\ud{mm}=2\ud{\mu m}$.`,sol:r`$\sen\theta=\frac{0,589}{2}=0,2945$, y $\theta=17,1^\circ$.`},
{nivel:'carrera',p:'Las dos líneas amarillas del sodio son 589,0 y 589,6 nm. ¿Cuántas líneas de una red hay que iluminar para separarlas en el primer orden?',calc:'589.3/0.6',r:982,u:'',pista:r`$N=\frac{\lambda}{m\,\Delta\lambda}$.`,sol:r`$\frac{589,3}{0,6}=982$. Bastan dos milímetros de una red corriente.`},
{nivel:'carrera',p:'¿A partir de qué distancia vale la aproximación de Fraunhofer para una rendija de 0,5 mm y luz de 500 nm? Usa a²/λ.',calc:'(0.5[mm])^2/(500[nm])',r:0.5,u:'m',pista:'Sustituye.',sol:r`$\frac{0,25\cdot10^{-6}}{500\cdot10^{-9}}=0,5\ud{m}$. Hay que estar bastante más lejos.`}],
errores:[
['Confundir las condiciones de una rendija y de dos',r`$a\sen\theta=m\lambda$ da mínimos. $d\sen\theta=m\lambda$ da máximos.`],
['Creer que con más aumentos se ve siempre más','Pasado el límite de difracción, se amplía el borrón.'],
['Pensar que una rendija más estrecha da un haz más fino','La mancha se ensancha.']],
test:[
['base','Estrechas una rendija. ¿Qué hace la mancha de luz?',['Se estrecha','Se ensancha','Desaparece el centro'],1,'La difracción es mayor.'],
['base','¿Por qué oímos detrás de una esquina y no vemos?',['La luz es más rápida','El sonido atraviesa mejor los objetos del camino','El sonido tiene una longitud de onda mayor'],2,'Parecida al tamaño de los huecos.'],
['base','¿Qué permite ver más detalle?',['Un espejo más grande','Un ocular más potente','Una luz más roja'],0,'El disco de Airy es menor.'],
['intermedio',r`En una rendija, ¿qué hay donde $a\sen\theta=\lambda$?`,['Un máximo','Un mínimo','La mitad de la luz del centro'],1,'Una mitad anula a la otra.'],
['intermedio','¿Qué se gana con más líneas en una red?',['Máximos más estrechos','Máximos más separados','Más órdenes'],0,'La separación depende de la distancia entre líneas, no de cuántas hay.'],
['intermedio','¿Qué color se desvía más en una red?',['El azul','Todos igual','El rojo'],2,'Al revés que en un prisma.'],
['carrera','¿Qué relación hay entre una abertura y su difracción lejana?',['Son iguales a distinta escala','Una es la transformada de Fourier de la otra','La segunda es la derivada de la primera'],1,'Vale en el régimen de Fraunhofer.'],
['carrera','¿Qué hay en el centro de la sombra de un disco pequeño?',['La máxima oscuridad','Un anillo de colores','Un punto brillante'],2,'El punto de Poisson.'],
['carrera','¿Cómo superan el límite las técnicas PALM y STORM?',['Localizan moléculas de una en una','Usan luz de longitud de onda muy corta','Aumentan la apertura numérica por encima de 2'],0,'El centro de una mancha se conoce mejor que su tamaño.']],
resumen:['La luz se abre al pasar por una abertura, más cuanto más estrecha es.',r`El detalle más fino de una abertura circular es $1,22\frac\lambda D$.`,r`Una red separa colores con $d\sen\theta=m\lambda$.`,'Lejos, el patrón es la transformada de Fourier de la abertura.'],
fuentes:[['OpenStax · Física universitaria, 4.1 Difracción de una rendija',OS+'4-1-difraccion-de-una-rendija'],['OpenStax · Física universitaria, 4.5 Aberturas circulares y resolución',OS+'4-5-aberturas-circulares-y-resolucion'],['OpenStax · Física universitaria, 4.4 Rejillas de difracción',OS+'4-4-rejillas-de-difraccion'],['Wikipedia · Difracción de Fraunhofer',wiki('Difracci%C3%B3n_de_Fraunhofer')]]
})

ampliar('F10.08',{
minutos:50,
pregunta:'¿Por qué se oscurece la pantalla del móvil al girarla con gafas de sol polarizadas?',
clave:r`Porque la luz de la pantalla vibra en una sola dirección y las gafas solo dejan pasar otra. La luz es una onda **transversal**: su campo eléctrico vibra de lado, y puede hacerlo en vertical, en horizontal o en cualquier ángulo. Esa dirección es la **polarización**.`,
objetivos:['Aplicar la ley de Malus.','Explicar cómo se polariza la luz por absorción, reflexión y dispersión.','Usar láminas de media y de cuarto de onda.','Describir la polarización con vectores de Jones.'],
requiere:['F10.02'],
abre:['F10.10','F13.07','Q10.03'],
matematicas:[
{t:'Proyectar y elevar al cuadrado',p:[
r`Un filtro deja pasar la **componente** del campo en su dirección, $E\cos\theta$. La intensidad va con el cuadrado, así que queda $\cos^2\theta$. A $45^\circ$, $\cos=0,707$ y $\cos^2=0,5$. A $60^\circ$, $\cos^2=0,25$.`]},
{nivel:'carrera',t:'Vectores con componentes complejas',p:[
r`Se escribe el campo como $\begin{pmatrix}E_x\\E_y\end{pmatrix}$, con números complejos que guardan amplitud y fase. $\begin{pmatrix}1\\i\end{pmatrix}$ significa que $E_y$ va desfasada un cuarto de ciclo. La intensidad es $|E_x|^2+|E_y|^2$.`]}],
niveles:{
base:[
{t:'Una cuerda y una verja',p:[
'Pasa una cuerda entre los barrotes de una verja y sacúdela. Si la mueves de arriba abajo, la onda pasa. Si la mueves de lado, choca con los barrotes. Un **polarizador** hace eso con la luz.',
'La luz del Sol o de una bombilla vibra en todas las direcciones, cambiando sin parar. No está polarizada. Al cruzar un polarizador queda la mitad, y vibrando en una sola dirección. Si después se pone otro polarizador **cruzado**, a 90°, no pasa nada.',
{figura:grafica({x:[0,180],y:[0,1.05],ejeX:'ángulo entre los polarizadores (°)',ejeY:'parte que pasa por el segundo',titulo:'Ley de Malus',series:[{f:g=>Math.cos(g*Math.PI/180)**2}],marcas:[{x:45,y:.5,texto:'la mitad'},{x:90,y:0}]}),pie:'Alineados, pasa toda. Cruzados, nada.'},
'Lo sorprendente viene ahora. Pon un **tercer** polarizador inclinado entre los dos cruzados, y vuelve a pasar luz. Un polarizador no es solo un filtro: además gira la luz a su propia dirección.']},
{t:'Dónde se encuentra',p:[
{lista:['**Reflejos.** El brillo del agua, la nieve o la carretera vibra sobre todo en horizontal. Las gafas polarizadas solo dejan pasar la vertical y lo quitan. Un pescador ve así el fondo del río.','**El cielo.** Su luz azul está polarizada, más a 90° del Sol. Las abejas y otros insectos lo ven, y les sirve de brújula incluso si el Sol está tapado.','**Pantallas.** Una pantalla LCD tiene dos polarizadores, y entre ellos un cristal líquido que gira la luz más o menos según la corriente. Así se enciende y apaga cada punto.','**Cine en 3D.** Cada ojo recibe una polarización, y las gafas separan las dos películas.']}]}],
intermedio:[
{t:'La ley de Malus',p:[
{f:r`I=I_0\cos^2\theta`},
r`con $I_0$ la intensidad de una luz **ya polarizada** y $\theta$ el ángulo con el polarizador. Si la luz no está polarizada, el primero deja la mitad, porque la media de $\cos^2$ es $\frac12$.`,
r`Dos polarizadores cruzados con uno a $45^\circ$ en medio dejan $\frac12\cdot\frac12\cdot\frac12=\frac18$. Con muchos polarizadores, cada uno girado un poco respecto al anterior, se puede girar la polarización $90^\circ$ sin perder casi nada.`]},
{t:'Tres maneras de polarizar',p:[
{lista:['**Absorción.** Un filtro polaroid tiene moléculas largas alineadas. El campo paralelo a ellas mueve electrones a lo largo, y se absorbe. Pasa la luz **perpendicular** a las moléculas.','**Reflexión.** En el ángulo de Brewster, $\\tg\\theta_B=\\frac{n_2}{n_1}$, lo reflejado vibra solo paralelo a la superficie. En el agua, $53°$ desde la vertical, y en el vidrio, $56°$.','**Dispersión.** Una molécula de aire iluminada por el Sol oscila de lado, y no emite en la dirección en que vibra. A $90°$ del Sol solo se ve una de las dos direcciones.']},
r`La **birrefringencia** es distinta. Algunos cristales, como la calcita, tienen dos índices según la polarización, y un objeto visto a través de ellos aparece **doble**. El plástico transparente se vuelve birrefringente al tensarlo: entre polarizadores cruzados aparecen colores que muestran dónde sufre más.`]}],
carrera:[
{t:'Lineal, circular y elíptica',p:[
r`Una onda que avanza en $z$ tiene dos componentes independientes, $E_x$ y $E_y$. Si van en fase, la polarización es lineal. Con amplitudes iguales y un desfase de $\frac\pi2$, el campo **gira**: es circular. En cualquier otro caso, elíptica. Los **vectores de Jones** son`,
{f:r`\begin{pmatrix}1\\0\end{pmatrix}\text{ horizontal}\qquad\frac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}\text{ a }45^\circ\qquad\frac{1}{\sqrt2}\begin{pmatrix}1\\\pm i\end{pmatrix}\text{ circular}`},
r`y cada elemento es una matriz. Un polarizador a un ángulo $\theta$ es una proyección:`,
{f:r`P_\theta=\begin{pmatrix}\cos^2\theta&\sen\theta\cos\theta\\\sen\theta\cos\theta&\sen^2\theta\end{pmatrix}`},
r`Se comprueba que $P_\theta^2=P_\theta$. Estas matrices no conmutan, y por eso el orden de los polarizadores cuenta.`]},
{t:'Láminas de onda',p:[
r`Una lámina birrefringente de grosor $e$ retrasa una componente respecto a la otra:`,
{f:r`\Delta\varphi=\frac{2\pi}{\lambda_0}\,|n_e-n_o|\,e`},
{lista:['**Cuarto de onda**, $\\Delta\\varphi=\\frac\\pi2$: convierte la polarización lineal a $45°$ en circular, y al revés.','**Media onda**, $\\Delta\\varphi=\\pi$: gira la polarización lineal un ángulo $2\\theta$, el doble del que forma con su eje.']},
r`Un polarizador seguido de una lámina de cuarto de onda anula los reflejos de una pantalla: la luz va circular, al reflejarse cambia de sentido de giro y a la vuelta queda cruzada. Muchos móviles lo llevan.`,
r`Una disolución de azúcar **gira** la polarización, un ángulo proporcional a la concentración y al camino. Es la **actividad óptica**, propia de las moléculas que no coinciden con su imagen en el espejo ([[Q10.03]]). Con ella se mide el azúcar del mosto.`]},
{t:'Fotones de uno en uno',p:[
r`Un solo fotón no se divide. En un polarizador a un ángulo $\theta$ pasa entero con probabilidad $\cos^2\theta$, o no pasa. La ley de Malus es el promedio. Si pasa, queda polarizado en la nueva dirección: medir **cambia** el estado. Es el ejemplo más limpio de una medida cuántica ([[F13.07]]), y la base de la criptografía cuántica: un espía no puede medir la polarización de un fotón sin arriesgarse a alterarla.`]}]},
formulas:[
{n:'Ley de Malus',f:r`I=I_0\cos^2\theta`,d:'Luz que ya llega polarizada en línea recta.'},
{n:'Luz natural en un polarizador',f:r`I=\frac{I_0}{2}`,d:'Sea cual sea su orientación.'},
{n:'Ángulo de Brewster',f:r`\tg\theta_B=\frac{n_2}{n_1}`,d:'El reflejo vibra paralelo a la superficie.'},
{n:'Lámina retardadora',f:r`\Delta\varphi=\frac{2\pi}{\lambda_0}|n_e-n_o|\,e`,d:r`$\frac\pi2$, cuarto de onda. $\pi$, media onda.`}],
ejemplo:{t:'El truco del tercer polarizador',p:[
r`Una luz natural de $800\ud{W/m^2}$ pasa por dos polarizadores cruzados. Se intercala un tercero a $30^\circ$ del primero. ¿Cuánta luz sale? ¿Con qué ángulo saldría más? ¿Y si se ponen ocho intermedios, girando $10^\circ$ cada vez?`,
{pasos:[
['Tras el primero',r`$400\ud{W/m^2}$.`],
['Tras el intermedio',r`$400\cos^230^\circ=300\ud{W/m^2}$.`],
['Tras el último',r`Forma $60^\circ$ con el intermedio: $300\cos^260^\circ=75\ud{W/m^2}$.`],
['El mejor ángulo',r`$400\cos^2\theta\sen^2\theta=100\sen^22\theta$, máximo a $45^\circ$: $100\ud{W/m^2}$.`],
['Ocho intermedios',r`Nueve pasos de $10^\circ$: $400\cos^{18}10^\circ=304\ud{W/m^2}$.`]]}],
fin:['Sin nada en medio salían cero. Añadir filtros hace que pase más luz. Es imposible de entender si un polarizador solo quitara, y natural si además reorienta.'],
comprueba:[['800[W/m^2]/2*cos(30[°])^2*cos(60[°])^2',75,'W/m^2'],['800[W/m^2]/2*cos(45[°])^4',100,'W/m^2'],['400[W/m^2]*cos(10[°])^18',303.7,'W/m^2'],['590[nm]/(4*0.009)',16.4,'μm']]},
ejercicios:[
{nivel:'base',p:'Una luz polarizada de 60 W/m² llega a un polarizador girado 60°. ¿Cuánta pasa?',calc:'60[W/m^2]*cos(60[°])^2',r:15,u:'W/m^2',pista:r`$\cos^260^\circ=0,25$.`,sol:r`$60\cdot0,25=15\ud{W/m^2}$.`},
{nivel:'base',p:'Una luz natural de 90 W/m² cruza un polarizador ideal. ¿Cuánta sale?',calc:'90[W/m^2]/2',r:45,u:'W/m^2',pista:'La mitad, sea cual sea el ángulo.',sol:r`$\frac{90}{2}=45\ud{W/m^2}$.`},
{nivel:'intermedio',p:'¿Qué ángulo hay que girar un polarizador para que pase el 30 % de una luz polarizada?',calc:'acos(sqrt(0.3))',r:56.8,u:'°',pista:r`$\cos\theta=\sqrt{0,3}$.`,sol:r`$\operatorname{arccos}0,548=56,8^\circ$.`},
{nivel:'intermedio',p:'¿A qué altura sobre el horizonte, en grados, está el Sol cuando su reflejo en un lago está polarizado por completo? n = 1,333.',calc:'90[°]-atan(1.333)',r:36.9,u:'°',pista:'El ángulo de Brewster se mide desde la vertical.',sol:r`$90-53,1=36,9^\circ$.`},
{nivel:'carrera',p:'¿Qué grosor tiene una lámina de cuarto de onda de cuarzo, con una diferencia de índices de 0,0091, para luz de 633 nm? En micras.',calc:'633[nm]/(4*0.0091)',r:17.4,u:'μm',pista:r`$|n_e-n_o|\,e=\frac{\lambda_0}{4}$.`,sol:r`$\frac{0,633}{4\cdot0,0091}=17,4\ud{\mu m}$. Suelen hacerse más gruesas, con varias vueltas de más.`},
{nivel:'carrera',p:'Una lámina de media onda tiene su eje a 20° de la polarización de un láser. ¿Cuánto gira la polarización?',calc:'2*20[°]',r:40,u:'°',pista:'El doble.',sol:r`$2\cdot20=40^\circ$.`}],
errores:[
['Aplicar la ley de Malus a luz sin polarizar','El primer polarizador deja la mitad. La ley vale a partir de ahí.'],
['Creer que un polarizador es una rendija por la que la luz «cabe»','Es al revés que en la verja: pasa el campo perpendicular a las moléculas alineadas.'],
['Decir que el sonido se puede polarizar','En un fluido es longitudinal y no tiene dirección lateral.']],
test:[
['base','¿Qué prueba la polarización?',['Que la luz es una onda transversal','Que la luz tiene energía','Que la luz viaja en el vacío'],0,'Una longitudinal no tiene dirección lateral.'],
['base','Dos polarizadores están cruzados. ¿Cuánta luz pasa?',['La mitad','Un cuarto','Nada'],2,r`$\cos^290^\circ=0$.`],
['base','¿Qué quitan unas gafas polarizadas?',['Los rayos ultravioleta','Los reflejos horizontales','Los colores azules'],1,'La protección ultravioleta es otra cosa, y también hace falta.'],
['intermedio','Añades un polarizador a 45° entre dos cruzados. ¿Qué ocurre?',['Vuelve a pasar luz','Todo sigue oscuro','Pasa toda la luz del primero'],0,'Un octavo de la inicial.'],
['intermedio','¿En qué dirección del cielo está más polarizada la luz?',['Junto al Sol','En el lado opuesto al Sol','A 90° del Sol'],2,'Las moléculas no emiten en la dirección en que vibran.'],
['intermedio','¿Qué tiene un cristal birrefringente?',['Dos caras pulidas','Dos índices de refracción','Dos colores'],1,'Uno para cada polarización.'],
['carrera','¿Qué hace una lámina de cuarto de onda con luz lineal a 45° de su eje?',['La gira 90°','La vuelve circular','La absorbe'],1,'Desfasa un cuarto de ciclo una componente.'],
['carrera','Un fotón llega a un polarizador a 60° de su polarización. ¿Qué ocurre?',['Pasa la cuarta parte del fotón','Pasa siempre, con menos energía','Pasa entero una de cada cuatro veces'],2,r`La probabilidad es $\cos^2\theta$.`],
['carrera',r`¿Qué expresa $P_\theta^2=P_\theta$?`,['Que un segundo polarizador igual no quita nada','Que la luz se absorbe dos veces','Que el orden de los filtros no importa'],0,'Es una proyección.']],
resumen:['La polarización es la dirección en que vibra el campo eléctrico.',r`Tras un polarizador pasa $\cos^2\theta$ de una luz polarizada, y la mitad de la natural.`,'La luz se polariza al absorberse, al reflejarse y al dispersarse.','Una lámina birrefringente cambia la forma de la polarización.'],
fuentes:[['OpenStax · Física universitaria, 1.7 Polarización',OS+'1-7-polarizacion'],['Wikipedia · Polarización electromagnética',wiki('Polarizaci%C3%B3n_electromagn%C3%A9tica')],MIT]
})

ampliar('F10.09',{
minutos:50,
pregunta:'¿Por qué el cielo es azul y las puestas de sol son rojas?',
clave:r`Porque las moléculas del aire desvían mucho más la luz azul que la roja. De día, ese azul desviado nos llega de todas partes. Al atardecer, la luz cruza tanto aire que el azul se ha ido por el camino y solo queda el rojo. Otros colores, como los del arcoíris, salen de que el índice cambia con el color.`,
objetivos:['Calcular la desviación de un prisma.','Explicar el arcoíris.','Usar la ley de Rayleigh.','Describir el color con la respuesta de los conos.'],
requiere:['F10.02','F09.08'],
abre:['F10.10','F16.02','B12.06'],
matematicas:[
{t:'Una cuarta potencia',p:[
r`$\left(\frac{700}{400}\right)^4=1,75^4=9,4$. Un cambio de menos del doble en la longitud de onda da casi diez veces más. Las potencias altas exageran las diferencias.`]},
{nivel:'carrera',t:'Un mínimo que concentra la luz',p:[
r`Si la desviación $D(\theta)$ tiene un mínimo, cerca de él $\frac{\dd D}{\dd\theta}=0$ y muchos rayos distintos salen casi con el mismo ángulo. La luz se acumula ahí. En óptica se llama **cáustica**, y es la línea brillante del fondo de una taza o el borde de un arcoíris.`]}],
niveles:{
base:[
{t:'El prisma y el arcoíris',p:[
'En 1666, Newton hizo pasar un rayo de sol por un prisma y obtuvo una banda de colores. Hasta entonces se creía que el vidrio teñía la luz. Él volvió a juntar los colores con otro prisma, y salió luz blanca: los colores **ya estaban** en ella. El vidrio dobla más el violeta que el rojo, y los separa. Es la **dispersión**.',
'En una gota de lluvia, la luz entra, rebota en el fondo y sale, casi de vuelta hacia el Sol. Cada color sale con un ángulo algo distinto. Por eso el arcoíris solo se ve con el Sol **a la espalda**, y siempre a unos 42° del punto opuesto al Sol. El rojo queda por fuera. Cada persona ve el suyo, formado por otras gotas, y nadie puede llegar hasta él.',
'A veces hay un segundo arco, más arriba y más débil, con los colores al revés. Es luz que ha rebotado dos veces dentro de la gota.']},
{t:'El azul del cielo',p:[
r`Las moléculas del aire son mucho más pequeñas que la longitud de onda, y dispersan la luz en todas direcciones. La violeta de $400\ud{nm}$, unas nueve veces más que la roja de $700$. El cielo no se ve violeta porque el Sol emite menos, la atmósfera alta absorbe una parte y el ojo es más sensible al azul.`,
'Las gotas de una nube son mayores que la longitud de onda y dispersan todos los colores por igual. Por eso las nubes, la leche y la espuma son **blancas**. En la Luna, sin aire, el cielo es negro incluso de día.']},
{t:'El color está en el cerebro',p:[
'En la retina hay tres clases de **conos**, sensibles sobre todo a longitudes largas, medias y cortas. El color que percibimos es la comparación entre las tres. Una pantalla solo tiene puntos rojos, verdes y azules. Con rojo y verde a la vez vemos amarillo, aunque no haya ni un fotón de luz amarilla.']}],
intermedio:[
{t:'Prismas',p:[
r`En un prisma fino de ángulo $A$, la luz se desvía $\delta=(n-1)A$. En general, la desviación es mínima cuando el rayo cruza de forma simétrica, y entonces`,
{f:r`n=\frac{\sen\frac{A+\delta_m}{2}}{\sen\frac A2}`},
r`Es una manera muy precisa de medir índices. Entre el rojo y el violeta, el del vidrio *crown* pasa de $1,512$ a $1,530$, y el del agua, de $1,331$ a $1,342$. Se ajusta con la **fórmula de Cauchy**, $n=A+\frac{B}{\lambda^2}$.`]},
{t:'Dispersión de Rayleigh',p:[
r`Para partículas mucho menores que la longitud de onda,`,
{f:r`I\propto\frac{1}{\lambda^4}`},
{figura:grafica({x:[400,700],y:[0,10],ejeX:'longitud de onda (nm)',ejeY:'luz dispersada (rojo de 700 nm = 1)',titulo:'Dispersión de Rayleigh en el visible',series:[{f:l=>(700/l)**4}],marcas:[{x:450,y:(700/450)**4,texto:'azul'},{x:530,y:(700/530)**4,texto:'verde'}]}),pie:'El azul se dispersa casi seis veces más que el rojo.'},
r`Con el Sol en lo alto, el aire quita al haz directo alrededor de un $20\ud{\%}$ del azul y un $4\ud{\%}$ del rojo. En el horizonte cruza unas $38$ veces más aire, y el azul desaparece. Con partículas parecidas a la longitud de onda o mayores vale la teoría de **Mie**: depende poco del color y envía casi toda la luz hacia delante. Por eso hay un halo blanquecino alrededor del Sol en un día con bruma.`]}],
carrera:[
{t:'El ángulo del arcoíris',p:[
r`Un rayo que entra en una gota con ángulo de incidencia $\theta$ y rebota una vez se desvía en total`,
{f:r`D=180^\circ+2\theta-4\theta_r\qquad\sen\theta=n\sen\theta_r`},
r`Al derivar e igualar a cero, $\cos\theta=\sqrt{\frac{n^2-1}{3}}$. Con $n=1,333$, $\theta=59,4^\circ$, $\theta_r=40,2^\circ$ y $D=138^\circ$. El arco se ve a $180-138=42^\circ$ del punto opuesto al Sol. Es un **mínimo** de la desviación, y ahí se concentra la luz. Dentro del arco el cielo es más claro, y entre los dos arcos, más oscuro: ninguna gota envía luz a esa banda.`,
{figura:grafica({x:[0,90],y:[130,182],ejeX:'ángulo de incidencia en la gota (°)',ejeY:'desviación total (°)',titulo:'Desviación de un rayo con un rebote en una gota de agua',series:[['rojo',1.331,'var(--c2)'],['violeta',1.342,'var(--c1)']].map(([nombre,n,color])=>({nombre,color,f:g=>180+2*g-4*Math.asin(Math.sin(g*Math.PI/180)/n)*180/Math.PI})),marcas:[{x:59.4,y:138}]}),pie:'En el mínimo se acumulan los rayos. Está a un ángulo distinto para cada color.'},
r`El rojo sale a $42,4^\circ$ y el violeta, a $40,8^\circ$. Con el diámetro del Sol, medio grado, los colores se solapan un poco.`]},
{t:'Por qué la cuarta potencia',p:[
r`El campo de la luz hace oscilar los electrones de la molécula, que actúa como un dipolo $p=\alpha E$. Un dipolo que oscila emite una potencia proporcional al cuadrado de su **aceleración**, $(\omega^2p)^2$, y de ahí $\omega^4$. El modelo de Lorentz añade que, lejos de la resonancia, $\alpha$ casi no depende de la frecuencia ([[F10.01]]). En un aire perfectamente uniforme las ondas laterales se anularían. Lo que se ve viene de las **fluctuaciones** de densidad, y con ellas estimó Einstein el número de Avogadro a partir del azul del cielo.`]},
{t:'Medir el color',p:[
r`Un espectro $S(\lambda)$ produce tres números, $\int S(\lambda)\,\bar x(\lambda)\,\dd\lambda$ y otros dos con $\bar y$ y $\bar z$. Infinitos espectros dan los mismos tres: son **metámeros**. Dos telas pueden parecer iguales en la tienda y distintas en la calle. Es una proyección de un espacio de infinitas dimensiones a otro de tres.`,
r`Una pantalla solo reproduce los colores que son suma positiva de sus tres primarios, un triángulo dentro de todos los posibles. Mezclar **luces** suma, y rojo con verde da amarillo. Mezclar **pinturas** resta, porque cada una absorbe, y por eso las impresoras usan cian, magenta y amarillo.`]}]},
formulas:[
{n:'Prisma en desviación mínima',f:r`n=\frac{\sen\frac{A+\delta_m}{2}}{\sen\frac A2}`,d:r`$A$, ángulo del prisma. Si es fino, $\delta\approx(n-1)A$.`},
{n:'Dispersión de Rayleigh',f:r`I\propto\frac{1}{\lambda^4}`,d:'Partículas mucho menores que la longitud de onda.'},
{n:'Desviación en una gota',f:r`D=180^\circ+2\theta-4\theta_r`,d:'Un rebote interior. El arcoíris está en el mínimo.'},
{n:'Fórmula de Cauchy',f:r`n=A+\frac{B}{\lambda^2}`,d:'Ajuste empírico en el visible, lejos de las bandas de absorción.'}],
ejemplo:{t:'El ángulo del arcoíris',p:[
r`Calcula a qué ángulo del punto opuesto al Sol se ve el rojo, con $n=1,331$, y el violeta, con $n=1,342$. ¿Qué anchura tiene el arco? ¿A qué altura del Sol deja de verse?`,
{pasos:[
['Incidencia, rojo',r`$\cos\theta=\sqrt{\frac{1,331^2-1}{3}}=0,507$, y $\theta=59,5^\circ$.`],
['Refracción, rojo',r`$\sen\theta_r=\frac{0,862}{1,331}$, y $\theta_r=40,4^\circ$.`],
['Ángulo, rojo',r`$4\theta_r-2\theta=42,4^\circ$.`],
['Violeta',r`Con $n=1,342$ sale $40,8^\circ$.`],
['Anchura y límite',r`$1,6^\circ$, más el medio grado del Sol. Si el Sol está a más de $42^\circ$ de altura, el arco queda bajo el horizonte.`]]}],
fin:['Por eso en verano no hay arcoíris a mediodía. Desde un avión se puede ver el círculo entero, porque también hay gotas por debajo.'],
comprueba:[['4*asen(sen(acos(sqrt((1.331^2-1)/3)))/1.331)-2*acos(sqrt((1.331^2-1)/3))',42.37,'°'],['4*asen(sen(acos(sqrt((1.342^2-1)/3)))/1.342)-2*acos(sqrt((1.342^2-1)/3))',40.78,'°'],['(700/400)^4',9.379,''],['(700/450)^4',5.86,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántas veces más dispersa el aire una luz de 450 nm que una de 650 nm?',calc:'(650/450)^4',r:4.35,u:'',pista:'Eleva el cociente a la cuarta.',sol:r`$\left(\frac{650}{450}\right)^4=1,444^4=4,35$.`},
{nivel:'base',p:'El Sol está a 25° sobre el horizonte. ¿A qué altura queda la parte más alta de un arcoíris de 42°?',calc:'42[°]-25[°]',r:17,u:'°',pista:'El centro del arco está tan por debajo del horizonte como el Sol por encima.',sol:r`$42-25=17^\circ$.`},
{nivel:'intermedio',p:'Un prisma de 60° tiene una desviación mínima de 38,9°. ¿Cuál es su índice?',calc:'sen(49.45[°])/sen(30[°])',r:1.52,u:'',pista:r`$\frac{A+\delta_m}{2}=49,45^\circ$.`,sol:r`$\frac{0,760}{0,5}=1,52$. Vidrio *crown*.`},
{nivel:'intermedio',p:'Un prisma fino de 10° es de un vidrio con índices de 1,662 en rojo y 1,698 en violeta. ¿Qué ángulo separa los dos colores?',calc:'(1.698-1.662)*10[°]',r:0.36,u:'°',pista:r`$\delta=(n-1)A$ para cada uno.`,sol:r`$(1,698-1,662)\cdot10=0,36^\circ$.`},
{nivel:'carrera',p:'El aire en vertical deja pasar el 80 % de la luz azul. ¿Qué tanto por ciento pasa cuando atraviesa 10 veces más aire?',calc:'0.8^10',r:10.7,u:'%',pista:'Cada capa multiplica por 0,8.',sol:r`$0,8^{10}=0,107$, el $10,7\ud{\%}$.`},
{nivel:'carrera',p:'Un vidrio cumple la fórmula de Cauchy con A = 1,505 y B = 4200 nm². ¿Qué índice tiene a 500 nm?',calc:'1.505+4200/500^2',r:1.5218,u:'',pista:'Sustituye.',sol:r`$1,505+\frac{4200}{250\,000}=1,5218$.`}],
errores:[
['Decir que el cielo es azul porque refleja el mar','Es al revés. También es azul lejos del mar.'],
['Pensar que el agua de las nubes es blanca','Es transparente. Sus gotas dispersan todos los colores por igual.'],
['Creer que el amarillo de una pantalla es luz amarilla','Son rojo y verde a la vez. Los conos responden igual.']],
test:[
['base','¿Dónde está el Sol cuando ves un arcoíris?',['Delante de ti','Justo encima','A tu espalda'],2,'La luz vuelve desde las gotas.'],
['base','¿Por qué son rojas las puestas de sol?',['El azul se ha dispersado por el camino','El Sol se enfría por la tarde','El mar refleja luz roja'],0,'La luz cruza mucho más aire.'],
['base','¿De qué color es el cielo en la Luna?',['Azul oscuro','Negro','Blanco'],1,'No hay aire que disperse la luz.'],
['intermedio','¿Qué color se desvía más en un prisma?',['El rojo','El violeta','El verde'],1,'Su índice es mayor.'],
['intermedio','¿Por qué es blanca la leche?',['Tiene un pigmento blanco','Refleja como un espejo','Sus gotas dispersan todos los colores'],2,'Son mayores que la longitud de onda.'],
['intermedio','¿Cómo depende de la longitud de onda la dispersión de Rayleigh?',[r`Como $\frac{1}{\lambda^4}$`,r`Como $\frac{1}{\lambda}$`,r`Como $\lambda^2$`],0,'El azul, mucho más que el rojo.'],
['carrera','¿Por qué se concentra la luz en el ángulo del arcoíris?',['Hay más gotas en esa dirección','Es un mínimo de la desviación','Allí hay reflexión total'],1,'Muchos rayos salen casi con el mismo ángulo.'],
['carrera',r`¿De dónde sale el $\omega^4$ de Rayleigh?`,['De la aceleración de los electrones, al cuadrado','De la energía de los fotones','Del tamaño de las gotas de agua'],0,r`$(\omega^2p)^2$.`],
['carrera','¿Qué son dos colores metámeros?',['Dos colores opuestos','Dos espectros iguales que se ven distintos','Dos espectros distintos que se ven iguales'],2,'Producen la misma respuesta en los tres conos.']],
resumen:['El índice de un material transparente es mayor para el violeta que para el rojo.','El arcoíris aparece a 42° del punto opuesto al Sol, donde la desviación es mínima.',r`El cielo es azul porque las moléculas dispersan como $\frac{1}{\lambda^4}$.`,'El color que se percibe depende solo de la respuesta de tres clases de conos.'],
fuentes:[['OpenStax · Física universitaria, 1.5 Dispersión',OS+'1-5-dispersion'],['Wikipedia · Dispersión refractiva',wiki('Dispersi%C3%B3n_refractiva')],['Wikipedia · Dispersión de Rayleigh',wiki('Dispersi%C3%B3n_de_Rayleigh')]]
})

ampliar('F10.10',{
minutos:55,
pregunta:'¿Qué tiene la luz de un láser que no tenga la de una bombilla?',
clave:r`Orden. En una bombilla, cada átomo emite cuando quiere y hacia donde quiere. En un láser, un fotón **estimula** a otro átomo a emitir uno idéntico, y así se multiplican. Salen todos con el mismo color, la misma dirección y al mismo compás. Encerrada en un hilo de vidrio, esa luz lleva internet por debajo del mar.`,
objetivos:['Explicar la emisión estimulada y la inversión de población.','Calcular divergencia, intensidad y modos de un láser.','Hallar la apertura numérica y las pérdidas de una fibra.','Reconocer efectos ópticos no lineales.'],
requiere:['F10.06','F10.07'],
abre:['F14.08','F17.08'],
matematicas:[
{t:'Pérdidas en decibelios',p:[
r`Como en el sonido, $\mathrm{dB}=10\log\frac{P_1}{P_2}$. Una fibra que pierde $0,2\ud{dB}$ por kilómetro pierde $20\ud{dB}$ en $100\ud{km}$, y llega $\frac{1}{100}$. Con decibelios, las pérdidas de tramos seguidos se **suman**.`]},
{nivel:'intermedio',t:'Exponencial de Boltzmann',p:[
r`$\frac{N_2}{N_1}=e^{-(E_2-E_1)/k_BT}$ dice cuántos átomos hay en el nivel alto por cada uno en el bajo, en equilibrio. A $300\ud{K}$, $k_BT=0,0259\ud{eV}$. Con $2\ud{eV}$ de diferencia, $e^{-77}$: prácticamente ninguno. Y siempre es menor que $1$.`]}],
niveles:{
base:[
{t:'Copias de un fotón',p:[
'Un átomo con energía de más la suelta en forma de fotón, en un momento y una dirección al azar. Es la **emisión espontánea**, la de las llamas y los leds. En 1917, Einstein vio que había otra manera: si pasa un fotón de la energía justa, el átomo emite otro **igual**, en la misma dirección y al compás. Es la **emisión estimulada**.',
'Para que se multipliquen hacen falta dos cosas:',
{lista:['Más átomos con energía que sin ella. Es la **inversión de población**, y hay que mantenerla dando energía sin parar, con otra luz o con electricidad.','Dos espejos enfrentados, para que la luz pase muchas veces. Uno deja escapar un poco: ese es el rayo.']},
'El primero se construyó en 1960, y se dijo que era una solución en busca de un problema. Hoy hay láseres en el lector de códigos del supermercado, en la fibra óptica, en las impresoras, en los quirófanos y en las fábricas.']},
{t:'La luz en un hilo',p:[
'Una fibra óptica es un hilo de vidrio del grosor de un pelo. El centro, el **núcleo**, tiene un índice un poco mayor que lo que lo rodea, y la luz que va casi paralela al hilo se refleja entera una y otra vez.',
'El vidrio es tan puro que tras 15 kilómetros queda la mitad de la luz. El de una ventana la perdería en pocos metros. Casi todo el tráfico de internet entre continentes va por cables de fibra en el fondo del mar, no por satélite.',
{nota:'**Seguridad.** Un puntero de 1 mW parece débil, pero el ojo lo concentra en un punto de la retina. Nunca lo mires de frente ni apuntes a nadie, y menos a un vehículo o a un avión.'}]}],
intermedio:[
{t:'Por qué hace falta la inversión',p:[
r`La luz que cruza un medio puede absorberse, si encuentra átomos en el nivel bajo, o estimular emisión, si los encuentra en el alto. Las dos cosas tienen la **misma** probabilidad por átomo. La ganancia es proporcional a $N_2-N_1$, y en equilibrio siempre es negativa. Con solo dos niveles no se consigue nunca una inversión estable: al bombear, se iguala como mucho. Se usan **tres o cuatro niveles**, uno de ellos metaestable, donde los átomos se acumulan.`,
{tabla:{cab:['Láser','Longitud de onda','Uso'],filas:[['Helio-neón','632,8 nm','Laboratorio, alineación'],['Diodo','de 400 a 2000 nm','Fibra, lectores, punteros'],['Nd:YAG','1064 nm, y 532 nm doblado','Cirugía, corte, puntero verde'],['CO₂','10,6 μm','Corte y soldadura'],['Titanio-zafiro','de 700 a 1000 nm','Pulsos de femtosegundos'],['Excímero ArF','193 nm','Córnea, fabricación de chips']]}}]},
{t:'El haz',p:[
r`Ni el mejor láser da un rayo perfectamente paralelo, por la difracción. Un haz con una cintura de radio $w_0$ se abre un ángulo`,
{f:r`\theta=\frac{\lambda}{\pi w_0}`},
r`Con $w_0=0,5\ud{mm}$ y $633\ud{nm}$, $0,4\ud{mrad}$: a $100\ud{m}$, el haz tiene unos $4\ud{cm}$ de radio. Para llegar lejos hay que empezar **ancho**. A la Luna se envían haces de más de un metro de diámetro, y llegan con unos kilómetros. Los reflectores que dejaron las misiones Apolo devuelven unos pocos fotones, y con ellos se mide la distancia con un error de milímetros.`]},
{t:'Fibras',p:[
{f:r`\mathrm{NA}=\sen\theta_{\max}=\sqrt{n_1^2-n_2^2}`},
r`es la **apertura numérica**, el cono de luz que la fibra acepta. Las pérdidas son mínimas a $1550\ud{nm}$, unos $0,17\ud{dB/km}$. A longitudes de onda menores manda la dispersión de Rayleigh, y a mayores, la absorción del vidrio. Cada $80$ o $100\ud{km}$ hay un tramo de fibra con **erbio** que amplifica la señal con emisión estimulada, sin convertirla en electricidad.`]}],
carrera:[
{t:'Coeficientes de Einstein',p:[
r`En equilibrio con radiación térmica de densidad $u(\nu)$, tantos átomos suben como bajan, $B_{12}N_1u=A_{21}N_2+B_{21}N_2u$. Al exigir que $u$ sea la ley de Planck a cualquier temperatura, sale`,
{f:r`B_{12}=B_{21}\qquad\qquad\frac{A_{21}}{B_{21}}=\frac{8\pi h\nu^3}{c^3}`},
r`con niveles sin degenerar. La emisión espontánea crece como $\nu^3$ frente a la estimulada. Por eso el máser, de microondas, llegó antes que el láser, y es tan difícil hacer láseres de rayos X.`]},
{t:'La cavidad',p:[
r`Dos espejos a distancia $L$ admiten los modos $\nu_m=m\frac{c}{2nL}$. El láser arranca cuando la ganancia de una vuelta iguala a las pérdidas, $R_1R_2\,e^{2(g-\alpha)L}=1$. Por encima de ese **umbral**, la ganancia se queda fijada en ese valor y toda la energía añadida sale como luz.`,
r`Si muchos modos oscilan con sus fases **ancladas**, se suman en un pulso muy corto que da vueltas a la cavidad. Con una anchura de $100\ud{THz}$ se consiguen pulsos de unos $5\ud{fs}$, menos de dos ciclos de luz. Visto en frecuencias, es un **peine** de líneas exactamente equidistantes, una regla para medir la luz. Con ella se comparan los mejores relojes atómicos.`]},
{t:'Una fibra es una guía de ondas',p:[
r`En un núcleo de radio $a$ caben pocos modos. Si $V=\frac{2\pi a}{\lambda}\mathrm{NA}<2,405$, solo uno. Es la fibra **monomodo**, con un núcleo de unas $8\ud{\mu m}$. En las multimodo, cada modo va a una velocidad y los pulsos se mezclan, así que solo sirven para distancias cortas. En la monomodo queda la dispersión cromática, unos $17\ud{ps/(nm\,km)}$ a $1550\ud{nm}$.`]},
{t:'Óptica no lineal',p:[
r`Con campos muy intensos, la polarización del material deja de ser proporcional al campo:`,
{f:r`P=\varepsilon_0\left(\chi^{(1)}E+\chi^{(2)}E^2+\chi^{(3)}E^3+\dots\right)`},
r`Si $E\propto\cos\omega t$, $E^2$ contiene $\cos2\omega t$: dos fotones se funden en uno con el **doble** de frecuencia. Un puntero verde es un láser infrarrojo de $1064\ud{nm}$ con un cristal que lo dobla a $532$. El término de tercer orden hace que el índice dependa de la intensidad, $n=n_0+n_2I$, y el haz se enfoca solo. En una fibra puede compensar la dispersión, y el pulso viaja sin deformarse: es un **solitón**.`]}]},
formulas:[
{n:'Poblaciones en equilibrio',f:r`\frac{N_2}{N_1}=e^{-(E_2-E_1)/k_BT}`,d:'Siempre menor que uno. Un láser no está en equilibrio.'},
{n:'Divergencia de un haz gaussiano',f:r`\theta=\frac{\lambda}{\pi w_0}`,d:r`Semiángulo, en radianes. $w_0$, radio de la cintura.`},
{n:'Modos de la cavidad',f:r`\nu_m=m\,\frac{c}{2nL}`,d:r`Separados $\frac{c}{2nL}$.`},
{n:'Apertura numérica de una fibra',f:r`\mathrm{NA}=\sqrt{n_1^2-n_2^2}`,d:r`$n_1$, núcleo. $n_2$, revestimiento.`},
{n:'Coeficientes de Einstein',f:r`\frac{A_{21}}{B_{21}}=\frac{8\pi h\nu^3}{c^3}`,d:'Emisión espontánea frente a estimulada.'}],
ejemplo:{t:'Un enlace de fibra',p:[
r`Se envían $1,0\ud{mW}$ de luz de $1550\ud{nm}$ por $80\ud{km}$ de fibra con $0,20\ud{dB/km}$. El núcleo tiene $n_1=1,450$ y el revestimiento, $n_2=1,445$. Halla la potencia que llega, los fotones por bit a $10\ud{Gb/s}$, el retraso y el ángulo de aceptación.`,
{pasos:[
['Pérdidas',r`$80\cdot0,20=16\ud{dB}$: llega $10^{-1,6}=2,5\ud{\%}$, $25\ud{\mu W}$.`],
['Energía de un fotón',r`$\frac{1240}{1550}=0,80\ud{eV}=1,28\cdot10^{-19}\ud{J}$.`],
['Fotones por bit',r`$\frac{25\cdot10^{-6}}{10^{10}\cdot1,28\cdot10^{-19}}\approx19\,600$. Sobran: bastan unos cientos.`],
['Retraso',r`$\frac{1,45\cdot80\,000}{3\cdot10^8}=0,39\ud{ms}$.`],
['Aceptación',r`$\mathrm{NA}=\sqrt{1,450^2-1,445^2}=0,120$, y $\theta=6,9^\circ$.`]]}],
fin:['El retraso entre Madrid y Nueva York, unos 6000 km de cable, es de 29 ms en cada sentido. Ninguna tecnología de fibra puede bajarlo mucho. Por eso algunas empresas de bolsa usan microondas, que van por el aire un 45 % más rápido.'],
comprueba:[['1[mW]*exp(-1.6*ln(10))',25.1,'μW'],['1[mW]*exp(-1.6*ln(10))*1550[nm]/(6.626e-34[J*s]*2.998e8[m/s]*1e10[Hz])',19600,''],['1.45*80[km]/(2.998e8[m/s])',0.387,'ms'],['asen(sqrt(1.45^2-1.445^2))',6.91,'°'],['633[nm]/(pi*0.5[mm])*100[m]',4.03,'cm'],['1.45*6000[km]/(2.998e8[m/s])',29,'ms']]},
ejercicios:[
{nivel:'base',p:'Una fibra pierde la mitad de la luz cada 15 km. ¿Qué tanto por ciento queda a los 60 km?',calc:'0.5^4',r:6.25,u:'%',pista:'Son cuatro tramos.',sol:r`$0,5^4=0,0625$, el $6,25\ud{\%}$.`},
{nivel:'base',p:'Un láser de 5 mW se concentra en un punto de 0,02 mm². ¿Qué intensidad tiene, en kW/m²?',calc:'5[mW]/(0.02[mm^2])',r:250,u:'kW/m^2',pista:'Potencia entre área.',sol:r`$\frac{5\cdot10^{-3}}{2\cdot10^{-8}}=250\,000\ud{W/m^2}=250\ud{kW/m^2}$, unas $250$ veces la del Sol.`},
{nivel:'intermedio',p:'¿Qué radio tiene a 1 km un haz verde de 532 nm que sale con una cintura de radio 5 mm? Usa solo la divergencia, en centímetros.',calc:'532[nm]/(pi*5[mm])*1[km]',r:3.39,u:'cm',pista:r`$\theta=\frac{\lambda}{\pi w_0}$.`,sol:r`$\theta=3,39\cdot10^{-5}\ud{rad}$. A $1000\ud{m}$, $3,39\ud{cm}$.`},
{nivel:'intermedio',p:'Una fibra tiene n₁ = 1,48 y n₂ = 1,46. ¿Cuál es su apertura numérica?',calc:'sqrt(1.48^2-1.46^2)',r:0.242,u:'',pista:r`$\sqrt{n_1^2-n_2^2}$.`,sol:r`$\sqrt{2,1904-2,1316}=0,242$.`},
{nivel:'carrera',p:'¿Qué separación en frecuencia hay entre los modos de un láser de gas de 30 cm? En megahercios.',calc:'2.998e8[m/s]/(2*30[cm])',r:500,u:'MHz',pista:r`$\frac{c}{2L}$.`,sol:r`$\frac{3\cdot10^8}{0,60}=5\cdot10^8\ud{Hz}=500\ud{MHz}$.`},
{nivel:'carrera',p:'¿Qué radio máximo, en micras, puede tener el núcleo de una fibra monomodo de NA = 0,12 a 1550 nm?',calc:'2.405*1550[nm]/(2*pi*0.12)',r:4.94,u:'μm',pista:r`$V=\frac{2\pi a}{\lambda}\mathrm{NA}=2,405$.`,sol:r`$a=\frac{2,405\cdot1,55}{2\pi\cdot0,12}=4,94\ud{\mu m}$.`}],
errores:[
['Creer que un láser es peligroso solo si es muy potente','Con unos milivatios en el ojo basta para dañar la retina, porque se concentran en un punto.'],
['Pensar que un haz láser no se abre nunca','La difracción lo abre siempre, más cuanto más fino sale.'],
['Decir que el láser crea energía','Gasta más de la que emite. Lo que hace es ordenarla.']],
test:[
['base','¿Cómo es el fotón que nace por emisión estimulada?',['Igual que el que lo provocó','De energía mayor','De dirección al azar'],0,'Misma energía, dirección y fase.'],
['base','¿Para qué sirven los espejos de un láser?',['Para dar color a la luz','Para que la luz pase muchas veces','Para enfriar el material'],1,'En cada pasada se multiplica.'],
['base','¿Por dónde va casi todo el internet entre continentes?',['Por satélite','Por antenas de radio','Por cables de fibra submarinos'],2,'Más capacidad y menos retraso.'],
['intermedio','¿Por qué no basta un material de dos niveles?',['No se puede conseguir la inversión','No emite ninguna luz visible','Se calienta demasiado al bombearlo'],0,'Absorber y estimular tienen la misma probabilidad.'],
['intermedio','Quieres que un haz llegue muy lejos sin abrirse. ¿Cómo debe salir?',['Lo más fino posible','Con mucha potencia','Ancho'],2,r`$\theta=\frac{\lambda}{\pi w_0}$.`],
['intermedio','¿Por qué se usan 1550 nm en las fibras largas?',['Porque se ve bien','Porque la pérdida es mínima','Porque los fotones llevan más energía'],1,'Entre la dispersión de Rayleigh y la absorción del vidrio.'],
['carrera','¿Por qué son difíciles los láseres de rayos X?',['No existen espejos de ningún tipo para ellos','Los rayos X no son luz','La emisión espontánea crece con el cubo de la frecuencia'],2,'Los átomos se descargan antes de poder estimularlos.'],
['carrera','¿Qué hace falta para tener pulsos muy cortos?',['Muchos modos con las fases ancladas','Un solo modo muy intenso','Una cavidad muy larga'],0,'Un pulso corto pide un espectro ancho.'],
['carrera','¿De dónde sale el verde de un puntero verde corriente?',['De un gas que emite en verde','De un infrarrojo con la frecuencia doblada','De un filtro sobre luz blanca'],1,r`$1064\to532\ud{nm}$.`]],
resumen:['La emisión estimulada produce copias de un fotón, y exige más átomos arriba que abajo.',r`Un haz de cintura $w_0$ se abre un ángulo $\frac{\lambda}{\pi w_0}$.`,'Una fibra guía la luz por reflexión total, con pérdidas de unas décimas de decibelio por kilómetro.','Con luz muy intensa el material responde de forma no lineal y aparecen frecuencias nuevas.'],
fuentes:[['OpenStax · Física universitaria, 8.6 Láseres',OS+'8-6-laseres'],['Wikipedia · Láser',wiki('L%C3%A1ser')],['Wikipedia · Fibra óptica',wiki('Fibra_%C3%B3ptica')],['OpenStax · Física universitaria, 1.4 Reflexión interna total',OS+'1-4-reflexion-interna-total']]
})
