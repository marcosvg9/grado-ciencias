// Bloque F08 · Física estadística
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-2/pages/'
const TONG='https://www.damtp.cam.ac.uk/user/tong/statphys/statmechhtml/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t

ampliar('F08.01',{
minutos:45,
pregunta:'¿Qué empuja las paredes de un globo?',
clave:r`Un bombardeo. Cada centímetro cuadrado de goma recibe unos $10^{23}$ golpes de moléculas **por segundo**. Son tantos y tan pequeños que se notan como un empuje continuo: la **presión**. Y la **temperatura** mide la energía media con que se mueven esas moléculas. Dos ideas de Newton y un poco de contar explican el gas ideal.`,
objetivos:['Explicar la presión con choques moleculares.','Relacionar temperatura y energía cinética media.','Calcular velocidades moleculares.','Estimar el recorrido libre medio.'],
requiere:['F07.02','F03.06'],
abre:['F08.02','F08.06','F08.10'],
matematicas:[
{t:'Media de los cuadrados',p:[
r`Las velocidades $3$, $4$ y $5$ tienen media $4$. Sus cuadrados, $9$, $16$ y $25$, tienen media $16,7$, cuya raíz es $4,08$. Es la **media cuadrática**, siempre algo mayor que la media. Es la que importa aquí, porque la energía va con el cuadrado.`]},
{nivel:'intermedio',t:'Repartir entre tres direcciones',p:[
r`$v^2=v_x^2+v_y^2+v_z^2$. Si ninguna dirección es especial, las tres medias son iguales, y $\langle v_x^2\rangle=\frac13\langle v^2\rangle$. Los ángulos $\langle\;\rangle$ indican media.`]}],
niveles:{
base:[
{t:'Un enjambre de bolas',p:[
'El aire de tu habitación es casi todo vacío. Las moléculas ocupan una milésima del espacio y vuelan en línea recta hasta que chocan unas con otras o con las paredes. Van a unos **500 metros por segundo**, más deprisa que un avión de pasajeros.',
{lista:['**Más moléculas** en el mismo sitio, más golpes: más presión. Es lo que haces al inflar una rueda.','**Menos espacio**, tardan menos en volver a la pared: más presión.','**Más temperatura**, golpes más fuertes y más frecuentes: más presión. Por eso no se tira un aerosol al fuego.']},
'Si van tan deprisa, ¿por qué el olor de un café tarda en llegar? Porque cada molécula choca miles de millones de veces por segundo y cambia de dirección. Avanza a trompicones, como quien cruza una plaza llena de gente.']},
{t:'Qué es la temperatura',p:[
'Calentar un gas es hacer que sus moléculas se muevan más deprisa. La temperatura en **kelvin** es proporcional a la energía media de cada molécula. A 600 K es el doble que a 300 K.',
'A la misma temperatura, todas las clases de molécula tienen la **misma energía media**. Por tanto, las ligeras van más deprisa. El hidrógeno y el helio son tan ligeros que algunas de sus moléculas superan la velocidad de escape de la Tierra, y a lo largo de los siglos se han ido perdiendo en el espacio. Júpiter, más frío y con más gravedad, los conserva.',
'Y hay un límite por abajo. Cuando ya no se puede quitar más energía, se ha llegado al **cero absoluto**, a −273,15 °C.']}],
intermedio:[
{t:'De los choques a la presión',p:[
r`Una molécula de masa $m$ rebota entre dos paredes separadas $L$. En cada choque con una de ellas cambia su momento en $2mv_x$, y vuelve cada $\frac{2L}{v_x}$ segundos. Su fuerza media es $\frac{mv_x^2}{L}$. Con $N$ moléculas y una pared de área $A$, con $V=AL$,`,
{f:r`p=\frac{N}{V}\,m\langle v_x^2\rangle=\frac13\,\frac NV\,m\langle v^2\rangle`},
r`Se compara con el gas ideal, $pV=Nk_BT$, y sale qué es la temperatura:`,
{f:r`\left\langle\tfrac12mv^2\right\rangle=\tfrac32k_BT\qquad\qquad v_{\text{rms}}=\sqrt{\frac{3k_BT}{m}}=\sqrt{\frac{3RT}{M}}`},
r`$k_B=1,381\cdot10^{-23}\ud{J/K}$ es la constante de **Boltzmann**, y $R=N_Ak_B$. A $300\ud{K}$, cada molécula tiene $6,2\cdot10^{-21}\ud{J}$. La energía interna de un gas de átomos sueltos es $U=\frac32nRT$.`,
{tabla:{cab:['Gas a 300 K','Masa molar (g/mol)','Velocidad cuadrática media (m/s)'],filas:[['Hidrógeno','2,016','1930'],['Helio','4,003','1370'],['Vapor de agua','18,02','644'],['Nitrógeno','28,01','517'],['Oxígeno','32,00','484'],['Dióxido de carbono','44,01','412']]}}]},
{t:'El recorrido libre medio',p:[
r`Una molécula de diámetro $d$ choca con cualquier otra cuyo centro pase a menos de $d$. Barre un tubo de sección $\pi d^2$. La distancia media entre choques es`,
{f:r`\lambda=\frac{1}{\sqrt2\,\pi d^2\,n}=\frac{k_BT}{\sqrt2\,\pi d^2\,p}`},
r`con $n$ moléculas por metro cúbico. El $\sqrt2$ aparece porque las demás también se mueven. En el aire son unas $70$ milmillonésimas de metro, doscientas veces el tamaño de una molécula. En un buen vacío de laboratorio pueden ser kilómetros, y las moléculas chocan solo con las paredes.`]}],
carrera:[
{t:'El flujo de moléculas',p:[
r`Por cada metro cuadrado de pared chocan por segundo`,
{f:r`\Phi=\tfrac14\,n\,\langle v\rangle=\frac{p}{\sqrt{2\pi mk_BT}}`},
r`El $\frac14$ sale de promediar sobre las direcciones: $\langle v\cos\theta\rangle$ en medio espacio. Si en la pared hay un agujero menor que $\lambda$, el gas escapa a ese ritmo. Es la **efusión**, y va como $\frac{1}{\sqrt m}$ (ley de Graham). Con esa diferencia mínima, repetida miles de veces, se enriqueció el primer uranio: el hexafluoruro con uranio-$235$ se filtra un $0,4\ud{\%}$ más deprisa.`]},
{t:'Transporte',p:[
r`Las moléculas llevan consigo energía, momento y su propia identidad de un sitio a otro, a saltos de longitud $\lambda$. Un argumento sencillo da`,
{f:r`D\approx\tfrac13\lambda\langle v\rangle\qquad\eta\approx\tfrac13\,\varrho\,\lambda\langle v\rangle\qquad\kappa\approx\tfrac13\,\frac{C_V}{V}\,\lambda\langle v\rangle`},
r`para la difusión, la viscosidad y la conductividad térmica. Como $\lambda\propto\frac1n$, la viscosidad **no depende de la presión**. Maxwell no se lo creía cuando lo dedujo en $1860$. Lo midió él mismo, con su mujer, Katherine, y era cierto. Además crece con la temperatura, al revés que en los líquidos. Solo en un vacío alto, cuando $\lambda$ supera el tamaño del recipiente, cae: así aísla un termo.`]},
{t:'Hipótesis y límites',p:[
r`El modelo supone moléculas puntuales, sin fuerzas salvo al chocar, y velocidades sin correlación antes de cada choque. Esta última, el **caos molecular** de Boltzmann, parece inocente. Pero introduce una dirección en el tiempo: de ahí sale que la entropía crece, aunque las leyes de los choques son las mismas hacia delante y hacia atrás ([[F08.03]]).`,
r`El **teorema del virial** lo generaliza. Para fuerzas cualesquiera, $pV=Nk_BT+\frac13\left\langle\sum\vec r_i\cdot\vec F_i\right\rangle$, y de ahí salen las correcciones de los gases reales ([[F07.11]]). A muy baja temperatura o mucha densidad, las ondas cuánticas de las moléculas se solapan y este modelo deja de servir ([[F08.08]]).`]}]},
formulas:[
{n:'Presión',f:r`p=\frac13\,\frac NV\,m\langle v^2\rangle`,d:'Gas ideal de moléculas de masa $m$.'},
{n:'Temperatura',f:r`\left\langle\tfrac12mv^2\right\rangle=\tfrac32k_BT`,d:r`$k_B=1,381\cdot10^{-23}\ud{J/K}$.`},
{n:'Velocidad cuadrática media',f:r`v_{\text{rms}}=\sqrt{\frac{3RT}{M}}`,d:r`$M$, masa molar en $\mathrm{kg/mol}$.`},
{n:'Recorrido libre medio',f:r`\lambda=\frac{k_BT}{\sqrt2\,\pi d^2\,p}`,d:r`$d$, diámetro molecular.`},
{n:'Choques por área y tiempo',f:r`\Phi=\tfrac14n\langle v\rangle`,d:r`$n$, moléculas por volumen.`}],
ejemplo:{t:'El aire de tu habitación',p:[
r`Aire a $300\ud{K}$ y $1,013\cdot10^5\ud{Pa}$. Trátalo como nitrógeno, con $d=0,37\ud{nm}$. ¿Cuántas moléculas hay en un centímetro cúbico? ¿A qué velocidad van? ¿Qué distancia recorren entre choques y cuántos tienen por segundo?`,
{pasos:[
['Densidad',r`$n=\frac{p}{k_BT}=\frac{1,013\cdot10^5}{4,14\cdot10^{-21}}=2,45\cdot10^{25}\ud{m^{-3}}$, $2,4\cdot10^{19}$ por centímetro cúbico.`],
['Velocidad',r`$v_{\text{rms}}=\sqrt{\frac{3\cdot8,314\cdot300}{0,02801}}=517\ud{m/s}$. La media es un $8\ud{\%}$ menor, $476\ud{m/s}$.`],
['Recorrido',r`$\lambda=\frac{4,14\cdot10^{-21}}{\sqrt2\,\pi\,(3,7\cdot10^{-10})^2\cdot1,013\cdot10^5}=67\ud{nm}$.`],
['Choques',r`$\frac{476}{67\cdot10^{-9}}=7,1\cdot10^9$ por segundo.`],
['Separación media',r`$n^{-1/3}=3,4\ud{nm}$, nueve veces su tamaño.`]]}],
fin:['Tres longitudes en orden: la molécula, 0,4 nm; la distancia a la vecina, 3 nm; el camino entre choques, 70 nm. Un gas es ideal mientras estén bien separadas.'],
comprueba:[['1.013e5[Pa]/(1.381e-23[J/K]*300[K])/1e25',2.445,'1/m^3'],['sqrt(3*8.314[J/mol/K]*300[K]/(0.02801[kg/mol]))',516.9,'m/s'],['sqrt(8*8.314[J/mol/K]*300[K]/(pi*0.02801[kg/mol]))',476.2,'m/s'],['1.381e-23[J/K]*300[K]/(sqrt(2)*pi*(0.37[nm])^2*1.013e5[Pa])',67.2,'nm'],['476.2[m/s]/(67.2[nm])/1e9',7.086,'1/s'],['sqrt(352.02/349.03)',1.00427,'']]},
ejercicios:[
{nivel:'base',p:'Un gas pasa de 300 K a 450 K en un bote cerrado. La presión era de 2 atm. ¿Cuánto vale ahora, en atmósferas?',calc:'2[atm]*450/300',r:3,u:'atm',pista:'Es proporcional a los kelvin.',sol:r`$2\cdot\frac{450}{300}=3\ud{atm}$.`},
{nivel:'base',p:'Las moléculas de un gas van a 400 m/s de media cuadrática. ¿A qué velocidad irán si se cuadruplica la temperatura en kelvin?',calc:'400[m/s]*sqrt(4)',r:800,u:'m/s',pista:'La energía se cuadruplica, y va con el cuadrado de la velocidad.',sol:r`$400\cdot2=800\ud{m/s}$.`},
{nivel:'intermedio',p:'¿Qué velocidad cuadrática media tienen los átomos de argón, de 39,95 g/mol, a 20 °C?',calc:'sqrt(3*8.314[J/mol/K]*293.15[K]/(0.03995[kg/mol]))',r:428,u:'m/s',pista:r`$\sqrt{\frac{3RT}{M}}$.`,sol:r`$\sqrt{\frac{3\cdot8,314\cdot293}{0,03995}}=428\ud{m/s}$.`},
{nivel:'intermedio',p:'¿Cuánta energía cinética tienen en total las moléculas de 2 moles de helio a 300 K, en kilojulios?',calc:'1.5*2[mol]*8.314[J/mol/K]*300[K]',r:7.48,u:'kJ',pista:r`$\frac32nRT$.`,sol:r`$1,5\cdot2\cdot8,314\cdot300=7480\ud{J}=7,48\ud{kJ}$.`},
{nivel:'carrera',p:'En una cámara de ultra alto vacío hay 10⁻⁸ Pa a 300 K. ¿Cuál es el recorrido libre medio del nitrógeno, en kilómetros?',calc:'1.381e-23[J/K]*300[K]/(sqrt(2)*pi*(0.37[nm])^2*1e-8[Pa])',r:681,u:'km',pista:r`$\frac{k_BT}{\sqrt2\pi d^2p}$.`,sol:r`$\frac{4,14\cdot10^{-21}}{6,08\cdot10^{-19}\cdot10^{-8}}=6,81\cdot10^5\ud{m}=681\ud{km}$.`},
{nivel:'carrera',p:'¿Cuántas veces más deprisa sale por un agujerito el helio (4,003 g/mol) que el nitrógeno (28,01 g/mol)?',calc:'sqrt(28.01/4.003)',r:2.65,u:'',pista:'Ley de Graham.',sol:r`$\sqrt{\frac{28,01}{4,003}}=2,65$. Por eso los globos de helio se desinflan antes.`}],
errores:[
['Usar grados Celsius','La energía media es proporcional a los kelvin.'],
['Creer que todas las moléculas van a la misma velocidad','Hay de todo. La fórmula da una media.'],
['Pensar que las moléculas pesadas golpean más fuerte y hacen más presión','Van más despacio. A igual temperatura y densidad de moléculas, la presión es la misma.']],
test:[
['base','¿Qué es la presión de un gas?',['El peso de sus moléculas','El resultado de los golpes de sus moléculas','La fuerza con que se repelen'],1,'Cada choque empuja un poco.'],
['base','¿Qué moléculas van más deprisa a la misma temperatura?',['Las más ligeras','Las más pesadas','Todas igual'],0,'La energía media es la misma.'],
['base','¿Por qué tarda en llegar el olor del café?',['Porque las moléculas van muy despacio','Porque pesan mucho','Porque chocan y cambian de dirección'],2,'Avanzan a trompicones.'],
['intermedio','¿Qué mide la temperatura de un gas ideal?',['Su energía total','La energía cinética media de sus moléculas','El número de choques'],1,r`$\frac32k_BT$.`],
['intermedio','Reduces la presión a la mitad sin cambiar la temperatura. ¿Qué le pasa al recorrido libre medio?',['Se reduce a la mitad','No cambia','Se duplica'],2,'Hay la mitad de obstáculos.'],
['intermedio',r`¿Por qué aparece el factor $\frac13$ en la presión?`,['Por las tres direcciones del espacio','Por los tres tipos de choque','Por la forma del recipiente'],0,r`$\langle v_x^2\rangle=\frac13\langle v^2\rangle$.`],
['carrera','¿Cómo depende la viscosidad de un gas de su presión?',['Es proporcional','Apenas depende','Es inversamente proporcional'],1,'Más moléculas, pero con saltos más cortos.'],
['carrera','¿De qué se aprovecha la separación de isótopos por efusión?',['De su distinta carga','De su distinto color','De su distinta masa'],2,r`El ritmo va como $\frac{1}{\sqrt m}$.`],
['carrera','¿Qué hipótesis mete una dirección en el tiempo?',['El caos molecular','Que las moléculas son puntuales','Que los choques son elásticos'],0,'Velocidades sin correlación antes de chocar, pero no después.']],
resumen:['La presión es el efecto de un número enorme de choques.',r`La temperatura mide la energía cinética media: $\frac32k_BT$ por molécula.`,r`$v_{\text{rms}}=\sqrt{\frac{3RT}{M}}$: las ligeras van más deprisa.`,'Entre choque y choque, una molécula de aire recorre unas 70 milmillonésimas de metro.'],
fuentes:[['OpenStax · Física universitaria, 2.1 Modelo molecular de un gas ideal',OS+'2-1-modelo-molecular-de-un-gas-ideal'],['OpenStax · Física universitaria, 2.2 Presión, temperatura y velocidad media cuadrática',OS+'2-2-presion-temperatura-y-velocidad-media-cuadratica-rms'],['Wikipedia · Teoría cinética de los gases',wiki('Teor%C3%ADa_cin%C3%A9tica_de_los_gases')],['Wikipedia · Camino libre medio',wiki('Camino_libre_medio')]]
})

