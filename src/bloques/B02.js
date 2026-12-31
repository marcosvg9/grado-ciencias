// Bloque B02 · Biología molecular
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const MIC=(n,t,s)=>[`OpenStax · Microbiology, ${n} ${t} (en inglés)`,'https://openstax.org/books/microbiology/pages/'+s]
const ANA=(n,t,s)=>[`OpenStax · Anatomy and Physiology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/anatomy-and-physiology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]


ampliar('B02.01',{
minutos:55,
pregunta:'Todas tus células tienen los mismos genes. ¿Por qué una es neurona y otra, músculo?',
clave:r`Porque no usan los mismos. La información va del **ADN** al **ARN** y del ARN a la **proteína**, y en cada paso la célula decide cuánto hace. Un gen que no se transcribe es un libro cerrado. A este recorrido se le llama **dogma central**, aunque tiene desvíos conocidos.`,
objetivos:['Describir los pasos del flujo de información.','Distinguir gen, genoma, transcrito y proteína.','Interpretar las excepciones al recorrido habitual.','Calcular cuántas moléculas de ARN y de proteína mantiene una célula.'],
requiere:['B01.07','B01.08','B01.04'],
abre:['B02.02','B02.04','B02.06','B04.09'],
matematicas:[
{t:'Producción y pérdida',p:[
r`Una bañera con el grifo abierto y sin tapón alcanza un nivel fijo cuando entra lo mismo que sale. Si se fabrican $\beta$ moléculas por minuto y se pierde una fracción $\gamma$ de las que hay, el equilibrio está en $N=\frac\beta\gamma$.`]},
{nivel:'carrera',t:'De la semivida a la constante',p:[
r`Si cada molécula tiene la misma probabilidad de desaparecer por minuto, la cantidad baja como $e^{-\gamma t}$. La mitad se ha ido cuando $\gamma t=\ln2=0,693$. Así, $\gamma=\frac{\ln2}{t_{1/2}}$ y el nivel de equilibrio es $N=\frac{\beta\,t_{1/2}}{\ln2}$.`]}],
niveles:{
base:[
{t:'Del ADN a la proteína',p:[
{figura:esquema({alto:170,titulo:'Flujo de la información genética, de ADN a ARN y a proteína',piezas:[['texto',90,95,'**ADN**'],['flecha',130,90,235,90,''],['texto',182,75,'transcripción'],['texto',275,95,'**ARN**'],['flecha',315,90,425,90,''],['texto',370,75,'traducción'],['texto',480,95,'**Proteína**'],['trazo','M70 110C40 160 140 160 110 110',{color:'var(--c2)'}],['texto',90,165,'replicación',{color:'var(--c2)'}],['trazo','M265 115C240 150 140 150 118 108',{color:'var(--c3)',raya:true}],['texto',265,145,'transcripción inversa',{color:'var(--c3)'}]]}),pie:'El recorrido habitual va hacia la derecha. La transcripción inversa la hacen los retrovirus y algunas enzimas de nuestras células.'},
{lista:['**Replicación**: el ADN se copia antes de que la célula se divida.','**Transcripción**: un tramo de ADN, un gen, se copia en ARN.','**Traducción**: un ribosoma lee el ARN mensajero de tres en tres letras y monta la proteína.']},
'El ADN es el original, que se guarda. El ARN es una fotocopia que se usa y se tira. Gracias a ello una célula puede sacar muchas copias de un gen, o ninguna, sin tocar el original.']},
{t:'¿Qué es un gen?',p:[
'Un **gen** es un tramo de ADN que contiene las instrucciones de un producto con función, una proteína o un ARN. El conjunto de todo el ADN es el **genoma**.',
r`Una persona tiene unos $20\,000$ genes que codifican proteínas, menos que una planta de arroz. Las partes que se traducen ocupan alrededor del 1 % del genoma. En el resto hay interruptores que controlan los genes, genes de ARN, restos de virus antiguos y mucho ADN cuya función, si la tiene, no se conoce.`,
'Tener más genes o más ADN no significa ser más complejo. Una cebolla tiene cinco veces más ADN que tú.']}],
intermedio:[
{t:'Cómo se descubrió',p:[
{lista:['**Griffith (1928)**: bacterias inofensivas se volvían peligrosas al mezclarlas con restos de otras peligrosas. Algo pasaba de unas a otras.','**Avery, MacLeod y McCarty (1944)**: ese algo se destruía con enzimas que cortan ADN, y no con las que cortan proteínas o ARN.','**Hershey y Chase (1952)**: marcaron el ADN de un virus con fósforo y sus proteínas con azufre. Dentro de la bacteria entraba el fósforo.','**Crick (1958)**: formuló que la información de secuencia, una vez en la proteína, no puede volver al ácido nucleico.']},
'El enunciado de Crick es preciso. No dice que un gen dé una proteína, ni que el ARN no pueda pasar a ADN. Dice que no hay camino de vuelta desde la proteína.']},
{t:'Desvíos conocidos',p:[
{tabla:{cab:['Paso','Quién lo hace'],filas:[['ARN a ADN','Retrovirus como el VIH, la telomerasa y los retrotransposones'],['ARN a ARN','Muchos virus, como los de la gripe y la COVID-19'],['ADN a ARN sin proteína','Genes de ARN ribosómico, de transferencia y reguladores']]}},
'Los **priones** son proteínas mal plegadas que contagian su forma a otras iguales. No contradicen la regla: transmiten una forma, no una secuencia.',
r`En las bacterias, sin núcleo, el ribosoma empieza a traducir mientras el ARN aún se está copiando. En los eucariotas la transcripción ocurre en el núcleo y la traducción, fuera. En medio, el ARN se procesa ([[B02.05]]).`]}],
carrera:[
{t:'Cuántas moléculas hay',p:[
r`El número de ARN mensajeros $m$ y de proteínas $p$ de un gen sigue dos ecuaciones de producción y pérdida:`,
{f:r`\frac{\dd m}{\dd t}=\beta_m-\gamma_mm,\qquad\frac{\dd p}{\dd t}=k_pm-\gamma_pp`},
r`En equilibrio, $m=\frac{\beta_m}{\gamma_m}$ y $p=\frac{k_pm}{\gamma_p}$. El ARN se destruye en minutos en las bacterias y en horas en los animales. Las proteínas suelen durar mucho más. En una célula que crece, dividirse también las diluye, y si no se degradan, su «semivida» es el tiempo de división.`,
{figura:grafica({x:[0,60],y:[0,1.1],ejeX:'t (min)',ejeY:'nivel (parte del equilibrio)',titulo:'Subida del ARN y de la proteína tras encender un gen',series:[{f:t=>1-2**(-t/4),nombre:'ARN, semivida 4 min'},{f:t=>1-2**(-t/40),nombre:'molécula con semivida de 40 min'}]}),pie:'Lo que tarda una molécula en llegar a su nivel depende solo de su semivida, no de cuánta se fabrique.'},
r`Ahí hay un compromiso. Una proteína de vida corta responde deprisa, pero obliga a fabricarla sin parar.`]},
{t:'El ruido',p:[
r`Dos células idénticas en el mismo medio tienen cantidades distintas de cada proteína. Si los ARN aparecieran de uno en uno y al azar, su número seguiría una distribución de Poisson, con varianza igual a la media. Muchos genes se encienden a ráfagas, y la varianza es mayor. Con pocas moléculas, el azar decide: algunas bacterias activan un gen y sus hermanas no, y eso puede salvar a una parte de la población.`]},
{t:'ARN y proteína no van a la par',p:[
r`Al comparar genes distintos, la cantidad de ARN explica en muchas medidas entre un tercio y dos tercios de las diferencias en proteína. El resto se debe a que unos mensajeros se traducen mejor, a que unas proteínas duran más y al error de medida. Por eso medir ARN, que es fácil, no sustituye a medir proteína ([[B04.10]]).`]}]},
formulas:[
{n:'Longitud de la zona codificante',f:r`N=3\,(n+1)`,d:r`Nucleótidos para una proteína de $n$ aminoácidos, contando el codón de terminación.`},
{n:'Nivel de equilibrio',f:r`N=\frac{\beta}{\gamma}=\frac{\beta\,t_{1/2}}{\ln2}`,d:r`$\beta$ es la producción por unidad de tiempo y $\gamma$ la fracción que se pierde por unidad de tiempo.`},
{n:'Aproximación al equilibrio',f:r`N(t)=N_{\text{eq}}\left(1-2^{-t/t_{1/2}}\right)`,d:'Desde cero, con producción constante.'}],
ejemplo:{t:'Las copias de una enzima en una bacteria',p:[
r`Un gen da 3 ARN por minuto, con una semivida de 4 minutos. De cada ARN salen 20 proteínas por minuto. La proteína no se degrada y la bacteria, de $1\ud{fL}$, se divide cada 40 minutos. ¿Cuántas copias hay? ¿A qué concentración?`,
{pasos:[
['ARN en equilibrio',r`$\frac{3\cdot4}{0,693}=17,3$ moléculas.`],
['Producción de proteína',r`$17,3\cdot20=346$ por minuto.`],
['Proteína en equilibrio',r`Se diluye con un tiempo de 40 min: $\frac{346\cdot40}{0,693}=20\,000$ copias.`],
['Concentración',r`$\frac{20\,000}{6,022\cdot10^{23}\cdot10^{-15}}=3,3\cdot10^{-5}\ud{M}=33\ud{\mu M}$.`]]}],
fin:['Comprobación: una bacteria tiene unos tres millones de proteínas, así que esta sería el 0,7 % del total. Es una enzima abundante, con solo 17 mensajeros en cada momento.'],
comprueba:[['3*4/ln(2)',17.3,''],['3*4/ln(2)*20*40/ln(2)',19980,''],['19980/(6.022e23[mol^-1])/(1[fL])',33.2,'μM']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos nucleótidos ocupa la zona que codifica una proteína de 400 aminoácidos, con su codón de terminación?',calc:'3*(400+1)',r:1203,u:'',pista:'Tres letras por aminoácido, y tres más al final.',sol:r`$3\cdot401=1203$.`},
{nivel:'base',p:'Con 20 000 genes de 1500 nucleótidos codificantes de media y un genoma de 3100 millones, ¿qué porcentaje codifica proteínas?',calc:'20000*1500/3.1e9',r:.968,u:'%',pista:'Multiplica genes por longitud y divide por el total.',sol:r`$\frac{3\cdot10^7}{3,1\cdot10^9}=0,00968=0,968\ud{\%}$.`},
{nivel:'intermedio',p:'El gen de la distrofina mide 2,2 millones de nucleótidos. ¿Cuántas horas tarda en transcribirse a 40 nucleótidos por segundo?',calc:'2.2e6/(40[s^-1])',r:15.3,u:'h',pista:'Pasa los segundos a horas.',sol:r`$\frac{2,2\cdot10^6}{40}=55\,000\ud{s}=15,3\ud{h}$.`},
{nivel:'intermedio',p:'Cada posición del ADN puede ser una de cuatro letras: 2 bits. ¿Cuántos megabytes ocupa un genoma de 3100 millones de pares? (8 bits por byte, un megabyte son un millón de bytes)',calc:'3.1e9*2/8/1e6',r:775,u:'',pista:'Pasa a bits, luego a bytes.',sol:r`$\frac{3,1\cdot10^9\cdot2}{8}=7,75\cdot10^8$ bytes, es decir, 775 megabytes. Cabe en un CD.`},
{nivel:'carrera',p:'Un gen produce 2 ARN por minuto con una semivida de 5 minutos. ¿Cuántos hay en equilibrio?',calc:'2*5/ln(2)',r:14.4,u:'',pista:'Producción por semivida entre logaritmo de 2.',sol:r`$\frac{2\cdot5}{0,693}=14,4$.`},
{nivel:'carrera',p:'Una célula mantiene 10 ARN de un gen, cada uno da 20 proteínas por minuto, y la proteína solo se pierde por dilución, con una división cada 30 minutos. ¿Cuántas proteínas hay?',calc:'10*20*30/ln(2)',r:8660,u:'',pista:'La división hace de semivida.',sol:r`$\frac{10\cdot20\cdot30}{0,693}=8660$.`}],
errores:[
['Pensar que cada célula tiene solo los genes que usa','Casi todas tienen el genoma completo. Cambia qué genes están activos.'],
['Decir que los retrovirus rompen el dogma central','La regla de Crick prohíbe volver desde la proteína. Pasar de ARN a ADN estaba permitido.'],
['Suponer que más ARN siempre es más proteína','También cuentan la eficacia de la traducción y la duración de la proteína.']],
test:[
['base','¿Cómo se llama la copia de ADN a ARN?',['Traducción','Transcripción','Replicación'],1,'Traducir es pasar a proteína.'],
['base','¿Por qué una neurona y una célula muscular son distintas?',['Porque usan genes distintos','Porque tienen genes distintos','Porque una de ellas ha perdido el núcleo'],0,'El genoma es el mismo.'],
['base','¿Qué parte del genoma humano se traduce a proteínas?',['Alrededor de la mitad','Casi todo el genoma','Alrededor del 1 %'],2,'Lo demás incluye secuencias reguladoras, genes de ARN y repeticiones.'],
['intermedio','¿Qué entraba en la bacteria en el experimento de Hershey y Chase?',['El azufre de las proteínas','El fósforo del ADN','Los dos marcadores por igual'],1,'El ADN lleva fósforo y casi nada de azufre.'],
['intermedio','¿Qué paso no se ha observado nunca?',['De ARN a ADN','De ARN a ARN','De proteína a ARN'],2,'Es lo que excluye el dogma central.'],
['intermedio','¿Qué transmite un prion?',['Una forma','Una secuencia de ADN','Una secuencia de aminoácidos'],0,'La secuencia de la proteína no cambia.'],
['carrera','Se duplica la producción de una proteína sin cambiar su semivida. ¿Qué ocurre?',['Llega antes al nuevo nivel','El nivel no cambia','Se duplica el nivel, en el mismo tiempo'],2,'El tiempo de respuesta depende de la semivida.'],
['carrera','¿Qué precio paga una célula por responder deprisa con una proteína?',['Fabricarla y destruirla sin parar','Tener más copias del gen','Perder la capacidad de dividirse'],0,'Vida corta significa mucho recambio.'],
['carrera','El número de ARN de un gen tiene una varianza diez veces mayor que su media. ¿Qué indica?',['Que el gen está apagado','Que se transcribe a ráfagas','Que el ARN es muy estable en todas las células'],1,'Con llegadas independientes, media y varianza serían iguales.']],
resumen:['La información va de ADN a ARN y de ARN a proteína.','Lo que distingue a las células es qué genes usan.','No se conoce ningún paso de proteína a ácido nucleico.','El nivel de una molécula es el equilibrio entre lo que se fabrica y lo que se pierde.'],
fuentes:[BIO('15.1','The Genetic Code','15-1-the-genetic-code'),BIO('14.1','Historical Basis of Modern Understanding','14-1-historical-basis-of-modern-understanding'),MIC('11.1','The Functions of Genetic Material','11-1-the-functions-of-genetic-material'),wiki('Dogma central de la biología molecular','Dogma_central_de_la_biolog%C3%ADa_molecular')]
})

ampliar('B02.02',{
minutos:60,
pregunta:'¿Cómo copia una célula 6000 millones de letras en ocho horas sin casi equivocarse?',
clave:r`Trabaja en miles de sitios a la vez y revisa lo que escribe. La doble hélice se abre y cada cadena sirve de molde para la que falta. Es una copia **semiconservativa**: cada molécula hija lleva una cadena vieja y una nueva. La **ADN polimerasa** solo escribe de 5′ a 3′, y de esa limitación sale casi toda la complicación.`,
objetivos:['Explicar la replicación semiconservativa y cómo se demostró.','Describir la horquilla y sus proteínas.','Calcular tiempos de replicación según el número de orígenes.','Explicar el problema de los extremos y el papel de la telomerasa.'],
requiere:['B01.08','B02.01'],
abre:['B02.03','B03.10','B15.02'],
matematicas:[
{t:'Trabajo repartido',p:[
r`Si una persona escribe $v$ letras por segundo, $n$ personas que empiezan a la vez escriben $nv$. El tiempo para un texto de $N$ letras es $\frac{N}{nv}$. Desde cada origen salen dos horquillas, así que hay que contar dos escribientes por origen.`]},
{nivel:'intermedio',t:'Diluciones a la mitad',p:[
r`Dos cadenas viejas repartidas entre $2^n$ moléculas, tras $n$ divisiones, están en 2 moléculas de $2^n$. La fracción es $\frac{2}{2^n}=2^{1-n}$: 1, $\tfrac12$, $\tfrac14$…`]}],
niveles:{
base:[
{t:'Una cadena vieja y una nueva',p:[
'Para copiar el ADN se separan las dos cadenas y a cada una se le construye su pareja: frente a A se pone T y frente a G, C. Al terminar hay dos moléculas iguales, y cada una conserva la mitad de la original.',
'Lo demostraron Matthew Meselson y Franklin Stahl en 1958. Criaron bacterias con nitrógeno pesado y las pasaron a nitrógeno normal. Tras una división, todo el ADN tenía una densidad intermedia. Tras dos, la mitad era intermedia y la mitad, ligera. Solo la copia semiconservativa lo explica.']},
{t:'Los trabajadores de la horquilla',p:[
{tabla:{cab:['Proteína','Trabajo'],filas:[['Helicasa','Separa las dos cadenas'],['Proteínas de unión a cadena sencilla','Evitan que se vuelvan a juntar'],['Topoisomerasa','Quita la tensión que se acumula por delante'],['Primasa','Pone un trocito de ARN para empezar: el cebador'],['ADN polimerasa','Añade nucleótidos y corrige'],['Ligasa','Une los fragmentos']]}},
'La polimerasa solo añade letras en el extremo 3′. Una cadena, la **conductora**, se copia de un tirón. La otra va en sentido contrario y se copia a trozos, los **fragmentos de Okazaki**, que luego se unen. Es la cadena **retardada**.']}],
intermedio:[
{t:'Bacterias y eucariotas',p:[
{tabla:{cab:['','*Escherichia coli*','Célula humana'],filas:[['Tamaño del genoma','4,6 millones de pares','6200 millones (diploide)'],['Cromosomas','Uno, circular','46, lineales'],['Orígenes','Uno','Decenas de miles'],['Velocidad de cada horquilla','Unos 1000 pares por segundo','Unos 30 a 50 pares por segundo'],['Fragmentos de Okazaki','1000 a 2000 nucleótidos','100 a 200 nucleótidos']]}},
r`Con un solo origen y dos horquillas, *E. coli* tarda`,
{f:r`t=\frac{N}{2\,n\,v}=\frac{4,6\cdot10^6}{2\cdot1\cdot1000}=2300\ud{s}\approx38\ud{min}`},
'Las células humanas van veinte veces más despacio, porque el ADN está empaquetado, y lo compensan con muchos orígenes. Cada origen se usa una vez por ciclo. Se prepara en la fase G1 y se dispara en la S, y las dos cosas nunca pueden ocurrir al mismo tiempo. Así se evita copiar un tramo dos veces.']},
{t:'Tres filtros contra los errores',p:[
{lista:[r`**Elección**: la polimerasa acepta la pareja que encaja. Falla una vez de cada $10^5$.`,r`**Corrección de pruebas**: si se equivoca, retrocede y quita la última letra con su actividad exonucleasa 3′→5′. Mejora unas 100 veces.`,r`**Reparación de apareamientos erróneos**: otras proteínas repasan el ADN recién copiado. Mejora de 100 a 1000 veces más.`]},
r`Los tres filtros se multiplican y queda alrededor de un error por cada $10^9$ o $10^{10}$ letras. En una división humana, uno o pocos en todo el genoma.`,
r`La corrección explica por qué se copia solo de 5′ a 3′. La energía para unir cada letra viene en su propio trifosfato. Si se borra la última, la siguiente trae la suya. En sentido contrario, la energía estaría en el extremo de la cadena y borrar una letra detendría la copia.`]}],
carrera:[
{t:'Los extremos y la telomerasa',p:[
r`En un cromosoma lineal, al quitar el último cebador de la cadena retardada no hay un 3′ anterior desde el que rellenar. Cada división pierde entre 50 y 200 pares. Los **telómeros** son repeticiones de TTAGGG, de entre 5000 y 15 000 pares en humanos, que hacen de zona de sacrificio. Cuando se acortan demasiado, la célula deja de dividirse: es la **senescencia**.`,
r`La **telomerasa** lleva su propio molde de ARN y alarga el extremo 3′. Está activa en la línea germinal y en algunas células madre. También se reactiva en cerca del 90 % de los cánceres ([[B13.04]]). Los telómeros forman además un lazo que esconde el extremo, para que la célula no lo confunda con una rotura.`]},
{t:'Dividirse más deprisa de lo que se copia',p:[
r`*E. coli* puede dividirse cada 20 minutos y tarda 40 en copiar su cromosoma, más otros 20 entre el final de la copia y la división. La solución de Cooper y Helmstetter es empezar una copia antes de terminar la anterior. El número medio de orígenes por célula es`,
{f:r`n_{\text{ori}}=2^{(C+D)/\tau}`},
r`con $C$ el tiempo de copia, $D$ el que va hasta la división y $\tau$ el de duplicación. Una bacteria recién nacida en medio rico ya lleva su ADN a medio copiar para sus nietas. De rebote, los genes cercanos al origen están en más copias que los del final.`]},
{t:'Cuando la horquilla se atasca',p:[
r`Las lesiones, los choques con la transcripción o la falta de nucleótidos frenan la horquilla. Se activa entonces un punto de control, con la cinasa ATR en vertebrados, que detiene nuevos orígenes y estabiliza la maquinaria. Existen polimerasas de **translesión**, que pasan sobre la base dañada con poca fidelidad. Es preferible una posible mutación a una rotura.`,
r`En las células humanas, la helicasa CMG avanza por la cadena conductora. La polimerasa $\varepsilon$ copia la conductora y la $\delta$, la retardada. La maquinaria se recicla: la polimerasa retardada pasa de un fragmento al siguiente sin separarse del conjunto, en un bucle que recuerda a un trombón.`]}]},
formulas:[
{n:'Tiempo de replicación',f:r`t=\frac{N}{2\,n\,v}`,d:r`$N$ pares de bases, $n$ orígenes disparados a la vez y repartidos por igual, y $v$ la velocidad de cada horquilla.`},
{n:'Fracción híbrida tras cambiar de medio',f:r`f=2^{1-n}`,d:r`$n$ es el número de generaciones, desde 1. Copia semiconservativa.`},
{n:'Orígenes por célula en bacterias',f:r`n_{\text{ori}}=2^{(C+D)/\tau}`,d:'Media en un cultivo que crece de forma exponencial.'},
{n:'Error total',f:r`\epsilon=\epsilon_{\text{elección}}\cdot\epsilon_{\text{corrección}}\cdot\epsilon_{\text{reparación}}`,d:'Cada factor es la fracción de errores que deja pasar un filtro.'}],
ejemplo:{t:'Una bacteria con prisa',p:[
r`*E. coli* crece en un medio rico con $\tau=20\ud{min}$, $C=40\ud{min}$ y $D=20\ud{min}$. ¿Cuántos orígenes tiene de media? ¿Y en un medio pobre, con $\tau=60\ud{min}$?`,
{pasos:[
['Medio rico',r`$2^{(40+20)/20}=2^3=8$ orígenes.`],
['Medio pobre',r`$2^{60/60}=2$ orígenes.`],
['Interpretación',r`Con $\tau=20$, la copia que termina hoy empezó tres generaciones antes de la división en la que se reparte.`],
['Velocidad comprobada',r`$C=40\ud{min}$ con dos horquillas y 4,6 millones de pares: $\frac{4,6\cdot10^6}{2\cdot2400}=958$ pares por segundo.`]]}],
fin:['La velocidad de la horquilla casi no cambia entre medios. La bacteria crece más deprisa empezando copias más a menudo, no copiando más rápido.'],
comprueba:[['2^((40+20)/20)',8,''],['4.6e6/(2*40[min])',958,'s^-1'],['4.6e6/(2*1000[s^-1])',38.3,'min']]},
ejercicios:[
{nivel:'base',p:'Un cromosoma bacteriano de 4,2 millones de pares se copia con dos horquillas a 1000 pares por segundo cada una. ¿Cuántos minutos tarda?',calc:'4.2e6/(2*1000[s^-1])',r:35,u:'min',pista:'Entre las dos copian 2000 pares por segundo.',sol:r`$\frac{4,2\cdot10^6}{2000}=2100\ud{s}=35\ud{min}$.`},
{nivel:'base',p:'En el experimento de Meselson y Stahl, ¿qué porcentaje de moléculas tiene densidad intermedia tras 3 divisiones en medio ligero?',calc:'2/2^3',r:25,u:'%',pista:'Las dos cadenas viejas están en dos moléculas de las que hay.',sol:r`$\frac28=25\ud{\%}$. El resto son ligeras.`},
{nivel:'intermedio',p:'El cromosoma 1 humano mide 249 millones de pares. Con un solo origen y horquillas de 50 pares por segundo, ¿cuántos días tardaría?',calc:'249e6/(2*50[s^-1])',r:28.8,u:'d',pista:'Dos horquillas. Un día tiene 86 400 segundos.',sol:r`$\frac{249\cdot10^6}{100}=2,49\cdot10^6\ud{s}=28,8\ud{d}$. Por eso hacen falta tantos orígenes.`},
{nivel:'intermedio',p:'¿Cuántos millones de fragmentos de Okazaki de 200 nucleótidos se fabrican al copiar 6200 millones de pares?',calc:'6.2e9/200/1e6',r:31,u:'',pista:'Cada par del genoma se copia una vez como cadena retardada.',sol:r`$\frac{6,2\cdot10^9}{200}=3,1\cdot10^7$, es decir, 31 millones. Cada uno necesita su cebador y su ligasa.`},
{nivel:'carrera',p:'¿Cuántos orígenes trabajando a la vez hacen falta, como mínimo, para copiar 6200 millones de pares en 8 horas a 50 pares por segundo y horquilla?',calc:'6.2e9/(2*50[s^-1]*8[h])',r:2150,u:'',pista:r`Despeja $n$ de la fórmula del tiempo.`,sol:r`$\frac{6,2\cdot10^9}{2\cdot50\cdot28\,800}=2150$. En la práctica se usan decenas de miles, por turnos.`},
{nivel:'carrera',p:r`Una polimerasa se equivoca una vez cada $10^5$ letras. Con corrección de pruebas deja pasar 1 de cada 100 errores y la reparación, 1 de cada 1000. ¿Cuántos errores quedan al copiar 6200 millones de pares (dos cadenas nuevas, 12 400 millones de letras)?`,calc:'12.4e9*1e-5*1e-2*1e-3',r:1.24,u:'',pista:'Multiplica los tres filtros.',sol:r`$12,4\cdot10^9\cdot10^{-10}=1,24$. Sin los dos últimos filtros serían $124\,000$.`}],
errores:[
['Decir que una hija se queda el original y la otra, la copia','Cada una lleva una cadena vieja y una nueva.'],
['Creer que hay una polimerasa que copia de 3′ a 5′','Ninguna lo hace. Por eso una cadena se copia a trozos.'],
['Confundir la corrección de pruebas con la reparación','La primera la hace la propia polimerasa mientras copia. La otra actúa después.']],
test:[
['base','¿Qué significa que la replicación es semiconservativa?',['Que se copia la mitad del ADN','Que cada hija lleva una cadena vieja y otra nueva','Que una de las hijas es toda vieja y la otra, toda nueva'],1,'Lo demostraron Meselson y Stahl.'],
['base','¿Qué hace la helicasa?',['Une fragmentos','Corrige errores','Separa las cadenas'],2,'Los fragmentos los une la ligasa.'],
['base','¿Por qué hay fragmentos de Okazaki?',['La polimerasa solo copia en un sentido','El ADN viene ya cortado','Falta ligasa'],0,'Una de las cadenas se copia a trozos, al revés del avance.'],
['intermedio','¿Cómo copian su ADN a tiempo las células humanas, si sus horquillas son lentas?',['Usan muchos orígenes','Tienen menos ADN','Copian solo los genes activos'],0,'Son decenas de miles.'],
['intermedio','¿Qué actividad usa la polimerasa para corregir?',['Ligasa','Exonucleasa 3′→5′','Transcriptasa inversa del extremo'],1,'Retira la última letra añadida.'],
['intermedio','¿Para qué hace falta un cebador?',['Para marcar el final','Para separar las cadenas','Para dar un extremo 3′ desde el que seguir'],2,'La polimerasa no sabe empezar de cero.'],
['carrera','¿Qué lleva dentro la telomerasa?',['Una helicasa vírica','Un molde de ARN','Un fragmento de Okazaki sin terminar'],1,'Con él alarga el extremo 3′.'],
['carrera',r`¿Cuántos orígenes tiene de media una bacteria con $C+D=60$ y $\tau=30$ minutos?`,['4','2','8'],0,r`$2^{60/30}=4$.`],
['carrera','¿Qué ventaja da copiar de 5′ a 3′?',['Es el doble de rápido','Evita usar la helicasa','Permite corregir y seguir'],2,'La energía llega con cada nucleótido nuevo.']],
resumen:['Cada cadena sirve de molde y la copia es semiconservativa.','La polimerasa copia de 5′ a 3′: una cadena va seguida y la otra, a trozos.','Las células humanas usan miles de orígenes.','Tres filtros dejan alrededor de un error por cada mil millones de letras o menos.','Los telómeros se acortan en cada división, salvo que actúe la telomerasa.'],
fuentes:[BIO('14.3','Basics of DNA Replication','14-3-basics-of-dna-replication'),BIO('14.5','DNA Replication in Eukaryotes','14-5-dna-replication-in-eukaryotes'),MIC('11.2','DNA Replication','11-2-dna-replication'),wiki('Replicación de ADN','Replicaci%C3%B3n_de_ADN')]
})

ampliar('B02.03',{
minutos:60,
pregunta:'Tu ADN sufre decenas de miles de daños al día. ¿Por qué no te deshaces?',
clave:r`Porque casi todos se **reparan**. La doble hélice lleva la información repetida, y si una cadena se estropea, la otra dice cómo arreglarla. Lo que se escapa queda fijado como **mutación**. La mayoría no tiene efecto, algunas causan enfermedades y unas pocas son la materia prima de la evolución.`,
objetivos:['Clasificar las mutaciones por su tamaño y su efecto.','Distinguir daño y mutación.','Relacionar cada tipo de daño con el sistema que lo repara.','Estimar tasas de mutación a partir de datos.'],
requiere:['B02.02'],
abre:['B04.02','B05.03','B13.04','B13.06'],
matematicas:[
{t:'Probabilidades muy pequeñas repetidas muchas veces',p:[
r`Si algo ocurre con probabilidad $u$ en cada letra y hay $N$ letras, el número medio de veces es $Nu$. Con $u=10^{-8}$ y $N=6\cdot10^9$ salen $60$, aunque cada caso sea casi imposible.`]},
{nivel:'carrera',t:'La probabilidad de que no pase nada',p:[
r`Si los sucesos son raros e independientes y la media es $m$, la probabilidad de que no ocurra ninguno es $e^{-m}$. Es el primer término de la distribución de Poisson ([[B16.03]]). Al revés, si se observa que en una fracción $p_0$ de los casos no ha ocurrido nada, $m=-\ln p_0$.`]}],
niveles:{
base:[
{t:'Cambios de una letra y cambios grandes',p:[
{tabla:{cab:['Mutación','Qué cambia','Efecto habitual'],filas:[['Silenciosa','Una letra, mismo aminoácido','Ninguno o muy pequeño'],['De cambio de sentido','Una letra, otro aminoácido','Depende del sitio'],['Sin sentido','Una letra, aparece una señal de fin','Proteína cortada'],['Inserción o deleción','Se añaden o se quitan letras','Si no son múltiplo de tres, se descoloca todo lo que sigue'],['Cromosómica','Tramos enteros duplicados, perdidos o cambiados de sitio','Suele ser grave ([[B04.06]])']]}},
'En la frase LOS DOS VEN MAS, quitar una letra y seguir leyendo de tres en tres da LOS OSV ENM AS. Eso es un **desplazamiento del marco de lectura**.',
'Una mutación en una célula del cuerpo, **somática**, no se hereda, pero puede llevar al cáncer. Una en los óvulos o los espermatozoides, **germinal**, pasa a los hijos y estará en todas sus células.']},
{t:'De dónde vienen los daños',p:[
{lista:['**Del propio metabolismo**: oxígeno reactivo y el agua, que arranca bases.','**De la luz ultravioleta**: une dos timinas o citosinas vecinas.','**De la radiación ionizante**: rompe las cadenas.','**De sustancias químicas**: las del humo del tabaco, por ejemplo.','**De la copia**: errores al replicar.']},
'Las mutaciones ocurren al azar respecto a su utilidad. Una bacteria no muta *para* resistir a un antibiótico. Las que ya eran resistentes por azar son las que sobreviven.']}],
intermedio:[
{t:'Un taller para cada avería',p:[
{tabla:{cab:['Sistema','Daño','Cómo actúa'],filas:[['Reversión directa','Bases con grupos metilo','Los quita sin cortar'],['Escisión de bases','Bases oxidadas o sin grupo amino','Retira la base, corta y rellena'],['Escisión de nucleótidos','Lesiones que deforman la hélice, como las de la luz ultravioleta','Quita un tramo de unos 30 nucleótidos'],['Apareamientos erróneos','Errores de copia','Quita el tramo de la cadena nueva'],['Recombinación homóloga','Rotura de las dos cadenas','Copia de la cromátida hermana'],['Unión de extremos','Rotura de las dos cadenas','Pega los extremos y puede perder letras']]}},
r`Cuando fallan se ve su importancia. En el xeroderma pigmentoso falla la escisión de nucleótidos, y el riesgo de cáncer de piel antes de los 20 años es miles de veces mayor. En el síndrome de Lynch falla la reparación de apareamientos y aparece cáncer de colon hereditario. Los genes BRCA1 y BRCA2 participan en la recombinación homóloga.`]},
{t:'Transiciones, transversiones y puntos calientes',p:[
r`Cambiar una purina por otra purina, o una pirimidina por otra, es una **transición**. Cambiar entre los dos grupos, una **transversión**. Hay el doble de transversiones posibles, pero en los humanos se observan unas dos transiciones por cada una.`,
r`La causa principal es la citosina metilada. Al perder su grupo amino se convierte en timina, que es una letra normal del ADN y engaña al sistema de reparación. En los sitios CpG, donde está casi toda la metilación ([[B02.10]]), se muta unas diez veces más que en el resto. Por eso en nuestro genoma quedan muchos menos CpG de los esperados.`]}],
carrera:[
{t:'Medir la tasa de mutación',p:[
r`Salvador Luria y Max Delbrück cultivaron en 1943 muchos tubos de bacterias por separado y contaron las resistentes a un virus en cada uno. Si la resistencia fuese una respuesta al virus, todos los tubos tendrían números parecidos. Hallaron una variación enorme: algunos tubos tenían muchísimas, porque la mutación había ocurrido pronto y tuvo muchos descendientes. Las mutaciones existían antes de la selección.`,
{f:r`p_0=e^{-\mu N}\quad\Rightarrow\quad\mu=\frac{-\ln p_0}{N}`},
r`$p_0$ es la fracción de cultivos sin mutantes y $N$ el número final de células. Hoy la tasa humana se mide secuenciando a padres e hijos: unas $1,2\cdot10^{-8}$ mutaciones por letra y generación, de 60 a 80 nuevas por persona. El número sube con la edad del padre, alrededor de 1,5 por año, y en menor medida con la de la madre.`]},
{t:'Firmas mutacionales',p:[
r`Cada causa deja un patrón. La luz ultravioleta produce cambios de C a T en dos pirimidinas seguidas. El tabaco, de G a T. Al clasificar las mutaciones de un tumor en 96 tipos (seis cambios por dieciséis contextos) se reconocen firmas y se deduce qué actuó. La firma de fallo en la recombinación ayuda a elegir tratamiento.`,
r`Es el caso de los inhibidores de PARP. Las células con BRCA inactivo no arreglan bien las roturas dobles. Si además se bloquea la reparación de roturas sencillas, estas acaban en dobles al replicar y la célula tumoral muere. Las células normales, con BRCA, sobreviven. Se llama **letalidad sintética**.`]},
{t:'¿Cuánto conviene mutar?',p:[
r`Las tasas por letra van de $10^{-10}$ en bacterias a $10^{-4}$ o $10^{-6}$ en virus de ARN. Una hipótesis con buen apoyo dice que la selección empuja siempre hacia menos mutaciones, porque la mayoría de las que tienen efecto son dañinas, hasta que la mejora es tan pequeña que la deriva genética la oculta. Encaja con que las especies con poblaciones grandes tengan tasas menores.`,
r`Bajo estrés, algunas bacterias activan la respuesta SOS, con polimerasas que cometen más errores. Se discute si es una estrategia para mutar o el precio de seguir copiando con el ADN dañado.`]}]},
formulas:[
{n:'Mutaciones esperadas',f:r`m=\mu N`,d:r`$\mu$ es la tasa por letra y copia (o generación) y $N$ el número de letras.`},
{n:'Método del término cero',f:r`\mu=\frac{-\ln p_0}{N}`,d:r`$p_0$ es la fracción de cultivos sin mutantes y $N$ las células por cultivo. $\mu$ sale por célula y división, de forma aproximada.`},
{n:'Supervivencia a una dosis',f:r`S=e^{-D/D_0}`,d:r`Modelo de un solo impacto. $D_0$ es la dosis que deja viva al 37 %. Los organismos que reparan tienen un hombro al principio de la curva.`}],
ejemplo:{t:'Mutaciones nuevas en una familia',p:[
r`Al secuenciar a unos padres y a su hija se encuentran 63 mutaciones que solo tiene ella, en 2680 millones de posiciones legibles del genoma haploide. ¿Cuál es la tasa? ¿Cuántas se esperan en las zonas que codifican proteínas, que son el 1,2 % de esas posiciones?`,
{pasos:[
['Letras copiadas',r`Recibe dos genomas, uno de cada progenitor: $2\cdot2,68\cdot10^9=5,36\cdot10^9$.`],
['Tasa',r`$\frac{63}{5,36\cdot10^9}=1,18\cdot10^{-8}$ por letra y generación.`],
['En zonas codificantes',r`$63\cdot0,012=0,76$.`],
['Probabilidad de no tener ninguna ahí',r`$e^{-0,76}=0,47$.`]]}],
fin:['Es decir, algo más de la mitad de las personas estrena al menos un cambio en una secuencia codificante. La mayoría no tiene consecuencias. Cuando sí las tiene, explica enfermedades que aparecen sin antecedentes en la familia.'],
comprueba:[['63/(2*2.68e9)*1e8',1.175,''],['63*0.012',.756,''],['exp(-63*0.012)',.47,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántas mutaciones nuevas se esperan en un genoma de 6200 millones de letras, con una tasa de 1,2 por cada 100 millones?',calc:'6.2e9*1.2e-8',r:74.4,u:'',pista:'Multiplica tasa por número de letras.',sol:r`$6,2\cdot10^9\cdot1,2\cdot10^{-8}=74,4$.`},
{nivel:'base',p:'Cada letra del ADN puede cambiar a otras tres. ¿Cuántos cambios distintos de una letra por otra existen, contando las cuatro letras?',calc:'4*3',r:12,u:'',pista:'Cuatro orígenes y tres destinos.',sol:r`$4\cdot3=12$: 4 son transiciones y 8, transversiones.`},
{nivel:'intermedio',p:'Una célula pierde unas 10 000 purinas al día por acción del agua. ¿Cuántas por hora?',calc:'10000/24',r:417,u:'',pista:'Un día tiene 24 horas.',sol:r`$\frac{10\,000}{24}=417$. Todas tienen que repararse.`},
{nivel:'intermedio',p:r`Una cepa sin reparación recibe una dosis de luz ultravioleta doble de $D_0$. ¿Qué porcentaje sobrevive?`,calc:'exp(-2)',r:13.5,u:'%',pista:r`$S=e^{-D/D_0}$.`,sol:r`$e^{-2}=0,135=13,5\ud{\%}$.`},
{nivel:'carrera',p:r`De 20 cultivos con $2\cdot10^8$ bacterias cada uno, 11 no tienen ningún mutante resistente. ¿Cuál es la tasa, en unidades de $10^{-9}$ por célula?`,calc:'-ln(11/20)/2e8*1e9',r:2.99,u:'',pista:r`$p_0=\frac{11}{20}$.`,sol:r`$\frac{-\ln0,55}{2\cdot10^8}=\frac{0,598}{2\cdot10^8}=2,99\cdot10^{-9}$.`},
{nivel:'carrera',p:r`Una bacteria acumula 0,0010 mutaciones por genoma y generación, con un genoma de 4,6 millones de pares. ¿Cuál es la tasa por par, en unidades de $10^{-10}$?`,calc:'0.001/4.6e6*1e10',r:2.17,u:'',pista:'Divide entre el número de pares.',sol:r`$\frac{0,0010}{4,6\cdot10^6}=2,17\cdot10^{-10}$. Una mutación cada mil divisiones.`}],
errores:[
['Usar daño y mutación como sinónimos','El daño es una alteración química que se puede reparar. La mutación es un cambio de secuencia ya fijado en las dos cadenas.'],
['Creer que las mutaciones aparecen porque hacen falta','Ocurren al azar respecto a su utilidad. El ambiente selecciona después.'],
['Pensar que toda mutación es mala','La mayoría es neutra. Algunas son beneficiosas en ciertos ambientes.']],
test:[
['base','¿Qué mutación suele estropear más una proteína?',['Un cambio silencioso','Cambiar un aminoácido por otro parecido','Perder una sola letra al principio del gen'],2,'Descoloca el marco de lectura de todo lo que sigue.'],
['base','¿Qué mutaciones se heredan?',['Las de óvulos y espermatozoides','Las de la piel','Todas las que ocurren a lo largo de la vida'],0,'Son las germinales.'],
['base','Un cultivo expuesto a un antibiótico se vuelve resistente. ¿Qué ha pasado?',['El antibiótico ha enseñado a las bacterias','Han sobrevivido las que ya eran resistentes','Las bacterias han mutado para defenderse'],1,'La mutación es anterior a la selección.'],
['intermedio','¿Qué sistema repara el daño de la luz ultravioleta en humanos?',['Escisión de nucleótidos','Unión de extremos','Corrección de pruebas de la polimerasa'],0,'Retira el tramo deformado.'],
['intermedio','¿Por qué los sitios CpG mutan tanto?',['Porque se copian dos veces','Porque son ricos en timina','Porque la citosina metilada se convierte en timina'],2,'Y la timina no se reconoce como error.'],
['intermedio','¿Qué cambio es una transición?',['A por T','A por G','C por G'],1,'Purina por purina.'],
['carrera','¿Qué mostró la gran variación entre tubos de Luria y Delbrück?',['Que las bacterias aprenden','Que las mutaciones ocurrían antes de la selección','Que los tubos estaban mal preparados'],1,'Una mutación temprana deja muchos descendientes.'],
['carrera','¿Por qué los inhibidores de PARP matan sobre todo células con BRCA inactivo?',['Se dividen menos','Tienen más ADN','No pueden reparar bien las roturas dobles'],2,'Son dos fallos que juntos resultan letales.'],
['carrera','Un tumor de pulmón tiene muchos cambios de G a T. ¿Qué sugiere?',['Tabaco','Luz ultravioleta','Fallo de la telomerasa durante la replicación'],0,'Es su firma mutacional.']],
resumen:['Un daño se puede reparar. Una mutación ya es un cambio fijado.','Hay un sistema de reparación para cada tipo de lesión.','Las mutaciones ocurren al azar respecto a su utilidad.','Cada persona nace con unas 60 a 80 mutaciones nuevas.','Los fallos de reparación aumentan el riesgo de cáncer.'],
fuentes:[BIO('14.6','DNA Repair','14-6-dna-repair'),MIC('11.5','Mutations','11-5-mutations'),wiki('Mutación','Mutaci%C3%B3n'),wiki('Reparación del ADN','Reparaci%C3%B3n_del_ADN')]
})

ampliar('B02.04',{
minutos:55,
pregunta:'Una seta mata bloqueando una sola enzima. ¿Cuál puede ser tan importante?',
clave:r`La **ARN polimerasa** II, la que copia los genes en ARN mensajero. La $\alpha$-amanitina de *Amanita phalloides* la frena, y sin mensajeros nuevos las células del hígado mueren en pocos días. **Transcribir** es leer una de las dos cadenas del ADN y escribir un ARN complementario, desde un **promotor** hasta una señal de terminación.`,
objetivos:['Escribir el ARN que corresponde a un gen.','Describir la iniciación, la elongación y la terminación.','Comparar la transcripción en bacterias y eucariotas.','Estimar la ocupación de un promotor y el ritmo de producción de ARN.'],
requiere:['B02.01','B01.08'],
abre:['B02.05','B02.08','B02.09'],
matematicas:[
{t:'Velocidad, separación y frecuencia',p:[
r`En una carretera con coches a $v$ metros por segundo separados $d$ metros, pasan $\frac vd$ coches por segundo. Las polimerasas sobre un gen son lo mismo: si van a $v$ nucleótidos por segundo separadas $d$, salen $\frac vd$ ARN por segundo.`]},
{nivel:'carrera',t:'Contar maneras y pesarlas',p:[
r`En equilibrio, la probabilidad de cada estado es proporcional a su número de maneras por $e^{-E/k_BT}$. Con dos estados, uno de peso 1 y otro de peso $x$, la probabilidad del segundo es $\frac{x}{1+x}$. Es lo mismo que la ocupación de un receptor ([[B01.09]]).`]}],
niveles:{
base:[
{t:'Copiar un gen',p:[
'La ARN polimerasa se une al principio del gen, abre unas pocas vueltas de la hélice y recorre una de las cadenas, la **molde**, de 3′ a 5′. El ARN crece de 5′ a 3′.',
{tabla:{cab:['','Secuencia'],filas:[['ADN, cadena codificante','5′-ATG GCA TTC-3′'],['ADN, cadena molde','3′-TAC CGT AAG-5′'],['ARN','5′-AUG GCA UUC-3′']]}},
'El ARN es igual que la cadena codificante, con U en lugar de T. Por eso las bases de datos dan la codificante.',
'A diferencia de la ADN polimerasa, no necesita cebador. Tampoco revisa tanto lo que escribe. Se equivoca más, pero un ARN defectuoso dura poco y hay otros.']},
{t:'Dónde empieza y dónde acaba',p:[
'El **promotor** es la secuencia que dice «empieza aquí y en este sentido». Hay promotores fuertes, que atraen a muchas polimerasas, y débiles. Al final, una señal hace que la enzima se suelte.',
'Varias polimerasas pueden copiar el mismo gen a la vez, una detrás de otra. Así una célula obtiene muchas copias en poco tiempo.',
'No se transcribe todo el genoma a la vez ni siempre. Qué promotores se usan en cada célula y en cada momento es lo que se regula ([[B02.08]] y [[B02.09]]).']}],
intermedio:[
{t:'En las bacterias',p:[
r`Una sola ARN polimerasa hace todo el ARN. Una pieza suelta, el **factor sigma**, reconoce el promotor: dos cajas situadas 35 y 10 letras antes del inicio, con las secuencias ideales TTGACA y TATAAT. Cuanto más se parecen a ellas, más fuerte es el promotor. Al cabo de unos diez nucleótidos sigma se suelta.`,
r`Avanza a unos 50 nucleótidos por segundo, con una burbuja abierta de unos 12 a 14 pares. Termina de dos maneras. En la **intrínseca**, el ARN forma una horquilla rica en G y C seguida de varias U, que tira de la enzima y la suelta. En la otra, la proteína **Rho** corre por el ARN, alcanza a la polimerasa y la separa.`,
'La rifampicina, un antibiótico contra la tuberculosis, tapa la salida del ARN en la polimerasa bacteriana. No afecta a la nuestra.']},
{t:'En los eucariotas',p:[
{tabla:{cab:['Enzima','Qué transcribe','α-amanitina'],filas:[['ARN polimerasa I','Casi todo el ARN ribosómico','Resistente'],['ARN polimerasa II','ARN mensajeros y muchos ARN reguladores','Muy sensible'],['ARN polimerasa III','ARN de transferencia y ARN ribosómico 5S','Sensibilidad intermedia']]}},
r`La polimerasa II no se une sola al promotor. Necesita **factores generales de transcripción**. TFIID reconoce el promotor, a veces por una caja TATA a unas 25 a 30 letras del inicio. Solo una minoría de los genes humanos la tiene. TFIIH abre la hélice con ATP y añade fosfatos a la cola de la polimerasa, y con eso la enzima arranca.`,
r`Esa cola, llamada CTD, repite 52 veces siete aminoácidos en los humanos. Según qué fosfatos lleva, atrae a las proteínas que ponen la caperuza, cortan los intrones o añaden la cola de adeninas. El ARN se procesa mientras se copia ([[B02.05]]).`]}],
carrera:[
{t:'Arrancar cuesta',p:[
r`La iniciación tiene varias etapas, y cualquiera puede ser la lenta: unión del complejo cerrado, apertura de la hélice, síntesis abortiva (la enzima fabrica y suelta varios ARN de menos de 10 nucleótidos sin moverse del promotor) y escape.`,
r`Un modelo de equilibrio estima la probabilidad de que el promotor esté ocupado. Con $P$ polimerasas, $N$ sitios inespecíficos y una ventaja de energía $\Delta\varepsilon$ del promotor frente a ellos,`,
{f:r`p=\frac{x}{1+x},\qquad x=\frac PN\,e^{-\Delta\varepsilon/k_BT}`},
r`Un activador que ayude a la polimerasa con solo $3\,k_BT$, menos que un enlace de hidrógeno fuerte, multiplica $x$ por 20. Así se regula un gen con contactos débiles.`]},
{t:'Pausas y torsión',p:[
r`En muchos genes de animales, la polimerasa II se detiene entre 20 y 60 nucleótidos después del inicio. Dos complejos, DSIF y NELF, la retienen, y la cinasa P-TEFb la libera. Es otro punto de control, útil para genes que tienen que responder deprisa y a la vez en muchas células.`,
r`La enzima no gira alrededor del ADN con el ARN a cuestas. Hace girar al ADN: acumula superenrollamiento positivo delante y negativo detrás, una vuelta por cada 10,5 pares. Las topoisomerasas lo eliminan. Sin ellas, los genes largos se paran.`]},
{t:'La energía de cada letra',p:[
r`Cada nucleótido llega como trifosfato y suelta pirofosfato, que después se hidroliza y hace el paso casi irreversible. En trampas ópticas se ha visto que la polimerasa avanza a saltos de una sola letra, $0,34\ud{nm}$, y que puede tirar con fuerzas de más de $20\ud{pN}$. Funciona como un trinquete: el movimiento es térmico y el nucleótido que entra impide volver atrás.`,
r`También corrige. Si coloca mal una letra, retrocede, y el extremo del ARN se corta con ayuda de factores como TFIIS. El error final ronda uno por cada $10^5$ letras.`]}]},
formulas:[
{n:'Complementariedad',f:r`\mathrm{A\to U,\quad T\to A,\quad G\to C,\quad C\to G}`,d:'De la cadena molde al ARN.'},
{n:'Tiempo de transcripción',f:r`t=\frac Lv`,d:r`$L$ nucleótidos. $v\approx50$ por segundo en bacterias y de 20 a 60 en eucariotas.`},
{n:'Frecuencia de transcritos',f:r`f=\frac vd`,d:r`$d$ es la separación entre polimerasas seguidas, en nucleótidos.`},
{n:'Ocupación del promotor',f:r`p=\frac{x}{1+x},\quad x=\frac PN\,e^{-\Delta\varepsilon/k_BT}`,d:r`$\Delta\varepsilon$ es negativa si la polimerasa prefiere el promotor. Supone equilibrio.`}],
ejemplo:{t:'Setenta mil ribosomas en veinte minutos',p:[
r`Una bacteria que se divide cada 20 minutos necesita fabricar 70 000 ribosomas. Cada uno lleva un ARN largo que se transcribe a 85 nucleótidos por segundo. Con 7 genes y varias copias por célula hay unos 36 moldes. ¿A qué ritmo trabaja cada uno? ¿A qué distancia van las polimerasas?`,
{pasos:[
['Transcritos por molde',r`$\frac{70\,000}{36}=1940$ en 20 minutos.`],
['Frecuencia',r`$\frac{1940}{1200\ud{s}}=1,6$ por segundo.`],
['Separación',r`$d=\frac vf=\frac{85}{1,6}=52$ nucleótidos.`],
['¿Caben?',r`Cada polimerasa tapa unos 35 a 40 nucleótidos. Van casi tocándose.`]]}],
fin:['Comprobación: con un solo gen harían falta más de 50 transcritos por segundo, imposible. Las bacterias de crecimiento rápido tienen varias copias de estos genes, cerca del origen de replicación, y en el microscopio electrónico parecen un árbol de Navidad de ARN crecientes.'],
comprueba:[['70000/36/(20[min])',1.62,'s^-1'],['85[s^-1]/(70000/36/(20[min]))',52.5,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos segundos tarda en copiarse un gen bacteriano de 1500 nucleótidos a 50 por segundo?',calc:'1500/(50[s^-1])',r:30,u:'s',pista:'Longitud entre velocidad.',sol:r`$\frac{1500}{50}=30\ud{s}$.`},
{nivel:'base',p:'La cadena codificante de un gen de 1200 nucleótidos tiene un 25 % de timina. ¿Cuántos uracilos tiene su ARN?',calc:'1200*0.25',r:300,u:'',pista:'El ARN es igual que la cadena codificante, con U en lugar de T.',sol:r`$1200\cdot0,25=300$.`},
{nivel:'intermedio',p:'En un gen, las polimerasas van a 50 nucleótidos por segundo separadas 50 nucleótidos. ¿Cuántos ARN salen por minuto?',calc:'50/50*60',r:60,u:'',pista:'Frecuencia es velocidad entre separación.',sol:r`$\frac{50}{50}=1$ por segundo, 60 por minuto.`},
{nivel:'intermedio',p:'Con un error por cada 100 000 letras, ¿qué porcentaje de los ARN de 2000 nucleótidos lleva al menos un error?',calc:'1-exp(-2000*1e-5)',r:1.98,u:'%',pista:r`La media es $0,02$. La probabilidad de ninguno, $e^{-0,02}$.`,sol:r`$1-e^{-0,02}=0,0198=1,98\ud{\%}$.`},
{nivel:'carrera',p:r`Una bacteria tiene 1000 polimerasas libres y 5 millones de sitios inespecíficos. Un promotor las atrae con $\Delta\varepsilon=-5\,k_BT$. ¿Qué porcentaje del tiempo está ocupado?`,calc:'x=1000/5e6*exp(5); x/(1+x)',r:2.88,u:'%',pista:r`Calcula $x$ primero.`,sol:r`$x=2\cdot10^{-4}\cdot148,4=0,0297$. $p=\frac{0,0297}{1,0297}=2,88\ud{\%}$.`},
{nivel:'carrera',p:'¿Cuántas vueltas de superenrollamiento positivo se generan por delante de una polimerasa que copia 1050 pares, si el ADN no puede girar libremente?',calc:'1050/10.5',r:100,u:'',pista:'Una vuelta cada 10,5 pares.',sol:r`$\frac{1050}{10,5}=100$ vueltas, y otras tantas negativas por detrás.`}],
errores:[
['Copiar la cadena codificante al escribir el ARN complementario','El molde es la otra. El ARN se parece a la codificante.'],
['Pensar que la polimerasa necesita cebador','La de ADN sí. La de ARN empieza sola.'],
['Creer que todos los genes tienen caja TATA','En los humanos la tiene una minoría.']],
test:[
['base','La cadena molde es 3′-TACGG-5′. ¿Qué ARN sale?',['5′-UACGG-3′','5′-AUGCC-3′','5′-ATGCC-3′'],1,'Complementario, con U.'],
['base','¿Qué es un promotor?',['La enzima que copia','El final de un gen','La señal donde empieza la copia'],2,'También marca el sentido.'],
['base','¿Qué necesita la ADN polimerasa y no la ARN polimerasa?',['Un cebador','Un molde','Nucleótidos con energía suficiente'],0,'La de ARN puede empezar de cero.'],
['intermedio','¿Qué hace el factor sigma?',['Reconoce el promotor bacteriano','Corta los intrones','Añade la caperuza al mensajero'],0,'Se suelta poco después del inicio.'],
['intermedio','¿Qué transcribe la ARN polimerasa II?',['El ARN de transferencia','El ARN ribosómico grande','Los ARN mensajeros'],2,'Por eso la amanitina es tan tóxica.'],
['intermedio','¿Qué función tiene la cola de la ARN polimerasa II?',['Corregir errores','Atraer proteínas que procesan el ARN','Romper los nucleosomas que encuentra a su paso'],1,'Depende de los fosfatos que lleva.'],
['carrera',r`Un activador mejora la unión de la polimerasa en $3\,k_BT$. Con el promotor casi vacío, ¿cuánto sube la expresión?`,['Unas 3 veces','Unas 1000 veces','Unas 20 veces'],2,r`$e^3=20$.`],
['carrera','¿Por qué hacen falta topoisomerasas al transcribir?',['El ADN gira y acumula tensión','El ARN se enreda','La polimerasa corta el ADN cada pocas letras'],0,'Positiva por delante y negativa por detrás.'],
['carrera','¿Qué ventaja da una polimerasa en pausa cerca del inicio?',['Menos errores','Una respuesta rápida','Un ARN más largo y estable'],1,'Ya está lista cuando llega la señal.']],
resumen:['La ARN polimerasa copia la cadena molde y produce un ARN igual a la codificante, con U.','En las bacterias, el factor sigma reconoce el promotor. En los eucariotas lo hacen los factores generales.','Los eucariotas tienen tres polimerasas, y la II hace los mensajeros.','Varias polimerasas copian el mismo gen a la vez.'],
fuentes:[BIO('15.2','Prokaryotic Transcription','15-2-prokaryotic-transcription'),BIO('15.3','Eukaryotic Transcription','15-3-eukaryotic-transcription'),MIC('11.3','RNA Transcription','11-3-rna-transcription'),wiki('Transcripción genética','Transcripci%C3%B3n_gen%C3%A9tica')]
})

ampliar('B02.05',{
minutos:55,
pregunta:'¿Cómo hace una mosca 38 000 proteínas distintas con un solo gen?',
clave:r`Recortando y pegando. En los eucariotas, los genes están interrumpidos por **intrones**, que se copian en el ARN y luego se eliminan. Los trozos que quedan, los **exones**, se pueden combinar de varias maneras. Es el **ayuste alternativo**, o *splicing*. Además, al ARN se le ponen una caperuza y una cola que lo protegen.`,
objetivos:['Enumerar los tres cambios que sufre un ARN mensajero eucariota.','Explicar el mecanismo del ayuste.','Predecir el efecto de saltarse un exón sobre el marco de lectura.','Cuantificar el ayuste a partir de lecturas de secuenciación.'],
requiere:['B02.04'],
abre:['B02.06','B02.09','B13.06'],
matematicas:[
{t:'Múltiplos de tres',p:[
r`Un número es múltiplo de 3 si al dividirlo el resto es cero. $78=3\cdot26$ lo es y $80$ no, porque sobra 2. En un ARN mensajero, quitar 78 letras quita 26 aminoácidos. Quitar 80 cambia todo lo que viene después.`]},
{nivel:'intermedio',t:'Elegir en cada cruce',p:[
r`Si cada uno de $k$ exones puede estar o no, hay $2^k$ combinaciones. Si en un punto hay que elegir uno entre $a$ opciones, y en el siguiente uno entre $b$, hay $a\cdot b$.`]}],
niveles:{
base:[
{t:'Tres retoques',p:[
{lista:['**Caperuza** en el extremo 5′: una guanina modificada. Protege el ARN y ayuda al ribosoma a encontrarlo.','**Ayuste**: se cortan los intrones y se empalman los exones.','**Cola** de unas 200 adeninas en el extremo 3′. Da estabilidad: cuando se acorta, el ARN se destruye.']},
{figura:esquema({alto:200,titulo:'Un transcrito con tres exones y dos intrones, y el ARN maduro',piezas:[['linea',40,60,520,60,{grosor:4}],['trazo','M70 45h80v30h-80z',{relleno:'var(--c1)'}],['trazo','M240 45h70v30h-70z',{relleno:'var(--c2)'}],['trazo','M420 45h70v30h-70z',{relleno:'var(--c3)'}],['texto',110,35,'exón 1'],['texto',275,35,'exón 2'],['texto',455,35,'exón 3'],['texto',195,90,'intrón'],['texto',365,90,'intrón'],['flecha',280,100,280,130,''],['circulo',160,155,8,{relleno:'var(--tinta)'}],['trazo','M168 140h80v30h-80z',{relleno:'var(--c1)'}],['trazo','M248 140h70v30h-70z',{relleno:'var(--c2)'}],['trazo','M318 140h70v30h-70z',{relleno:'var(--c3)'}],['texto',430,160,'AAAA…'],['texto',110,160,'caperuza']]}),pie:'Los intrones se quitan y el ARN maduro sale del núcleo con caperuza y cola.'},
'Las bacterias casi no tienen intrones, y su ARN se usa tal como sale.']},
{t:'Un gen, varias proteínas',p:[
'Al unir unos exones u otros, de un gen salen proteínas distintas. Más del 90 % de los genes humanos con varios exones lo hace. La **tropomiosina** del músculo liso y la del esquelético vienen del mismo gen.',
'Los errores también cuentan. Una parte importante de las mutaciones que causan enfermedades hereditarias, a menudo se cita un 10 % o más, no cambia la proteína directamente. Estropea una señal de corte y el ARN se empalma mal.']}],
intermedio:[
{t:'Cómo se corta un intrón',p:[
r`Casi todos los intrones empiezan por **GU** y acaban en **AG**. Cerca del final hay una A especial, el **punto de ramificación**. El corte son dos reacciones seguidas, y en ninguna se pierde ni se gana un enlace fosfodiéster:`,
{pasos:[['Primera','El –OH 2′ de la A ataca el principio del intrón. El exón 1 queda suelto y el intrón forma un lazo.'],['Segunda','El extremo 3′ del exón 1 ataca el final del intrón. Los dos exones quedan unidos y el lazo se libera.']]},
r`Lo hace el **espliceosoma**, con cinco ARN pequeños (U1, U2, U4, U5 y U6) y más de cien proteínas. U1 reconoce el principio y U2, el punto de ramificación, por apareamiento de bases. La catálisis la hace el ARN, igual que en los intrones que se cortan solos descubiertos por Thomas Cech. El ATP se gasta en montar y desmontar la máquina.`]},
{t:'Quién decide',p:[
{tabla:{cab:['Tipo','Qué ocurre'],filas:[['Exón que se salta','Está o no está. Es el más común en animales'],['Sitio de corte alternativo','Un exón se alarga o se acorta'],['Exones excluyentes','Uno u otro, nunca los dos'],['Retención de intrón','Se queda. Frecuente en plantas']]}},
r`Proteínas que se unen al ARN ayudan o estorban al espliceosoma. Las SR suelen favorecer los exones y las hnRNP, frenarlos. Como cada tejido tiene unas cantidades, elige unos exones. En la mosca del vinagre, una cascada de ayuste decide si el animal será macho o hembra.`,
r`El caso extremo es el gen *Dscam1*, también de la mosca. Tiene cuatro grupos de exones excluyentes con 12, 48, 33 y 2 opciones, que dan $38\,016$ combinaciones. Las neuronas las usan para distinguir sus propias ramas de las ajenas.`]}],
carrera:[
{t:'El control de calidad',p:[
r`Tras cada empalme queda sobre el ARN un complejo de proteínas, unos 20 a 24 nucleótidos antes de la unión. El primer ribosoma los va retirando. Si se para en un codón de terminación y aún queda alguno más de unos 50 a 55 nucleótidos por delante, es señal de que el fin ha llegado demasiado pronto, y el ARN se destruye. Se llama **degradación mediada por mutaciones sin sentido**, NMD.`,
r`Tiene consecuencias clínicas. Una mutación sin sentido al principio de un gen suele equivaler a no tener proteína. En el último exón escapa al control y puede dar una proteína cortada que estorbe a la normal, y entonces la enfermedad es dominante.`]},
{t:'Medir el ayuste',p:[
r`Con secuenciación de ARN se cuentan las lecturas que cruzan cada unión. El **PSI** es la fracción de ARN que incluye el exón. Como la inclusión tiene dos uniones y la exclusión solo una, se promedian las primeras:`,
{f:r`\Psi=\frac{\frac{I_1+I_2}{2}}{\frac{I_1+I_2}{2}+E}`},
r`$I_1$ e $I_2$ son las lecturas de las uniones con el exón y $E$, las de la unión que lo salta. Que haya muchas isoformas no prueba que todas sirvan. Una parte puede ser ruido del espliceosoma, y los datos de proteínas detectan bastantes menos.`]},
{t:'Corregir el ayuste con fármacos',p:[
r`En la **atrofia muscular espinal** falta el gen *SMN1*. Hay una copia casi igual, *SMN2*, con un cambio silencioso que hace que el exón 7 se salte casi siempre. El **nusinersén**, un oligonucleótido, tapa la señal que frena ese exón y se recupera proteína. Se aprobó en 2016.`,
r`En la **distrofia muscular de Duchenne**, algunas deleciones rompen el marco de lectura. Si se fuerza a saltar otro exón se recupera el marco y se obtiene una distrofina más corta, con parte de su función. El principio es el de los múltiplos de tres.`,
r`El ARN también se **edita**. La enzima ADAR cambia adenosina por inosina, que se lee como G. En la apolipoproteína B, un cambio de C a U en el intestino crea un codón de fin y da una versión corta. Es un mismo gen con dos productos, según el órgano.`]}]},
formulas:[
{n:'Isoformas por exones opcionales',f:r`N=2^{k}`,d:r`$k$ exones que pueden estar o no, de forma independiente. Es un máximo.`},
{n:'Isoformas por exones excluyentes',f:r`N=n_1\cdot n_2\cdots`,d:'Se elige una opción de cada grupo.'},
{n:'Porcentaje de inclusión',f:r`\Psi=\frac{(I_1+I_2)/2}{(I_1+I_2)/2+E}`,d:'A partir de lecturas que cruzan uniones.'},
{n:'Conserva el marco',f:r`L_{\text{exón}}=3k`,d:r`Si la longitud es múltiplo de tres, saltarse el exón no descoloca lo que sigue.`}],
ejemplo:{t:'El gen de la beta globina',p:[
r`Tiene tres exones de 142, 223 y 261 nucleótidos y dos intrones de 130 y 850. Los extremos sin traducir del mensajero suman 182. ¿Cuánto mide el ARN antes y después del ayuste? ¿Cuántos aminoácidos codifica? Una mutación del primer intrón crea un sitio de corte nuevo y deja 19 nucleótidos del intrón en el ARN. ¿Qué consecuencia tiene?`,
{pasos:[
['Transcrito',r`$142+130+223+850+261=1606$ nucleótidos.`],
['Maduro, sin la cola',r`$142+223+261=626$.`],
['Zona codificante',r`$626-182=444$ nucleótidos, $\frac{444}{3}=148$ codones: 147 aminoácidos y uno de fin.`],
['La mutación',r`19 no es múltiplo de 3. Se descoloca el marco y pronto aparece un codón de fin.`]]}],
fin:['Comprobación: la beta globina madura tiene 146 aminoácidos, porque la metionina inicial se elimina. La mutación descrita es una de las causas más frecuentes de beta talasemia en el Mediterráneo.'],
comprueba:[['142+130+223+850+261',1606,''],['(142+223+261-182)/3-1',147,'']]},
ejercicios:[
{nivel:'base',p:'Un gen mide 27 000 nucleótidos y sus exones suman 1500. ¿Qué porcentaje del transcrito queda en el ARN maduro?',calc:'1500/27000',r:5.56,u:'%',pista:'Divide exones entre total.',sol:r`$\frac{1500}{27\,000}=5,56\ud{\%}$.`},
{nivel:'base',p:'Un gen tiene 5 exones opcionales independientes. ¿Cuántos mensajeros distintos puede dar como máximo?',calc:'2^5',r:32,u:'',pista:'Cada uno puede estar o no.',sol:r`$2^5=32$.`},
{nivel:'intermedio',p:'El gen Dscam1 elige un exón de cada grupo, entre 12, 48, 33 y 2 opciones. ¿Cuántas combinaciones hay?',calc:'12*48*33*2',r:38016,u:'',pista:'Multiplica.',sol:r`$12\cdot48\cdot33\cdot2=38\,016$.`},
{nivel:'intermedio',p:'Se salta un exón de 78 nucleótidos. ¿Cuántos aminoácidos pierde la proteína?',calc:'78/3',r:26,u:'',pista:'Comprueba si es múltiplo de tres.',sol:r`$\frac{78}{3}=26$. El marco se conserva y el resto de la proteína es igual.`},
{nivel:'carrera',p:'Las uniones que incluyen un exón tienen 120 y 140 lecturas, y la que lo salta, 70. ¿Cuál es el porcentaje de inclusión?',calc:'((120+140)/2)/((120+140)/2+70)',r:65,u:'%',pista:'Promedia las dos uniones de inclusión.',sol:r`$\frac{130}{130+70}=65\ud{\%}$. Sin promediar saldría un 79 %, demasiado.`},
{nivel:'carrera',p:'Un gen tiene 8 intrones y cada uno se corta bien el 99,5 % de las veces. ¿Qué porcentaje de los ARN sale perfecto?',calc:'0.995^8',r:96.1,u:'%',pista:'Tienen que salir bien los ocho.',sol:r`$0,995^8=0,961=96,1\ud{\%}$. En un gen con 78 intrones, como el de la distrofina, sería el 68 %.`}],
errores:[
['Creer que los intrones se cortan del ADN','Se cortan del ARN. El gen conserva sus intrones.'],
['Pensar que todos los exones se traducen','El primero y el último suelen tener partes que no se traducen, y algunos exones no se traducen en absoluto.'],
['Suponer que una mutación silenciosa nunca tiene efecto','Puede estropear o crear una señal de ayuste, como en el gen SMN2.']],
test:[
['base','¿Qué se elimina en el ayuste?',['Los intrones','Los exones','La caperuza'],0,'Los exones se empalman.'],
['base','¿Para qué sirve la cola de adeninas?',['Para empezar la traducción','Para marcar el inicio del gen','Para que el ARN dure más'],2,'Al acortarse, el ARN se degrada.'],
['base','¿Qué permite el ayuste alternativo?',['Copiar el ADN más deprisa','Obtener varias proteínas de un gen','Reparar mutaciones del ADN del núcleo'],1,'Combina exones de distintas maneras.'],
['intermedio','¿Qué molécula hace la catálisis en el espliceosoma?',['Una proteína','ARN','El ADN del propio gen'],1,'Es una ribozima ayudada por proteínas.'],
['intermedio','¿Con qué letras empieza y acaba un intrón típico?',['GU y AG','AU y GC','AUG y UAA'],0,'Son las señales más conservadas.'],
['intermedio','Se salta un exón de 100 nucleótidos. ¿Qué ocurre?',['Se pierden 33 aminoácidos y nada más','Nada','Cambia el marco de lectura'],2,'100 no es múltiplo de tres.'],
['carrera','¿Cuándo se destruye un ARN por NMD?',['Cuando no tiene intrones','Cuando el codón de fin está lejos y antes de la última unión','Cuando su cola de adeninas supera las 200 letras'],1,'El complejo de unión que queda por delante delata el fin prematuro.'],
['carrera','¿Qué hace el nusinersén?',['Sustituye el gen SMN1','Bloquea el espliceosoma','Favorece la inclusión del exón 7 de SMN2'],2,'Tapa una señal que lo frenaba.'],
['carrera','¿Por qué algunas mutaciones sin sentido del último exón son dominantes?',['Escapan al control y dan proteína defectuosa','Impiden la transcripción','Alargan la proteína y la estabilizan'],0,'La proteína cortada puede estorbar a la normal.']],
resumen:['El ARN mensajero eucariota recibe caperuza y cola y pierde los intrones.','El espliceosoma es una máquina de ARN y proteínas que corta en dos pasos.','El ayuste alternativo da varias proteínas de un gen.','Si el trozo que se gana o se pierde no es múltiplo de tres, cambia el marco de lectura.'],
fuentes:[BIO('15.4','RNA Processing in Eukaryotes','15-4-rna-processing-in-eukaryotes'),BIO('16.5','Eukaryotic Post-transcriptional Gene Regulation','16-5-eukaryotic-post-transcriptional-gene-regulation')]
})

ampliar('B02.06',{
minutos:60,
pregunta:'¿Cómo se lee un idioma de cuatro letras para escribir en otro de veinte?',
clave:r`De tres en tres. Cada grupo de tres bases del ARN mensajero, un **codón**, corresponde a un aminoácido o a una señal de fin. El **ribosoma** recorre el mensajero y los **ARN de transferencia** hacen de diccionario: por un lado reconocen el codón y por el otro llevan el aminoácido. El código es casi el mismo en todos los seres vivos.`,
objetivos:['Traducir una secuencia con la tabla del código.','Describir las etapas de la traducción.','Calcular tiempos, errores y coste de fabricar una proteína.','Explicar qué determina el ritmo de un mensajero.'],
requiere:['B02.04','B02.05','B01.04'],
abre:['B02.07','B02.08','B06.10','B15.01'],
matematicas:[
{t:'¿Por qué tres?',p:[
r`Con grupos de una letra hay 4 palabras, con dos hay $4^2=16$ y con tres, $4^3=64$. Se necesitan al menos 20, más una señal de fin. Tres es el mínimo, y sobran palabras: por eso varias significan lo mismo.`]},
{nivel:'intermedio',t:'Acertar todas',p:[
r`Si la probabilidad de fallar en cada paso es $e$, la de acertar $n$ seguidos es $(1-e)^n$, que para $e$ pequeño es casi $e^{-ne}$. Con $n=400$ y un fallo cada 2000, $0,9995^{400}=0,82$.`]}],
niveles:{
base:[
{t:'El código',p:[
{tabla:{cab:['1.ª letra','U en el centro','C en el centro','A en el centro','G en el centro'],filas:[
['U','UUU UUC Phe · UUA UUG Leu','UCN Ser','UAU UAC Tyr · UAA UAG **fin**','UGU UGC Cys · UGA **fin** · UGG Trp'],
['C','CUN Leu','CCN Pro','CAU CAC His · CAA CAG Gln','CGN Arg'],
['A','AUU AUC AUA Ile · AUG **Met**','ACN Thr','AAU AAC Asn · AAA AAG Lys','AGU AGC Ser · AGA AGG Arg'],
['G','GUN Val','GCN Ala','GAU GAC Asp · GAA GAG Glu','GGN Gly']],pie:'N es cualquiera de las cuatro letras.'}},
{lista:['Es **redundante**: 61 codones para 20 aminoácidos. Los cambios en la tercera letra a menudo no tienen efecto.','No es ambiguo: cada codón significa una sola cosa.','Se lee sin comas ni solapamientos, desde un punto fijo.','**AUG** marca el inicio y codifica metionina. **UAA, UAG y UGA** son las señales de fin.']},
'Un gen humano puesto en una bacteria da la misma proteína. Así se fabrica la insulina ([[B15.07]]). Hay pequeñas excepciones, por ejemplo en las mitocondrias.']},
{t:'La fábrica',p:[
'El **ribosoma** tiene dos piezas, de ARN y proteínas. La pequeña sujeta el mensajero y la grande une los aminoácidos. Cada **ARN de transferencia** tiene en un extremo tres bases, el **anticodón**, complementarias del codón, y en el otro su aminoácido.',
{pasos:[['Inicio','La pieza pequeña encuentra el AUG y llega el primer ARN de transferencia.'],['Alargamiento','Entra el siguiente, se forma el enlace peptídico y el ribosoma avanza tres letras.'],['Fin','Al llegar a una señal de fin no hay ARN de transferencia que encaje. Entra un factor que suelta la proteína.']]},
'Varios ribosomas pueden traducir el mismo mensajero a la vez. El conjunto se llama **polisoma**.']}],
intermedio:[
{t:'Quién conoce el diccionario',p:[
r`El ribosoma solo comprueba que codón y anticodón encajen. No mira el aminoácido. Quien relaciona uno con otro es la **aminoacil-ARNt sintetasa**: hay una por aminoácido, que lo une a sus ARN de transferencia gastando ATP. Si se equivoca, el error pasa a la proteína. Varias tienen un segundo centro que corrige.`,
r`Bastan menos de 61 ARN de transferencia, porque la tercera posición del codón admite parejas flexibles, como G con U. Es el **balanceo**. La inosina, una base modificada del anticodón, reconoce U, C y A.`]},
{t:'Los tres sitios y el coste',p:[
r`El ribosoma tiene tres huecos. En el **A** entra el ARN de transferencia cargado, en el **P** está el que sujeta la cadena y por el **E** sale el vacío. En cada ciclo, la cadena pasa del ARNt del sitio P al aminoácido del A, y todo se desplaza un codón.`,
{tabla:{cab:['Paso','Gasto'],filas:[['Cargar el ARN de transferencia','2 enlaces de alta energía'],['Llevarlo al sitio A (EF-Tu)','1 GTP'],['Desplazar el ribosoma (EF-G)','1 GTP']]}},
r`Son cuatro enlaces por aminoácido. Fabricar proteínas es el mayor gasto de una bacteria que crece.`,
{tabla:{cab:['','Bacterias','Eucariotas'],filas:[['Ribosoma','70S (30S + 50S)','80S (40S + 60S)'],['Cómo encuentra el inicio','Secuencia de Shine-Dalgarno antes del AUG','Desde la caperuza, busca el primer AUG adecuado'],['Primer aminoácido','Formilmetionina','Metionina'],['Genes por mensajero','Pueden ser varios','Casi siempre uno'],['Velocidad','Hasta unos 20 aminoácidos por segundo','Unos 3 a 6 por segundo']]}},
'Las diferencias permiten que muchos antibióticos, como la tetraciclina, la eritromicina o la estreptomicina, bloqueen el ribosoma de las bacterias y no el nuestro ([[B06.10]]).']}],
carrera:[
{t:'Precisión con doble comprobación',p:[
r`La diferencia de energía entre un codón y un anticodón correctos y casi correctos permitiría un error de uno por cien. El real está entre $10^{-3}$ y $10^{-4}$. La explicación de John Hopfield y Jacques Ninio es la **corrección cinética**: hay dos ocasiones para rechazar el ARNt, separadas por la hidrólisis irreversible de un GTP. Si cada una filtra con un factor $f$, juntas filtran $f^2$. Se paga energía a cambio de fidelidad.`,
r`El centro que forma el enlace peptídico es ARN puro. En las estructuras atómicas no hay ninguna proteína a menos de casi $2\ud{nm}$. El Nobel de Química de 2009, para Ramakrishnan, Steitz y Yonath, reconoció esas estructuras.`]},
{t:'Codones raros y ritmo',p:[
r`Los codones sinónimos no se usan por igual. En los genes muy expresados de *E. coli* predominan los que tienen más ARN de transferencia. Al expresar un gen humano en una bacteria se suele reescribir con sus codones preferidos. Pero no siempre conviene ir deprisa: algunas pausas ayudan a que la proteína se pliegue.`,
r`En la mayoría de los mensajeros lo que limita es la iniciación. El número de ribosomas sobre un mensajero es el tiempo que tarda uno en recorrerlo dividido entre el tiempo que pasa entre dos inicios:`,
{f:r`n_{\text{rib}}=\frac{L/v}{t_{\text{inicio}}}`}]},
{t:'Control global',p:[
r`Las células frenan la traducción cuando faltan recursos. En los mamíferos, varias cinasas añaden un fosfato al factor **eIF2** ante un virus, la falta de aminoácidos o proteínas mal plegadas, y casi toda la iniciación se detiene. La vía de **mTOR** hace lo contrario: con nutrientes y hormonas de crecimiento, la activa.`,
r`Algunos virus evitan la caperuza con una estructura de ARN, el **IRES**, que atrae directamente al ribosoma. Otros cambian el marco a mitad de camino: el coronavirus de la COVID-19 hace que una parte de los ribosomas retroceda una letra y lea otra proteína. Así regula la proporción entre las dos.`,
r`En las vacunas de ARN, los uracilos se cambian por N1-metilpseudouridina. Con ello el ARN no dispara las alarmas de la inmunidad innata y se traduce mejor. Katalin Karikó y Drew Weissman recibieron el Nobel de Medicina de 2023 por esa línea de trabajo ([[B07.09]]).`]}]},
formulas:[
{n:'Aminoácidos de una zona codificante',f:r`n=\frac N3-1`,d:r`$N$ nucleótidos desde el AUG hasta la señal de fin, incluida.`},
{n:'Coste de una proteína',f:r`E\approx4\,n`,d:r`Enlaces de alta energía (ATP o GTP) para $n$ aminoácidos, sin contar la fabricación de estos.`},
{n:'Proteínas sin ningún error',f:r`P=(1-e)^n\approx e^{-ne}`,d:r`$e$ es el error por aminoácido, de $10^{-3}$ a $10^{-4}$. La segunda $e$ es el número de Euler.`},
{n:'Ribosomas por mensajero',f:r`n_{\text{rib}}=\frac{L}{v\,t_{\text{inicio}}}`,d:r`$L$ en codones, $v$ en codones por segundo y $t_{\text{inicio}}$ entre dos inicios.`}],
ejemplo:{t:'Leer un mensajero',p:[
r`Traduce 5′-GCAUGGCUUACUGGAAAUGAGC-3′. ¿Qué pasa si la primera G de UGG se cambia por A? ¿Cada cuánto aparece por azar una señal de fin?`,
{pasos:[
['Buscar el inicio','El primer AUG está en la tercera letra: GC **AUG** GCU UAC UGG AAA UGA GC.'],
['Traducir','Met – Ala – Tyr – Trp – Lys – fin. Es un péptido de 5 aminoácidos.'],
['La mutación','UGG pasa a UAG, que es una señal de fin. Queda Met – Ala – Tyr. Es una mutación sin sentido.'],
['Azar',r`3 de los 64 codones son de fin: uno cada $\frac{64}{3}=21,3$ codones.`]]}],
fin:[r`Esto sirve para encontrar genes. En ADN al azar, la probabilidad de leer 100 codones seguidos sin un fin es $\left(\frac{61}{64}\right)^{100}=0,8\ud{\%}$. Un tramo abierto largo suele ser un gen de verdad.`],
comprueba:[['64/3',21.3,''],['(61/64)^100',.82,'%'],['18/3-1',5,'']]},
ejercicios:[
{nivel:'base',p:'Una zona codificante mide 1350 nucleótidos, con la señal de fin. ¿Cuántos aminoácidos tiene la proteína?',calc:'1350/3-1',r:449,u:'',pista:'El último codón no añade aminoácido.',sol:r`$\frac{1350}{3}-1=449$.`},
{nivel:'base',p:'Un ribosoma bacteriano une 20 aminoácidos por segundo. ¿Cuántos segundos tarda en fabricar una proteína de 400?',calc:'400/(20[s^-1])',r:20,u:'s',pista:'Longitud entre velocidad.',sol:r`$\frac{400}{20}=20\ud{s}$.`},
{nivel:'intermedio',p:'¿Cuántos enlaces de alta energía cuesta, de forma aproximada, unir 300 aminoácidos?',calc:'4*300',r:1200,u:'',pista:'Dos para cargar cada ARN de transferencia y dos en el ribosoma.',sol:r`$4\cdot300=1200$.`},
{nivel:'intermedio',p:'Con un error cada 2000 aminoácidos, ¿qué porcentaje de las proteínas de 400 aminoácidos tiene al menos uno?',calc:'1-(1-1/2000)^400',r:18.1,u:'%',pista:'Calcula primero la probabilidad de que no haya ninguno.',sol:r`$1-0,9995^{400}=1-0,819=18,1\ud{\%}$. La mayoría sigue funcionando.`},
{nivel:'carrera',p:'Un mensajero tiene 400 codones, los ribosomas van a 20 codones por segundo y empieza uno cada 3 segundos. ¿Cuántos lo recorren a la vez, de media?',calc:'400/(20[s^-1])/(3[s])',r:6.67,u:'',pista:'Tiempo de recorrido entre tiempo de inicio.',sol:r`$\frac{400/20}{3}=\frac{20}{3}=6,67$.`},
{nivel:'carrera',p:'Las proteínas de un ribosoma bacteriano suman unos 7300 aminoácidos. ¿Cuántos segundos tarda un ribosoma en fabricar las de otro, a 20 por segundo?',calc:'7300/(20[s^-1])',r:365,u:'s',pista:'Es un límite para la velocidad de crecimiento.',sol:r`$\frac{7300}{20}=365\ud{s}$, unos 6 minutos. Ninguna célula podría duplicarse más deprisa, y como también tiene que hacer otras proteínas, el récord está cerca de 10.`}],
errores:[
['Empezar a leer por la primera letra del mensajero','Hay que buscar el AUG de inicio. Antes hay una parte que no se traduce.'],
['Decir que el ribosoma comprueba el aminoácido','Solo comprueba la pareja entre codón y anticodón.'],
['Buscar el anticodón en la tabla','La tabla se lee con el codón del mensajero.']],
test:[
['base','¿Cuántas letras tiene un codón?',['Dos','Tres','Cuatro'],1,'Con dos solo habría 16 combinaciones.'],
['base','¿Qué significa que el código es redundante?',['Que un codón tiene varios significados','Que hay genes repetidos','Que varios codones dan el mismo aminoácido'],2,'Protege frente a parte de las mutaciones.'],
['base','¿Qué molécula lleva los aminoácidos al ribosoma?',['El ARN de transferencia','El ARN mensajero','El ADN de la hebra molde'],0,'Reconoce el codón con su anticodón.'],
['intermedio','¿Quién une cada aminoácido a su ARN de transferencia?',['El ribosoma','Una sintetasa','El factor de terminación de la cadena'],1,'Hay una por aminoácido.'],
['intermedio','¿Cómo encuentra el inicio un ribosoma eucariota?',['Con la secuencia de Shine-Dalgarno','Con la cola de adeninas','Desde la caperuza, avanzando hasta un AUG'],2,'Las bacterias usan Shine-Dalgarno.'],
['intermedio','¿Qué sitio ocupa el ARN de transferencia que acaba de llegar?',['El A','El P','El E'],0,'Luego pasa al P y sale por el E.'],
['carrera','¿Qué cataliza el enlace peptídico?',['Una proteína de la pieza pequeña','El ARN de la pieza grande','El factor de elongación que gasta GTP'],1,'El ribosoma es una ribozima.'],
['carrera','¿Para qué sirve gastar GTP al elegir el ARN de transferencia?',['Para calentar el ribosoma','Para unir el mensajero','Para tener una segunda ocasión de rechazarlo'],2,'Es la corrección cinética.'],
['carrera','Una célula infectada añade fosfato a eIF2. ¿Qué consigue?',['Frenar casi toda la traducción','Acelerar su división','Traducir solo el ARN del virus'],0,'Así el virus no puede fabricar sus proteínas.']],
resumen:['El código usa tripletes, es redundante y casi universal.','Los ARN de transferencia traducen y las sintetasas conocen el diccionario.','El ribosoma lee desde AUG hasta una señal de fin y es una ribozima.','Cada aminoácido cuesta unos cuatro enlaces de alta energía.','La iniciación suele marcar el ritmo.'],
fuentes:[BIO('15.5','Ribosomes and Protein Synthesis','15-5-ribosomes-and-protein-synthesis'),BIO('15.1','The Genetic Code','15-1-the-genetic-code'),MIC('11.4','Protein Synthesis (Translation)','11-4-protein-synthesis-translation'),wiki('Código genético','C%C3%B3digo_gen%C3%A9tico')]
})

ampliar('B02.07',{
minutos:55,
pregunta:'Fabricar la proteína es solo la mitad del trabajo. ¿Qué queda después?',
clave:r`Darle forma, retocarla, enviarla a su sitio y destruirla a tiempo. Las **chaperonas** ayudan a plegarla. Se le añaden **fosfatos, azúcares o grasas** que cambian su actividad. Y cuando sobra o está mal, se marca con **ubiquitina** y el **proteasoma** la tritura. Muchas enfermedades neurodegenerativas empiezan cuando este sistema no da abasto.`,
objetivos:['Explicar el papel de las chaperonas.','Reconocer las modificaciones más comunes y su efecto.','Describir la degradación por ubiquitina y proteasoma.','Calcular cómo cambia el nivel de una proteína al cambiar su semivida.'],
requiere:['B02.06','B01.05'],
abre:['B03.05','B03.09','B13.07'],
matematicas:[
{t:'Mitades sucesivas',p:[
r`Tras $n$ semividas queda $\left(\tfrac12\right)^n$. El número de semividas es el tiempo entre la semivida, y no hace falta que sea entero: tras una semivida y media queda $2^{-1,5}=35\ud{\%}$.`]},
{nivel:'carrera',t:'Dos vías de pérdida a la vez',p:[
r`Si algo se pierde por dos vías independientes, se suman las fracciones que se pierden por hora, no las semividas: $\gamma=\gamma_1+\gamma_2$. Como $\gamma=\frac{\ln2}{t_{1/2}}$, queda $\frac1{t}=\frac1{t_1}+\frac1{t_2}$. La semivida total es menor que cualquiera de las dos.`]}],
niveles:{
base:[
{t:'Ayuda para plegarse',p:[
'La forma está escrita en la secuencia ([[B01.05]]), pero la célula está llena de otras proteínas y es fácil que las partes pegajosas se unan a quien no deben. Las **chaperonas** las tapan mientras se pliegan. Algunas, con forma de barril, dan un hueco aislado donde plegarse sin compañía.',
'Cuando sube la temperatura, la célula fabrica más chaperonas. Por eso muchas se llaman proteínas de choque térmico, Hsp.']},
{t:'Retoques y retirada',p:[
{tabla:{cab:['Modificación','Para qué'],filas:[['Fosfato','Encender o apagar una enzima'],['Cadenas de azúcar','Proteínas de la superficie y del exterior'],['Cortes','Activar hormonas y enzimas digestivas'],['Grupos de grasa','Anclar la proteína a una membrana'],['Ubiquitina','Marcarla, muchas veces para destruirla']]}},
'La insulina ilustra varios pasos. Se fabrica como una sola cadena larga, se pliega, se forman tres puentes disulfuro y se le corta un trozo. Solo entonces es activa.',
'Cada proteína dura un tiempo distinto: unas, minutos; la hemoglobina, lo que el glóbulo rojo, 120 días; las del cristalino del ojo, toda la vida. El **proteasoma** es la trituradora: corta la proteína en trozos pequeños y sus aminoácidos se reutilizan.']}],
intermedio:[
{t:'Las máquinas',p:[
{lista:[r`**Hsp70** se une a tramos apolares cortos de las cadenas que aún están saliendo del ribosoma, y se suelta con ATP. Unión y liberación se repiten hasta que la proteína se pliega.`,r`**GroEL/GroES**, en bacterias, es un barril de 14 piezas con una tapa. Encierra la proteína unos segundos y gasta 7 ATP por ciclo y anillo. En nuestras células el equivalente es TRiC, que pliega la actina y la tubulina.`,r`**Hsp90** termina proteínas de señalización, como receptores de hormonas y cinasas.`]},
'Una chaperona no le dice a la proteína qué forma tener. Evita que se equivoque de camino.']},
{t:'La marca de la ubiquitina',p:[
r`La **ubiquitina** es una proteína de 76 aminoácidos. Se une a una lisina de la proteína condenada en tres pasos: E1 la activa con ATP, E2 la transporta y E3 elige el destino. Los humanos tenemos 2 E1, unas 40 E2 y más de 600 E3. La especificidad está en las E3.`,
r`Una cadena de cuatro o más ubiquitinas unidas por su lisina 48 es la señal clásica para el proteasoma **26S**: un cilindro con los centros de corte por dentro y dos tapas que reconocen la marca, despliegan la proteína y la empujan. Otras uniones significan otras cosas. Las de lisina 63 participan en señales y en reparación del ADN.`,
r`El otro sistema de limpieza es la **autofagia**: una membrana envuelve un trozo de célula y lo lleva al lisosoma ([[B03.05]]). Sirve para agregados y orgánulos enteros, que no caben en el proteasoma.`]}],
carrera:[
{t:'El tiempo de respuesta lo da la semivida',p:[
r`Con producción constante $\beta$ y pérdida $\gamma$, el nivel es $\frac\beta\gamma$. Si la semivida se multiplica por 9, el nivel también, y se acerca al nuevo valor con la semivida nueva:`,
{f:r`N(t)=N_f+(N_0-N_f)\,2^{-t/t_{1/2}}`},
r`Es la estrategia de **p53**, el gran freno del cáncer. La célula la fabrica siempre y una E3, MDM2, la destruye en unos 20 minutos. Al dañarse el ADN, se le añaden fosfatos, MDM2 no puede unirse y la proteína se acumula. Cuesta energía, pero la respuesta no espera a transcribir y traducir.`]},
{t:'Glicosilación y otras marcas',p:[
r`La **N-glicosilación** pone un bloque de 14 azúcares en una asparagina dentro de la secuencia Asn-X-Ser/Thr, donde X no es prolina. Ocurre en el retículo, y ese árbol sirve de contador: unas chaperonas retienen la proteína mientras lleva una glucosa terminal. Si no se pliega a tiempo, se expulsa y se degrada (ERAD).`,
r`La fosforilación añade $79,98$ dalton y dos cargas negativas. El genoma humano tiene unas 500 cinasas y unas 200 fosfatasas, y se han observado cientos de miles de sitios, aunque se conoce la función de pocos. La espectrometría de masas los localiza por ese salto de masa.`]},
{t:'Agregados y enfermedad',p:[
r`Muchas proteínas, bajo ciertas condiciones, pueden formar **fibras amiloides**: láminas beta apiladas a $0,48\ud{nm}$ unas de otras, muy estables. La formación es por nucleación: un retraso largo hasta que aparece un núcleo y luego un crecimiento rápido. Añadir semillas ya hechas elimina el retraso, que es como se propagan los priones.`,
r`En la enfermedad de Alzheimer se acumulan el péptido beta amiloide y la proteína tau. En la de Parkinson, la alfa sinucleína. No está claro en todos los casos si las fibras grandes son la causa, una consecuencia o un depósito, y se sospecha de los agregados pequeños. En la fibrosis quística el problema es el contrario: la mutación más común del canal CFTR lo pliega algo peor y el control de calidad lo destruye, aunque podría funcionar. Los fármacos correctores lo ayudan a llegar a la membrana.`,
r`Una estrategia farmacéutica reciente usa la propia maquinaria. Los **PROTAC** son moléculas con dos cabezas: una se une a la proteína que se quiere eliminar y la otra, a una E3.`]}]},
formulas:[
{n:'Proteína que queda',f:r`N=N_0\,2^{-t/t_{1/2}}`,d:'Si se detiene la síntesis y la pérdida es proporcional a la cantidad.'},
{n:'Semivida con dos vías',f:r`\frac{1}{t_{1/2}}=\frac{1}{t_{\text{deg}}}+\frac{1}{t_{\text{div}}}`,d:'Degradación y dilución por división celular.'},
{n:'Cambio de nivel',f:r`N(t)=N_f+(N_0-N_f)\,2^{-t/t_{1/2}}`,d:r`$N_f$ es el nivel final y $t_{1/2}$ la semivida nueva.`},
{n:'Masa añadida por fosfatos',f:r`\Delta M=79,98\,n\ud{g/mol}`,d:r`$n$ fosfatos. Es lo que detecta el espectrómetro de masas.`}],
ejemplo:{t:'La alarma de p53',p:[
r`Una célula mantiene 1000 moléculas de p53, con una semivida de 20 minutos. Un daño en el ADN la alarga a 3 horas sin cambiar la síntesis. ¿A qué nivel llegará? ¿Cuánto habrá a las 6 horas?`,
{pasos:[
['Nivel final',r`El nivel es proporcional a la semivida: $\frac{180}{20}=9$ veces. $N_f=9000$.`],
['Semividas pasadas',r`$\frac63=2$.`],
['Lo que falta',r`Empezaba a 8000 del final. Tras dos semividas falta $\frac{8000}{4}=2000$.`],
['Nivel a las 6 h',r`$9000-2000=7000$ moléculas.`]]}],
fin:['Comprobación del otro extremo: cuando el daño se repara y la semivida vuelve a 20 minutos, la bajada es mucho más rápida que la subida. En dos horas pasan seis semividas y casi no queda exceso.'],
comprueba:[['1000*180/20',9000,''],['9000+(1000-9000)*2^(-6/3)',7000,''],['1000+(7000-1000)*2^(-120/20)',1094,'']]},
ejercicios:[
{nivel:'base',p:'Una proteína tiene una semivida de 6 horas. ¿Qué porcentaje queda a las 24 horas si se para la síntesis?',calc:'2^(-24/6)',r:6.25,u:'%',pista:'Son cuatro semividas.',sol:r`$\left(\tfrac12\right)^4=0,0625=6,25\ud{\%}$.`},
{nivel:'base',p:'Una chaperona gasta 7 ATP por ciclo y una proteína necesita 5 ciclos para plegarse. ¿Cuántos ATP se gastan?',calc:'7*5',r:35,u:'',pista:'Multiplica.',sol:r`$7\cdot5=35$. Es poco comparado con los más de mil que costó fabricarla.`},
{nivel:'intermedio',p:'Un espectrómetro muestra que una proteína pesa 239,9 g/mol más de lo esperado. ¿Cuántos fosfatos lleva, a 79,98 g/mol cada uno?',calc:'239.9/79.98',r:3,u:'',pista:'Divide.',sol:r`$\frac{239,9}{79,98}=3$ fosfatos.`},
{nivel:'intermedio',p:'¿Qué fracción de una proteína se pierde por hora, en tanto por uno, si su semivida es de 2 horas? (Da la constante de degradación.)',calc:'ln(2)/(2[h])',r:.347,u:'h^-1',pista:r`$\gamma=\frac{\ln2}{t_{1/2}}$.`,sol:r`$\frac{0,693}{2}=0,347\ud{h^{-1}}$.`},
{nivel:'carrera',p:'Se enciende un gen cuya proteína tiene una semivida de 2 horas. ¿Qué porcentaje del nivel final hay a las 3 horas?',calc:'1-2^(-3/2)',r:64.6,u:'%',pista:'Han pasado 1,5 semividas.',sol:r`$1-2^{-1,5}=1-0,354=64,6\ud{\%}$.`},
{nivel:'carrera',p:'Una proteína se degrada con una semivida de 20 horas y las células se dividen cada 24. ¿Cuál es su semivida efectiva, en horas?',calc:'1/(1/20+1/24)',r:10.9,u:'',pista:'Se suman los inversos.',sol:r`$\frac{1}{\frac1{20}+\frac1{24}}=10,9$ horas.`}],
errores:[
['Decir que las chaperonas dan la forma a la proteína','La forma la dicta la secuencia. Las chaperonas evitan que se agregue.'],
['Pensar que la ubiquitina siempre significa destrucción','Depende de cómo se unan. Una sola, o cadenas de otro tipo, dan otras señales.'],
['Sumar semividas cuando hay dos vías de pérdida','Se suman las velocidades. La semivida resultante es más corta que las dos.']],
test:[
['base','¿Qué hace una chaperona?',['Evita que las proteínas se agreguen','Une aminoácidos','Corta las proteínas que sobran en trozos'],0,'Protege las zonas pegajosas mientras se pliegan.'],
['base','¿Dónde se destruyen las proteínas marcadas con ubiquitina?',['En el ribosoma','En el proteasoma','En el núcleo, junto al ADN'],1,'Es un cilindro con los centros de corte dentro.'],
['base','¿Qué le falta a la insulina recién traducida para ser activa?',['Más aminoácidos','Un ion de hierro','Un corte y los puentes disulfuro'],2,'Se fabrica como un precursor más largo.'],
['intermedio','¿Quién decide qué proteína se marca con ubiquitina?',['Las enzimas E1','El proteasoma','Las enzimas E3'],2,'Hay más de 600 en los humanos.'],
['intermedio','¿Cómo se eliminan los orgánulos dañados?',['Por autofagia','Con el proteasoma','Con chaperonas del tipo Hsp70'],0,'No caben en el proteasoma.'],
['intermedio','¿Qué añade una cinasa a una proteína?',['Azúcar','Fosfato','Ubiquitina'],1,'Suele cambiar su actividad.'],
['carrera','¿Por qué p53 se fabrica y se destruye sin parar?',['Por un error de la célula','Para poder responder deprisa','Para suministrar aminoácidos a otras proteínas'],1,'Basta con dejar de destruirla.'],
['carrera','Añades semillas de fibra a una proteína amiloide. ¿Qué cambia?',['Desaparece el retraso inicial','Se disuelve la proteína','La fibra final tiene otra composición química'],0,'Ya no hay que esperar a que se forme el núcleo.'],
['carrera','¿Qué hace un PROTAC?',['Inhibe el proteasoma','Pliega una proteína dañada','Acerca una proteína a una E3 para que la marque'],2,'Usa el sistema de degradación de la célula.']],
resumen:['Las chaperonas evitan que las proteínas se agreguen mientras se pliegan.','Las modificaciones químicas cambian la actividad, el lugar y la duración.','La ubiquitina marca y el proteasoma destruye.','El nivel de una proteína y su velocidad de respuesta dependen de su semivida.'],
fuentes:[BIO('16.6','Eukaryotic Translational and Post-translational Gene Regulation','16-6-eukaryotic-translational-and-post-translational-gene-regulation'),BIO('3.4','Proteins','3-4-proteins'),wiki('Proteasoma','Proteasoma')]
})

ampliar('B02.08',{
minutos:60,
pregunta:'Una bacteria con glucosa y lactosa se come primero la glucosa. ¿Cómo lo decide sin cerebro?',
clave:r`Con interruptores moleculares. Un **represor** tapa los genes de la lactosa mientras no hay lactosa. Un **activador** los enciende solo si falta glucosa. Combinando los dos, la bacteria fabrica las enzimas cuando le compensa. Los genes que se usan juntos están juntos, en un **operón**.`,
objetivos:['Explicar cómo funciona el operón de la lactosa.','Distinguir control negativo y positivo, e inducible y reprimible.','Predecir el efecto de mutaciones en cada pieza.','Calcular cuánto reduce la expresión un represor.'],
requiere:['B02.04','B01.09'],
abre:['B02.09','B06.05','B15.09'],
matematicas:[
{t:'Tablas de verdad',p:[
r`Con dos condiciones de sí o no hay $2\cdot2=4$ casos. Una tabla los recorre todos. «Encendido si hay lactosa **y** no hay glucosa» es verdadero en uno solo de los cuatro.`]},
{nivel:'intermedio',t:'Curvas más bruscas',p:[
r`La función $\frac{x^n}{K^n+x^n}$ vale $\tfrac12$ cuando $x=K$, sea cual sea $n$. Al aumentar $n$ el cambio alrededor de $K$ es más brusco. Con $n=1$ y $x=3K$ da $0,75$. Con $n=2$, $0,9$.`]}],
niveles:{
base:[
{t:'El operón de la lactosa',p:[
'François Jacob y Jacques Monod lo describieron en 1961. En *E. coli*, tres genes seguidos se copian en un solo ARN: *lacZ* corta la lactosa, *lacY* la mete en la célula y *lacA* tiene un papel menor. Delante están el **promotor**, donde se une la polimerasa, y el **operador**, donde se une el represor.',
{figura:esquema({alto:170,titulo:'Piezas del operón de la lactosa',piezas:[['linea',20,90,540,90,{grosor:4}],['trazo','M40 75h70v30h-70z',{relleno:'var(--c4)'}],['texto',75,65,'lacI'],['trazo','M150 75h70v30h-70z',{relleno:'var(--c3)'}],['texto',185,65,'promotor'],['trazo','M222 75h50v30h-50z',{relleno:'var(--c2)'}],['texto',250,125,'operador',{color:'var(--c2)'}],['trazo','M280 75h100v30h-100z',{relleno:'var(--c1)'}],['texto',330,65,'lacZ'],['trazo','M384 75h70v30h-70z',{relleno:'var(--c1)'}],['texto',419,65,'lacY'],['trazo','M458 75h50v30h-50z',{relleno:'var(--c1)'}],['texto',483,65,'lacA'],['flecha',290,150,500,150,''],['texto',250,155,'un solo ARN']]}),pie:'lacI fabrica el represor, que se une al operador.'},
{lista:['Sin lactosa, el represor tapa el paso. Casi no hay enzima.','Con lactosa, un derivado suyo se une al represor y lo suelta. Los genes se copian.']}]},
{t:'Y además, la glucosa',p:[
{tabla:{cab:['Glucosa','Lactosa','Represor','Activador','Expresión'],filas:[['Sí','No','Puesto','No','Nada'],['Sí','Sí','Suelto','No','Poca'],['No','No','Puesto','Sí','Nada'],['No','Sí','Suelto','Sí','Mucha']]}},
'Cuando falta glucosa, sube una señal, el **AMP cíclico**. Se une a la proteína **CAP**, que ayuda a la polimerasa a engancharse a un promotor que por sí solo es débil.',
'El sentido económico es claro: fabricar enzimas cuesta, y la glucosa se aprovecha directamente.']}],
intermedio:[
{t:'Cuatro tipos de control',p:[
{tabla:{cab:['','Control negativo (represor)','Control positivo (activador)'],filas:[['Inducible: se enciende con una señal','Operón de la lactosa','CAP con AMP cíclico'],['Reprimible: se apaga con una señal','Operón del triptófano','Menos frecuente']]}},
r`El operón del **triptófano** fabrica ese aminoácido. Su represor solo se une al ADN si lleva triptófano. Cuando hay de sobra, se apaga. Es lógico: en las rutas que degradan, el sustrato enciende; en las que fabrican, el producto apaga.`,
r`Además tiene **atenuación**. Al principio del ARN hay dos codones de triptófano seguidos. Si abunda, el ribosoma pasa rápido, el ARN forma una horquilla de terminación y la copia se corta. Si falta, el ribosoma se atasca y se forma otra horquilla que deja seguir. Funciona porque en las bacterias se traduce mientras se transcribe.`]},
{t:'Deducir con mutantes',p:[
{tabla:{cab:['Mutante','Qué falla','Expresión de lacZ sin lactosa'],filas:[[r`$I^-$`,'No hay represor','Siempre encendido'],[r`$O^c$`,'El operador no lo reconoce','Siempre encendido'],[r`$I^S$`,'El represor no nota la lactosa','Siempre apagado'],[r`$Z^-$`,'La enzima no funciona','No hay enzima útil']]}},
r`Jacob y Monod añadieron una segunda copia del operón en un plásmido. Un gen *lacI* normal en el plásmido arregla el defecto $I^-$ del cromosoma, porque el represor es una proteína que se difunde: actúa en **trans**. Un operador normal no arregla uno defectuoso, porque solo afecta a los genes de su misma molécula: actúa en **cis**. Con ese razonamiento dedujeron que existía una molécula reguladora antes de aislarla.`]}],
carrera:[
{t:'Represión en números',p:[
r`El factor de cambio es el cociente entre la expresión con represor y sin él. Si el promotor es débil y el represor lo excluye,`,
{f:r`\text{factor}=\frac{1}{1+\frac{R}{N}\,e^{-\Delta\varepsilon/k_BT}}`},
r`con $R$ represores disponibles, $N\approx4,6\cdot10^6$ sitios inespecíficos en el genoma de *E. coli* y $\Delta\varepsilon$ la ventaja energética del operador. El modelo, con pocos parámetros, predice bien experimentos en los que se cambia el número de represores y la secuencia del operador.`,
r`Una célula tiene solo unos diez represores de cuatro piezas. Le bastan porque hay tres operadores: el represor agarra dos a la vez y el ADN forma un lazo. Al soltarse de uno, sigue sujeto al otro y vuelve enseguida. Sin los operadores auxiliares, la represión cae de unas 1000 veces a unas 20.`]},
{t:'Todo o nada',p:[
r`La permeasa LacY mete lactosa, que enciende el operón, que fabrica más permeasa. Es una **retroalimentación positiva**. Con concentraciones intermedias de un inductor artificial, la población se divide en dos: unas células con el operón a tope y otras apagadas, con los mismos genes. Además recuerdan su estado durante generaciones, porque heredan la permeasa. Es un ejemplo sencillo de memoria celular sin cambios en el ADN.`]},
{t:'Otros mecanismos',p:[
{lista:['**Factores sigma alternativos**: cambian de golpe un conjunto de genes, por ejemplo ante el calor o al formar esporas.','**Riboswitches**: el propio mensajero se une a una molécula, como la tiamina, y cambia de forma.','**ARN pequeños**: se aparean con el mensajero y bloquean su traducción.','**Sistemas de dos componentes**: un sensor de membrana pasa un fosfato a un regulador.','**Detección de quórum**: las bacterias miden cuántas son por una señal que sueltan al medio ([[B06.08]]).']}]}]},
formulas:[
{n:'Factor de cambio por un represor',f:r`\text{factor}=\frac{1}{1+[R]/K}`,d:r`$[R]$ es la concentración de represor activo y $K$, su constante de disociación efectiva del operador.`},
{n:'Función de Hill',f:r`f=\frac{x^n}{K^n+x^n}`,d:r`$n$ mide la cooperatividad. En un activador, $f$ crece con $x$. En un represor se usa $1-f$.`},
{n:'Concentración de una molécula por célula',f:r`c=\frac{1}{N_AV}`,d:r`Con $V=1\ud{fL}$, una bacteria, son $1,7\ud{nM}$.`}],
ejemplo:{t:'¿Bastan diez represores?',p:[
r`Una bacteria de $1\ud{fL}$ tiene 10 represores. El 99 % está pegado al resto del ADN de forma inespecífica. El operador tiene $K_d=0,010\ud{nM}$. ¿Cuánto se reduce la expresión? ¿Y si faltara la unión inespecífica?`,
{pasos:[
['Concentración total',r`$\frac{10}{6,022\cdot10^{23}\cdot10^{-15}}=1,66\cdot10^{-8}\ud{M}=16,6\ud{nM}$.`],
['Libre',r`El 1 %: $0,166\ud{nM}$.`],
['Factor de cambio',r`$\frac{1}{1+\frac{0,166}{0,010}}=\frac{1}{17,6}=0,057$. La expresión baja al $5,7\ud{\%}$.`],
['Si todos estuvieran libres',r`$\frac{1}{1+1660}=0,06\ud{\%}$.`]]}],
fin:['Un solo operador deja pasar un 6 %. Los tres operadores y el lazo de ADN son los que consiguen la represión de unas mil veces que se mide. El resto del genoma actúa como una esponja que retiene al represor, y hay que contarlo.'],
comprueba:[['10/(6.022e23[mol^-1])/(1[fL])',16.6,'nM'],['1/(1+0.166/0.01)',5.68,'%'],['1/(1+16.6/0.01)',.06,'%']]},
ejercicios:[
{nivel:'base',p:'Una bacteria tiene 3 moléculas de la enzima sin lactosa y 3000 con ella. ¿Por cuánto se ha multiplicado?',calc:'3000/3',r:1000,u:'',pista:'Es un cociente.',sol:r`$\frac{3000}{3}=1000$ veces.`},
{nivel:'base',p:'¿A qué concentración, en nM, equivale una sola molécula en una bacteria de 1 fL?',calc:'1/(6.022e23[mol^-1])/(1[fL])',r:1.66,u:'nM',pista:r`Divide entre el número de Avogadro y entre $10^{-15}\ud{L}$.`,sol:r`$\frac{1}{6,022\cdot10^{23}\cdot10^{-15}}=1,66\cdot10^{-9}\ud{M}=1,66\ud{nM}$.`},
{nivel:'intermedio',p:r`Un represor está a $15\ud{nM}$ y su constante es de $0,10\ud{nM}$. ¿A qué porcentaje queda la expresión?`,calc:'1/(1+15/0.1)',r:.662,u:'%',pista:'Usa el factor de cambio.',sol:r`$\frac{1}{1+150}=0,00662=0,662\ud{\%}$.`},
{nivel:'intermedio',p:r`Un activador sigue una función de Hill con $n=2$. ¿Qué porcentaje del máximo da con una concentración tres veces mayor que $K$?`,calc:'3^2/(1+3^2)',r:90,u:'%',pista:r`Sustituye $x=3K$.`,sol:r`$\frac{9}{1+9}=90\ud{\%}$.`},
{nivel:'carrera',p:r`Con 20 represores, $4,6\cdot10^6$ sitios inespecíficos y $\Delta\varepsilon=-15,3\,k_BT$, ¿a qué porcentaje queda la expresión?`,calc:'1/(1+20/4.6e6*exp(15.3))',r:4.95,u:'%',pista:r`$e^{15,3}=4,41\cdot10^6$.`,sol:r`$\frac{20}{4,6\cdot10^6}\cdot4,41\cdot10^6=19,2$. $\frac{1}{20,2}=4,95\ud{\%}$.`},
{nivel:'carrera',p:'En el operón del triptófano, el represor reduce la expresión 70 veces y la atenuación, 10 veces más. ¿Cuánto en total?',calc:'70*10',r:700,u:'',pista:'Son dos filtros independientes, uno detrás de otro.',sol:r`$70\cdot10=700$ veces.`}],
errores:[
['Decir que la lactosa activa el represor','Lo desactiva. En el operón del triptófano es al revés: el aminoácido lo activa.'],
['Creer que sin represor la expresión es máxima','Si hay glucosa falta el activador, y el promotor solo es débil.'],
['Pensar que el operador es una proteína','Es una secuencia de ADN. Por eso solo actúa sobre sus genes vecinos.']],
test:[
['base','¿Qué es un operón?',['Un gen repetido','Varios genes que se copian juntos','Una enzima que corta la lactosa'],1,'Comparten promotor y un solo ARN.'],
['base','Hay lactosa y no hay glucosa. ¿Qué hace el operón?',['Se expresa mucho','Se expresa muy poco','Permanece apagado del todo'],0,'No hay represor y sí activador.'],
['base','¿Dónde se une el represor?',['Al promotor de otro gen','Al ribosoma','Al operador'],2,'Es una secuencia junto al promotor.'],
['intermedio',r`Una bacteria $I^-$ recibe un plásmido con *lacI* normal. ¿Qué ocurre?`,['Sigue encendida siempre','Recupera la regulación','Muere por exceso de represor'],1,'El represor se difunde: actúa en trans.'],
['intermedio','¿Qué hace el triptófano en su operón?',['Enciende los genes','Destruye el represor','Permite que el represor se una'],2,'Es un correpresor.'],
['intermedio','¿Por qué no hay atenuación de este tipo en el núcleo de una célula animal?',['Porque allí no se traduce mientras se copia','Porque no usan triptófano','Porque no hay ARN con horquillas en animales'],0,'Exige un ribosoma pegado a la polimerasa.'],
['carrera','¿Para qué sirve que el represor agarre dos operadores?',['Para copiar más ADN','Para detectar glucosa','Para aumentar la represión con pocas moléculas'],2,'Al soltarse de uno, sigue cerca del otro.'],
['carrera','¿Qué produce la retroalimentación positiva de la permeasa?',['Dos poblaciones, encendida y apagada','Una respuesta gradual e igual en todas','La pérdida del operón'],0,'Es un sistema biestable con memoria.'],
['carrera','¿Qué es un riboswitch?',['Un represor hecho de proteína','Un ARN que cambia de forma al unir una molécula','Un operador que ha perdido su secuencia'],1,'Regula sin proteínas.']],
resumen:['Un operón reúne genes que se necesitan juntos.','El de la lactosa se enciende con lactosa y sin glucosa.','Los represores apagan y los activadores encienden. Una molécula pequeña cambia su estado.','Lo que se difunde actúa en trans y las secuencias, en cis.','Con pocas moléculas y lazos de ADN se logran represiones de mil veces.'],
fuentes:[BIO('16.2','Prokaryotic Gene Regulation','16-2-prokaryotic-gene-regulation'),MIC('11.7','Gene Regulation: Operon Theory','11-7-gene-regulation-operon-theory'),wiki('Operón lac','Oper%C3%B3n_lac')]
})

ampliar('B02.09',{
minutos:60,
pregunta:'¿Cómo puede un interruptor encender un gen que está a un millón de letras?',
clave:r`Doblando el ADN. En los eucariotas, los **potenciadores** pueden estar muy lejos, pero la cromatina forma lazos que los acercan al promotor. Ahí se reúnen **factores de transcripción**, que se leen en conjunto: ninguno decide solo. Con unos 1600 se controlan 20 000 genes en cientos de tipos de célula.`,
objetivos:['Nombrar los niveles en que se regula un gen eucariota.','Explicar qué son promotores, potenciadores y factores de transcripción.','Calcular cuántas veces aparece por azar una secuencia corta.','Relacionar combinación de factores, especificidad y ruido.'],
requiere:['B02.04','B02.08'],
abre:['B02.10','B03.04','B10.03','B10.07'],
matematicas:[
{t:'¿Cuántas veces sale por azar?',p:[
r`Una secuencia concreta de $k$ letras aparece, en una cadena al azar con las cuatro letras igual de frecuentes, una vez cada $4^k$ posiciones. En $N$ posiciones se esperan $\frac{N}{4^k}$. Con $k=6$ es una cada 4096.`]},
{nivel:'carrera',t:'Desviación relativa',p:[
r`El **coeficiente de variación** es la desviación típica dividida entre la media. Permite comparar variaciones de cosas de distinto tamaño. En una distribución de Poisson la varianza es igual a la media $m$, y el coeficiente vale $\frac{\sqrt m}{m}=\frac1{\sqrt m}$: con pocas moléculas, mucha variación relativa.`]}],
niveles:{
base:[
{t:'Muchos puntos de control',p:[
{tabla:{cab:['Etapa','Qué se decide'],filas:[['Cromatina','Si el gen está accesible'],['Transcripción','Cuánto ARN se copia. Es el control principal'],['Ayuste','Qué versión'],['Vida del ARN','Cuánto dura'],['Traducción','Cuánta proteína por ARN'],['Proteína','Si se activa y cuándo se destruye']]}},
'Una bacteria responde a lo que come. Una célula tuya responde sobre todo a las demás: hormonas, contactos y su propia historia. Casi todas mantienen para siempre un programa, el de neurona, hepatocito o el que sea.']},
{t:'Factores y potenciadores',p:[
'Un **factor de transcripción** es una proteína que reconoce una secuencia corta de ADN. Unos activan y otros frenan. Sus sitios están en el promotor, junto al gen, y en los **potenciadores**, que pueden estar lejos, a un lado u otro o dentro de otro gen.',
'Un mismo gen puede tener varios potenciadores, uno para cada órgano. El gen *Pitx1* de un pez, el espinoso, tiene uno para las espinas de la pelvis. Las poblaciones de lago que lo han perdido no tienen esas espinas, y el gen sigue funcionando en el resto del cuerpo. Así la evolución cambia una parte sin estropear las demás.']}],
intermedio:[
{t:'Cómo se activa un gen',p:[
{pasos:[['Pionero','Algunos factores reconocen su secuencia aunque esté enrollada en un nucleosoma y abren la zona.'],['Reunión','Se unen más factores, a veces cooperando.'],['Coactivadores','Traen enzimas que añaden acetilos a las histonas y aflojan la cromatina.'],['Mediador','Un complejo de unas 30 proteínas comunica a los factores con la ARN polimerasa II.'],['Arranque','La polimerasa sale del promotor.']]},
r`Los factores tienen piezas separables: una que reconoce el ADN y otra que activa. Si se cambia la primera por la de otro factor, activa otros genes. Los dominios de unión más corrientes son los dedos de cinc, la hélice-giro-hélice, el homeodominio y la cremallera de leucina. Suelen meter una hélice alfa en el surco mayor.`]},
{t:'El problema de la especificidad',p:[
r`Un factor eucariota reconoce de 6 a 12 letras, y no todas de forma estricta. En un genoma de $3,1\cdot10^9$ pares, una secuencia de 6 aparece unas $750\,000$ veces por azar. No puede bastar para señalar un gen.`,
r`La solución es la **combinación**. Un potenciador reúne sitios de varios factores en unos cientos de letras, y solo se activa si están casi todos. Con unos pocos cientos de factores en cada tipo de célula hay de sobra para distinguirlos. Además, la mayor parte de los sitios casuales están en cromatina cerrada.`,
r`Una prueba del poder de la combinación: Shinya Yamanaka mostró en 2006 que cuatro factores (Oct4, Sox2, Klf4 y c-Myc) bastan para devolver una célula de la piel a un estado parecido al embrionario ([[B10.07]]).`]}],
carrera:[
{t:'El genoma en tres dimensiones',p:[
r`Los métodos de captura de conformación, como Hi-C, miden qué zonas están cerca en el espacio. El genoma se reparte en **dominios topológicos** (TAD) de alrededor de un millón de pares. Los forma la **cohesina**, un anillo que extruye un lazo de cromatina hasta que choca con la proteína **CTCF** colocada en la orientación adecuada.`,
r`Un potenciador actúa sobre todo dentro de su dominio. Cuando una deleción borra una frontera, un gen puede quedar bajo un potenciador ajeno: así se explican algunas malformaciones de las manos y algunos cánceres. Sin embargo, si se elimina la cohesina del todo durante unas horas, la mayoría de los genes cambia poco. Queda por entender cuánto importan los lazos en cada caso.`]},
{t:'Expresión a ráfagas',p:[
r`Al mirar genes de uno en uno en células vivas, el promotor alterna entre encendido y apagado. En cada ráfaga salen varios ARN. Con $b$ ARN por ráfaga de media y una media total $m$, la variación entre células es`,
{f:r`CV=\sqrt{\frac{1+b}{m}}`},
r`Los potenciadores suelen cambiar la **frecuencia** de las ráfagas y los promotores, su **tamaño**. La variación importa: decide qué células de una población responden primero o sobreviven a un fármaco.`]},
{t:'Medir y no solo mirar',p:[
{tabla:{cab:['Técnica','Qué muestra'],filas:[['ChIP-seq, CUT&RUN','Dónde está unida una proteína'],['ATAC-seq','Qué cromatina está abierta'],['Hi-C','Qué zonas se tocan'],['Ensayo con gen indicador','Si una secuencia activa fuera de su sitio'],['Interferencia con CRISPR','Si un potenciador es necesario en su sitio']]}},
r`Que un factor esté unido no prueba que regule el gen vecino. Para afirmarlo hay que alterar el sitio y ver el efecto. Alrededor del 90 % de las variantes que los estudios genéticos asocian a enfermedades comunes está fuera de las zonas codificantes, y la mayor dificultad es averiguar a qué gen afectan ([[B04.10]]).`]}]},
formulas:[
{n:'Apariciones por azar',f:r`n=\frac{N}{4^k}`,d:r`$N$ posiciones y secuencia de $k$ letras. Si la secuencia no es un palíndromo hay que contar las dos cadenas, el doble.`},
{n:'Longitud para ser única',f:r`k>\frac{\ln N}{\ln4}`,d:'Letras necesarias para que se espere menos de una aparición por azar.'},
{n:'Activación cooperativa',f:r`f=\frac{x^n}{K^n+x^n}`,d:r`Función de Hill. $x$ es la concentración del factor.`},
{n:'Variación con ráfagas',f:r`CV=\sqrt{\frac{1+b}{m}}`,d:r`$b$ es el tamaño medio de la ráfaga y $m$ el número medio de ARN. Con $b\ll1$ queda la de Poisson.`}],
ejemplo:{t:'Tres sitios valen más que uno',p:[
r`Tres factores reconocen cada uno una secuencia distinta de 6 letras, no palindrómica. ¿Cuántas ventanas de 500 pares del genoma tienen las tres por azar?`,
{pasos:[
['Media de un sitio por ventana',r`Dos cadenas: $\frac{2\cdot500}{4096}=0,244$.`],
['Probabilidad de tener alguno',r`$1-e^{-0,244}=0,217$.`],
['Los tres a la vez',r`$0,217^3=0,0102$.`],
['Ventanas',r`$\frac{3,1\cdot10^9}{500}=6,2\cdot10^6$. Por $0,0102$ son $63\,000$.`]]}],
fin:['Un solo factor tendría 1,3 millones de ventanas. Con tres se reducen veinte veces, pero aún son más que genes. Faltan más filtros: más sitios por factor, distancias concretas y, sobre todo, que la cromatina esté abierta, lo que ocurre en un 2 o 3 % del genoma de cada tipo de célula.'],
comprueba:[['2*500/4096',.244,''],['(1-exp(-0.2441))^3',.0102,''],['3.1e9/500*(1-exp(-0.2441))^3/1000',63,'']]},
ejercicios:[
{nivel:'base',p:'De los 20 000 genes humanos que codifican proteínas, unos 1600 son factores de transcripción. ¿Qué porcentaje es?',calc:'1600/20000',r:8,u:'%',pista:'Divide.',sol:r`$\frac{1600}{20\,000}=8\ud{\%}$.`},
{nivel:'base',p:'¿Cada cuántas letras, de media, aparece por azar una secuencia concreta de 5?',calc:'4^5',r:1024,u:'',pista:'Cuatro opciones en cada puesto.',sol:r`$4^5=1024$.`},
{nivel:'intermedio',p:'¿Cuántas veces se espera una secuencia de 10 letras en una cadena de 3100 millones?',calc:'3.1e9/4^10',r:2960,u:'',pista:r`$4^{10}=1\,048\,576$.`,sol:r`$\frac{3,1\cdot10^9}{1,049\cdot10^6}=2960$.`},
{nivel:'intermedio',p:r`Un factor activa con una función de Hill de $n=4$. ¿Qué porcentaje del máximo da a una concentración doble de $K$?`,calc:'2^4/(1+2^4)',r:94.1,u:'%',pista:r`$x=2K$.`,sol:r`$\frac{16}{17}=94,1\ud{\%}$. A la mitad de $K$ daría un 5,9 %: es casi un interruptor.`},
{nivel:'carrera',p:'¿Cuántas letras debe tener como mínimo una secuencia para que se espere una sola vez entre las dos cadenas de un genoma de 3100 millones de pares? Da el valor con un decimal, antes de redondear.',calc:'ln(6.2e9)/ln(4)',r:16.3,u:'',pista:'Cuenta 6200 millones de posiciones.',sol:r`$\frac{\ln(6,2\cdot10^9)}{\ln4}=\frac{22,55}{1,386}=16,3$: hacen falta 17. Las guías de CRISPR usan 20 ([[B15.03]]).`},
{nivel:'carrera',p:'Un gen tiene de media 50 ARN por célula, que salen en ráfagas de 9. ¿Cuál es su coeficiente de variación, en porcentaje?',calc:'sqrt((1+9)/50)',r:44.7,u:'%',pista:'Usa la fórmula con ráfagas.',sol:r`$\sqrt{\frac{10}{50}}=0,447=44,7\ud{\%}$. Sin ráfagas sería $\frac{1}{\sqrt{50}}=14\ud{\%}$.`}],
errores:[
['Pensar que un potenciador actúa siempre sobre el gen más cercano','A menudo se salta varios. Lo que cuenta es el contacto en el espacio.'],
['Creer que el ADN que no codifica no hace nada','Ahí están los potenciadores. También hay mucho sin función conocida.'],
['Deducir regulación solo de la unión','Muchos factores se unen a sitios donde no cambian nada. Hay que probarlo alterando el sitio.']],
test:[
['base','¿Qué es un potenciador?',['Una secuencia de ADN que aumenta la copia de un gen','Una proteína que copia el ADN','Un gen repetido muchas veces a lo largo del cromosoma'],0,'Puede estar muy lejos del gen.'],
['base','¿Cuál es el punto de control más usado?',['La traducción','La transcripción','La degradación de la proteína'],1,'Decidir antes ahorra energía.'],
['base','¿Qué hace un factor de transcripción?',['Une aminoácidos','Transporta el ARN fuera del núcleo','Reconoce secuencias de ADN y regula genes'],2,'Puede activar o frenar.'],
['intermedio','¿Por qué un solo factor no puede señalar un gen humano?',['Se degrada muy pronto','Solo actúa en bacterias y virus','Su secuencia aparece miles de veces por azar'],2,'Hace falta combinar varios.'],
['intermedio','¿Qué hace el Mediador?',['Conecta los factores con la polimerasa','Corta los intrones','Añade grupos metilo al ADN de los potenciadores'],0,'Es un complejo grande de proteínas.'],
['intermedio','¿Qué logró Yamanaka con cuatro factores?',['Curar una mutación','Devolver células adultas a un estado embrionario','Convertir bacterias en células con núcleo'],1,'Son las células pluripotentes inducidas.'],
['carrera','¿Cómo se forman los dominios topológicos?',['Por unión de ribosomas','Por extrusión de lazos con cohesina','Por enlaces covalentes entre cromosomas vecinos'],1,'La cohesina se detiene en CTCF.'],
['carrera','¿Qué técnica muestra la cromatina abierta?',['ATAC-seq','Hi-C','Espectrometría de masas de histonas'],0,'Una enzima inserta secuencias donde hay hueco.'],
['carrera','Dos genes tienen la misma media de ARN y uno varía mucho más. ¿Qué lo explica?',['Que su ARN es más largo','Que tiene más intrones','Que se copia en ráfagas más grandes'],2,r`$CV=\sqrt{\frac{1+b}{m}}$.`]],
resumen:['La expresión se regula en muchas etapas, y la transcripción es la principal.','Los potenciadores actúan a distancia gracias a lazos de cromatina.','La especificidad sale de combinar factores.','La expresión es ruidosa y ocurre a ráfagas.','Para afirmar que algo regula hay que alterarlo y medir.'],
fuentes:[BIO('16.4','Eukaryotic Transcription Gene Regulation','16-4-eukaryotic-transcription-gene-regulation'),BIO('16.1','Regulation of Gene Expression','16-1-regulation-of-gene-expression'),wiki('Factor de transcripción','Factor_de_transcripci%C3%B3n')]
})

ampliar('B02.10',{
minutos:55,
pregunta:'¿Por qué las gatas pueden tener tres colores y los gatos casi nunca?',
clave:r`Porque en cada célula de una hembra se apaga al azar uno de sus dos cromosomas X, y el color naranja o negro está en ese cromosoma. La decisión se hereda al dividirse la célula, sin cambiar el ADN. Eso es la **epigenética**: marcas químicas sobre el ADN y las histonas que recuerdan qué genes están activos. En muchas de estas decisiones participan **ARN que no codifican** proteínas.`,
objetivos:['Definir qué es epigenética y qué no.','Describir la metilación del ADN y las marcas de histonas.','Explicar la inactivación del X, la impronta y los microARN.','Interpretar datos de metilación.'],
requiere:['B02.09'],
abre:['B03.04','B04.04','B10.07','B13.04'],
matematicas:[
{t:'Fracción que se mantiene',p:[
r`Si en cada división se conserva una fracción $\mu$ de las marcas, tras $n$ divisiones queda $\mu^n$. Con $\mu=0,96$ y 20 divisiones, $0,96^{20}=0,44$. Un mantenimiento del 96 % parece bueno, pero no basta para muchas divisiones.`]},
{nivel:'carrera',t:'Corregir una medida con un fallo conocido',p:[
r`Si un método da positivo siempre que algo está y también, por error, en una fracción $e$ de los casos en que no está, lo que se mide es $m_{\text{obs}}=m+(1-m)e$. Al despejar, $m=\frac{m_{\text{obs}}-e}{1-e}$.`]}],
niveles:{
base:[
{t:'Marcas sobre el texto',p:[
'Imagina el ADN como un libro. La epigenética son los marcapáginas y los clips que cierran capítulos. El texto no cambia, pero sí lo que se lee.',
{lista:['**Metilación del ADN**: un grupo metilo sobre la citosina. En un promotor suele acompañar a un gen apagado.','**Marcas en las histonas**, las proteínas en las que se enrolla el ADN. Los acetilos abren. Algunos metilos cierran.']},
'Cuando una célula del hígado se divide, sus hijas siguen siendo de hígado porque copian estas marcas. En los óvulos, los espermatozoides y el embrión temprano se borran casi todas y se vuelve a empezar.']},
{t:'La gata de tres colores',p:[
'Las hembras de los mamíferos tienen dos cromosomas X y los machos, uno. Para igualar la dosis, cada célula de un embrión hembra apaga uno al azar. Sus descendientes mantienen el mismo apagado. Si un X lleva la versión naranja y el otro la negra, la gata sale a manchas. El blanco depende de otro gen.',
'Las mujeres también son mosaicos. Una portadora de daltonismo tiene zonas de la retina con cada versión.',
'Se oye que lo que comes o vives cambia los genes de tus nietos. En plantas hay ejemplos claros de marcas que duran generaciones. En mamíferos son pocos y en humanos no está demostrado, porque es muy difícil separarlo del ambiente compartido.']}],
intermedio:[
{t:'Metilación e histonas',p:[
r`En los mamíferos se metila la citosina seguida de guanina, el sitio **CpG**. Entre el 70 y el 80 % lo está. Las excepciones son las **islas CpG**, tramos ricos en ellos que suelen estar en promotores y sin metilar. Como la secuencia CG se lee igual en las dos cadenas, tras copiar el ADN cada sitio queda con una cadena metilada. La enzima **DNMT1** reconoce esa mitad y completa la otra. Así se hereda.`,
{tabla:{cab:['Marca','Dónde','Significado habitual'],filas:[['H3K4me3','Promotores','Activo'],['H3K27ac','Promotores y potenciadores','Activo'],['H3K36me3','A lo largo del gen','Se está copiando'],['H3K27me3','Genes del desarrollo','Apagado, reversible (Polycomb)'],['H3K9me3','Repeticiones','Apagado, estable (heterocromatina)']],pie:'H3K4me3 se lee: tres metilos en la lisina 4 de la histona H3.'}},
'Unas proteínas escriben las marcas, otras las borran y otras las leen. Una marca puede ser causa o consecuencia de la actividad del gen, y en muchos casos es lo segundo.']},
{t:'ARN que no codifica',p:[
{lista:[r`**MicroARN**: de unos 22 nucleótidos. Se cargan en una proteína Argonauta y se unen a mensajeros por una **semilla** de 6 a 8 letras. Reducen su traducción y su vida. Los humanos tenemos cientos.`,r`**ARN interferentes** (ARNip): se aparean por completo y el mensajero se corta. Defienden de virus en plantas e invertebrados y se usan como fármacos.`,r`**piARN**: silencian transposones en la línea germinal.`,r`**ARN largos**: *XIST* cubre el X que se va a apagar y atrae a los silenciadores.`]},
r`Una parte de los genes, alrededor de un centenar en humanos, solo funciona desde la copia del padre o desde la de la madre: es la **impronta**. Si falta la misma región del cromosoma 15, el resultado depende de quién la transmite: síndrome de Prader-Willi si falta la del padre, de Angelman si falta la de la madre.`]}],
carrera:[
{t:'Un equilibrio que se copia',p:[
r`Sea $m$ la fracción de sitios metilados, $\mu$ la probabilidad de conservar la marca en una división y $\delta$ la de poner una nueva en un sitio vacío. Entonces $m'=\mu m+\delta(1-m)$, y el valor estable es`,
{f:r`m^*=\frac{\delta}{1-\mu+\delta}`},
r`Es un sistema dinámico, no un archivo fijo. La metilación total de un tejido se mantiene aunque cada sitio cambie. La pérdida lenta y los cambios ordenados con la edad permiten estimar la edad de una persona con un error de pocos años a partir de unos cientos de sitios: los **relojes epigenéticos**. Correlacionan con la edad. No está demostrado que atrasar el reloj con una intervención signifique vivir más.`,
r`También hay borrado activo. Las enzimas TET oxidan la metilcitosina a hidroximetilcitosina, abundante en neuronas.`]},
{t:'La memoria de Polycomb',p:[
r`El complejo PRC2 pone H3K27me3 y además se une a ella, de modo que la extiende a los nucleosomas vecinos. Al copiar el ADN, los nucleosomas viejos se reparten entre las dos hijas y sirven de semilla. Es una retroalimentación positiva, como la de la permeasa de la lactosa ([[B02.08]]), y basta para explicar una memoria biestable.`,
r`En las plantas funciona como un calendario. Tras semanas de frío, el gen *FLC*, que impide florecer, queda silenciado célula a célula por Polycomb. Cuantas más semanas, más células lo han apagado. En primavera la planta «recuerda» el invierno. Es la **vernalización** ([[B11.11]]).`]},
{t:'Medir la metilación',p:[
r`El bisulfito convierte la citosina en uracilo, que se lee como T, y deja intacta la metilada. Se secuencia y se cuenta qué fracción de lecturas sigue mostrando C. Hay que corregir la conversión incompleta, y el método no distingue metil de hidroximetilcitosina. La secuenciación por nanoporos lee la marca directamente ([[B04.09]]).`,
r`En los tumores se combina una pérdida general de metilación con un exceso en las islas de ciertos genes supresores, que quedan apagados sin mutación. Hay fármacos que inhiben las metiltransferasas, como la azacitidina, aprobados para algunas leucemias y síndromes mielodisplásicos.`]}]},
formulas:[
{n:'Marca que se pierde sin reponer',f:r`m_n=m_0\,\mu^n`,d:r`$\mu$ es la fidelidad por división y $n$ el número de divisiones.`},
{n:'Metilación en equilibrio',f:r`m^*=\frac{\delta}{1-\mu+\delta}`,d:r`$\delta$ es la probabilidad de metilar un sitio vacío en cada división.`},
{n:'Corrección del bisulfito',f:r`m=\frac{m_{\text{obs}}-e}{1-e}`,d:r`$e$ es la fracción de citosinas sin metilar que no se convierte. Se mide con un ADN de control.`},
{n:'CpG observados frente a esperados',f:r`O/E=\frac{f_{CG}}{f_C\,f_G}`,d:'Frecuencias en tanto por uno. En el genoma humano está cerca de 0,2 y en las islas, por encima de 0,6.'}],
ejemplo:{t:'¿Está metilado este promotor?',p:[
r`En un sitio CpG, 30 de 40 lecturas tratadas con bisulfito conservan la C. En el ADN de control, sin metilar, un 1 % no se convierte. ¿Qué metilación hay y con qué margen?`,
{pasos:[
['Observada',r`$\frac{30}{40}=75\ud{\%}$.`],
['Corregida',r`$\frac{0,75-0,01}{1-0,01}=0,747$, un $74,7\ud{\%}$.`],
['Error típico',r`Por contar solo 40 lecturas: $\sqrt{\frac{0,75\cdot0,25}{40}}=0,068$.`],
['Resultado',r`$75\pm14\ud{\%}$, con dos errores típicos.`]]}],
fin:['La corrección apenas cambia nada, y el número de lecturas domina el error. Un 75 % puede significar que tres de cada cuatro moléculas están metiladas. En una célula diploide solo caben 0, 50 o 100 %, así que la muestra mezcla células distintas.'],
comprueba:[['(0.75-0.01)/(1-0.01)',74.7,'%'],['sqrt(0.75*0.25/40)',6.85,'%'],['0.96^20',44.2,'%']]},
ejercicios:[
{nivel:'base',p:'El genoma humano haploide tiene unos 28 millones de sitios CpG y un 75 % está metilado. ¿Cuántos millones son?',calc:'28*0.75',r:21,u:'',pista:'Tres cuartas partes.',sol:r`$28\cdot0,75=21$ millones.`},
{nivel:'base',p:'Si 100 de los 20 000 genes tienen impronta, ¿qué porcentaje es?',calc:'100/20000',r:.5,u:'%',pista:'Divide.',sol:r`$\frac{100}{20\,000}=0,5\ud{\%}$.`},
{nivel:'intermedio',p:'En el genoma, C y G tienen una frecuencia de 0,205 cada una y el par CG, de 0,009. ¿Cuál es el cociente entre observado y esperado?',calc:'0.009/(0.205*0.205)',r:.214,u:'',pista:'Lo esperado es el producto de las dos frecuencias.',sol:r`$\frac{0,009}{0,205^2}=0,214$. Faltan casi cuatro de cada cinco: la metilación los ha ido convirtiendo en TG ([[B02.03]]).`},
{nivel:'intermedio',p:'¿Cuántos sitios para una semilla de 7 letras se esperan por azar en 10 000 letras de mensajero?',calc:'10000/4^7',r:.61,u:'',pista:r`$4^7=16\,384$.`,sol:r`$\frac{10\,000}{16\,384}=0,61$. Por eso cada microARN puede afectar a cientos de mensajeros.`},
{nivel:'carrera',p:'Se bloquea la metilación nueva y el mantenimiento conserva el 96 % en cada división. ¿Qué porcentaje de las marcas queda tras 20 divisiones?',calc:'0.96^20',r:44.2,u:'%',pista:'Potencia.',sol:r`$0,96^{20}=0,442=44,2\ud{\%}$.`},
{nivel:'carrera',p:r`Con $\mu=0,95$ y $\delta=0,10$, ¿a qué porcentaje de metilación tiende el tejido?`,calc:'0.1/(1-0.95+0.1)',r:66.7,u:'%',pista:'Usa la fórmula del equilibrio.',sol:r`$\frac{0,10}{0,05+0,10}=0,667=66,7\ud{\%}$.`}],
errores:[
['Llamar epigenético a todo lo que influye el ambiente','Se reserva para cambios de actividad que se mantienen sin cambiar la secuencia. Encender un gen al comer no basta.'],
['Pensar que una marca siempre causa el apagado','A menudo aparece después de que el gen se haya apagado y lo estabiliza.'],
['Dar por probado que los traumas se heredan por epigenética en humanos','Las pruebas son débiles. En mamíferos casi todas las marcas se borran en cada generación.']],
test:[
['base','¿Qué cambia en una modificación epigenética?',['Las letras del ADN','Qué genes se usan','El número de cromosomas de la célula'],1,'La secuencia es la misma.'],
['base','¿Por qué una gata puede ser naranja y negra?',['Porque apaga un X distinto en cada zona','Porque tiene el doble de genes','Porque sus genes de color han mutado en cada mancha'],0,'Los machos solo tienen un X.'],
['base','¿Qué efecto suele tener la metilación de un promotor?',['Duplica el gen','Acelera la traducción del mensajero','Acompaña a un gen apagado'],2,'También frena transposones.'],
['intermedio','¿Qué hace DNMT1?',['Borra las marcas','Acetila histonas','Completa la metilación tras copiar el ADN'],2,'Reconoce los sitios con una sola cadena metilada.'],
['intermedio','¿Cómo actúan los microARN?',['Se unen a mensajeros y reducen su proteína','Copian el ADN','Se traducen en péptidos que bloquean la polimerasa'],0,'Los reconocen por una semilla corta.'],
['intermedio','La misma deleción causa enfermedades distintas según el progenitor. ¿Qué fenómeno es?',['Dominancia','Impronta','Herencia ligada al cromosoma Y'],1,'Prader-Willi y Angelman.'],
['carrera','¿Qué hace de Polycomb una memoria?',['Que corta el ADN','Que pone la marca que él mismo reconoce','Que impide que la célula vuelva a dividirse'],1,'Es una retroalimentación positiva.'],
['carrera','Tras el bisulfito, una C se lee como C. ¿Qué indica?',['Que no estaba metilada','Que era una timina','Que estaba metilada, o que falló la conversión'],2,'La no metilada se convierte y se lee como T.'],
['carrera','¿Qué se sabe de los relojes epigenéticos?',['Predicen bien la edad','Demuestran que se puede rejuvenecer','Miden la longitud de los telómeros'],0,'Que correlacionen no prueba que sean la causa.']],
resumen:['La epigenética mantiene qué genes se usan sin cambiar la secuencia.','La metilación de CpG se copia tras cada división.','En las hembras de mamífero se apaga un X al azar.','Los microARN y otros ARN no codificantes regulan muchos genes.','En mamíferos, casi todas las marcas se borran entre generaciones.'],
fuentes:[BIO('16.3','Eukaryotic Epigenetic Gene Regulation','16-3-eukaryotic-epigenetic-gene-regulation'),BIO('16.5','Eukaryotic Post-transcriptional Gene Regulation','16-5-eukaryotic-post-transcriptional-gene-regulation'),wiki('Epigenética','Epigen%C3%A9tica'),wiki('Micro-ARN','Micro-ARN')]
})

