// Bloque F09 · Ondas y acústica
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-1/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t

ampliar('F09.01',{
minutos:55,
pregunta:'¿Por qué un péndulo tarda lo mismo en ir y volver aunque lo empujes más?',
clave:r`Porque la fuerza que lo devuelve al centro crece en proporción a lo que se aparta. El doble de camino se recorre al doble de velocidad, y el tiempo no cambia. Todo lo que cumple esa regla se mueve igual, con un seno: es el **movimiento armónico simple**.`,
objetivos:['Describir una oscilación con su amplitud, frecuencia y fase.','Calcular el periodo de un muelle y de un péndulo.','Usar la energía para hallar velocidades.','Encontrar la frecuencia de pequeñas oscilaciones en cualquier equilibrio estable.'],
requiere:['F03.02','F04.03','F02.09'],
abre:['F09.02','F09.04','F13.06'],
matematicas:[
{t:'Seno, coseno y radianes',p:[
r`$\cos(\omega t)$ se repite cuando $\omega t$ aumenta en $2\pi$, es decir, una vuelta. Por eso $T=\frac{2\pi}{\omega}$. La calculadora tiene que estar en **radianes**. Un seno es un coseno retrasado un cuarto de vuelta, así que usar uno u otro solo cambia el momento en que se empieza a contar.`]},
{nivel:'intermedio',t:'Derivar un coseno',p:[
r`$\frac{\dd}{\dd t}\cos(\omega t+\varphi)=-\omega\sen(\omega t+\varphi)$, y al derivar otra vez vuelve el coseno con $-\omega^2$ delante. El coseno es, salvo un número, su propia segunda derivada. Por eso resuelve $\ddot x=-\omega^2x$.`]},
{nivel:'carrera',t:'Exponencial compleja',p:[
r`$e^{i\theta}=\cos\theta+i\sen\theta$. Se escribe $x=\operatorname{Re}\left(\tilde Ae^{i\omega t}\right)$, con $\tilde A=Ae^{i\varphi}$. Derivar es entonces multiplicar por $i\omega$, y sumar oscilaciones de igual frecuencia es sumar números complejos.`]}],
niveles:{
base:[
{t:'Ir y volver',p:[
'Un columpio, una cuerda de guitarra, un muelle con un peso, el pistón de un motor. Todos van y vienen alrededor de un punto. Se describen con tres números:',
{lista:['La **amplitud** $A$: lo máximo que se apartan del centro.','El **periodo** $T$: lo que tardan en una ida y vuelta completa.','La **frecuencia** $f=\\frac1T$: cuántas hacen por segundo. Se mide en **hercios**, Hz.']},
r`El caso más sencillo aparece si la fuerza que empuja hacia el centro es proporcional a la distancia, como en un muelle, $F=-kx$. La gráfica de la posición es entonces un seno.`,
{figura:grafica({x:[0,4],y:[-1.3,1.3],ejeX:'tiempo (s)',ejeY:'posición (relativa a la amplitud)',titulo:'Posición de un oscilador armónico según el tiempo',series:[{f:t=>Math.cos(Math.PI*t),nombre:'amplitud 1'},{f:t=>.5*Math.cos(Math.PI*t),nombre:'la mitad de amplitud',raya:true}],marcas:[{x:0,y:1},{x:2,y:1}]}),pie:'Con distinta amplitud, el mismo periodo. Aquí es de dos segundos.'}]},
{t:'Muelles y péndulos',p:[
{f:r`T_{\text{muelle}}=2\pi\sqrt{\frac mk}\qquad\qquad T_{\text{péndulo}}=2\pi\sqrt{\frac Lg}`},
'Un muelle rígido oscila deprisa, y una masa grande, despacio. En el péndulo la masa no aparece, porque la gravedad tira más de lo que más cuesta mover. Un péndulo de un metro tarda dos segundos en ir y volver.',
'En los extremos el cuerpo se para y la fuerza es máxima. En el centro la fuerza es cero y va lo más rápido posible. Se pasa del centro por inercia.']}],
intermedio:[
{t:'Las ecuaciones',p:[
r`La segunda ley, $m\ddot x=-kx$, se escribe`,
{f:r`\ddot x=-\omega^2x\qquad\omega=\sqrt{\frac km}\qquad x=A\cos(\omega t+\varphi)`},
r`$\omega$ es la **frecuencia angular**, en $\mathrm{rad/s}$, y $\varphi$, la **fase inicial**. Al derivar, $v=-A\omega\sen(\omega t+\varphi)$ y $a=-\omega^2x$. Los máximos son $v_{\max}=A\omega$ y $a_{\max}=A\omega^2$.`,
r`Es también la sombra de un movimiento circular uniforme de radio $A$. La velocidad angular del círculo es $\omega$, y de ahí le viene el nombre.`,
r`$A$ y $\varphi$ dependen de cómo se empieza. Si en $t=0$ el cuerpo está en $x_0$ con velocidad $v_0$, $A=\sqrt{x_0^2+\frac{v_0^2}{\omega^2}}$ y $\tg\varphi=-\frac{v_0}{\omega x_0}$.`]},
{t:'La energía',p:[
{f:r`E=\tfrac12mv^2+\tfrac12kx^2=\tfrac12kA^2`},
r`Va y viene entre cinética y potencial, y la suma no cambia. Con ella sale la velocidad en cualquier punto sin usar el tiempo: $v=\omega\sqrt{A^2-x^2}$. En una oscilación completa, la media de cada una es la mitad del total.`,
r`Un muelle vertical oscila con el mismo periodo que uno horizontal. El peso solo cambia el punto de equilibrio, que baja $\frac{mg}{k}$.`,
r`Con un péndulo se mide la gravedad en casa: se cuentan veinte oscilaciones para repartir el error del cronómetro, y $g=\frac{4\pi^2L}{T^2}$. La longitud va del punto de giro al centro de la bola. Un error de un milímetro en un metro es solo un $0,1\ud{\%}$.`]}],
carrera:[
{t:'Todo equilibrio estable es un muelle',p:[
r`Cerca de un mínimo $x_0$ de la energía potencial, la derivada es cero y el desarrollo de Taylor empieza en el término cuadrático:`,
{f:r`U(x)\approx U(x_0)+\tfrac12U''(x_0)(x-x_0)^2\qquad\Rightarrow\qquad\omega=\sqrt{\frac{U''(x_0)}{m}}`},
r`Por eso el oscilador armónico aparece en toda la física: moléculas, edificios, planetas, circuitos, campos cuánticos. Solo falla si $U''=0$ o si la amplitud es grande.`,
r`En un **péndulo físico**, un sólido que cuelga de un punto a distancia $d$ de su centro de masas, $\omega=\sqrt{\frac{mgd}{I}}$, con $I$ respecto al punto de giro. Para una varilla colgada de un extremo, $T=2\pi\sqrt{\frac{2L}{3g}}$.`]},
{t:'Un péndulo de verdad',p:[
r`La ecuación exacta es $\ddot\theta=-\frac gL\sen\theta$. Solo es armónica si $\sen\theta\approx\theta$. Con amplitud $\theta_0$, el periodo crece:`,
{f:r`T=T_0\left(1+\frac{\theta_0^2}{16}+\frac{11\,\theta_0^4}{3072}+\dots\right)`},
r`Con $10^\circ$ el error es un $0,19\ud{\%}$, casi tres minutos al día. Con $90^\circ$, un $18\ud{\%}$. Huygens descubrió que la curva en la que el periodo no depende de la amplitud no es la circunferencia, sino la **cicloide**.`]},
{t:'Osciladores acoplados',p:[
r`Dos masas iguales unidas a las paredes por muelles $k$ y entre sí por otro $k'$. Las ecuaciones se mezclan, pero con las variables $x_1+x_2$ y $x_1-x_2$ se separan. Son los **modos normales**:`,
{f:r`\omega_1=\sqrt{\frac km}\qquad\qquad\omega_2=\sqrt{\frac{k+2k'}{m}}`},
r`En el primero se mueven a la par. En el segundo, en sentidos opuestos. Cualquier movimiento es una suma de los dos. Si $k'$ es pequeño y se empuja solo una, la energía pasa entera a la otra y vuelve, una y otra vez. Con $N$ masas hay $N$ modos. Al hacer $N$ infinito, la cadena se convierte en una cuerda y los modos, en ondas estacionarias ([[F09.07]]).`]}]},
formulas:[
{n:'Movimiento armónico simple',f:r`x=A\cos(\omega t+\varphi)`,d:r`$\omega=2\pi f=\frac{2\pi}{T}$, en $\mathrm{rad/s}$.`},
{n:'Muelle',f:r`\omega=\sqrt{\frac km}`,d:'Sin rozamiento y con un muelle de masa despreciable.'},
{n:'Péndulo simple',f:r`T=2\pi\sqrt{\frac Lg}`,d:'Amplitudes pequeñas, por debajo de unos 10°.'},
{n:'Energía',f:r`E=\tfrac12kA^2=\tfrac12m\omega^2A^2`,d:r`La velocidad en cada punto es $v=\omega\sqrt{A^2-x^2}$.`},
{n:'Pequeñas oscilaciones',f:r`\omega=\sqrt{\frac{U''(x_0)}{m}}`,d:r`$x_0$, mínimo de la energía potencial.`}],
ejemplo:{t:'Un peso en un muelle',p:[
r`Un cuerpo de $0,40\ud{kg}$ cuelga de un muelle de $k=90\ud{N/m}$. Se baja $6,0\ud{cm}$ desde el equilibrio y se suelta. Halla el periodo, la velocidad y la aceleración máximas, la velocidad a $3,0\ud{cm}$ del centro y la energía.`,
{pasos:[
['Frecuencia angular',r`$\omega=\sqrt{\frac{90}{0,40}}=15,0\ud{rad/s}$.`],
['Periodo',r`$\frac{2\pi}{15,0}=0,419\ud{s}$.`],
['Velocidad máxima',r`$0,060\cdot15,0=0,90\ud{m/s}$, en el centro.`],
['Aceleración máxima',r`$0,060\cdot15,0^2=13,5\ud{m/s^2}$, en los extremos.`],
['A 3,0 cm',r`$15,0\sqrt{0,060^2-0,030^2}=0,779\ud{m/s}$, el $87\ud{\%}$ de la máxima.`],
['Energía',r`$\tfrac12\cdot90\cdot0,060^2=0,162\ud{J}$.`]]}],
fin:['La aceleración máxima supera a la de la gravedad. Si el cuerpo estuviera apoyado en un platillo en vez de enganchado, se despegaría cerca del punto más alto.'],
comprueba:[['2*pi*sqrt(0.4[kg]/(90[N/m]))',0.419,'s'],['6[cm]*sqrt(90[N/m]/(0.4[kg]))',0.9,'m/s'],['6[cm]*90[N/m]/(0.4[kg])',13.5,'m/s^2'],['sqrt(90[N/m]/(0.4[kg]))*sqrt((6[cm])^2-(3[cm])^2)',0.7794,'m/s'],['0.5*90[N/m]*(6[cm])^2',0.162,'J'],['(10*pi/180)^2/16*86400[s]',164.5,'s']]},
ejercicios:[
{nivel:'base',p:'Un columpio va y vuelve 15 veces en 45 segundos. ¿Cuál es su periodo?',calc:'45[s]/15',r:3,u:'s',pista:'Tiempo entre número de oscilaciones.',sol:r`$\frac{45}{15}=3\ud{s}$.`},
{nivel:'base',p:'¿Cuál es el periodo de un péndulo de 2,25 m con pequeña amplitud?',calc:'2*pi*sqrt(2.25[m]/g)',r:3.01,u:'s',pista:r`$2\pi\sqrt{L/g}$.`,sol:r`$2\pi\sqrt{\frac{2,25}{9,81}}=3,01\ud{s}$.`},
{nivel:'intermedio',p:'Una pieza vibra a 50 Hz con 2 mm de amplitud. ¿Cuál es su velocidad máxima?',calc:'2[mm]*2*pi*50[1/s]',r:0.628,u:'m/s',pista:r`$A\omega$.`,sol:r`$0,002\cdot2\pi\cdot50=0,628\ud{m/s}$.`},
{nivel:'intermedio',p:'Un oscilador tiene 10 cm de amplitud. ¿A qué distancia del centro, en centímetros, son iguales la energía cinética y la potencial?',calc:'10[cm]/sqrt(2)',r:7.07,u:'cm',pista:r`$\tfrac12kx^2$ es la mitad de $\tfrac12kA^2$.`,sol:r`$x=\frac{A}{\sqrt2}=7,07\ud{cm}$.`},
{nivel:'carrera',p:'Una regla de 1 m cuelga de un extremo y oscila. ¿Cuál es su periodo?',calc:'2*pi*sqrt(2*1[m]/(3*g))',r:1.64,u:'s',pista:r`$I=\tfrac13mL^2$ y $d=\frac L2$.`,sol:r`$2\pi\sqrt{\frac{2}{3\cdot9,81}}=1,64\ud{s}$.`},
{nivel:'carrera',p:r`Un cuerpo de 2 kg se mueve con $U(x)=x^4-4x^2$, en unidades del SI. ¿Cuál es la frecuencia angular de las pequeñas oscilaciones en torno a un mínimo?`,calc:'sqrt((12*2-8)/2)',r:2.83,u:'',pista:r`Los mínimos están en $x^2=2$. Deriva dos veces.`,sol:r`$U''=12x^2-8=16\ud{J/m^2}$. $\omega=\sqrt{\frac{16}{2}}=2,83\ud{rad/s}$.`}],
errores:[
['Usar la calculadora en grados','En $\\cos(\\omega t)$ el ángulo va en radianes.'],
['Creer que un péndulo más pesado va más despacio','La masa se cancela. Solo cuentan la longitud y la gravedad.'],
['Confundir frecuencia y frecuencia angular',r`$\omega=2\pi f$. Un muelle con $\omega=15\ud{rad/s}$ oscila a $2,4\ud{Hz}$.`]],
test:[
['base','¿Dónde va más rápido un oscilador?',['En el centro','En los extremos','A la misma velocidad en todos los puntos'],0,'Toda la energía es cinética.'],
['base','Se duplica la amplitud de un muelle. ¿Qué le ocurre al periodo?',['Se duplica','Se reduce a la mitad','No cambia'],2,'Recorre el doble al doble de velocidad.'],
['base','¿Qué es un hercio?',['Una oscilación por minuto','Una oscilación por segundo','La distancia que recorre en una oscilación'],1,'Es la unidad de frecuencia.'],
['intermedio','La masa de un muelle se multiplica por 4. ¿Y su periodo?',['Se duplica','Se multiplica por 4','Se reduce a la mitad'],0,'Va con la raíz.'],
['intermedio','Se duplica la amplitud. ¿Qué le pasa a la energía?',['Se duplica','Se cuadruplica','No cambia, porque el periodo es el mismo'],1,r`$E=\tfrac12kA^2$.`],
['intermedio','¿Qué signo tiene la aceleración cuando el cuerpo está a la derecha del centro?',['Positivo','Depende de hacia dónde se mueva','Negativo'],2,r`$a=-\omega^2x$.`],
['carrera','¿Por qué aparece el oscilador armónico en tantos sistemas?',['Todas las fuerzas son lineales','Un mínimo se parece a una parábola','La energía siempre se conserva'],1,'Es el primer término del desarrollo de Taylor.'],
['carrera','¿Qué le pasa al periodo de un péndulo con amplitudes grandes?',['Aumenta','Disminuye','No cambia nunca, por definición'],0,r`$\sen\theta$ es menor que $\theta$, y la fuerza se queda corta.`],
['carrera','¿Cuántos modos normales tienen cinco masas unidas por muelles en una línea?',['Uno','Diez','Cinco'],2,'Uno por cada grado de libertad.']],
resumen:['Una fuerza proporcional a la distancia al centro produce una oscilación con forma de seno.','El periodo no depende de la amplitud.',r`Muelle: $T=2\pi\sqrt{m/k}$. Péndulo: $T=2\pi\sqrt{L/g}$.`,'Cerca de cualquier equilibrio estable hay un oscilador armónico.'],
fuentes:[['OpenStax · Física universitaria, 15.1 Movimiento armónico simple',OS+'15-1-movimiento-armonico-simple'],['OpenStax · Física universitaria, 15.4 Péndulos',OS+'15-4-pendulos'],['Wikipedia · Movimiento armónico simple',wiki('Movimiento_arm%C3%B3nico_simple')]]
})