ampliar('F08.02',{
minutos:45,
pregunta:'¿Por qué se seca la ropa si el agua hierve a 100 grados?',
clave:r`Porque no todas las moléculas van igual de deprisa. A $20\ud{^\circ C}$, la mayoría del agua va a velocidades corrientes, pero unas pocas van tan rápidas que se escapan. La curva que dice cuántas hay de cada velocidad es la de **Maxwell-Boltzmann**. Su cola, esas pocas muy veloces, gobierna la evaporación, las reacciones químicas y el brillo del Sol.`,
objetivos:['Leer la curva de velocidades.','Calcular las velocidades más probable, media y cuadrática media.','Usar el factor de Boltzmann.','Deducir la distribución de Maxwell.'],
requiere:['F08.01'],
abre:['F08.05','Q06.05','F16.03'],
matematicas:[
{t:'Una curva que cuenta',p:[
r`En una curva de distribución, la altura no dice cuántas moléculas hay a una velocidad **exacta**. Las que hay **entre** dos velocidades son el **área** bajo la curva entre ellas. El área total es $1$: todas.`]},
{nivel:'intermedio',t:'La exponencial que cae',p:[
r`$e^{-x}$ vale $1$ en $0$, $0,37$ en $1$, $0,05$ en $3$ y $0,00005$ en $10$. Multiplicar por $10$ la energía no divide por $10$ las moléculas que la tienen, sino por miles.`]},
{nivel:'carrera',t:'Integrales de Gauss',p:[
r`$\int_{-\infty}^{\infty}e^{-ax^2}\dd x=\sqrt{\frac\pi a}$. Derivando respecto a $a$, $\int_{-\infty}^{\infty}x^2e^{-ax^2}\dd x=\frac12\sqrt{\frac{\pi}{a^3}}$. Con esas dos sale casi toda la teoría cinética.`]}],
niveles:{
base:[
{t:'Ni todas iguales ni cualquiera',p:[
'Cuando dos moléculas chocan, una suele salir más deprisa y otra más despacio. Con miles de millones de choques por segundo, las velocidades se reparten siempre de la misma manera. Nadie lo organiza.',
{figura:(()=>{
  // Distribución de Maxwell del nitrógeno, por cada 100 m/s y en %.
  const f=T=>v=>{const a=.02801/(2*8.314*T);return 1e4*4*Math.PI*(a/Math.PI)**1.5*v*v*Math.exp(-a*v*v)}
  return grafica({x:[0,2000],y:[0,27],ejeX:'velocidad (m/s)',ejeY:'moléculas por cada 100 m/s (%)',titulo:'Velocidades de las moléculas de nitrógeno',series:[{f:f(200),nombre:'200 K'},{f:f(300),nombre:'300 K'},{f:f(1000),nombre:'1000 K'}]})
})(),pie:'Al calentar, la curva se aplasta y se corre a la derecha. El área es siempre la misma.'},
'Hay pocas muy lentas, muchas de velocidad mediana y una **cola** de pocas muy rápidas. La cola no acaba nunca, pero baja muy deprisa.']},
{t:'El poder de unas pocas',p:[
{lista:['**Evaporación.** Del agua se van las más rápidas. Las que quedan son más lentas de media, y el agua se **enfría**. Por eso el sudor refresca.','**Cocinar.** Una reacción necesita que las moléculas choquen con una energía mínima. Con diez grados más, las que llegan a ese mínimo son aproximadamente el doble. La comida se hace antes, y en la nevera se estropea más despacio.','**El Sol.** En su centro, casi ningún protón va lo bastante deprisa para fundirse con otro. Solo la cola lo consigue, y por eso el Sol dura miles de millones de años y no explota.','**La Luna** no tiene aire: en la cola hay siempre moléculas con velocidad de escape, y con el tiempo se fueron todas.']}]}],
intermedio:[
{t:'La fórmula',p:[
{f:r`f(v)=4\pi\left(\frac{m}{2\pi k_BT}\right)^{3/2}v^2\,e^{-\frac{mv^2}{2k_BT}}`},
r`$f(v)\,\dd v$ es la fracción de moléculas con velocidad entre $v$ y $v+\dd v$. Dos efectos compiten. El $v^2$ cuenta las **maneras** de tener esa velocidad: hay más direcciones posibles cuanto mayor es la esfera. La exponencial cuenta lo **caro** que es en energía. El resultado tiene un máximo.`,
{tabla:{cab:['Velocidad','Fórmula','Nitrógeno a 300 K'],filas:[['Más probable',r`$\sqrt{\frac{2k_BT}{m}}$`,'422 m/s'],['Media',r`$\sqrt{\frac{8k_BT}{\pi m}}$`,'476 m/s'],['Cuadrática media',r`$\sqrt{\frac{3k_BT}{m}}$`,'517 m/s']]}},
r`Las tres están siempre en la proporción $1:1,128:1,225$.`]},
{t:'El factor de Boltzmann',p:[
r`La exponencial es un caso de una regla general. En equilibrio a temperatura $T$, la probabilidad de un estado con energía $E$ es proporcional a`,
{f:r`e^{-E/k_BT}`},
r`La proporción entre dos estados es $\frac{N_2}{N_1}=e^{-(E_2-E_1)/k_BT}$. A $300\ud{K}$, $k_BT=0,0259\ud{eV}$, una cuadragésima de electronvoltio. Un salto de $1\ud{eV}$ es cosa de una molécula entre $10^{17}$.`,
r`**La atmósfera.** Subir una molécula cuesta $mgh$. La densidad cae como $e^{-mgh/k_BT}$, a la mitad cada $5,6\ud{km}$. **Las reacciones.** La fracción de choques con energía suficiente es casi $e^{-E_a/RT}$, la ley de Arrhenius ([[Q06.05]]).`]}],
carrera:[
{t:'La deducción de Maxwell',p:[
r`En $1860$, Maxwell usó dos condiciones. Las tres componentes de la velocidad son **independientes**, así que la densidad es un producto, $g(v_x)\,g(v_y)\,g(v_z)$. Y ninguna dirección es especial, de modo que el producto solo depende de $v_x^2+v_y^2+v_z^2$. La única función que convierte sumas en productos es la exponencial:`,
{f:r`g(v_x)=\sqrt{\frac{m}{2\pi k_BT}}\;e^{-\frac{mv_x^2}{2k_BT}}`},
r`Cada componente es una campana de Gauss centrada en cero. Al pasar al módulo, se multiplica por el volumen de una capa esférica, $4\pi v^2\dd v$. Hoy se deduce de la colectividad canónica ([[F08.05]]), y vale también en líquidos y sólidos, porque la energía cinética y la potencial se separan.`]},
{t:'Cómo se ve',p:[
r`**Anchura Doppler.** Los átomos que se acercan emiten luz algo más azul, y los que se alejan, más roja. Una raya espectral toma la forma de $g(v_x)$, con anchura a media altura`,
{f:r`\Delta\lambda=\lambda\,\sqrt{\frac{8k_BT\ln2}{mc^2}}`},
r`Así se mide la temperatura de una estrella o de un plasma sin tocarlos. En $1955$, Miller y Kusch lo comprobaron de forma directa, con un haz de átomos y un cilindro con ranuras que giraba y dejaba pasar solo una velocidad cada vez.`]},
{t:'Las colas',p:[
r`La fracción de moléculas con velocidad mayor que $v$, con $x=\frac{v}{v_p}$ y $v_p$ la más probable, es para $x$ grande`,
{f:r`P(>v)\approx\frac{2}{\sqrt\pi}\,x\,e^{-x^2}`},
r`El nitrógeno de la alta atmósfera, a $1000\ud{K}$, tiene $v_p=770\ud{m/s}$. La velocidad de escape es $14$ veces mayor, y $e^{-210}$ es cero a todos los efectos. Para el hidrógeno atómico, $v_p=4060\ud{m/s}$, y $x=2,7$: una de cada $500$. Por eso la Tierra tiene aire y no hidrógeno.`,
r`En el centro del Sol, la probabilidad de encontrar dos protones con energía $E$ cae como $e^{-E/k_BT}$, y la de que atraviesen su repulsión por efecto túnel crece como $e^{-\sqrt{E_G/E}}$. El producto tiene un pico estrecho, el de **Gamow**, a unas cinco veces $k_BT$. Ahí ocurre la fusión ([[F16.03]]).`]}]},
formulas:[
{n:'Distribución de velocidades',f:r`f(v)=4\pi\left(\frac{m}{2\pi k_BT}\right)^{3/2}v^2e^{-mv^2/2k_BT}`,d:'El área bajo la curva es 1.'},
{n:'Velocidad más probable',f:r`v_p=\sqrt{\frac{2k_BT}{m}}`,d:'El máximo de la curva.'},
{n:'Velocidad media',f:r`\langle v\rangle=\sqrt{\frac{8k_BT}{\pi m}}`,d:r`La que interviene en los choques y en los escapes por un orificio.`},
{n:'Factor de Boltzmann',f:r`\frac{N_2}{N_1}=e^{-(E_2-E_1)/k_BT}`,d:'Entre dos estados, en equilibrio.'},
{n:'Atmósfera isoterma',f:r`n(h)=n_0\,e^{-mgh/k_BT}`,d:r`Con la misma temperatura a cualquier altura.`}],
ejemplo:{t:'Diez grados más en la cocina',p:[
r`Una reacción necesita $50\ud{kJ/mol}$. ¿Qué fracción de las moléculas tiene esa energía a $293\ud{K}$ y a $303\ud{K}$? ¿Por cuánto se multiplica la velocidad de la reacción? ¿Y en una olla a presión, a $394\ud{K}$ en vez de $373$?`,
{pasos:[
['A 293 K',r`$e^{-\frac{50\,000}{8,314\cdot293}}=e^{-20,53}=1,22\cdot10^{-9}$.`],
['A 303 K',r`$e^{-19,85}=2,40\cdot10^{-9}$.`],
['Cociente',r`$1,97$: el doble con diez grados más.`],
['Olla a presión',r`$e^{\frac{50\,000}{8,314}\left(\frac{1}{373}-\frac{1}{394}\right)}=e^{0,859}=2,4$.`]]}],
fin:['La velocidad media de las moléculas solo crece un 1,7 % de 293 a 303 K. Lo que se duplica es la cola. Un cambio pequeño en la temperatura mueve muy poco el montón y muchísimo los extremos.'],
comprueba:[['exp(-50000/(8.314*293))*1e9',1.22,''],['exp(50000/8.314*(1/293-1/303))',1.97,''],['exp(50000/8.314*(1/373-1/394))',2.36,''],['sqrt(303/293)',1.0169,''],['sqrt(2*8.314[J/mol/K]*300[K]/(0.02801[kg/mol]))',422,'m/s'],['1.381e-23[J/K]*300[K]',0.02586,'eV'],['8.314[J/mol/K]*273[K]/(0.02897[kg/mol]*g)*ln(2)',5.54,'km']]},
ejercicios:[
{nivel:'base',p:'De 1000 moléculas, 180 van a menos de 300 m/s y 90 a más de 800. ¿Cuántas van entre 300 y 800?',calc:'1000-180-90',r:730,u:'',pista:'El total es 1000.',sol:r`$1000-180-90=730$.`},
{nivel:'base',p:'Si una reacción va el doble de deprisa por cada 10 grados, ¿cuántas veces más despacio va en la nevera, a 5 °C, que a 25 °C?',calc:'2^2',r:4,u:'',pista:'Dos saltos de diez grados.',sol:r`$2\cdot2=4$.`},
{nivel:'intermedio',p:'¿Cuál es la velocidad más probable del oxígeno, de 32 g/mol, a 300 K?',calc:'sqrt(2*8.314[J/mol/K]*300[K]/(0.032[kg/mol]))',r:395,u:'m/s',pista:r`$\sqrt{\frac{2RT}{M}}$.`,sol:r`$\sqrt{\frac{2\cdot8,314\cdot300}{0,032}}=395\ud{m/s}$.`},
{nivel:'intermedio',p:'Dos estados se diferencian en 0,1 eV. A 300 K, ¿cuántas moléculas hay en el de arriba por cada mil del de abajo?',calc:'1000*exp(-0.1/0.02586)',r:20.9,u:'',pista:r`$e^{-\Delta E/k_BT}$.`,sol:r`$1000\,e^{-3,87}=20,9$.`},
{nivel:'carrera',p:'¿Qué anchura Doppler a media altura tiene la raya de 656,3 nm del hidrógeno (1,67·10⁻²⁷ kg) a 6000 K, en picómetros?',calc:'656.3[nm]*sqrt(8*1.381e-23[J/K]*6000[K]*ln(2)/(1.67e-27[kg]*(2.998e8[m/s])^2))',r:36.3,u:'pm',pista:r`$\lambda\sqrt{\frac{8k_BT\ln2}{mc^2}}$.`,sol:r`$656,3\ud{nm}\cdot5,53\cdot10^{-5}=0,0363\ud{nm}=36,3\ud{pm}$.`},
{nivel:'carrera',p:'¿Qué fracción de las moléculas supera tres veces la velocidad más probable? Usa la aproximación de la cola, en tanto por mil.',calc:'1000*2/sqrt(pi)*3*exp(-9)',r:0.418,u:'',pista:r`$\frac{2}{\sqrt\pi}xe^{-x^2}$ con $x=3$.`,sol:r`$1,128\cdot3\cdot1,234\cdot10^{-4}=4,18\cdot10^{-4}$, un $0,418$ por mil. El valor exacto es $0,44$.`}],
errores:[
['Pensar que el máximo de la curva es la velocidad media','La curva no es simétrica. La media queda a la derecha del máximo.'],
['Leer la altura de la curva como un número de moléculas','Cuenta el área entre dos velocidades.'],
['Creer que una molécula conserva su velocidad','Cambia en cada choque. Lo que no cambia es el reparto.']],
test:[
['base','¿Por qué enfría la evaporación?',['Se van las moléculas más rápidas','Entra aire frío','El agua pierde peso'],0,'Las que quedan tienen menos energía de media.'],
['base','¿Qué le pasa a la curva de velocidades al calentar?',['Se hace más alta y estrecha','No cambia','Se aplasta y se desplaza a la derecha'],2,'El área no cambia.'],
['base','¿Qué moléculas deciden la velocidad de una reacción?',['Las medianas','Las de la cola rápida','Las más lentas'],1,'Las que llegan a la energía mínima.'],
['intermedio',r`¿Qué representa el factor $v^2$ de la fórmula?`,['La energía cinética','El rozamiento','El número de maneras de tener esa velocidad'],2,'Hay más direcciones en una esfera mayor.'],
['intermedio',r`A temperatura ambiente, ¿cuánto vale $k_BT$?`,['Unos 0,026 eV','Unos 26 eV','Unos 300 eV'],0,'Una cuadragésima de electronvoltio.'],
['intermedio','¿Cuál es la mayor de las tres velocidades?',['La más probable','La cuadrática media','La media'],1,'Da más peso a las rápidas.'],
['carrera','¿Qué dos ideas usó Maxwell?',['Energía y momento','Temperatura y presión','Independencia de las componentes e igualdad de direcciones'],2,'Solo una exponencial las cumple.'],
['carrera','¿Cómo es la distribución de una sola componente de la velocidad?',['Una campana centrada en cero','Como la del módulo','Plana'],0,'La misma cantidad va a un lado que al otro.'],
['carrera','¿Qué se mide con la anchura de una raya espectral?',['La distancia','La temperatura del gas','El tamaño de los átomos'],1,'Efecto Doppler de los átomos que se mueven.']],
resumen:['Las velocidades se reparten según una curva con un máximo y una cola.',r`Más probable, media y cuadrática media: $\sqrt2$, $\sqrt{\frac8\pi}$ y $\sqrt3$ veces $\sqrt{\frac{k_BT}{m}}$.`,r`La probabilidad de un estado va como $e^{-E/k_BT}$.`,'Un pequeño aumento de temperatura cambia muchísimo la cola.'],
fuentes:[['OpenStax · Física universitaria, 2.4 Distribución de las velocidades moleculares',OS+'2-4-distribucion-de-las-velocidades-moleculares'],['Wikipedia · Distribución de Maxwell-Boltzmann',wiki('Distribuci%C3%B3n_de_Maxwell-Boltzmann')],['David Tong, Universidad de Cambridge · Statistical Physics, Classical Gases (en inglés)',TONG+'S2.html']]
})

ampliar('F08.03',{
minutos:50,
pregunta:'¿Por qué se desordena una habitación sola y nunca se ordena sola?',
clave:r`Porque hay muchísimas más maneras de estar desordenada que ordenada. Nada lo prohíbe, es cuestión de **contar**. Boltzmann convirtió esa idea en una fórmula: la **entropía** es el logaritmo del número de maneras microscópicas de tener lo que se ve. Con ella, el segundo principio deja de ser un misterio.`,
objetivos:['Distinguir macroestado y microestado.','Contar configuraciones sencillas.','Usar la fórmula de Boltzmann.','Explicar la irreversibilidad.'],
requiere:['F07.09','F08.01'],
abre:['F08.04','Q06.02','F16.09'],
matematicas:[
{t:'Contar caras y cruces',p:[
r`Con $4$ monedas hay $2^4=16$ resultados. Solo uno tiene $4$ caras. Con $2$ caras hay $6$: elegir cuáles dos. La fórmula es $\frac{4!}{2!\,2!}=6$, donde $4!=4\cdot3\cdot2\cdot1$.`]},
{nivel:'intermedio',t:'Logaritmos para domar números enormes',p:[
r`El logaritmo convierte productos en sumas: $\ln(ab)=\ln a+\ln b$. Si un sistema tiene $10^{20}$ maneras y otro $10^{30}$, juntos tienen $10^{50}$, pero sus logaritmos se **suman**.`]},
{nivel:'carrera',t:'La aproximación de Stirling',p:[
r`$\ln N!\approx N\ln N-N$. Con $N=100$, $360,5$ frente al valor exacto, $363,7$. Con $N=10^{23}$ el error relativo no existe a efectos prácticos.`]}],
niveles:{
base:[
{t:'Lo que se ve y lo que hay debajo',p:[
'Tira 100 monedas. Lo que se ve de lejos, «salieron 52 caras», es el **macroestado**. El detalle de cada una, cara, cruz, cruz, cara…, es el **microestado**. Cada detalle es igual de probable que cualquier otro. Pero «100 caras» se consigue de **una** manera, y «50 caras», de cien mil cuatrillones.',
{figura:(()=>{
  // Probabilidad de cada proporción de caras, relativa al máximo, con 10, 100 y 1000 monedas.
  const ln=n=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s}
  const s=(N,c)=>{const m=ln(N)-2*ln(N/2),p=[];for(let k=0;k<=N;k++)p.push([100*k/N,Math.exp(ln(N)-ln(k)-ln(N-k)-m)]);return {puntos:p,nombre:N+' monedas',color:c}}
  return grafica({x:[0,100],y:[0,1.08],ejeX:'caras (%)',ejeY:'maneras (relativas al máximo)',titulo:'Maneras de sacar cada porcentaje de caras',series:[s(10,'var(--c1)'),s(100,'var(--c2)'),s(1000,'var(--c3)')]})
})(),pie:'Cuantas más monedas, más estrecho es el pico. Con las moléculas de un vaso de agua sería una línea.'},
'Por eso no hace falta que nadie ordene salir a mitad y mitad. Sale solo, porque casi todo lo que puede pasar es eso.']},
{t:'El segundo principio es una apuesta segura',p:[
'Abre un frasco de perfume. Las moléculas se reparten por la habitación y no vuelven. Ninguna ley les prohíbe volver. Pero de todas las maneras de estar repartidas, las que las dejan dentro del frasco son una entre un número con trillones de cifras.',
{lista:['Un huevo se rompe y no se recompone.','El café se enfría hasta la temperatura de la sala, y no al revés.','La leche se mezcla con el café.']},
'En todos los casos se pasa de algo que se puede conseguir de pocas maneras a algo que se puede conseguir de muchas. A eso se le llama aumento de la **entropía**. Se puede ordenar una habitación, claro, pero gastando energía y desordenando algo más por el camino: tú te calientas y calientas el aire.']}],
intermedio:[
{t:'La fórmula de la tumba de Boltzmann',p:[
{f:r`S=k_B\ln\Omega`},
r`$\Omega$ es el número de microestados del macroestado. Está grabada en la tumba de Ludwig Boltzmann, en Viena. ¿Por qué el logaritmo? Al juntar dos sistemas, las maneras se **multiplican**, $\Omega=\Omega_1\Omega_2$, y se quiere que la entropía se **sume**. ¿Y por qué $k_B$? Para que coincida con la entropía de la termodinámica, $\dd S=\frac{\delta Q}{T}$.`,
r`**Expansión libre.** Un gas de $N$ moléculas pasa a ocupar el doble de volumen. Cada una tiene el doble de sitios donde estar: $\Omega$ se multiplica por $2^N$, y`,
{f:r`\Delta S=k_B\ln2^N=Nk_B\ln2=nR\ln2`},
r`Es lo mismo que daba la termodinámica, sin hablar de calor ni de ciclos.`]},
{t:'Cómo de improbable es improbable',p:[
r`La probabilidad de que las $N$ moléculas se junten solas en la mitad izquierda es $\frac{1}{2^N}$. Con $10$, una entre mil: se ve a menudo. Con $100$, una entre $10^{30}$. Con un mol, una entre $10^{1,8\cdot10^{23}}$. Las desviaciones típicas son de orden $\sqrt N$. Con $10^{23}$ moléculas, la diferencia entre las dos mitades es de una parte en $10^{11}$.`,
r`Una disminución de entropía de una milmillonésima de julio por kelvin tiene probabilidad $e^{-\Delta S/k_B}=e^{-10^{14}}$. El segundo principio es estadístico, pero con esta estadística se puede dormir tranquilo.`]}],
carrera:[
{t:'Contar estados de verdad',p:[
r`En mecánica clásica, un microestado es un punto del **espacio de fases**, y hay infinitos. Para contar, se divide en celdas de volumen $h^{3N}$. El tamaño de la celda lo fija la cuántica. Si las partículas son idénticas, permutarlas no da un estado nuevo, y se divide entre $N!$:`,
{f:r`\Omega=\frac{1}{N!\,h^{3N}}\int\dd^{3N}q\;\dd^{3N}p`},
r`extendida a la capa de energía $E$. Sin el $N!$, al quitar un tabique entre dos mitades del **mismo** gas la entropía aumentaría. Es la **paradoja de Gibbs**. Se resolvió antes de que la cuántica explicara por qué dos moléculas iguales son indistinguibles de verdad.`]},
{t:'Entropía e información',p:[
r`Si los microestados no son igual de probables, la entropía es la de **Gibbs**:`,
{f:r`S=-k_B\sum_ip_i\ln p_i`},
r`Con $p_i=\frac1\Omega$ se recupera la de Boltzmann. Es la misma fórmula con que Claude Shannon midió la información en $1948$. La entropía es lo que **no sabemos** del detalle cuando conocemos lo que se ve. Un bit equivale a $k_B\ln2$.`,
r`Esto resolvió un viejo enigma. El **demonio de Maxwell** abre una puertecita y deja pasar solo las moléculas rápidas: separaría lo caliente de lo frío sin trabajo. Landauer y Bennett vieron el fallo. El demonio guarda datos, y **borrar** un bit cuesta al menos $k_BT\ln2$ de calor. Se ha medido en el laboratorio.`]},
{t:'La flecha del tiempo',p:[
r`Las leyes microscópicas son iguales hacia atrás. ¿De dónde sale entonces la diferencia entre ayer y mañana? Contar dice que, desde un estado de baja entropía, casi todos los futuros tienen más. Pero también diría que casi todos los pasados la tendrían. La pieza que falta no es una ley, sino una **condición inicial**: el universo empezó con una entropía bajísima, y todavía está subiendo. Por qué fue así sigue siendo una pregunta abierta ([[F16.09]]).`]}]},
formulas:[
{n:'Entropía de Boltzmann',f:r`S=k_B\ln\Omega`,d:r`$\Omega$, número de microestados, todos igual de probables.`},
{n:'Entropía de Gibbs',f:r`S=-k_B\sum_ip_i\ln p_i`,d:'Con probabilidades cualesquiera.'},
{n:'Repartos',f:r`\Omega=\frac{N!}{n!\,(N-n)!}`,d:r`Elegir $n$ entre $N$.`},
{n:'Expansión libre',f:r`\Delta S=Nk_B\ln\frac{V_2}{V_1}`,d:'Gas ideal.'},
{n:'Límite de Landauer',f:r`Q\ge k_BT\ln2`,d:'Calor al borrar un bit.'}],
ejemplo:{t:'Mezclar dos gases',p:[
r`Un recipiente tiene un tabique. A un lado hay $1,0$ mol de nitrógeno y al otro $1,0$ mol de oxígeno, a la misma presión y temperatura. Se quita el tabique. ¿Cuánto aumenta la entropía? ¿Por cuánto se multiplica el número de microestados? ¿Y si los dos lados tuvieran nitrógeno?`,
{pasos:[
['Cada gas',r`dobla su volumen: $\Delta S=nR\ln2=8,314\cdot0,693=5,76\ud{J/K}$.`],
['Los dos',r`$11,5\ud{J/K}$.`],
['Microestados',r`$\frac{\Omega_2}{\Omega_1}=e^{\Delta S/k_B}=e^{8,3\cdot10^{23}}=10^{3,6\cdot10^{23}}$.`],
['El mismo gas',r`Nada ha cambiado, $\Delta S=0$. Al quitar el tabique, las moléculas son las mismas y cambiarlas de sitio no da estados nuevos.`]]}],
fin:['El número de microestados se multiplica por un uno seguido de 360 000 trillones de ceros. Ningún intercambio de calor ni de trabajo ha intervenido. La entropía de mezcla sale solo de contar.'],
comprueba:[['2*1[mol]*8.314[J/mol/K]*ln(2)',11.53,'J/K'],['11.526/1.381e-23/1e23',8.346,''],['11.526/1.381e-23/ln(10)/1e23',3.625,''],['1.381e-23[J/K]*300[K]*ln(2)/1e-21',2.87,'J']]},
ejercicios:[
{nivel:'base',p:'Tiras 5 monedas. ¿Cuántos resultados distintos hay, contando el detalle de cada una?',calc:'2^5',r:32,u:'',pista:'Dos posibilidades por moneda.',sol:r`$2^5=32$.`},
{nivel:'base',p:'Con dos dados, ¿cuántas maneras hay de sumar 7?',calc:'6',r:6,u:'',pista:'1 y 6, 2 y 5…, también al revés.',sol:r`Hay $6$: (1,6), (2,5), (3,4), (4,3), (5,2) y (6,1). Para sumar 2 solo hay una.`},
{nivel:'intermedio',p:'¿De cuántas maneras se pueden repartir 10 moléculas distintas, 5 en cada mitad de una caja?',calc:'10*9*8*7*6/(5*4*3*2)',r:252,u:'',pista:r`$\frac{10!}{5!\,5!}$.`,sol:r`$\frac{10!}{5!\,5!}=252$, de un total de $1024$.`},
{nivel:'intermedio',p:'Tres moles de gas ideal se expanden en el vacío hasta 5 veces su volumen. ¿Cuánto aumenta la entropía?',calc:'3[mol]*8.314[J/mol/K]*ln(5)',r:40.1,u:'J/K',pista:r`$nR\ln\frac{V_2}{V_1}$.`,sol:r`$3\cdot8,314\cdot1,609=40,1\ud{J/K}$.`},
{nivel:'carrera',p:'El monóxido de carbono sólido conserva cerca del cero absoluto dos orientaciones al azar por molécula. ¿Qué entropía residual tiene por mol?',calc:'8.314[J/mol/K]*ln(2)',r:5.76,u:'J/mol/K',pista:r`$\Omega=2^{N_A}$.`,sol:r`$R\ln2=5,76\ud{J/(mol\,K)}$. El valor medido es algo menor, cerca de $4,6$.`},
{nivel:'carrera',p:'¿Cuánto calor cuesta como mínimo borrar un gigabyte (8·10⁹ bits) a 300 K, en picojulios?',calc:'8e9*1.381e-23[J/K]*300[K]*ln(2)',r:23,u:'pJ',pista:r`$k_BT\ln2$ por bit.`,sol:r`$8\cdot10^9\cdot2,87\cdot10^{-21}=2,3\cdot10^{-11}\ud{J}=23\ud{pJ}$. Un ordenador real gasta muchísimo más.`}],
errores:[
['Decir que la entropía es «desorden» y quedarse ahí','Es un recuento. A veces lo que parece ordenado, como ciertos cristales de esferas duras, tiene más maneras.'],
['Creer que la entropía no puede bajar en ningún sitio','Baja en una nevera o en un ser vivo. Lo que no baja es la del conjunto aislado.'],
['Pensar que un microestado «raro» es menos probable','«Cara, cara, cara, cara» es tan probable como «cara, cruz, cruz, cara».']],
test:[
['base','Tiras 100 monedas. ¿Qué es «han salido 47 caras»?',['Un microestado','Un macroestado','Una ley'],1,'No dice cuáles.'],
['base','¿Por qué no vuelve el perfume al frasco?',['Porque lo prohíbe una ley','Porque pesa más que el aire','Porque hay muchísimas más maneras de estar fuera'],2,'Es una cuestión de probabilidad.'],
['base','Al enfriar comida en la nevera, su entropía disminuye. ¿Es posible?',['Sí, porque aumenta más fuera','No, viola el segundo principio','Solo si la nevera está apagada'],0,'El motor calienta la cocina.'],
['intermedio',r`¿Por qué lleva la entropía un logaritmo?`,['Para que sea positiva','Para que no dependa de la temperatura','Para que se sume al juntar sistemas'],2,'Los microestados se multiplican.'],
['intermedio','Un gas dobla su volumen en el vacío. ¿Por cuánto se multiplican sus microestados?',['Por 2',r`Por $2^N$`,r`Por $N$`],1,'Cada molécula tiene el doble de sitios.'],
['intermedio',r`Con $N$ moléculas, ¿de qué orden son las fluctuaciones?`,[r`$\sqrt N$`,r`$N$`,r`$N^2$`],0,r`En proporción, $\frac{1}{\sqrt N}$.`],
['carrera',r`¿Para qué se divide entre $N!$?`,['Para que salgan números pequeños','Porque las partículas iguales son indistinguibles','Para tener en cuenta los choques'],1,'Resuelve la paradoja de Gibbs.'],
['carrera','¿Dónde paga su precio el demonio de Maxwell?',['Al abrir la puerta','Al ver las moléculas','Al borrar su memoria'],2,r`$k_BT\ln2$ por bit.`],
['carrera','¿Qué hace falta para explicar la flecha del tiempo, además de contar?',['Un pasado de muy baja entropía','Una ley que distinga los sentidos','Partículas sin masa'],0,'Una condición inicial del universo.']],
resumen:['Un macroestado es lo que se ve. Un microestado, el detalle completo.',r`La entropía cuenta microestados: $S=k_B\ln\Omega$.`,'El segundo principio es estadístico, con una seguridad abrumadora.',r`La entropía mide la información que falta: $-k_B\sum p\ln p$.`],
fuentes:[['Wikipedia · Entropía',wiki('Entrop%C3%ADa')],['Wikipedia · Macroestado y microestado',wiki('Macroestado_y_microestado')],['David Tong, Universidad de Cambridge · Statistical Physics, The Fundamentals of Statistical Mechanics (en inglés)',TONG+'S1.html'],['Wikipedia · Paradoja de Gibbs',wiki('Paradoja_de_Gibbs')]]
})

