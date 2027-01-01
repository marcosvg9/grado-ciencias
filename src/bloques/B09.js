// Bloque B09 · Zoología
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const ANA=(n,t,s)=>[`OpenStax · Anatomy and Physiology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/anatomy-and-physiology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]


ampliar('B09.01',{
minutos:50,
pregunta:'¿Qué tienen en común una esponja y un elefante?',
clave:r`Más de lo que parece. Los dos son **animales**: pluricelulares, sin pared celular, que comen a otros seres vivos y se desarrollan a partir de un embrión con fases comunes. A partir de ahí, el reino se organiza por unas pocas decisiones de diseño tomadas hace más de 500 millones de años: simetría, capas embrionarias, cavidad interna y qué extremo del embrión se convierte en la boca.`,
objetivos:['Definir qué es un animal y enumerar sus rasgos.','Usar los criterios de clasificación: simetría, capas y celoma.','Situar los grandes grupos en el árbol animal.','Calcular tamaños, superficies y tiempos de la explosión cámbrica.'],
requiere:['B05.05','B03.02'],
abre:['B09.02','B09.03','B09.04','B09.05'],
matematicas:[
{t:'Superficie y volumen',p:[
r`En una esfera, $\frac SV=\frac3r$. Al crecer el radio, la superficie por unidad de volumen cae: un animal grande no puede alimentarse ni respirar por su piel.`]},
{nivel:'intermedio',t:'Ramas de un árbol',p:[
r`Con $n$ especies hay $\frac{(2n-3)!}{2^{n-2}(n-2)!}$ árboles posibles sin raíz. Con 10 especies son más de dos millones. Por eso se buscan los más probables con ordenadores, no uno a uno.`]}],
niveles:{
base:[
{t:'Qué es un animal',p:[
{lista:['Pluricelular, con células sin pared.','**Heterótrofo**: come materia orgánica ya hecha.','Con tejidos verdaderos, salvo las esponjas.','Casi todos se mueven en alguna fase de su vida.','Se desarrollan desde un cigoto que pasa por blástula.','Casi todos tienen colágeno y células con uniones especializadas.']},
'Hay alrededor de 1,5 millones de especies descritas y se calcula que existen muchas más. Tres de cada cuatro especies descritas son artrópodos, y de ellas la mayoría, insectos.']},
{t:'Tres preguntas que ordenan el reino',p:[
{tabla:{cab:['Pregunta','Opciones','Quién'],filas:[['¿Qué simetría?','Ninguna, radial o bilateral','Esponjas; medusas; casi todos los demás'],['¿Cuántas capas embrionarias?','Dos o tres','Cnidarios; el resto'],['¿Hay cavidad interna?','No, parcial o celoma completo','Platelmintos; nematodos; anélidos y superiores']]}},
'La **simetría bilateral** trae consigo un frente y un atrás, y con el frente llega la cabeza: concentrar ojos, antenas y nervios donde primero llega la información. Es la **cefalización**.']}],
intermedio:[
{t:'La boca o el ano',p:[
'En el embrión se forma una primera abertura, el blastoporo. Lo que pasa después separa dos grandes ramas:',
{tabla:{cab:['','Protóstomos','Deuteróstomos'],filas:[['El blastoporo da','La boca','El ano'],['Segmentación del huevo','En espiral y determinada','Radial e indeterminada'],['Celoma','Se abre dentro del mesodermo','Sale como bolsas del intestino'],['Ejemplos','Gusanos, moluscos, artrópodos','Equinodermos, cordados']]}},
{figura:esquema({alto:210,titulo:'Árbol simplificado de los animales',piezas:[['linea',40,180,40,40],['linea',40,180,520,180],['texto',60,198,'esponjas'],['linea',130,180,130,55],['texto',150,198,'cnidarios'],['linea',230,180,230,70],['texto',310,198,'gusanos y moluscos'],['linea',340,180,340,95],['texto',390,150,'artrópodos'],['linea',430,180,430,95],['texto',470,198,'cordados'],['linea',510,180,510,70],['texto',180,45,'bilaterales'],['texto',290,85,'protóstomos'],['texto',480,60,'deuteróstomos']]}),pie:'Las ramas de la derecha no son más avanzadas: todas tienen la misma antigüedad.'}]},
{t:'Un estallido en el registro',p:[
r`Durante la **explosión cámbrica**, hace unos 540 a 520 millones de años, aparecen en los fósiles casi todos los planes corporales actuales en un intervalo de unos 20 millones de años. Los yacimientos de Burgess Shale en Canadá y Chengjiang en China conservan incluso las partes blandas.`,
'Las causas que se manejan son varias a la vez: más oxígeno, la aparición de la depredación con ojos y conchas, y la maquinaria genética de los genes Hox, que permite variar la posición y el número de las partes del cuerpo.']}],
carrera:[
{t:'Dónde van las esponjas',p:[
r`Durante décadas se discutió si el grupo hermano del resto de animales eran las esponjas o los ctenóforos, unas medusas de peine. Los datos moleculares daban una respuesta u otra según el método, porque son ramas muy antiguas y muy divergentes, un caso clásico de **atracción de ramas largas**.`,
r`Un trabajo de 2023 usó un argumento distinto, el orden de los genes en el cromosoma, que cambia muy despacio y es difícil de revertir, y situó a los ctenóforos como rama hermana de todos los demás animales. Si es así, los tejidos nerviosos y musculares aparecieron dos veces, o se perdieron en las esponjas.`]},
{t:'Por qué hay un límite al tamaño sin aparatos',p:[
{f:r`\frac SV=\frac 3r`},
r`El oxígeno difunde hacia dentro desde la superficie y se consume por todo el volumen. Si el consumo por volumen es $q$ y el coeficiente de difusión es $D$, el grosor máximo de tejido que se puede mantener es del orden de`,
{f:r`L\approx\sqrt{\frac{2D\,\Delta c}{q}}`},
r`Con valores típicos salen fracciones de milímetro. Por eso todo animal mayor que eso necesita branquias, tráqueas, pulmones o un sistema circulatorio, o bien un cuerpo plano o hueco, como los platelmintos y los cnidarios.`]},
{t:'Los genes que dibujan el cuerpo',p:[
r`Los **genes Hox** están en el cromosoma en el mismo orden en que actúan a lo largo del cuerpo, de la cabeza a la cola, algo llamado colinealidad. Descubiertos en la mosca ([[B12.02]] los retoma), se encontraron después en todos los bilaterales, con una secuencia casi idéntica.`,
r`Es uno de los descubrimientos más llamativos de la biología: el mismo gen que marca un segmento torácico en una mosca marca una vértebra en un ratón. La variedad de formas animales no viene de tener genes distintos, sino de usarlos en sitios y momentos distintos.`,
r`Los vertebrados duplicaron estos grupos de genes dos veces, lo que dio material de sobra para inventar mandíbulas, extremidades y un cerebro grande.`]}]},
formulas:[
{n:'Relación superficie-volumen',f:r`\frac SV=\frac 3r`,d:'En una esfera de radio r.'},
{n:'Grosor que alimenta la difusión',f:r`L\approx\sqrt{\frac{2D\,\Delta c}{q}}`,d:'Con D en m²/s, concentración en mol/m³ y consumo en mol/m³/s.'},
{n:'Número de árboles posibles',f:r`\frac{(2n-3)!}{2^{n-2}(n-2)!}`,d:'Crece de forma explosiva con el número de especies.'}],
ejemplo:{t:'¿Hasta qué grosor se respira por la piel?',p:[
r`Un tejido consume $0,03\ud{mol}$ de oxígeno por metro cúbico y segundo. El agua aporta $0,25\ud{mol/m^3}$ y el coeficiente de difusión es $2\cdot10^{-9}\ud{m^2/s}$. ¿Qué grosor admite?`,
{pasos:[
['Fórmula',r`$L=\sqrt{\frac{2D\Delta c}{q}}$.`],
['Sustituir',r`$\sqrt{\frac{2\cdot2\cdot10^{-9}\cdot0,25}{0,03}}$.`],
['Operar',r`$\sqrt{3,33\cdot10^{-8}}=1,83\cdot10^{-4}\ud{m}$.`],
['Resultado',r`$0,18\ud{mm}$ desde cada superficie, de modo que una lámina de unos $0,37\ud{mm}$ se mantiene viva sin circulación.`]]}],
fin:['Una planaria mide menos de medio milímetro de grosor, y una medusa es casi toda agua con dos láminas finas. Las dos soluciones son la misma respuesta a este cálculo.'],
comprueba:[['sqrt(2*2e-9[m^2/s]*0.25[mol/m^3]/(0.03[mol/m^3/s]))',1.826e-4,'m'],['2*sqrt(2*2e-9*0.25/0.03)*1000',.365,'']]},
ejercicios:[
{nivel:'base',p:'Hay 1,5 millones de especies animales descritas y el 75 % son artrópodos. ¿Cuántos miles de especies no lo son?',calc:'1.5e6*0.25/1000',r:375,u:'',pista:'Es el 25 %.',sol:r`$375$ mil especies.`},
{nivel:'base',p:'Una esfera tiene 2 mm de radio. ¿Cuál es su relación superficie-volumen, en mm⁻¹?',calc:'3/2',r:1.5,u:'',pista:r`$\frac3r$.`,sol:r`$1,5$ por milímetro. Con $20\ud{mm}$ sería diez veces menor.`},
{nivel:'intermedio',p:'La explosión cámbrica duró unos 20 millones de años y la vida animal lleva 600. ¿Qué porcentaje del tiempo ocupa?',calc:'20/600',r:3.33,u:'%',pista:'Divide.',sol:r`$3,33\ud{\%}$. En ese tiempo aparecieron casi todos los planes corporales.`},
{nivel:'intermedio',p:'Un animal esférico de 1 mm de radio respira por la piel. ¿Cuántas veces menos superficie por volumen tendría con 1 cm de radio?',calc:'10',r:10,u:'',pista:r`$\frac3r$ con radios de 1 y 10 mm.`,sol:r`Diez veces menos: la piel ya no bastaría y harían falta $10$ veces más ayuda, con branquias o pulmones.`},
{nivel:'carrera',p:'¿Cuántos árboles sin raíz hay con 6 especies?',calc:'(9*8*7*6*5*4*3*2)/(2^4*4*3*2)',r:945,u:'',pista:r`$\frac{(2n-3)!}{2^{n-2}(n-2)!}$.`,sol:r`$\frac{9!}{2^4\cdot4!}=\frac{362\,880}{384}=945$.`},
{nivel:'carrera',p:'El grosor que alimenta la difusión crece con la raíz del aporte. Si el oxígeno del agua se dobla, ¿por cuánto se multiplica el grosor admitido?',calc:'sqrt(2)',r:1.41,u:'',pista:'Mira la fórmula.',sol:r`$\sqrt2=1,41$. Doblar el oxígeno solo da un 41 % más de grosor: por eso hizo falta inventar aparatos.`}],
errores:[
['Pensar que unos animales son más evolucionados que otros','Todos los linajes actuales llevan el mismo tiempo evolucionando.'],
['Creer que los invertebrados son un grupo natural','Es todo lo que no es vertebrado: no forma una rama del árbol.'],
['Confundir simetría radial con ser primitivo','Los equinodermos son deuteróstomos con simetría radial secundaria.']],
test:[
['base','¿Qué caracteriza a un animal?',['Que se mueve sin parar durante toda su vida adulta','Que fabrica su propio alimento a partir de la luz','Que es heterótrofo y sus células no tienen pared'],2,'Come materia orgánica ya hecha.'],
['base','¿Qué grupo reúne tres de cada cuatro especies animales?',['Los moluscos de concha','Los vertebrados de sangre caliente','Los artrópodos'],2,'Sobre todo insectos.'],
['base','¿Qué trae consigo la simetría bilateral?',['La capacidad de nadar a gran profundidad en el mar','La pérdida completa del sistema nervioso central','Una cabeza donde se concentran los sentidos'],2,'Es la cefalización.'],
['intermedio','¿En qué se convierte el blastoporo de un protóstomo?',['En el ano del animal adulto','En el corazón','En la boca'],2,'De ahí su nombre.'],
['intermedio','¿A qué rama pertenecen los equinodermos?',['A los protóstomos, con los artrópodos','A los deuteróstomos, con los cordados','A los cnidarios'],1,'Comparten el desarrollo con nosotros.'],
['intermedio','¿Qué fue la explosión cámbrica?',['Una extinción que acabó con casi todos los animales marinos','Una erupción volcánica ocurrida al final del Cámbrico','La aparición rápida de casi todos los planes corporales'],2,'Hace unos 540 a 520 millones de años.'],
['carrera','¿Qué problema complica situar a esponjas y ctenóforos?',['Que no tienen ningún gen en común con los demás','La atracción de ramas largas en los análisis moleculares','Que no han dejado ningún fósil conocido'],1,'Son ramas antiguas y muy divergentes.'],
['carrera','¿Qué limita el grosor de un animal sin circulación?',['La dureza de su esqueleto externo de quitina','El número de genes Hox que posee su genoma','La difusión del oxígeno hacia dentro'],2,'De ahí los cuerpos planos o huecos.'],
['carrera','¿Qué tienen de notable los genes Hox?',['Que solo existen en los insectos y los crustáceos','Que cambian de secuencia en cada generación','Que están en el cromosoma en el orden en que actúan en el cuerpo'],2,'Es la colinealidad.']],
resumen:['Los animales son pluricelulares heterótrofos con colágeno y desarrollo embrionario común.','Simetría, capas y cavidad ordenan los grandes grupos.','Protóstomos y deuteróstomos se separan por el destino del blastoporo.','La difusión limita el tamaño, y los genes Hox dibujan el plan del cuerpo.'],
fuentes:[BIO('27.1','Features of the Animal Kingdom','27-1-features-of-the-animal-kingdom'),BIO('27.2','Features Used to Classify Animals','27-2-features-used-to-classify-animals'),BIO('27.3','Animal Phylogeny','27-3-animal-phylogeny'),wiki('Animalia','Animalia'),wiki('Explosión cámbrica','Explosi%C3%B3n_c%C3%A1mbrica')]
})

ampliar('B09.02',{
minutos:50,
pregunta:'¿Puede un animal no tener ni órganos ni neuronas y aun así vivir bien?',
clave:r`Sí: las **esponjas** llevan 600 millones de años haciéndolo. Son colonias de células que filtran agua, sin tejidos verdaderos ni sistema nervioso. Justo al lado en el árbol están los **cnidarios**, medusas, corales y anémonas, que sí tienen tejidos, una red nerviosa y un arma propia: células que disparan arpones a presión.`,
objetivos:['Describir la organización de una esponja y su filtrado.','Explicar los cnidocitos y el ciclo pólipo-medusa.','Entender la simbiosis de los corales y su blanqueamiento.','Calcular caudales de filtración y crecimiento de un arrecife.'],
requiere:['B09.01'],
abre:['B09.03','B14.07'],
matematicas:[
{t:'Caudal y tiempo de renovación',p:[
r`Si un animal filtra $Q$ litros por hora y el tanque tiene $V$ litros, renueva todo el agua en $\frac VQ$ horas.`]},
{nivel:'intermedio',t:'Aceleraciones enormes en distancias cortas',p:[
r`Partiendo de cero, $a=\frac{v^2}{2d}$. Alcanzar $18\ud{m/s}$ en $13\ud{μm}$ exige $1,2\cdot10^7\ud{m/s^2}$, más de un millón de veces la gravedad.`]}],
niveles:{
base:[
{t:'Una esponja es una bomba',p:[
{pasos:[
['Entrada','El agua entra por miles de poros pequeños.'],
['Impulso','Células con un flagelo y un collar, los coanocitos, la mueven y atrapan las partículas.'],
['Digestión','Cada célula digiere por su cuenta. No hay estómago.'],
['Salida','El agua sale por un orificio grande, el ósculo, con fuerza.']]},
'No tienen tejidos verdaderos, ni nervios, ni músculos. Sus células pueden cambiar de oficio, y una esponja pasada por un colador se reorganiza sola.',
'Su esqueleto son espículas de sílice o de carbonato, o fibras de espongina. Muchas fabrican sustancias tóxicas para defenderse, y de ahí han salido fármacos: el primer antiviral contra el herpes se inspiró en compuestos de una esponja del Caribe.']},
{t:'Arpones',p:[
'Los cnidarios tienen una célula exclusiva, el **cnidocito**, con una cápsula enrollada a presión. Al tocarla, se dispara un arpón que inyecta veneno. Es uno de los movimientos más rápidos del reino animal.',
{tabla:{cab:['Grupo','Forma principal','Ejemplos'],filas:[['Hidrozoos','Pólipo, a menudo colonial','Hidra, carabela portuguesa'],['Escifozoos','Medusa','Medusa común, ortiga de mar'],['Cubozoos','Medusa cúbica','Avispa de mar, muy venenosa'],['Antozoos','Solo pólipo','Corales, anémonas']]}},
'Una picadura de medusa se lava con agua de mar, nunca con agua dulce, que hace estallar los cnidocitos que quedan. No conviene frotar.']}],
intermedio:[
{t:'Dos capas y un saco',p:[
'Un cnidario tiene dos capas de células con una gelatina en medio y una única cavidad que hace de estómago, con una sola abertura que sirve de boca y de ano. Su red nerviosa no tiene cerebro: es una malla repartida por todo el cuerpo.',
'Alternan dos formas. El **pólipo** está fijo, con los tentáculos hacia arriba. La **medusa** nada, con los tentáculos hacia abajo. Es el mismo plan del revés.',
{figura:esquema({alto:200,titulo:'Pólipo y medusa: el mismo plan invertido',piezas:[['trazo','M120 170h80v-90h-80z',{relleno:'var(--c3)'}],['linea',130,80,120,40],['linea',150,80,150,35],['linea',170,80,180,40],['linea',190,80,200,45],['texto',160,190,'pólipo'],['trazo','M340 60c60 0 80 40 80 55h-160c0 -15 20 -55 80 -55z',{relleno:'var(--c3)'}],['linea',300,115,295,165],['linea',325,115,320,170],['linea',355,115,360,170],['linea',380,115,385,165],['texto',340,190,'medusa']]}),pie:'Muchas especies pasan por las dos formas en su ciclo.'}]},
{t:'Los corales, dos en uno',p:[
'Un coral es un pólipo con un esqueleto de carbonato y, dentro de sus células, algas llamadas **zooxantelas**. Las algas hacen fotosíntesis y le pasan hasta el 90 % de su energía; el coral les da refugio y nutrientes.',
'Por eso los arrecifes crecen en aguas claras, someras y pobres en nutrientes, donde llega la luz. Ocupan menos del 0,1 % del fondo marino y albergan cerca de una cuarta parte de las especies marinas conocidas.',
'Si el agua se calienta unos pocos grados por encima de lo normal durante semanas, el coral expulsa a sus algas y queda blanco. Si el calor persiste, muere. Es el **blanqueamiento**, y ha ocurrido varias veces a escala mundial desde 1998.']}],
carrera:[
{t:'Bombear el océano',p:[
r`Una esponja filtra del orden de su propio volumen cada cinco a veinte segundos. A escala de arrecife, el conjunto de esponjas puede procesar toda la columna de agua en menos de un día.`,
r`Muchas esponjas de aguas profundas retienen partículas de menos de un micrómetro, bacterias incluidas, que casi nadie más aprovecha. Después sueltan células muertas que comen otros animales: es la **ruta de la esponja**, un atajo que devuelve al arrecife materia que se habría perdido.`,
{f:r`t=\frac VQ`},
r`El coste energético es bajo porque la forma del ósculo aprovecha la corriente exterior: el agua que pasa por encima crea succión, como una chimenea.`]},
{t:'Un disparo de microsegundos',p:[
r`El cnidocito es una cápsula con una presión interna de unos $15\ud{MPa}$, comparable a la de una botella de buceo. Al activarse, el arpón sale y recorre unos $13\ud{μm}$ en menos de $700\ud{ns}$. Las medidas dan velocidades de hasta $18\ud{m/s}$ y aceleraciones superiores a $5$ millones de veces la gravedad, con una presión en el impacto de varios gigapascales: suficiente para perforar la cutícula de un crustáceo.`,
{f:r`a=\frac{v^2}{2d}`},
r`No es un movimiento muscular: es energía elástica acumulada y liberada de golpe, como una ballesta. Los animales más rápidos del mundo son así, de los camarones mantis a las mandíbulas de ciertas hormigas.`]},
{t:'Morir y no morir',p:[
r`*Turritopsis dohrnii* puede invertir su ciclo: una medusa adulta, si se estresa, se transforma de nuevo en pólipo mediante la transdiferenciación de sus células. En teoría podría repetirlo indefinidamente, aunque en el mar la depredación y las enfermedades acaban con ella.`,
r`Las hidras de agua dulce no muestran envejecimiento medible: su mortalidad no aumenta con el tiempo, porque sus células madre renuevan todo el cuerpo. Un experimento las siguió durante ocho años sin detectar deterioro.`,
r`Y las carabelas portuguesas no son un animal, sino una colonia de pólipos especializados, unos en flotar, otros en cazar y otros en reproducirse. Se parecen más a un organismo hecho de individuos que a un individuo.`]}]},
formulas:[
{n:'Renovación del agua',f:r`t=\frac VQ`,d:'Tiempo en que un filtrador procesa todo el volumen.'},
{n:'Aceleración a partir del recorrido',f:r`a=\frac{v^2}{2d}`,d:'Movimiento uniformemente acelerado desde el reposo.'},
{n:'Crecimiento de un arrecife',f:r`h=v\,t`,d:'Los arrecifes crecen de 1 a 10 mm al año en vertical.'}],
ejemplo:{t:'El disparo del cnidocito',p:[
r`Un arpón recorre $13\ud{μm}$ y alcanza $18\ud{m/s}$. Calcula su aceleración, el tiempo que tarda y cuántas veces g es.`,
{pasos:[
['Aceleración',r`$a=\frac{18^2}{2\cdot1,3\cdot10^{-5}}=1,25\cdot10^7\ud{m/s^2}$.`],
['Tiempo',r`$t=\frac va=\frac{18}{1,25\cdot10^7}=1,44\ud{μs}$.`],
['En g',r`$\frac{1,25\cdot10^7}{9,81}=1,27$ millones de veces g.`],
['Comparación','Una bala de fusil sale a unos 900 m/s tras medio metro de cañón, con una aceleración mil veces menor.']]}],
fin:['Ninguna célula podría lograr esto con músculos. La energía se acumula despacio y se suelta de golpe, y por eso existen límites de velocidad distintos para cada mecanismo.'],
comprueba:[['(18[m/s])^2/(2*13[μm])',1.246e7,'m/s^2'],['18[m/s]/((18[m/s])^2/(2*13[μm]))',1.444e-6,'s'],['(18^2/(2*13e-6))/9.81/1e6',1.27,'']]},
ejercicios:[
{nivel:'base',p:'Una esponja filtra 20 L por hora. ¿Cuántos litros filtra en un día?',calc:'20[L/h]*24[h]',r:480,u:'L',pista:'Multiplica por las horas.',sol:r`$480$ litros, unas dos bañeras.`},
{nivel:'base',p:'Un arrecife crece 8 mm al año. ¿Cuántos metros sube en 1000 años?',calc:'8[mm]*1000',r:8,u:'m',pista:'Pasa a metros.',sol:r`$8$ metros. Muchos arrecifes actuales se formaron desde la última glaciación.`},
{nivel:'intermedio',p:'Una esponja de 0,5 L renueva su volumen cada 8 s. ¿Cuántos litros filtra en una hora?',calc:'0.5[L]*3600[s]/(8[s])',r:225,u:'L',pista:'Cuántas veces cabe 8 s en una hora.',sol:r`$450$ renovaciones por hora, $225$ litros.`},
{nivel:'intermedio',p:'El coral recibe el 90 % de su energía de las algas y gasta 500 J al día. ¿Cuántos julios tiene que conseguir cazando?',calc:'500*0.1',r:50,u:'',pista:'Es el 10 % restante.',sol:r`$50\ud{J}$. Sin algas tendría que multiplicar por diez su captura.`},
{nivel:'carrera',p:'Un arpón alcanza 10 m/s en 13 μm. ¿Cuál es su aceleración, en m/s²?',calc:'(10[m/s])^2/(2*13[μm])',r:3.846e6,u:'m/s^2',pista:r`$\frac{v^2}{2d}$.`,sol:r`$\frac{100}{2,6\cdot10^{-5}}=3\,846\,000\ud{m/s^2}$, casi cuatro millones.`},
{nivel:'carrera',p:'Los arrecifes ocupan el 0,1 % del fondo y albergan el 25 % de las especies marinas. ¿Cuántas veces más especies por superficie que la media?',calc:'0.25/0.001',r:250,u:'',pista:'Divide las proporciones.',sol:r`$250$ veces. Es la mayor concentración de biodiversidad del mar.`}],
errores:[
['Creer que una esponja es una planta','Es un animal: filtra y come partículas.'],
['Tratar una picadura de medusa con agua dulce','Hace estallar los cnidocitos que quedan. Se lava con agua de mar.'],
['Pensar que el coral es una piedra o una planta','Es un animal con algas dentro de sus células.']],
test:[
['base','¿Qué célula mueve el agua en una esponja?',['La neurona sensitiva','El cnidocito que dispara el arpón','El coanocito, con su flagelo'],2,'Tiene un flagelo y un collar.'],
['base','¿Con qué se lava una picadura de medusa?',['Con agua dulce abundante','Con agua de mar','Frotando con arena mojada'],1,'El agua dulce empeora la cosa.'],
['base','¿Qué hay dentro de las células de un coral constructor?',['Bacterias que fijan nitrógeno','Granos de arena','Algas que hacen fotosíntesis'],2,'Son las zooxantelas.'],
['intermedio','¿Cuántas aberturas tiene la cavidad de un cnidario?',['Una, que hace de boca y de ano','Dos aberturas, una boca y un ano separados','Ninguna abertura: digiere a través de la piel'],0,'Es un saco.'],
['intermedio','¿Qué es un pólipo?',['Una medusa joven que aún no nada','La forma fija, con los tentáculos hacia arriba','Una colonia de esponjas'],1,'La medusa es la forma libre.'],
['intermedio','¿Qué ocurre en un blanqueamiento?',['El coral fabrica un esqueleto blanco nuevo','El coral se cubre de arena','El coral expulsa sus algas por el calor'],2,'Si el calor sigue, muere.'],
['carrera','¿Qué hace tan rápido al arpón del cnidocito?',['Un músculo muy potente','Energía elástica acumulada y liberada de golpe','Una reacción química explosiva del veneno'],1,'Como una ballesta.'],
['carrera','¿Qué es la ruta de la esponja?',['El camino que siguen las larvas al dispersarse por el arrecife','La corriente de agua que cruza el arrecife cada marea','Que las esponjas capturan partículas diminutas y las devuelven al arrecife'],2,'Aprovechan lo que nadie más come.'],
['carrera','¿Qué tiene de especial Turritopsis dohrnii?',['Que puede volver de medusa a pólipo','Que no tiene cnidocitos de ninguna clase','Que puede vivir fuera del agua varios días'],0,'Por transdiferenciación.']],
resumen:['Las esponjas filtran agua sin tejidos, nervios ni órganos.','Los cnidarios tienen dos capas, red nerviosa y cnidocitos que disparan arpones.','El coral vive de algas internas y se blanquea con el calor.','Son animales sencillos y muy eficaces, no intentos fallidos.'],
fuentes:[BIO('28.1','Phylum Porifera','28-1-phylum-porifera'),BIO('28.2','Phylum Cnidaria','28-2-phylum-cnidaria'),wiki('Porifera','Porifera'),wiki('Cnidaria','Cnidaria')]
})

ampliar('B09.03',{
minutos:50,
pregunta:'¿Qué gana un gusano por estar hecho de anillos repetidos?',
clave:r`Piezas de repuesto y especialización. Un cuerpo dividido en **segmentos** iguales se puede alargar sin inventar nada nuevo, y después cada segmento puede dedicarse a algo distinto: uno lleva branquias, otro patas, otro mandíbulas. De ahí salen los anélidos y, por otro camino, los artrópodos. Los moluscos apostaron por otra cosa: un pie, un manto y, a veces, una concha.`,
objetivos:['Comparar platelmintos, anélidos y moluscos.','Explicar el esqueleto hidrostático y la segmentación.','Describir las clases de moluscos y sus soluciones.','Calcular presiones internas, filtrado y crecimiento de conchas.'],
requiere:['B09.01'],
abre:['B09.04','B09.05'],
matematicas:[
{t:'Presión de un fluido encerrado',p:[
r`Un músculo que aprieta con una fuerza $F$ sobre un área $A$ genera $p=\frac FA$. En un saco de líquido, esa presión se transmite a todas partes por igual.`]},
{nivel:'intermedio',t:'Crecer en espiral',p:[
r`Una concha crece multiplicando su tamaño por un factor constante en cada vuelta: $r=r_0k^\theta$. Por eso la forma se mantiene mientras el animal se hace grande.`]}],
niveles:{
base:[
{t:'Tres planes',p:[
{tabla:{cab:['Grupo','Cuerpo','Novedad','Especies'],filas:[['Platelmintos','Plano, sin cavidad','Tres capas y cabeza','~20 000'],['Anélidos','Cilíndrico y segmentado','Celoma verdadero y segmentos','~17 000'],['Moluscos','Blando, con manto','Concha, rádula y pie','~85 000']]}},
'Los platelmintos son planos porque no tienen sistema circulatorio: el oxígeno llega por difusión, y eso limita el grosor. Entre ellos hay vidas libres, como las planarias, y parásitos como la tenia y la duela del hígado.',
'Los anélidos incluyen lombrices, poliquetos marinos y sanguijuelas. La lombriz de tierra remueve el suelo, lo airea y lo fertiliza. Darwin le dedicó su último libro y calculó cuánta tierra mueven por hectárea.']},
{t:'La caja de herramientas de los moluscos',p:[
{lista:['**Pie.** Músculo para reptar, excavar o, en los pulpos, convertido en brazos.','**Manto.** Un pliegue que segrega la concha y encierra una cavidad con las branquias.','**Rádula.** Una lengua con dientes de quitina para raspar. No la tienen los bivalvos.','**Concha.** De carbonato cálcico. La pierden las babosas y casi todos los cefalópodos.']},
{tabla:{cab:['Clase','Ejemplos','Cómo come'],filas:[['Gasterópodos','Caracol, lapa, babosa','Raspa con la rádula'],['Bivalvos','Mejillón, almeja, ostra','Filtra con las branquias'],['Cefalópodos','Pulpo, calamar, sepia','Caza con brazos y pico']]}}]}],
intermedio:[
{t:'Moverse con agua a presión',p:[
'Un gusano no tiene huesos. Usa un **esqueleto hidrostático**: un saco de líquido incompresible rodeado de dos capas de músculos cruzados. Los circulares lo estrechan y lo alargan; los longitudinales lo acortan y lo engordan.',
{pasos:[
['Anclar','Las cerdas de la parte trasera se clavan en el suelo.'],
['Alargar','Los músculos circulares estrechan el cuerpo y la punta avanza.'],
['Anclar delante','Las cerdas delanteras se clavan.'],
['Tirar','Los longitudinales acortan el cuerpo y arrastran la parte de atrás.']]},
'La **segmentación** permite hacer esto por partes: cada anillo tiene su propio compartimento de líquido, su musculatura y sus nervios, y puede actuar por separado. Un cuerpo no segmentado tendría que moverse entero.']},
{t:'El molusco que se volvió listo',p:[
'Los cefalópodos renunciaron a la concha y apostaron por la velocidad y el sistema nervioso. Un pulpo común tiene unos 500 millones de neuronas, más que un perro pequeño, y dos tercios están en los brazos, que procesan información por su cuenta.',
'Nadan por propulsión a chorro, cambian de color y de textura en menos de un segundo con células de pigmento controladas por nervios, y aprenden a abrir recipientes. Su vista es excelente y su ojo, de diseño distinto al nuestro, es el ejemplo clásico de convergencia evolutiva.',
'Casi todos viven uno o dos años y mueren tras reproducirse una vez. Una inteligencia notable con una vida muy corta y sin aprendizaje de los padres.']}],
carrera:[
{t:'Las cuentas de un esqueleto de agua',p:[
r`La presión dentro de una lombriz en reposo ronda $1\ud{kPa}$ y sube a $10$ o $20\ud{kPa}$ al empujar, y en un gusano que excava puede superar los $30$. La fuerza que ejerce al ensanchar un agujero es $F=pA$, y por eso un animal blando puede abrir grietas en tierra compacta.`,
{f:r`\sigma=\frac{p\,r}{2e}`},
r`La pared del cuerpo aguanta esa presión como un tubo a presión: la tensión en la pared crece con el radio y baja con el grosor. Duplicar el radio duplica la tensión, y por eso los gusanos grandes tienen la pared proporcionalmente más gruesa.`,
r`Las fibras de colágeno de la pared van en hélice cruzada, con un ángulo cercano a $55^\circ$, el que permite cambiar de forma manteniendo el volumen sin estirar las fibras. El mismo ángulo aparece en las mangueras reforzadas y en el cuerpo de los tiburones.`]},
{t:'Filtrar para vivir',p:[
r`Un mejillón adulto filtra entre 2 y 5 litros por hora y retiene partículas de unas pocas micras. Un banco denso puede filtrar el volumen de una bahía entera en días, lo que aclara el agua y deja pasar más luz al fondo.`,
r`Esa capacidad se usa en acuicultura y en vigilancia: los bivalvos concentran metales, toxinas de algas y virus, y por eso se analizan como centinelas de contaminación. Y por eso mismo un marisco de aguas contaminadas es peligroso: concentra lo que filtra.`,
r`La ostra del Atlántico y el mejillón cebra, introducido en el Ebro, muestran las dos caras: uno se cultiva y el otro tapona tuberías y desplaza a la fauna local.`]},
{t:'Matemática de una concha',p:[
{f:r`r=r_0\,k^\theta`},
r`Casi todas las conchas de gasterópodo son espirales logarítmicas: crecen añadiendo material en el borde, multiplicando el tamaño por un factor fijo en cada vuelta. Con tres parámetros, el ritmo de expansión, la separación del eje y el desplazamiento vertical, David Raup generó en 1966 casi todas las formas de concha conocidas con un ordenador, y mostró además qué formas posibles la naturaleza no usa.`,
r`El sentido del enrollamiento lo decide un solo gen de efecto materno: el genotipo de la madre, no el del hijo, determina si el caracol será dextrógiro o levógiro. Un caracol con el giro invertido casi no encuentra pareja, porque sus genitales no encajan.`]}]},
formulas:[
{n:'Presión en un esqueleto hidrostático',f:r`p=\frac FA`,d:'Se transmite por igual en todas direcciones.'},
{n:'Tensión en la pared',f:r`\sigma=\frac{p\,r}{2e}`,d:'Radio r y grosor e. Crece con el tamaño.'},
{n:'Espiral logarítmica',f:r`r=r_0\,k^\theta`,d:'La forma se conserva mientras la concha crece.'},
{n:'Agua filtrada',f:r`V=Q\,n\,t`,d:'Caudal por individuo, número de individuos y tiempo.'}],
ejemplo:{t:'¿Cuánto aprieta una lombriz?',p:[
r`Una lombriz de $6\ud{mm}$ de diámetro alcanza $20\ud{kPa}$ dentro. Su pared mide $0,3\ud{mm}$. Calcula la fuerza con la que ensancha una grieta de $30\ud{mm^2}$ de contacto y la tensión en su pared.`,
{pasos:[
['Fuerza',r`$F=pA=20\,000\cdot3\cdot10^{-5}=0,6\ud{N}$.`],
['En gramos',r`Equivale a levantar unos $61\ud{g}$, varias veces su propio peso.`],
['Tensión',r`$\sigma=\frac{20\,000\cdot0,003}{2\cdot0,0003}=1\cdot10^5\ud{Pa}$.`],
['Lectura','La pared soporta bien esa tensión, muy por debajo de lo que resiste el colágeno.']]}],
fin:['Por eso una lombriz abre galerías en tierra compacta sin tener un solo hueso. Es el mismo principio que un gato hidráulico, con el músculo como bomba.'],
comprueba:[['20[kPa]*30[mm^2]',.6,'N'],['20[kPa]*3[mm]/(2*0.3[mm])',100,'kPa'],['20[kPa]*30[mm^2]/(9.81[m/s^2])',61.2,'g']]},
ejercicios:[
{nivel:'base',p:'Un mejillón filtra 3 L por hora. ¿Cuántos litros filtran 500 mejillones en un día?',calc:'3[L/h]*500*24[h]',r:36000,u:'L',pista:'Multiplica los tres factores.',sol:r`$36\,000$ litros, el volumen de una piscina pequeña.`},
{nivel:'base',p:'Una lombriz tiene 120 segmentos y mide 9 cm. ¿Cuántos milímetros mide cada segmento?',calc:'90/120',r:.75,u:'',pista:'Pasa a milímetros y divide.',sol:r`$0,75$ milímetros por segmento.`},
{nivel:'intermedio',p:'Una presión de 15 kPa actúa sobre 25 mm². ¿Qué fuerza ejerce, en newtons?',calc:'15[kPa]*25[mm^2]',r:.375,u:'N',pista:r`$F=pA$.`,sol:r`$0,375\ud{N}$.`},
{nivel:'intermedio',p:'Un pulpo tiene 500 millones de neuronas y dos tercios están en los brazos. ¿Cuántos millones hay en la cabeza?',calc:'500/3',r:167,u:'',pista:'Es el tercio restante.',sol:r`$167$ millones, repartidos entre el cerebro central y los lóbulos ópticos.`},
{nivel:'carrera',p:'Una concha multiplica su radio por 1,6 en cada vuelta. ¿Cuántas veces mayor es tras cinco vueltas?',calc:'1.6^5',r:10.5,u:'',pista:'Es una potencia.',sol:r`$1,6^5=10,5$ veces. Los incrementos pequeños por vuelta dan conchas muy alargadas.`},
{nivel:'carrera',p:'Una pared de 0,4 mm soporta 12 kPa en un gusano de 8 mm de diámetro. ¿Qué tensión aguanta, en kPa?',calc:'12[kPa]*4[mm]/(2*0.4[mm])',r:60,u:'kPa',pista:r`$\frac{pr}{2e}$ con el radio.`,sol:r`$\frac{12\cdot4}{0,8}=60\ud{kPa}$.`}],
errores:[
['Pensar que un gusano no tiene esqueleto','Tiene uno hidrostático, hecho de líquido a presión.'],
['Creer que todos los moluscos tienen concha','Los pulpos y las babosas la han perdido.'],
['Confundir segmentos con vértebras','La segmentación de anélidos y artrópodos es independiente de la de los vertebrados.']],
test:[
['base','¿Por qué son planos los platelmintos?',['Porque viven aplastados entre las piedras del fondo','Porque su concha los comprime mientras crecen','Porque el oxígeno les llega por difusión'],2,'No tienen circulación.'],
['base','¿Qué es la rádula?',['Una lengua con dientes para raspar','La concha interna que tiene el calamar','El pie musculoso con el que cava el mejillón'],0,'No la tienen los bivalvos.'],
['base','¿Cómo come un mejillón?',['Raspando algas de las rocas','Filtrando el agua con sus branquias','Cazando pequeños peces'],1,'Retiene partículas diminutas.'],
['intermedio','¿Qué hacen los músculos circulares de una lombriz?',['La estrechan y la alargan','La acortan y la engordan a la vez','Cierran la concha que la protege'],0,'Los longitudinales hacen lo contrario.'],
['intermedio','¿Qué ventaja da la segmentación?',['Permite poner más huevos a la vez','Que cada parte pueda actuar y especializarse por separado','Que el animal respire por la boca'],1,'Y alargarse sin inventar nada.'],
['intermedio','¿Cuántas neuronas tiene aproximadamente un pulpo común?',['Unos dos millones','Unos cinco mil millones','Unos 500 millones'],2,'Dos tercios en los brazos.'],
['carrera','¿Qué le pasa a la tensión de la pared si el gusano engorda?',['Aumenta en proporción al radio','Disminuye a medida que aumenta el radio','No cambia nunca, sea cual sea el tamaño'],0,r`$\sigma=\frac{pr}{2e}$.`],
['carrera','¿Qué mostró el modelo de conchas de Raup?',['Que las conchas no siguen regla matemática alguna','Que en la naturaleza existen casi todas las formas posibles','Que con tres parámetros se generan casi todas las conchas reales'],2,'Y que hay formas posibles no usadas.'],
['carrera','¿Quién decide el sentido del enrollamiento de un caracol?',['El genotipo de la madre','El propio caracol al crecer','La temperatura del agua'],0,'Es un gen de efecto materno.']],
resumen:['Los platelmintos son planos porque dependen de la difusión.','El esqueleto hidrostático mueve un cuerpo sin huesos con líquido a presión.','La segmentación permite alargarse y especializar partes.','Los moluscos combinan pie, manto, rádula y concha, y los cefalópodos la cambiaron por cerebro.'],
fuentes:[BIO('28.3','Superphylum Lophotrochozoa: Flatworms, Rotifers, and Nemerteans','28-3-superphylum-lophotrochozoa-flatworms-rotifers-and-nemerteans'),BIO('28.4','Superphylum Lophotrochozoa: Mollusks and Annelids','28-4-superphylum-lophotrochozoa-mollusks-and-annelids'),wiki('Platyhelminthes','Platyhelminthes'),wiki('Annelida','Annelida'),wiki('Mollusca','Mollusca')]
})

ampliar('B09.04',{
minutos:55,
pregunta:'¿Por qué hay más especies de escarabajos que de cualquier otra cosa?',
clave:r`Porque el plan de los artrópodos admite infinitas variaciones. Un exoesqueleto de quitina, patas articuladas y un cuerpo de segmentos que se pueden fusionar y especializar: con esas piezas salen cangrejos, arañas, ciempiés y un millón de insectos descritos. El precio es tener que mudar la piel para crecer, y un límite de tamaño que en tierra es bastante bajo.`,
objetivos:['Describir el exoesqueleto, la muda y los apéndices articulados.','Comparar los grandes grupos de artrópodos.','Explicar la metamorfosis y las tráqueas.','Calcular límites de tamaño, mudas y crecimiento de poblaciones.'],
requiere:['B09.03'],
abre:['B09.05','B09.10','B14.05'],
matematicas:[
{t:'Crecer a saltos',p:[
r`Si cada muda multiplica la longitud por $1,26$, tras cinco mudas es $1,26^5=3,18$ veces mayor, y su masa, $3,18^3=32$ veces.`]},
{nivel:'intermedio',t:'Escalar fuerza y peso',p:[
r`La fuerza de un músculo va con su sección, que crece como $L^2$. El peso crece como $L^3$. El cociente $\frac{L^2}{L^3}=\frac1L$ baja al crecer: por eso una hormiga levanta cincuenta veces su peso y un elefante no.`]}],
niveles:{
base:[
{t:'Los cuatro grandes grupos',p:[
{tabla:{cab:['Grupo','Apéndices','Rasgos','Ejemplos'],filas:[['Quelicerados','Quelíceros, 4 pares de patas','Sin antenas','Arañas, escorpiones, ácaros, cacerola de las Molucas'],['Crustáceos','2 pares de antenas','Casi todos acuáticos','Cangrejo, gamba, percebe, cochinilla de humedad'],['Miriápodos','Muchos segmentos iguales','Terrestres','Ciempiés, milpiés'],['Insectos','6 patas, casi siempre alas','3 regiones: cabeza, tórax, abdomen','Escarabajos, moscas, hormigas, mariposas']]}},
'Hay cerca de un millón de especies de insectos descritas, y de ellas unas 400 000 son escarabajos. Al biólogo J. B. S. Haldane se le atribuye la respuesta de que el Creador, si existe, debía de tener una afición desmedida por los escarabajos.']},
{t:'Una armadura que hay que cambiar',p:[
'El exoesqueleto de quitina protege, sujeta los músculos por dentro e impide perder agua. Pero no crece. Para hacerse mayor, el animal fabrica una cutícula nueva debajo, se abre la vieja y sale. Es la **muda**.',
{pasos:[
['Preparar','Se forma la cutícula nueva, blanda y plegada.'],
['Salir','El animal se hincha y rompe la vieja por una línea de sutura.'],
['Crecer','Se infla con aire o agua antes de que la nueva endurezca.'],
['Endurecer','La cutícula se cura. Durante unas horas el animal está indefenso.']]},
'Casi todas las muertes de un cangrejo o una cigarra ocurren durante o justo después de la muda.']}],
intermedio:[
{t:'Respirar por agujeros',p:[
'Los insectos no llevan el oxígeno en la sangre. Tienen un sistema de tubos, las **tráqueas**, que se abren al exterior por unos orificios, los espiráculos, y se ramifican hasta llegar a cada célula. El gas viaja por difusión y, en los grandes, ayudado por bombeos del abdomen.',
'Es un sistema muy eficaz a pequeña escala e imposible a gran escala: la difusión por un tubo largo no basta. De ahí que los insectos actuales sean pequeños. En el Carbonífero, con un 30 % de oxígeno, hubo libélulas de 70 cm de envergadura.',
'Los crustáceos usan branquias, y las arañas, unos pulmones en libro, con láminas apiladas como páginas.']},
{t:'Transformarse',p:[
{tabla:{cab:['Tipo','Fases','Ejemplos'],filas:[['Sin metamorfosis','Crece y muda, igual de forma','Pececillo de plata'],['Incompleta','Huevo, ninfa parecida al adulto, adulto','Saltamontes, chinche, cigarra'],['Completa','Huevo, larva, pupa, adulto','Mariposa, mosca, escarabajo, abeja']]}},
'La **metamorfosis completa** separa por completo la fase que come y crece de la que se reproduce y se dispersa. Una oruga y una mariposa no compiten entre sí: ni comen lo mismo ni viven en el mismo sitio. Cerca del 65 % de todas las especies animales pasa por ella, y ahí está buena parte del éxito de los insectos.']}],
carrera:[
{t:'Por qué no hay insectos gigantes',p:[
r`Tres límites se suman. El primero, el transporte de oxígeno: en un tubo, el flujo por difusión cae con la longitud, y los cálculos sitúan el máximo en unos pocos centímetros de grosor con el oxígeno actual. El segundo, la muda: un animal grande recién mudado no soporta su propio peso con una cutícula blanda, y los cangrejos gigantes se mudan en el agua, que los sostiene.`,
{f:r`\frac{F}{P}\propto\frac{L^2}{L^3}=\frac1L`},
r`El tercero es el escalado de la fuerza. Eso no significa que una hormiga sea fuerte: significa que es pequeña. Al aumentar el tamaño, el peso crece más deprisa que la fuerza, y el mismo diseño deja de funcionar.`,
r`En el mar el agua sostiene el peso, y por eso el mayor artrópodo vivo es el cangrejo gigante japonés, con casi cuatro metros entre las pinzas, y en el Ordovícico hubo euriptéridos de más de dos metros.`]},
{t:'Los números de los insectos',p:[
r`Un trabajo de 2018 estimó la biomasa global: los artrópodos terrestres suman alrededor de $0,2$ gigatoneladas de carbono, diez veces más que todos los humanos en peso de carbono, aunque las plantas son mil veces más.`,
r`Los estudios de seguimiento en Alemania, publicados en 2017, midieron una caída del $76\ud{\%}$ en la biomasa de insectos voladores en reservas naturales en 27 años. Revisiones posteriores encuentran caídas en tierra y aumentos en algunos grupos de agua dulce, con diferencias grandes entre regiones. Las causas que se manejan son la pérdida de hábitat, los pesticidas, la luz artificial y el clima.`,
r`La polinización por insectos afecta a cerca del $75\ud{\%}$ de los cultivos ([[B08.09]]), y el control biológico de plagas lo hacen en buena medida otros insectos.`]},
{t:'Socios y sociedades',p:[
r`Las hormigas, las termitas y algunas abejas y avispas son **eusociales**: hay castas, generaciones solapadas y obreras que no se reproducen. El caso se explica en parte porque en himenópteros las hermanas comparten, de media, tres cuartos de sus genes, más que lo que compartirían con sus propias hijas ([[B09.10]]).`,
r`Las termitas, que no son himenópteros, llegaron a lo mismo por otro camino, y también los topos desnudos entre los mamíferos, de modo que el parentesco no lo explica todo: cuenta también el coste de independizarse y el valor de defender un nido.`,
r`Las hormigas cortadoras de hojas no comen hoja: la mastican para cultivar un hongo en cámaras subterráneas, al que protegen de parásitos con bacterias que producen antibióticos y que llevan en su propio cuerpo. Es agricultura, con control de plagas, desde hace unos 50 millones de años.`]}]},
formulas:[
{n:'Crecimiento por mudas',f:r`L_n=L_0\,k^n`,d:r`$k$ ronda $1,26$ en muchos crustáceos: la regla de Dyar.`},
{n:'Fuerza frente a peso',f:r`\frac FP\propto\frac1L`,d:'Explica por qué los pequeños parecen fuertes.'},
{n:'Alcance de una tráquea',f:r`L\approx\sqrt{\frac{2D\,\Delta c}{q}}`,d:'En aire, D es unas 10 000 veces mayor que en agua.'}],
ejemplo:{t:'Cinco mudas de una gamba',p:[
r`Una larva mide $2\ud{mm}$ y cada muda la alarga un $26\ud{\%}$. ¿Cuánto mide tras cinco mudas y cuántas veces pesa más?`,
{pasos:[
['Longitud',r`$2\cdot1,26^5=2\cdot3,18=6,36\ud{mm}$.`],
['Masa',r`La masa va con el cubo: $3,18^3=32$ veces.`],
['Para doblar la masa',r`Hace falta $1,26^{3n}=2$, es decir $n=\frac{\ln2}{3\ln1,26}=1$ muda.`],
['Lectura','Cada muda cuesta energía y riesgo, y a cambio dobla la masa posible.']]}],
fin:['La regla de Dyar, de 1890, sigue usándose para contar en qué fase está una larva midiendo su cápsula cefálica, que crece a saltos regulares.'],
comprueba:[['2[mm]*1.26^5',6.36,'mm'],['1.26^15',31.9,''],['ln(2)/(3*ln(1.26))',1,'']]},
ejercicios:[
{nivel:'base',p:'Hay un millón de especies de insectos descritas y 400 000 son escarabajos. ¿Qué porcentaje?',calc:'400000/1e6',r:40,u:'%',pista:'Divide.',sol:r`$40\ud{\%}$ de los insectos descritos.`},
{nivel:'base',p:'Una libélula del Carbonífero medía 70 cm de envergadura y una actual, 10. ¿Cuántas veces mayor era?',calc:'70/10',r:7,u:'',pista:'Divide.',sol:r`$7$ veces. El aire tenía bastante más oxígeno.`},
{nivel:'intermedio',p:'Una larva crece un 26 % en cada muda. ¿Cuántas veces su longitud inicial mide tras 8 mudas?',calc:'1.26^8',r:6.35,u:'',pista:'Es una potencia.',sol:r`$1,26^8=6,35$ veces.`},
{nivel:'intermedio',p:'Una hormiga de 5 mm levanta 50 veces su peso. Si la fuerza relativa va con 1/L, ¿cuántas veces su peso levantaría una de 50 mm, con el mismo diseño?',calc:'50/10',r:5,u:'',pista:'Es diez veces más larga.',sol:r`$5$ veces su peso. Sigue siendo mucho, pero el margen se reduce deprisa.`},
{nivel:'carrera',p:'La difusión en aire es 10 000 veces más rápida que en agua. ¿Cuántas veces más largo puede ser un tubo que la aprovecha?',calc:'sqrt(10000)',r:100,u:'',pista:'El alcance va con la raíz de D.',sol:r`$100$ veces. Por eso las tráqueas funcionan y un animal acuático del mismo tamaño necesita branquias y sangre.`},
{nivel:'carrera',p:'La biomasa de artrópodos terrestres es 0,2 Gt de carbono y la humana, 0,06. ¿Cuántas veces más pesan?',calc:'0.2/0.06',r:3.33,u:'',pista:'Divide.',sol:r`$\frac{0,2}{0,06}=3,33$ veces. Contando todos los artrópodos, incluidos los del suelo y el mar, la diferencia es mucho mayor.`}],
errores:[
['Llamar insecto a una araña','Las arañas tienen ocho patas y no tienen antenas ni alas.'],
['Creer que los insectos respiran por la boca','El aire entra por los espiráculos de los lados del cuerpo.'],
['Pensar que la oruga se transforma poco a poco en mariposa','Dentro de la pupa, buena parte del cuerpo se reorganiza a partir de grupos de células reservados.']],
test:[
['base','¿Cuántas patas tiene un insecto adulto?',['Seis, tres pares en el tórax','Ocho patas, en cuatro pares','Diez patas, en cinco pares'],0,'Las arañas tienen ocho.'],
['base','¿Por qué tiene que mudar un artrópodo?',['Porque cambia de especie al crecer','Porque su exoesqueleto no crece con él','Porque pierde las antenas cada año'],1,'Fabrica una cutícula nueva debajo.'],
['base','¿Qué grupo tiene dos pares de antenas?',['Los crustáceos','Los arácnidos','Los miriápodos'],0,'Cangrejos, gambas y percebes.'],
['intermedio','¿Qué son las tráqueas de un insecto?',['Vasos que llevan sangre cargada de oxígeno','Branquias internas plegadas como un libro','Tubos que llevan aire hasta las células'],2,'Se abren por los espiráculos.'],
['intermedio','¿Qué ventaja tiene la metamorfosis completa?',['Que la larva y el adulto no compiten entre sí','Que el animal vive el doble de años que otros','Que ya no hace falta mudar la cutícula nunca'],0,'Comen cosas distintas.'],
['intermedio','¿Por qué hubo libélulas gigantes en el Carbonífero?',['Porque eran acuáticas de adultas','Porque había más oxígeno en el aire','Porque no existían los pájaros todavía'],1,'Las tráqueas llegaban más lejos.'],
['carrera','¿Por qué una hormiga levanta tanto peso en proporción?',['Porque sus músculos son de una clase distinta','Porque su exoesqueleto contiene metales','Porque la fuerza va con el cuadrado y el peso con el cubo de la longitud'],2,'Es cuestión de tamaño.'],
['carrera','¿Qué hacen las hormigas cortadoras con las hojas?',['Cultivar un hongo del que se alimentan','Construir con ellas las paredes del nido','Comerlas directamente nada más cortarlas'],0,'Y lo protegen con bacterias que dan antibióticos.'],
['carrera','¿Qué es la regla de Dyar?',['Que los insectos mudan siempre cinco veces','Que cada muda multiplica el tamaño por un factor casi constante','Que la metamorfosis dura un número fijo de días'],1,'Sirve para saber en qué fase está una larva.']],
resumen:['El exoesqueleto protege y obliga a mudar para crecer.','Quelicerados, crustáceos, miriápodos e insectos reparten el grupo más diverso del planeta.','Las tráqueas son eficaces solo a tamaño pequeño.','La metamorfosis completa separa la fase que come de la que se reproduce.'],
fuentes:[BIO('28.6','Superphylum Ecdysozoa: Arthropods','28-6-superphylum-ecdysozoa-arthropods'),BIO('28.5','Superphylum Ecdysozoa: Nematodes and Tardigrades','28-5-superphylum-ecdysozoa-nematodes-and-tardigrades'),wiki('Arthropoda','Arthropoda'),wiki('Insecta','Insecta')]
})

ampliar('B09.05',{
minutos:50,
pregunta:'¿Qué tiene que ver una estrella de mar contigo?',
clave:r`Que los dos somos **deuteróstomos**: en nuestro embrión, la primera abertura da el ano. Los equinodermos son nuestros parientes cercanos, aunque su simetría radial de cinco radios lo disimule. Y en esa misma rama, un animalillo parecido a un gusano con una varilla dorsal, la **notocorda**, dio origen a todos los vertebrados.`,
objetivos:['Describir a los equinodermos y su sistema de agua.','Enumerar los cuatro rasgos de los cordados.','Situar tunicados, anfioxos y vertebrados.','Calcular fuerza de los pies ambulacrales y ritmos evolutivos.'],
requiere:['B09.01','B09.03'],
abre:['B09.06','B12.01'],
matematicas:[
{t:'Sumar muchas fuerzas pequeñas',p:[
r`Mil pies que tiran de $0,03\ud{N}$ cada uno dan $30\ud{N}$, siempre que tiren a la vez y en la misma dirección. La coordinación vale tanto como la fuerza.`]},
{nivel:'intermedio',t:'Proporciones de un árbol temporal',p:[
r`Si dos linajes se separaron hace 550 millones de años y uno de ellos tiene fósiles desde hace 520, faltan 30 millones de años de registro: un $5,5\ud{\%}$ del total.`]}],
niveles:{
base:[
{t:'Cinco radios y un esqueleto por dentro',p:[
{tabla:{cab:['Clase','Ejemplo','Rasgo'],filas:[['Asteroideos','Estrella de mar','Brazos anchos y continuos con el disco'],['Equinoideos','Erizo de mar','Caparazón rígido con púas'],['Ofiuroideos','Ofiura','Brazos finos y flexibles'],['Holoturoideos','Pepino de mar','Cuerpo blando y alargado'],['Crinoideos','Lirio de mar','Fijo, con brazos plumosos']]}},
'Su larva es bilateral: la simetría de cinco radios aparece después, en la metamorfosis. Es una simetría **secundaria**, no una herencia de animales radiales.',
'Su esqueleto está dentro de la piel, hecho de placas de carbonato con una estructura porosa muy ligera. Y son exclusivamente marinos: no hay ni uno de agua dulce.']},
{t:'Caminar con agua',p:[
'Los equinodermos se mueven con el **sistema ambulacral**: una red de canales llenos de agua que termina en cientos o miles de pies pequeños con ventosa. Una ampolla se contrae, el pie se alarga, se pega y tira.',
'Cada pie hace muy poca fuerza. Miles a la vez abren una almeja, y la estrella mete su estómago por la rendija y la digiere dentro de su propia concha.',
'Muchos se regeneran: una estrella rehace un brazo perdido y, en algunas especies, un brazo con parte del disco rehace el animal entero.']}],
intermedio:[
{t:'Cuatro rasgos que nos definen',p:[
{lista:['**Notocorda.** Una varilla flexible a lo largo del dorso, que da rigidez sin impedir doblarse.','**Tubo nervioso dorsal.** Hueco y por encima del intestino, al revés que en los invertebrados.','**Hendiduras faríngeas.** Aberturas en la garganta, usadas para filtrar y después para respirar.','**Cola postanal.** Una cola que va más allá del ano.']},
'Los cuatro aparecen en algún momento del desarrollo, aunque después se pierdan. En nosotros la notocorda queda reducida al núcleo de los discos intervertebrales, y las hendiduras faríngeas dan el oído medio, las amígdalas y las paratiroides.',
{figura:esquema({alto:180,titulo:'Los cuatro rasgos de un cordado',piezas:[['trazo','M60 70c120 -35 340 -35 430 0c-90 35 -310 35 -430 0z',{relleno:'var(--c4)'}],['linea',90,62,450,62],['texto',265,45,'tubo nervioso dorsal'],['linea',90,78,450,78],['texto',265,100,'notocorda'],['linea',120,80,120,95],['linea',140,80,140,95],['linea',160,80,160,95],['texto',120,125,'hendiduras'],['texto',470,95,'cola']]}),pie:'Un anfioxo adulto conserva los cuatro. Un humano adulto, ninguno reconocible.'}]},
{t:'Los parientes que no lo parecen',p:[
'Los **tunicados**, como las ascidias, son sacos fijos que filtran agua. Su larva nada, tiene notocorda y cola, y al fijarse la reabsorbe, incluido buena parte de su sistema nervioso. Los datos moleculares los sitúan como el grupo hermano de los vertebrados, más cerca de nosotros que el anfioxo.',
'El **anfioxo** es un animalillo translúcido de pocos centímetros que se entierra en la arena. Conserva los cuatro rasgos de adulto y su anatomía se parece mucho a lo que se espera del antepasado común, aunque él también ha evolucionado desde entonces.']}],
carrera:[
{t:'Cómo abre una almeja una estrella de mar',p:[
r`El músculo aductor de una almeja resiste decenas de newtons. Una estrella aplica unos cientos de pies, cada uno con una ventosa que aguanta del orden de $0,02$ a $0,3\ud{N}$, y sobre todo aplica **tiempo**: mantiene una tracción sostenida durante horas. El músculo del bivalvo se fatiga, la concha se entreabre un milímetro, y eso basta.`,
{f:r`F_{total}=n\,f`},
r`La ventosa no es un pegamento: el pie reduce la presión debajo y la presión exterior hace el resto. Eso pone un tope: una ventosa no puede superar la presión atmosférica por su área, unos $10\ud{N/cm^2}$ en la superficie, más a profundidad.`]},
{t:'Los genomas que contaron la historia',p:[
r`Secuenciar el genoma del anfioxo en 2008 y el de varias ascidias mostró dos cosas. Primera, que el genoma del anfioxo conserva la organización ancestral casi intacta, mientras que el de los tunicados está muy reorganizado y reducido, lo que engañó a los primeros análisis. Segunda, que los vertebrados duplicaron su genoma entero dos veces al principio de su historia.`,
r`Esas duplicaciones dejaron cuatro copias de muchos genes donde el anfioxo tiene una, y ese material extra se asocia a la aparición de la cresta neural, las placodas, la cabeza compleja y el sistema inmunitario adaptativo ([[B07.05]]).`]},
{t:'Los primeros cordados fósiles',p:[
r`En Chengjiang, en China, con unos 520 millones de años, aparecen *Haikouella* y *Myllokunmingia*, con indicios de arcos branquiales y músculos en bloques. En Burgess Shale, *Pikaia* conserva una banda dorsal interpretada como notocorda.`,
r`Los conodontos, durante un siglo conocidos solo por unos dientecillos fósiles muy útiles para datar rocas, resultaron ser vertebrados primitivos cuando en 1983 se halló un ejemplar completo en Escocia: un animal alargado con ojos grandes y esos dientes dentro de la boca.`,
r`La secuencia de invenciones que sigue es clara: primero vertebrados sin mandíbula, después la mandíbula a partir de un arco branquial, después los huesos y las aletas pares. Cada paso reutiliza algo que ya existía.`]}]},
formulas:[
{n:'Fuerza conjunta de los pies',f:r`F=n\,f`,d:'Número de pies por fuerza de cada uno, si tiran a la vez.'},
{n:'Tope de una ventosa',f:r`F_{max}=p_{ext}\,A`,d:r`Con la presión atmosférica, $10\ud{N}$ por centímetro cuadrado.`},
{n:'Registro que falta',f:r`f=\frac{t_{molecular}-t_{f\acute{o}sil}}{t_{molecular}}`,d:'Parte del tiempo sin fósiles conocidos.'}],
ejemplo:{t:'La estrella contra la almeja',p:[
r`Una estrella aplica 380 pies, cada uno capaz de tirar con $0,08\ud{N}$. El aductor de la almeja resiste $25\ud{N}$. ¿Puede abrirla? ¿Y si solo la mitad de los pies agarra bien?`,
{pasos:[
['Fuerza total',r`$380\cdot0,08=30,4\ud{N}$.`],
['Comparación',r`$30,4>25$: sí, aunque con poco margen.`],
['Con la mitad',r`$15,2\ud{N}$: no basta de golpe.`],
['Pero','La tracción mantenida fatiga al músculo del bivalvo, que es de contracción lenta pero no infatigable. Con horas, la rendija acaba apareciendo.']]}],
fin:['Basta con un milímetro de abertura: la estrella mete su estómago evertido y empieza a digerir. El cálculo de fuerza explica solo la mitad de la historia.'],
comprueba:[['380*0.08[N]',30.4,'N'],['380*0.08/2',15.2,''],['380*0.08[N]/(25[N])',1.216,'']]},
ejercicios:[
{nivel:'base',p:'Una estrella tiene 5 brazos con 240 pies cada uno. ¿Cuántos pies tiene?',calc:'5*240',r:1200,u:'',pista:'Multiplica.',sol:r`$1200$ pies ambulacrales.`},
{nivel:'base',p:'Cada pie tira con 0,05 N. ¿Qué fuerza total hacen 1200, en newtons?',calc:'1200*0.05[N]',r:60,u:'N',pista:'Multiplica.',sol:r`$60\ud{N}$, el peso de unos 6 kg.`},
{nivel:'intermedio',p:'Una ventosa tiene 1,5 mm de radio. ¿Qué fuerza máxima hace con la presión atmosférica, en newtons?',calc:'101325[Pa]*pi*(1.5[mm])^2',r:.716,u:'N',pista:r`$pA$.`,sol:r`$101\,325\cdot7,07\cdot10^{-6}=0,716\ud{N}$. En la práctica se queda muy por debajo.`},
{nivel:'intermedio',p:'Los moleculares datan la separación hace 550 millones de años y el primer fósil tiene 520. ¿Qué porcentaje del tiempo falta en el registro?',calc:'(550-520)/550',r:5.45,u:'%',pista:'Divide la diferencia.',sol:r`$5,45\ud{\%}$.`},
{nivel:'carrera',p:'Los vertebrados duplicaron su genoma dos veces. Si el anfioxo tiene 1 copia de un gen, ¿cuántas puede tener un vertebrado como máximo?',calc:'2^2',r:4,u:'',pista:'Dos duplicaciones completas.',sol:r`$4$ copias. Muchas se han perdido después, pero los grupos de genes Hox siguen siendo cuatro en la mayoría.`},
{nivel:'carrera',p:'Una estrella mantiene 20 N durante 4 horas. ¿Cuántos julios gasta si su rendimiento es tal que consume 0,5 W?',calc:'0.5[W]*4[h]',r:7200,u:'J',pista:'Potencia por tiempo.',sol:r`$7200\ud{J}$. Mantener una fuerza sin moverse consume poco: es la ventaja de la estrategia.`}],
errores:[
['Creer que los equinodermos son animales radiales primitivos','Su larva es bilateral: la simetría radial es secundaria.'],
['Pensar que tenemos notocorda de adultos','Queda solo el núcleo de los discos intervertebrales.'],
['Llamar pez a un anfioxo','No es un vertebrado: no tiene vértebras ni cráneo.']],
test:[
['base','¿Qué usan los equinodermos para moverse?',['Un sistema de canales de agua con pies y ventosas','Músculos unidos a un esqueleto externo rígido','Cilios repartidos por toda la superficie de la piel'],0,'Es el sistema ambulacral.'],
['base','¿Dónde vive un equinodermo?',['En ríos y lagos','En el mar','En suelos húmedos'],1,'No hay ninguno de agua dulce.'],
['base','¿Qué es la notocorda?',['Un hueso del cráneo de los peces óseos','Un músculo largo situado en el dorso','Una varilla flexible a lo largo del dorso'],2,'Da rigidez sin impedir doblarse.'],
['intermedio','¿Qué simetría tiene la larva de una estrella de mar?',['Bilateral','Radial de cinco radios','Ninguna'],0,'La radial aparece en la metamorfosis.'],
['intermedio','¿Qué queda en nosotros de las hendiduras faríngeas?',['Los pulmones','El oído medio y las paratiroides','El estómago'],1,'Se reutilizaron.'],
['intermedio','¿Qué pariente está más cerca de los vertebrados?',['El anfioxo','La estrella de mar','Los tunicados'],2,'Aunque su larva los disimule.'],
['carrera','¿Qué le permite a la estrella abrir una almeja?',['Sumar muchas fuerzas pequeñas y mantenerlas durante horas','Un ácido que disuelve la concha del bivalvo','Un golpe seco dado con el disco central'],0,'El aductor se fatiga.'],
['carrera','¿Qué mostró el genoma del anfioxo?',['Que los tunicados no son cordados','Que conserva la organización ancestral casi intacta','Que los vertebrados no duplicaron su genoma'],1,'Y que los tunicados están muy reorganizados.'],
['carrera','¿Qué resultaron ser los conodontos?',['Restos de esponjas silíceas','Dientes de moluscos antiguos','Vertebrados primitivos'],2,'Se supo en 1983.']],
resumen:['Los equinodermos son deuteróstomos con simetría radial secundaria y sistema ambulacral.','Los cordados tienen notocorda, tubo nervioso dorsal, hendiduras faríngeas y cola postanal.','Tunicados y anfioxos enmarcan el origen de los vertebrados.','Dos duplicaciones del genoma dieron material para la cabeza de los vertebrados.'],
fuentes:[BIO('28.7','Superphylum Deuterostomia','28-7-superphylum-deuterostomia'),BIO('29.1','Chordates','29-1-chordates'),wiki('Echinodermata','Echinodermata'),wiki('Chordata','Chordata')]
})

ampliar('B09.06',{
minutos:50,
pregunta:'¿Cómo se nada sin hundirse y sin gastar una fortuna?',
clave:r`Ajustando la flotabilidad y aprovechando el agua. Un pez óseo lleva una **vejiga natatoria** que le permite quedarse a media agua sin mover una aleta; un tiburón, sin vejiga, ha de nadar o usar un hígado lleno de aceite. Y todos respiran con branquias que extraen oxígeno de un medio que tiene treinta veces menos que el aire.`,
objetivos:['Distinguir agnatos, condrictios y osteíctios.','Explicar la flotabilidad y la vejiga natatoria.','Describir el intercambio en contracorriente de las branquias.','Calcular empujes, volúmenes y eficacia branquial.'],
requiere:['B09.05'],
abre:['B09.07','B11.05'],
matematicas:[
{t:'Empuje de Arquímedes',p:[
r`Un cuerpo sumergido recibe un empuje igual al peso del agua que desplaza. Flota a media agua si su densidad media iguala a la del agua.`]},
{nivel:'intermedio',t:'Qué fracción de gas hace falta',p:[
r`Si el cuerpo tiene densidad $\rho_c$ y el agua $\rho_a$, la fracción de volumen de gas necesaria es $f=\frac{\rho_c-\rho_a}{\rho_c}$, despreciando la masa del gas.`]}],
niveles:{
base:[
{t:'Tres grupos',p:[
{tabla:{cab:['Grupo','Esqueleto','Rasgos','Ejemplos'],filas:[['Agnatos','Cartílago, sin mandíbula','Boca circular, sin aletas pares','Lamprea, mixino'],['Condrictios','Cartílago','Escamas de dentículos, sin vejiga','Tiburón, raya, quimera'],['Osteíctios','Hueso','Vejiga natatoria, opérculo','Desde la sardina al celacanto']]}},
'Los peces no son un grupo natural: un celacanto está más emparentado con nosotros que con un atún. «Pez» describe una forma de vida, no una rama del árbol.',
'Hay unas 35 000 especies de peces, más que todos los demás vertebrados juntos. Casi todas son teleósteos, el grupo que incluye la inmensa mayoría de los peces óseos actuales.']},
{t:'Mantenerse a media agua',p:[
'El músculo y el hueso pesan más que el agua. Para no hundirse hay varias soluciones:',
{lista:['**Vejiga natatoria.** Un saco de gas cuyo volumen se regula. Cuesta poco mantenerla.','**Hígado con aceite.** En tiburones, hasta una cuarta parte de su peso, con escualeno, que es menos denso que el agua.','**Nadar sin parar.** Las aletas pectorales funcionan como alas y generan sustentación.','**Cuerpo gelatinoso.** En peces abisales, con músculo reducido y mucha agua.']},
'Un pez con vejiga que sube deprisa tiene un problema: el gas se expande. Por eso los peces que se pescan a mucha profundidad suben con los ojos saltones y el estómago fuera.']}],
intermedio:[
{t:'Branquias a contracorriente',p:[
'El agua tiene unos 7 mg de oxígeno por litro y el aire, unos 280. Extraerlo exige mover mucha agua y hacerlo bien.',
{pasos:[
['Entrada','El pez abre la boca y cierra el opérculo.'],
['Paso','El agua cruza las laminillas branquiales en un sentido.'],
['Contracorriente','La sangre circula en el sentido contrario.'],
['Resultado','La sangre que sale se encuentra siempre con agua más rica en oxígeno que ella: la diferencia se mantiene a lo largo de todo el recorrido.']]},
{figura:esquema({alto:180,titulo:'Intercambio en contracorriente en una branquia',piezas:[['trazo','M60 60h420v26h-420z',{relleno:'var(--c4)'}],['trazo','M60 110h420v26h-420z',{relleno:'var(--c1)'}],['flecha',80,73,440,73,'agua'],['flecha',460,123,100,123,'sangre'],['texto',270,45,'100 % de oxígeno a la entrada del agua'],['texto',270,160,'la sangre sale con más del 80 %']]}),pie:'Con los dos flujos en el mismo sentido no se pasaría del 50 %.'},
'Por eso un pez extrae del 70 al 85 % del oxígeno del agua, mientras que nuestros pulmones se quedan en torno al 25 % del aire que entra.']},
{t:'Nadar y detectar',p:[
'La mayoría de los peces nada doblando el cuerpo en ondas que recorren la cola. La **línea lateral** es un canal lleno de células sensibles al movimiento del agua: detecta corrientes, obstáculos y a otros peces, y permite nadar en banco con precisión milimétrica y en total oscuridad.',
'Los tiburones añaden las ampollas de Lorenzini, que detectan campos eléctricos de millonésimas de voltio por centímetro, suficiente para encontrar un pez escondido en la arena por la actividad de sus músculos.']}],
carrera:[
{t:'El coste de la vejiga',p:[
{f:r`f=\frac{\rho_c-\rho_a}{\rho_c}`},
r`Un pez de densidad $1075\ud{kg/m^3}$ en agua de mar a $1025$ necesita un $4,7\ud{\%}$ de su volumen en gas. En agua dulce, con $1000$, necesita un $7\ud{\%}$: las vejigas de los peces de río son proporcionalmente mayores.`,
r`El gas se ajusta con una glándula que lo secreta contra gradiente, aprovechando que la hemoglobina suelta oxígeno al acidificarse, y una red de capilares en contracorriente, la *rete mirabile*, que lo concentra. Con ella, un pez a $1000\ud{m}$ llena la vejiga contra una presión de $100$ atmósferas.`,
r`Subir deprisa es peligroso: por la ley de Boyle, $pV$ es constante, y a la mitad de presión el gas dobla su volumen. Los peces ajustan despacio, y por eso los que se suben en una red no sobreviven.`]},
{t:'Sangre caliente en agua fría',p:[
r`Casi todos los peces tienen la temperatura del agua. Unos pocos, como el atún rojo y el tiburón blanco, conservan el calor de sus músculos con redes de capilares en contracorriente y mantienen partes del cuerpo hasta $10$ o $15\ud{^\circ C}$ por encima del agua.`,
r`Esto les permite nadar rápido en aguas frías y cazar a más profundidad. En 2015 se describió el primer pez con el cuerpo entero templado, el pez luna *Lampris guttatus*, que calienta la sangre en sus branquias con el mismo truco.`,
r`El atún rojo del Atlántico cruza el océano, entra en el Mediterráneo a desovar y alcanza los $70\ud{km/h}$ en carrera corta. Su pesquería se derrumbó y se ha recuperado en parte gracias a cuotas estrictas desde 2008.`]},
{t:'Los peces que salieron',p:[
r`Los **sarcopterigios**, peces de aletas lobuladas, tienen en la aleta un esqueleto con un hueso, luego dos, luego muchos: la misma disposición que nuestro brazo. De ese grupo salieron los tetrápodos. Sobreviven el celacanto, redescubierto en 1938 en Sudáfrica cuando se le creía extinguido hacía 66 millones de años, y los peces pulmonados, que respiran aire y pueden pasar la sequía enterrados en el barro.`,
r`*Tiktaalik*, hallado en 2004 en el Ártico canadiense en rocas de $375$ millones de años buscadas a propósito por su edad y su tipo, tiene cuello, costillas robustas y una aleta con muñeca. Es uno de los fósiles de transición mejor documentados, y se encontró porque la teoría predijo dónde buscar.`]}]},
formulas:[
{n:'Empuje',f:r`E=\rho_a\,V\,g`,d:'Peso del agua desplazada.'},
{n:'Fracción de gas necesaria',f:r`f=\frac{\rho_c-\rho_a}{\rho_c}`,d:'Para flotar a media agua.'},
{n:'Ley de Boyle',f:r`p_1V_1=p_2V_2`,d:'A temperatura constante. Explica lo que pasa al subir.'},
{n:'Eficacia branquial',f:r`E=\frac{c_{entra}-c_{sale}}{c_{entra}}`,d:'En peces, del 70 al 85 %.'}],
ejemplo:{t:'La vejiga de un pez de río',p:[
r`Un pez de $1,2\ud{kg}$ tiene una densidad media sin gas de $1070\ud{kg/m^3}$ y vive en agua dulce, a $1000$. ¿Qué volumen de gas necesita? Si baja de $0$ a $20\ud{m}$, ¿qué le pasa a ese gas?`,
{pasos:[
['Volumen del pez',r`$\frac{1,2}{1070}=1,121\ud{L}$.`],
['Fracción de gas',r`$f=\frac{1070-1000}{1070}=6,54\ud{\%}$.`],
['Volumen de gas',r`$0,0654\cdot1,121=73,3\ud{mL}$.`],
['A 20 m',r`La presión pasa de $1$ a $3$ atmósferas. Por Boyle, el gas se comprime a $\frac{73,3}{3}=24,4\ud{mL}$, y el pez se hunde si no secreta más.`]]}],
fin:['Ajustar la vejiga lleva horas, porque secretar gas contra presión es lento. Por eso muchos peces viven en una franja de profundidad estrecha.'],
comprueba:[['1.2[kg]/(1070[kg/m^3])',1.121,'L'],['(1070-1000)/1070',6.54,'%'],['1.2/1070*1000*1000*0.0654/3',24.4,'']]},
ejercicios:[
{nivel:'base',p:'El agua tiene 7 mg de oxígeno por litro y el aire, 280. ¿Cuántas veces menos tiene el agua?',calc:'280/7',r:40,u:'',pista:'Divide.',sol:r`$40$ veces menos. De ahí el esfuerzo de las branquias.`},
{nivel:'base',p:'Un tiburón de 200 kg tiene un hígado que es el 20 % de su peso. ¿Cuántos kilos pesa el hígado?',calc:'200*0.2',r:40,u:'',pista:'Es un porcentaje.',sol:r`$40$ kilos, lleno de aceite menos denso que el agua.`},
{nivel:'intermedio',p:'Un pez extrae el 80 % del oxígeno del agua y pasa 300 L al día con 7 mg/L. ¿Cuántos miligramos capta?',calc:'300[L]*7[mg/L]*0.8',r:1680,u:'mg',pista:'Caudal por concentración por eficacia.',sol:r`$300\cdot7\cdot0,8=1680$ miligramos al día.`},
{nivel:'intermedio',p:'Un pez con 60 mL de gas en la vejiga baja de 1 a 4 atmósferas. ¿A cuántos mililitros se reduce el gas?',calc:'60/4',r:15,u:'',pista:'Ley de Boyle.',sol:r`$15\ud{mL}$. Tendría que secretar gas para compensar.`},
{nivel:'carrera',p:'Un pez de densidad 1080 vive en mar de 1025. ¿Qué porcentaje de su volumen debe ser gas?',calc:'(1080-1025)/1080',r:5.09,u:'%',pista:r`$\frac{\rho_c-\rho_a}{\rho_c}$.`,sol:r`$5,09\ud{\%}$. En agua dulce necesitaría un $7,4\ud{\%}$.`},
{nivel:'carrera',p:'Un atún mantiene el músculo a 25 °C en agua a 12. ¿Cuántos grados de diferencia conserva?',calc:'25-12',r:13,u:'',pista:'Resta.',sol:r`$13$ grados, gracias a una red de capilares en contracorriente.`}],
errores:[
['Creer que «pez» es un grupo natural','Un celacanto está más cerca de nosotros que de un atún.'],
['Pensar que los tiburones tienen vejiga natatoria','No la tienen: usan el hígado y el movimiento.'],
['Decir que las branquias funcionan como nuestros pulmones','El flujo es continuo y en contracorriente, y extraen mucho más.']],
test:[
['base','¿Qué grupo no tiene mandíbulas?',['Los agnatos, como la lamprea','Los tiburones y las rayas del mar','Los peces óseos de los ríos'],0,'Tienen boca circular.'],
['base','¿Para qué sirve la vejiga natatoria?',['Para respirar fuera del agua','Para ajustar la flotabilidad','Para digerir las presas grandes'],1,'Regula el volumen de gas.'],
['base','¿Qué detecta la línea lateral?',['El movimiento del agua alrededor','La luz que llega de la superficie','La salinidad del agua del mar'],0,'Permite nadar en banco a oscuras.'],
['intermedio','¿Por qué el intercambio en contracorriente es tan eficaz?',['Porque el agua pasa dos veces seguidas por la branquia','Porque la sangre circula bastante más deprisa que el agua','Porque mantiene la diferencia de oxígeno a lo largo de todo el recorrido'],2,'Con flujos paralelos no se pasaría del 50 %.'],
['intermedio','¿Qué detectan las ampollas de Lorenzini?',['Campos eléctricos muy débiles','Olores disueltos','Cambios de presión atmosférica'],0,'Localizan presas enterradas.'],
['intermedio','¿Qué le ocurre a un pez con vejiga que sube muy deprisa?',['Se le enfría la sangre de golpe','El gas de la vejiga se expande y lo daña','Pierde las escamas'],1,'Por la ley de Boyle.'],
['carrera','¿Por qué la vejiga de un pez de río es proporcionalmente mayor?',['Porque el agua dulce es menos densa y hace falta más gas','Porque los ríos llevan bastante menos oxígeno','Porque los peces de río nadan más despacio'],0,r`$f$ aumenta al bajar $\rho_a$.`],
['carrera','¿Qué consigue el atún rojo con sus redes de capilares?',['Filtrar más oxígeno del agua fría','Conservar el calor de sus músculos','Reducir el peso de su esqueleto'],1,'Hasta 15 grados por encima del agua.'],
['carrera','¿Por qué es notable el hallazgo de Tiktaalik?',['Porque es el pez vivo más antiguo que se conoce','Porque demostró que los peces nunca salieron del agua','Porque se buscó en rocas de la edad y el tipo que predecía la teoría'],2,'Tiene cuello y una aleta con muñeca.']],
resumen:['Agnatos, condrictios y osteíctios reparten a los peces, que no son un grupo natural.','La flotabilidad se resuelve con vejiga, hígado graso o nadando sin parar.','Las branquias en contracorriente extraen hasta el 85 % del oxígeno.','De los peces de aletas lobuladas salieron los tetrápodos.'],
fuentes:[BIO('29.2','Fishes','29-2-fishes'),BIO('29.1','Chordates','29-1-chordates'),wiki('Pez','Pez'),wiki('Osteichthyes','Osteichthyes')]
})

ampliar('B09.07',{
minutos:50,
pregunta:'¿Qué hizo falta para dejar de volver al agua a poner huevos?',
clave:r`Un huevo con piscina incorporada. Los anfibios salieron a tierra pero siguen atados al agua: su piel es permeable y sus huevos, sin cubierta, se secan. Los reptiles inventaron el **huevo amniótico**, con membranas que rodean al embrión de líquido, y una piel impermeable con escamas. Con eso el grupo colonizó desiertos y, más tarde, el aire y el mar.`,
objetivos:['Describir la piel y el ciclo de los anfibios.','Explicar el huevo amniótico y sus membranas.','Comparar los grupos de reptiles y situar a las aves.','Calcular pérdida de agua, temperatura y sexo según incubación.'],
requiere:['B09.06'],
abre:['B09.08','B09.09','B11.06'],
matematicas:[
{t:'Pérdida por la superficie',p:[
r`Si se pierden $w$ gramos de agua por centímetro cuadrado y hora, un animal con $A$ centímetros cuadrados pierde $wA$ cada hora. Cuanto menor el animal, mayor la superficie por gramo.`]},
{nivel:'intermedio',t:'Una transición brusca',p:[
r`Una respuesta en forma de S se describe con $p=\frac1{1+e^{-(T-T_0)/s}}$. Con $s$ pequeño, el cambio ocurre en menos de un grado.`]}],
niveles:{
base:[
{t:'Anfibios: la piel lo es todo',p:[
{tabla:{cab:['Grupo','Rasgos','Ejemplos'],filas:[['Anuros','Sin cola de adultos, patas saltadoras','Rana, sapo'],['Urodelos','Con cola','Salamandra, tritón'],['Gimnofiones','Sin patas, excavadores tropicales','Cecilias']]}},
'Su piel es fina, húmeda y muy permeable: respiran en parte por ella y absorben agua sin beber. Eso los ata a ambientes húmedos y los hace muy sensibles a la contaminación.',
'Casi todos ponen huevos sin cáscara en el agua, de donde sale un renacuajo que respira por branquias y se transforma. Hay excepciones: la salamandra alpina pare crías ya formadas.',
'Desde los años ochenta, un hongo, *Batrachochytrium dendrobatidis*, ha causado el declive de cientos de especies en todo el mundo, una de las peores epidemias documentadas en fauna silvestre.']},
{t:'El huevo que cambió la historia',p:[
{lista:['**Amnios.** Una bolsa llena de líquido donde flota el embrión: la piscina que se lleva consigo.','**Corion.** Rodea todo y permite el intercambio de gases.','**Alantoides.** Recoge los desechos y ayuda a respirar.','**Saco vitelino.** La despensa.','**Cáscara.** Porosa para el gas, impermeable para el agua.']},
'Con esto se pueden poner huevos en tierra seca. Los vertebrados que lo tienen, reptiles, aves y mamíferos, se llaman **amniotas**. En los mamíferos placentarios las mismas membranas forman la placenta.']}],
intermedio:[
{t:'Quién es quién entre los reptiles',p:[
{tabla:{cab:['Grupo','Ejemplos','Notas'],filas:[['Escamosos','Lagartos, serpientes','El grupo más numeroso, unas 11 000 especies'],['Quelonios','Tortugas','Caparazón formado por costillas fusionadas'],['Crocodilianos','Cocodrilos, caimanes','Corazón de cuatro cavidades. Parientes de las aves'],['Aves','Todas','Son dinosaurios terópodos vivos']]}},
'En la clasificación actual, **reptil** solo forma un grupo natural si se incluyen las aves. Un cocodrilo está más emparentado con un gorrión que con un lagarto.',
'Ser **ectotermo** no es un defecto. Un lagarto gasta del orden de diez veces menos energía que un mamífero de su tamaño y puede vivir con muy poca comida, aunque depende del sol para estar activo.']},
{t:'Termorregular sin quemar comida',p:[
'Un reptil regula su temperatura moviéndose: se expone al sol, se aplasta contra una roca caliente, se mete a la sombra, cambia de postura o de color. Muchos lagartos mantienen su temperatura corporal en una franja más estrecha de lo que uno esperaría.',
'El precio es la dependencia del clima. En un día nublado, un lagarto no caza. Por eso los ectotermos dominan en climas cálidos y los endotermos ganan terreno en los fríos y en la noche.']}],
carrera:[
{t:'Cuánta agua pierde una rana',p:[
r`La piel de la mayoría de los anfibios ofrece tan poca resistencia al vapor como una superficie de agua libre. Eso significa que una rana pierde agua casi como un charco de su tamaño.`,
{f:r`\frac{\dot m}{m}\propto\frac AV\propto\frac1L`},
r`Un animal pequeño tiene más superficie por gramo y se seca antes. Por eso las ranas pequeñas son nocturnas o viven en el agua, y las especies de clima seco tienen adaptaciones llamativas: la rana mona sudamericana segrega una cera lipídica y se la extiende con las patas, lo que reduce su pérdida hasta niveles de reptil.`,
r`Algunas ranas de zonas frías sobreviven congeladas: acumulan glucosa como anticongelante, dejan que se forme hielo fuera de sus células y detienen el corazón durante semanas.`]},
{t:'El sexo lo decide la temperatura',p:[
r`En muchas tortugas y en todos los cocodrilos no hay cromosomas sexuales: el sexo depende de la temperatura del nido durante un periodo concreto del desarrollo. En las tortugas marinas, por encima de unos $29\ud{^\circ C}$ salen sobre todo hembras; por debajo, machos.`,
{f:r`p=\frac1{1+e^{-(T-T_0)/s}}`},
r`La transición es brusca: en menos de dos grados se pasa de casi todo machos a casi todo hembras. Con el calentamiento, algunas poblaciones de tortuga verde en el norte de la Gran Barrera producen más del $99\ud{\%}$ de hembras. Se trabaja en sombrear y regar nidos como medida de urgencia.`]},
{t:'Las aves son dinosaurios',p:[
r`Las pruebas se acumularon durante un siglo: *Archaeopteryx*, hallado en 1861, con plumas y dientes; después decenas de dinosaurios emplumados en China desde 1996; la misma disposición de huesos en la muñeca y el tobillo; y la estructura interna del hueso.`,
r`Los melanosomas fósiles, los orgánulos que dan color, conservan su forma y permiten reconstruir el color de algunos dinosaurios: *Anchiornis* era negro y blanco con una cresta rojiza.`,
r`Las plumas aparecieron antes que el vuelo, probablemente para aislar y para exhibirse, y se reclutaron después. Es un ejemplo de **exaptación**: una estructura que surge para una cosa y acaba usándose para otra ([[B05.06]]).`]}]},
formulas:[
{n:'Pérdida de agua',f:r`\dot m=w\,A`,d:'Por unidad de superficie y tiempo.'},
{n:'Pérdida relativa',f:r`\frac{\dot m}{m}\propto\frac1L`,d:'Los pequeños se secan antes.'},
{n:'Proporción de hembras',f:r`p=\frac1{1+e^{-(T-T_0)/s}}`,d:r`$T_0$ es la temperatura que da la mitad de cada sexo.`},
{n:'Gasto de un ectotermo',f:r`P\approx\frac{P_{endotermo}}{10}`,d:'A igual masa y temperatura corporal.'}],
ejemplo:{t:'Nidos más calientes',p:[
r`En una playa, $T_0=29,0\ud{^\circ C}$ y $s=0,4$. La arena está a $29,5$. ¿Qué porcentaje de hembras sale? ¿Y si sube a $30,5$?`,
{pasos:[
['A 29,5',r`$p=\frac1{1+e^{-0,5/0,4}}=\frac1{1+e^{-1,25}}=0,777$.`],
['A 30,5',r`$p=\frac1{1+e^{-3,75}}=0,977$.`],
['Diferencia','Un grado más pasa del 78 al 98 % de hembras.'],
['Lectura','Con pocos machos, una población puede seguir reproduciéndose un tiempo, porque un macho fecunda a varias hembras, pero el margen se agota.']]}],
fin:['Es un sistema que funcionó durante cien millones de años con un clima que cambiaba despacio. Lo que falla ahora es la velocidad del cambio, no el mecanismo.'],
comprueba:[['1/(1+exp(-0.5/0.4))',77.7,'%'],['1/(1+exp(-1.5/0.4))',97.7,'%']]},
ejercicios:[
{nivel:'base',p:'Una rana de 40 g pierde 0,8 g de agua por hora. ¿Qué porcentaje de su masa pierde en 3 horas?',calc:'0.8*3/40',r:6,u:'%',pista:'Calcula la pérdida total.',sol:r`$2,4$ de $40$ gramos: un $6\ud{\%}$.`},
{nivel:'base',p:'Un lagarto gasta la décima parte que un mamífero de su tamaño, que consume 20 kJ al día. ¿Cuántos kilojulios gasta?',calc:'20/10',r:2,u:'',pista:'Divide.',sol:r`$2\ud{kJ}$ al día. Con un insecto al día le sobra.`},
{nivel:'intermedio',p:'Con T₀ = 29 °C y s = 0,5, ¿qué porcentaje de hembras salen a 30 °C?',calc:'1/(1+exp(-1/0.5))',r:88.1,u:'%',pista:'Sustituye en la fórmula.',sol:r`$\frac1{1+e^{-2}}=88,1\ud{\%}$.`},
{nivel:'intermedio',p:'Hay 11 000 especies de escamosos y 360 de tortugas. ¿Cuántas veces más escamosos?',calc:'11000/360',r:30.6,u:'',pista:'Divide.',sol:r`$30,6$ veces más.`},
{nivel:'carrera',p:'Dos ranas esféricas miden 2 y 8 cm de diámetro. ¿Cuántas veces más deprisa pierde agua la pequeña, en proporción a su masa?',calc:'8/2',r:4,u:'',pista:r`La pérdida relativa va con $\frac1L$.`,sol:r`$4$ veces. Por eso las ranas diminutas son nocturnas o acuáticas.`},
{nivel:'carrera',p:'Una playa pasa de 29,2 a 30,2 °C con T₀ = 29 y s = 0,4. ¿Cuántos puntos porcentuales sube la proporción de hembras?',calc:'(1/(1+exp(-1.2/0.4))-1/(1+exp(-0.2/0.4)))*100',r:33.01,u:'',pista:'Calcula los dos valores y resta.',sol:r`De $62,2$ a $95,3\ud{\%}$: $33,01$ puntos. Un grado basta para desequilibrar la población.`}],
errores:[
['Creer que los anfibios beben agua','La absorben por la piel, sobre todo por una zona del vientre.'],
['Pensar que reptil incluye a todos los descendientes menos las aves','Así no es un grupo natural: las aves son reptiles.'],
['Decir que los reptiles son de sangre fría','Su sangre puede estar más caliente que la nuestra: la calientan con el sol, no quemando comida.']],
test:[
['base','¿Por qué los anfibios dependen de la humedad?',['Porque no tienen pulmones de ninguna clase','Porque sus huevos tienen una cáscara muy dura','Porque su piel es permeable y pierden agua'],2,'Respiran en parte por ella.'],
['base','¿Qué membrana rodea al embrión de líquido?',['El corion','El amnios','El saco vitelino'],1,'Es la piscina que se lleva consigo.'],
['base','¿Qué animal está más emparentado con un gorrión?',['Una serpiente de cascabel','Una salamandra común','Un cocodrilo'],2,'Aves y crocodilianos son arcosaurios.'],
['intermedio','¿Qué permite el huevo amniótico?',['Respirar bajo el agua sin branquias','Crecer sin tener que mudar la piel','Poner huevos en tierra seca'],2,'Fue clave para colonizar el interior.'],
['intermedio','¿Cómo regula su temperatura un lagarto?',['Tiritando y sudando como nosotros','Moviéndose entre sol y sombra','Cambiando el ritmo de su corazón'],1,'Y cambiando de postura o de color.'],
['intermedio','¿Qué amenaza global sufren los anfibios?',['Una bacteria que se come los huevos','Un virus propagado por las aves','Un hongo que ataca su piel'],2,'Batrachochytrium dendrobatidis.'],
['carrera','¿Qué determina el sexo en los cocodrilos?',['Unos cromosomas X e Y como los nuestros','La alimentación de la madre','La temperatura del nido'],2,'No tienen cromosomas sexuales.'],
['carrera','¿Qué hace la rana mona para no secarse?',['Entierra todo el cuerpo en el barro húmedo','Reduce su ritmo cardíaco justo a la mitad','Se cubre de una cera lipídica con las patas'],2,'Pierde tan poca agua como un reptil.'],
['carrera','¿Para qué surgieron las plumas?',['Para volar desde el principio','Para aislar y exhibirse, antes del vuelo','Para nadar mejor en el agua'],1,'Es un caso de exaptación.']],
resumen:['Los anfibios tienen piel permeable y dependen del agua para reproducirse.','El huevo amniótico permitió poner en tierra seca.','Reptil solo es un grupo natural si incluye a las aves.','En muchos reptiles la temperatura del nido decide el sexo.'],
fuentes:[BIO('29.3','Amphibians','29-3-amphibians'),BIO('29.4','Reptiles','29-4-reptiles'),wiki('Amphibia','Amphibia'),wiki('Amniota','Amniota')]
})

ampliar('B09.08',{
minutos:55,
pregunta:'¿Cuánto cuesta volar y por qué compensa?',
clave:r`Volar cuesta entre diez y quince veces más energía por segundo que estar quieto, pero mueve un kilómetro por mucha menos energía que correr. Por eso un ave pequeña cruza el Sáhara y un ratón no. Todo en su cuerpo está al servicio de eso: huesos huecos, sacos aéreos, un pulmón que no vacía nunca y un corazón enorme.`,
objetivos:['Relacionar la anatomía de un ave con el vuelo.','Explicar el pulmón de flujo unidireccional.','Entender la migración y su orientación.','Calcular potencia de vuelo, coste de transporte y consumo de grasa.'],
requiere:['B09.07'],
abre:['B09.10','B09.11','B14.03'],
matematicas:[
{t:'Energía de la grasa',p:[
r`Un gramo de grasa da unos $39\ud{kJ}$, y el cuerpo la usa con un rendimiento cercano al $25\ud{\%}$: unos $9,8\ud{kJ}$ de trabajo útil por gramo.`]},
{nivel:'intermedio',t:'Coste de transporte',p:[
r`$C=\frac{P}{m\,v}$, en julios por kilogramo y metro. Permite comparar a un gorrión con un caballo y con un coche.`]}],
niveles:{
base:[
{t:'Un cuerpo hecho para el aire',p:[
{tabla:{cab:['Rasgo','Para qué'],filas:[['Plumas','Superficie de ala ligera, aislamiento, impermeabilidad'],['Huesos huecos con refuerzos','Resistencia con poco peso'],['Quilla en el esternón','Anclaje de los músculos del vuelo, hasta un cuarto del peso'],['Sin dientes, con molleja','Peso fuera de la cabeza'],['Un solo ovario funcional','Ahorro de peso'],['Sacos aéreos','Respiración eficaz y refrigeración']]}},
'Hay unas 11 000 especies de aves. No todas vuelan: avestruces, pingüinos y kiwis perdieron el vuelo, casi siempre en islas sin depredadores o al especializarse en nadar.']},
{t:'Un pulmón que no se vacía',p:[
'Nuestro pulmón es un saco que entra y sale: el aire viejo se mezcla con el nuevo. El de un ave es un tubo por el que el aire pasa siempre en el mismo sentido, gracias a unos sacos que funcionan como fuelles.',
{pasos:[
['Primera inspiración','El aire llena los sacos de atrás.'],
['Primera espiración','Pasa de los sacos al pulmón.'],
['Segunda inspiración','El aire usado va a los sacos de delante.'],
['Segunda espiración','Sale al exterior.']]},
'Hacen falta dos ciclos, y el resultado es que por el pulmón circula siempre aire fresco. Por eso un ánsar indio cruza el Himalaya a casi 9000 metros, donde un mamífero de su tamaño no se mantendría consciente.']}],
intermedio:[
{t:'Las cuentas del vuelo',p:[
'Volar tiene dos costes que tiran en sentidos opuestos. A poca velocidad cuesta mucho sostenerse, porque hay que empujar aire hacia abajo sin ayuda. A mucha velocidad cuesta mucho vencer el rozamiento. En medio hay un mínimo.',
{figura:grafica({x:[0,25],y:[0,40],ejeX:'velocidad (m/s)',ejeY:'potencia (W)',titulo:'Potencia necesaria para volar según la velocidad',series:[{f:v=>v>1?120/v+0.006*v**3:NaN,nombre:'total'},{f:v=>v>1?120/v:NaN,nombre:'sostenerse'},{f:v=>0.006*v**3,nombre:'rozamiento'}]}),pie:'La curva en U explica por qué cada ave tiene una velocidad de crucero preferida.'},
'Dos velocidades importan: la de potencia mínima, que permite estar más tiempo en el aire, y la de alcance máximo, algo mayor, que permite llegar más lejos con el mismo combustible. Un ave que migra usa la segunda.']},
{t:'Migrar',p:[
'Cerca de 2000 especies migran. Antes de salir, un ave acumula grasa hasta doblar su peso, reduce temporalmente el tamaño de su intestino y agranda los músculos del vuelo.',
{tabla:{cab:['Señal','Cómo la usa'],filas:[['El sol','Con compensación de la hora, gracias a su reloj interno'],['Las estrellas','Aprende de joven el centro de rotación del cielo'],['El campo magnético','Detecta la inclinación de las líneas de campo'],['El olfato y los puntos de referencia','Sobre todo al final del viaje']]}},
'El charrán ártico recorre más de 70 000 km al año entre el Ártico y la Antártida. Una aguja colipinta voló en 2022 desde Alaska hasta Tasmania, 13 560 km sin parar, en once días.']}],
carrera:[
{t:'Por qué volar sale barato por kilómetro',p:[
{f:r`C=\frac{P}{m\,v}`},
r`El coste de transporte de un ave ronda $1$ a $3\ud{J/(kg\cdot m)}$; el de un mamífero corredor del mismo tamaño, $5$ a $10$; el de un pez, menos de $1$. Volar es caro por segundo y barato por metro, porque la velocidad es alta.`,
r`Ese número explica la biogeografía: las islas oceánicas se colonizan por aire y por mar, no a pie. Y explica por qué las aves pueden permitirse seguir el verano de un hemisferio a otro mientras los mamíferos terrestres, salvo excepciones, no.`]},
{t:'Un motor con mucha demanda',p:[
r`El músculo del vuelo es de fibras muy aeróbicas, con una densidad de mitocondrias que está entre las mayores de los vertebrados, y recibe sangre de un corazón que en un colibrí late más de mil veces por minuto. Su temperatura corporal ronda los $40\ud{^\circ C}$, y sus pulmones y sacos aéreos disipan el calor sobrante sin sudar, porque las aves no sudan.`,
r`Un colibrí en vuelo estacionario tiene la mayor tasa metabólica por gramo de todos los vertebrados. Para sobrevivir a la noche entra en **torpor**: baja su temperatura y su metabolismo a una fracción, y amanece rígido y frío.`]},
{t:'Contarlas para saber qué pasa',p:[
r`Un trabajo de 2019 estimó que Norteamérica ha perdido unos $2900$ millones de aves desde 1970, casi un tercio del total, sobre todo de especies comunes de campo abierto. En Europa, los seguimientos a largo plazo dan caídas parecidas en aves agrícolas, ligadas a la intensificación del campo.`,
r`Estos números salen de programas de ciencia ciudadana con décadas de datos, y del eco de las bandadas en los radares meteorológicos, que permiten medir el paso migratorio nocturno sin ver un ave.`,
r`La caza de aves que colisionan con edificios y cristaleras, los gatos domésticos y los tendidos eléctricos suman cifras enormes. Medidas sencillas, como marcar los cristales o mantener a los gatos dentro de casa, tienen efecto medible.`]}]},
formulas:[
{n:'Coste de transporte',f:r`C=\frac{P}{m\,v}`,d:'Julios por kilogramo y metro recorrido.'},
{n:'Potencia de vuelo',f:r`P=\frac{k_1}{v}+k_2v^3`,d:'Sostenerse más rozamiento. Da una curva en U.'},
{n:'Autonomía con grasa',f:r`t=\frac{m_{grasa}\cdot39\ud{kJ/g}\cdot\eta}{P}`,d:r`$\eta$ es el rendimiento, cercano a $0,25$.`}],
ejemplo:{t:'Cruzar el mar con 25 gramos de grasa',p:[
r`Un ave de $50\ud{g}$ acumula $25\ud{g}$ de grasa y vuela a $12\ud{m/s}$ gastando $3,5\ud{W}$. ¿Cuántas horas aguanta y cuántos kilómetros recorre?`,
{pasos:[
['Energía útil',r`$25\cdot39\cdot0,25=244\ud{kJ}$.`],
['Tiempo',r`$\frac{244\,000}{3,5}=69\,600\ud{s}=19,3$ horas.`],
['Distancia',r`$69\,600\cdot12=835\ud{km}$.`],
['Coste de transporte',r`$\frac{3,5}{0,05\cdot12}=5,8\ud{J/(kg\cdot m)}$ con el peso de salida, y algo menos a medida que adelgaza.`]]}],
fin:['Con esa autonomía se cruza el Mediterráneo o el Sáhara de noche, y con viento de cola mucho más. Con viento de cara, el mismo ave no llega.'],
comprueba:[['25*39[kJ]*0.25',243.75,'kJ'],['25*39000*0.25/3.5/3600',19.3,''],['25*39000*0.25/3.5*12/1000',836,'']]},
ejercicios:[
{nivel:'base',p:'Un ave pesa 30 g y sus músculos del vuelo son el 25 %. ¿Cuántos gramos pesan?',calc:'30*0.25',r:7.5,u:'',pista:'Es un porcentaje.',sol:r`$7,5$ gramos de músculo.`},
{nivel:'base',p:'Un charrán ártico recorre 70 000 km al año y vive 25 años. ¿Cuántos millones de kilómetros vuela?',calc:'70000*25/1e6',r:1.75,u:'',pista:'Multiplica.',sol:r`$1,75$ millones de kilómetros, más de cuatro veces la distancia a la Luna.`},
{nivel:'intermedio',p:'Un ave de 40 g vuela a 10 m/s con 3 W. ¿Cuál es su coste de transporte, en J por kg y metro?',calc:'3[W]/(0.04[kg]*10[m/s])',r:7.5,u:'J/kg/m',pista:r`$\frac{P}{mv}$.`,sol:r`$\frac{3}{0,4}=7,5$. Es alto porque es un ave pequeña y lenta.`},
{nivel:'intermedio',p:'Un ave con 18 g de grasa gasta 4 W. ¿Cuántas horas vuela, con un rendimiento del 25 %?',calc:'18*39[kJ]*0.25/(4[W])',r:12.2,u:'h',pista:'Calcula la energía útil.',sol:r`$175\,500\ud{J}$ entre $4\ud{W}$ son $43\,875\ud{s}$: $12,2$ horas.`},
{nivel:'carrera',p:'Con P = 120/v + 0,006v³, ¿a qué velocidad en m/s es mínima la potencia?',calc:'(120/(3*0.006))^(1/4)',r:9.04,u:'',pista:'Deriva e iguala a cero.',sol:r`$-\frac{120}{v^2}+0,018v^2=0$, de donde $v=\left(\frac{120}{0,018}\right)^{1/4}=9,04\ud{m/s}$. La velocidad de alcance máximo es algo mayor.`},
{nivel:'carrera',p:'Un colibrí pesa 4 g y gasta 0,7 W en vuelo estacionario. ¿Cuántos watios por kilo son?',calc:'0.7[W]/(4[g])',r:175,u:'W/kg',pista:'Divide.',sol:r`$175\ud{W/kg}$. Un ciclista profesional sostiene unos $5\ud{W/kg}$.`}],
errores:[
['Creer que los huesos huecos hacen al ave mucho más ligera','Pesan poco menos que los macizos: están reforzados por dentro. La ligereza viene de muchas cosas a la vez.'],
['Pensar que las aves migran por el frío','Migran sobre todo por el alimento: se acaban los insectos y las semillas.'],
['Decir que las aves descienden de los reptiles','Son reptiles: dinosaurios terópodos vivos.']],
test:[
['base','¿Qué sujeta los músculos del vuelo?',['La quilla del esternón','El cráneo del ave','La pelvis y el fémur'],0,'Pueden ser un cuarto del peso.'],
['base','¿Cuántas especies de aves hay, aproximadamente?',['Unas 1100','Unas 11 000','Unas 110 000'],1,'Menos que de peces.'],
['base','¿Qué ave recorre más distancia al año?',['El gorrión común de las ciudades','La paloma urbana de las plazas','El charrán ártico'],2,'Más de 70 000 km.'],
['intermedio','¿Qué tiene de especial el pulmón de un ave?',['Que el aire circula siempre en el mismo sentido','Que se llena de agua cuando el ave bucea','Que funciona sin necesidad de sacos aéreos'],0,'Hacen falta dos ciclos respiratorios.'],
['intermedio','¿Por qué la potencia de vuelo tiene forma de U?',['Porque el ave se cansa con el tiempo','Porque sostenerse cuesta más despacio y el rozamiento, más deprisa','Porque el aire se enfría al subir'],1,'Hay una velocidad óptima.'],
['intermedio','¿Qué hace un ave antes de migrar?',['Acumular grasa y agrandar los músculos del vuelo','Mudar todas las plumas de golpe antes de salir','Reducir su temperatura corporal durante el viaje'],0,'Puede doblar su peso.'],
['carrera','¿Por qué volar sale barato por kilómetro?',['Porque el aire empuja al ave sin ningún esfuerzo','Porque gasta muy poca energía por segundo','Porque la velocidad es alta y el coste se reparte'],2,'Por segundo es carísimo.'],
['carrera','¿Qué es el torpor de un colibrí?',['Una bajada nocturna de temperatura y metabolismo','Un sueño profundo sin ningún cambio fisiológico','Una parada completa del corazón durante horas'],0,'Amanece rígido y frío.'],
['carrera','¿Cómo se mide hoy el paso migratorio nocturno?',['Capturando aves con redes cada noche','Con el eco de las bandadas en los radares meteorológicos','Contando nidos en primavera'],1,'Sin necesidad de ver un ave.']],
resumen:['El cuerpo de un ave está organizado alrededor del vuelo.','Su pulmón recibe aire fresco en los dos movimientos respiratorios.','La potencia de vuelo tiene un mínimo a una velocidad concreta.','Volar es caro por segundo y barato por kilómetro, y eso hace posible la migración.'],
fuentes:[BIO('29.5','Birds','29-5-birds'),wiki('Aves','Aves'),wiki('Vuelo de las aves','Vuelo_de_las_aves')]
})

ampliar('B09.09',{
minutos:50,
pregunta:'¿Qué compramos los mamíferos con tanta comida?',
clave:r`Independencia del ambiente. Mantener el cuerpo a $37\ud{^\circ C}$ cuesta diez veces más energía que la vida de un reptil del mismo tamaño, y a cambio permite estar activo de noche, en invierno y en el Ártico, y sostener un cerebro caro. El pelo, la leche, los dientes especializados y un corazón de cuatro cavidades forman parte del mismo paquete.`,
objetivos:['Describir los rasgos de los mamíferos y sus tres linajes.','Explicar la endotermia y sus costes.','Relacionar dentición y dieta.','Calcular metabolismo con la ley de escala y coste de la lactancia.'],
requiere:['B09.07'],
abre:['B09.10','B09.11','B11.03'],
matematicas:[
{t:'Una potencia con exponente fraccionario',p:[
r`$P=a\,m^{0,75}$. Si la masa se multiplica por 16, la potencia se multiplica por $16^{0,75}=8$: el doble de eficiente por kilo.`]},
{nivel:'intermedio',t:'Despejar un exponente',p:[
r`De $y=a x^b$ se saca $b=\frac{\ln(y_2/y_1)}{\ln(x_2/x_1)}$ con dos puntos. Es la pendiente en una gráfica de logaritmos.`]}],
niveles:{
base:[
{t:'Qué nos define',p:[
{lista:['**Pelo.** Aísla, y también sirve de sensor en los bigotes.','**Glándulas mamarias.** Alimento hecho a medida para la cría.','**Tres huesecillos en el oído medio.** Dos vienen de huesos de la mandíbula de los reptiles.','**Mandíbula de un solo hueso** y dientes de varios tipos.','**Diafragma.** Un músculo que separa tórax y abdomen y mejora la ventilación.','**Glóbulos rojos sin núcleo.** Más espacio para la hemoglobina.']},
{tabla:{cab:['Grupo','Reproducción','Ejemplos','Especies'],filas:[['Monotremas','Ponen huevos','Ornitorrinco, equidna','5'],['Marsupiales','Cría muy inmadura que termina en la bolsa','Canguro, zarigüeya','~380'],['Placentarios','Gestación larga con placenta','Casi todos los demás','~6000']]}}]},
{t:'Dientes que cuentan la dieta',p:[
{tabla:{cab:['Diente','Para qué','Quién lo tiene grande'],filas:[['Incisivo','Cortar y roer','Roedores, conejos'],['Canino','Sujetar y desgarrar','Carnívoros'],['Premolar y molar','Triturar o cizallar','Herbívoros, con molares altos y planos']]}},
'Un herbívoro tiene un intestino larguísimo y, a menudo, cámaras de fermentación con microbios que digieren la celulosa: el rumen de una vaca o el ciego enorme de un caballo. Ningún mamífero fabrica celulasa por su cuenta.',
'Por eso un conejo come sus propias heces blandas: la fermentación ocurre detrás del intestino delgado y solo así aprovecha lo que los microbios han producido.']}],
intermedio:[
{t:'El precio de la temperatura constante',p:[
'Un mamífero en reposo gasta unas diez veces más que un reptil de su masa a la misma temperatura. Casi todo ese gasto se va en calor. A cambio, sus enzimas trabajan siempre al mismo ritmo y puede cazar de noche o en invierno.',
{figura:grafica({x:[0,5],y:[0,5],ejeX:'masa (logaritmo, kg)',ejeY:'gasto (logaritmo, W)',titulo:'Gasto en reposo según la masa, en escala logarítmica',series:[{f:x=>.5+.75*x,nombre:'mamíferos'},{f:x=>-.5+.75*x,nombre:'reptiles'}]}),pie:'Las dos rectas tienen la misma pendiente, 0,75, y difieren en la altura: un factor de unas diez veces.'},
'Cuando el frío aprieta o falta comida, muchos mamíferos pequeños recurren al **torpor** o a la **hibernación**: bajan su temperatura varios grados y su metabolismo a una fracción. Una marmota pasa el invierno a 5 °C con el corazón a cuatro latidos por minuto.']},
{t:'Pequeño y caliente',p:[
r`Un animal pequeño pierde calor deprisa porque tiene mucha superficie por gramo. Por eso una musaraña ha de comer más que su propio peso al día y un ratón no puede hibernar sin despertarse a comer. Y por eso no hay mamíferos endotermos mucho menores que un par de gramos: el cálculo no sale.`,
r`En el agua, que roba calor veinticinco veces más deprisa que el aire, el mínimo es mayor: la nutria marina, el mamífero marino más pequeño, come un cuarto de su peso al día y tiene el pelaje más denso del mundo animal.`]}],
carrera:[
{t:'La ley de Kleiber',p:[
{f:r`P=a\,m^{3/4}`},
r`Max Kleiber midió en 1932 que el metabolismo basal no crece con la masa, sino con su potencia de tres cuartos. La relación se cumple a lo largo de más de veinte órdenes de magnitud, de bacterias a ballenas, con excepciones y discusiones sobre el valor exacto del exponente.`,
r`La explicación más citada, de West, Brown y Enquist en 1997, la deriva de la geometría de las redes de distribución, como los vasos sanguíneos, que se ramifican para llenar un volumen en tres dimensiones. Otras explicaciones apelan a la superficie de intercambio o al coste del transporte.`,
r`Una consecuencia llamativa: el número de latidos de un corazón a lo largo de la vida es parecido en casi todos los mamíferos, del orden de mil millones, porque la frecuencia baja con la masa y la longevidad sube. Los humanos somos una excepción, con el triple.`]},
{t:'La leche, un alimento a medida',p:[
r`La leche varía enormemente entre especies. La humana tiene un $1,2\ud{\%}$ de proteína y unas $700\ud{kcal/L}$; la de foca encapuchada, cerca de un $60\ud{\%}$ de grasa, porque la cría mama cuatro días y debe doblar su peso. La de canguro cambia de composición mientras amamanta a la vez a dos crías de edades distintas, una en cada pezón.`,
r`La lactancia es la fase más cara de la reproducción: en muchas especies duplica el gasto de la madre, más que la gestación. A cambio permite criar en cualquier época y desacopla el crecimiento de la cría de la disponibilidad inmediata de su alimento de adulto.`]},
{t:'Nuestro grupo',p:[
r`Los primeros mamíferos aparecen hace unos 225 millones de años, pequeños, nocturnos y de vida corta. Durante 160 millones de años, con los dinosaurios dominando, no pasaron de tamaño tejón. Tras la extinción de hace 66 millones de años, se diversificaron en unos pocos millones de años y ocuparon todos los papeles: voladores, marinos, gigantes herbívoros.`,
r`Los cetáceos descienden de artiodáctilos terrestres, y su pariente vivo más cercano es el hipopótamo, algo que las moléculas indicaron y los fósiles de Pakistán confirmaron: *Pakicetus*, *Ambulocetus*, *Rodhocetus*, una secuencia de formas cada vez más acuáticas en unos diez millones de años.`,
r`Los primates, con visión en color, manos prensiles y cerebros grandes, aparecen hace unos 55 millones de años ([[B09.10]]). Somos una rama reciente de un grupo que ya era inusual por su inversión en el cerebro.`]}]},
formulas:[
{n:'Ley de Kleiber',f:r`P=a\,m^{3/4}`,d:'Metabolismo basal frente a masa.'},
{n:'Gasto por kilo',f:r`\frac Pm\propto m^{-1/4}`,d:'Los pequeños gastan más por gramo.'},
{n:'Pendiente en logaritmos',f:r`b=\frac{\ln(y_2/y_1)}{\ln(x_2/x_1)}`,d:'Sirve para medir el exponente con dos datos.'},
{n:'Coste de la leche',f:r`E=V\,e`,d:'Volumen diario por energía por litro.'}],
ejemplo:{t:'Gato, humano, elefante',p:[
r`Con $P=3,4\,m^{0,75}$ en watios y kilos, calcula el gasto basal de un gato de $4\ud{kg}$, un humano de $70$ y un elefante de $4000$, y compáralos por kilo.`,
{pasos:[
['Gato',r`$3,4\cdot4^{0,75}=9,6\ud{W}$, que son $2,4\ud{W/kg}$.`],
['Humano',r`$3,4\cdot70^{0,75}=82\ud{W}$, que son $1,17\ud{W/kg}$.`],
['Elefante',r`$3,4\cdot4000^{0,75}=1710\ud{W}$, que son $0,43\ud{W/kg}$.`],
['Comparación',r`El gato gasta $5,6$ veces más por kilo que el elefante, aunque el elefante gaste 178 veces más en total.`]]}],
fin:['Por eso un elefante tiene problemas para perder calor y un ratón para conservarlo, y por eso los animales grandes pueden ayunar semanas y los pequeños, horas.'],
comprueba:[['3.4*4^0.75*1[W]',9.62,'W'],['3.4*70^0.75',82.3,''],['(3.4*4^0.75/4)/(3.4*4000^0.75/4000)',5.62,'']]},
ejercicios:[
{nivel:'base',p:'Hay unas 6000 especies de mamíferos y 380 son marsupiales. ¿Qué porcentaje?',calc:'380/6000',r:6.33,u:'%',pista:'Divide.',sol:r`$6,33\ud{\%}$.`},
{nivel:'base',p:'Una marmota pasa de 80 a 4 latidos por minuto al hibernar. ¿Cuántas veces menos late?',calc:'80/4',r:20,u:'',pista:'Divide.',sol:r`$20$ veces menos.`},
{nivel:'intermedio',p:'Con P = 3,4 m^0,75, ¿cuántos watios gasta en reposo un perro de 20 kg?',calc:'3.4*20^0.75',r:32.2,u:'',pista:'Eleva y multiplica.',sol:r`$3,4\cdot9,46=32,2\ud{W}$.`},
{nivel:'intermedio',p:'Una madre produce 0,8 L de leche al día con 700 kcal/L. ¿Cuántas kilocalorías aporta?',calc:'0.8*700',r:560,u:'',pista:'Multiplica.',sol:r`$560$ kilocalorías diarias, más que un embarazo avanzado.`},
{nivel:'carrera',p:'Un animal de 1 kg gasta 3,4 W y otro de 1000 kg gasta 605. ¿Qué exponente relaciona gasto y masa?',calc:'ln(605/3.4)/ln(1000)',r:.75,u:'',pista:r`$\frac{\ln(y_2/y_1)}{\ln(x_2/x_1)}$.`,sol:r`$\frac{\ln178}{\ln1000}=0,75$. Es la ley de Kleiber.`},
{nivel:'carrera',p:'Si un mamífero gasta diez veces más que un reptil igual, y el reptil come 30 g al día, ¿cuántos gramos necesita el mamífero?',calc:'30*10',r:300,u:'',pista:'Multiplica.',sol:r`$300$ gramos. Ese es el precio de la endotermia.`}],
errores:[
['Creer que todos los mamíferos paren crías','Los monotremas ponen huevos.'],
['Pensar que los herbívoros digieren la celulosa por sí mismos','Lo hacen microbios en cámaras de fermentación.'],
['Suponer que el metabolismo es proporcional a la masa','Crece con la potencia 3/4, no con la masa.']],
test:[
['base','¿Qué es exclusivo de los mamíferos?',['Las glándulas mamarias','El corazón de cuatro cavidades','La respiración pulmonar'],0,'Las aves también tienen cuatro cavidades.'],
['base','¿Qué grupo pone huevos?',['Los marsupiales','Los monotremas','Los placentarios'],1,'El ornitorrinco y los equidnas.'],
['base','¿Qué diente es grande en un roedor?',['El canino','El molar trasero','El incisivo'],2,'Crece de forma continua.'],
['intermedio','¿Qué compra un mamífero con su alto gasto?',['Estar activo de noche, en invierno y en climas fríos','Vivir muchos más años que cualquier reptil','Necesitar bastante menos comida cada día'],0,'La temperatura constante.'],
['intermedio','¿Qué es la hibernación?',['Un sueño normal más largo de lo habitual','Una bajada prolongada de temperatura y metabolismo','Una migración a zonas cálidas'],1,'Ahorra energía en invierno.'],
['intermedio','¿Por qué come tanto una musaraña?',['Porque su dieta es muy pobre en energía útil','Porque no duerme nunca ni de día ni de noche','Porque pierde calor muy deprisa por su tamaño'],2,'Mucha superficie por gramo.'],
['carrera','¿Qué dice la ley de Kleiber?',['Que el metabolismo va con la masa elevada a 3/4','Que el metabolismo es justo proporcional a la masa','Que los animales grandes gastan más energía por kilo'],0,'Se cumple en un rango enorme.'],
['carrera','¿Qué consecuencia tiene para los latidos de una vida?',['Que todos los animales laten igual de rápido','Que el número total es parecido entre mamíferos','Que los grandes laten más veces por minuto'],1,'Del orden de mil millones.'],
['carrera','¿Cuál es el pariente vivo más cercano de los cetáceos?',['El caballo y los équidos','La foca y los pinnípedos','El hipopótamo'],2,'Lo dijeron las moléculas y lo confirmaron los fósiles.']],
resumen:['Pelo, leche, oído medio de tres huesos y diafragma definen a los mamíferos.','Monotremas, marsupiales y placentarios se reparten el grupo.','La endotermia cuesta diez veces más y compra independencia del ambiente.','El metabolismo crece con la masa elevada a tres cuartos.'],
fuentes:[BIO('29.6','Mammals','29-6-mammals'),wiki('Mammalia','Mammalia'),wiki('Placentalia','Placentalia')]
})

ampliar('B09.10',{
minutos:55,
pregunta:'¿Por qué un animal se arriesga a morir por avisar a otros?',
clave:r`Porque casi siempre esos otros llevan sus genes, o porque le devolverán el favor. El comportamiento se explica en dos planos: el **mecanismo**, qué hormona o qué estímulo lo dispara, y la **función**, qué ventaja le da a quien lo hace. Las dos respuestas son correctas y responden a preguntas distintas. Confundirlas es el error más común del campo.`,
objetivos:['Distinguir causas próximas y últimas.','Comparar instinto y aprendizaje.','Explicar selección por parentesco, altruismo recíproco y selección sexual.','Calcular la regla de Hamilton y modelos de estrategias.'],
requiere:['B09.04','B05.02'],
abre:['B09.11','B12.10','B14.05'],
matematicas:[
{t:'Grados de parentesco',p:[
r`$r$ es la probabilidad de compartir una copia de un gen por descendencia común: $0,5$ con un hijo o un hermano, $0,25$ con un sobrino o un abuelo, $0,125$ con un primo.`]},
{nivel:'intermedio',t:'Una desigualdad que decide',p:[
r`Un comportamiento altruista se extiende si $rB>C$: el beneficio para el receptor, multiplicado por el parentesco, supera el coste para quien lo hace.`]}],
niveles:{
base:[
{t:'Cuatro preguntas de Tinbergen',p:[
{tabla:{cab:['Pregunta','De qué trata','Ejemplo con el canto de un pájaro'],filas:[['Mecanismo','Qué lo causa ahora','La testosterona y la luz de primavera'],['Desarrollo','Cómo aparece en la vida del individuo','Lo aprende de adultos cuando es joven'],['Función','Para qué sirve','Atrae pareja y defiende territorio'],['Evolución','De dónde viene','Presente ya en sus antepasados']]}},
'Niko Tinbergen las formuló en 1963. Las dos primeras son causas **próximas**; las dos últimas, **últimas**. Preguntar por qué canta un pájaro admite cuatro respuestas verdaderas a la vez.']},
{t:'Lo que se trae puesto y lo que se aprende',p:[
{lista:['**Patrón fijo de acción.** Una secuencia completa que dispara un estímulo concreto, como la oca que empuja un huevo fuera del nido y sigue el gesto aunque se lo quiten.','**Impronta.** Un aprendizaje rápido en un periodo sensible. Los polluelos de Konrad Lorenz siguieron al primer objeto en movimiento que vieron.','**Condicionamiento.** Asociar un estímulo o una acción con una consecuencia.','**Aprendizaje social.** Copiar a otros. Los herrerillos británicos aprendieron unos de otros a abrir botellas de leche.']},
'La distinción entre innato y aprendido es menos nítida de lo que parece: casi todo comportamiento tiene una base heredada que el ambiente moldea. El canto de muchos pájaros necesita oír a un tutor en una ventana de tiempo concreta.']}],
intermedio:[
{t:'Ayudar tiene explicación',p:[
{tabla:{cab:['Situación','Por qué se mantiene'],filas:[['Ayudar a parientes','Los genes compartidos pasan igual a la siguiente generación'],['Ayudar a quien te ayudará','Altruismo recíproco, si hay reencuentros y memoria'],['Ayudar para que te vean','Reputación, en especies con vida social compleja'],['Ayudar porque te obligan','Castigo a los que no colaboran']]}},
r`J. B. S. Haldane lo resumió con una broma: daría la vida por dos hermanos u ocho primos. Es la **regla de Hamilton**, $rB>C$, formulada por William Hamilton en 1964.`,
'Las ardillas de tierra dan la voz de alarma con más frecuencia cuando hay parientes cerca. Los murciélagos vampiro regurgitan sangre a compañeros que no han comido, y lo hacen más con quienes les han dado de comer antes.']},
{t:'Elegir pareja',p:[
'La **selección sexual** explica rasgos que estorban para sobrevivir. Actúa de dos maneras: competencia entre machos, que favorece cuernos y tamaño, y elección de las hembras, que favorece colores, cantos y danzas.',
'Por qué eligen lo llamativo tiene varias respuestas: puede indicar buena condición, porque solo un individuo sano mantiene una cola enorme; puede haber una preferencia previa del sistema sensorial; o puede bastar con que la moda se refuerce a sí misma, porque los hijos de un macho atractivo serán atractivos.',
'En especies donde el macho cuida la puesta, como muchos peces, los papeles se invierten y son las hembras las adornadas.']}],
carrera:[
{t:'La cuenta del altruismo',p:[
{f:r`rB>C`},
r`En himenópteros, los machos son haploides, de modo que dos hermanas comparten $r=0,75$ en lugar de $0,5$. A una obrera le sale más a cuenta criar hermanas que hijas propias, y eso ayudó a explicar la eusocialidad ([[B09.04]]).`,
r`La idea tiene límites: en muchas colonias la reina se aparea con varios machos y ese $0,75$ baja. Hoy se entiende que cuentan también la defensa del nido y el coste de dispersarse. Hubo una discusión pública intensa cuando E. O. Wilson, que había difundido la teoría, publicó en 2010 un trabajo cuestionándola, con una respuesta firmada por más de cien investigadores.`,
r`La **eficacia inclusiva** suma los descendientes propios y los de los parientes, ponderados por $r$. Es la magnitud que la selección maximiza, no la supervivencia individual.`]},
{t:'Estrategias que dependen de lo que hacen los demás',p:[
r`Cuando el resultado de una conducta depende de lo que hagan los demás, se usa la **teoría de juegos**. John Maynard Smith definió la estrategia evolutivamente estable: aquella que, si la adopta casi toda la población, no puede ser invadida por otra.`,
r`En el juego del halcón y la paloma, con un recurso de valor $V$ y un coste de pelea $C$, la proporción estable de halcones es $\frac VC$ cuando $V<C$. Con recursos muy valiosos o peleas baratas, todos pelean; con peleas caras, la población se llena de palomas.`,
r`El dilema del prisionero repetido premia estrategias como «toma y daca»: cooperar al principio y después imitar lo que hizo el otro. Robert Axelrod lo mostró en 1980 con torneos de programas, y la estrategia ganadora fue una de las más simples.`]},
{t:'Comunicar sin mentir',p:[
r`Una señal solo es fiable si mentir cuesta caro. Un ciervo brama con una frecuencia que depende del tamaño de su caja torácica y no puede falsearla fácilmente; una gacela que salta alto ante un depredador anuncia que está en forma y que perseguirla no sale a cuenta, y el depredador a menudo desiste.`,
r`Amotz Zahavi propuso en 1975 el principio del **hándicap**: las señales caras son honestas precisamente porque cuestan. Alan Grafen lo formalizó en 1990 y mostró que la idea funciona matemáticamente.`,
r`Donde mentir sale barato, aparecen los tramposos: luciérnagas del género *Photuris* imitan las señales de otras especies para atraer machos y comérselos.`]}]},
formulas:[
{n:'Regla de Hamilton',f:r`rB>C`,d:'Parentesco por beneficio frente al coste para quien ayuda.'},
{n:'Eficacia inclusiva',f:r`W=W_{propia}+\sum r_i\,B_i`,d:'Lo que la selección maximiza.'},
{n:'Equilibrio halcón-paloma',f:r`p^*=\frac VC`,d:r`Válido si $V<C$. Si no, todos halcones.`},
{n:'Parentesco entre hermanas de himenóptero',f:r`r=\tfrac34`,d:'Porque el padre es haploide y aporta los mismos genes a todas.'}],
ejemplo:{t:'¿Avisa o no avisa?',p:[
r`Una ardilla que da la alarma aumenta su riesgo de morir en $0,03$. El aviso salva, de media, a $3$ hermanos, cada uno con una ganancia de $0,06$ en supervivencia. ¿Le compensa? ¿Y si fueran primos?`,
{pasos:[
['Beneficio total',r`$B=3\cdot0,06=0,18$.`],
['Con hermanos',r`$rB=0,5\cdot0,18=0,09>0,03$: sí compensa.`],
['Con primos',r`$rB=0,125\cdot0,18=0,0225<0,03$: no compensa.`],
['Umbral',r`Con primos haría falta $B>\frac{0,03}{0,125}=0,24$, es decir, salvar a cuatro o más.`]]}],
fin:['Las ardillas de tierra dan más alarmas cuando hay parientes cerca, y las hembras, que permanecen en el grupo natal, avisan más que los machos, que se dispersan. El modelo predice y los datos acompañan.'],
comprueba:[['0.5*3*0.06',.09,''],['0.125*3*0.06',.0225,''],['0.03/0.125',.24,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuál es el parentesco entre dos hermanos completos, en porcentaje?',calc:'0.5',r:50,u:'%',pista:'Comparten la mitad de sus genes por descendencia.',sol:r`$r=0,5$, un $50\ud{\%}$.`},
{nivel:'base',p:'Haldane bromeó con dar la vida por ocho primos. ¿Cuánto suma el parentesco de ocho primos?',calc:'8*0.125',r:1,u:'',pista:r`Cada primo aporta $0,125$.`,sol:r`$8\cdot0,125=1$: justo el equivalente a uno mismo.`},
{nivel:'intermedio',p:'Un animal asume un coste de 0,04 y salva a un hermano con un beneficio de 0,15. ¿Cuánto vale rB?',calc:'0.5*0.15',r:.075,u:'',pista:r`$r=0,5$.`,sol:r`$0,075>0,04$: compensa.`},
{nivel:'intermedio',p:'En un juego halcón-paloma, V = 4 y C = 10. ¿Qué porcentaje de halcones hay en el equilibrio?',calc:'4/10',r:40,u:'%',pista:r`$\frac VC$.`,sol:r`$40\ud{\%}$ de halcones.`},
{nivel:'carrera',p:'¿Qué beneficio mínimo hace falta para que compense un coste de 0,05 ayudando a un sobrino?',calc:'0.05/0.25',r:.2,u:'',pista:r`$r=0,25$ con un sobrino.`,sol:r`$B>\frac{0,05}{0,25}=0,2$.`},
{nivel:'carrera',p:'Dos hermanas de himenóptero comparten 0,75 y una madre con su hija, 0,5. ¿Cuánto más le rinde a una obrera criar hermanas, en porcentaje?',calc:'0.75/0.5-1',r:50,u:'%',pista:'Compara los dos valores.',sol:r`Un $50\ud{\%}$ más, si la reina se aparea con un solo macho.`}],
errores:[
['Decir que un animal hace algo «por el bien de la especie»','La selección actúa sobre individuos y genes, no sobre especies.'],
['Mezclar causas próximas y últimas','Que cante por la testosterona y que cante para atraer pareja son las dos ciertas.'],
['Creer que los comportamientos son innatos o aprendidos, sin término medio','Casi todos tienen base heredada y se afinan con la experiencia.']],
test:[
['base','¿Qué es una causa próxima de un comportamiento?',['El mecanismo que lo dispara ahora','La ventaja que dio a sus antepasados','La historia evolutiva del grupo'],0,'Hormonas, estímulos, desarrollo.'],
['base','¿Qué es la impronta?',['Una marca física en el plumaje','Un aprendizaje rápido en un periodo sensible','Un reflejo que dura toda la vida sin cambios'],1,'Lorenz y sus ocas.'],
['base','¿Sobre qué actúa la selección natural?',['Sobre el bien del ecosistema','Sobre la especie en conjunto','Sobre individuos y sus genes'],2,'No sobre el bien de la especie.'],
['intermedio','¿Qué dice la regla de Hamilton?',['Que conviene ayudar si el parentesco por el beneficio supera el coste','Que los animales ayudan siempre a los de su propia especie','Que el altruismo no puede evolucionar en ningún caso'],0,r`$rB>C$.`],
['intermedio','¿Qué favorece la elección de pareja?',['Rasgos que pasan desapercibidos','Colores, cantos y adornos llamativos','Solo el tamaño corporal'],1,'Aunque estorben para sobrevivir.'],
['intermedio','¿Qué hace un murciélago vampiro que no ha comido?',['Ataca a un compañero para robarle','Hiberna hasta la noche siguiente','Recibe sangre regurgitada de un compañero'],2,'Sobre todo de quien recibió antes.'],
['carrera','¿Qué es una estrategia evolutivamente estable?',['La que no puede ser invadida cuando casi todos la adoptan','La que maximiza la supervivencia de cada individuo','La que siempre gana en un único encuentro'],0,'La definió Maynard Smith.'],
['carrera','¿Qué proporción de halcones es estable con V = 2 y C = 8?',['Ninguna: todos palomas','Un cuarto','Todos halcones'],1,r`$\frac VC=0,25$.`],
['carrera','¿Por qué una señal cara es honesta?',['Porque los animales no son capaces de mentir','Porque los demás la vigilan constantemente','Porque mentir resultaría demasiado costoso'],2,'Es el principio del hándicap.']],
resumen:['Mecanismo, desarrollo, función y evolución son cuatro preguntas distintas y compatibles.','El comportamiento combina base heredada y aprendizaje.','La regla de Hamilton explica el altruismo entre parientes.','La teoría de juegos explica las conductas cuyo valor depende de lo que hagan los demás.'],
fuentes:[BIO('45.7','Behavioral Biology: Proximate and Ultimate Causes of Behavior','45-7-behavioral-biology-proximate-and-ultimate-causes-of-behavior'),wiki('Etología','Etolog%C3%ADa'),wiki('Selección sexual','Selecci%C3%B3n_sexual'),wiki('Altruismo biológico','Altruismo_biol%C3%B3gico')]
})

ampliar('B09.11',{
minutos:50,
pregunta:'¿Por qué hay lince ibérico y no hay lince en el resto de Europa occidental?',
clave:r`Porque la península es una esquina aislada y cálida de Europa, con montañas que la separan y con un clima propio. Eso la convirtió en refugio durante las glaciaciones y en laboratorio de especies propias. Hoy acoge la mayor riqueza de vertebrados de Europa y, a la vez, algunos de los casos de conservación más apurados y más exitosos del continente.`,
objetivos:['Conocer la fauna ibérica característica y sus endemismos.','Explicar el papel de refugio glacial en la fauna.','Describir las amenazas y las figuras de protección.','Calcular crecimiento de poblaciones y tamaño efectivo.'],
requiere:['B09.09','B09.08'],
abre:['B14.10','B14.09'],
matematicas:[
{t:'Crecer un porcentaje cada año',p:[
r`$N=N_0(1+r)^t$. Con un $10\ud{\%}$ anual, en 20 años se multiplica por $1,1^{20}=6,7$.`]},
{nivel:'intermedio',t:'Tamaño efectivo',p:[
r`Con $N_m$ machos y $N_h$ hembras reproductores, $N_e=\frac{4N_mN_h}{N_m+N_h}$. Una proporción desigual reduce mucho el tamaño efectivo.`]}],
niveles:{
base:[
{t:'Quién vive aquí',p:[
{tabla:{cab:['Especie','Dónde','Situación'],filas:[['Lince ibérico','Sierra Morena, Doñana, nuevas zonas','Recuperándose: de 94 en 2002 a más de 2000 en 2023'],['Lobo ibérico','Mitad norte','Unas 300 manadas. Muy discutido'],['Oso pardo','Cordillera Cantábrica y Pirineos','Cantábrico en recuperación, pirenaico reintroducido'],['Águila imperial ibérica','Centro y suroeste','Endémica. Pasó de 50 parejas a más de 500'],['Cabra montés','Montañas de casi toda la península','Abundante'],['Quebrantahuesos','Pirineos, reintroducido en otras sierras','En recuperación lenta'],['Cigüeña blanca','Toda la península','Muchas ya no migran a África']]}},
'Hay además endemismos menos famosos y muy valiosos: el topillo de Cabrera, el desmán ibérico, el lagarto verdinegro, decenas de peces de río y una enorme diversidad de invertebrados.']},
{t:'Por qué hay tanto',p:[
{lista:['**Refugio glacial.** Cuando el hielo cubría Europa, muchas especies sobrevivieron aquí, y de aquí se repobló el continente.','**Variedad.** Del bosque atlántico al semidesierto de Almería en pocos cientos de kilómetros.','**Aislamiento.** Los Pirineos separan, y las islas más aún: Canarias y Baleares tienen su propia fauna.','**Posición.** Entre dos continentes y dos mares, y en la ruta migratoria de millones de aves.']},
'España tiene cerca del 54 % de su superficie en la Red Natura 2000 o declarada de algún modo protegida, el porcentaje mayor de la Unión Europea.']}],
intermedio:[
{t:'Qué las amenaza',p:[
{tabla:{cab:['Amenaza','Ejemplo'],filas:[['Pérdida y fragmentación del hábitat','Carreteras que parten poblaciones de lince'],['Atropellos','La primera causa de muerte del lince ibérico'],['Veneno y persecución ilegal','Afecta a rapaces, oso y lobo'],['Especies invasoras','Mejillón cebra, cangrejo americano, visón americano'],['Enfermedades del conejo','La mixomatosis y la neumonía vírica hundieron la base de la cadena'],['Cambio climático','Desplaza distribuciones y seca humedales']]}},
'El conejo es la pieza clave del monte mediterráneo: lo comen más de treinta depredadores. Su declive desde los años cincuenta explica buena parte de los problemas del lince y del águila imperial.']},
{t:'Qué funciona',p:[
{pasos:[
['Proteger el hábitat','Reservas, corredores y acuerdos con propietarios.'],
['Recuperar la presa','Repoblaciones de conejo y manejo del matorral.'],
['Cría en cautividad','Con sueltas planificadas y seguimiento individual.'],
['Reducir la mortalidad','Pasos de fauna, vigilancia contra el veneno, marcado de tendidos.'],
['Seguir los datos','Censos anuales y genética de la población.']]},
'El lince ibérico pasó de ser el felino más amenazado del mundo a salir de la categoría de peligro crítico en 2015 y a la de vulnerable en 2024. Es uno de los programas de conservación más citados de Europa.']}],
carrera:[
{t:'Las cuentas de una recuperación',p:[
{f:r`N=N_0(1+r)^t`},
r`El lince pasó de unos 94 ejemplares en 2002 a más de 2000 en 2023. Eso supone un crecimiento medio de $\left(\frac{2000}{94}\right)^{1/21}-1=15,7\ud{\%}$ anual sostenido durante dos décadas, con cría en cautividad, sueltas y recuperación del conejo.`,
r`El objetivo declarado para considerar la especie fuera de peligro es alcanzar $3000$ a $3500$ ejemplares, con al menos $750$ hembras reproductoras repartidas en varias poblaciones conectadas.`]},
{t:'Pocos individuos, pocos genes',p:[
{f:r`N_e=\frac{4N_mN_h}{N_m+N_h}`},
r`Lo que importa para la genética no es cuántos animales hay, sino cuántos se reproducen y con qué reparto. En 2002 la población de Doñana tenía una diversidad genética muy baja y signos de consanguinidad: menos esperma viable, epilepsia y problemas renales.`,
r`La solución fue el **rescate genético**: llevar individuos de Sierra Morena a Doñana. Funcionó, y la diversidad y la fertilidad subieron. La misma idea salvó a la pantera de Florida en los años noventa.`,
{f:r`\Delta H=-\frac{1}{2N_e}`},
r`La diversidad se pierde cada generación en esa proporción. Con $N_e=50$, un $1\ud{\%}$ por generación. De ahí la regla práctica de $50$ para evitar problemas a corto plazo y $500$ para conservar potencial evolutivo, discutida pero útil como orden de magnitud.`]},
{t:'Lo que se discute',p:[
r`El lobo ibérico concentra el conflicto entre conservación y ganadería extensiva. Pasó a estar estrictamente protegido en toda España en 2021 y volvió a permitirse su control al norte del Duero en 2025, tras un cambio en su estatus europeo. Los datos sobre daños, compensaciones y eficacia de las medidas preventivas, como mastines y vallados, están en el centro del debate.`,
r`Las reintroducciones también se discuten: cuándo una suelta es una recuperación y cuándo una especie nueva en un sitio donde ya no encaja. El caso del oso en los Pirineos, con ejemplares traídos de Eslovenia, lleva décadas de polémica local.`,
r`Y hay una pregunta de fondo: conservar un paisaje cultural como la dehesa exige mantener una actividad humana, no retirarla. No todas las soluciones pasan por dejar de tocar.`]}]},
formulas:[
{n:'Crecimiento geométrico',f:r`N=N_0(1+r)^t`,d:'Con una tasa anual constante.'},
{n:'Tasa media a partir de dos censos',f:r`r=\left(\frac{N}{N_0}\right)^{1/t}-1`,d:'Crecimiento medio anual.'},
{n:'Tamaño efectivo',f:r`N_e=\frac{4N_mN_h}{N_m+N_h}`,d:'Baja mucho si los sexos están desiguales.'},
{n:'Pérdida de diversidad',f:r`\Delta H=-\frac{1}{2N_e}`,d:'Por generación, sin mutación ni migración.'}],
ejemplo:{t:'El crecimiento del lince',p:[
r`De $94$ ejemplares en 2002 a $2021$ en 2023. Calcula la tasa media anual. ¿Cuándo llegaría a $3500$ con ese ritmo?`,
{pasos:[
['Años',r`$2023-2002=21$.`],
['Tasa',r`$r=\left(\frac{2021}{94}\right)^{1/21}-1=0,157$, un $15,7\ud{\%}$ anual.`],
['Años hasta 3500',r`$t=\frac{\ln(3500/2021)}{\ln1,157}=3,76$ años.`],
['Cautela','El crecimiento no puede seguir siempre: el territorio y el conejo disponible ponen un techo.']]}],
fin:['Los últimos censos siguen subiendo, con nuevas poblaciones en Extremadura, Castilla-La Mancha, Murcia y Portugal. El reto ahora es conectar los núcleos, no solo sumar animales.'],
comprueba:[['(2021/94)^(1/21)-1',15.7,'%'],['ln(3500/2021)/ln((2021/94)^(1/21))',3.76,'']]},
ejercicios:[
{nivel:'base',p:'Una población de 120 linces crece un 12 % al año. ¿Cuántos habrá en 5 años?',calc:'120*1.12^5',r:211,u:'',pista:r`$N_0(1+r)^t$.`,sol:r`$120\cdot1,762=211$ linces.`},
{nivel:'base',p:'El águila imperial pasó de 50 a 500 parejas. ¿Cuántas veces más hay?',calc:'500/50',r:10,u:'',pista:'Divide.',sol:r`$10$ veces más.`},
{nivel:'intermedio',p:'Hay 30 machos y 10 hembras reproductores. ¿Cuál es el tamaño efectivo?',calc:'4*30*10/(30+10)',r:30,u:'',pista:r`$\frac{4N_mN_h}{N_m+N_h}$.`,sol:r`$\frac{1200}{40}=30$, menos que los 40 animales que se reproducen.`},
{nivel:'intermedio',p:'Una población pasa de 200 a 800 en 12 años. ¿Cuál es su tasa media anual, en porcentaje?',calc:'(800/200)^(1/12)-1',r:12.2,u:'%',pista:r`$\left(\frac{N}{N_0}\right)^{1/t}-1$.`,sol:r`$4^{1/12}-1=0,122$: un $12,2\ud{\%}$.`},
{nivel:'carrera',p:'Con un tamaño efectivo de 40, ¿qué porcentaje de diversidad se pierde por generación?',calc:'1/(2*40)',r:1.25,u:'%',pista:r`$\frac1{2N_e}$.`,sol:r`$1,25\ud{\%}$ por generación. En veinte generaciones se pierde más de una quinta parte.`},
{nivel:'carrera',p:'Una población de 2000 linces tiene 500 hembras y 500 machos reproductores. ¿Cuál es el tamaño efectivo?',calc:'4*500*500/1000',r:1000,u:'',pista:'Aplica la fórmula.',sol:r`$1000$: la mitad del censo total, porque solo una parte se reproduce y el reparto es equilibrado.`}],
errores:[
['Creer que el lobo ibérico es una especie distinta del lobo','Es una subespecie de Canis lupus.'],
['Pensar que proteger consiste solo en prohibir','La dehesa y muchos pastizales dependen de que se sigan usando.'],
['Mirar solo el número de individuos','Cuenta cuántos se reproducen y cómo están conectados.']],
test:[
['base','¿Cuál es la primera causa de muerte del lince ibérico?',['Los atropellos en carretera','La caza legal autorizada','Las enfermedades del conejo'],0,'Por eso se hacen pasos de fauna.'],
['base','¿Qué presa es clave en el monte mediterráneo?',['El jabalí','El conejo','El corzo'],1,'Lo comen más de treinta depredadores.'],
['base','¿Dónde vive el oso pardo en España?',['Solo en el entorno de Doñana','En toda la meseta central','En la Cordillera Cantábrica y los Pirineos'],2,'El pirenaico fue reintroducido.'],
['intermedio','¿Qué fue la península durante las glaciaciones?',['Un refugio desde el que se repobló Europa','Una zona enteramente cubierta por el hielo','Un territorio sin fauna de ninguna clase'],0,'Igual que Italia y los Balcanes.'],
['intermedio','¿Qué es la Red Natura 2000?',['Un censo anual de especies amenazadas','Una red europea de espacios protegidos','Un programa de cría en cautividad'],1,'España tiene una gran proporción incluida.'],
['intermedio','¿Qué especie invasora afecta a los ríos ibéricos?',['El desmán ibérico','El topillo de Cabrera','El mejillón cebra'],2,'Tapona tuberías y desplaza fauna local.'],
['carrera','¿Qué es el rescate genético?',['Llevar individuos de otra población para aportar variabilidad','Congelar esperma para usarlo en el futuro','Clonar ejemplares ya muertos'],0,'Se hizo con el lince de Doñana.'],
['carrera','¿Qué mide el tamaño efectivo de una población?',['El número total de animales contados','Cuántos se reproducen, teniendo en cuenta el reparto de sexos','La superficie que ocupa la población'],1,'Es lo que importa para la genética.'],
['carrera','¿Qué categoría tiene el lince ibérico desde 2024?',['En peligro crítico','Extinto en estado silvestre','Vulnerable'],2,'Tras dos décadas de recuperación.']],
resumen:['La península es la zona de Europa con más riqueza de vertebrados, por su clima, su variedad y su papel de refugio glacial.','El conejo sostiene la cadena del monte mediterráneo.','Hábitat, atropellos, veneno e invasoras son las amenazas principales.','El tamaño efectivo y la conexión entre núcleos importan tanto como el número de individuos.'],
fuentes:[BIO('47.3','Threats to Biodiversity','47-3-threats-to-biodiversity'),BIO('47.4','Preserving Biodiversity','47-4-preserving-biodiversity'),wiki('Fauna de España','Fauna_de_Espa%C3%B1a'),wiki('Lynx pardinus','Lynx_pardinus')]
})