ampliar('F09.02',{
minutos:55,
pregunta:'¿Por qué un coche sin amortiguadores sigue botando después de un bache?',
clave:r`Porque el muelle solo guarda la energía y la devuelve. Hace falta algo que la gaste. El **amortiguador** frena en proporción a la velocidad, y la oscilación se apaga. Si frena demasiado, el coche vuelve a su sitio muy despacio. Hay un punto justo en el que vuelve lo antes posible sin pasarse.`,
objetivos:['Distinguir los tres regímenes de amortiguamiento.','Medir el amortiguamiento a partir de dos máximos.','Usar el factor de calidad.','Resolver la oscilación forzada y separar la parte transitoria de la estacionaria.'],
requiere:['F09.01'],
abre:['F09.03','F11.09'],
matematicas:[
{t:'Caída exponencial',p:[
r`Una cantidad que pierde siempre la misma **fracción** en el mismo tiempo cae como $e^{-t/\tau}$. Tras un tiempo $\tau$ queda el $37\ud{\%}$, tras $2\tau$, el $14\ud{\%}$, y tras $3\tau$, el $5\ud{\%}$. El logaritmo la convierte en una recta: $\ln\frac{A_1}{A_2}=\frac{t_2-t_1}{\tau}$.`]},
{nivel:'carrera',t:'Una ecuación de segundo grado',p:[
r`Al probar $x=e^{\lambda t}$ en $\ddot x+2\gamma\dot x+\omega_0^2x=0$ queda $\lambda^2+2\gamma\lambda+\omega_0^2=0$, con $\lambda=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$. Si la raíz es de un número negativo, $\lambda$ es compleja y su parte imaginaria es una oscilación.`]}],
niveles:{
base:[
{t:'Oscilaciones que se apagan',p:[
'Un columpio se para si nadie lo empuja. El aire y el roce de las cadenas se llevan la energía. Cada oscilación es un poco menor que la anterior, y siempre en la misma proporción: si una es el 90 % de la previa, la siguiente también lo será de esa.',
{figura:grafica({x:[0,6],y:[-1.1,1.1],ejeX:'tiempo (s)',ejeY:'posición (relativa)',titulo:'Oscilación amortiguada con su envolvente',series:[{f:t=>Math.exp(-.5*t)*(Math.cos(6*t)+.083*Math.sin(6*t)),nombre:'oscilación'},{f:t=>Math.exp(-.5*t),nombre:'envolvente',raya:true},{f:t=>-Math.exp(-.5*t),raya:true,color:'var(--c2)'}]}),pie:'La amplitud cae de forma exponencial. El ritmo de la oscilación apenas cambia.'}]},
{t:'Poco, justo o demasiado',p:[
{lista:['**Poco amortiguado.** Oscila y se va apagando. Una campana o una cuerda de guitarra.','**Críticamente amortiguado.** Vuelve lo más rápido posible sin pasarse al otro lado. Es lo que se busca en la puerta de un edificio.','**Sobreamortiguado.** Vuelve sin oscilar, pero despacio. Un péndulo metido en miel.']},
'Un amortiguador de coche gastado deja las ruedas botando, y una rueda en el aire no frena. La prueba casera es apretar una esquina del coche y soltar: debe subir y quedarse quieta casi enseguida.',
'También se puede dar energía en cada vuelta para compensar la que se pierde. Es lo que hace quien empuja un columpio, o el escape de un reloj de péndulo.',
'Este rozamiento es especial, porque crece con la velocidad. Es el de un líquido espeso que pasa por un agujero estrecho, que es justo lo que hay dentro de un amortiguador. El roce entre dos sólidos es distinto: casi no depende de la velocidad, y la amplitud baja siempre la misma cantidad en cada vuelta hasta que el cuerpo se queda parado, a veces fuera del centro.']}],
intermedio:[
{t:'La ecuación',p:[
r`Se añade una fuerza $-bv$, opuesta a la velocidad:`,
{f:r`m\ddot x+b\dot x+kx=0\qquad\Rightarrow\qquad\ddot x+2\gamma\dot x+\omega_0^2x=0`},
r`con $\gamma=\frac{b}{2m}$ y $\omega_0=\sqrt{\frac km}$. Si $\gamma<\omega_0$, la solución es`,
{f:r`x=A\,e^{-\gamma t}\cos(\omega_dt+\varphi)\qquad\omega_d=\sqrt{\omega_0^2-\gamma^2}`},
r`Oscila algo más despacio que sin amortiguar, aunque la diferencia suele ser mínima. El amortiguamiento **crítico** es $\gamma=\omega_0$, es decir, $b_c=2\sqrt{km}$.`]},
{t:'Medir el amortiguamiento',p:[
r`Se mide un máximo $x_0$ y el que viene $n$ oscilaciones después, $x_n$. El **decremento logarítmico** es $\delta=\frac1n\ln\frac{x_0}{x_n}=\gamma T_d$.`,
r`El **factor de calidad** $Q=\frac{\omega_0}{2\gamma}$ dice cuántas oscilaciones aguanta. La energía cae como $e^{-2\gamma t}$, y en $Q$ radianes baja al $37\ud{\%}$.`,
{tabla:{cab:['Oscilador','Q aproximado'],filas:[['Amortiguador de coche en buen estado','1 a 2'],['Columpio','unos 50'],['Cuerda de guitarra','unos 1000'],['Diapasón','unos 1000'],['Cristal de un reloj de cuarzo','100 000'],['Espejos de un detector de ondas gravitatorias','más de un millón']]}}]}],
carrera:[
{t:'Los tres regímenes',p:[
r`Con $\gamma>\omega_0$ salen dos exponenciales reales, $e^{-(\gamma\pm\beta)t}$, con $\beta=\sqrt{\gamma^2-\omega_0^2}$. La más lenta manda, y su ritmo $\gamma-\beta\approx\frac{\omega_0^2}{2\gamma}$ **disminuye** al aumentar el rozamiento. Con $\gamma=\omega_0$ las dos raíces coinciden y la solución es $(C_1+C_2t)e^{-\omega_0t}$.`,
{figura:grafica({x:[0,10],y:[-.8,1.05],ejeX:'tiempo × frecuencia propia',ejeY:'posición (relativa)',titulo:'Vuelta al equilibrio con tres amortiguamientos',series:[{f:t=>{const d=Math.sqrt(1-.04);return Math.exp(-.2*t)*(Math.cos(d*t)+.2/d*Math.sin(d*t))},nombre:'poco'},{f:t=>(1+t)*Math.exp(-t),nombre:'crítico'},{f:t=>{const b=Math.sqrt(8);return Math.exp(-3*t)*(Math.cosh(b*t)+3/b*Math.sinh(b*t))},nombre:'demasiado'}]}),pie:'Soltados desde el reposo. El crítico es el que antes se acerca al cero sin cruzarlo.'},
r`En la práctica se prefiere algo por debajo del crítico, con $\frac{\gamma}{\omega_0}\approx0,7$. Se pasa un $5\ud{\%}$ y a cambio llega antes. Así se ajustan los instrumentos de aguja y muchos sistemas de control.`]},
{t:'Una fuerza que empuja',p:[
r`Se añade una fuerza periódica, $F_0\cos\omega t$. La solución tiene dos partes. La **transitoria** es la oscilación libre amortiguada, depende de las condiciones iniciales y desaparece. La **estacionaria** oscila con la frecuencia de la fuerza, no con la propia. Con exponenciales complejas, $(-\omega^2+2i\gamma\omega+\omega_0^2)\tilde x=\frac{F_0}{m}$:`,
{f:r`A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+4\gamma^2\omega^2}}\qquad\tg\delta=\frac{2\gamma\omega}{\omega_0^2-\omega^2}`},
r`$\delta$ es el retraso respecto a la fuerza. Si se empuja muy despacio, el cuerpo sigue a la fuerza ($\delta\to0$). Si se empuja muy deprisa, va al revés ($\delta\to\pi$) y apenas se mueve. El caso intermedio es la resonancia ([[F09.03]]).`]},
{t:'La respuesta a cualquier fuerza',p:[
r`La ecuación es **lineal**: la respuesta a una suma de fuerzas es la suma de las respuestas. Un golpe seco de impulso $J$ da una velocidad inicial $\frac Jm$ y la respuesta $\frac{J}{m\omega_d}e^{-\gamma t}\sen\omega_dt$. Una fuerza cualquiera es una sucesión de golpecitos, y su efecto se suma:`,
{f:r`x(t)=\int_0^t\frac{F(t')}{m\,\omega_d}\,e^{-\gamma(t-t')}\sen\left[\omega_d(t-t')\right]\dd t'`},
r`Es una **convolución** con la función de Green del oscilador. Los ingenieros la usan para calcular cómo responde un edificio al registro de un terremoto. El mismo problema, con otras letras, describe un circuito con bobina, condensador y resistencia: $L$ hace de masa, $R$ de rozamiento y $\frac1C$ de muelle ([[F11.09]]).`]}]},
formulas:[
{n:'Oscilación amortiguada',f:r`x=Ae^{-\gamma t}\cos(\omega_dt+\varphi)`,d:r`$\gamma=\frac{b}{2m}$ y $\omega_d=\sqrt{\omega_0^2-\gamma^2}$. Válida si $\gamma<\omega_0$.`},
{n:'Amortiguamiento crítico',f:r`b_c=2\sqrt{km}`,d:r`Equivale a $\gamma=\omega_0$.`},
{n:'Decremento logarítmico',f:r`\delta=\frac1n\ln\frac{x_0}{x_n}=\gamma T_d`,d:r`Entre dos máximos separados $n$ oscilaciones.`},
{n:'Factor de calidad',f:r`Q=\frac{\omega_0}{2\gamma}`,d:r`Con poco amortiguamiento, $2\pi$ veces la energía almacenada entre la perdida en un ciclo.`},
{n:'Amplitud forzada',f:r`A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+4\gamma^2\omega^2}}`,d:'Régimen estacionario, a la frecuencia de la fuerza.'}],
ejemplo:{t:'La suspensión de un coche',p:[
r`Cada rueda de un coche sostiene $350\ud{kg}$ con un muelle de $k=30\ud{kN/m}$. El amortiguador tiene $b=3000\ud{N\,s/m}$. ¿Cómo responde a un bache? ¿Y con el amortiguador gastado, a la cuarta parte?`,
{pasos:[
['Frecuencia propia',r`$\sqrt{\frac{30\,000}{350}}=9,26\ud{rad/s}$, $1,47\ud{Hz}$.`],
['Crítico',r`$2\sqrt{30\,000\cdot350}=6480\ud{N\,s/m}$.`],
['Relación con el crítico',r`$\frac{3000}{6480}=0,463$: poco amortiguado, cerca de lo deseable.`],
['Tras una oscilación',r`$\gamma=4,29\ud{s^{-1}}$, $\omega_d=8,20$ y $T_d=0,766\ud{s}$. Queda $e^{-4,29\cdot0,766}=3,7\ud{\%}$.`],
['Gastado',r`$\gamma=1,07$, $T_d=0,683\ud{s}$. Tras una oscilación queda el $48\ud{\%}$, y tras tres, el $11\ud{\%}$: el coche bota.`]]}],
fin:['Los coches deportivos se ajustan más cerca del crítico para controlar mejor la rueda, y resultan más incómodos. Los fabricantes eligen un compromiso.'],
comprueba:[['sqrt(30[kN/m]/(350[kg]))',9.258,'1/s'],['2*sqrt(30[kN/m]*350[kg])',6481,'N*s/m'],['exp(-4.2857*2*pi/sqrt(9.258^2-4.2857^2))',3.75,'%'],['exp(-1.0714*2*pi/sqrt(9.258^2-1.0714^2))',48.1,'%']]},
ejercicios:[
{nivel:'base',p:'La amplitud de un columpio pasa de 80 a 72 cm en una oscilación. ¿Cuántos centímetros tendrá en la siguiente?',calc:'72[cm]*72/80',r:64.8,u:'cm',pista:'Pierde siempre la misma proporción.',sol:r`$72\cdot0,9=64,8\ud{cm}$.`},
{nivel:'base',p:'Un diapasón pierde la mitad de su amplitud cada 2 s. ¿Qué porcentaje queda a los 8 s?',calc:'(1/2)^4',r:6.25,u:'%',pista:'Son cuatro mitades.',sol:r`$\left(\frac12\right)^4=0,0625$, el $6,25\ud{\%}$.`},
{nivel:'intermedio',p:'Un cuerpo de 2 kg está en un muelle de 200 N/m. ¿Qué coeficiente b da el amortiguamiento crítico?',calc:'2*sqrt(200[N/m]*2[kg])',r:40,u:'N*s/m',pista:r`$2\sqrt{km}$.`,sol:r`$2\sqrt{400}=40\ud{N\,s/m}$.`},
{nivel:'intermedio',p:'La amplitud de un péndulo baja de 12 a 6 cm en 20 oscilaciones. ¿Cuánto vale su decremento logarítmico?',calc:'ln(2)/20',r:0.0347,u:'',pista:r`$\frac1n\ln\frac{x_0}{x_n}$.`,sol:r`$\frac{\ln2}{20}=0,0347$. El factor de calidad es $\frac{\pi}{0,0347}\approx91$.`},
{nivel:'carrera',p:r`Un oscilador tiene $\omega_0=10\ud{rad/s}$ y $\gamma=6\ud{s^{-1}}$. ¿Cuál es su periodo?`,calc:'2*pi/(sqrt(10^2-6^2)*1[1/s])',r:0.785,u:'s',pista:r`$\omega_d=\sqrt{\omega_0^2-\gamma^2}$.`,sol:r`$\omega_d=8\ud{rad/s}$ y $T=\frac{2\pi}{8}=0,785\ud{s}$.`},
{nivel:'carrera',p:r`Una fuerza de amplitud 5 N y $\omega=8\ud{rad/s}$ actúa sobre 0,5 kg, con $\omega_0=10\ud{rad/s}$ y $\gamma=1\ud{s^{-1}}$. ¿Qué amplitud tiene la oscilación estacionaria? En centímetros.`,calc:'5[N]/(0.5[kg])/(sqrt((100-64)^2+4*64)*1[1/s^2])',r:25.4,u:'cm',pista:'Sustituye en la fórmula de la amplitud forzada.',sol:r`$\frac{10}{\sqrt{36^2+256}}=\frac{10}{39,4}=0,254\ud{m}=25,4\ud{cm}$.`}],
errores:[
['Creer que más amortiguamiento siempre es más rápido','Por encima del crítico, el regreso es más lento cuanto más se frena.'],
['Pensar que el periodo se alarga según se apaga','El ritmo se mantiene. Lo que baja es la amplitud.'],
['Usar la frecuencia propia en una oscilación forzada','Al cabo de un rato oscila a la frecuencia de la fuerza.']],
test:[
['base','¿Qué hace un amortiguador?',['Guarda energía','Convierte la energía del movimiento en calor','Aumenta la frecuencia de la oscilación'],1,'El muelle la guarda, el amortiguador la gasta.'],
['base','¿Cómo cae la amplitud de una oscilación poco amortiguada?',['En línea recta','De golpe al final','De forma exponencial'],2,'Pierde la misma fracción en cada vuelta.'],
['base','¿Qué se busca al ajustar el cierre de una puerta?',['Que esté cerca del crítico','Que oscile varias veces','Que cierre lo más despacio posible'],0,'Se cierra pronto y sin golpear.'],
['intermedio','¿Qué indica un factor de calidad alto?',['Mucho rozamiento','Que oscila mucho tiempo','Que la frecuencia es muy alta'],1,'Pierde poca energía en cada ciclo.'],
['intermedio','¿Cómo es la frecuencia con amortiguamiento, comparada con la propia?',['Algo menor','Algo mayor','Siempre exactamente la mitad'],0,r`$\omega_d=\sqrt{\omega_0^2-\gamma^2}$.`],
['intermedio','¿Qué unidades tiene el coeficiente b?',['N/m','kg·m','kg/s'],2,'Fuerza entre velocidad.'],
['carrera','¿Qué parte de la solución forzada desaparece con el tiempo?',['La transitoria','La estacionaria','La que depende de la fuerza'],0,'Lleva el factor exponencial.'],
['carrera','Se empuja un oscilador con una frecuencia muy superior a la propia. ¿Cómo se mueve?',['A la vez que la fuerza','Sin relación con la fuerza','Al contrario que la fuerza, y poco'],2,'El desfase se acerca a media vuelta.'],
['carrera','¿Qué magnitud hace de masa en un circuito RLC?',['La resistencia','La inductancia','La capacidad'],1,'Se opone a los cambios de corriente.']],
resumen:['Un rozamiento proporcional a la velocidad apaga la oscilación de forma exponencial.','Con amortiguamiento crítico se vuelve al equilibrio antes que nunca sin cruzarlo.',r`$Q$ mide cuántas oscilaciones aguanta un sistema.`,'Una oscilación forzada acaba con la frecuencia de la fuerza.'],
fuentes:[['OpenStax · Física universitaria, 15.5 Oscilaciones amortiguadas',OS+'15-5-oscilaciones-amortiguadas'],['OpenStax · Física universitaria, 15.6 Oscilaciones forzadas',OS+'15-6-oscilaciones-forzadas'],['Wikipedia · Oscilador armónico',wiki('Oscilador_arm%C3%B3nico')]]
})