ampliar('F08.04',{
minutos:50,
pregunta:'¿Por qué el calor va siempre de lo caliente a lo frío?',
clave:r`Porque al pasar energía de lo caliente a lo frío **aumentan** las maneras de repartirla, y al revés disminuyen. Lo caliente pierde pocas al ceder un poco de energía, y lo frío gana muchas al recibirla. De esa cuenta sale una definición nueva de la **temperatura**: dice cuánto crece el número de microestados al añadir energía.`,
objetivos:['Enunciar el postulado fundamental.','Definir la temperatura a partir de la entropía.','Resolver un sistema de dos niveles.','Deducir la entropía del gas ideal.'],
requiere:['F08.03'],
abre:['F08.05','F08.06'],
matematicas:[
{t:'Repartir cuantos',p:[
r`Repartir $3$ monedas entre $2$ personas: $(3,0)$, $(2,1)$, $(1,2)$, $(0,3)$. Son $4$ maneras. Entre $3$ personas son $10$. En general, $q$ objetos iguales entre $N$ cajas, $\frac{(q+N-1)!}{q!\,(N-1)!}$.`]},
{nivel:'intermedio',t:'La pendiente de una curva',p:[
r`$\frac{\dd S}{\dd E}$ es la pendiente de la entropía frente a la energía: cuánta entropía se gana por cada julio que entra. Una pendiente grande significa que se gana mucho.`]}],
niveles:{
base:[
{t:'Un juego con canicas',p:[
'Dos pueblos, uno con muchas canicas por vecino y otro con pocas. Cada día, dos personas al azar se encuentran, y una le da una canica a la otra. Nadie tiene intención de igualar nada. Pasa el tiempo, y los dos pueblos acaban con **las mismas canicas por vecino**.',
'Con la energía ocurre lo mismo. Dos objetos en contacto intercambian energía al azar, y acaban en el reparto que se puede conseguir de **más maneras**. A eso lo llamamos tener la **misma temperatura**.',
{figura:(()=>{
  // Dos sólidos de Einstein con 300 y 200 osciladores que comparten 100 cuantos.
  const ln=n=>{let s=0;for(let i=2;i<=n;i++)s+=Math.log(i);return s},w=(q,N)=>ln(q+N-1)-ln(q)-ln(N-1),p=[]
  for(let q=0;q<=100;q++)p.push([q,w(q,300)+w(100-q,200)])
  const m=Math.max(...p.map(a=>a[1]))
  return grafica({x:[0,100],y:[0,1.08],ejeX:'cuantos de energía en el primer objeto, de 100',ejeY:'maneras (relativas al máximo)',titulo:'Maneras de repartir la energía entre dos objetos',series:[{puntos:p.map(([q,l])=>[q,Math.exp(l-m)])}],marcas:[{x:60,y:1,texto:'mismo reparto por átomo',color:'var(--c2)'}]})
})(),pie:'El primero tiene 300 osciladores y el segundo, 200. Lo más probable es que tengan 60 y 40.'}]},
{t:'El calor fluye hacia donde cunde más',p:[
'Dar un euro a un millonario apenas le cambia la vida. Dárselo a quien no tiene nada, sí. Con la energía pasa algo parecido. Un objeto **frío** gana muchas maneras nuevas con un poco de energía. Uno **caliente** ya tiene tantas que apenas lo nota.',
'Si la energía va de lo caliente a lo frío, se pierden pocas maneras y se ganan muchas. El balance es positivo, y por eso ocurre. El proceso para cuando un poco de energía cunde lo mismo en los dos lados.']}],
intermedio:[
{t:'El postulado fundamental',p:[
r`Toda la física estadística descansa en una sola hipótesis: **en un sistema aislado en equilibrio, todos los microestados accesibles son igual de probables**. Un conjunto de copias mentales del sistema, todas con la misma energía $E$, volumen $V$ y número de partículas $N$, es la colectividad **microcanónica**.`,
r`La receta: se cuenta $\Omega(E,V,N)$, se calcula $S=k_B\ln\Omega$, y se deriva:`,
{f:r`\frac1T=\left(\frac{\partial S}{\partial E}\right)_{V,N}\qquad\qquad\frac pT=\left(\frac{\partial S}{\partial V}\right)_{E,N}`},
r`La primera dice lo del apartado anterior. Dos sistemas que intercambian energía maximizan $S_1(E_1)+S_2(E-E_1)$. En el máximo, las dos pendientes son iguales: la misma $T$.`]},
{t:'Dos niveles',p:[
r`$N$ átomos, cada uno con energía $0$ o $\varepsilon$. Si $n$ están arriba, $E=n\varepsilon$ y $\Omega=\frac{N!}{n!\,(N-n)!}$. Con la fórmula de Stirling,`,
{f:r`\frac1T=\frac{k_B}{\varepsilon}\ln\frac{N-n}{n}\qquad\Rightarrow\qquad\frac nN=\frac{1}{e^{\varepsilon/k_BT}+1}`},
r`A temperatura baja, casi todos abajo. A temperatura altísima, mitad y mitad: nunca más de la mitad. Y si, de algún modo, se consigue que haya más arriba que abajo, el logaritmo es negativo: una **temperatura negativa**. No es más fría que el cero, sino más **caliente** que infinito, porque cede energía a cualquiera. Ocurre en los láseres y se ha logrado con núcleos en un campo magnético.`]}],
carrera:[
{t:'La entropía del gas ideal',p:[
r`Para $N$ átomos libres, los momentos con energía menor que $E$ llenan una esfera de radio $\sqrt{2mE}$ en $3N$ dimensiones, de volumen $\frac{\pi^{3N/2}}{(3N/2)!}(2mE)^{3N/2}$. Con las posiciones, $V^N$, y el recuento de celdas,`,
{f:r`S=Nk_B\left[\ln\!\left(\frac VN\left(\frac{4\pi mE}{3Nh^2}\right)^{3/2}\right)+\frac52\right]`},
r`Es la fórmula de **Sackur-Tetrode**, de $1912$. De $\frac{\partial S}{\partial E}$ sale $E=\frac32Nk_BT$, y de $\frac{\partial S}{\partial V}$, $pV=Nk_BT$. Toda la termodinámica del gas, desde cero. Y contiene la constante de Planck. Se comprobó midiendo la entropía del vapor de mercurio, antes de que existiera la mecánica cuántica.`,
r`En la capa de una esfera de $10^{23}$ dimensiones está casi todo su volumen. Da igual contar los estados de energía $E$, los de un intervalo alrededor o todos los menores.`]},
{t:'Por qué se puede suponer lo que se supone',p:[
r`El teorema de Liouville ([[F05.08]]) garantiza que una distribución uniforme sobre la capa de energía sigue siéndolo. La **hipótesis ergódica** añade que una sola copia, con el tiempo, visita todas las regiones por igual, de modo que la media en el tiempo es la media sobre la colectividad. Para casi ningún sistema real se ha podido demostrar. El caos la hace muy plausible, y hay excepciones conocidas: en $1955$, Fermi, Pasta, Ulam y Tsingou simularon una cadena de osciladores y, en vez de repartirse, la energía volvía una y otra vez al principio.`,
r`El equilibrio no es un estado, sino **casi todos**. Esa es la explicación más sencilla de por qué se alcanza.`]},
{t:'Otras derivadas',p:[
r`La tercera variable da el **potencial químico**, $\frac\mu T=-\left(\frac{\partial S}{\partial N}\right)_{E,V}$. Las partículas fluyen de donde $\mu$ es mayor a donde es menor, igual que la energía de donde $T$ es mayor. Con las tres, $\dd E=T\,\dd S-p\,\dd V+\mu\,\dd N$, el primer principio. La segunda derivada dice si el equilibrio es **estable**: $\frac{\partial^2S}{\partial E^2}=-\frac{1}{T^2C_V}$, y hace falta $C_V>0$. Los sistemas unidos por su gravedad no lo cumplen: una estrella que pierde energía se contrae y se **calienta**.`]}]},
formulas:[
{n:'Temperatura',f:r`\frac1T=\left(\frac{\partial S}{\partial E}\right)_{V,N}`,d:'Entropía que se gana por cada julio.'},
{n:'Presión',f:r`\frac pT=\left(\frac{\partial S}{\partial V}\right)_{E,N}`,d:r`Con la energía y el número de partículas fijos.`},
{n:'Cuantos entre osciladores',f:r`\Omega=\frac{(q+N-1)!}{q!\,(N-1)!}`,d:r`$q$ cuantos iguales en $N$ osciladores (sólido de Einstein).`},
{n:'Dos niveles',f:r`\frac nN=\frac{1}{e^{\varepsilon/k_BT}+1}`,d:r`Fracción en el nivel de arriba.`},
{n:'Sackur-Tetrode',f:r`S=Nk_B\left[\ln\!\left(\frac VN\left(\frac{4\pi mE}{3Nh^2}\right)^{3/2}\right)+\frac52\right]`,d:'Gas ideal de átomos sin estructura.'}],
ejemplo:{t:'La entropía del argón',p:[
r`Calcula la entropía de un mol de argón, de $39,95\ud{g/mol}$, a $298,15\ud{K}$ y $10^5\ud{Pa}$. El valor medido con un calorímetro es $154,8\ud{J/(mol\,K)}$.`,
{pasos:[
['Volumen por átomo',r`$\frac VN=\frac{k_BT}{p}=4,116\cdot10^{-26}\ud{m^3}$.`],
['Longitud de onda térmica',r`Con $E=\frac32Nk_BT$, el paréntesis es $\frac{1}{\Lambda^3}$, con $\Lambda=\frac{h}{\sqrt{2\pi mk_BT}}=1,60\cdot10^{-11}\ud{m}$.`],
['Cociente',r`$\frac{V}{N\Lambda^3}=1,01\cdot10^7$: diez millones de celdas por átomo.`],
['Entropía',r`$S=8,314\cdot(\ln1,01\cdot10^7+2,5)=8,314\cdot18,63=154,8\ud{J/(mol\,K)}$.`]]}],
fin:['Coincide en las cuatro cifras. Por un lado, calor medido desde casi el cero absoluto, pasando por la fusión y la ebullición. Por otro, contar estados con la constante de Planck. Es una de las comprobaciones más bonitas de la física.'],
comprueba:[['6.62607e-34[J*s]/sqrt(2*pi*39.95*1.66054e-27[kg]*1.380649e-23[J/K]*298.15[K])/1e-12',15.98,'m'],['ln(1.380649e-23*298.15/1e5/exp(3*ln(1.5978e-11)))',16.13,''],['8.314[J/mol/K]*(16.128+2.5)',154.9,'J/mol/K']]},
ejercicios:[
{nivel:'base',p:'¿De cuántas maneras se pueden repartir 4 canicas iguales entre 2 personas?',calc:'4+1',r:5,u:'',pista:'La primera puede tener de 0 a 4.',sol:r`$4+1=5$.`},
{nivel:'base',p:'Un objeto con 300 osciladores y otro con 100 comparten 80 cuantos. ¿Cuántos tendrá el primero, lo más probable?',calc:'80*300/400',r:60,u:'',pista:'Los mismos por oscilador.',sol:r`$80\cdot\frac{300}{400}=60$.`},
{nivel:'intermedio',p:'¿Cuántos microestados tienen 4 osciladores con 6 cuantos?',calc:'9*8*7/(3*2)',r:84,u:'',pista:r`$\frac{(6+3)!}{6!\,3!}$.`,sol:r`$\frac{9!}{6!\,3!}=84$.`},
{nivel:'intermedio',p:'Un sistema de dos niveles separados 0,05 eV está a 300 K. ¿Qué tanto por ciento de los átomos está arriba?',calc:'1/(exp(0.05/0.02586)+1)',r:12.6,u:'%',pista:r`$\frac{1}{e^{\varepsilon/k_BT}+1}$.`,sol:r`$\frac{100}{e^{1,933}+1}=12,6\ud{\%}$.`},
{nivel:'carrera',p:'En un cristal, el 60 % de los espines están arriba, con ε/k_B = 0,01 K. ¿Qué temperatura tiene, en milikelvin?',calc:'0.01[K]/ln(0.4/0.6)',r:-24.7,u:'mK',pista:r`$T=\frac{\varepsilon}{k_B\ln\frac{N-n}{n}}$.`,sol:r`$\frac{10\ud{mK}}{\ln\frac{0,4}{0,6}}=-24,7\ud{mK}$. Temperatura negativa: población invertida.`},
{nivel:'carrera',p:'Un sistema tiene S = a·E^(3/4) con a = 2 en unidades del SI. ¿Qué temperatura tiene cuando E = 16 J, en kelvin?',calc:'1/(2*0.75*(1/2))',r:1.33,u:'',pista:r`$\frac1T=\frac34aE^{-1/4}$.`,sol:r`$\frac1T=\frac34\cdot2\cdot\frac12=0,75$, y $T=1,33\ud{K}$. Es como un gas de fotones, con $E\propto T^4$.`}],
errores:[
['Creer que en equilibrio cada parte tiene la misma energía','Tiene la misma temperatura. Un objeto con más partículas tiene más energía.'],
['Pensar que una temperatura negativa es muy fría','Es más caliente que cualquier positiva: cede energía a todo.'],
['Aplicar la colectividad microcanónica a un sistema en contacto con otro','Es para sistemas aislados. Con un baño térmico se usa la canónica.']],
test:[
['base','¿Cuándo dejan de intercambiar energía neta dos objetos?',['Cuando tienen la misma energía','Cuando tienen la misma temperatura','Cuando se paran los átomos'],1,'El reparto más probable.'],
['base','¿Por qué va el calor de lo caliente a lo frío?',['Porque así aumentan las maneras de repartir la energía','Porque el frío atrae al calor','Porque lo caliente pesa más'],0,'Se pierden pocas y se ganan muchas.'],
['base','¿A quién le cunde más un poco de energía extra?',['A lo caliente','A los dos igual','A lo frío'],2,'Gana muchas maneras nuevas.'],
['intermedio','¿Qué dice el postulado fundamental?',['La energía es siempre mínima','Las moléculas van a la misma velocidad','Los microestados accesibles son igual de probables'],2,'En un sistema aislado en equilibrio.'],
['intermedio','En un sistema de dos niveles muy caliente, ¿qué fracción está arriba?',['La mitad','Casi todos','Ninguno'],0,'Solo una inversión de población la supera.'],
['intermedio',r`¿Qué es $\frac1T$?`,['La energía por partícula','La pendiente de la entropía frente a la energía','El número de microestados'],1,'Lo que se gana de entropía por julio.'],
['carrera','¿Qué constante aparece en la entropía absoluta del gas ideal?',['La de la gravitación','La velocidad de la luz','La de Planck'],2,'Fija el tamaño de la celda.'],
['carrera','¿Qué hace una estrella al perder energía?',['Se calienta','Se enfría','No cambia'],0,'Su capacidad calorífica es negativa.'],
['carrera','¿Qué se iguala cuando dos sistemas intercambian partículas?',['El volumen','El potencial químico','El número de partículas'],1,r`$-T\frac{\partial S}{\partial N}$.`]],
resumen:['En un sistema aislado, todos los microestados accesibles son igual de probables.',r`La temperatura sale de contar: $\frac1T=\frac{\partial S}{\partial E}$.`,'El equilibrio es el reparto con más microestados.','La entropía del gas ideal se calcula desde cero y coincide con la medida.'],
fuentes:[['David Tong, Universidad de Cambridge · Statistical Physics, The Fundamentals of Statistical Mechanics (en inglés)',TONG+'S1.html'],['Wikipedia · Colectividad microcanónica',wiki('Colectividad_microcan%C3%B3nica')],['Wikipedia · Mecánica estadística',wiki('Mec%C3%A1nica_estad%C3%ADstica')]]
})