ampliar('B02.11',{
minutos:60,
pregunta:'¿Cómo se estudia algo que no se ve, no se toca y está mezclado con millones de cosas parecidas?',
clave:r`Copiándolo, separándolo por tamaño y buscándolo con una pieza complementaria. La **PCR** fabrica millones de copias de un tramo elegido. La **electroforesis** ordena los fragmentos. Las **sondas** y los **anticuerpos** señalan uno entre miles. Casi todas las técnicas de biología molecular combinan esas tres ideas.`,
objetivos:['Explicar la PCR y calcular sus copias.','Leer un gel y estimar tamaños.','Elegir la técnica adecuada para ADN, ARN o proteína.','Cuantificar expresión con PCR en tiempo real.'],
requiere:['B02.02','B02.06','B01.08'],
abre:['B04.09','B07.11','B15.01','B15.02'],
matematicas:[
{t:'Duplicar una y otra vez',p:[
r`Una cantidad que se duplica $n$ veces se multiplica por $2^n$. Diez duplicaciones son $1024$, casi mil. Veinte, un millón. Treinta, mil millones. Si en cada paso solo se copia una parte $E$, el factor es $(1+E)^n$.`]},
{nivel:'intermedio',t:'Rectas con logaritmos',p:[
r`En un gel, la distancia recorrida es más o menos lineal con el logaritmo del tamaño. Si 1000 pares están a 40 mm y 500 a 52, una banda a mitad de camino no mide 750, sino $\sqrt{1000\cdot500}=707$.`]}],
niveles:{
base:[
{t:'La PCR',p:[
'La **reacción en cadena de la polimerasa** copia un tramo de ADN en un tubo. Hacen falta el ADN, dos **cebadores** que marcan los extremos, nucleótidos y una polimerasa que aguanta el calor, sacada de una bacteria de aguas termales.',
{pasos:[['95 °C','Las dos cadenas se separan.'],['50 a 65 °C','Los cebadores se unen a los extremos del tramo.'],['72 °C','La polimerasa copia.']]},
'Cada ciclo duplica el número de copias. Kary Mullis la ideó en 1983. Se usa para diagnosticar infecciones, en criminalística, para estudiar fósiles recientes y para casi todo en un laboratorio.']},
{t:'El gel',p:[
'El ADN tiene carga negativa. En un gel con corriente eléctrica corre hacia el polo positivo, y los fragmentos pequeños se cuelan mejor por la malla y llegan más lejos. Al lado se pone una mezcla de tamaños conocidos para comparar.',
'Las **enzimas de restricción** cortan el ADN en secuencias concretas. EcoRI corta en GAATTC. Son las tijeras de la ingeniería genética ([[B15.01]]).',
{tabla:{cab:['Quiero saber…','Técnica'],filas:[['Si hay un gen o un virus','PCR'],['Qué tamaño tiene un fragmento','Electroforesis'],['Cuánto ARN de un gen hay','PCR en tiempo real o secuenciación de ARN'],['Si hay una proteína y de qué tamaño','Western blot'],['Dónde está dentro de la célula','Microscopía con anticuerpos fluorescentes']]}}]}],
intermedio:[
{t:'Transferir y buscar',p:[
{tabla:{cab:['Técnica','Molécula','Con qué se busca'],filas:[['Southern','ADN','Sonda de ácido nucleico'],['Northern','ARN','Sonda de ácido nucleico'],['Western','Proteína','Anticuerpo']]}},
r`Las tres separan en un gel, pasan las moléculas a una membrana y buscan. El nombre de la primera es el apellido de su autor, Edwin Southern. Los otros son un juego de palabras.`,
r`Una sonda puede distinguir una sola letra si la temperatura de lavado se ajusta bien: el dúplex con un fallo se funde unos grados antes ([[B01.08]]).`]},
{t:'Diseñar una PCR',p:[
{lista:['Cebadores de 18 a 25 letras, con temperaturas de fusión parecidas y cercanas a 60 °C.','Que no se emparejen entre sí ni aparezcan en otro sitio del genoma.','Con las últimas letras del extremo 3′ perfectas, porque desde ahí se copia.','Siempre un control sin ADN. Si da banda, hay contaminación.']},
r`Para analizar ARN se pasa antes a ADN con **transcriptasa inversa**. El resultado se llama ADNc.`,
r`La PCR se satura. Al cabo de 30 o 40 ciclos faltan reactivos y la cantidad final ya no depende de la inicial. Por eso la banda de un gel dice si hay algo, pero no cuánto.`]}],
carrera:[
{t:'PCR en tiempo real',p:[
r`Se añade un colorante o una sonda fluorescente y se mide en cada ciclo. El ciclo en que la señal cruza un umbral, $C_t$, depende de la cantidad inicial: el doble de moléculas llega un ciclo antes. Se compara cada gen con otro de referencia que no cambie:`,
{f:r`\text{factor}=2^{-\Delta\Delta C_t},\qquad\Delta\Delta C_t=\Delta C_t^{\text{tratado}}-\Delta C_t^{\text{control}}`},
r`La eficiencia real se obtiene de una serie de diluciones. Con la pendiente $s$ de $C_t$ frente al logaritmo decimal de la cantidad,`,
{f:r`E=10^{-1/s}-1`},
r`Una pendiente de $-3,32$ indica un 100 %. Si los dos genes tienen eficiencias distintas, la fórmula sencilla engaña y hay que usar cada eficiencia. En la PCR **digital**, la muestra se reparte en miles de gotas y se cuentan las positivas, sin curva patrón ([[B15.02]]).`]},
{t:'Interacciones y función',p:[
{tabla:{cab:['Pregunta','Técnica'],filas:[['¿Se unen dos proteínas?','Coinmunoprecipitación, doble híbrido, marcado por proximidad'],['¿Se une una proteína a un ADN?','Retardo en gel, ChIP-seq'],['¿Con qué afinidad?','Resonancia de plasmón superficial, calorimetría'],['¿Qué forma tiene?','Criomicroscopía electrónica, difracción de rayos X'],['¿Qué pasa si falta?','ARN interferente, CRISPR'],['¿Qué pasa si vuelve?','Rescate con el gen normal']]}},
r`El experimento de **rescate** es el que da más confianza. Si al quitar un gen aparece un defecto y al devolverlo desaparece, el efecto se debe a ese gen y no a un daño colateral.`]},
{t:'Controles e interpretación',p:[
r`Cada técnica tiene sus trampas. Un anticuerpo puede reconocer otra proteína: hay que probarlo en células que no tengan la correcta. Un *western* saturado hace parecer iguales cantidades distintas. En una PCR cuantitativa, un gen de referencia que cambie con el tratamiento falsea todo.`,
r`Hay que distinguir **réplicas técnicas**, medir varias veces la misma muestra, de **réplicas biológicas**, muestras independientes. Solo las segundas informan de si el resultado se mantiene en otros organismos, y son las que cuentan en la estadística ([[B16.10]]).`]}]},
formulas:[
{n:'Copias en una PCR',f:r`N=N_0(1+E)^n`,d:r`$E$ es la eficiencia, de 0 a 1, y $n$ el número de ciclos. Vale antes de que se sature.`},
{n:'Fragmentos de una enzima de restricción',f:r`n\approx\frac{L}{4^k}`,d:r`$L$ es la longitud del ADN y $k$ las letras que reconoce. En ADN circular, cortes y fragmentos coinciden. En lineal hay un fragmento más.`},
{n:'Expresión relativa',f:r`2^{-\Delta\Delta C_t}`,d:'Supone eficiencias cercanas al 100 % en los dos genes.'},
{n:'Eficiencia por diluciones',f:r`E=10^{-1/s}-1`,d:r`$s$ es la pendiente, negativa, de $C_t$ frente a $\log N_0$.`}],
ejemplo:{t:'Medir una banda',p:[
r`En un gel, el patrón de 1000 pares está a $40\ud{mm}$ del pocillo y el de 500, a $52\ud{mm}$. Una banda aparece a $45\ud{mm}$. ¿Cuánto mide?`,
{pasos:[
['Logaritmos',r`$\log1000=3$ y $\log500=2,699$. Entre los dos hay $0,301$ en $12\ud{mm}$.`],
['Interpolar',r`La banda está $5\ud{mm}$ más allá del primero: $3-\frac{5}{12}\cdot0,301=2,875$.`],
['Deshacer el logaritmo',r`$10^{2,875}=749$ pares.`]]}],
fin:['Comprobación: con una proporción directa saldrían 792 pares, un 6 % más. En un gel, además, la lectura tiene un error de un milímetro, que aquí son unos 45 pares. Conviene decir «unos 750».'],
comprueba:[['10^(3-5/12*(3-ln(500)/ln(10)))',749,''],['1000-5/12*500',792,''],['2^30/1e9',1.07,'']]},
ejercicios:[
{nivel:'base',p:'Una PCR perfecta parte de una sola molécula. ¿Cuántos millones de copias hay tras 25 ciclos?',calc:'2^25/1e6',r:33.6,u:'',pista:'Se duplica en cada ciclo.',sol:r`$2^{25}=33\,554\,432$, unos 33,6 millones.`},
{nivel:'base',p:'Un ADN circular de 49 152 pares se corta con una enzima que reconoce 6 letras. ¿Cuántos fragmentos se esperan de media?',calc:'49152/4^6',r:12,u:'',pista:'Corta una vez cada 4096 letras.',sol:r`$\frac{49\,152}{4096}=12$.`},
{nivel:'intermedio',p:'Con una eficiencia del 90 %, ¿cuántos millones de copias salen de una molécula en 30 ciclos?',calc:'1.9^30/1e6',r:230,u:'',pista:r`Cada ciclo multiplica por $1,9$.`,sol:r`$1,9^{30}=2,30\cdot10^8$, 230 millones. Con el 100 % serían 1074: una pequeña pérdida se nota mucho.`},
{nivel:'intermedio',p:'Para unir un inserto de 1000 pares a 50 ng de un vector de 5000 se quiere una proporción de 3 insertos por vector. ¿Cuántos nanogramos de inserto hacen falta?',calc:'3*50[ng]*1000/5000',r:30,u:'ng',pista:'A igual número de moléculas, la masa es proporcional a la longitud.',sol:r`$3\cdot50\cdot\frac{1000}{5000}=30\ud{ng}$.`},
{nivel:'carrera',p:r`Un gen tiene $\Delta C_t=6,7$ en las células control y $4,2$ en las tratadas. ¿Por cuánto se ha multiplicado su expresión?`,calc:'2^(6.7-4.2)',r:5.66,u:'',pista:r`Calcula $\Delta\Delta C_t$ con su signo.`,sol:r`$\Delta\Delta C_t=4,2-6,7=-2,5$. $2^{2,5}=5,66$ veces.`},
{nivel:'carrera',p:r`Una curva patrón tiene una pendiente de $-3,4$. ¿Qué eficiencia tiene la PCR, en porcentaje?`,calc:'10^(1/3.4)-1',r:96.8,u:'%',pista:r`$E=10^{-1/s}-1$.`,sol:r`$10^{1/3,4}-1=1,968-1=96,8\ud{\%}$. Se considera aceptable entre 90 y 110.`}],
errores:[
['Leer un gel como si la escala fuera lineal','El tamaño va con el logaritmo de la distancia.'],
['Cuantificar por la intensidad de una PCR final','Al final está saturada. Hay que medir durante la reacción.'],
['Contar réplicas técnicas como si fueran muestras','Repetir la medida reduce el error de medida, pero no dice nada de la variación entre individuos.']],
test:[
['base','¿Qué fragmento llega más lejos en un gel?',['El más pequeño','El más grande','El que tiene más carga por tener más adenina'],0,'Atraviesa mejor la malla.'],
['base','¿Qué marcan los cebadores de una PCR?',['La temperatura','El número de ciclos','Los extremos del tramo que se copia'],2,'Uno para cada cadena.'],
['base','¿Qué técnica detecta una proteína?',['Southern','Western','Northern'],1,'Usa anticuerpos.'],
['intermedio','El control sin ADN de una PCR da banda. ¿Qué significa?',['Que la PCR es muy buena','Que hay contaminación','Que faltan ciclos para completar la reacción'],1,'No se puede confiar en las demás muestras.'],
['intermedio','¿Qué hace falta para hacer una PCR a partir de ARN?',['Transcriptasa inversa','Una enzima de restricción','Un anticuerpo contra el mensajero'],0,'Primero se pasa a ADN.'],
['intermedio','¿Por qué se usa una polimerasa de una bacteria termófila?',['Porque copia ARN','Porque no necesita cebadores','Porque resiste los pasos a 95 °C'],2,'Otra habría que reponerla en cada ciclo.'],
['carrera',r`La muestra A cruza el umbral 3 ciclos antes que la B. ¿Cuánto más tenía?`,['3 veces','6 veces','8 veces'],2,r`$2^3$.`],
['carrera','¿Qué experimento prueba mejor que un defecto se debe a un gen?',['Repetir la medida diez veces','Devolver el gen y ver que se corrige','Encontrar el defecto en otra especie parecida'],1,'Es el rescate.'],
['carrera','¿Qué ventaja tiene la PCR digital?',['Cuenta moléculas sin curva patrón','No necesita cebadores','Funciona sin cambiar la temperatura del aparato'],0,'Reparte la muestra y cuenta gotas positivas.']],
resumen:['La PCR duplica un tramo elegido en cada ciclo.','La electroforesis separa por tamaño, con escala logarítmica.','Southern, Northern y Western buscan ADN, ARN y proteína.','La PCR en tiempo real mide cantidades por el ciclo en que aparece la señal.','Sin controles y réplicas biológicas no hay conclusión.'],
fuentes:[BIO('17.1','Biotechnology','17-1-biotechnology'),MIC('12.2','Visualizing and Characterizing DNA, RNA, and Protein','12-2-visualizing-and-characterizing-dna-rna-and-protein'),wiki('Reacción en cadena de la polimerasa','Reacci%C3%B3n_en_cadena_de_la_polimerasa'),wiki('Electroforesis en gel','Electroforesis_en_gel')]
})