ampliar('F09.03',{
minutos:50,
pregunta:'¿Por qué hay que empujar un columpio en el momento justo?',
clave:r`Porque un empujón a favor del movimiento da energía y uno en contra la quita. Si se empuja siempre al compás, cada vez suma. Un sistema con una frecuencia propia responde muchísimo a una fuerza de esa misma frecuencia y casi nada a las demás. Es la **resonancia**.`,
objetivos:['Explicar la resonancia con la energía.','Calcular la amplitud en resonancia y la anchura del pico.','Reconocerla en estructuras, circuitos y átomos.','Relacionar la potencia absorbida con el factor de calidad.'],
requiere:['F09.02'],
abre:['F09.07','F11.09'],
matematicas:[
{t:'Un cociente que se dispara',p:[
r`$\frac{1}{1-x^2}$ vale $1$ si $x=0$, crece al acercarse a $1$ y se haría infinito en $x=1$. Con un poco de rozamiento, el denominador nunca llega a cero y hay un pico alto, pero finito.`]},
{nivel:'carrera',t:'Anchura a media altura',p:[
r`La función $\frac{1}{1+u^2}$ vale $1$ en el centro y $\frac12$ en $u=\pm1$. Es la forma de **Lorentz**. La anchura entre esos dos puntos caracteriza el pico, y se puede leer directamente en una gráfica.`]}],
niveles:{
base:[
{t:'Al compás',p:[
'Un niño pequeño puede balancear a un adulto en un columpio, si empuja una y otra vez en el momento oportuno. Si empuja sin ritmo, unas veces ayuda y otras frena, y no consigue nada.',
'Cada objeto tiene sus **frecuencias propias**, aquellas a las que vibra si se le da un golpe. Una copa de cristal, un puente, el aire de una botella, el parachoques del coche. Si algo lo sacude con una de esas frecuencias, la oscilación crece hasta que lo que se pierde por rozamiento iguala lo que se da en cada empujón.',
{lista:['La ropa de la lavadora la sacude a ciertas vueltas, y el tambor da golpes. Al ir más deprisa, se calma.','Al soplar en una botella, el aire de dentro elige su nota entre todo el ruido del soplido.','Un horno de microondas **no** funciona por resonancia, aunque se diga a menudo. Calienta porque el campo hace girar las moléculas de agua a una frecuencia muy por debajo de la suya propia.']}]},
{t:'Para bien y para mal',p:[
'Una radio elige una emisora por resonancia, y una resonancia magnética hace fotos del interior del cuerpo. La guitarra suena fuerte porque su caja resuena con las cuerdas.',
'También puede destruir. En 1850, un batallón cruzaba marcando el paso el puente colgante de Angers, en Francia, un día de viento. El puente se hundió y murieron más de doscientas personas. Desde entonces los soldados rompen el paso al cruzar un puente. En el año 2000, el puente del Milenio de Londres se cerró dos días después de abrirse: oscilaba de lado y la gente, sin querer, acompasaba sus pasos con él.']}],
intermedio:[
{t:'La curva de resonancia',p:[
r`La amplitud estacionaria, dividida entre la que daría la misma fuerza aplicada muy despacio, $\frac{F_0}{k}$, es`,
{f:r`\frac{A}{F_0/k}=\frac{1}{\sqrt{(1-x^2)^2+x^2/Q^2}}\qquad x=\frac{\omega}{\omega_0}`},
{figura:grafica({x:[0,2.5],y:[0,10.5],ejeX:'frecuencia de la fuerza / frecuencia propia',ejeY:'amplificación',titulo:'Curvas de resonancia para tres factores de calidad',series:[10,3,1].map(Q=>({f:x=>1/Math.sqrt((1-x*x)**2+(x/Q)**2),nombre:'Q = '+Q}))}),pie:'Con poco rozamiento el pico es alto y estrecho. En la frecuencia propia, la amplificación vale Q.'},
r`En $\omega=\omega_0$ la amplificación es exactamente $Q$. Una fuerza que doblaría un muelle un milímetro lo hace oscilar diez centímetros si $Q=100$. La anchura del pico es $\Delta\omega\approx\frac{\omega_0}{Q}$: un pico alto es siempre estrecho.`]},
{t:'El desfase',p:[
r`En resonancia el movimiento va **un cuarto de ciclo** por detrás de la fuerza. Así la fuerza coincide con la velocidad y siempre da energía. Es lo que hace quien empuja un columpio: aprieta cuando ya va hacia delante.`,
r`Los ingenieros evitan que las frecuencias propias coincidan con las de los motores, los pasos, de $1,5$ a $2,5\ud{Hz}$, o los terremotos. Un edificio de $N$ plantas oscila con un periodo de unos $0,1N$ segundos. En el terremoto de México de $1985$, el suelo blando vibró con un periodo de $2$ segundos, y sufrieron más los edificios de altura media que los bajos y los más altos.`]}],
carrera:[
{t:'La potencia absorbida',p:[
r`La fuerza da una potencia media $\langle P\rangle=\tfrac12b\,\omega^2A^2$, que es la que gasta el rozamiento. Cerca de la resonancia, y con poco amortiguamiento,`,
{f:r`\langle P\rangle\approx\frac{F_0^2}{4m\gamma}\cdot\frac{\gamma^2}{(\omega-\omega_0)^2+\gamma^2}`},
r`Es un perfil de Lorentz de anchura total $2\gamma$. Al dejarlo libre, la energía de ese mismo oscilador cae como $e^{-2\gamma t}$, con una vida media $\tau=\frac{1}{2\gamma}$. Por tanto`,
{f:r`\Delta\omega\cdot\tau=1`},
r`Un oscilador que dura mucho tiene una resonancia estrecha. Vale para una copa, un circuito, un átomo que emite luz o una partícula inestable. La anchura de la partícula Z, $2,5\ud{GeV}$, dice que vive $2,6\cdot10^{-25}\ud{s}$. Nadie podría cronometrarlo.`]},
{t:'El máximo no está donde parece',p:[
r`La amplitud es máxima un poco por debajo de la frecuencia propia, en $\omega_r=\sqrt{\omega_0^2-2\gamma^2}$. Si $Q<\frac{1}{\sqrt2}$ no hay pico. La **velocidad** y la potencia, en cambio, son máximas justo en $\omega_0$. Con $Q$ grande las diferencias no se notan.`,
r`Tampoco se llega a la amplitud final de golpe. En resonancia y partiendo del reposo, crece como $A(1-e^{-\gamma t})$. Hacen falta del orden de $Q$ ciclos. Una sacudida breve no aprovecha un pico muy alto.`]},
{t:'Protegerse',p:[
r`Por encima de $\sqrt2\,\omega_0$, un apoyo con muelles transmite **menos** vibración de la que recibe. Para aislar una máquina se usan apoyos blandos, con frecuencia propia mucho menor que la de la vibración. Los espejos de los detectores de ondas gravitatorias cuelgan de varios péndulos seguidos, y cada uno reduce la vibración del suelo en $\left(\frac{\omega_0}{\omega}\right)^2$.`,
r`Otra solución es un **amortiguador de masa sintonizado**: una segunda masa con la misma frecuencia propia. Se mueve en contra y absorbe la energía. El rascacielos Taipei 101 lleva una esfera de $660$ toneladas colgada cerca de la cima.`,
r`No todo lo que parece resonancia lo es. El puente de Tacoma, en $1940$, cayó por un **aleteo**: su propio giro cambiaba el flujo del aire de forma que el viento le daba más energía. No hubo una fuerza externa con la frecuencia justa, sino una inestabilidad.`]}]},
formulas:[
{n:'Amplificación',f:r`\frac{A}{F_0/k}=\frac{1}{\sqrt{(1-x^2)^2+x^2/Q^2}}`,d:r`$x=\frac{\omega}{\omega_0}$. En $x=1$ vale $Q$.`},
{n:'Anchura de la resonancia',f:r`\Delta\omega=\frac{\omega_0}{Q}=2\gamma`,d:'Entre los dos puntos con la mitad de la potencia máxima.'},
{n:'Anchura y vida media',f:r`\Delta\omega\cdot\tau=1`,d:r`$\tau$, tiempo en que la energía libre baja al $37\ud{\%}$.`},
{n:'Máximo de amplitud',f:r`\omega_r=\sqrt{\omega_0^2-2\gamma^2}`,d:r`Existe si $Q>\frac{1}{\sqrt2}$.`}],
ejemplo:{t:'La lavadora que camina',p:[
r`Una lavadora de $70\ud{kg}$ está sobre un suelo que cede como un muelle de $k=0,69\ud{MN/m}$. Lleva $0,50\ud{kg}$ de ropa mal repartida a $0,20\ud{m}$ del eje. Su factor de calidad es $8$. ¿A qué velocidad vibra más y con qué amplitud? ¿Y a $1200$ vueltas por minuto?`,
{pasos:[
['Frecuencia propia',r`$\sqrt{\frac{690\,000}{70}}=99,3\ud{rad/s}$, que son $948$ vueltas por minuto.`],
['Fuerza de la ropa a esa velocidad',r`$m_r\omega^2r=0,50\cdot99,3^2\cdot0,20=986\ud{N}$.`],
['Amplitud en resonancia',r`$Q\frac{F_0}{k}=8\cdot\frac{986}{690\,000}=0,0114\ud{m}=11,4\ud{mm}$.`],
['A 1200 vueltas',r`$\omega=125,7$ y $x=1,266$. La fuerza es $1579\ud{N}$ y la amplificación, $\frac{1}{\sqrt{0,602^2+0,158^2}}=1,61$.`],
['Amplitud',r`$1,61\cdot\frac{1579}{690\,000}=3,7\ud{mm}$, la tercera parte.`]]}],
fin:['Por eso la lavadora tiembla más al pasar por cierta velocidad que al llegar a la máxima. Los programas cruzan esa zona deprisa y reparten antes la ropa.'],
comprueba:[['sqrt(0.69[MN/m]/(70[kg]))*60/(2*pi)*1[s]',948,''],['8*0.5[kg]*(99.28[1/s])^2*0.2[m]/(0.69[MN/m])',11.4,'mm'],['1/sqrt((1-1.2658^2)^2+(1.2658/8)^2)',1.605,''],['1.605*0.5[kg]*(125.66[1/s])^2*0.2[m]/(0.69[MN/m])',3.67,'mm'],['1.0546e-34[J*s]/(2.4952e9[eV])',2.638e-25,'s']]},
ejercicios:[
{nivel:'base',p:'Un columpio de 2,5 m se comporta como un péndulo. ¿Cada cuántos segundos hay que empujarlo?',calc:'2*pi*sqrt(2.5[m]/g)',r:3.17,u:'s',pista:'Una vez por periodo.',sol:r`$2\pi\sqrt{\frac{2,5}{9,81}}=3,17\ud{s}$.`},
{nivel:'base',p:'Una fuerza constante desplaza un muelle 0,3 mm. La misma fuerza, oscilando a la frecuencia propia, con Q = 50, ¿qué amplitud produce? En milímetros.',calc:'0.3[mm]*50',r:15,u:'mm',pista:'En resonancia se multiplica por Q.',sol:r`$0,3\cdot50=15\ud{mm}$.`},
{nivel:'intermedio',p:'Una copa resuena a 440 Hz con Q = 800. ¿Qué anchura tiene su resonancia, en hercios?',calc:'440[Hz]/800',r:0.55,u:'Hz',pista:r`$\Delta f=\frac{f_0}{Q}$.`,sol:r`$\frac{440}{800}=0,55\ud{Hz}$. Para romperla hay que afinar mucho.`},
{nivel:'intermedio',p:'Una máquina vibra a 25 Hz sobre apoyos con frecuencia propia de 5 Hz y rozamiento despreciable. ¿Qué porcentaje de la vibración pasa al suelo?',calc:'1/(5^2-1)',r:4.17,u:'%',pista:r`$\frac{1}{x^2-1}$, con $x=5$.`,sol:r`$\frac{1}{25-1}=0,0417$, el $4,17\ud{\%}$.`},
{nivel:'carrera',p:'Un nivel atómico tiene una vida media de 16 ns. ¿Qué anchura natural tiene su línea, en megahercios?',calc:'1/(2*pi*16[ns])',r:9.95,u:'MHz',pista:r`$\Delta f=\frac{1}{2\pi\tau}$.`,sol:r`$\frac{1}{2\pi\cdot16\cdot10^{-9}}=9,95\cdot10^6\ud{Hz}=9,95\ud{MHz}$. Es el caso de la línea amarilla del sodio.`},
{nivel:'carrera',p:r`Un oscilador tiene $\omega_0=20\ud{rad/s}$ y $\gamma=8\ud{s^{-1}}$. ¿A qué frecuencia angular es máxima su amplitud?`,calc:'sqrt(20^2-2*8^2)*1[1/s]',r:16.5,u:'1/s',pista:r`$\sqrt{\omega_0^2-2\gamma^2}$.`,sol:r`$\sqrt{400-128}=16,5\ud{rad/s}$.`}],
errores:[
['Decir que en resonancia la amplitud es infinita','Siempre hay algo de rozamiento. Lo que se alcanza es Q veces la deformación estática.'],
['Atribuir a la resonancia el puente de Tacoma','Fue un aleteo, en el que el propio movimiento del puente creaba la fuerza.'],
['Creer que el microondas resuena con el agua','La frecuencia propia del agua libre es unas ocho veces mayor. Si resonara, solo calentaría la superficie.']],
test:[
['base','¿Cuándo hay resonancia?',['Si la fuerza es muy grande','Si no hay ningún rozamiento','Si la fuerza tiene la frecuencia propia'],2,'Aunque sea pequeña, sus empujones se suman.'],
['base','¿Por qué rompen el paso los soldados en un puente?',['Para evitar la resonancia','Para que el puente soporte menos peso','Para que no se cansen'],0,'Los pasos acompasados podrían coincidir con su frecuencia.'],
['base','¿Qué limita la amplitud en resonancia?',['La masa','El rozamiento','La longitud del muelle'],1,'Se estabiliza cuando gasta lo que recibe.'],
['intermedio','¿Qué relación hay entre la altura y la anchura del pico?',['Los picos altos son estrechos','Los picos altos son anchos','Son independientes una de otra'],0,r`La altura es $Q$ y la anchura, $\frac{\omega_0}{Q}$.`],
['intermedio','En resonancia, ¿con qué coincide la fuerza?',['Con la posición','Con la aceleración','Con la velocidad'],2,'Así siempre entrega energía.'],
['intermedio','¿Cómo deben ser los apoyos para aislar una vibración?',['Muy rígidos','Blandos','De la misma frecuencia que la vibración'],1,'La frecuencia propia tiene que ser mucho menor.'],
['carrera','Una resonancia es muy estrecha. ¿Qué se sabe del oscilador?',['Que pesa mucho','Que tarda mucho en apagarse','Que tiene una frecuencia propia muy baja'],1,r`$\Delta\omega\,\tau=1$.`],
['carrera','¿Dónde es máxima la potencia absorbida?',[r`En $\omega_0$`,r`Por debajo de $\omega_0$`,r`Por encima de $\sqrt2\,\omega_0$`],0,'La amplitud, en cambio, lo es un poco por debajo.'],
['carrera','¿Qué provocó la caída del puente de Tacoma?',['Un terremoto','Los pasos de los peatones','Una inestabilidad con el viento'],2,'El giro del puente alimentaba la fuerza.']],
resumen:['Una fuerza con la frecuencia propia del sistema produce oscilaciones muy grandes.',r`En resonancia, la amplitud es $Q$ veces la deformación estática.`,'Un pico alto es estrecho, y corresponde a un oscilador que tarda en apagarse.','Para aislar una vibración se usan apoyos con frecuencia propia mucho menor.'],
fuentes:[['OpenStax · Física universitaria, 15.6 Oscilaciones forzadas',OS+'15-6-oscilaciones-forzadas'],['Wikipedia · Resonancia mecánica',wiki('Resonancia_mec%C3%A1nica')]]
})

ampliar('F09.04',{
minutos:55,
pregunta:'¿Qué viaja en una ola si el agua vuelve a su sitio?',
clave:r`Viaja la **perturbación**, y con ella la energía. Un corcho en el mar sube y baja, pero no avanza con las olas. Lo que se mueve hacia delante es la forma. Una onda es una oscilación que se contagia de un punto al siguiente, y la rapidez con que lo hace depende del medio.`,
objetivos:['Distinguir ondas transversales y longitudinales.','Relacionar longitud de onda, frecuencia y velocidad.','Escribir e interpretar una onda armónica.','Deducir la ecuación de ondas de una cuerda.'],
requiere:['F09.01'],
abre:['F09.05','F09.06','F10.01','F11.12'],
matematicas:[
{t:'Desplazar una gráfica',p:[
r`Si $f(x)$ tiene un pico en $x=0$, $f(x-3)$ lo tiene en $x=3$. Restar mueve la curva hacia la derecha. Con $f(x-vt)$ el pico está en $x=vt$ y avanza a velocidad $v$. Con $f(x+vt)$ va hacia la izquierda.`]},
{nivel:'intermedio',t:'Una función de dos variables',p:[
r`$y(x,t)$ depende del lugar y del momento. Si se fija $t$, se tiene una foto de la cuerda entera. Si se fija $x$, la película de un solo punto. Las dos son senos, pero uno se mide en metros y otro en segundos.`]},
{nivel:'carrera',t:'Derivadas parciales segundas',p:[
r`$\frac{\partial^2y}{\partial x^2}$ es la curvatura de la foto y $\frac{\partial^2y}{\partial t^2}$, la aceleración del punto. Para $y=f(x-vt)$, la regla de la cadena da $\frac{\partial^2y}{\partial t^2}=v^2f''$ y $\frac{\partial^2y}{\partial x^2}=f''$.`]}],
niveles:{
base:[
{t:'La ola del estadio',p:[
'En la ola de un campo de fútbol, cada persona se levanta y se sienta. Nadie corre por la grada, y sin embargo la ola da la vuelta entera. Con las ondas pasa igual: cada punto oscila en su sitio y copia, un poco más tarde, lo que hace el de al lado.',
{lista:['En una onda **transversal** los puntos se mueven de lado, perpendicular al avance. Una cuerda sacudida, la luz.','En una **longitudinal** van adelante y atrás, en la misma línea. El sonido, o un muelle que se comprime por un extremo.']},
'Los terremotos producen las dos. Las ondas P, longitudinales, llegan primero. Las S, transversales, después, y suelen hacer más daño. El tiempo entre unas y otras dice a qué distancia ocurrió.']},
{t:'Tres números y una fórmula',p:[
r`La **longitud de onda** $\lambda$ es la distancia entre dos crestas. El **periodo** $T$, el tiempo entre que pasa una y la siguiente. En un periodo la onda avanza justo una longitud de onda:`,
{f:r`v=\frac{\lambda}{T}=\lambda f`},
{figura:grafica({x:[0,6],y:[-1.4,1.6],ejeX:'posición (m)',ejeY:'altura (relativa)',titulo:'Una onda en dos instantes',series:[{f:x=>Math.sin(Math.PI*x),nombre:'ahora'},{f:x=>Math.sin(Math.PI*(x-.4)),nombre:'un momento después',raya:true}],marcas:[{x:.5,y:1},{x:2.5,y:1}]}),pie:'La longitud de onda es la distancia entre los dos puntos: 2 metros. La forma se ha movido hacia la derecha.'},
r`La **frecuencia** la pone quien produce la onda. La **velocidad**, el medio. La longitud de onda sale de las dos. Una nota de $340\ud{Hz}$ en el aire mide un metro. Al pasar al agua la frecuencia es la misma, la velocidad es cuatro veces mayor y la longitud de onda también.`]}],
intermedio:[
{t:'La onda armónica',p:[
{f:r`y(x,t)=A\cos(kx-\omega t+\varphi)\qquad k=\frac{2\pi}{\lambda}\qquad\omega=\frac{2\pi}{T}`},
r`$k$ es el **número de onda**, en $\mathrm{rad/m}$. Lo que hay dentro del coseno es la **fase**, y su valor constante se mueve a $v=\frac\omega k$. Con el signo menos va hacia $x$ positivas.`,
r`Hay que separar dos velocidades. La de la onda es constante. La de cada punto, $\frac{\partial y}{\partial t}$, cambia todo el rato y su máximo es $A\omega$. Suele ser mucho menor.`]},
{t:'La velocidad depende del medio',p:[
{tabla:{cab:['Onda','Velocidad','De qué depende'],filas:[['Cuerda tensa',r`$\sqrt{\frac{F}{\mu}}$`,'Tensión y masa por metro'],['Sonido en un fluido',r`$\sqrt{\frac{K}{\varrho}}$`,'Compresibilidad y densidad'],['Longitudinal en una barra',r`$\sqrt{\frac{E}{\varrho}}$`,'Módulo de Young y densidad'],['Olas en agua profunda',r`$\sqrt{\frac{g\lambda}{2\pi}}$`,'Longitud de onda'],['Olas en agua poco profunda',r`$\sqrt{gh}$`,'Profundidad']]}},
r`En los tres primeros casos el patrón es el mismo: algo que devuelve al equilibrio dividido entre algo que tiene inercia, bajo una raíz. Un tsunami, con una longitud de onda de cientos de kilómetros, está siempre en agua «poco profunda». En un océano de $4000\ud{m}$ va a $200\ud{m/s}$, como un avión.`]}],
carrera:[
{t:'La ecuación de ondas',p:[
r`Un trocito de cuerda de longitud $\dd x$ y masa $\mu\,\dd x$ tiene tensión $F$ en los dos extremos. Si la pendiente es pequeña, la fuerza vertical neta es la diferencia de pendientes por la tensión, $F\frac{\partial^2y}{\partial x^2}\dd x$. La segunda ley de Newton da`,
{f:r`\frac{\partial^2y}{\partial t^2}=v^2\,\frac{\partial^2y}{\partial x^2}\qquad\qquad v=\sqrt{\frac F\mu}`},
r`Donde la cuerda está más curvada, acelera más. La solución general, de D’Alembert, es la suma de una onda hacia cada lado, $y=f(x-vt)+g(x+vt)$, con **cualquier** forma. No tienen que ser senos. En tres dimensiones, $\frac{\partial^2\psi}{\partial t^2}=v^2\nabla^2\psi$.`]},
{t:'Ondas planas y esféricas',p:[
r`Una onda plana en una dirección cualquiera se escribe $\psi=A\,e^{i(\vec k\cdot\vec r-\omega t)}$. El vector $\vec k$ apunta en la dirección de avance y es perpendicular a los **frentes de onda**, las superficies de igual fase. Una fuente pequeña produce ondas esféricas, $\psi=\frac Ar e^{i(kr-\omega t)}$, cuya amplitud baja como $\frac1r$. Lejos de la fuente, un trozo de esfera parece un plano.`]},
{t:'Lo que ocurre en una unión',p:[
r`Una cuerda ligera se ata a otra más pesada. Al llegar un pulso, una parte se refleja y otra pasa. En la unión tienen que coincidir la altura y la pendiente, y con eso basta. Con las **impedancias** $Z=\sqrt{F\mu}$,`,
{f:r`r=\frac{Z_1-Z_2}{Z_1+Z_2}\qquad\qquad t=\frac{2Z_1}{Z_1+Z_2}`},
r`Si la segunda es mucho más pesada, o el extremo está fijo, $r=-1$: el pulso vuelve **invertido**. Si el extremo está libre, $r=+1$ y vuelve igual. Si las impedancias coinciden, no hay reflexión. Es lo que buscan el gel de las ecografías, las capas antirreflectantes de unas gafas y los huesecillos del oído, que adaptan el aire al líquido de la cóclea.`]}]},
formulas:[
{n:'Velocidad, longitud de onda y frecuencia',f:r`v=\lambda f`,d:'Para cualquier onda periódica.'},
{n:'Onda armónica',f:r`y=A\cos(kx-\omega t+\varphi)`,d:r`$k=\frac{2\pi}{\lambda}$, $v=\frac{\omega}{k}$. Hacia $x$ positivas.`},
{n:'Onda en una cuerda',f:r`v=\sqrt{\frac F\mu}`,d:r`$F$, tensión. $\mu$, masa por unidad de longitud.`},
{n:'Ecuación de ondas',f:r`\frac{\partial^2y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2}`,d:r`Soluciones: $f(x-vt)+g(x+vt)$.`},
{n:'Reflexión en una unión',f:r`r=\frac{Z_1-Z_2}{Z_1+Z_2}`,d:r`Amplitud reflejada entre incidente. En una cuerda, $Z=\sqrt{F\mu}$.`}],
ejemplo:{t:'Leer una onda',p:[
r`Por una cuerda de $15\ud{g/m}$ viaja $y=0,020\cos(4,0\,x-50\,t)$, en unidades del SI. Halla la longitud de onda, la frecuencia, la velocidad, la tensión y la velocidad máxima de cada punto.`,
{pasos:[
['Longitud de onda',r`$\lambda=\frac{2\pi}{4,0}=1,57\ud{m}$.`],
['Frecuencia',r`$f=\frac{50}{2\pi}=7,96\ud{Hz}$.`],
['Velocidad',r`$v=\frac{50}{4,0}=12,5\ud{m/s}$, hacia $x$ positivas.`],
['Tensión',r`$F=\mu v^2=0,015\cdot12,5^2=2,34\ud{N}$.`],
['Velocidad máxima de un punto',r`$A\omega=0,020\cdot50=1,0\ud{m/s}$, de lado.`]]}],
fin:['La cuerda avanza a 12,5 m/s y sus puntos se mueven como mucho a 1 m/s. La aproximación de pendientes pequeñas es válida, porque la pendiente máxima es 0,08.'],
comprueba:[['2*pi/(4[1/m])',1.571,'m'],['50[1/s]/(2*pi)',7.958,'Hz'],['15[g/m]*(50[1/s]/(4[1/m]))^2',2.344,'N'],['0.02[m]*50[1/s]',1,'m/s'],['sqrt(g*4000[m])',198,'m/s']]},
ejercicios:[
{nivel:'base',p:'Las olas llegan a la playa cada 8 s y sus crestas están a 40 m. ¿A qué velocidad avanzan?',calc:'40[m]/(8[s])',r:5,u:'m/s',pista:r`$v=\frac\lambda T$.`,sol:r`$\frac{40}{8}=5\ud{m/s}$.`},
{nivel:'base',p:'Una emisora de FM emite a 100 MHz. ¿Qué longitud de onda tiene? La velocidad de la luz es 3,00·10⁸ m/s.',calc:'3e8[m/s]/(100[MHz])',r:3,u:'m',pista:r`$\lambda=\frac cf$.`,sol:r`$\frac{3,00\cdot10^8}{10^8}=3\ud{m}$.`},
{nivel:'intermedio',p:'Una cuerda de guitarra de 3 g/m está tensada con 70 N. ¿A qué velocidad viajan por ella las ondas?',calc:'sqrt(70[N]/(3[g/m]))',r:152.8,u:'m/s',pista:r`$\sqrt{F/\mu}$, con $\mu$ en kg/m.`,sol:r`$\sqrt{\frac{70}{0,003}}=152,8\ud{m/s}$.`},
{nivel:'intermedio',p:'Las ondas P de un terremoto van a 6 km/s y las S, a 3,5 km/s. Las S llegan 20 s después. ¿A cuántos kilómetros ocurrió?',calc:'20[s]/(1/(3.5[km/s])-1/(6[km/s]))',r:168,u:'km',pista:r`$\frac{d}{3,5}-\frac d6=20$.`,sol:r`$\frac{20}{0,2857-0,1667}=168\ud{km}$.`},
{nivel:'carrera',p:'Un pulso pasa de una cuerda a otra con el cuádruple de masa por metro y la misma tensión. ¿Qué amplitud reflejada hay, en % de la incidente y con su signo?',calc:'(1-2)/(1+2)',r:-33.3,u:'%',pista:r`$Z\propto\sqrt\mu$.`,sol:r`$Z_2=2Z_1$. $r=\frac{1-2}{3}=-0,333$: $-33,3\ud{\%}$, invertido.`},
{nivel:'carrera',p:r`¿Qué fuerza por metro acelera un trozo de cuerda con 5 N de tensión donde su curvatura $\frac{\partial^2y}{\partial x^2}$ vale $0,8\ud{m^{-1}}$?`,calc:'5[N]*0.8[1/m]',r:4,u:'N/m',pista:r`$F\frac{\partial^2y}{\partial x^2}$.`,sol:r`$5\cdot0,8=4\ud{N/m}$.`}],
errores:[
['Creer que el medio viaja con la onda','Cada punto oscila en su sitio. Viajan la energía y la forma.'],
['Pensar que gritar más hace llegar antes el sonido','La amplitud no cambia la velocidad. La decide el medio.'],
['Confundir la velocidad de la onda con la de sus puntos',r`Una es $\frac\omega k$ y la otra, como mucho, $A\omega$.`]],
test:[
['base','¿Qué transporta una onda?',['Materia','Energía','Materia y energía a partes iguales'],1,'Los puntos del medio vuelven a su lugar.'],
['base','¿Cómo es el sonido en el aire?',['Transversal','Unas veces transversal y otras no','Longitudinal'],2,'Las moléculas van adelante y atrás.'],
['base','Se sacude una cuerda el doble de rápido. ¿Qué le pasa a la longitud de onda?',['Se reduce a la mitad','Se duplica','No cambia porque la cuerda es la misma'],0,'La velocidad no cambia y la frecuencia se duplica.'],
['intermedio',r`¿Hacia dónde va $y=A\cos(kx+\omega t)$?`,[r`Hacia $x$ negativas`,r`Hacia $x$ positivas`,'No se mueve'],0,'Los signos iguales indican la izquierda.'],
['intermedio','¿Cómo se consigue que la onda vaya el doble de rápido en una cuerda?',['Con el doble de tensión','Con la mitad de tensión','Con cuatro veces más tensión'],2,'La velocidad va con la raíz.'],
['intermedio','Una onda pasa del aire al agua. ¿Qué no cambia?',['La velocidad','La frecuencia','La longitud de onda'],1,'La fija la fuente.'],
['carrera',r`¿Qué forma puede tener $f$ en $f(x-vt)$?`,['Solo un seno','Solo una función periódica','Cualquiera'],2,'La ecuación solo pide que dependa de esa combinación.'],
['carrera','¿Cómo vuelve un pulso al reflejarse en un extremo fijo?',['Invertido','Igual','No vuelve'],0,r`$r=-1$.`],
['carrera','¿Para qué sirve el gel de una ecografía?',['Para enfriar la piel','Para evitar la reflexión entre el aparato y la piel','Para que el sonido vaya más lento dentro del cuerpo'],1,'Sin él, el aire intermedio lo reflejaría casi todo.']],
resumen:['En una onda se propaga la energía, no la materia.',r`$v=\lambda f$. La fuente fija la frecuencia y el medio, la velocidad.`,r`Una onda armónica es $A\cos(kx-\omega t)$, y va a $\frac\omega k$.`,r`Toda función $f(x-vt)$ cumple la ecuación de ondas.`],
fuentes:[['OpenStax · Física universitaria, 16.1 Ondas en desplazamiento',OS+'16-1-ondas-en-desplazamiento'],['OpenStax · Física universitaria, 16.2 Matemáticas de las ondas',OS+'16-2-matematicas-de-las-ondas'],['OpenStax · Física universitaria, 16.3 Rapidez de onda en una cuerda estirada',OS+'16-3-rapidez-de-onda-en-una-cuerda-estirada'],['Wikipedia · Ecuación de onda',wiki('Ecuaci%C3%B3n_de_onda')]]
})