ampliar('F08.05',{
minutos:55,
pregunta:'¿Cabe toda la termodinámica de un material en una sola suma?',
clave:r`Sí. Se suma $e^{-E/k_BT}$ para todos los estados posibles, y el resultado se llama **función de partición**. De ella salen la energía, la entropía, la presión y la capacidad calorífica, solo derivando. Es la máquina central de la física estadística: dime los niveles de energía y te diré cómo se comporta.`,
objetivos:['Usar el factor de Boltzmann en un baño térmico.','Calcular funciones de partición.','Obtener energía, entropía y calor específico.','Explicar las fluctuaciones de energía.'],
requiere:['F08.02','F08.04','F07.10'],
abre:['F08.06','F08.07','F08.10'],
matematicas:[
{t:'Probabilidades con pesos',p:[
r`Si tres opciones tienen pesos $1$, $0,5$ y $0,1$, la suma es $1,6$. Las probabilidades son $\frac{1}{1,6}=0,625$, $0,31$ y $0,06$. Dividir entre la suma hace que el total sea $1$.`]},
{nivel:'intermedio',t:'Una suma infinita con resultado finito',p:[
r`$1+x+x^2+x^3+\dots=\frac{1}{1-x}$ si $x<1$. Con $x=\frac12$, $1+\frac12+\frac14+\dots=2$. Es la **serie geométrica**.`]},
{nivel:'carrera',t:'Derivar un logaritmo',p:[
r`$\frac{\dd}{\dd\beta}\ln Z=\frac1Z\frac{\dd Z}{\dd\beta}$. Si $Z=\sum e^{-\beta E_i}$, la derivada baja un $-E_i$ de cada exponente, y queda $-\frac{\sum E_ie^{-\beta E_i}}{Z}$: menos la energía **media**.`]}],
niveles:{
base:[
{t:'Un sistema en un baño',p:[
'Una taza de café no está aislada: intercambia energía con la habitación. La habitación es tan grande que su temperatura no cambia. Se le llama **baño térmico**.',
'La taza no tiene una energía fija, sino que fluctúa un poco. ¿Qué probabilidad tiene cada estado? Depende de dos cosas: lo que cuesta en energía y la temperatura del baño.',
{lista:['Con el baño **frío**, casi solo se ven los estados baratos.','Con el baño **caliente**, hay presupuesto para todos, y se ven casi por igual.']},
{figura:(()=>{
  // Poblaciones de cinco niveles igualmente espaciados para tres temperaturas.
  const p=[],e='var(--tinta)';[[.5,'frío'],[1.5,'templado'],[6,'caliente']].forEach(([T,n],k)=>{
    const x=60+170*k,w=[0,1,2,3,4].map(i=>Math.exp(-i/T)),Z=w.reduce((a,b)=>a+b)
    w.forEach((v,i)=>{const y=190-38*i,l=110*v/Z;p.push(['linea',x,y,x+115,y,{color:'var(--gris)',grosor:1}],['trazo',`M${x} ${y-16}h${(l).toFixed(1)}v14h-${(l).toFixed(1)}z`,{color:'var(--c1)',relleno:'var(--c1)'}])})
    p.push(['texto',x+57,222,n])
  })
  return esquema({alto:240,titulo:'Ocupación de cinco niveles de energía a tres temperaturas',piezas:p})
})(),pie:'Cada escalón es un nivel de energía, y la barra, la proporción de moléculas que hay en él.'}]},
{t:'Contar lo que está al alcance',p:[
'Sumando los pesos de todos los estados se obtiene un número que dice, más o menos, **cuántos estados están al alcance** a esa temperatura. En el frío absoluto vale uno: solo el más bajo. Al calentar, crece.',
'Con ese número, y viendo cómo cambia con la temperatura, se sabe todo: cuánta energía tiene el material, cuánto calor absorbe por grado, cuánto empuja. Así se predicen las propiedades de un gas sin encender un mechero, y los químicos calculan si una reacción irá hacia un lado o hacia el otro.']}],
intermedio:[
{t:'La receta',p:[
{f:r`p_i=\frac{e^{-E_i/k_BT}}{Z}\qquad\qquad Z=\sum_ie^{-E_i/k_BT}`},
r`La suma es sobre **estados**, no sobre energías: si un nivel tiene $g$ estados, cuenta $g$ veces. Con $\beta=\frac{1}{k_BT}$,`,
{f:r`\langle E\rangle=-\frac{\partial\ln Z}{\partial\beta}\qquad F=-k_BT\ln Z\qquad S=-\frac{\partial F}{\partial T}\qquad p=-\frac{\partial F}{\partial V}`},
r`$F$ es la **energía libre** de Helmholtz, la conexión con la termodinámica. En un baño, el sistema no minimiza su energía ni maximiza su entropía, sino que minimiza $F=E-TS$: un regateo entre las dos. Con frío gana la energía. Con calor, la entropía.`]},
{t:'Dos ejemplos',p:[
r`**Dos niveles**, $0$ y $\varepsilon$: $Z=1+e^{-\beta\varepsilon}$ y $\langle E\rangle=\frac{\varepsilon}{e^{\beta\varepsilon}+1}$. Su capacidad calorífica tiene un **pico** cerca de $k_BT=0,42\,\varepsilon$: con menos no llega a saltar, y con más ya está repartido.`,
r`**Oscilador cuántico**, con niveles $(n+\frac12)\hbar\omega$. Es una serie geométrica:`,
{f:r`Z=\frac{e^{-\beta\hbar\omega/2}}{1-e^{-\beta\hbar\omega}}\qquad\langle E\rangle=\frac{\hbar\omega}{2}+\frac{\hbar\omega}{e^{\beta\hbar\omega}-1}`},
r`Con calor, $\langle E\rangle\approx k_BT$, el valor clásico. Con frío, la vibración se **congela**.`,
{figura:(()=>{
  const f=x=>x*x*Math.exp(x)/(Math.exp(x)+1)**2,g=x=>x*x*Math.exp(-x)/(1-Math.exp(-x))**2
  return grafica({x:[0,2],y:[0,1.05],ejeX:'temperatura (k·T / salto de energía)',ejeY:'capacidad calorífica (k por unidad)',titulo:'Capacidad calorífica de dos niveles y de un oscilador',series:[{f:t=>t<.02?0:f(1/t),nombre:'dos niveles'},{f:t=>t<.02?0:g(1/t),nombre:'oscilador'}]})
})(),pie:'Con pocos niveles hay un pico, y con infinitos se llega a un valor constante.'}]}],
carrera:[
{t:'De dónde sale',p:[
r`El sistema y el baño juntos están aislados. Si el sistema está en el estado $i$, la probabilidad es proporcional a los microestados del baño: $\Omega_B(E-E_i)$. Como $E_i$ es minúscula para el baño,`,
{f:r`\ln\Omega_B(E-E_i)\approx\ln\Omega_B(E)-E_i\,\frac{\partial\ln\Omega_B}{\partial E}=\text{cte}-\frac{E_i}{k_BT}`},
r`El factor de Boltzmann no es una propiedad del sistema. Cuenta lo que **pierde el baño** al ceder $E_i$. También sale de maximizar $-\sum p\ln p$ con la energía media fija: es la distribución que supone lo mínimo.`]},
{t:'El gas ideal en cuatro líneas',p:[
r`Para una molécula en una caja, la suma se convierte en una integral de Gauss:`,
{f:r`z=\frac{V}{\Lambda^3}\qquad\Lambda=\frac{h}{\sqrt{2\pi mk_BT}}\qquad Z=\frac{z^N}{N!}`},
r`$\Lambda$ es la **longitud de onda térmica**. $F=-k_BT\ln Z$ da $p=\frac{Nk_BT}{V}$, $E=\frac32Nk_BT$ y la entropía de Sackur-Tetrode de una vez. Si la molécula gira y vibra, $z$ se multiplica por $z_{\text{rot}}$ y $z_{\text{vib}}$: los grados de libertad **independientes** multiplican $Z$ y suman $F$.`]},
{t:'Fluctuaciones y equivalencia',p:[
r`La segunda derivada de $\ln Z$ da la dispersión de la energía:`,
{f:r`\langle E^2\rangle-\langle E\rangle^2=\frac{\partial^2\ln Z}{\partial\beta^2}=k_BT^2C_V`},
r`Cuánto **fluctúa** un sistema en equilibrio y cuánto **responde** al calentarlo son la misma cosa. Es el primer ejemplo de los teoremas de fluctuación y respuesta. Como $C_V\propto N$, la fluctuación relativa va como $\frac{1}{\sqrt N}$. Para un cuerpo grande, tener la energía fija o tener fija la temperatura da los mismos resultados, y se usa la colectividad más cómoda, que casi siempre es esta.`,
r`$Z$ es una suma de funciones suaves. ¿Cómo puede salir de ella un salto brusco, como la congelación del agua? Solo si hay **infinitos** términos. Una transición de fase, hablando con rigor, existe solo en el límite $N\to\infty$ ([[F08.10]]).`]}]},
formulas:[
{n:'Función de partición',f:r`Z=\sum_ie^{-\beta E_i}`,d:r`$\beta=\frac{1}{k_BT}$. Suma sobre todos los estados.`},
{n:'Probabilidad',f:r`p_i=\frac{e^{-\beta E_i}}{Z}`,d:'Sistema en contacto con un baño térmico.'},
{n:'Energía media',f:r`\langle E\rangle=-\frac{\partial\ln Z}{\partial\beta}`,d:r`Con $\beta=\frac{1}{k_BT}$.`},
{n:'Energía libre',f:r`F=-k_BT\ln Z`,d:r`$S=-\frac{\partial F}{\partial T}$, $p=-\frac{\partial F}{\partial V}$.`},
{n:'Fluctuaciones',f:r`\sigma_E^2=k_BT^2C_V`,d:'Dispersión de la energía en equilibrio.'}],
ejemplo:{t:'Imanes diminutos en un campo',p:[
r`Una sal tiene $6,0\cdot10^{23}$ iones, cada uno con un momento magnético $\mu_B=9,27\cdot10^{-24}\ud{J/T}$ que solo puede apuntar a favor o en contra de un campo de $5,0\ud{T}$. ¿Qué proporción apunta a favor a $300\ud{K}$ y a $1,0\ud{K}$? ¿Cuánto vale la energía a $1,0\ud{K}$? ¿Y la entropía?`,
{pasos:[
['Energías',r`$\mp\mu_BB=\mp4,64\cdot10^{-23}\ud{J}$. $x=\frac{\mu_BB}{k_BT}$ vale $0,0112$ y $3,36$.`],
['Función de partición',r`$Z_1=e^x+e^{-x}$. A favor, $p=\frac{e^x}{e^x+e^{-x}}=\frac{1}{1+e^{-2x}}$.`],
['Proporciones',r`A $300\ud{K}$, $50,6\ud{\%}$. A $1,0\ud{K}$, $99,88\ud{\%}$.`],
['Energía a 1 K',r`$-N\mu_BB\operatorname{tgh} x=-27,9\cdot0,9976=-27,8\ud{J}$.`],
['Entropía a 1 K',r`$-k_BN\sum p\ln p=0,0093\,Nk_B=0,077\ud{J/K}$, frente a $5,74$ a $300\ud{K}$.`]]}],
fin:['Si ahora se aísla la sal y se baja el campo despacio, la entropía no cambia. Eso obliga a que tampoco cambie x, y la temperatura baja en la misma proporción que el campo. Es la desimanación adiabática, con la que se llega a milésimas de kelvin.'],
comprueba:[['9.274e-24*5/(1.381e-23*300)',0.01119,''],['9.274e-24*5/1.381e-23',3.358,''],['100/(1+exp(-2*0.01119))',50.56,''],['100/(1+exp(-2*3.358))',99.88,''],['6e23*9.274e-24[J/T]*5[T]*tanh(3.358)',27.75,'J'],['-(0.99879*ln(0.99879)+0.00121*ln(0.00121))*1000',9.34,''],['0.00934*6e23*1.381e-23[J/K]',0.0774,'J/K']]},
ejercicios:[
{nivel:'base',p:'Tres estados tienen pesos 1, 0,6 y 0,4. ¿Qué tanto por ciento de probabilidad tiene el primero?',calc:'1/(1+0.6+0.4)',r:50,u:'%',pista:'Divide entre la suma.',sol:r`$\frac{1}{2}=50\ud{\%}$.`},
{nivel:'base',p:'Un sistema tiene 4 estados con la misma energía. ¿Qué tanto por ciento corresponde a cada uno?',calc:'1/4',r:25,u:'%',pista:'Todos pesan lo mismo.',sol:r`$\frac{100}{4}=25\ud{\%}$, a cualquier temperatura.`},
{nivel:'intermedio',p:'Un nivel con energía cero tiene 1 estado, y otro, con energía igual a k_BT, tiene 3. ¿Cuánto vale Z?',calc:'1+3*exp(-1)',r:2.1,u:'',pista:'Cuenta cada estado.',sol:r`$1+3\cdot0,368=2,1$.`},
{nivel:'intermedio',p:'Un oscilador tiene saltos de 0,2 eV. ¿Cuál es su energía media a 1000 K sin contar la del punto cero, en meV?',calc:'200[meV]/(exp(0.2/0.08617)-1)',r:21.8,u:'meV',pista:r`$\frac{\hbar\omega}{e^{\hbar\omega/k_BT}-1}$, con $k_BT=0,0862\ud{eV}$.`,sol:r`$\frac{200}{e^{2,321}-1}=21,8\ud{meV}$, mucho menos que $86\ud{meV}$.`},
{nivel:'carrera',p:'¿Cuánto fluctúa la energía de 1 mol de gas de átomos sueltos a 300 K, en nanojulios?',calc:'sqrt(1.381e-23[J/K]*(300[K])^2*1.5*8.314[J/K])',r:3.94,u:'nJ',pista:r`$\sqrt{k_BT^2C_V}$.`,sol:r`$\sqrt{1,381\cdot10^{-23}\cdot9\cdot10^4\cdot12,47}=3,94\cdot10^{-9}\ud{J}=3,94\ud{nJ}$, frente a $3741\ud{J}$.`},
{nivel:'carrera',p:'¿Cuánto mide la longitud de onda térmica de un electrón (9,109·10⁻³¹ kg) a 300 K, en nanómetros?',calc:'6.626e-34[J*s]/sqrt(2*pi*9.109e-31[kg]*1.381e-23[J/K]*300[K])',r:4.3,u:'nm',pista:r`$\frac{h}{\sqrt{2\pi mk_BT}}$.`,sol:r`$\frac{6,626\cdot10^{-34}}{1,54\cdot10^{-25}}=4,3\cdot10^{-9}\ud{m}=4,3\ud{nm}$. En un metal hay un electrón cada $0,2\ud{nm}$: no es un gas clásico.`}],
errores:[
['Sumar sobre niveles en lugar de estados','Un nivel con g estados cuenta g veces.'],
['Creer que el estado más probable tiene la energía media','El estado más probable es siempre el de menor energía. Hay muchos más de energía alta, y eso compensa.'],
['Aplicarlo a partículas idénticas dividiendo siempre entre N!','Vale si hay muchas más celdas que partículas. Si no, hacen falta las estadísticas cuánticas.']],
test:[
['base','¿Qué es un baño térmico?',['Agua muy caliente','Algo tan grande que su temperatura no cambia','Un sistema aislado'],1,'Como la habitación para una taza.'],
['base','Con mucho frío, ¿qué estados se ven?',['Los de menor energía','Todos por igual','Los de mayor energía'],0,'No hay presupuesto para más.'],
['base','¿Qué cuenta, más o menos, la función de partición?',['Las moléculas que hay','La energía total','Los estados que están al alcance'],2,'Crece con la temperatura.'],
['intermedio','¿Qué minimiza un sistema en contacto con un baño?',['Su energía','Su energía libre','Su entropía'],1,r`$F=E-TS$.`],
['intermedio','¿Por qué tiene un pico la capacidad calorífica de dos niveles?',['Porque cambia de fase','Porque hay rozamiento','Porque con mucho calor ya está todo repartido'],2,'No hay más niveles a los que subir.'],
['intermedio','Dos grados de libertad independientes, ¿cómo se combinan en Z?',['Se multiplican','Se suman','Se restan'],0,'Y las energías libres se suman.'],
['carrera','¿Qué cuenta en realidad el factor de Boltzmann?',['Los choques del sistema','Las partículas del sistema','Los microestados que pierde el baño'],2,'Al ceder esa energía.'],
['carrera','¿Con qué se relaciona la fluctuación de la energía?',['Con la capacidad calorífica','Con la presión','Con el volumen'],0,r`$k_BT^2C_V$.`],
['carrera','¿Por qué no hay transiciones de fase bruscas en un sistema pequeño?',['Porque no tiene temperatura','Porque Z es una suma finita de funciones suaves','Porque no intercambia calor'],1,'Hace falta N infinito.']],
resumen:[r`En un baño a temperatura $T$, cada estado tiene probabilidad $\frac{e^{-E/k_BT}}{Z}$.`,r`De $Z$ sale todo: $\langle E\rangle=-\frac{\partial\ln Z}{\partial\beta}$ y $F=-k_BT\ln Z$.`,'Los grados de libertad independientes multiplican Z.',r`Las fluctuaciones de energía son $k_BT^2C_V$, despreciables en cuerpos grandes.`],
fuentes:[['David Tong, Universidad de Cambridge · Statistical Physics, The Fundamentals of Statistical Mechanics (en inglés)',TONG+'S1.html'],['Wikipedia · Colectividad canónica',wiki('Colectividad_can%C3%B3nica')],['Wikipedia · Función de partición (física)',wiki('Funci%C3%B3n_de_partici%C3%B3n_(f%C3%ADsica)')]]
})