ampliar('F09.05',{
minutos:45,
pregunta:'¿Por qué al alejarte el doble de un altavoz oyes cuatro veces menos energía?',
clave:r`Porque la misma energía se reparte en una superficie mayor. A doble distancia, una esfera tiene cuatro veces más área. La **intensidad**, la potencia que cruza cada metro cuadrado, baja con el cuadrado de la distancia. Y en cualquier onda la energía va con el cuadrado de la amplitud.`,
objetivos:['Calcular la potencia de una onda en una cuerda.','Aplicar la ley del inverso del cuadrado.','Relacionar intensidad y amplitud.','Tratar la absorción con una ley exponencial.'],
requiere:['F09.04','F04.06'],
abre:['F09.09','F10.02'],
matematicas:[
{t:'Superficie de una esfera',p:[
r`$4\pi r^2$. Si el radio se triplica, el área se multiplica por nueve. Al comparar dos distancias no hace falta el $4\pi$: $\frac{I_2}{I_1}=\left(\frac{r_1}{r_2}\right)^2$.`]},
{nivel:'intermedio',t:'Media de un seno al cuadrado',p:[
r`$\sen^2$ va de $0$ a $1$ y pasa el mismo tiempo por encima que por debajo de $\frac12$. Su media es $\frac12$. De ahí sale el $\frac12$ de muchas fórmulas de energía y de potencia.`]}],
niveles:{
base:[
{t:'La energía de una ola',p:[
'Una ola puede mover toneladas de rocas. Un ultrasonido limpia joyas y rompe piedras del riñón. El calor del Sol llega por ondas. Todas transportan energía, y cuanto mayor es la oscilación, más llevan.',
r`Al doble de amplitud, **cuatro** veces más energía. Es la misma regla que en un muelle: la energía va con el cuadrado de lo que se estira. Una ola de dos metros golpea cuatro veces más que una de uno.`]},
{t:'Repartirse',p:[
r`La **intensidad** $I$ es la potencia que atraviesa cada metro cuadrado, en $\mathrm{W/m^2}$. Una bombilla que emite $10\ud{W}$ de luz en todas direcciones los reparte en una esfera:`,
{f:r`I=\frac{P}{4\pi r^2}`},
{tabla:{cab:['Distancia','Área de la esfera','Intensidad con 10 W'],filas:[['1 m','12,6 m²','0,80 W/m²'],['2 m','50,3 m²','0,20 W/m²'],['3 m','113 m²','0,088 W/m²'],['10 m','1257 m²','0,0080 W/m²']]}},
'No se ha perdido energía por el camino, solo está más repartida. Las olas en un estanque se reparten en una circunferencia, no en una esfera, y bajan más despacio. Un láser casi no se abre, y por eso se ve tan lejos.']}],
intermedio:[
{t:'La potencia en una cuerda',p:[
r`Cada trozo de cuerda de longitud $\dd x$ oscila con velocidad máxima $A\omega$ y tiene una energía $\tfrac12\mu\,\dd x\,(A\omega)^2$, entre cinética y elástica. Esa energía avanza a velocidad $v$:`,
{f:r`\langle P\rangle=\tfrac12\,\mu\,\omega^2A^2\,v`},
r`En un medio de tres dimensiones se cambia la masa por metro por la densidad, y queda la intensidad:`,
{f:r`I=\tfrac12\,\varrho\,v\,\omega^2A^2`},
r`Va con el cuadrado de la amplitud **y** con el de la frecuencia. Los ultrasonidos llevan mucha energía con movimientos minúsculos.`]},
{t:'Amplitud y distancia',p:[
r`Si la intensidad baja como $\frac{1}{r^2}$, la amplitud lo hace como $\frac1r$. En una superficie, la energía se reparte en una longitud $2\pi r$: la intensidad cae como $\frac1r$ y la amplitud, como $\frac{1}{\sqrt r}$. Por eso las ondas superficiales de un terremoto son las que más se notan lejos.`,
{figura:grafica({x:[1,8],y:[0,1.05],ejeX:'distancia (relativa)',ejeY:'intensidad (relativa)',titulo:'Intensidad según la distancia en tres casos',series:[{f:x=>1,nombre:'en una dirección'},{f:x=>1/x,nombre:'en una superficie'},{f:x=>1/x**2,nombre:'en el espacio'}]}),pie:'Sin absorción. Lo único que cambia es la superficie en la que se reparte la energía.'},
r`La amplitud del sonido más débil que se oye, a $1000\ud{Hz}$, es de $10^{-11}\ud{m}$. Las moléculas de aire se mueven una distancia menor que el tamaño de un átomo.`]}],
carrera:[
{t:'Densidad y flujo de energía',p:[
r`La densidad de energía de una cuerda es`,
{f:r`u=\tfrac12\mu\left(\frac{\partial y}{\partial t}\right)^2+\tfrac12F\left(\frac{\partial y}{\partial x}\right)^2`},
r`y la potencia que pasa por un punto, la fuerza vertical por la velocidad, $S=-F\frac{\partial y}{\partial x}\frac{\partial y}{\partial t}$. Al derivar y usar la ecuación de ondas se comprueba que`,
{f:r`\frac{\partial u}{\partial t}+\frac{\partial S}{\partial x}=0`},
r`Es una ecuación de continuidad, igual que la de la masa en un fluido: la energía que falta en un trozo es la que ha salido por los extremos. En una onda que avanza, las dos partes de $u$ son iguales en **todo** instante, y llegan juntas a su máximo cuando la cuerda pasa por el centro. En un muelle ocurre lo contrario, se alternan.`]},
{t:'Absorción',p:[
r`En un medio que absorbe, cada capa se queda con la misma fracción de lo que le llega:`,
{f:r`\frac{\dd I}{\dd x}=-\alpha I\quad\Rightarrow\quad I=I_0\,e^{-\alpha x}`},
r`Es la ley de **Beer-Lambert**, la misma para el sonido, la luz en una disolución y los rayos X en un hueso. Para el sonido en un fluido, el rozamiento interno da $\alpha\propto f^2$. Los truenos lejanos retumban en grave porque los agudos se han perdido. Las ballenas se comunican a cientos de kilómetros con frecuencias muy bajas. En una ecografía hay que elegir: con más frecuencia se ven detalles menores y se llega menos hondo.`,
r`Con una fuente puntual y absorción, los dos efectos se multiplican: $I=\frac{P}{4\pi r^2}e^{-\alpha r}$.`]},
{t:'Energía al llegar a una frontera',p:[
r`La intensidad de una onda de amplitud $A$ es $\tfrac12Z\omega^2A^2$, con $Z=\varrho v$ la impedancia. Con los coeficientes de amplitud de [[F09.04]], la fracción de energía reflejada y la transmitida son`,
{f:r`R=\left(\frac{Z_1-Z_2}{Z_1+Z_2}\right)^2\qquad T=\frac{4Z_1Z_2}{(Z_1+Z_2)^2}\qquad R+T=1`},
r`Del aire al agua, con $Z$ de $415$ y $1,48\cdot10^6$, pasa solo el $0,11\ud{\%}$. Por eso debajo del agua casi no se oye lo que se dice fuera.`]}]},
formulas:[
{n:'Intensidad de una fuente puntual',f:r`I=\frac{P}{4\pi r^2}`,d:'Emisión igual en todas direcciones y sin absorción.'},
{n:'Potencia en una cuerda',f:r`\langle P\rangle=\tfrac12\mu\omega^2A^2v`,d:'Media de una onda armónica que avanza.'},
{n:'Intensidad y amplitud',f:r`I=\tfrac12\varrho v\,\omega^2A^2`,d:'Onda mecánica en un medio de tres dimensiones.'},
{n:'Absorción',f:r`I=I_0e^{-\alpha x}`,d:r`$\alpha$, coeficiente de absorción del medio, en $\mathrm{m^{-1}}$.`},
{n:'Energía transmitida',f:r`T=\frac{4Z_1Z_2}{(Z_1+Z_2)^2}`,d:r`$Z=\varrho v$. Incidencia perpendicular.`}],
ejemplo:{t:'Una sirena',p:[
r`Una sirena emite $20\ud{W}$ de sonido a $1000\ud{Hz}$ en todas direcciones. ¿Qué intensidad llega a $50\ud{m}$? ¿Con qué amplitud se mueve allí el aire? $\varrho=1,2\ud{kg/m^3}$ y $v=343\ud{m/s}$. ¿A qué distancia baja a $1\ud{\mu W/m^2}$?`,
{pasos:[
['Intensidad',r`$\frac{20}{4\pi\cdot50^2}=6,37\cdot10^{-4}\ud{W/m^2}$.`],
['Frecuencia angular',r`$2\pi\cdot1000=6283\ud{rad/s}$.`],
['Amplitud',r`$A=\frac1\omega\sqrt{\frac{2I}{\varrho v}}=\frac{1}{6283}\sqrt{\frac{2\cdot6,37\cdot10^{-4}}{411,6}}=2,80\cdot10^{-7}\ud{m}$.`],
['Distancia',r`$r=\sqrt{\frac{20}{4\pi\cdot10^{-6}}}=1262\ud{m}$.`]]}],
fin:['En la realidad se oiría a menos distancia, por la absorción del aire, el viento y los obstáculos. También puede oírse a más, si el suelo la refleja o el aire frío junto al suelo curva el sonido hacia abajo.'],
comprueba:[['20[W]/(4*pi*(50[m])^2)',636.6,'μW/m^2'],['sqrt(2*636.6[μW/m^2]/(1.2[kg/m^3]*343[m/s]))/(2*pi*1000[1/s])',0.28,'μm'],['sqrt(20[W]/(4*pi*1[μW/m^2]))',1262,'m'],['4*415*1.48e6/(415+1.48e6)^2',0.112,'%'],['10[W]/(4*pi*(1[m])^2)',0.796,'W/m^2']]},
ejercicios:[
{nivel:'base',p:'La intensidad de un altavoz a 2 m es 0,09 W/m². ¿Cuánto vale a 6 m? En W/m².',calc:'0.09[W/m^2]*(2/6)^2',r:0.01,u:'W/m^2',pista:'El triple de distancia.',sol:r`$\frac{0,09}{9}=0,01\ud{W/m^2}$.`},
{nivel:'base',p:'Una ola tiene 1,5 veces más amplitud que otra igual en lo demás. ¿Cuántas veces más energía lleva?',calc:'1.5^2',r:2.25,u:'',pista:'Al cuadrado.',sol:r`$1,5^2=2,25$.`},
{nivel:'intermedio',p:'Una cuerda de 10 g/m lleva una onda de 60 Hz y 3 mm de amplitud a 40 m/s. ¿Qué potencia media transporta?',calc:'0.5*10[g/m]*(2*pi*60[1/s])^2*(3[mm])^2*40[m/s]',r:0.256,u:'W',pista:r`$\tfrac12\mu\omega^2A^2v$.`,sol:r`$0,5\cdot0,01\cdot377^2\cdot9\cdot10^{-6}\cdot40=0,256\ud{W}$.`},
{nivel:'intermedio',p:'El Sol da 1361 W/m² a 1,496·10¹¹ m. ¿Qué potencia emite? Escribe el resultado en unidades de 10²⁶ W.',calc:'1361*4*pi*(1.496e11)^2/1e26',r:3.83,u:'',pista:'Multiplica por el área de la esfera.',sol:r`$1361\cdot4\pi\cdot(1,496\cdot10^{11})^2=3,83\cdot10^{26}\ud{W}$.`},
{nivel:'carrera',p:'En una ecografía a 5 MHz la intensidad se reduce a la mitad cada 0,6 cm. ¿Cuánto vale el coeficiente de absorción, en 1/cm?',calc:'ln(2)/(0.6[cm])',r:1.155,u:'1/cm',pista:r`$e^{-\alpha x}=\frac12$.`,sol:r`$\frac{\ln2}{0,6}=1,155\ud{cm^{-1}}$.`},
{nivel:'carrera',p:'¿Qué porcentaje de la energía se refleja al pasar de músculo a hueso, con impedancias de 1,7 y 7,8 MRayl?',calc:'((7.8-1.7)/(7.8+1.7))^2',r:41.2,u:'%',pista:'Eleva al cuadrado el coeficiente de amplitud.',sol:r`$\left(\frac{6,1}{9,5}\right)^2=0,412$, el $41,2\ud{\%}$. Por eso los huesos se ven blancos en una ecografía.`}],
errores:[
['Creer que la intensidad baja en proporción a la distancia','Baja con el cuadrado, si se reparte en el espacio.'],
['Confundir la caída por reparto con la absorción','En el primer caso no se pierde energía. En el segundo se convierte en calor.'],
['Sumar amplitudes para sumar energías','La energía va con el cuadrado. Dos ondas iguales pueden dar cuatro veces la energía de una, o ninguna.']],
test:[
['base','La amplitud de una onda se triplica. ¿Y su energía?',['Se triplica','Se multiplica por 9','Se multiplica por 6'],1,'Va con el cuadrado.'],
['base','¿Qué es la intensidad de una onda?',['La energía total que lleva','Su velocidad','La potencia por metro cuadrado'],2,'Se mide en vatios por metro cuadrado.'],
['base','¿Por qué se oye menos un altavoz lejano?',['Su energía se reparte más','El sonido se cansa y va más lento','La frecuencia disminuye con la distancia'],0,'Ocupa una esfera mayor.'],
['intermedio','¿Cómo cae la amplitud de una onda esférica?',[r`Como $\frac{1}{r^2}$`,r`Como $\frac{1}{r}$`,'No cae'],1,'Es la raíz de la intensidad.'],
['intermedio','¿Qué ondas de un terremoto se notan más lejos?',['Las de superficie','Las que van por el interior','Todas por igual'],0,'Se reparten en una circunferencia.'],
['intermedio','Con igual amplitud, ¿qué onda lleva más energía?',['La más grave','La que tiene mayor longitud de onda','La más aguda'],2,'La energía va con el cuadrado de la frecuencia.'],
['carrera','¿Qué dice la ecuación de continuidad de la energía?',['Que la energía de cada punto es constante','Que la que falta en un trozo ha salido por sus extremos','Que la energía aumenta con el tiempo'],1,'La conservación se cumple en cada lugar.'],
['carrera','¿Por qué un trueno lejano suena grave?',['Los graves van más rápido que los agudos','El trueno solo tiene frecuencias graves','El aire absorbe más los agudos'],2,r`$\alpha\propto f^2$.`],
['carrera','¿Qué hace falta para que una onda pase entera de un medio a otro?',['Igual impedancia','Igual velocidad','Igual densidad'],0,r`Entonces $R=0$.`]],
resumen:['La energía de una onda va con el cuadrado de su amplitud.',r`Una fuente pequeña da una intensidad $\frac{P}{4\pi r^2}$.`,'En una superficie cae más despacio, y en una dirección no cae.',r`Un medio que absorbe la reduce como $e^{-\alpha x}$.`],
fuentes:[['OpenStax · Física universitaria, 16.4 La energía y la potencia de una onda',OS+'16-4-la-energia-y-la-potencia-de-una-onda'],['Wikipedia · Intensidad de sonido',wiki('Intensidad_de_sonido')]]
})

ampliar('F09.06',{
minutos:50,
pregunta:'¿Cómo pueden dos sonidos sumados dar silencio?',
clave:r`Al cruzarse, dos ondas se suman punto a punto, con su signo. Donde una sube y la otra baja lo mismo, el resultado es cero. Así funcionan los auriculares que cancelan el ruido. Es la **interferencia**, y es la prueba más clara de que algo es una onda.`,
objetivos:['Aplicar el principio de superposición.','Decidir dónde la interferencia es constructiva o destructiva.','Calcular la frecuencia de las pulsaciones.','Sumar oscilaciones con fasores.'],
requiere:['F09.04','F09.05'],
abre:['F09.07','F09.08','F10.06'],
matematicas:[
{t:'Media suma y media diferencia',p:[
r`$\cos a+\cos b=2\cos\frac{a-b}{2}\cos\frac{a+b}{2}$. Dos números, $a$ y $b$, se cambian por su media y su diferencia. Se ve que la suma de dos cosenos es **un** coseno rápido multiplicado por otro lento.`]},
{nivel:'intermedio',t:'Fasores',p:[
r`Una oscilación $A\cos(\omega t+\varphi)$ se dibuja como una flecha de longitud $A$ y ángulo $\varphi$. Sumar dos oscilaciones de igual frecuencia es sumar las flechas. Con el teorema del coseno, $A^2=A_1^2+A_2^2+2A_1A_2\cos\Delta\varphi$.`]}],
niveles:{
base:[
{t:'Se atraviesan sin chocar',p:[
'Tira dos piedras a un estanque. Los círculos se cruzan y siguen su camino como si nada. En una fiesta oyes a dos personas a la vez, y la voz de una no sale deformada por haberse cruzado con la otra.',
{nota:'**Principio de superposición.** Donde coinciden varias ondas, el desplazamiento es la suma de los que produciría cada una por separado.'},
'La suma cuenta el signo. Dos crestas que coinciden dan una cresta doble: interferencia **constructiva**. Una cresta y un valle iguales se anulan: interferencia **destructiva**.']},
{t:'Silencio y latidos',p:[
'Un auricular con cancelación escucha el ruido con un micrófono y emite la misma onda dada la vuelta. En el oído, las dos se restan. Funciona muy bien con ruidos graves y constantes, como el motor de un avión, y peor con los agudos y los golpes.',
r`Otro efecto aparece con dos notas casi iguales. Se oye una sola nota cuyo volumen sube y baja: son las **pulsaciones**. Dos diapasones de $440$ y $443\ud{Hz}$ dan tres latidos por segundo. Los músicos afinan escuchándolos: cuando los latidos desaparecen, las cuerdas están iguales.`,
{figura:grafica({x:[0,1],y:[-2.2,2.2],ejeX:'tiempo (s)',ejeY:'suma (relativa)',titulo:'Pulsaciones de dos oscilaciones de frecuencias próximas',series:[{puntos:Array.from({length:801},(_,i)=>i/800).map(t=>[t,Math.cos(2*Math.PI*20*t)+Math.cos(2*Math.PI*23*t)]),nombre:'suma de 20 y 23 Hz'}]}),pie:'En un segundo hay tres latidos: la diferencia de las dos frecuencias.'}]}],
intermedio:[
{t:'Diferencia de camino',p:[
r`Dos altavoces emiten la misma nota a la vez. A un punto llegan ondas que han recorrido distancias distintas, $r_1$ y $r_2$. Lo que cuenta es la diferencia, medida en longitudes de onda:`,
{f:r`\Delta r=m\lambda\;\text{(se refuerzan)}\qquad\qquad\Delta r=\left(m+\tfrac12\right)\lambda\;\text{(se anulan)}`},
r`con $m$ entero. Al pasear por delante de los dos altavoces se cruzan zonas fuertes y flojas. Para que el dibujo se quede quieto, las fuentes tienen que ser **coherentes**: la misma frecuencia y un desfase que no cambie. Dos bombillas no lo son, y por eso no se ven franjas en la pared.`,
r`Con ondas iguales y desfase $\Delta\varphi=\frac{2\pi\Delta r}{\lambda}$, la amplitud es $2A\cos\frac{\Delta\varphi}{2}$ y la intensidad, $4I_0\cos^2\frac{\Delta\varphi}{2}$. En los máximos hay cuatro veces la intensidad de una, y en los mínimos, cero. La media es $2I_0$: la energía no se crea ni se destruye, cambia de sitio.`]},
{t:'Pulsaciones',p:[
r`Con dos frecuencias próximas y la misma amplitud,`,
{f:r`y=2A\cos\left(2\pi\,\frac{f_1-f_2}{2}\,t\right)\cos\left(2\pi\,\frac{f_1+f_2}{2}\,t\right)`},
r`El oído percibe la frecuencia media, y un volumen que va al ritmo del primer factor. Como el volumen es igual para un valor y su opuesto, hay **dos** latidos en cada ciclo de ese factor, y la frecuencia de las pulsaciones es $|f_1-f_2|$, sin el dos.`]}],
carrera:[
{t:'Por qué se pueden sumar',p:[
r`La ecuación de ondas es **lineal**: si $y_1$ e $y_2$ la cumplen, $y_1+y_2$ también. No hay más misterio. Falla si la onda es tan intensa que cambia el medio. En una explosión, en las olas que rompen o en un cristal iluminado con un láser potente, las ondas sí se afectan entre sí y aparecen frecuencias nuevas.`,
r`La energía, en cambio, no es lineal. La intensidad de una suma lleva un término cruzado:`,
{f:r`I=I_1+I_2+2\sqrt{I_1I_2}\,\langle\cos\Delta\varphi\rangle`},
r`Si el desfase cambia al azar, la media es cero y las intensidades se suman sin más. Es lo que ocurre con dos bombillas o con las voces de una multitud: $N$ fuentes incoherentes dan $N$ veces la intensidad. Si son coherentes y están en fase, dan $N^2$.`]},
{t:'Muchas fuentes en fila',p:[
r`$N$ fuentes iguales, separadas una distancia $d$, emiten en fase. En la dirección $\theta$, cada una está desfasada $\delta=kd\sen\theta$ respecto a la anterior. Es una suma geométrica de fasores:`,
{f:r`I=I_1\left[\frac{\sen(N\delta/2)}{\sen(\delta/2)}\right]^2`},
{figura:grafica({x:[-90,90],y:[0,1.05],ejeX:'ángulo (°)',ejeY:'intensidad (relativa al máximo)',titulo:'Intensidad de dos y de ocho fuentes separadas media longitud de onda',series:[2,8].map(N=>({puntos:Array.from({length:361},(_,i)=>-90+i/2).map(a=>{const d=Math.PI*Math.sin(a*Math.PI/180);return [a,Math.abs(Math.sin(d/2))<1e-9?1:(Math.sin(N*d/2)/Math.sin(d/2)/N)**2]}),nombre:N+' fuentes'}))}),pie:'Con más fuentes, el haz es más estrecho. La separación aquí es de media longitud de onda.'},
r`Con más fuentes, el haz se estrecha. Si además se retrasa cada una un poco respecto a la anterior, el haz **gira** sin mover nada. Así dirigen su haz los ecógrafos, los radares modernos y algunas antenas de telefonía y de satélite. La misma fórmula describe una red de difracción ([[F10.07]]).`]},
{t:'Ondas en dos direcciones',p:[
r`Si las amplitudes no son iguales no hay anulación completa. Se mide con la **visibilidad**, $V=\frac{I_{\max}-I_{\min}}{I_{\max}+I_{\min}}=\frac{2\sqrt{I_1I_2}}{I_1+I_2}$ para fuentes coherentes. Un interferómetro convierte desplazamientos minúsculos en cambios de brillo. LIGO mide variaciones de sus brazos de $4\ud{km}$ mil veces menores que un protón.`]}]},
formulas:[
{n:'Condición de máximo',f:r`\Delta r=m\lambda`,d:r`Fuentes en fase. Mínimos en $\left(m+\frac12\right)\lambda$.`},
{n:'Suma de dos oscilaciones',f:r`A^2=A_1^2+A_2^2+2A_1A_2\cos\Delta\varphi`,d:'Misma frecuencia.'},
{n:'Pulsaciones',f:r`f_p=|f_1-f_2|`,d:'Dos frecuencias próximas.'},
{n:'Intensidad de N fuentes',f:r`I=I_1\left[\frac{\sen(N\delta/2)}{\sen(\delta/2)}\right]^2`,d:r`$\delta=\frac{2\pi d}{\lambda}\sen\theta$.`}],
ejemplo:{t:'Dos altavoces',p:[
r`Dos altavoces emiten en fase una nota de $680\ud{Hz}$. Un oyente está a $4,00\ud{m}$ de uno y a $4,75\ud{m}$ del otro. ¿Oye la nota reforzada o débil? ¿Con qué otras frecuencias, por debajo de $1000\ud{Hz}$, ocurriría lo mismo? $v=340\ud{m/s}$.`,
{pasos:[
['Longitud de onda',r`$\frac{340}{680}=0,50\ud{m}$.`],
['Diferencia de camino',r`$4,75-4,00=0,75\ud{m}$.`],
['En longitudes de onda',r`$\frac{0,75}{0,50}=1,5$: un entero y medio. La oye **débil**.`],
['Todas las frecuencias débiles',r`$0,75=\left(m+\frac12\right)\frac{340}{f}$, luego $f=453\left(m+\frac12\right)$.`],
['Valores',r`$227$ y $680\ud{Hz}$. La siguiente es $1133$, fuera del límite.`]]}],
fin:['No llega a cero del todo, porque el altavoz más lejano suena algo más flojo y porque las paredes reflejan sonido. En una habitación hay zonas en las que se pierden ciertos graves, y basta mover la silla.'],
comprueba:[['0.75[m]/(340[m/s]/(680[Hz]))',1.5,''],['0.5*340[m/s]/(0.75[m])',226.7,'Hz'],['1.5*340[m/s]/(0.75[m])',680,'Hz'],['(1/4-1/4.75)/(1/4+1/4.75)',8.57,'%']]},
ejercicios:[
{nivel:'base',p:'Dos cuerdas suenan a 196 y 201 Hz. ¿Cuántas pulsaciones por segundo se oyen?',calc:'201[Hz]-196[Hz]',r:5,u:'Hz',pista:'La diferencia.',sol:r`$201-196=5\ud{Hz}$.`},
{nivel:'base',p:'Dos ondas en fase tienen amplitudes de 3 y 5 cm. ¿Cuál es la amplitud de la suma? En centímetros.',calc:'3[cm]+5[cm]',r:8,u:'cm',pista:'En fase, las crestas coinciden.',sol:r`$3+5=8\ud{cm}$. En oposición sería $2$.`},
{nivel:'intermedio',p:'¿Cuál es la menor diferencia de camino que anula un sonido de 500 Hz? v = 340 m/s. En centímetros.',calc:'340[m/s]/(500[Hz])/2',r:34,u:'cm',pista:'Media longitud de onda.',sol:r`$\lambda=0,68\ud{m}$. La mitad, $34\ud{cm}$.`},
{nivel:'intermedio',p:'Dos ondas de amplitudes 3 y 4 mm tienen un desfase de 90°. ¿Qué amplitud tiene la suma?',calc:'hypot(3[mm],4[mm])',r:5,u:'mm',pista:'Las flechas son perpendiculares.',sol:r`$\sqrt{9+16}=5\ud{mm}$.`},
{nivel:'carrera',p:'Dos ondas coherentes tienen intensidades en relación 4 a 1. ¿Cuánto vale la visibilidad de sus franjas?',calc:'2*sqrt(4)/(4+1)',r:0.8,u:'',pista:r`$\frac{2\sqrt{I_1I_2}}{I_1+I_2}$.`,sol:r`$\frac{2\cdot2}{5}=0,8$. Aun con mucha diferencia, las franjas se ven bien.`},
{nivel:'carrera',p:'Diez fuentes iguales emiten en fase. ¿Cuántas veces más intensidad hay en el máximo, comparado con diez fuentes incoherentes?',calc:'10^2/10',r:10,u:'',pista:r`$N^2$ frente a $N$.`,sol:r`$\frac{100}{10}=10$ veces. En otras direcciones hay mucho menos.`}],
errores:[
['Creer que la energía desaparece donde hay silencio','Está en las zonas donde se refuerzan.'],
['Sumar intensidades de fuentes coherentes','Se suman amplitudes, y después se eleva al cuadrado.'],
['Dividir entre dos la frecuencia de las pulsaciones','El volumen no distingue el signo de la envolvente: es la diferencia entera.']],
test:[
['base','Dos ondas iguales llegan a un punto en oposición. ¿Qué ocurre?',['Se anulan allí','Chocan y vuelven','Se destruyen para siempre'],0,'Más allá siguen su camino.'],
['base','¿Qué se oye con dos notas de 440 y 442 Hz?',['Dos notas claramente separadas','Una nota mucho más aguda','Una nota que late dos veces por segundo'],2,'Son pulsaciones.'],
['base','¿Cómo reduce el ruido un auricular activo?',['Absorbiéndolo con espuma','Emitiendo la onda opuesta','Tapando el oído por completo'],1,'La suma de las dos es casi cero.'],
['intermedio','¿Qué diferencia de camino refuerza el sonido?',['Un número entero de longitudes de onda','Media longitud de onda','Un cuarto de longitud de onda'],0,'Las crestas llegan juntas.'],
['intermedio','¿Por qué dos bombillas no producen franjas?',['Su luz es demasiado débil','No son coherentes','La luz blanca no interfiere nunca'],1,'Su desfase cambia al azar muchísimas veces por segundo.'],
['intermedio','¿Qué intensidad hay en un máximo de dos ondas iguales?',['Dos veces la de una','La misma que la de una','Cuatro veces la de una'],2,'El doble de amplitud.'],
['carrera','¿De qué propiedad sale el principio de superposición?',['De que la ecuación es lineal','De la conservación de la energía','De que las ondas son siempre senos'],0,'La suma de soluciones es solución.'],
['carrera','¿Cómo se gira el haz de una fila de emisores sin moverla?',['Aumentando la potencia de los del centro','Cambiando la frecuencia de todos a la vez','Retrasando cada uno respecto al anterior'],2,'Es una antena de fase controlada.'],
['carrera','¿Qué hace el haz al aumentar el número de fuentes?',['Se ensancha','Se estrecha','No cambia de forma, solo brilla más'],1,'Fuera del centro los fasores se cancelan antes.']],
resumen:['Donde coinciden varias ondas, sus desplazamientos se suman.',r`Con fuentes en fase hay refuerzo si $\Delta r=m\lambda$.`,'Dos frecuencias próximas dan pulsaciones, a un ritmo igual a su diferencia.','La interferencia reparte la energía de otra manera, sin crearla ni destruirla.'],
fuentes:[['OpenStax · Física universitaria, 16.5 Interferencia de ondas',OS+'16-5-interferencia-de-ondas'],['OpenStax · Física universitaria, 17.6 Batimientos',OS+'17-6-batimientos'],['Wikipedia · Interferencia',wiki('Interferencia')]]
})