ampliar('F08.06',{
minutos:50,
pregunta:'¿Por qué cuesta más calentar un gas de nitrógeno que uno de helio?',
clave:r`Porque una molécula de nitrógeno puede **girar**, y un átomo de helio, no. El calor que entra se reparte entre todas las maneras de moverse. A temperatura alta, cada una se lleva la misma parte, $\frac12k_BT$: es la **equipartición**. A temperatura baja algunas no participan, y ese fallo fue una de las primeras pistas de la física cuántica.`,
objetivos:['Contar los términos cuadráticos de la energía.','Predecir capacidades caloríficas.','Explicar por qué se congelan los grados de libertad.','Usar los modelos de Einstein y Debye.'],
requiere:['F08.05','F07.05'],
abre:['F08.09','F14.04'],
matematicas:[
{t:'Repartir a partes iguales',p:[
r`Si entran $100\ud{J}$ y hay $5$ sitios donde guardarlos, cada uno se queda $20$. Si solo nos fijamos en $3$ de los sitios, los que se notan en el termómetro, allí hay $60$. Cuantos más sitios escondidos, menos sube la temperatura.`]},
{nivel:'carrera',t:'Por qué un cuadrado da un medio',p:[
r`La media de $ax^2$ con peso $e^{-\beta ax^2}$ es $-\frac{\partial}{\partial\beta}\ln\int e^{-\beta ax^2}\dd x$. La integral va como $\beta^{-1/2}$, y su logaritmo, como $-\frac12\ln\beta$. La derivada da $\frac{1}{2\beta}=\frac12k_BT$, sin que importe $a$.`]}],
niveles:{
base:[
{t:'¿Dónde se guarda el calor?',p:[
'Un átomo de helio solo puede ir de un lado a otro. Toda la energía que recibe se convierte en velocidad, y la temperatura sube. Una molécula de nitrógeno son dos átomos unidos, como una pesa de gimnasio. Además de viajar, **gira**. Parte de la energía va al giro, y el termómetro no lo nota.',
{tabla:{cab:['Gas','Maneras de moverse','Calor por mol y grado, sin dejar que se expanda (J)'],filas:[['Helio, argón','3: viajar en tres direcciones','12,5'],['Nitrógeno, oxígeno','5: además, girar de dos maneras','20,8'],['Vapor de agua','6: girar de tres maneras','25 y algo más']]}},
'Cada manera de moverse se lleva lo mismo, unos 4,2 julios por mol y por grado. El reparto es democrático.']},
{t:'El misterio de las que no cuentan',p:[
'Hay un problema. Los dos átomos del nitrógeno están unidos por algo parecido a un muelle, y pueden **vibrar**. Habría que sumar también esa manera de moverse. Pero los experimentos decían que no. Y el hidrógeno, muy frío, ¡deja hasta de girar!',
'A finales del siglo XIX nadie lo entendía. Lord Kelvin lo llamó una de las dos nubes que oscurecían el cielo de la física. La solución fue que la energía se reparte en **paquetes**. Para vibrar hace falta un paquete entero, y es caro. A temperatura ambiente, casi ningún choque lo tiene. Es como una máquina que solo acepta billetes de 50 cuando la gente lleva monedas.']}],
intermedio:[
{t:'El teorema de equipartición',p:[
r`Cada término **cuadrático** de la energía, como $\frac12mv_x^2$, $\frac12I\omega^2$ o $\frac12kx^2$, tiene en equilibrio una energía media`,
{f:r`\left\langle E_{\text{término}}\right\rangle=\tfrac12k_BT`},
r`Con $f$ términos por molécula, $U=\frac f2nRT$ y`,
{f:r`C_V=\frac f2R\qquad C_p=C_V+R\qquad\gamma=\frac{C_p}{C_V}=1+\frac2f`},
r`Un oscilador tiene **dos** términos, cinético y potencial, y cuenta $k_BT$. En un sólido, cada átomo oscila en tres direcciones: $6$ términos, y $C=3R=24,9\ud{J/(mol\,K)}$. Es la ley de **Dulong y Petit**, de $1819$. La cumplen el cobre, el plomo o el hierro, pero no el diamante, que da $6$.`]},
{t:'Grados congelados',p:[
r`Un modo cuya energía va en saltos $\Delta E$ solo participa si $k_BT\gtrsim\Delta E$. Se usa una temperatura característica, $\frac{\Delta E}{k_B}$:`,
{tabla:{cab:['Molécula','Giro (K)','Vibración (K)'],filas:[['Hidrógeno','88','6300'],['Nitrógeno','2,9','3390'],['Oxígeno','2,1','2270'],['Cloro','0,35','805']]}},
r`A $300\ud{K}$, todas giran y casi ninguna vibra, salvo el cloro, que lo hace a medias.`,
{figura:(()=>{
  // Hidrógeno: 3/2 + giro (suma sobre niveles, con orto y para en equilibrio «congelado» 3:1) + vibración de Einstein.
  const rot=T=>{const c=(a)=>{let z=0,e=0,e2=0;for(let J=a;J<40;J+=2){const x=J*(J+1)*87.6/T,w=(2*J+1)*Math.exp(-x);z+=w;e+=w*x;e2+=w*x*x}return z?e2/z-(e/z)**2:0};return .25*c(0)+.75*c(1)}
  const vib=T=>{const x=6300/T;return x>300?0:x*x*Math.exp(-x)/(1-Math.exp(-x))**2}
  return grafica({x:[1,4],y:[0,4],ejeX:'logaritmo decimal de la temperatura en kelvin (1 = 10 K, 2 = 100 K, 3 = 1000 K)',ejeY:'capacidad calorífica / R',titulo:'Capacidad calorífica del hidrógeno a volumen constante',series:[{f:l=>{const T=10**l;return 1.5+rot(T)+vib(T)}},{puntos:[[1,1.5],[4,1.5]],color:'var(--gris)',raya:true},{puntos:[[1,2.5],[4,2.5]],color:'var(--gris)',raya:true},{puntos:[[1,3.5],[4,3.5]],color:'var(--gris)',raya:true}]})
})(),pie:'Tres escalones: solo viaja, además gira y además vibra. En la realidad se rompe antes de llegar al tercero.'}]}],
carrera:[
{t:'Giro y vibración cuánticos',p:[
r`Un rotor tiene energías $\frac{\hbar^2}{2I}J(J+1)$, con $2J+1$ estados cada una. Si $T$ es mucho mayor que $\Theta_r=\frac{\hbar^2}{2Ik_B}$, la suma se hace integral y $z_{\text{rot}}=\frac{T}{\sigma\Theta_r}$. $\sigma$ es el número de simetría: $2$ si los dos átomos son iguales. Da $C=R$, y el giro alrededor del eje de la molécula no cuenta, porque su $I$ es diminuto y su $\Theta$, de millones de kelvin.`,
r`El hidrógeno tiene una rareza. Con los espines de sus protones paralelos (**orto**) solo puede tener $J$ impar, y con antiparalelos (**para**), par. El paso de una forma a otra tarda días. Al licuarlo hay que acelerar esa conversión con un catalizador, porque libera más calor del necesario para evaporarlo.`]},
{t:'Einstein y Debye',p:[
r`En $1907$, Einstein trató el sólido como $3N$ osciladores cuánticos de la **misma** frecuencia:`,
{f:r`C=3R\left(\frac{\Theta_E}{T}\right)^2\frac{e^{\Theta_E/T}}{\left(e^{\Theta_E/T}-1\right)^2}`},
r`Explicó el diamante: enlaces fuertes y átomos ligeros, $\Theta_E=1320\ud{K}$, congelado a temperatura ambiente. Pero a temperaturas muy bajas cae demasiado deprisa. **Debye** usó los modos reales, las ondas sonoras, con todas las frecuencias hasta una máxima:`,
{f:r`C=9R\left(\frac{T}{\Theta_D}\right)^3\int_0^{\Theta_D/T}\frac{x^4e^x}{(e^x-1)^2}\,\dd x\;\xrightarrow{\;T\ll\Theta_D\;}\;\frac{12\pi^4}{5}R\left(\frac{T}{\Theta_D}\right)^3`},
r`Las ondas largas tienen muy poca energía y siguen activas aunque haga mucho frío. De ahí el $T^3$, que se mide con gran precisión. $\Theta_D$ vale $105\ud{K}$ en el plomo, $343$ en el cobre y $2230$ en el diamante. En los metales, a pocos kelvin, asoma además un término lineal, el de los electrones ([[F08.08]]).`]},
{t:'Lo que no cumple el teorema',p:[
r`Hacen falta un término **cuadrático**, la física **clásica** y el equilibrio. Para una partícula ultrarrelativista, $E=pc$, y la media es $3k_BT$, no $\frac32k_BT$. En general, $\left\langle q\frac{\partial H}{\partial q}\right\rangle=k_BT$. Y si hay infinitos modos, como en la radiación dentro de una cavidad, la equipartición les da infinita energía: la **catástrofe ultravioleta** ([[F08.09]]).`]}]},
formulas:[
{n:'Equipartición',f:r`\langle E\rangle=\tfrac12k_BT`,d:'Por cada término cuadrático, con física clásica.'},
{n:'Gas ideal',f:r`C_V=\frac f2R\qquad\gamma=1+\frac2f`,d:r`$f=3$ si es de átomos sueltos, $5$ con moléculas de dos.`},
{n:'Dulong y Petit',f:r`C=3R`,d:'Sólidos a temperatura alta, por mol de átomos.'},
{n:'Modelo de Einstein',f:r`C=3R\,x^2\frac{e^x}{(e^x-1)^2}`,d:r`$x=\frac{\Theta_E}{T}$.`},
{n:'Ley de Debye',f:r`C=\frac{12\pi^4}{5}R\left(\frac{T}{\Theta_D}\right)^3`,d:r`Para $T\ll\Theta_D$.`}],
ejemplo:{t:'El enigma del diamante',p:[
r`Con el modelo de Einstein y $\Theta_E=1320\ud{K}$, calcula la capacidad calorífica del diamante a $300\ud{K}$ y a $1000\ud{K}$. Compárala con el valor clásico. ¿Cuánto calor hace falta para calentar un grado un diamante de un quilate, $0,20\ud{g}$, a $300\ud{K}$?`,
{pasos:[
['A 300 K',r`$x=4,40$. $x^2=19,4$ y $\frac{e^x}{(e^x-1)^2}=0,0126$. Producto, $0,243$.`],
['Capacidad',r`$24,9\cdot0,243=6,1\ud{J/(mol\,K)}$. El valor medido es $6,1$.`],
['A 1000 K',r`$x=1,32$ y el factor es $0,867$: $21,6\ud{J/(mol\,K)}$.`],
['El quilate',r`$\frac{0,20}{12,01}=0,0167\ud{mol}$, y $0,10\ud{J}$ por grado.`]]}],
fin:['Con una sola idea, que la vibración va en paquetes, un cuarto del valor clásico deja de ser un misterio. Fue la primera vez que los cuantos se aplicaron a la materia y no a la luz, seis años antes del átomo de Bohr.'],
comprueba:[['4.4^2*exp(4.4)/(exp(4.4)-1)^2',0.2430,''],['3*8.314[J/mol/K]*4.4^2*exp(4.4)/(exp(4.4)-1)^2',6.06,'J/mol/K'],['3*8.314[J/mol/K]*1.32^2*exp(1.32)/(exp(1.32)-1)^2',21.6,'J/mol/K'],['0.2[g]/(12.01[g/mol])*6.06[J/mol/K]*1[K]',0.1009,'J'],['2.5*8.314[J/mol/K]',20.79,'J/mol/K']]},
ejercicios:[
{nivel:'base',p:'Una molécula tiene 5 maneras de guardar energía y recibe 60 unidades. ¿Cuánto va a cada una?',calc:'60/5',r:12,u:'',pista:'A partes iguales.',sol:r`$\frac{60}{5}=12$.`},
{nivel:'base',p:'¿Cuánto calor hay que dar a 2 moles de helio, sin que se expandan, para calentarlos 10 K? Usa 12,5 J por mol y grado.',calc:'2[mol]*12.5[J/mol/K]*10[K]',r:250,u:'J',pista:'Multiplica.',sol:r`$2\cdot12,5\cdot10=250\ud{J}$.`},
{nivel:'intermedio',p:'¿Cuánto vale γ para un gas cuyas moléculas tienen 6 términos cuadráticos?',calc:'1+2/6',r:1.33,u:'',pista:r`$1+\frac2f$.`,sol:r`$1+\frac26=1,33$.`},
{nivel:'intermedio',p:'Con la ley de Dulong y Petit, ¿qué calor específico tiene el plomo, de 207,2 g/mol, en J/(kg·K)?',calc:'3*8.314[J/mol/K]/(0.2072[kg/mol])',r:120,u:'J/kg/K',pista:r`$\frac{3R}{M}$.`,sol:r`$\frac{24,9}{0,2072}=120\ud{J/(kg\,K)}$. El medido es $129$.`},
{nivel:'carrera',p:'El cobre tiene una temperatura de Debye de 343 K. ¿Cuánto vale su capacidad calorífica de la red a 10 K, en mJ/(mol·K)?',calc:'12*pi^4/5*8314*(10/343)^3',r:48.2,u:'',pista:r`$\frac{12\pi^4}{5}R\left(\frac{T}{\Theta_D}\right)^3$.`,sol:r`$1944\cdot\left(\frac{10}{343}\right)^3=0,0482\ud{J/(mol\,K)}=48,2\ud{mJ/(mol\,K)}$, $500$ veces menos que $3R$.`},
{nivel:'carrera',p:'El cloro tiene una temperatura de vibración de 805 K. ¿Qué fracción de R aporta la vibración a 300 K?',calc:'(805/300)^2*exp(805/300)/(exp(805/300)-1)^2',r:0.566,u:'',pista:r`$x^2\frac{e^x}{(e^x-1)^2}$.`,sol:r`$x=2,683$, y sale $0,566$. En total, $C_V=3,07R=25,5\ud{J/(mol\,K)}$, como se mide.`}],
errores:[
['Contar tres giros en una molécula de dos átomos','Alrededor de su propio eje no gira: el paquete de energía sería gigantesco.'],
[r`Dar $\frac12k_BT$ a un oscilador`,r`Tiene dos términos, cinético y potencial. Le toca $k_BT$.`],
['Aplicar la equipartición siempre','Falla si el salto de energía es mayor que $k_BT$.']],
test:[
['base','¿Por qué cuesta más calentar el nitrógeno que el helio?',['Porque también gira','Porque pesa más','Porque hay más moléculas en un mol'],0,'Parte de la energía va al giro.'],
['base','¿Qué le toca a cada manera de moverse?',['Más a la más rápida','Todo a una sola','Lo mismo a todas'],2,'Si no está congelada.'],
['base','¿Por qué no vibra casi el nitrógeno a temperatura ambiente?',['Porque su enlace es rígido del todo','Porque la energía para vibrar va en paquetes caros','Porque gira demasiado deprisa'],1,'Casi ningún choque trae un paquete entero.'],
['intermedio',r`¿Cuánto vale $C_V$ de un gas de átomos sueltos?`,[r`$R$`,r`$\frac32R$`,r`$\frac52R$`],1,'Tres términos cuadráticos.'],
['intermedio','¿Qué capacidad calorífica tiene un sólido muy caliente, por mol de átomos?',[r`$3R$`,r`$\frac32R$`,r`$6R$`],0,'Seis términos por átomo.'],
['intermedio','¿Cuándo participa un modo con saltos de energía ΔE?',['Siempre','Cuando la presión es alta',r`Cuando $k_BT$ es comparable a $\Delta E$ o mayor`],2,'Si no, está congelado.'],
['carrera','¿Qué mejoró Debye respecto a Einstein?',['Añadió los electrones','Tuvo en cuenta todas las frecuencias de las ondas del sólido','Quitó los cuantos'],1,r`Y salió el $T^3$.`],
['carrera',r`¿Cuál es la energía media de una partícula con $E=pc$ en tres dimensiones?`,[r`$\frac32k_BT$`,r`$\frac12k_BT$`,r`$3k_BT$`],2,'No es cuadrática en el momento.'],
['carrera','¿Por qué hay que catalizar la conversión del hidrógeno al licuarlo?',['Porque al pasar de orto a para libera calor','Porque si no explota','Porque no giraría'],0,'Evaporaría el líquido durante días.']],
resumen:[r`Cada término cuadrático de la energía se lleva $\frac12k_BT$.`,r`Gas ideal: $C_V=\frac f2R$. Sólido: $3R$.`,'Un modo cuyo salto de energía es mayor que $k_BT$ está congelado.',r`A temperatura muy baja, un sólido aislante sigue la ley $T^3$ de Debye.`],
fuentes:[['OpenStax · Física universitaria, 2.3 Capacidad calorífica y equipartición de energía',OS+'2-3-capacidad-calorifica-y-equiparticion-de-energia'],['Wikipedia · Teorema de equipartición',wiki('Teorema_de_equipartici%C3%B3n')],['Wikipedia · Modelo de Debye',wiki('Modelo_de_Debye')]]
})