ampliar('F09.07',{
minutos:50,
pregunta:'¿Por qué una cuerda de guitarra da siempre la misma nota?',
clave:r`Porque sus extremos no se mueven. Solo caben las ondas que tienen un cero en cada punta, y eso obliga a que entre un número entero de medias longitudes de onda. Cada longitud permitida es una frecuencia. Las demás se cancelan solas al ir y volver.`,
objetivos:['Explicar una onda estacionaria como suma de dos que viajan.','Calcular los armónicos de cuerdas y tubos.','Explicar el timbre de un instrumento.','Extender los modos a membranas y sistemas de dos dimensiones.'],
requiere:['F09.03','F09.06'],
abre:['F09.08','F13.05'],
matematicas:[
{t:'Encajar mitades',p:[
r`Si en una longitud $L$ caben $n$ mitades de onda, $L=n\frac\lambda2$, y $\lambda=\frac{2L}{n}$. Al aumentar $n$, la onda es más corta y la frecuencia, mayor.`]},
{nivel:'intermedio',t:'Separar el espacio y el tiempo',p:[
r`$\sen(kx-\omega t)+\sen(kx+\omega t)=2\sen kx\cos\omega t$. A la derecha hay una función del lugar por otra del tiempo. Ya no aparece $x-vt$, así que nada avanza: todos los puntos suben y bajan a la vez, cada uno con su propia amplitud.`]}],
niveles:{
base:[
{t:'Ondas que no avanzan',p:[
'Ata una cuerda a una puerta y agita el otro extremo. Con casi cualquier ritmo sale un lío. Con algunos, de pronto, la cuerda forma uno, dos o tres husos bien definidos, que parecen quietos. Es una **onda estacionaria**.',
r`Hay puntos que no se mueven nunca, los **nodos**, y otros que oscilan al máximo, los **vientres**. La distancia entre dos nodos seguidos es media longitud de onda.`,
{figura:esquema({alto:270,titulo:'Tres primeros modos de una cuerda con extremos fijos',piezas:[1,2,3].flatMap(n=>{const y=45+(n-1)*85,s=k=>'M'+Array.from({length:81},(_,i)=>`${120+i*4} ${(y+k*26*Math.sin(n*Math.PI*i/80)).toFixed(1)}`).join('L');return [['trazo',s(1),{color:'var(--c1)',grosor:2.5}],['trazo',s(-1),{color:'var(--c1)',raya:true}],...Array.from({length:n+1},(_,i)=>['circulo',120+320*i/n,y,5,{color:'var(--c2)',relleno:'var(--c2)'}]),['texto',100,y+5,n+'º',{ancla:'end'}],['texto',460,y+5,(n===1?'':n+' ')+'f_{1}',{ancla:'start'}]]})}),pie:'La línea continua y la de trazos son los dos extremos de la oscilación. Los puntos marcan los nodos.'}]},
{t:'Las notas de una cuerda',p:[
r`La frecuencia más baja es la **fundamental**, $f_1$. Las otras son $2f_1$, $3f_1$, $4f_1$... Se llaman **armónicos**. Una cuerda real vibra con muchos a la vez, y el oído los junta en una sola nota, la de $f_1$.`,
{f:r`f_n=n\,\frac{v}{2L}`},
'Para cambiar la nota hay tres maneras: acortar la cuerda con el dedo, tensarla con la clavija o usar una más gruesa. A mitad de longitud suena la octava, el doble de frecuencia.',
'¿Por qué un piano y una flauta que dan la misma nota suenan distintos? Por la mezcla de armónicos. Esa mezcla, y cómo cambia al empezar y al apagarse, es el **timbre**.']}],
intermedio:[
{t:'Dos ondas que se cruzan',p:[
r`La onda llega al extremo, se refleja y vuelve. La suma de la que va y la que viene es`,
{f:r`y=2A\sen(kx)\cos(\omega t)`},
r`El extremo en $x=0$ ya está quieto. Para que lo esté el de $x=L$ hace falta $\sen kL=0$, o sea $kL=n\pi$. Las frecuencias salen de una **condición de contorno**, no de la ecuación. Con $v=\sqrt{F/\mu}$,`,
{f:r`f_n=\frac{n}{2L}\sqrt{\frac F\mu}`}]},
{t:'Tubos',p:[
r`En un tubo vibra el aire. En un extremo **abierto** la presión es la de fuera y no cambia: es un nodo de presión y un vientre de movimiento. En uno **cerrado** el aire no se puede mover.`,
{tabla:{cab:['Tubo','Longitudes que encajan','Frecuencias'],filas:[['Abierto por los dos lados: flauta',r`$L=n\frac\lambda2$`,r`$n\frac{v}{2L}$, todos`],['Cerrado por uno: clarinete',r`$L=(2n-1)\frac\lambda4$`,r`$(2n-1)\frac{v}{4L}$, solo impares`]]}},
r`Con la misma longitud, el tubo cerrado suena una octava más grave. El oído también es un tubo cerrado, de unos $2,5\ud{cm}$. Su resonancia, cerca de $3400\ud{Hz}$, explica que ahí se oiga mejor. En un tubo real, el vientre queda un poco fuera, a unas $0,6$ veces el radio, y hay que sumarlo a la longitud.`]}],
carrera:[
{t:'Los modos son una base',p:[
r`Al buscar soluciones de la ecuación de ondas del tipo $y=X(x)\,T(t)$ se separan las variables: $\frac{\ddot T}{v^2T}=\frac{X''}{X}=-k^2$. Con extremos fijos, solo valen $X_n=\sen\frac{n\pi x}{L}$. Estas funciones son **ortogonales**, $\int_0^LX_nX_m\,\dd x=\frac L2\delta_{nm}$, y cualquier movimiento es una suma de ellas:`,
{f:r`y(x,t)=\sum_nA_n\sen\frac{n\pi x}{L}\cos(\omega_nt+\varphi_n)`},
r`La energía también se reparte sin términos cruzados, $E=\sum_n\tfrac14\mu L\,\omega_n^2A_n^2$. Cada modo es un oscilador armónico independiente. Es la misma estructura que aparecerá en los niveles de una partícula en una caja ([[F13.05]]).`]},
{t:'Dónde se pulsa la cuerda',p:[
r`Si se pulsa a una distancia $a$ del extremo, levantándola una altura $h$, las amplitudes son`,
{f:r`A_n=\frac{2hL^2}{\pi^2a(L-a)}\cdot\frac{\sen(n\pi a/L)}{n^2}`},
r`Pulsada en el centro, los armónicos pares desaparecen, porque tienen ahí un nodo, y el sonido es dulce. Cerca del puente hay muchos agudos y el sonido es metálico. El martillo de un piano golpea entre $\frac17$ y $\frac19$ de la cuerda, en parte para suavizar los armónicos que desafinan.`,
r`Una cuerda real tiene rigidez, y sus sobretonos son algo más altos que los múltiplos exactos, $f_n=nf_1\sqrt{1+Bn^2}$. Los afinadores lo compensan abriendo un poco las octavas del piano.`]},
{t:'Dos dimensiones',p:[
r`En una membrana rectangular tensa los modos llevan dos números, $f_{mn}=\frac v2\sqrt{\frac{m^2}{L_x^2}+\frac{n^2}{L_y^2}}$, y los nodos son **líneas**. Si se echa arena en una placa que vibra, se acumula en ellas y dibuja las figuras de Chladni. En un tambor redondo, las frecuencias salen de los ceros de las funciones de Bessel: $1$, $1,59$, $2,14$, $2,30$... No son múltiplos de la primera, y por eso un tambor no da una nota tan definida como una cuerda.`]}]},
formulas:[
{n:'Cuerda con extremos fijos',f:r`f_n=\frac{n}{2L}\sqrt{\frac F\mu}`,d:r`$n=1,2,3,\dots$ También para tubos abiertos, con $v$ la del sonido.`},
{n:'Tubo cerrado por un extremo',f:r`f_n=(2n-1)\frac{v}{4L}`,d:'Solo armónicos impares.'},
{n:'Onda estacionaria',f:r`y=2A\sen(kx)\cos(\omega t)`,d:r`Nodos cada $\frac\lambda2$.`},
{n:'Membrana rectangular',f:r`f_{mn}=\frac v2\sqrt{\frac{m^2}{L_x^2}+\frac{n^2}{L_y^2}}`,d:'Bordes fijos.'}],
ejemplo:{t:'La primera cuerda de una guitarra',p:[
r`La primera cuerda de una guitarra mide $65\ud{cm}$, tiene $0,40\ud{g/m}$ y debe dar un mi de $329,6\ud{Hz}$. ¿Qué tensión necesita? ¿A qué distancia del puente hay que pisarla para dar un la de $440\ud{Hz}$? ¿Qué longitud de onda tiene ese sonido en el aire?`,
{pasos:[
['Velocidad en la cuerda',r`$v=2Lf_1=2\cdot0,65\cdot329,6=428\ud{m/s}$.`],
['Tensión',r`$\mu v^2=4,0\cdot10^{-4}\cdot428,5^2=73,4\ud{N}$.`],
['Longitud para el la',r`$0,65\cdot\frac{329,6}{440}=0,487\ud{m}$. Es el quinto traste.`],
['En el aire',r`$\frac{343}{440}=0,78\ud{m}$. En la cuerda era $0,97\ud{m}$.`]]}],
fin:['La frecuencia es la misma en la cuerda y en el aire. La longitud de onda no, porque la velocidad es distinta. La cuerda sola apenas se oiría: es la caja la que mueve mucho aire.'],
comprueba:[['0.4[g/m]*(2*65[cm]*329.6[Hz])^2',73.4,'N'],['65[cm]*329.6/440',48.7,'cm'],['343[m/s]/(440[Hz])',0.78,'m'],['343[m/s]/(4*2.5[cm])',3430,'Hz']]},
ejercicios:[
{nivel:'base',p:'La fundamental de una cuerda es 110 Hz. ¿Qué frecuencia tiene su cuarto armónico?',calc:'4*110[Hz]',r:440,u:'Hz',pista:'Múltiplos de la fundamental.',sol:r`$4\cdot110=440\ud{Hz}$.`},
{nivel:'base',p:'Una cuerda de 90 cm vibra con tres husos. ¿Cuál es la longitud de onda, en centímetros?',calc:'2*90[cm]/3',r:60,u:'cm',pista:'Cada huso es media longitud de onda.',sol:r`$\frac{2\cdot90}{3}=60\ud{cm}$.`},
{nivel:'intermedio',p:'¿Qué longitud tiene un tubo de órgano abierto por los dos lados que da 65,4 Hz? v = 343 m/s.',calc:'343[m/s]/(2*65.4[Hz])',r:2.62,u:'m',pista:r`$L=\frac{v}{2f_1}$.`,sol:r`$\frac{343}{130,8}=2,62\ud{m}$. Cerrado por un lado, bastaría la mitad.`},
{nivel:'intermedio',p:'Una cuerda está tensada con 60 N y da 200 Hz. ¿Qué tensión hace falta para que dé 220 Hz?',calc:'60[N]*(220/200)^2',r:72.6,u:'N',pista:'La frecuencia va con la raíz de la tensión.',sol:r`$60\cdot1,1^2=72,6\ud{N}$.`},
{nivel:'carrera',p:'Una cuerda se pulsa en su centro. ¿Qué fracción de la amplitud del primer armónico tiene el tercero, en valor absoluto?',calc:'1/9',r:0.111,u:'',pista:r`$A_n\propto\frac{\sen(n\pi/2)}{n^2}$.`,sol:r`$\frac{1}{3^2}=0,111$. El segundo no aparece.`},
{nivel:'carrera',p:'Una membrana cuadrada de 30 cm de lado, con ondas a 90 m/s, está fija por los bordes. ¿Cuál es su frecuencia más baja?',calc:'90[m/s]/2*sqrt(2)/(30[cm])',r:212,u:'Hz',pista:r`$m=n=1$.`,sol:r`$\frac{90}{2}\cdot\frac{\sqrt2}{0,30}=212\ud{Hz}$.`}],
errores:[
['Pensar que una onda estacionaria transporta energía de un lado a otro','Las dos que la forman llevan lo mismo en sentidos opuestos. El balance es cero.'],
['Usar todos los armónicos en un tubo cerrado por un lado','Solo encajan los impares.'],
['Medir la longitud de onda entre dos nodos seguidos','Esa distancia es la mitad.']],
test:[
['base','¿Qué es un nodo?',['Un punto que no se mueve','El punto que más oscila','El extremo por el que se agita la cuerda'],0,'Las dos ondas se anulan siempre ahí.'],
['base','Pisas una cuerda justo en la mitad. ¿Qué nota da?',['La misma','Una octava más grave','Una octava más aguda'],2,'La mitad de longitud, el doble de frecuencia.'],
['base','¿Qué distingue el sonido de dos instrumentos que dan la misma nota?',['La velocidad del sonido','La mezcla de armónicos','La frecuencia fundamental'],1,'Es el timbre.'],
['intermedio','¿De dónde salen las frecuencias permitidas?',['De la amplitud con la que se pulsa','Del rozamiento con el aire','De las condiciones en los extremos'],2,'La ecuación admite cualquier frecuencia.'],
['intermedio','Un tubo cerrado por un lado da 100 Hz. ¿Cuál es la siguiente frecuencia?',['200 Hz','300 Hz','150 Hz'],1,'Solo múltiplos impares.'],
['intermedio','Dos tubos iguales, uno abierto y otro cerrado por un lado. ¿Cuál suena más grave?',['El cerrado','El abierto','Los dos dan la misma nota'],0,r`$\frac{v}{4L}$ frente a $\frac{v}{2L}$.`],
['carrera','Una cuerda se pulsa en el centro. ¿Qué armónicos faltan?',['Los pares','Los impares','Todos menos el primero'],0,'Tienen un nodo en el centro.'],
['carrera','¿Por qué un tambor no da una nota tan clara como una cuerda?',['Vibra demasiado deprisa','Pierde la energía por el parche al instante','Sus frecuencias no son múltiplos de la primera'],2,'El oído no las junta en una sola nota.'],
['carrera','¿Qué representa cada modo normal de una cuerda?',['Un trozo de la cuerda','Un oscilador independiente','Una onda que avanza hacia un extremo'],1,'La energía total es la suma de la de todos.']],
resumen:['Una onda y su reflejo forman una onda estacionaria, con nodos y vientres.',r`En una cuerda, $f_n=n\frac{v}{2L}$.`,'Un tubo cerrado por un lado solo da los armónicos impares.','Cualquier vibración es una suma de modos normales.'],
fuentes:[['OpenStax · Física universitaria, 16.6 Ondas estacionarias y resonancia',OS+'16-6-ondas-estacionarias-y-resonancia'],['OpenStax · Física universitaria, 17.4 Modos normales de una onda sonora estacionaria',OS+'17-4-modos-normales-de-una-onda-sonora-estacionaria'],['Wikipedia · Onda estacionaria',wiki('Onda_estacionaria')]]
})

ampliar('F09.08',{
minutos:65,
pregunta:'¿Cómo cabe una canción entera en una lista de frecuencias?',
clave:r`Cualquier sonido, por complicado que sea, es una suma de senos. El **análisis de Fourier** encuentra cuáles son y cuánto hay de cada uno. Comprimir música consiste en guardar los que el oído distingue y tirar los demás. La misma idea explica por qué un pulso corto necesita muchas frecuencias y por qué algunos se ensanchan al viajar.`,
objetivos:['Interpretar el espectro de una señal.','Calcular los coeficientes de una serie de Fourier.','Usar la relación entre la duración de un pulso y su anchura en frecuencias.','Distinguir velocidad de fase y de grupo.'],
requiere:['F09.06','F09.07'],
abre:['F10.09','F13.03','F17.06'],
matematicas:[
{t:'Sumar senos',p:[
r`Una nota y sus armónicos se suman punto a punto. El resultado se repite con el periodo de la nota más grave. Si solo se cambia el desfase de los armónicos, la gráfica cambia mucho y el sonido casi nada.`]},
{nivel:'intermedio',t:'Aislar un coeficiente',p:[
r`La media de $\sen(n\omega t)\sen(m\omega t)$ en un periodo es $\frac12$ si $n=m$ y $0$ si no. Al multiplicar una suma de senos por uno de ellos y hacer la media, desaparecen todos menos ese. Es como proyectar un vector sobre un eje.`]},
{nivel:'carrera',t:'Transformada de Fourier',p:[
r`$\tilde f(\omega)=\int f(t)\,e^{-i\omega t}\,\dd t$. Para una campana de Gauss, $e^{-t^2/2\sigma^2}$, el resultado es otra campana, de anchura $\frac1\sigma$. Cuanto más estrecha una, más ancha la otra.`]}],
niveles:{
base:[
{t:'Una suma de tonos',p:[
'Al pasar la luz blanca por un prisma aparecen los colores que la forman. Con el sonido se puede hacer lo mismo. El **espectro** es una gráfica que muestra qué frecuencias hay y con qué fuerza. Las barras que bailan en algunos reproductores de música son un espectro que cambia a cada instante.',
'Una flauta tiene pocas barras: casi un tono puro. Un violín, muchas, repartidas a intervalos iguales. Un aplauso las tiene todas mezcladas, y por eso no da ninguna nota.',
'El oído lo hace sin que te des cuenta. En la cóclea hay miles de células, y cada zona responde a unas frecuencias. Al cerebro no le llega la onda, le llega su espectro.']},
{t:'Construir una onda cuadrada',p:[
r`Suma un seno, un tercio de otro tres veces más rápido, un quinto de otro cinco veces más rápido, y así sucesivamente. El resultado se parece cada vez más a una onda con esquinas:`,
{figura:grafica({x:[0,2],y:[-1.4,1.4],ejeX:'tiempo (periodos)',ejeY:'señal',titulo:'Onda cuadrada construida con uno, tres y quince armónicos',series:[1,3,15].map(N=>({puntos:Array.from({length:601},(_,i)=>i/300).map(t=>{let s=0;for(let k=0;k<N;k++)s+=Math.sin(2*Math.PI*(2*k+1)*t)/(2*k+1);return [t,4/Math.PI*s]}),nombre:N===1?'1 término':N+' términos'}))}),pie:'Las esquinas necesitan frecuencias muy altas. Con pocas, salen redondeadas.'},
'Es la idea de Joseph Fourier, de 1807. Al principio los matemáticos de París no se la creyeron.']}],
intermedio:[
{t:'La serie de Fourier',p:[
r`Una función de periodo $T$, con $\omega=\frac{2\pi}{T}$, es`,
{f:r`f(t)=\frac{a_0}{2}+\sum_{n=1}^{\infty}\left[a_n\cos n\omega t+b_n\sen n\omega t\right]`},
{f:r`a_n=\frac2T\int_0^Tf\cos(n\omega t)\,\dd t\qquad b_n=\frac2T\int_0^Tf\sen(n\omega t)\,\dd t`},
{tabla:{cab:['Señal, de altura 1','Coeficientes','Cómo suena'],filas:[['Seno','solo uno','Diapasón'],['Cuadrada',r`$\frac{4}{\pi n}$, impares`,'Clarinete, videojuego antiguo'],['Triangular',r`$\frac{8}{\pi^2n^2}$, impares`,'Más suave, como una flauta'],['Diente de sierra',r`$\frac{2}{\pi n}$, todos`,'Brillante, como un violín']]}},
r`Cuanto más brusca es la señal, más despacio bajan los coeficientes. Un salto da $\frac1n$. Una esquina sin salto, $\frac{1}{n^2}$. La potencia total es la suma de las de cada armónico, $\langle f^2\rangle=\frac{a_0^2}{4}+\frac12\sum(a_n^2+b_n^2)$: es la **igualdad de Parseval**.`]},
{t:'Pulso corto, espectro ancho',p:[
r`Una señal que dura un tiempo $\Delta t$ tiene su energía repartida en una banda de frecuencias $\Delta f$, y`,
{f:r`\Delta f\cdot\Delta t\gtrsim1`},
r`Para saber qué nota suena hay que oírla un rato. Con una centésima de segundo no se distinguen dos notas separadas menos de unos $100\ud{Hz}$. Para enviar más datos por segundo hacen falta pulsos más cortos, y por tanto más **ancho de banda**. Un relámpago, muy breve, se oye en todas las emisoras de radio de onda media a la vez.`]}],
carrera:[
{t:'Paquetes de ondas',p:[
r`Un pulso localizado es una suma continua de ondas, $\psi(x,t)=\int\tilde\psi(k)\,e^{i(kx-\omega(k)t)}\,\dd k$. La función $\omega(k)$ es la **relación de dispersión** del medio. Si los $k$ importantes están cerca de $k_0$, se desarrolla $\omega$ y queda una onda rápida dentro de una envolvente. Cada una va a su velocidad:`,
{f:r`v_{\text{fase}}=\frac{\omega}{k}\qquad\qquad v_{\text{grupo}}=\frac{\dd\omega}{\dd k}`},
r`La energía y la información van con el **grupo**, si el medio no absorbe mucho. En aguas profundas $\omega=\sqrt{gk}$, y $v_g=\frac12v_f$. Observa la estela de un barco: las crestas nacen por detrás del grupo, lo recorren y desaparecen por delante.`,
{tabla:{cab:['Medio',r`$\omega(k)$`,r`$v_g/v_f$`],filas:[['Cuerda ideal, sonido, luz en el vacío',r`$ck$`,'1'],['Olas en agua profunda',r`$\sqrt{gk}$`,r`$\frac12$`],['Ondas capilares',r`$\sqrt{\gamma k^3/\varrho}$`,r`$\frac32$`],['Vibración transversal de una barra',r`$\propto k^2$`,'2'],['Plasma, y luz en una guía',r`$\sqrt{\omega_p^2+c^2k^2}$`,r`$<1$, con $v_fv_g=c^2$`]]}},
r`En un plasma la velocidad de fase es mayor que la de la luz. No contradice la relatividad, porque con ella no se envía nada.`]},
{t:'El pulso se ensancha',p:[
r`Si $\omega''(k)=\frac{\dd^2\omega}{\dd k^2}\neq0$, cada frecuencia tiene su propia velocidad de grupo y el pulso se abre. Una campana de anchura inicial $\sigma_0$ pasa a medir`,
{f:r`\sigma(t)=\sigma_0\sqrt{1+\left(\frac{\omega''t}{2\sigma_0^2}\right)^2}`},
r`con $\sigma$ la anchura de $|\psi|^2$. Los pulsos más cortos son los que antes se ensanchan. Es el límite de las fibras ópticas de larga distancia, y se corrige con tramos de dispersión opuesta. En mecánica cuántica $\omega=\frac{\hbar k^2}{2m}$, y la misma fórmula dice cómo se extiende un electrón libre.`,
r`Para una gaussiana $\sigma_x\sigma_k=\frac12$, el mínimo posible. Cualquier otra forma da más. Con $p=\hbar k$ es el **principio de incertidumbre**, $\sigma_x\sigma_p\ge\frac\hbar2$ ([[F13.03]]). No es una rareza cuántica, sino una propiedad de todas las ondas.`]},
{t:'Muestrear',p:[
r`Un ordenador guarda valores a intervalos iguales. Si la señal no tiene frecuencias por encima de $f_{\max}$, basta con tomar más de $2f_{\max}$ muestras por segundo para reconstruirla. Es el teorema de **Nyquist-Shannon**. El oído llega a $20\ud{kHz}$ y el CD usa $44,1\ud{kHz}$. Si se muestrea menos, una frecuencia alta aparece disfrazada de otra más baja, el *aliasing*: es la rueda que parece girar al revés en las películas.`]}]},
formulas:[
{n:'Coeficientes de Fourier',f:r`b_n=\frac2T\int_0^Tf(t)\sen(n\omega t)\,\dd t`,d:r`Igual para $a_n$, con el coseno.`},
{n:'Duración y ancho de banda',f:r`\Delta f\,\Delta t\gtrsim1`,d:r`En forma exacta, con desviaciones típicas, $\sigma_\omega\sigma_t\ge\frac12$.`},
{n:'Velocidad de fase',f:r`v_f=\frac\omega k`,d:'La de una cresta.'},
{n:'Velocidad de grupo',f:r`v_g=\frac{\dd\omega}{\dd k}`,d:'La de la envolvente y la energía.'},
{n:'Muestreo',f:r`f_s>2f_{\max}`,d:'Para no perder información.'}],
ejemplo:{t:'Una onda cuadrada en un cable',p:[
r`Una señal cuadrada de $1,0\ud{V}$ de amplitud y $1,0\ud{kHz}$ pasa por un cable que corta todo por encima de $6\ud{kHz}$. ¿Qué armónicos quedan, con qué amplitud y qué parte de la potencia?`,
{pasos:[
['Armónicos de la cuadrada',r`$b_n=\frac{4}{\pi n}$, con $n$ impar: $1,273$, $0,424$, $0,255\dots$ voltios.`],
['Los que pasan',r`$1$, $3$ y $5\ud{kHz}$. El siguiente, $7$, se pierde.`],
['Potencia total',r`La media de $f^2$ es $1$, porque vale siempre $+1$ o $-1$.`],
['Potencia de los tres',r`$\frac12\cdot\frac{16}{\pi^2}\left(1+\frac19+\frac{1}{25}\right)=0,933$.`],
['Resultado',r`Queda el $93\ud{\%}$ de la potencia, pero la señal sale con las esquinas redondeadas.`]]}],
fin:['Solo el primer armónico ya lleva el 81 %. Las frecuencias altas aportan poca energía y casi toda la nitidez de los bordes. Por eso la imagen de un vídeo muy comprimido se ve borrosa y no oscura.'],
comprueba:[['4/pi',1.273,''],['8/pi^2*(1+1/9+1/25)',93.3,'%'],['8/pi^2',81.1,'%'],['sqrt(g/(2*pi/(100[m])))/2',6.25,'m/s']]},
ejercicios:[
{nivel:'base',p:'Una nota tiene una fundamental de 150 Hz. ¿Cuántas barras de su espectro caen por debajo de 1000 Hz?',calc:'6',r:6,u:'',pista:'Cuenta los múltiplos de 150.',sol:r`$150$, $300$, $450$, $600$, $750$ y $900$: son $6$.`},
{nivel:'base',p:'¿Cuántas muestras por segundo hacen falta, como mínimo, para grabar voz con frecuencias de hasta 4 kHz? En kilohercios.',calc:'2*4[kHz]',r:8,u:'kHz',pista:'El doble de la frecuencia más alta.',sol:r`$2\cdot4=8\ud{kHz}$. Es lo que usaba el teléfono fijo digital.`},
{nivel:'intermedio',p:'¿Qué amplitud tiene el séptimo armónico de una onda cuadrada de 2 V?',calc:'2[V]*4/(pi*7)',r:0.364,u:'V',pista:r`$\frac{4A}{\pi n}$.`,sol:r`$\frac{4\cdot2}{7\pi}=0,364\ud{V}$.`},
{nivel:'intermedio',p:'Un pulso de láser dura 100 fs. ¿Qué ancho de banda necesita, aproximadamente, en terahercios?',calc:'1/(100e-15[s])',r:10,u:'THz',pista:r`$\Delta f\approx\frac{1}{\Delta t}$.`,sol:r`$\frac{1}{10^{-13}}=10^{13}\ud{Hz}=10\ud{THz}$.`},
{nivel:'carrera',p:'¿A qué velocidad viaja la energía de unas olas de 100 m de longitud de onda en agua profunda?',calc:'sqrt(g*100[m]/(2*pi))/2',r:6.25,u:'m/s',pista:'La velocidad de grupo es la mitad de la de fase.',sol:r`$v_f=\sqrt{\frac{9,81\cdot100}{2\pi}}=12,5\ud{m/s}$. $v_g=6,25\ud{m/s}$.`},
{nivel:'carrera',p:r`Una rueda con 6 radios iguales gira a 5 vueltas por segundo y se graba a 24 imágenes por segundo. ¿A cuántas vueltas por segundo parece girar, con su signo?`,calc:'(30-24)/6',r:1,u:'',pista:'Los radios pasan a 30 por segundo. Resta la frecuencia de muestreo.',sol:r`$30-24=6$ radios por segundo, que son $1$ vuelta por segundo hacia delante. A $3,5$ vueltas serían $21-24=-3$: hacia atrás.`}],
errores:[
['Creer que Fourier solo sirve para sonidos','Vale para luz, imágenes, corrientes, temperaturas y funciones de onda.'],
['Pensar que se puede tener un tono puro muy breve','Si es breve, contiene muchas frecuencias.'],
['Asociar la velocidad de fase con la de la energía','En un medio con dispersión, la energía va a la velocidad de grupo.']],
test:[
['base','¿Qué muestra el espectro de un sonido?',['Su volumen en cada instante','Cuánto hay de cada frecuencia','La forma de la onda en el aire'],1,'Es el resultado del análisis de Fourier.'],
['base','¿Por qué un aplauso no da una nota?',['Contiene frecuencias de todo tipo','Es demasiado fuerte para tener frecuencia','Dura demasiado para poder oírla'],0,'Su espectro es continuo, sin barras a intervalos iguales.'],
['base','¿Qué hace falta para construir esquinas con senos?',['Senos muy lentos','Senos de gran amplitud','Senos muy rápidos'],2,'Los cambios bruscos piden frecuencias altas.'],
['intermedio','Un pulso se hace la mitad de largo. ¿Qué ocurre con su espectro?',['Se hace el doble de ancho','Se hace la mitad de ancho','No cambia si la frecuencia central es la misma'],0,r`$\Delta f\,\Delta t\sim1$.`],
['intermedio','¿Qué armónicos tiene una onda cuadrada simétrica?',['Todos','Solo los pares','Solo los impares'],2,'Como un clarinete.'],
['intermedio','¿Cómo bajan los coeficientes de una señal con un salto?',[r`Como $\frac{1}{n^2}$`,r`Como $\frac1n$`,r`Como $e^{-n}$`],1,'Sin salto, pero con esquinas, bajan como el cuadrado.'],
['carrera',r`En un medio, $\omega\propto k^2$. ¿Cuánto vale $\frac{v_g}{v_f}$?`,['2','1',r`$\frac12$`],0,r`$\frac{2ak}{ak}$.`],
['carrera','¿Qué causa que un pulso se ensanche al viajar?',['La absorción del medio',r`Que $\omega''(k)$ no sea cero`,'Que la velocidad de fase sea muy grande'],1,'Cada frecuencia va a una velocidad de grupo distinta.'],
['carrera','¿Qué ocurre si se muestrea demasiado despacio?',['Se pierde solo el volumen','La señal se retrasa','Las frecuencias altas aparecen como bajas'],2,'Es el aliasing.']],
resumen:['Toda señal es una suma de senos, y el espectro dice cuánto hay de cada uno.','Un pulso corto necesita una banda ancha de frecuencias.',r`La fase va a $\frac\omega k$ y la energía, a $\frac{\dd\omega}{\dd k}$.`,'En un medio con dispersión los pulsos se ensanchan.'],
fuentes:[['Wikipedia · Serie de Fourier',wiki('Serie_de_Fourier')],['Wikipedia · Velocidad de grupo',wiki('Velocidad_de_grupo')],['Wikipedia · Paquete de ondas',wiki('Paquete_de_ondas')],['OpenStax · Física universitaria, 16.5 Interferencia de ondas',OS+'16-5-interferencia-de-ondas']]
})

ampliar('F09.09',{
minutos:50,
pregunta:'¿Por qué dos aspiradoras no suenan el doble de fuerte que una?',
clave:r`Porque el oído no mide la energía, sino cuántas **veces** se multiplica. Cada vez que la intensidad se multiplica por diez, notamos más o menos el mismo aumento. Por eso el sonido se mide en decibelios, que son un logaritmo. Dos fuentes iguales dan solo $3\ud{dB}$ más.`,
objetivos:['Explicar el sonido como una onda de presión.','Calcular la velocidad del sonido en gases, líquidos y sólidos.','Usar los decibelios y sumar niveles.','Relacionar presión, intensidad y desplazamiento.'],
requiere:['F09.05','F07.06'],
abre:['F09.10','B12.06'],
matematicas:[
{t:'Logaritmos decimales',p:[
r`$\log x$ es el exponente al que hay que elevar $10$ para obtener $x$. $\log1000=3$ y $\log2=0,301$. Al multiplicar números, sus logaritmos se suman. Por eso multiplicar la intensidad por $2$ suma siempre $10\cdot0,301=3\ud{dB}$, sea cual sea el punto de partida. En los cálculos de esta web, $\log x=\frac{\ln x}{\ln10}$.`]},
{nivel:'carrera',t:'Una derivada adiabática',p:[
r`De $p=C\varrho^\gamma$ sale $\frac{\dd p}{\dd\varrho}=\gamma C\varrho^{\gamma-1}=\frac{\gamma p}{\varrho}$. Es la rigidez del gas frente a compresiones rápidas, dividida entre la densidad.`]}],
niveles:{
base:[
{t:'Aire que se aprieta y se afloja',p:[
'Toca un altavoz que suena. Vibra. Al ir hacia fuera aprieta el aire que tiene delante, y al volver lo afloja. Esas zonas de más y menos presión avanzan como los empujones en una cola de gente. Al llegar al tímpano, lo mueven.',
'Sin materia no hay sonido. En el espacio nadie oiría una explosión. El sonido va más rápido en los sólidos y los líquidos que en el aire, porque son más difíciles de comprimir:',
{tabla:{cab:['Medio','Velocidad (m/s)'],filas:[['Aire, 0 °C','331'],['Aire, 20 °C','343'],['Helio, 0 °C','965'],['Agua','1480'],['Acero','5960']]}},
r`Cuenta los segundos entre un relámpago y su trueno y divídelos entre $3$: esa es la distancia en kilómetros.`,
r`Oímos entre $20$ y $20\,000\ud{Hz}$, y el límite de arriba baja con la edad. Por debajo están los **infrasonidos**, con los que se comunican los elefantes. Por encima, los **ultrasonidos**, que usan los murciélagos y las ecografías.`]},
{t:'Decibelios',p:[
r`El sonido más débil que se oye lleva $10^{-12}\ud{W/m^2}$. El que empieza a doler, un billón de veces más. Para no manejar tantos ceros se usa el **nivel** en decibelios:`,
{lista:['**0 dB**: el límite de lo que se oye.','**30 dB**: una casa tranquila.','**60 dB**: una conversación.','**85 dB**: a partir de aquí, ocho horas al día dañan el oído.','**120 dB**: un concierto junto a los altavoces. Duele.']},
r`Cada $10\ud{dB}$ más es diez veces más intensidad, y el oído lo percibe más o menos como el doble de fuerte. El daño no se recupera: las células del oído interno no vuelven a crecer.`]}],
intermedio:[
{t:'La fórmula',p:[
{f:r`L=10\log\frac{I}{I_0}\qquad\qquad I_0=10^{-12}\ud{W/m^2}`},
r`Los niveles **no se suman**. Se suman las intensidades y después se calcula el nivel. Dos fuentes de $70\ud{dB}$ dan $73$, no $140$. Si una supera a la otra en más de $10\ud{dB}$, la débil casi no cuenta.`,
{figura:grafica({x:[1,40],y:[40,105],ejeX:'distancia (m)',ejeY:'nivel (dB)',titulo:'Nivel sonoro según la distancia a una fuente de un vatio',series:[{f:x=>10*Math.log10(1/(4*Math.PI*x*x)/1e-12),nombre:'1 W'},{f:x=>10*Math.log10(.001/(4*Math.PI*x*x)/1e-12),nombre:'1 mW'}],marcas:[{x:10,y:89},{x:20,y:83}]}),pie:'Al aire libre, cada vez que se duplica la distancia se pierden 6 dB.'}]},
{t:'La velocidad en un gas',p:[
{f:r`v=\sqrt{\frac{\gamma RT}{M}}\qquad\text{aire: }v\approx331+0,6\,t`},
r`con $t$ en grados Celsius. Depende de la temperatura y del gas, **no** de la presión: al comprimir el aire suben a la vez la rigidez y la densidad. En helio el sonido va casi tres veces más rápido, y las resonancias de la garganta suben en la misma proporción. La vibración de las cuerdas vocales no cambia, pero el timbre sí.`,
r`Como el aire frío lo lleva más despacio, el sonido se **curva** hacia las zonas frías. De noche, el aire junto al suelo está más frío y el sonido vuelve a bajar: se oye a gente lejana. De día ocurre lo contrario.`]}],
carrera:[
{t:'La onda de presión',p:[
r`Se linealizan la ecuación de continuidad y la de Euler ([[F06.09]]) para cambios pequeños en torno al reposo, y se añade $p'=c^2\varrho'$, con el proceso adiabático:`,
{f:r`\frac{\partial^2p'}{\partial t^2}=c^2\,\nabla^2p'\qquad\qquad c^2=\left(\frac{\partial p}{\partial\varrho}\right)_S`},
r`En una onda plana, la presión y la velocidad del aire van en fase y son proporcionales, $p'=\varrho c\,u$. La cantidad $Z=\varrho c$ es la **impedancia acústica**, $415\ud{Pa\,s/m}$ en el aire. La intensidad es`,
{f:r`I=\frac{p_0^2}{2\varrho c}=\frac{p_{\text{ef}}^2}{\varrho c}`},
r`con $p_0$ la amplitud de presión. A $0\ud{dB}$, $p_{\text{ef}}=20\ud{\mu Pa}$, cinco mil millones de veces menos que la atmosférica. A $194\ud{dB}$, los mínimos de presión llegarían al vacío: es el mayor sonido posible en el aire sin convertirse en onda de choque.`]},
{t:'El oído',p:[
r`El tímpano tiene unos $55\ud{mm^2}$ y la ventana oval, donde empieza el líquido del oído interno, unos $3,2$. Junto con la palanca de los huesecillos, la presión se multiplica por más de $20$. Compensa buena parte de lo que se reflejaría al pasar del aire al agua. Sin ellos se perderían unos $30\ud{dB}$ ([[B12.06]]).`,
r`La sensibilidad depende de la frecuencia. Es máxima entre $2$ y $5\ud{kHz}$, y para que un tono de $50\ud{Hz}$ se oiga igual que otro de $1000\ud{Hz}$ a $40\ud{dB}$ hacen falta unos $70$. Los sonómetros aplican un filtro que imita al oído, y dan el resultado en **dBA**. Para localizar un sonido, el cerebro compara la llegada a los dos oídos. La diferencia de tiempo máxima es de unos $0,6\ud{ms}$.`]},
{t:'Salas',p:[
r`En un local, el sonido se refleja muchas veces antes de apagarse. El **tiempo de reverberación**, lo que tarda en bajar $60\ud{dB}$, es según la fórmula de Sabine`,
{f:r`T_{60}=\frac{0,161\,V}{\sum\alpha_iS_i}`},
r`en unidades del SI, con $\alpha_i$ la fracción que absorbe cada superficie. Un aula necesita unos $0,6\ud{s}$ para que se entienda la voz. Una sala de conciertos, alrededor de $2$. En una catedral pasa de $6$, y por eso el canto gregoriano es lento.`]}]},
formulas:[
{n:'Nivel de intensidad',f:r`L=10\log\frac{I}{I_0}`,d:r`$I_0=10^{-12}\ud{W/m^2}$. Con presiones, $20\log\frac{p}{20\ud{\mu Pa}}$.`},
{n:'Velocidad del sonido en un gas',f:r`v=\sqrt{\frac{\gamma RT}{M}}`,d:'Kelvin y kilogramos por mol. No depende de la presión.'},
{n:'Intensidad y presión',f:r`I=\frac{p_0^2}{2\varrho c}`,d:r`$p_0$, amplitud de la variación de presión.`},
{n:'Reverberación de Sabine',f:r`T_{60}=\frac{0,161\,V}{\sum\alpha_iS_i}`,d:r`$V$ en $\mathrm{m^3}$, $S$ en $\mathrm{m^2}$, $T$ en segundos.`}],
ejemplo:{t:'Una máquina ruidosa',p:[
r`Una máquina produce $92\ud{dB}$ a $2,0\ud{m}$ al aire libre. ¿Qué potencia sonora emite? ¿Qué nivel hay a $30\ud{m}$? ¿Y si se ponen cuatro máquinas iguales juntas?`,
{pasos:[
['Intensidad a 2 m',r`$10^{-12}\cdot10^{9,2}=1,58\cdot10^{-3}\ud{W/m^2}$.`],
['Potencia',r`$1,58\cdot10^{-3}\cdot4\pi\cdot2,0^2=0,080\ud{W}$.`],
['A 30 m',r`La distancia es $15$ veces mayor: $20\log15=23,5\ud{dB}$ menos. Quedan $68,5\ud{dB}$.`],
['Cuatro máquinas',r`$10\log4=6,0\ud{dB}$ más: $74,5\ud{dB}$ a $30\ud{m}$.`]]}],
fin:['Ochenta milésimas de vatio bastan para molestar a todo un vecindario. El oído es sensibilísimo. En la práctica el suelo refleja parte del sonido, y si la fuente está apoyada en él hay que contar media esfera y 3 dB más.'],
comprueba:[['exp(9.2*ln(10))*1e-12[W/m^2]*4*pi*(2[m])^2',0.0797,'W'],['92-20*ln(15)/ln(10)',68.48,''],['92-20*ln(15)/ln(10)+10*ln(4)/ln(10)',74.5,''],['sqrt(1.4*8.314[J/mol/K]*293.15[K]/(0.02896[kg/mol]))',343.3,'m/s'],['sqrt(2*1.2[kg/m^3]*343[m/s]*1[W/m^2])',28.7,'Pa']]},
ejercicios:[
{nivel:'base',p:'Ves un relámpago y oyes el trueno 6 s después. ¿A cuántos kilómetros ha caído? v = 340 m/s.',calc:'340[m/s]*6[s]',r:2.04,u:'km',pista:'La luz llega casi al instante.',sol:r`$340\cdot6=2040\ud{m}=2,04\ud{km}$.`},
{nivel:'base',p:'Un sonido pasa de 50 a 80 dB. ¿Por cuánto se ha multiplicado su intensidad?',calc:'10^3',r:1000,u:'',pista:'Un factor de diez por cada 10 dB.',sol:r`Son $30\ud{dB}$, tres factores de diez: $1000$.`},
{nivel:'intermedio',p:'¿Qué nivel, en decibelios, dan juntas dos fuentes de 80 y 84 dB?',calc:'10*ln(exp(8*ln(10))+exp(8.4*ln(10)))/ln(10)',r:85.5,u:'',pista:'Suma intensidades.',sol:r`$10\log(10^8+10^{8,4})=85,5\ud{dB}$.`},
{nivel:'intermedio',p:'¿A qué velocidad va el sonido en el aire a 233 K, la temperatura exterior de un avión de línea? γ = 1,4 y M = 0,029 kg/mol.',calc:'sqrt(1.4*8.314[J/mol/K]*233[K]/(0.029[kg/mol]))',r:306,u:'m/s',pista:'Usa kelvin.',sol:r`$\sqrt{\frac{1,4\cdot8,314\cdot233}{0,029}}=306\ud{m/s}$.`},
{nivel:'carrera',p:r`¿Qué amplitud de presión, en pascales, tiene un sonido de 100 dB en el aire? $\varrho c=415\ud{Pa\,s/m}$.`,calc:'sqrt(2*415[Pa*s/m]*0.01[W/m^2])',r:2.88,u:'Pa',pista:r`$I=0,01\ud{W/m^2}$.`,sol:r`$\sqrt{2\cdot415\cdot0,01}=2,88\ud{Pa}$. La atmósfera hace $101\,325$.`},
{nivel:'carrera',p:r`Un aula de 200 m³ tiene $\sum\alpha S=20\ud{m^2}$. ¿Cuántos metros cuadrados de absorción hay que añadir para que $T_{60}$ baje a 0,7 s?`,calc:'(0.161*200/0.7-20)*1[m^2]',r:26,u:'m^2',pista:'Despeja la absorción total en la fórmula de Sabine.',sol:r`$\frac{0,161\cdot200}{0,7}=46,0$. Faltan $26,0\ud{m^2}$ de absorción total.`}],
errores:[
['Sumar decibelios','60 dB y 60 dB son 63 dB. Se suman las intensidades.'],
['Creer que 0 dB es silencio absoluto','Es el límite del oído. Hay niveles negativos: las cámaras anecoicas llegan a −20 dB.'],
['Pensar que el sonido va más rápido en el aire comprimido','A igual temperatura va igual. Cuenta la temperatura, no la presión.']],
test:[
['base','¿Por qué no se oye nada en el espacio?',['Hace demasiado frío','No hay materia que vibre','Los sonidos son demasiado agudos'],1,'El sonido necesita un medio.'],
['base','¿Dónde va más deprisa el sonido?',['En el aire','En el agua','En el acero'],2,'Es mucho más rígido.'],
['base','Dos altavoces dan 60 dB cada uno. ¿Cuánto dan juntos?',['63 dB','120 dB','60 dB'],0,'El doble de intensidad son 3 dB.'],
['intermedio','¿Qué ocurre con el nivel al duplicar la distancia al aire libre?',['Baja 3 dB','Baja 6 dB','Se reduce a la mitad'],1,'La cuarta parte de intensidad.'],
['intermedio','Al respirar helio, ¿qué cambia en la voz?',['El timbre','La frecuencia de las cuerdas vocales','La velocidad a la que se habla'],0,'Las resonancias de la garganta suben.'],
['intermedio','¿Hacia dónde se curva el sonido?',['Hacia el aire más caliente','Siempre hacia arriba','Hacia el aire más frío'],2,'Hacia donde va más despacio.'],
['carrera','¿Qué relación hay entre presión y velocidad del aire en una onda plana?',['Van en fase','Están desfasadas un cuarto de ciclo','No tienen relación entre sí'],0,r`$p'=\varrho c\,u$.`],
['carrera','¿Para qué sirven los huesecillos del oído?',['Para proteger el tímpano del frío','Para distinguir unas frecuencias de otras','Para aumentar la presión'],2,'Adaptan el aire al líquido interior.'],
['carrera','Una sala tiene mucha reverberación. ¿Cómo se reduce?',['Con paredes más duras','Con materiales absorbentes','Con un techo más alto'],1,r`Aumenta $\sum\alpha S$.`]],
resumen:['El sonido es una onda de presión, longitudinal en los fluidos.',r`En un gas va a $\sqrt{\gamma RT/M}$, y depende de la temperatura.`,'Cada 10 dB más es diez veces más intensidad. El doble, 3 dB.','Los niveles no se suman, se suman las intensidades.'],
fuentes:[['OpenStax · Física universitaria, 17.2 Velocidad del sonido',OS+'17-2-velocidad-del-sonido'],['OpenStax · Física universitaria, 17.3 Intensidad del sonido',OS+'17-3-intensidad-del-sonido'],['Wikipedia · Decibelio',wiki('Decibelio')]]
})