ampliar('F08.07',{
minutos:45,
pregunta:'¿Cómo sabe la hemoglobina cuándo coger oxígeno y cuándo soltarlo?',
clave:r`No lo sabe: es estadística. En los pulmones hay mucho oxígeno, y lo más probable es que los huecos estén llenos. En los músculos hay poco, y lo más probable es que se vacíen. Cuando un sistema intercambia **partículas** además de energía, manda el **potencial químico**, el precio de traer una más.`,
objetivos:['Interpretar el potencial químico.','Escribir la gran función de partición.','Deducir la isoterma de Langmuir.','Calcular fluctuaciones del número de partículas.'],
requiere:['F08.05'],
abre:['F08.08','Q06.09','B11.05'],
matematicas:[
{t:'Lleno o vacío',p:[
r`Si «lleno» pesa $3$ y «vacío» pesa $1$, la probabilidad de estar lleno es $\frac{3}{3+1}=0,75$. Si el peso de «lleno» se duplica, $\frac67=0,86$, no el doble. Por mucho que crezca, nunca pasa de $1$: se **satura**.`]},
{nivel:'intermedio',t:'Curva de saturación',p:[
r`$\frac{x}{1+x}$ empieza como $x$ y acaba en $1$. Vale $\frac12$ cuando $x=1$. Aparece en la adsorción, en las enzimas y en los receptores de las células.`]}],
niveles:{
base:[
{t:'Un aparcamiento',p:[
'Un aparcamiento tiene plazas. Cada coche paga por entrar y se va cuando quiere. Si fuera hay muchos coches buscando sitio, estará casi lleno. Si hay pocos, medio vacío. Nadie asigna las plazas.',
'Con las moléculas ocurre igual. Una superficie, una proteína o una esponja tienen **huecos**, y fuera hay un gas o un líquido con más o menos moléculas. Dos cosas cuentan:',
{lista:['**Cuánto hay fuera.** Más presión o más concentración, más huecos llenos.','**Cuánto gusta el sitio.** Si la molécula gana energía al entrar, se queda más tiempo.']},
'Con más temperatura, las moléculas se sueltan con más facilidad. Por eso un filtro de carbón activo usado se limpia calentándolo.']},
{t:'El precio de una partícula más',p:[
'El **potencial químico** es el precio de añadir una partícula al sistema. Las partículas van de donde es alto a donde es bajo, igual que el calor va de donde hay más temperatura. En el equilibrio, el precio es el mismo en todas partes.',
'Un ejemplo: el azúcar se reparte por el café, aunque nadie remueva. Y una planta sube agua hasta las hojas porque en el aire seco el agua tiene un potencial químico mucho más bajo que en la tierra.',
'La **hemoglobina** tiene cuatro huecos para el oxígeno, y mejora el sistema: cuando se llena uno, los demás se vuelven más atractivos. Por eso se carga del todo en los pulmones y se descarga bien en los músculos. El monóxido de carbono ocupa los mismos huecos con una afinidad más de doscientas veces mayor, y por eso es tan peligroso.']}],
intermedio:[
{t:'La gran función de partición',p:[
r`El sistema intercambia energía y partículas con un depósito de temperatura $T$ y potencial químico $\mu$. La probabilidad de un estado con energía $E$ y $N$ partículas es`,
{f:r`p=\frac{e^{-(E-\mu N)/k_BT}}{\mathcal Z}\qquad\qquad\mathcal Z=\sum_{N}\sum_{i}e^{-(E_i-\mu N)/k_BT}`},
{f:r`\langle N\rangle=k_BT\,\frac{\partial\ln\mathcal Z}{\partial\mu}`},
r`$e^{\mu/k_BT}$ se llama **fugacidad**. Es la colectividad **gran canónica**, o macrocanónica.`,
r`El potencial químico de un gas ideal depende de su densidad: $\mu=k_BT\ln(n\Lambda^3)$, con $\Lambda$ la longitud de onda térmica. En condiciones corrientes $n\Lambda^3$ es minúsculo, y $\mu$, **negativo**: entrar en un gas diluido aumenta mucho la entropía, y no cuesta, sino que compensa.`]},
{t:'La isoterma de Langmuir',p:[
r`Un hueco puede estar vacío, con energía $0$, o lleno, con energía $-\varepsilon$. $\mathcal Z=1+e^{(\mu+\varepsilon)/k_BT}$, y la fracción de huecos llenos es`,
{f:r`\theta=\frac{p}{p+p_0}\qquad\qquad p_0=\frac{k_BT}{\Lambda^3}\,e^{-\varepsilon/k_BT}`},
r`Con $p=p_0$, la mitad. La mioglobina, que guarda oxígeno en el músculo, cumple esta curva. La hemoglobina, con sus cuatro huecos que se ayudan, se aproxima a $\frac{p^n}{p^n+p_0^n}$ con $n\approx2,8$: una curva en forma de **S**.`,
{figura:grafica({x:[0,14],y:[0,1.05],ejeX:'presión de oxígeno (kPa)',ejeY:'fracción de huecos llenos',titulo:'Saturación de oxígeno de la mioglobina y la hemoglobina',series:[{f:p=>p/(p+.37),nombre:'mioglobina'},{f:p=>p**2.8/(p**2.8+3.5**2.8),nombre:'hemoglobina'}],marcas:[{x:13,y:13**2.8/(13**2.8+3.5**2.8),texto:'pulmón'},{x:5,y:5**2.8/(5**2.8+3.5**2.8),texto:'músculo'}]}),pie:'La hemoglobina suelta en el músculo una parte de su carga. La mioglobina, que la recoge, sigue llena.'}]}],
carrera:[
{t:'El gran potencial',p:[
r`Con el mismo argumento que en la canónica, el depósito pierde microestados al ceder $E$ y $N$: $\ln\Omega_D\approx\text{cte}-\frac{E}{k_BT}+\frac{\mu N}{k_BT}$. La conexión con la termodinámica es el **gran potencial**,`,
{f:r`\Phi=-k_BT\ln\mathcal Z=F-\mu N=-pV`},
{f:r`\dd\Phi=-S\,\dd T-p\,\dd V-N\,\dd\mu`},
r`Que valga $-pV$ es muy práctico: de $\ln\mathcal Z=\frac{pV}{k_BT}$ sale directamente la ecuación de estado. Para el gas ideal, $\mathcal Z=\sum\frac{(z\,e^{\mu/k_BT})^N}{N!}=\exp(z\,e^{\mu/k_BT})$, $\langle N\rangle=\ln\mathcal Z$, y $pV=\langle N\rangle k_BT$ en una línea.`]},
{t:'Fluctuaciones del número',p:[
{f:r`\langle N^2\rangle-\langle N\rangle^2=k_BT\,\frac{\partial\langle N\rangle}{\partial\mu}=\langle N\rangle\,\frac{k_BT\,\langle N\rangle}{V}\,\kappa_T`},
r`con $\kappa_T$ la compresibilidad. En un gas ideal da $\langle N\rangle$: una distribución de **Poisson**, con dispersión $\sqrt N$. Cerca de un **punto crítico**, $\kappa_T\to\infty$ y las fluctuaciones de densidad se hacen gigantescas, del tamaño de la longitud de onda de la luz. El fluido se vuelve **lechoso**: es la opalescencia crítica.`]},
{t:'Para qué se inventó',p:[
r`Su gran ventaja aparece con partículas **idénticas** cuánticas. Con $N$ fijo, hay que repartir las partículas entre los niveles respetando el total, y la suma es imposible. Si $N$ es libre, cada **nivel** es un sistema independiente, y`,
{f:r`\mathcal Z=\prod_k\mathcal Z_k`},
r`Para cada nivel basta con sumar sobre cuántas partículas contiene: $0$ o $1$ si son fermiones, cualquier número si son bosones. En la ficha siguiente se hace en dos líneas. Los fotones son un caso especial: se crean y se destruyen sin precio, y $\mu=0$ ([[F08.09]]). En una **reacción química**, el equilibrio es $\sum\nu_i\mu_i=0$, y de ahí sale la ley de acción de masas ([[Q06.03]]).`]}]},
formulas:[
{n:'Gran función de partición',f:r`\mathcal Z=\sum e^{-(E-\mu N)/k_BT}`,d:'Sobre todos los estados y números de partículas.'},
{n:'Número medio',f:r`\langle N\rangle=k_BT\,\frac{\partial\ln\mathcal Z}{\partial\mu}`,d:r`Con $T$ y $V$ fijos.`},
{n:'Gran potencial',f:r`\Phi=-k_BT\ln\mathcal Z=-pV`,d:r`La energía libre que corresponde a un sistema abierto.`},
{n:'Gas ideal',f:r`\mu=k_BT\ln(n\Lambda^3)`,d:r`$\Lambda=\frac{h}{\sqrt{2\pi mk_BT}}$.`},
{n:'Isoterma de Langmuir',f:r`\theta=\frac{p}{p+p_0}`,d:'Un hueco por sitio, sin influencia entre vecinos.'}],
ejemplo:{t:'Argón pegado a una superficie',p:[
r`Cada hueco de una superficie atrae un átomo de argón, de $39,95\ud{u}$, con $0,20\ud{eV}$. Hay $10^5\ud{Pa}$ de argón. ¿Qué fracción de huecos está llena a $300\ud{K}$ y a $150\ud{K}$? Usa el modelo de Langmuir, sin contar las vibraciones del átomo pegado.`,
{pasos:[
['Longitud térmica a 300 K',r`$\Lambda=1,59\cdot10^{-11}\ud{m}$, y $\Lambda^3=4,05\cdot10^{-33}\ud{m^3}$.`],
['Presión de media carga',r`$p_0=\frac{4,14\cdot10^{-21}}{4,05\cdot10^{-33}}\,e^{-7,74}=1,02\cdot10^{12}\cdot4,37\cdot10^{-4}=4,5\cdot10^8\ud{Pa}$.`],
['Fracción a 300 K',r`$\frac{10^5}{4,5\cdot10^8}=0,0002$: casi vacía.`],
['A 150 K',r`$\Lambda^3$ es $2^{3/2}$ veces mayor, $1,15\cdot10^{-32}$. $p_0=1,81\cdot10^{11}\cdot e^{-15,47}=3,5\cdot10^4\ud{Pa}$.`],
['Fracción a 150 K',r`$\frac{10^5}{1,35\cdot10^5}=0,74$.`]]}],
fin:['De dos huecos de cada diez mil a tres de cada cuatro, con solo enfriar a la mitad. Por eso las trampas frías de los laboratorios atrapan casi todo el gas que queda. Y midiendo cuánto nitrógeno se pega a 77 K se sabe la superficie de un polvo: la de un gramo de carbón activo es como la de varias pistas de tenis.'],
comprueba:[['(6.62607e-34/sqrt(2*pi*39.95*1.66054e-27*1.380649e-23*300))^3*1e33',4.05,''],['1.380649e-23*300/4.05e-33*exp(-0.2/0.025852)/1e8',4.47,''],['1.380649e-23*150/1.1455e-32*exp(-0.2/0.012926)/1e4',3.44,''],['1/(1+0.344)',0.744,''],['1/(1+4470)*1e4',2.24,'']]},
ejercicios:[
{nivel:'base',p:'«Lleno» pesa 4 y «vacío» pesa 1. ¿Qué tanto por ciento de los huecos están llenos?',calc:'4/5',r:80,u:'%',pista:'Divide entre la suma.',sol:r`$\frac45=80\ud{\%}$.`},
{nivel:'base',p:'Un filtro tiene 2000 huecos y el 35 % están ocupados. ¿Cuántos quedan libres?',calc:'2000*0.65',r:1300,u:'',pista:'El 65 % restante.',sol:r`$2000\cdot0,65=1300$.`},
{nivel:'intermedio',p:'La mioglobina tiene la mitad de los huecos llenos a 0,37 kPa de oxígeno. ¿Qué tanto por ciento tiene a 3 kPa?',calc:'3/(3+0.37)',r:89,u:'%',pista:r`$\frac{p}{p+p_0}$.`,sol:r`$\frac{3}{3,37}=89\ud{\%}$.`},
{nivel:'intermedio',p:'Con n = 2,8 y 3,5 kPa de media carga, ¿qué tanto por ciento de la hemoglobina está cargado a 5 kPa?',calc:'1/(1+exp(2.8*ln(3.5/5)))',r:73.1,u:'%',pista:r`$\frac{1}{1+(p_0/p)^n}$.`,sol:r`$\left(\frac{3,5}{5}\right)^{2,8}=0,368$. $\frac{1}{1,368}=73,1\ud{\%}$.`},
{nivel:'carrera',p:'¿Cuánto vale el potencial químico del helio (Λ = 5,04·10⁻¹¹ m) a 300 K y 10⁵ Pa, en eV?',calc:'0.025852*ln(1e5/(1.381e-23*300)*(5.04e-11)^3)',r:-0.327,u:'',pista:r`$k_BT\ln(n\Lambda^3)$.`,sol:r`$n\Lambda^3=3,09\cdot10^{-6}$. $0,02585\cdot(-12,69)=-0,327\ud{eV}$ (el signo menos: compensa entrar).`},
{nivel:'carrera',p:'¿Cuántas moléculas de media hay en un cubo de aire de 100 nm de lado a 300 K y 10⁵ Pa, y qué desviación típica en tanto por ciento? Da la desviación.',calc:'1/sqrt(1e5[Pa]*(100[nm])^3/(1.381e-23[J/K]*300[K]))',r:0.644,u:'%',pista:r`$\frac{1}{\sqrt N}$.`,sol:r`$N=2,41\cdot10^4$, y $\frac{1}{\sqrt N}=0,644\ud{\%}$. Esas variaciones dispersan la luz y hacen azul el cielo.`}],
errores:[
['Creer que las partículas van siempre de más a menos concentración','Van de más a menos potencial químico. Con una atracción o un campo, no es lo mismo.'],
['Extrañarse de un potencial químico negativo','En un gas clásico lo es siempre, por la entropía que se gana.'],
['Usar Langmuir cuando los huecos se influyen','La hemoglobina coopera, y su curva es otra.']],
test:[
['base','¿Hacia dónde van las partículas?',['Hacia donde el potencial químico es menor','Hacia donde hay más partículas','Hacia arriba'],0,'Como el calor hacia lo frío.'],
['base','¿Qué le pasa a un filtro de carbón al calentarlo?',['Atrapa más','No cambia','Suelta lo que había atrapado'],2,'A más temperatura, más fácil es escaparse.'],
['base','¿Por qué suelta oxígeno la sangre en los músculos?',['Porque los músculos lo piden','Porque allí hay menos oxígeno','Porque la sangre va más despacio'],1,'Y lo más probable es que los huecos se vacíen.'],
['intermedio','¿Qué se intercambia en la colectividad gran canónica?',['Solo energía','Nada','Energía y partículas'],2,'Con temperatura y potencial químico fijos.'],
['intermedio','¿Qué fracción de huecos está llena cuando la presión vale $p_0$?',['La mitad','Todos','Ninguno'],0,r`$\frac{p}{p+p_0}$.`],
['intermedio','¿Por qué tiene forma de S la curva de la hemoglobina?',['Porque tiene un solo hueco','Porque sus cuatro huecos se ayudan','Porque se destruye con el oxígeno'],1,'Es cooperación.'],
['carrera',r`¿A qué es igual el gran potencial?`,[r`$pV$`,r`$-pV$`,r`$TS$`],1,'De ahí sale la ecuación de estado.'],
['carrera','¿Por qué se usa esta colectividad con partículas cuánticas idénticas?',['Porque cada nivel se trata por separado','Porque no tienen energía','Porque su número es siempre pequeño'],0,'Sin la atadura de un total fijo.'],
['carrera','¿Por qué se vuelve lechoso un fluido en su punto crítico?',['Por las impurezas','Porque se congela','Por sus enormes fluctuaciones de densidad'],2,'Dispersan la luz.']],
resumen:['El potencial químico es el precio de añadir una partícula, y se iguala en el equilibrio.',r`Cada estado pesa $e^{-(E-\mu N)/k_BT}$.`,r`Un hueco simple sigue la curva de Langmuir, $\frac{p}{p+p_0}$.`,'Con partículas cuánticas, cada nivel se trata por separado.'],
fuentes:[['Wikipedia · Colectividad macrocanónica',wiki('Colectividad_macrocan%C3%B3nica')],['David Tong, Universidad de Cambridge · Statistical Physics, The Fundamentals of Statistical Mechanics (en inglés)',TONG+'S1.html']]
})

ampliar('F08.08',{
minutos:55,
pregunta:'¿Por qué no se aplasta una estrella muerta bajo su propio peso?',
clave:r`Porque sus electrones no caben dos en el mismo estado. Aunque esté fría, los obliga a apilarse en energías cada vez mayores, y eso empuja hacia fuera. Las partículas se dividen en dos familias: los **fermiones**, que no comparten estado, y los **bosones**, que prefieren compartirlo. De ahí salen los metales, las enanas blancas, los láseres y los superfluidos.`,
objetivos:['Distinguir fermiones y bosones.','Deducir las dos distribuciones.','Calcular la energía de Fermi.','Explicar la condensación de Bose-Einstein.'],
requiere:['F08.07'],
abre:['F08.09','F14.05','F16.05','F13.10'],
matematicas:[
{t:'Tres reglas para sentarse',p:[
r`Dos personas y tres sillas. Si se distinguen y pueden compartir, $3\cdot3=9$ maneras. Si son **indistinguibles** y pueden compartir, $6$. Si son indistinguibles y **no** pueden compartir, $3$. Cambiar la regla para contar cambia las probabilidades.`]},
{nivel:'intermedio',t:'La densidad de estados',p:[
r`$g(E)\,\dd E$ es el número de estados con energía entre $E$ y $E+\dd E$. Para partículas libres crece como $\sqrt E$. El número de partículas es la suma de estados por su ocupación: $\int g(E)\,f(E)\,\dd E$.`]}],
niveles:{
base:[
{t:'Dos familias',p:[
{tabla:{cab:['','Fermiones','Bosones'],filas:[['Regla','Como máximo uno en cada estado','Todos los que quieran'],['Ejemplos','Electrones, protones, neutrones','Fotones, átomos de helio 4'],['Comparación','Butacas numeradas de un teatro','Gente en un concierto, hacia el escenario'],['Consecuencia','La materia ocupa sitio','Láseres y superfluidos']]}},
'Con calor y pocas partículas no se nota la diferencia: hay tantos estados libres que nadie coincide. Con frío o muy apretadas, lo cambia todo.',
{figura:(()=>{
  // Ocho partículas a temperatura cero: bosones, todos abajo; fermiones, dos por nivel (dos espines).
  const p=[];for(const [x,t] of [[70,'bosones'],[330,'fermiones']]){for(let i=0;i<5;i++)p.push(['linea',x,200-38*i,x+160,200-38*i,{color:'var(--gris)'}]);p.push(['texto',x+80,232,t])}
  for(let i=0;i<8;i++)p.push(['circulo',82+19.5*i,191,8,{color:'var(--c1)',relleno:'var(--c1)'}],['circulo',330+55+50*(i%2),191-38*Math.floor(i/2),8,{color:'var(--c2)',relleno:'var(--c2)'}])
  return esquema({alto:250,titulo:'Ocho bosones y ocho fermiones a temperatura cero',piezas:p})
})(),pie:'Los bosones caben todos en el nivel más bajo. Los electrones, solo de dos en dos, con espines opuestos.'}]},
{t:'Lo que se consigue con cada una',p:[
'**Fermiones.** En un metal, los electrones llenan los niveles desde abajo, como el agua un vaso. Los de arriba van a más de mil kilómetros por segundo, aunque el metal esté en el cero absoluto. En una **enana blanca**, una estrella muerta del tamaño de la Tierra, esa agitación obligada sostiene el peso. Si pasa de 1,4 veces la masa del Sol ya no puede, y se hunde.',
'**Bosones.** Al enfriar mucho un gas de ciertos átomos, de golpe una gran parte cae en el mismo estado y se comporta como **una sola onda**. Es un condensado de Bose-Einstein. Se predijo en 1925 y se consiguió en 1995, a unas cien milmillonésimas de grado del cero absoluto. El helio líquido, por debajo de 2,17 K, se vuelve **superfluido**: fluye sin viscosidad y se escapa trepando por las paredes del vaso.']}],
intermedio:[
{t:'Las dos distribuciones',p:[
r`El número medio de partículas en un estado de energía $E$ es`,
{f:r`f_{FD}=\frac{1}{e^{(E-\mu)/k_BT}+1}\qquad\qquad f_{BE}=\frac{1}{e^{(E-\mu)/k_BT}-1}`},
r`Solo cambia un signo. Si la exponencial es enorme, el $\pm1$ no importa y las dos dan el factor de Boltzmann.`,
{figura:grafica({x:[-3,5],y:[0,3],ejeX:'(E − μ) / k·T',ejeY:'ocupación media de un estado',titulo:'Las tres estadísticas',series:[{puntos:Array.from({length:161},(_,i)=>-3+i/20).map(x=>[x,1/(Math.exp(x)+1)]),nombre:'Fermi-Dirac'},{puntos:Array.from({length:241},(_,i)=>.285+i*4.715/240).map(x=>[x,1/(Math.exp(x)-1)]),nombre:'Bose-Einstein'},{puntos:Array.from({length:241},(_,i)=>-1.09+i*6.09/240).map(x=>[x,Math.exp(-x)]),nombre:'Maxwell-Boltzmann',raya:true}]}),pie:'Muy por encima de μ coinciden. Los fermiones nunca pasan de 1.'}]},
{t:'La energía de Fermi',p:[
r`A $T=0$, los fermiones llenan todos los estados hasta una energía máxima, $E_F$. Con espín $\frac12$ y $n$ partículas por volumen,`,
{f:r`E_F=\frac{\hbar^2}{2m}\left(3\pi^2n\right)^{2/3}\qquad\qquad p=\tfrac25\,n\,E_F`},
r`En el cobre, $E_F=7,0\ud{eV}$, lo que correspondería a $81\,000\ud{K}$. A temperatura ambiente solo se pueden excitar los electrones cercanos a $E_F$, uno de cada cien. Eso resolvió un enigma: los electrones conducen la electricidad como un gas libre, pero casi no cuentan en el calor específico.`,
r`La presión existe a temperatura **cero**. Es la presión de degeneración, y no depende de que haga calor.`]}],
carrera:[
{t:'Dos líneas de deducción',p:[
r`Con la gran función de partición, cada estado va por su cuenta. Con $x=e^{-(E-\mu)/k_BT}$,`,
{f:r`\mathcal Z_{\text{fermi}}=1+x\qquad\qquad\mathcal Z_{\text{bose}}=1+x+x^2+\dots=\frac{1}{1-x}`},
r`y $\langle N\rangle=x\frac{\partial\ln\mathcal Z}{\partial x}$ da $\frac{x}{1+x}$ y $\frac{x}{1-x}$. El parámetro que decide si hay efectos cuánticos es $n\Lambda^3$: cuántas partículas hay en un cubo del tamaño de su longitud de onda térmica. Para el aire, $10^{-7}$. Para los electrones de un metal, $7000$.`]},
{t:'Fermiones casi degenerados',p:[
r`Con $T\ll T_F$, el desarrollo de **Sommerfeld** da`,
{f:r`C_V=\frac{\pi^2}{2}\,Nk_B\,\frac{T}{T_F}`},
r`lineal en $T$. En una enana blanca los electrones son relativistas, y con $E\approx pc$ la presión va como $n^{4/3}$ en vez de $n^{5/3}$. La gravedad crece igual de deprisa al contraerse la estrella, y hay una masa por encima de la cual no hay equilibrio: el **límite de Chandrasekhar**, $1,4$ masas solares. Un argumento de órdenes de magnitud lo da con constantes universales: $M\sim\left(\frac{\hbar c}{G}\right)^{3/2}\frac{1}{m_p^2}\approx1,9$ masas solares ([[F16.05]]).`]},
{t:'Condensación',p:[
r`Para bosones, $\mu$ tiene que estar por debajo del nivel más bajo. Al enfriar, $\mu\to0$, y los estados excitados pueden contener como máximo $2,612\frac{V}{\Lambda^3}$ partículas. Las que sobran van al estado fundamental:`,
{f:r`T_c=\frac{2\pi\hbar^2}{mk_B}\left(\frac{n}{2,612}\right)^{2/3}\qquad\qquad\frac{N_0}{N}=1-\left(\frac{T}{T_c}\right)^{3/2}`},
r`Es una transición de fase **sin fuerzas** entre las partículas, solo por estadística. Ocurre cuando las ondas de los átomos empiezan a solaparse. Con la densidad del helio líquido sale $3,1\ud{K}$, cerca de los $2,17$ reales, donde las interacciones sí cuentan. En dos dimensiones, un gas ideal no condensa a ninguna temperatura mayor que cero.`,
r`¿Y los **superconductores**? Los electrones son fermiones, pero se emparejan, y cada par se comporta casi como un bosón ([[F14.10]]). Que el espín decida la familia, semientero o entero, es el teorema de espín y estadística, que necesita la relatividad ([[F13.10]]).`]}]},
formulas:[
{n:'Fermi-Dirac',f:r`f=\frac{1}{e^{(E-\mu)/k_BT}+1}`,d:'Como máximo, 1 por estado.'},
{n:'Bose-Einstein',f:r`f=\frac{1}{e^{(E-\mu)/k_BT}-1}`,d:r`Hace falta $\mu$ menor que cualquier energía.`},
{n:'Energía de Fermi',f:r`E_F=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3}`,d:r`Espín $\frac12$, no relativista.`},
{n:'Presión de degeneración',f:r`p=\tfrac25nE_F`,d:'A temperatura cero.'},
{n:'Condensación de Bose-Einstein',f:r`T_c=\frac{2\pi\hbar^2}{mk_B}\left(\frac{n}{2,612}\right)^{2/3}`,d:'Gas ideal en tres dimensiones, sin espín.'}],
ejemplo:{t:'Del cobre a una enana blanca',p:[
r`El cobre tiene $8,49\cdot10^{28}$ electrones libres por metro cúbico. Calcula la energía de Fermi, la velocidad de los electrones más rápidos y la presión de degeneración. ¿Cuánto vale la energía de Fermi en una enana blanca con $10^{36}$ electrones por metro cúbico, con la fórmula no relativista?`,
{pasos:[
['Número de onda',r`$k_F=(3\pi^2n)^{1/3}=1,36\cdot10^{10}\ud{m^{-1}}$.`],
['Energía',r`$\frac{(\hbar k_F)^2}{2m}=1,13\cdot10^{-18}\ud{J}=7,05\ud{eV}$.`],
['Velocidad',r`$\frac{\hbar k_F}{m}=1,57\cdot10^6\ud{m/s}$.`],
['Presión',r`$\frac25\cdot8,49\cdot10^{28}\cdot1,13\cdot10^{-18}=3,8\cdot10^{10}\ud{Pa}$: $380\,000$ atmósferas.`],
['Enana blanca',r`$E_F\propto n^{2/3}$: $7,05\cdot(1,18\cdot10^7)^{2/3}=3,65\cdot10^5\ud{eV}$, comparable a los $511\ud{keV}$ de la masa del electrón.`]]}],
fin:['En la enana blanca ya asoma la relatividad. En el cobre, la presión de sus electrones es de cientos de miles de atmósferas, y la compensa la atracción de los iones. Por eso es tan difícil comprimir un metal.'],
comprueba:[['(1.0546e-34[J*s])^2*exp(2/3*ln(3*pi^2*8.49e28))*1[1/m^2]/(2*9.109e-31[kg])',7.04,'eV'],['1.0546e-34[J*s]*exp(1/3*ln(3*pi^2*8.49e28))*1[1/m]/(9.109e-31[kg])',1.574e6,'m/s'],['0.4*8.49e28[1/m^3]*7.04[eV]/1e9',38.3,'Pa'],['7.04*exp(2/3*ln(1e36/8.49e28))/1000',365,''],['2*pi*(1.0546e-34[J*s])^2/(6.646e-27[kg]*1.381e-23[J/K])*exp(2/3*ln(2.18e28/2.612))*1[1/m^2]',3.13,'K']]},
ejercicios:[
{nivel:'base',p:'Diez electrones ocupan niveles separados 1 eV, el más bajo en 0 eV y dos por nivel. ¿Qué energía tiene el de arriba a temperatura cero, en eV?',calc:'5-1',r:4,u:'',pista:'Llenan cinco niveles.',sol:r`Los niveles son $0$, $1$, $2$, $3$ y $4$: $5-1=4\ud{eV}$.`},
{nivel:'base',p:'¿Y cuánto suman las energías de los diez, en eV?',calc:'2*(0+1+2+3+4)',r:20,u:'',pista:'Dos por nivel.',sol:r`$2\cdot(0+1+2+3+4)=20\ud{eV}$. Si fueran bosones, $0$.`},
{nivel:'intermedio',p:'¿Qué ocupación media tiene un estado 0,1 eV por encima de μ en un metal a 300 K? En tanto por ciento.',calc:'1/(exp(0.1/0.02585)+1)',r:2.05,u:'%',pista:'Fermi-Dirac.',sol:r`$\frac{1}{e^{3,868}+1}=2,05\ud{\%}$.`},
{nivel:'intermedio',p:'La energía de Fermi del sodio es 3,24 eV. ¿A qué temperatura corresponde, en miles de kelvin?',calc:'3.24[eV]/(1.381e-23[J/K])/1000',r:37.6,u:'K',pista:r`$T_F=\frac{E_F}{k_B}$.`,sol:r`$\frac{5,19\cdot10^{-19}}{1,381\cdot10^{-23}}=37\,600\ud{K}$: $37,6$ miles de kelvin.`},
{nivel:'carrera',p:'¿Qué fracción de un gas ideal de bosones está en el condensado a la mitad de la temperatura crítica, en tanto por ciento?',calc:'(1-exp(1.5*ln(0.5)))',r:64.6,u:'%',pista:r`$1-\left(\frac{T}{T_c}\right)^{3/2}$.`,sol:r`$1-0,354=0,646=64,6\ud{\%}$.`},
{nivel:'carrera',p:'¿Cuánto vale la capacidad calorífica de los electrones del cobre a 300 K, en múltiplos de R por mol, con una temperatura de Fermi de 81 700 K?',calc:'pi^2/2*300/81700',r:0.0181,u:'',pista:r`$\frac{\pi^2}{2}\frac{T}{T_F}$.`,sol:r`$4,935\cdot0,00367=0,0181$, frente a $1,5$ de un gas clásico.`}],
errores:[
['Pensar que los electrones de un metal frío están quietos','Los de arriba van a más de un millón de metros por segundo, aun en el cero absoluto.'],
['Creer que la presión de degeneración es una repulsión eléctrica','Sale de la regla de un fermión por estado. Existiría sin carga.'],
['Llamar condensado a cualquier cosa muy fría','Los fermiones no condensan, salvo que se emparejen.']],
test:[
['base','¿Cuántos electrones caben en un mismo estado?',['Uno','Dos','Los que quieran'],0,'Dos por nivel, porque hay dos estados de espín.'],
['base','¿Qué sostiene una enana blanca?',['La fusión nuclear','La rotación','Que los electrones no pueden compartir estado'],2,'Presión de degeneración.'],
['base','¿Qué ocurre en un condensado de Bose-Einstein?',['Los átomos se ordenan en un cristal','Muchos átomos ocupan el mismo estado','Los átomos se paran y se separan'],1,'Se comportan como una sola onda.'],
['intermedio','¿Cuándo dan lo mismo las tres estadísticas?',[r`Cuando $E-\mu$ es mucho mayor que $k_BT$`,'Cuando T es cero','Nunca'],0,'El 1 del denominador deja de importar.'],
['intermedio','¿Por qué cuentan tan poco los electrones en el calor específico de un metal?',['Porque pesan poco','Porque hay pocos',r`Porque solo se excitan los cercanos a $E_F$`],2,'Los de abajo no tienen sitio libre al que saltar.'],
['intermedio','Comprimes un gas de Fermi a la octava parte de su volumen. ¿Qué le pasa a la energía de Fermi?',['Se multiplica por 8','Se multiplica por 4','No cambia'],1,r`$n^{2/3}$.`],
['carrera',r`¿Qué mide $n\Lambda^3$?`,['La presión','La energía por partícula','Lo cuántico que es un gas'],2,'Partículas por volumen de onda térmica.'],
['carrera','¿Por qué hay una masa máxima para una enana blanca?',['Porque con electrones relativistas la presión crece igual que la gravedad','Porque se queda sin electrones','Porque se enfría'],0,r`$n^{4/3}$ en lugar de $n^{5/3}$.`],
['carrera','¿Qué necesita un gas ideal de bosones para condensar?',['Que se atraigan entre sí','Que sus ondas se solapen','Que estén a presión muy alta'],1,'Basta la estadística.']],
resumen:['Los fermiones no comparten estado. Los bosones, sí.',r`Sus ocupaciones son $\frac{1}{e^{(E-\mu)/k_BT}\pm1}$.`,'A temperatura cero, los fermiones llenan hasta la energía de Fermi y ejercen presión.','Por debajo de una temperatura crítica, los bosones se acumulan en el estado más bajo.'],
fuentes:[['David Tong, Universidad de Cambridge · Statistical Physics, Quantum Gases (en inglés)',TONG+'S3.html'],['Wikipedia · Estadística de Fermi-Dirac',wiki('Estad%C3%ADstica_de_Fermi-Dirac')],['Wikipedia · Estadística de Bose-Einstein',wiki('Estad%C3%ADstica_de_Bose-Einstein')],['Wikipedia · Condensado de Bose-Einstein',wiki('Condensado_de_Bose-Einstein')]]
})