ampliar('F09.10',{
minutos:50,
pregunta:'¿Por qué cambia el tono de una ambulancia justo al pasar a tu lado?',
clave:r`Al acercarse, cada cresta sale un poco más cerca de ti que la anterior y llegan más juntas: suena más agudo. Al alejarse, llegan más separadas. Es el **efecto Doppler**. Si la fuente va más rápido que la onda, las crestas se amontonan en un cono y llegan todas a la vez, con un estampido.`,
objetivos:['Calcular la frecuencia percibida con fuente u observador en movimiento.','Aplicarlo a radares y ecografías.','Calcular el ángulo del cono de Mach.','Distinguir el Doppler del sonido y el de la luz.'],
requiere:['F09.09','F02.10'],
abre:['F12.02','F16.08'],
matematicas:[
{t:'Dividir por algo menor que uno',p:[
r`$\frac{1}{1-x}$ es mayor que $1$ si $x$ es positivo. Con $x=0,1$ vale $1,11$, y con $x=0,9$, $10$. Para valores pequeños, $\frac{1}{1-x}\approx1+x$. Por eso, a poca velocidad, da casi igual quién se mueva.`]},
{nivel:'intermedio',t:'El seno de un ángulo de choque',p:[
r`En un triángulo rectángulo, el seno es el cateto opuesto entre la hipotenusa. En el cono de Mach, el cateto es lo que ha avanzado la onda, $ct$, y la hipotenusa, lo que ha avanzado el avión, $vt$.`]}],
niveles:{
base:[
{t:'Crestas apretadas',p:[
'Imagina que lanzas una pelota cada segundo a un amigo. Si estáis quietos, le llega una por segundo. Si caminas hacia él mientras lanzas, cada pelota tiene menos camino que la anterior y le llegan más seguidas. Si te alejas, más separadas.',
'Con el sonido pasa igual. La ambulancia emite siempre la misma nota. Para el conductor nunca cambia. Tú la oyes más aguda cuando viene y más grave cuando se va.',
{figura:esquema({alto:250,titulo:'Frentes de onda de una fuente que se mueve hacia la derecha',piezas:[
...[1,2,3,4].map(i=>['circulo',300-i*17,125,i*26,{color:'var(--c1)'}]),
['circulo',300,125,5,{color:'var(--c2)',relleno:'var(--c2)'}],['flecha',306,125,350,125,'',{color:'var(--c2)'}],
['texto',455,130,'más agudo',{ancla:'middle'}],['texto',70,130,'más grave',{ancla:'middle'}]]}),pie:'Cada círculo se emitió desde un sitio distinto. Delante están apretados y detrás, separados.'}]},
{t:'Para qué sirve',p:[
{lista:['Los **radares** de tráfico envían ondas y miden cuánto cambia la frecuencia del eco.','Una **ecografía Doppler** muestra la velocidad de la sangre.','Los **murciélagos** saben así si la polilla se acerca o huye.','La luz de las galaxias lejanas llega más roja de lo que salió. Se alejan de nosotros. Es la primera prueba de que el universo se expande.']},
'Un avión que supera la velocidad del sonido va por delante de sus propias ondas. Se amontonan en un cono, y cuando el cono pasa por donde estás se oye un estampido. No ocurre solo al «romper la barrera»: el avión lo va arrastrando durante todo el vuelo supersónico.']}],
intermedio:[
{t:'La fórmula',p:[
r`Con $c$ la velocidad del sonido, $v_o$ la del observador y $v_f$ la de la fuente, medidas respecto al **aire**:`,
{f:r`f'=f\,\frac{c\pm v_o}{c\mp v_f}`},
r`Los signos de arriba son para acercarse. No hay que memorizarlos: si se acercan, la frecuencia tiene que salir mayor.`,
r`Las dos causas son distintas. Si se mueve la **fuente**, cambia la longitud de onda en el aire, $\lambda'=\frac{c-v_f}{f}$. Si se mueve el **observador**, la longitud de onda es la misma y se cruza con más crestas por segundo. A $0,5c$, la fuente que se acerca duplica la frecuencia, y el observador solo la multiplica por $1,5$.`]},
{t:'El eco',p:[
r`En un radar o una ecografía el efecto ocurre dos veces. El objeto recibe una frecuencia cambiada y la devuelve moviéndose. Si $v\ll c$,`,
{f:r`\frac{\Delta f}{f}\approx\frac{2v\cos\theta}{c}`},
r`con $\theta$ el ángulo entre el haz y la velocidad. De lado, a $90^\circ$, no se mide nada. Un radar de $24\ud{GHz}$ que apunta a un coche a $120\ud{km/h}$ recibe un eco desplazado $5,3\ud{kHz}$. Es una parte en cinco millones, y se mide mezclando el eco con la onda original y contando las pulsaciones.`]},
{t:'Más rápido que el sonido',p:[
r`Si $v>c$, los frentes forman un cono con un ángulo`,
{f:r`\sen\theta=\frac cv=\frac{1}{\mathrm{Ma}}`},
r`El cociente $\mathrm{Ma}=\frac vc$ es el **número de Mach**. A Mach $2$, el cono tiene $30^\circ$ a cada lado. Un avión a $12\ud{km}$ de altura ya ha pasado de largo unos $20\ud{km}$ cuando oyes el estampido. La estela en V de un barco es algo parecido, y también el chasquido de un látigo, cuya punta supera la velocidad del sonido.`]}],
carrera:[
{t:'En cualquier dirección',p:[
r`Lo que cuenta es la componente de la velocidad en la línea que une los dos en el momento de la **emisión**. Una fuente que pasa a una distancia $d$ da`,
{f:r`f'=\frac{f}{1-\frac{v}{c}\cos\theta}`},
{figura:grafica({x:[-3,3],y:[380,520],ejeX:'tiempo (s)',ejeY:'frecuencia que se oye (Hz)',titulo:'Tono de una sirena de 440 Hz al pasar, a dos distancias',series:[2,20].map(d=>({puntos:Array.from({length:301},(_,i)=>-3.3+i*.022).map(t=>{const x=-25*t,R=Math.hypot(x,d);return [t+R/343,440/(1-25*x/R/343)]}).filter(p=>Math.abs(p[0])<=3),nombre:'pasa a '+d+' m'}))}),pie:'Una sirena de 440 Hz a 90 km/h. Cuanto más cerca pasa, más brusco es el cambio.'},
r`Mientras se acerca, el tono **no** sube. Al contrario, es casi constante, y va bajando cuando pasa. Lo que aumenta es el volumen, y a menudo se confunden las dos cosas.`]},
{t:'Con la luz es distinto',p:[
r`La luz no tiene un medio respecto al que medir las velocidades. Solo cuenta la velocidad relativa, y hay que añadir la dilatación del tiempo. Para una fuente que se aleja en línea recta,`,
{f:r`f'=f\sqrt{\frac{1-\beta}{1+\beta}}\qquad\beta=\frac vc`},
r`A velocidades pequeñas las dos fórmulas coinciden, $\frac{\Delta f}{f}\approx-\beta$. A diferencia del sonido, hay efecto también de lado, por la dilatación temporal ([[F12.02]]). Midiendo variaciones de $\frac{\Delta\lambda}{\lambda}\sim10^{-9}$ en la luz de una estrella se detecta el vaivén que le causa un planeta: unos centímetros o metros por segundo.`]},
{t:'Ondas de choque',p:[
r`En un sonido fuerte, las zonas comprimidas están más calientes y avanzan algo más deprisa que las demás. La cresta alcanza al valle y el frente se hace cada vez más abrupto. En una **onda de choque** la presión, la densidad y la temperatura saltan en una distancia de pocas moléculas. La conservación de la masa, el momento y la energía a los dos lados da las relaciones de Rankine-Hugoniot. Para la presión,`,
{f:r`\frac{p_2}{p_1}=1+\frac{2\gamma}{\gamma+1}\left(\mathrm{Ma}^2-1\right)`},
r`En un choque la entropía aumenta, y por eso solo existen los que comprimen. El principio de superposición no se cumple: dos ondas de choque sí se afectan al cruzarse.`,
r`Una partícula cargada puede ir más rápido que la luz **en el agua**, que es de $0,75c$. Emite un cono de luz azulada, la radiación de **Cherenkov**, con $\cos\theta=\frac{1}{n\beta}$ para la dirección de la luz. Es el brillo de las piscinas de los reactores, y la herramienta con la que se detectan neutrinos.`]}]},
formulas:[
{n:'Efecto Doppler del sonido',f:r`f'=f\,\frac{c\pm v_o}{c\mp v_f}`,d:'Signos de arriba al acercarse. Velocidades respecto al aire.'},
{n:'Doppler de un eco',f:r`\frac{\Delta f}{f}\approx\frac{2v\cos\theta}{c}`,d:r`Para $v\ll c$. Vale para radar y ultrasonidos.`},
{n:'Cono de Mach',f:r`\sen\theta=\frac cv=\frac{1}{\mathrm{Ma}}`,d:r`Solo si $v>c$. $\theta$, semiángulo del cono.`},
{n:'Doppler de la luz',f:r`f'=f\sqrt{\frac{1-\beta}{1+\beta}}`,d:r`Alejamiento en línea recta. Al acercarse se cambia el signo de $\beta$.`}],
ejemplo:{t:'Una ambulancia que pasa',p:[
r`Una ambulancia va a $90\ud{km/h}$ con una sirena de $700\ud{Hz}$. ¿Qué frecuencia oyes al acercarse y al alejarse, si estás quieto? ¿Y si vas detrás de ella, en el mismo sentido, a $50\ud{km/h}$? $c=343\ud{m/s}$.`,
{pasos:[
['Velocidades',r`$25\ud{m/s}$ y $13,9\ud{m/s}$.`],
['Se acerca',r`$700\cdot\frac{343}{343-25}=755\ud{Hz}$.`],
['Se aleja',r`$700\cdot\frac{343}{343+25}=652\ud{Hz}$.`],
['Salto al pasar',r`$\frac{755}{652}=1,157$, algo más de dos semitonos.`],
['Vas detrás',r`Tú te acercas y ella se aleja: $700\cdot\frac{343+13,9}{343+25}=679\ud{Hz}$.`]]}],
fin:['Con el salto al pasar se puede calcular la velocidad de un coche solo con un grabador, sin saber la frecuencia real de su motor.'],
comprueba:[['700[Hz]*343[m/s]/(343[m/s]-90[km/h])',755,'Hz'],['700[Hz]*343[m/s]/(343[m/s]+90[km/h])',652.4,'Hz'],['700[Hz]*(343[m/s]+50[km/h])/(343[m/s]+90[km/h])',678.9,'Hz'],['2*120[km/h]/(2.998e8[m/s])*24[GHz]',5.34,'kHz'],['12*ln(368/318)/ln(2)',2.53,''],['12[km]*sqrt(2^2-1)',20.8,'km']]},
ejercicios:[
{nivel:'base',p:'Un tren se acerca a 34 m/s y silba a 450 Hz. ¿Qué frecuencia oyes? c = 340 m/s.',calc:'450[Hz]*340/(340-34)',r:500,u:'Hz',pista:'Se acerca: tiene que salir mayor.',sol:r`$450\cdot\frac{340}{306}=500\ud{Hz}$.`},
{nivel:'base',p:'Un avión va a 510 m/s donde el sonido va a 300 m/s. ¿Cuál es su número de Mach?',calc:'510/300',r:1.7,u:'',pista:'Divide.',sol:r`$\frac{510}{300}=1,7$.`},
{nivel:'intermedio',p:'¿Qué semiángulo tiene el cono de una bala a 800 m/s en aire donde el sonido va a 343 m/s?',calc:'asen(343/800)',r:25.4,u:'°',pista:r`$\sen\theta=\frac cv$.`,sol:r`$\arcsen0,4288=25,4^\circ$.`},
{nivel:'intermedio',p:'Una ecografía de 5 MHz mide un desplazamiento de 2 kHz, con el haz a 60° de la arteria. ¿A qué velocidad va la sangre? c = 1540 m/s. En cm/s.',calc:'2[kHz]*1540[m/s]/(2*5[MHz]*cos(60[°]))',r:61.6,u:'cm/s',pista:r`Despeja $v$ en la fórmula del eco.`,sol:r`$\frac{2000\cdot1540}{2\cdot5\cdot10^6\cdot0,5}=0,616\ud{m/s}=61,6\ud{cm/s}$.`},
{nivel:'carrera',p:'Una línea del hidrógeno de 656,3 nm se observa a 721,9 nm en una galaxia. ¿Con qué β se aleja, si se interpreta como un Doppler en línea recta?',calc:'((721.9/656.3)^2-1)/((721.9/656.3)^2+1)',r:0.095,u:'',pista:r`$\left(\frac{\lambda'}{\lambda}\right)^2=\frac{1+\beta}{1-\beta}$.`,sol:r`El cociente al cuadrado es $1,210$. $\beta=\frac{0,210}{2,210}=0,095$.`},
{nivel:'carrera',p:'¿Por cuánto multiplica la presión del aire una onda de choque frontal a Mach 2? γ = 1,4.',calc:'1+2.8/2.4*(2^2-1)',r:4.5,u:'',pista:'Sustituye en la relación de Rankine-Hugoniot.',sol:r`$1+1,167\cdot3=4,5$.`}],
errores:[
['Decir que el tono sube mientras la ambulancia se acerca','Es casi constante y más alto que el real. Lo que sube es el volumen.'],
['Creer que el estampido ocurre solo al superar Mach 1','El cono acompaña al avión todo el tiempo que va más rápido que el sonido.'],
['Usar la fórmula del sonido con la luz','En la luz solo cuenta la velocidad relativa y hay que incluir la dilatación del tiempo.']],
test:[
['base','¿Cómo se oye una sirena que se aleja?',['Más aguda','Más grave','Igual, pero más baja de volumen'],1,'Las crestas llegan más separadas.'],
['base','¿Qué oye el conductor de la ambulancia?',['Un tono que sube y baja','Un tono más agudo que el de la calle','Siempre el mismo tono'],2,'Se mueve con la fuente.'],
['base','¿Qué indica la luz enrojecida de las galaxias lejanas?',['Que se alejan','Que están muy frías','Que están formadas por estrellas viejas'],0,'Sus ondas llegan estiradas.'],
['intermedio','¿Qué cambia en el aire cuando se mueve la fuente?',['La velocidad del sonido','La longitud de onda','La temperatura'],1,'Las crestas salen más juntas por delante.'],
['intermedio','Un radar apunta perpendicular a la carretera. ¿Qué mide?',['Nada','La velocidad correcta','El doble de la velocidad'],0,r`$\cos90^\circ=0$.`],
['intermedio','Un avión acelera de Mach 1,5 a Mach 3. ¿Qué hace el cono?',['Se abre','Desaparece','Se cierra'],2,r`$\sen\theta=\frac{1}{\mathrm{Ma}}$.`],
['carrera','¿Por qué hay Doppler transversal en la luz y no en el sonido?',['Por la dilatación del tiempo','Porque la luz es transversal','Porque la luz tiene mucha más frecuencia'],0,'El reloj de la fuente va más lento.'],
['carrera','¿Por qué se hace abrupto el frente de un sonido muy fuerte?',['Se absorben las frecuencias bajas','La cresta va más rápido que el valle','El aire se enfría en la cresta'],1,'Está más caliente.'],
['carrera','¿Cuándo emite luz de Cherenkov una partícula cargada?',['Cuando supera la velocidad de la luz en el vacío','Cuando se detiene de golpe en un sólido','Cuando va más rápido que la luz en ese medio'],2,'Es el equivalente luminoso del cono de Mach.']],
resumen:['Si la fuente y el observador se acercan, la frecuencia aumenta. Si se alejan, disminuye.',r`En un eco el efecto se duplica: $\frac{\Delta f}{f}\approx\frac{2v}{c}$.`,r`Por encima de la velocidad del sonido se forma un cono, con $\sen\theta=\frac{1}{\mathrm{Ma}}$.`,'En la luz solo cuenta la velocidad relativa.'],
fuentes:[['OpenStax · Física universitaria, 17.7 El efecto Doppler',OS+'17-7-el-efecto-doppler'],['OpenStax · Física universitaria, 17.8 Ondas expansivas',OS+'17-8-ondas-expansivas'],['Wikipedia · Onda de choque',wiki('Onda_de_choque')]]
})