ampliar('F08.09',{
minutos:50,
pregunta:'¿Por qué se pone roja una plancha de hierro, y luego amarilla, al calentarla?',
clave:r`Todo cuerpo emite luz por estar caliente, y el color solo depende de la **temperatura**. A $700\ud{^\circ C}$ se ve roja, y a $1200$, amarilla. Explicar esa curva obligó a Max Planck, en $1900$, a suponer que la luz se intercambia en paquetes. Fue el nacimiento de la física cuántica.`,
objetivos:['Interpretar el espectro del cuerpo negro.','Usar las leyes de Wien y de Stefan-Boltzmann.','Explicar la catástrofe ultravioleta.','Deducir la ley de Planck.'],
requiere:['F08.06','F08.08','F07.04'],
abre:['F13.01','F16.02','F16.09'],
matematicas:[
{t:'La cuarta potencia',p:[
r`Si la temperatura se duplica, la energía emitida se multiplica por $2^4=16$. Si se triplica, por $81$. Un cuerpo a $6000\ud{K}$ emite $160\,000$ veces más por metro cuadrado que uno a $300$.`]},
{nivel:'carrera',t:'Dos integrales con sorpresa',p:[
r`$\int_0^\infty\frac{x^3}{e^x-1}\,\dd x=\frac{\pi^4}{15}=6,494$ y $\int_0^\infty\frac{x^2}{e^x-1}\,\dd x=2\,\zeta(3)=2,404$. La primera da la energía de la radiación y la segunda, el número de fotones.`]}],
niveles:{
base:[
{t:'El color de lo caliente',p:[
{tabla:{cab:['Objeto','Temperatura','Lo que más emite'],filas:[['Tu cuerpo','310 K','Infrarrojo, invisible para el ojo'],['Una brasa','1000 K','Infrarrojo, con algo de rojo'],['Filamento de bombilla','2700 K','Infrarrojo, con luz amarillenta'],['El Sol','5772 K','Luz visible, casi blanca'],['Estrella azul','20 000 K','Ultravioleta'],['El universo entero','2,7 K','Microondas']]}},
'Cuanto más caliente, más luz y más **azul**. Al revés que en los grifos: una llama azul está más caliente que una roja.',
'Las cámaras térmicas ven lo que emites tú. Los termómetros de frente, también. Y un astrónomo sabe la temperatura de una estrella con solo mirar su color.']},
{t:'El cuerpo negro',p:[
'Para estudiar esa luz se usa un objeto ideal que absorbe todo lo que le llega, el **cuerpo negro**. Uno casi perfecto es un horno cerrado con un agujerito: la luz que entra rebota hasta que se absorbe. Lo que sale por el agujero depende solo de la temperatura, sea de hierro o de barro.',
'A finales del siglo XIX, la teoría decía que ese horno debía emitir una cantidad **infinita** de ultravioleta. Evidentemente, no lo hace: no te fríes al abrir el horno de la cocina. Planck encontró la fórmula buena suponiendo que la energía de la luz va en paquetes, más caros cuanto más azul es. Para emitir ultravioleta hacen falta paquetes que un horno no puede pagar.']}],
intermedio:[
{t:'Las leyes',p:[
{f:r`B_\lambda(T)=\frac{2hc^2}{\lambda^5}\,\frac{1}{e^{hc/\lambda k_BT}-1}`},
r`Es la ley de **Planck**: la energía que sale por segundo, por metro cuadrado, por unidad de ángulo sólido y de longitud de onda. Contiene otras dos más antiguas:`,
{f:r`\lambda_{\max}\,T=2,898\cdot10^{-3}\ud{m\,K}\qquad\qquad j=\sigma T^4`},
r`**Wien**: el máximo se corre hacia el azul al calentar. **Stefan-Boltzmann**: la potencia total por metro cuadrado, con $\sigma=5,670\cdot10^{-8}\ud{W/(m^2\,K^4)}$. Un cuerpo real emite una fracción $\varepsilon$, su **emisividad**, igual a la fracción que absorbe (Kirchhoff).`,
{figura:(()=>{
  const B=T=>l=>{const x=14388/(l*T);return x>300?0:1.191e8/l**5/(Math.exp(x)-1)/1e7}
  return grafica({x:[0,2.5],y:[0,4.3],ejeX:'longitud de onda (μm)',ejeY:'emisión (10⁷ W/m² por sr y μm)',titulo:'Emisión de un cuerpo negro a tres temperaturas',series:[{f:l=>l<.05?0:B(6000)(l),nombre:'6000 K'},{f:l=>l<.05?0:B(5000)(l),nombre:'5000 K'},{f:l=>l<.05?0:B(4000)(l),nombre:'4000 K'},{puntos:[[.4,0],[.4,4.3]],color:'var(--gris)',raya:true},{puntos:[[.7,0],[.7,4.3]],color:'var(--gris)',raya:true}]})
})(),pie:'Entre las dos líneas a trazos está la luz visible. Una curva más caliente está por encima en todas las longitudes de onda.'}]},
{t:'La temperatura de un planeta',p:[
r`La Tierra recibe $S=1361\ud{W/m^2}$ sobre un disco, refleja un $30\ud{\%}$ y emite por toda su esfera, cuatro veces mayor. En equilibrio, $\frac{S(1-0,3)}{4}=\sigma T^4$, y $T=255\ud{K}$: $18$ grados bajo cero. La media real es de $15$ grados. La diferencia es el **efecto invernadero**: la atmósfera deja pasar la luz del Sol, pero absorbe el infrarrojo que emite el suelo y devuelve una parte.`]}],
carrera:[
{t:'La catástrofe y el remedio',p:[
r`En una cavidad de volumen $V$, el número de modos electromagnéticos con frecuencia entre $\nu$ y $\nu+\dd\nu$ es $\frac{8\pi V}{c^3}\nu^2\dd\nu$. Con la equipartición, cada uno tiene $k_BT$, y sale la ley de **Rayleigh-Jeans**,`,
{f:r`u(\nu)=\frac{8\pi\nu^2}{c^3}\,k_BT`},
r`que funciona a frecuencias bajas y diverge a las altas. Si la energía de cada modo solo puede ser $nh\nu$, su media es $\frac{h\nu}{e^{h\nu/k_BT}-1}$, la del oscilador de [[F08.05]] sin el punto cero, y`,
{f:r`u(\nu)=\frac{8\pi h\nu^3}{c^3}\,\frac{1}{e^{h\nu/k_BT}-1}`},
r`Planck lo vio como un truco matemático. Fue Einstein, en $1905$, quien se tomó en serio que la luz está hecha de cuantos.`]},
{t:'Un gas de fotones',p:[
r`Otra forma de verlo: los fotones son **bosones** con $\mu=0$, porque las paredes los crean y los destruyen a voluntad. $u(\nu)$ es la densidad de estados por $h\nu$ por la ocupación de Bose-Einstein. Al integrar,`,
{f:r`u=\frac{\pi^2k_B^4}{15\,\hbar^3c^3}\,T^4\qquad p=\frac u3\qquad s=\frac{4u}{3T}\qquad\sigma=\frac{2\pi^5k_B^4}{15\,h^3c^2}`},
r`El número de fotones va como $T^3$, unos $20\,000$ millones por cm³ a $1000\ud{K}$. No se conserva: al calentar la cavidad aparecen más. Einstein dedujo en $1917$ que el equilibrio entre átomos y fotones exige tres procesos: absorción, emisión espontánea y **emisión estimulada**, que es la base del láser.`]},
{t:'El cuerpo negro más perfecto',p:[
r`El fondo de microondas del universo es un espectro de Planck a $2,7255\ud{K}$ con desviaciones menores que una parte en diez mil. Lo midió el satélite COBE en $1990$, y es mejor que cualquier horno de laboratorio. Cuando el universo tenía $380\,000$ años estaba a $3000\ud{K}$. Desde entonces se ha estirado unas $1100$ veces. Al estirar todas las longitudes de onda por igual, un espectro de Planck **sigue siéndolo**, con la temperatura dividida por ese factor ([[F16.09]]). Hay unos $411$ fotones de aquellos en cada centímetro cúbico, también donde estás tú.`]}]},
formulas:[
{n:'Ley de Planck',f:r`B_\lambda=\frac{2hc^2}{\lambda^5}\frac{1}{e^{hc/\lambda k_BT}-1}`,d:'Por unidad de longitud de onda y de ángulo sólido.'},
{n:'Ley de Wien',f:r`\lambda_{\max}T=2,898\cdot10^{-3}\ud{m\,K}`,d:'Máximo por unidad de longitud de onda.'},
{n:'Stefan-Boltzmann',f:r`P=\varepsilon\,\sigma\,A\,T^4`,d:r`$\sigma=5,670\cdot10^{-8}\ud{W/(m^2\,K^4)}$.`},
{n:'Densidad de energía',f:r`u=\frac{4\sigma}{c}T^4`,d:r`Presión de la radiación, $\frac u3$.`},
{n:'Energía media de un modo',f:r`\langle E\rangle=\frac{h\nu}{e^{h\nu/k_BT}-1}`,d:r`Tiende a $k_BT$ a frecuencias bajas.`}],
ejemplo:{t:'La temperatura del Sol desde tu terraza',p:[
r`A la Tierra llegan $1361\ud{W/m^2}$ del Sol, que está a $1,496\cdot10^{11}\ud{m}$ y tiene $6,957\cdot10^8\ud{m}$ de radio. Halla su potencia, la temperatura de su superficie y dónde está el máximo de su espectro.`,
{pasos:[
['Potencia',r`$4\pi d^2\cdot1361=2,812\cdot10^{23}\cdot1361=3,83\cdot10^{26}\ud{W}$.`],
['Por metro cuadrado de Sol',r`$\frac{3,83\cdot10^{26}}{4\pi R^2}=6,29\cdot10^7\ud{W/m^2}$.`],
['Temperatura',r`$\left(\frac{6,29\cdot10^7}{5,670\cdot10^{-8}}\right)^{1/4}=5772\ud{K}$.`],
['Máximo',r`$\frac{2,898\cdot10^{-3}}{5772}=502\ud{nm}$, en el verde azulado.`]]}],
fin:['El máximo está en el verde, pero el Sol no se ve verde, porque emite de todos los colores y el ojo los mezcla en blanco. No hay estrellas verdes por la misma razón. Y no es casualidad que veamos justo donde el Sol más ilumina: nuestros ojos se hicieron aquí.'],
comprueba:[['4*pi*(1.496e11[m])^2*1361[W/m^2]/1e26',3.828,'W'],['1361*(1.496e11/6.957e8)^2/1e7',6.293,''],['sqrt(sqrt(1361*(1.496e11/6.957e8)^2/5.670e-8))',5772,''],['2.898e-3/5772*1e9',502,''],['sqrt(sqrt(1361*0.7/4/5.670e-8))',254.6,''],['2.404/pi^2*(1.380649e-23*2.7255/(1.0546e-34*2.998e8))^3/1e6',411,'']]},
ejercicios:[
{nivel:'base',p:'Una estufa pasa de 400 K a 800 K. ¿Cuántas veces más energía radia?',calc:'2^4',r:16,u:'',pista:'Va con la cuarta potencia.',sol:r`$2^4=16$.`},
{nivel:'base',p:'A 3000 K, el máximo de emisión está en 966 nm. ¿Dónde está a 6000 K, en nanómetros?',calc:'966/2',r:483,u:'',pista:'El doble de temperatura, la mitad de longitud de onda.',sol:r`$\frac{966}{2}=483\ud{nm}$, luz azul.`},
{nivel:'intermedio',p:'¿En qué longitud de onda emite más tu piel, a 307 K, en micrómetros?',calc:'2.898e-3/307*1e6',r:9.44,u:'',pista:'Ley de Wien.',sol:r`$\frac{2,898\cdot10^{-3}}{307}=9,44\cdot10^{-6}\ud{m}=9,44\ud{\mu m}$.`},
{nivel:'intermedio',p:'El filamento de una bombilla tiene 2700 K, 30 mm² y emisividad 0,35. ¿Qué potencia radia?',calc:'0.35*5.67e-8[W/m^2/K^4]*30[mm^2]*(2700[K])^4',r:31.6,u:'W',pista:r`$\varepsilon\sigma AT^4$.`,sol:r`$0,35\cdot5,67\cdot10^{-8}\cdot3\cdot10^{-5}\cdot5,31\cdot10^{13}=31,6\ud{W}$.`},
{nivel:'carrera',p:'¿Qué presión ejerce la radiación en el centro del Sol, a 15,7 millones de kelvin, en TPa?',calc:'4*5.670e-8[W/m^2/K^4]/(3*2.998e8[m/s])*(1.57e7[K])^4',r:15.3,u:'TPa',pista:r`$p=\frac{4\sigma}{3c}T^4$.`,sol:r`$2,52\cdot10^{-16}\cdot6,08\cdot10^{28}=1,53\cdot10^{13}\ud{Pa}=15,3\ud{TPa}$, menos de una milésima de la del gas.`},
{nivel:'carrera',p:'¿Qué ocupación media tiene un modo de luz de 500 nm en un horno a 1500 K? Multiplícala por 10⁹.',calc:'1e9/(exp(0.014388/(500e-9*1500))-1)',r:4.66,u:'',pista:r`$\frac{1}{e^{hc/\lambda k_BT}-1}$, con $\frac{hc}{k_B}=0,014388\ud{m\,K}$.`,sol:r`$e^{19,18}=2,15\cdot10^8$, y la inversa es $4,66\cdot10^{-9}$. Multiplicada por $10^9$, $4,66$: paquetes demasiado caros.`}],
errores:[
['Pensar que un cuerpo negro se ve siempre negro','Si está caliente, brilla. El Sol es casi un cuerpo negro.'],
['Creer que lo rojo está más caliente que lo azul','Al revés: el azul corresponde a temperaturas más altas.'],
['Usar grados Celsius en la ley de Stefan-Boltzmann','Con la cuarta potencia, el error es enorme. Siempre kelvin.']],
test:[
['base','¿Qué estrella está más caliente?',['Una roja','Una azul','Una amarilla'],1,'El máximo se corre hacia longitudes de onda cortas.'],
['base','¿De qué depende la luz que sale del agujero de un horno?',['Solo de su temperatura','Del material','Del tamaño del horno'],0,'Es un cuerpo negro.'],
['base','¿Por qué no se ve brillar a una persona a oscuras?',['Porque no emite nada','Porque refleja poco','Porque emite infrarrojo'],2,'Una cámara térmica sí lo ve.'],
['intermedio','¿Qué explica que la Tierra esté a 15 grados y no a 18 bajo cero?',['El calor de su interior','El efecto invernadero','La luz de la Luna'],1,'La atmósfera absorbe y devuelve infrarrojo.'],
['intermedio','¿Qué cumple la emisividad de un cuerpo?',['Es igual a la fracción que absorbe','Es siempre 1','Es mayor si brilla por reflejo'],0,'Ley de Kirchhoff.'],
['intermedio','Una curva de Planck más caliente, ¿cómo es respecto a otra más fría?',['Más alta solo en el azul','Igual de alta, pero desplazada','Más alta en todas las longitudes de onda'],2,'No se cruzan nunca.'],
['carrera','¿Qué causa la catástrofe ultravioleta?',['Dar la misma energía media a infinitos modos','Usar cuantos','Olvidar la relatividad'],0,'Equipartición.'],
['carrera','¿Cuánto vale el potencial químico de los fotones de una cavidad?',[r`$h\nu$`,r`$k_BT$`,'Cero'],2,'Se crean y se destruyen sin límite.'],
['carrera','El universo se expande al doble. ¿Qué le pasa al fondo de microondas?',['Deja de ser un espectro de Planck','Sigue siéndolo, con la mitad de temperatura','No cambia'],1,'Todas las longitudes de onda se estiran igual.']],
resumen:['Todo cuerpo emite radiación, y el espectro de uno negro solo depende de su temperatura.',r`Wien: $\lambda_{\max}T=2,898\ud{mm\,K}$. Stefan-Boltzmann: $\sigma T^4$.`,'La física clásica predecía una energía infinita. Los cuantos de Planck lo arreglan.','Es un gas de bosones con potencial químico cero. El mejor ejemplo es el fondo de microondas.'],
fuentes:[['Wikipedia · Cuerpo negro',wiki('Cuerpo_negro')],['Wikipedia · Ley de Planck',wiki('Ley_de_Planck')],['Wikipedia · Ley de Stefan-Boltzmann',wiki('Ley_de_Stefan-Boltzmann')],['David Tong, Universidad de Cambridge · Statistical Physics, Quantum Gases (en inglés)',TONG+'S3.html']]
})

ampliar('F08.10',{
minutos:55,
pregunta:'¿Cómo demostró un grano de polen que los átomos existen?',
clave:r`Visto al microscopio, un grano diminuto en agua no para de temblar. Lo empujan las moléculas, que no se reparten del todo igual a un lado y a otro. En $1905$, Einstein calculó cuánto debía alejarse, y Perrin lo midió. Las **fluctuaciones**, que en lo grande no se notan, en lo pequeño mandan. Y en los cambios de fase, vuelven a mandar en lo grande.`,
objetivos:['Calcular la distancia en una difusión.','Usar la relación de Einstein.','Explicar una transición de fase con un modelo.','Describir qué ocurre en un punto crítico.'],
requiere:['F08.01','F08.05'],
abre:['F14.09','B02.11'],
matematicas:[
{t:'El paseo del borracho',p:[
r`Se dan pasos a izquierda o derecha a cara o cruz. Tras $100$ pasos, la media es quedarse donde se estaba, pero lo **típico** es estar a unos $\sqrt{100}=10$ pasos. Tras $10\,000$, a $100$. Para llegar el doble de lejos hace falta **cuatro** veces más tiempo.`]},
{nivel:'intermedio',t:'Ecuaciones que se cumplen a sí mismas',p:[
r`$m=\operatorname{tgh}(am)$ tiene $m$ a los dos lados. Se resuelve probando: se pone un valor a la derecha, sale otro, se vuelve a poner. Con $a\le1$ siempre se acaba en $0$. Con $a>1$ aparecen otras dos soluciones, $m$ y $-m$.`]}],
niveles:{
base:[
{t:'El temblor que no cesa',p:[
'En 1827, el botánico Robert Brown vio que unas partículas del polen se movían sin parar en el agua. Pensó que estaban vivas, pero un polvo de piedra hacía lo mismo.',
'Son las moléculas de agua. Golpean el grano por todos lados, y en cada instante hay unas pocas más por uno que por otro. Una pelota de playa recibe tantos golpes que se compensan. Un grano de una milésima de milímetro, no.',
{figura:(()=>{
  // Paseo al azar con una semilla fija, para que el dibujo sea siempre el mismo.
  let s=7;const az=()=>{s=s*16807%2147483647;return s/2147483647},p=[[0,0]];for(let i=0;i<900;i++){const a=2*Math.PI*az(),u=p[i];p.push([u[0]+Math.cos(a),u[1]+Math.sin(a)])}
  const X=p.map(a=>a[0]),Y=p.map(a=>a[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),E=Math.min(500/(x1-x0),210/(y1-y0)),S=a=>[280+E*(a[0]-(x0+x1)/2),120-E*(a[1]-(y0+y1)/2)]
  const a=S(p[0]),b=S(p[900])
  return esquema({alto:240,titulo:'Camino de una partícula browniana',piezas:[['trazo',p.map((q,i)=>(i?'L':'M')+S(q).map(v=>v.toFixed(1)).join(' ')).join(''),{color:'var(--c1)',grosor:1}],['circulo',a[0],a[1],6,{color:'var(--c3)',relleno:'var(--c3)'}],['circulo',b[0],b[1],6,{color:'var(--c2)',relleno:'var(--c2)'}]]})
})(),pie:'Novecientos pasos al azar. Del punto verde al naranja hay mucho menos camino que el recorrido.'},
'Así se mueve también el azúcar en el café, el oxígeno dentro de una célula o el olor por una habitación. Para distancias cortas es rápido, y para largas, lentísimo. Una célula es pequeña por eso, y un animal grande necesita un corazón.']},
{t:'Cuando todos se ponen de acuerdo',p:[
'Calienta un imán y dejará de serlo a una temperatura exacta: 770 °C si es de hierro. Un grado menos, y vuelve a poder serlo. ¿Cómo «saben» todos los átomos que tienen que cambiar a la vez?',
'Cada átomo solo mira a sus vecinos y prefiere apuntar como ellos. El calor los despista. Con mucho calor, cada uno va por libre. Con poco, los grupos de acuerdo crecen, se contagian y ocupan todo. En medio hay un punto en que los grupos son de **todos los tamaños** a la vez. Se parece a una ovación: unos pocos aplausos se apagan, pero si hay bastantes, se levanta todo el teatro.']}],
intermedio:[
{t:'Difusión y la fórmula de Einstein',p:[
r`En un paseo al azar, el desplazamiento cuadrático medio crece con el **tiempo**, no con su cuadrado:`,
{f:r`\langle x^2\rangle=2Dt\qquad\text{(una dimensión)}\qquad\langle r^2\rangle=6Dt\qquad\text{(tres)}`},
r`$D$ es el coeficiente de **difusión**. Einstein lo relacionó con el rozamiento. Para una esfera de radio $a$ en un fluido de viscosidad $\eta$,`,
{f:r`D=\frac{k_BT}{6\pi\eta a}`},
r`Lo que empuja la partícula al azar y lo que la frena son **las mismas moléculas**. Midiendo $D$, $\eta$ y $a$ se obtiene $k_B$, y con $R$, el número de Avogadro. Jean Perrin lo hizo en $1908$, y se acabaron las dudas sobre la existencia de los átomos.`,
{tabla:{cab:['En agua','D (m²/s)','Tiempo para 10 μm','Tiempo para 1 cm'],filas:[['Oxígeno',r`$2\cdot10^{-9}$`,'8 ms','2 horas'],['Una proteína',r`$1\cdot10^{-10}$`,'0,2 s','2 días'],['Un grano de 1 μm',r`$4\cdot10^{-13}$`,'40 s','un año y medio']]}}]},
{t:'El modelo de Ising',p:[
r`Una cuadrícula de imanes que solo apuntan arriba o abajo, $s_i=\pm1$. Cada pareja de vecinos gana energía $J$ si coincide:`,
{f:r`E=-J\sum_{\text{vecinos}}s_i\,s_j`},
r`Si cada espín nota la **media** de sus $z$ vecinos, la imanación $m$ cumple`,
{f:r`m=\operatorname{tgh}\left(\frac{zJ\,m}{k_BT}\right)\qquad\qquad T_c=\frac{zJ}{k_B}`},
r`Por encima de $T_c$ solo vale $m=0$. Por debajo aparecen dos soluciones, arriba y abajo, y el sistema tiene que **elegir** una. Las reglas no distinguen arriba de abajo, pero el resultado sí. Se llama **ruptura espontánea de simetría**.`]}],
carrera:[
{t:'La ecuación de Langevin',p:[
r`Se añade a la segunda ley una fuerza al azar, $\xi(t)$:`,
{f:r`m\dot v=-\gamma v+\xi(t)\qquad\langle\xi(t)\,\xi(t')\rangle=2\gamma k_BT\,\delta(t-t')`},
r`La intensidad del ruido queda fijada por el rozamiento y la temperatura, porque en equilibrio tiene que salir $\langle\frac12mv^2\rangle=\frac12k_BT$. Es el teorema de **fluctuación y disipación**. Todo lo que frena, tiembla. En una resistencia eléctrica, el mismo teorema predice un voltaje de ruido, $\langle V^2\rangle=4k_BTR\,\Delta f$, medido por Johnson y explicado por Nyquist. Es el límite de cualquier amplificador.`,
r`Con muchas partículas independientes, la densidad cumple la ecuación de **difusión**, $\frac{\partial n}{\partial t}=D\nabla^2n$, la misma que la del calor.`]},
{t:'El punto crítico',p:[
r`Cerca de $T_c$, las magnitudes siguen **leyes de potencias**:`,
{f:r`m\sim(T_c-T)^\beta\qquad\chi\sim|T-T_c|^{-\gamma}\qquad\xi\sim|T-T_c|^{-\nu}`},
r`$\xi$ es el tamaño de los grupos de acuerdo, la **longitud de correlación**, y se hace infinito. El campo medio da $\beta=\frac12$. En dos dimensiones, Onsager resolvió el modelo de Ising de forma exacta en $1944$: $\beta=\frac18$ y $T_c=\frac{2J}{k_B\ln(1+\sqrt2)}=2,269\frac{J}{k_B}$, no $4$. En una dimensión no hay transición: una sola pareja en desacuerdo cuesta $2J$, pero puede estar en $N$ sitios, y la entropía siempre gana.`,
{figura:(()=>{
  const cm=t=>{let m=1;for(let i=0;i<400;i++)m=Math.tanh(4*m/t);return m},on=t=>t<2.2692?(1-Math.sinh(2/t)**-4)**.125:0
  return grafica({x:[0,5],y:[0,1.08],ejeX:'temperatura (J/k)',ejeY:'imanación',titulo:'Imanación del modelo de Ising en una cuadrícula',series:[{puntos:Array.from({length:500},(_,i)=>(i+1)/100).map(t=>[t,t<4?cm(t):0]),nombre:'campo medio'},{puntos:Array.from({length:500},(_,i)=>(i+1)/100).map(t=>[t,t<.2?1:on(t)]),nombre:'solución exacta'}]})
})(),pie:'El campo medio acierta en que hay una transición, pero no en dónde ni en cómo.'}]},
{t:'Universalidad',p:[
r`Lo asombroso: los **exponentes** no dependen de los detalles. El agua en su punto crítico, un imán de un solo eje y una mezcla de dos líquidos tienen todos $\beta=0,326$. Solo cuentan la **dimensión** del espacio y la **simetría** de lo que se ordena. Kenneth Wilson lo explicó en $1971$ con el **grupo de renormalización**. Si se mira el sistema con menos detalle, agrupando espines en bloques, sale otro modelo parecido con otros parámetros. Al repetirlo, los detalles microscópicos se borran. El punto crítico es un punto fijo de esa operación: se ve igual a cualquier escala.`,
r`Es una de las ideas más profundas de la física del siglo XX. Explica por qué se puede hacer ciencia de lo grande sin conocerlo todo de lo pequeño.`]}]},
formulas:[
{n:'Difusión',f:r`\langle x^2\rangle=2Dt`,d:'En cada dimensión. En tres, $6Dt$.'},
{n:'Relación de Einstein',f:r`D=\frac{k_BT}{6\pi\eta a}`,d:r`Esfera de radio $a$ en un fluido de viscosidad $\eta$.`},
{n:'Campo medio',f:r`m=\operatorname{tgh}\left(\frac{T_c}{T}\,m\right)`,d:r`$T_c=\frac{zJ}{k_B}$, con $z$ vecinos.`},
{n:'Ising en dos dimensiones',f:r`T_c=\frac{2J}{k_B\ln(1+\sqrt2)}`,d:'Solución exacta de Onsager.'},
{n:'Ruido de Johnson-Nyquist',f:r`\langle V^2\rangle=4k_BTR\,\Delta f`,d:r`$\Delta f$, anchura de la banda de frecuencias.`}],
ejemplo:{t:'Perrin y el número de Avogadro',p:[
r`Unas esferas de $0,50\ud{\mu m}$ de radio en agua a $20\ud{^\circ C}$, con $\eta=1,00\cdot10^{-3}\ud{Pa\,s}$, se desplazan en $30\ud{s}$ con $\langle x^2\rangle=25,7\ud{\mu m^2}$ a lo largo de un eje. ¿Cuánto valen $D$, $k_B$ y $N_A$?`,
{pasos:[
['Difusión',r`$D=\frac{25,7}{60}=0,428\ud{\mu m^2/s}=4,28\cdot10^{-13}\ud{m^2/s}$.`],
['Rozamiento',r`$6\pi\eta a=9,42\cdot10^{-9}\ud{kg/s}$.`],
['Boltzmann',r`$k_B=\frac{4,28\cdot10^{-13}\cdot9,42\cdot10^{-9}}{293,15}=1,38\cdot10^{-23}\ud{J/K}$.`],
['Avogadro',r`$\frac{8,314}{1,38\cdot10^{-23}}=6,0\cdot10^{23}\ud{mol^{-1}}$.`]]}],
fin:['Con un microscopio, un cronómetro y papel cuadriculado se cuentan las moléculas de un mol. Un desplazamiento de cinco micras en medio minuto no parece gran cosa. Pero convenció a los últimos incrédulos de que la materia está hecha de átomos.'],
comprueba:[['25.7/60',0.4283,''],['6*pi*1e-3[Pa*s]*0.5[μm]/1e-9',9.425,'kg/s'],['25.7/60*1e-12*6*pi*1e-3*0.5e-6/293.15*1e23',1.377,''],['8.314/1.377',6.038,''],['(10e-6)^2/(6*2e-9)*1000',8.33,''],['(0.01)^2/(6*2e-9)/3600',2.31,''],['2/ln(1+sqrt(2))',2.269,'']]},
ejercicios:[
{nivel:'base',p:'En un paseo al azar de 400 pasos de un metro, ¿a qué distancia típica se acaba del comienzo, en metros?',calc:'sqrt(400)',r:20,u:'',pista:'La raíz del número de pasos.',sol:r`$\sqrt{400}=20$ metros.`},
{nivel:'base',p:'Un perfume tarda 1 minuto en difundirse 20 cm. ¿Cuántos minutos tarda en recorrer 1 m, sin corrientes de aire?',calc:'5^2',r:25,u:'',pista:'Cinco veces más lejos, veinticinco veces más tiempo.',sol:r`$5^2=25$ minutos.`},
{nivel:'intermedio',p:'¿Qué coeficiente de difusión tiene un virus de 50 nm de radio en agua (1,0·10⁻³ Pa·s) a 300 K, en μm²/s?',calc:'1.381e-23[J/K]*300[K]/(6*pi*1e-3[Pa*s]*50[nm])',r:4.4,u:'μm^2/s',pista:r`$\frac{k_BT}{6\pi\eta a}$.`,sol:r`$\frac{4,14\cdot10^{-21}}{9,42\cdot10^{-10}}=4,4\cdot10^{-12}\ud{m^2/s}=4,4\ud{\mu m^2/s}$.`},
{nivel:'intermedio',p:'Una sinapsis mide 20 nm y un neurotransmisor difunde con D = 4·10⁻¹⁰ m²/s. ¿Cuánto tarda en cruzarla, en microsegundos? Usa una dimensión.',calc:'(20[nm])^2/(2*4e-10[m^2/s])',r:0.5,u:'μs',pista:r`$t=\frac{x^2}{2D}$.`,sol:r`$\frac{4\cdot10^{-16}}{8\cdot10^{-10}}=5\cdot10^{-7}\ud{s}=0,5\ud{\mu s}$.`},
{nivel:'carrera',p:'¿Qué voltaje eficaz de ruido da una resistencia de 1 MΩ a 300 K en una banda de 10 kHz, en microvoltios?',calc:'sqrt(4*1.381e-23[J/K]*300[K]*1[MΩ]*10[kHz])',r:12.9,u:'μV',pista:r`$\sqrt{4k_BTR\,\Delta f}$.`,sol:r`$\sqrt{1,66\cdot10^{-20}\cdot10^6\cdot10^4}=1,29\cdot10^{-5}\ud{V}=12,9\ud{\mu V}$.`},
{nivel:'carrera',p:'En el modelo de Ising exacto en dos dimensiones, ¿cuánto vale la imanación a T = 2 J/k_B?',calc:'sqrt(sqrt(sqrt(1-1/((exp(1)-exp(-1))/2)^4)))',r:0.911,u:'',pista:r`$m=\left[1-\frac{1}{\operatorname{senh}^4(2J/k_BT)}\right]^{1/8}$.`,sol:r`$\operatorname{senh}1=1,175$. $(1-0,524)^{1/8}=0,911$. Muy cerca de $T_c$ y aún casi todo alineado.`}],
errores:[
['Creer que la distancia crece con el tiempo','En la difusión crece con su raíz. A 100 veces más tiempo, 10 veces más lejos.'],
['Pensar que el movimiento browniano acabará parando','Es equilibrio, no un resto de agitación. Mientras haya temperatura, sigue.'],
['Decir que cada molécula empuja el grano de forma visible','Cada golpe es minúsculo. Se ve el efecto de las pequeñas diferencias entre billones de golpes.']],
test:[
['base','¿Qué mueve los granos de Brown?',['Que están vivos','Los golpes desiguales de las moléculas','La luz del microscopio'],1,'Hasta el polvo de piedra se mueve.'],
['base','¿Cuánto más tarda en difundirse algo el doble de lejos?',['El doble','Lo mismo','El cuádruple'],2,'La distancia va con la raíz del tiempo.'],
['base','¿Qué le pasa a un imán de hierro por encima de 770 °C?',['Deja de ser imán','Se hace más fuerte','Cambia de polos'],0,'El calor gana al acuerdo entre vecinos.'],
['intermedio','¿Qué relaciona la fórmula de Einstein?',['La masa con la energía','La difusión con el rozamiento','La luz con el calor'],1,'Las mismas moléculas empujan y frenan.'],
['intermedio',r`En el modelo de Ising, ¿cuántas soluciones para $m$ hay por debajo de $T_c$, además de cero?`,['Dos','Ninguna','Infinitas'],0,'Arriba y abajo.'],
['intermedio','¿Qué es una ruptura espontánea de simetría?',['Que se rompe un cristal','Que las leyes cambian con la temperatura','Que el resultado distingue lo que las reglas no distinguen'],2,'El sistema elige.'],
['carrera','¿Por qué no hay transición en el modelo de Ising de una dimensión?',['Porque la entropía de colocar un desacuerdo siempre gana','Porque no hay energía','Porque los espines no tienen vecinos'],0,r`$2J$ de coste frente a $k_BT\ln N$.`],
['carrera','¿Qué le pasa a la longitud de correlación en el punto crítico?',['Se anula','No cambia','Se hace infinita'],2,'Hay grupos de todos los tamaños.'],
['carrera','¿De qué dependen los exponentes críticos?',['Del tipo de átomos','De la dimensión y de la simetría','De la presión'],1,'Es la universalidad.']],
resumen:[r`En la difusión, $\langle x^2\rangle=2Dt$: lejos se llega muy despacio.`,r`$D=\frac{k_BT}{6\pi\eta a}$: lo que frena es lo mismo que empuja.`,'En una transición de fase, muchos elementos que solo miran a sus vecinos se ponen de acuerdo.','Cerca del punto crítico, sistemas muy distintos se comportan igual.'],
fuentes:[['Wikipedia · Movimiento browniano',wiki('Movimiento_browniano')],['Wikipedia · Modelo de Ising',wiki('Modelo_de_Ising')],['Wikipedia · Transición de fase',wiki('Transici%C3%B3n_de_fase')],['David Tong, Universidad de Cambridge · Statistical Physics, Phase Transitions (en inglés)',TONG+'S5.html']]
})
