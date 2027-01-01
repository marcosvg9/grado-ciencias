// Bloque B03 · Célula, metabolismo e histología
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const MIC=(n,t,s)=>[`OpenStax · Microbiology, ${n} ${t} (en inglés)`,'https://openstax.org/books/microbiology/pages/'+s]
const ANA=(n,t,s)=>[`OpenStax · Anatomy and Physiology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/anatomy-and-physiology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]


ampliar('B03.01',{
minutos:55,
pregunta:'¿Por qué no se ve un virus con un microscopio de luz, por mucho que amplíes?',
clave:r`Porque aumentar no es **resolver**. La luz no distingue dos puntos separados menos de la mitad de su longitud de onda, unos 200 nanómetros. Ampliar más solo agranda la mancha. Con electrones, cuya onda es miles de veces más corta, se llega a ver átomos. Y gracias a los microscopios se formuló la **teoría celular**: todo ser vivo está hecho de células.`,
objetivos:['Enunciar la teoría celular.','Calcular tamaños reales y aumentos.','Calcular el límite de resolución de un microscopio.','Elegir la técnica de microscopía para cada pregunta.'],
requiere:[],
abre:['B03.02','B03.11','B06.02','B12.11'],
matematicas:[
{t:'Escalas de longitud',p:[
r`Un milímetro son $1000$ micrómetros ($\mathrm{\mu m}$) y un micrómetro, $1000$ nanómetros (nm). Una célula animal mide unos $20\ud{\mu m}$, una bacteria $1$ o $2$, un virus $0,1$ y una proteína, unos $5\ud{nm}$. Entre la célula y la proteína hay un factor $4000$, como entre un campo de fútbol y una moneda.`]}],
niveles:{
base:[
{t:'La teoría celular',p:[
'Robert Hooke llamó células a los huecos que vio en el corcho en 1665. Antonie van Leeuwenhoek describió poco después los primeros microbios vivos. En 1838 y 1839, Matthias Schleiden y Theodor Schwann propusieron que plantas y animales están hechos de células. Rudolf Virchow difundió la última pieza: vienen de otras células.',
{lista:['Todos los seres vivos están formados por una o más células.','La célula es la unidad más pequeña con vida.','Toda célula procede de otra célula.']},
'Santiago Ramón y Cajal la completó. Demostró que el sistema nervioso no es una red continua, sino células separadas ([[B12.01]]). Recibió el Nobel de Medicina en 1906, compartido con Camillo Golgi.']},
{t:'Aumento y tamaño real',p:[
r`El aumento de un microscopio de luz es el del ocular por el del objetivo: $10\times40=400$. El tamaño real se obtiene dividiendo:`,
{f:r`\text{tamaño real}=\frac{\text{tamaño en la imagen}}{\text{aumento}}`},
{tabla:{cab:['Microscopio','Hasta dónde llega','Qué se ve'],filas:[['De luz','200 nm','Células vivas, núcleo, bacterias'],['Electrónico de transmisión','Menos de 1 nm','Cortes finos: el interior de los orgánulos'],['Electrónico de barrido','Unos nm','Superficies, con relieve']]}},
'Las imágenes electrónicas son en blanco y negro. Los colores que ves en los libros se añaden después. Y las muestras tienen que estar secas o congeladas, así que no hay células vivas.']}],
intermedio:[
{t:'El límite de Abbe',p:[
r`Un punto de luz no da un punto, sino una mancha, porque la luz se difracta al pasar por la lente. Dos puntos se distinguen si sus manchas no se confunden. Ernst Abbe encontró la distancia mínima:`,
{f:r`d=\frac{\lambda}{2\,\mathrm{NA}}`},
r`$\mathrm{NA}=n\sen\alpha$ es la **apertura numérica**: mide el cono de luz que recoge el objetivo. En aire no pasa de $0,95$. Con aceite entre la muestra y la lente llega a $1,4$. Con luz verde de $500\ud{nm}$ sale $d=179\ud{nm}$.`,
'Un objetivo de más aumento con la misma apertura no resuelve más. A partir de unos 1000 a 1400 aumentos solo se amplía el borrón.']},
{t:'Dar contraste',p:[
{lista:['**Tinciones**: hematoxilina y eosina, en rosa y morado, son el estándar de los hospitales. Suelen matar la célula.','**Contraste de fases**: convierte diferencias de espesor en diferencias de brillo. Sirve para células vivas.','**Fluorescencia**: se marca una molécula y se ilumina con un color para que emita otro. La proteína verde fluorescente de una medusa permite ver proteínas en células vivas.','**Confocal**: un orificio elimina la luz de fuera del plano enfocado. Se obtienen cortes ópticos y volúmenes.']}]}],
carrera:[
{t:'Ver más allá del límite',p:[
r`La **superresolución** no viola la difracción, la rodea. En PALM y STORM se encienden pocas moléculas cada vez, tan separadas que sus manchas no se tocan. El centro de cada mancha se localiza con una precisión de`,
{f:r`\sigma_{\text{loc}}\approx\frac{\sigma}{\sqrt N}`},
r`donde $\sigma$ es la anchura de la mancha y $N$, los fotones recogidos. Miles de imágenes dan un mapa de puntos con unos $20\ud{nm}$ de resolución. En STED, un segundo haz en forma de anillo apaga todo menos el centro. Eric Betzig, Stefan Hell y William Moerner recibieron el Nobel de Química de 2014.`,
r`Una alternativa es agrandar la muestra. En la **microscopía de expansión** se incrusta en un gel que se hincha unas cuatro veces en cada dirección.`]},
{t:'Electrones y frío',p:[
r`Un electrón acelerado con un voltaje $V$ tiene una longitud de onda de unos picómetros. La resolución la limitan las lentes magnéticas y, en biología, el daño: los electrones destruyen la muestra antes de dar una buena imagen.`,
r`La **criomicroscopía** congela la muestra tan deprisa que el agua no cristaliza. Se toman imágenes con muy poca dosis de cientos de miles de copias de la misma molécula y se promedian. Desde 2013, con nuevos detectores, alcanza $0,2$ o $0,3\ud{nm}$ y ha resuelto máquinas que no cristalizaban. La tomografía hace lo mismo dentro de células congeladas, girando la muestra.`]},
{t:'Una imagen es un dato',p:[
r`Para comparar intensidades hay que usar la misma exposición, no saturar los píxeles y restar el fondo. El tamaño de píxel debe ser como mucho la mitad de la resolución (criterio de Nyquist): para $200\ud{nm}$, menos de $100$. Que dos colores coincidan en una imagen de luz solo significa que están a menos de $200\ud{nm}$, distancia en la que caben cuarenta proteínas en fila.`]}]},
formulas:[
{n:'Aumento',f:r`A=\frac{\text{imagen}}{\text{objeto}}`,d:'Los dos tamaños en la misma unidad. No tiene unidades.'},
{n:'Límite de Abbe',f:r`d=\frac{\lambda}{2\,\mathrm{NA}}`,d:r`$\lambda$ es la longitud de onda de la luz y NA la apertura numérica del objetivo.`},
{n:'Precisión de localización',f:r`\sigma_{\text{loc}}\approx\frac{\sigma}{\sqrt N}`,d:'Una sola molécula aislada, sin contar el fondo ni el tamaño de píxel.'},
{n:'Cámara de recuento',f:r`c=\frac{\bar n\cdot\text{dilución}}{V}`,d:r`$\bar n$ es la media de células por cuadro grande y $V=10^{-4}\ud{mL}$, su volumen.`}],
ejemplo:{t:'Contar células en una cámara de Neubauer',p:[
r`Se mezcla una parte de cultivo con una de azul tripano, que tiñe las células muertas. En los cuatro cuadros grandes de las esquinas, de $0,1\ud{\mu L}$ cada uno, hay 192 células, 12 de ellas azules. El cultivo tiene $10\ud{mL}$. ¿Cuántas células vivas hay?`,
{pasos:[
['Media por cuadro',r`$\frac{192}{4}=48$ células en $0,1\ud{\mu L}$.`],
['Concentración contada',r`$48\cdot10^4=4,8\cdot10^5$ por mililitro.`],
['Deshacer la dilución',r`Por 2: $9,6\cdot10^5$ por mililitro.`],
['Viabilidad',r`$\frac{192-12}{192}=93,75\ud{\%}$.`],
['Total de vivas',r`$9,6\cdot10^5\cdot10\cdot0,9375=9,0\cdot10^6$.`]]}],
fin:[r`¿Con qué error? Al contar $192$ células, la incertidumbre por azar es de unas $\sqrt{192}=14$, un 7 %. No tiene sentido dar más de dos cifras: nueve millones.`],
comprueba:[['192/4/(0.1[μL])*2*10[mL]*(180/192)/1e6',9,''],['sqrt(192)/192',7.2,'%'],['500[nm]/(2*1.4)',179,'nm']]},
ejercicios:[
{nivel:'base',p:'Una célula mide 40 mm en una foto hecha a 2000 aumentos. ¿Cuánto mide de verdad, en micrómetros?',calc:'40[mm]/2000',r:20,u:'μm',pista:'Divide y pasa a micrómetros.',sol:r`$\frac{40}{2000}=0,020\ud{mm}=20\ud{\mu m}$.`},
{nivel:'base',p:'Un ocular de 10 aumentos se combina con un objetivo de 60. ¿Cuál es el aumento total?',calc:'10*60',r:600,u:'',pista:'Se multiplican.',sol:r`$10\cdot60=600$ aumentos.`},
{nivel:'intermedio',p:'¿Qué distancia mínima distingue un objetivo de apertura 0,95 con luz de 480 nm?',calc:'480[nm]/(2*0.95)',r:253,u:'nm',pista:'Aplica la fórmula de Abbe.',sol:r`$\frac{480}{2\cdot0,95}=253\ud{nm}$.`},
{nivel:'intermedio',p:'Una barra de escala de 10 μm mide 25 mm en un cartel. ¿Qué aumento tiene la imagen?',calc:'25[mm]/(10[μm])',r:2500,u:'',pista:'Las dos longitudes, en la misma unidad.',sol:r`$\frac{25\,000}{10}=2500$ aumentos.`},
{nivel:'carrera',p:'Una mancha tiene una anchura σ de 125 nm y se recogen 1000 fotones. ¿Con qué precisión se localiza su centro?',calc:'125[nm]/sqrt(1000)',r:3.95,u:'nm',pista:'Divide entre la raíz del número de fotones.',sol:r`$\frac{125}{\sqrt{1000}}=3,95\ud{nm}$. En la práctica es peor por el fondo y por el tamaño de la marca.`},
{nivel:'carrera',p:r`¿Qué longitud de onda, en picómetros, tiene un electrón acelerado con 100 kV? Usa $\lambda=\frac{h}{\sqrt{2mE\left(1+\frac{E}{2mc^2}\right)}}$.`,calc:'h=6.626e-34[J*s]; m=9.109e-31[kg]; E=100[keV]; c=2.998e8[m/s]; h/sqrt(2*m*E*(1+E/(2*m*c^2)))',r:3.7,u:'pm',pista:r`$E=1,602\cdot10^{-14}\ud{J}$ y $mc^2=511\ud{keV}$.`,sol:r`$3,7\ud{pm}$, más de cien mil veces menos que la luz visible. Sin la corrección relativista saldrían 3,88.`}],
errores:[
['Pensar que más aumento es más detalle','El detalle lo da la resolución. Ampliar una foto borrosa no la enfoca.'],
['Creer que los colores de una imagen electrónica son reales','Se colorean a mano o por ordenador.'],
['Decir que dos proteínas interactúan porque sus colores coinciden','Solo indica que están a menos del límite de resolución.']],
test:[
['base','¿Qué dice la teoría celular sobre el origen de las células?',['Que se forman de materia inerte cada día','Que vienen de otras células','Que nacen de los virus'],1,'Es la aportación que difundió Virchow.'],
['base','¿Qué usarías para ver nadar a un paramecio?',['Un microscopio de luz','Uno electrónico de barrido','Uno electrónico de transmisión'],0,'Los electrónicos necesitan muestras secas o congeladas.'],
['base','Una bacteria mide 2 μm. ¿Cuánto medirá en una imagen a 5000 aumentos?',['1 mm','100 mm','10 mm'],2,r`$2\ud{\mu m}\cdot5000=10\,000\ud{\mu m}$.`],
['intermedio','¿Qué cambio mejora la resolución?',['Usar luz de menor longitud de onda','Usar un ocular de más aumento','Usar luz roja'],0,r`$d$ es proporcional a $\lambda$.`],
['intermedio','¿Para qué sirve el aceite de inmersión?',['Para conservar la muestra','Para aumentar la apertura numérica','Para teñir las membranas y los núcleos'],1,'Entran rayos más inclinados.'],
['intermedio','¿Qué consigue un microscopio confocal?',['Ver átomos','Teñir sin colorantes','Eliminar la luz fuera de foco'],2,'Da cortes ópticos.'],
['carrera','¿Cómo superan PALM y STORM el límite de difracción?',['Con luz ultravioleta','Localizando moléculas de una en una','Aumentando el tamaño de los píxeles de la cámara'],1,'Se encienden pocas a la vez.'],
['carrera','¿Por qué se congela tan deprisa en criomicroscopía?',['Para que el agua no forme cristales','Para detener los electrones','Para que la muestra conduzca la corriente'],0,'Los cristales dañarían la muestra y estropearían la imagen.'],
['carrera',r`Con cuatro veces más fotones, ¿cómo cambia la precisión de localización?`,['Mejora cuatro veces','No cambia','Mejora dos veces'],2,'Va con la raíz cuadrada.']],
resumen:['Todo ser vivo está hecho de células, y cada célula viene de otra.','La resolución de la luz se queda en unos 200 nm.','El tamaño real es el de la imagen entre el aumento.','Los electrones permiten ver el interior de los orgánulos y las proteínas.','La superresolución rodea el límite localizando moléculas sueltas.'],
fuentes:[BIO('4.1','Studying Cells','4-1-studying-cells'),MIC('2.3','Instruments of Microscopy','2-3-instruments-of-microscopy'),MIC('3.2','Foundations of Modern Cell Theory','3-2-foundations-of-modern-cell-theory'),wiki('Teoría celular','Teor%C3%ADa_celular')]
})

ampliar('B03.02',{
minutos:55,
pregunta:'Una bacteria no tiene casi nada dentro. ¿Por qué tú sí necesitas compartimentos?',
clave:r`Por el tamaño. En una célula pequeña todo está cerca y basta con que las moléculas se muevan al azar. La **célula procariota**, de bacterias y arqueas, no tiene núcleo. La **eucariota** es unas mil veces mayor en volumen y está dividida en **orgánulos**. Dos de ellos, las mitocondrias y los cloroplastos, fueron bacterias.`,
objetivos:['Comparar células procariotas y eucariotas.','Diferenciar célula animal y vegetal.','Explicar por qué el tamaño limita a una célula.','Exponer las pruebas de la endosimbiosis.'],
requiere:['B03.01'],
abre:['B03.03','B03.04','B06.01','B06.02'],
matematicas:[
{t:'Superficie entre volumen',p:[
r`En una esfera de radio $R$, la superficie es $4\pi R^2$ y el volumen, $\tfrac43\pi R^3$. El cociente es $\frac{3}{R}$. Si el radio se multiplica por diez, el cociente se divide entre diez: hay diez veces menos piel para alimentar cada unidad de interior.`]},
{nivel:'intermedio',t:'El tiempo de un paseo al azar',p:[
r`Una molécula que se mueve al azar no avanza en proporción al tiempo, sino a su raíz. En tres dimensiones, $t\approx\frac{x^2}{6D}$, donde $D$ es el **coeficiente de difusión**. Para ir diez veces más lejos tarda cien veces más.`]}],
niveles:{
base:[
{t:'Dos planes de célula',p:[
{tabla:{cab:['','Procariota','Eucariota'],filas:[['Quiénes','Bacterias y arqueas','Animales, plantas, hongos y protistas'],['Tamaño','1 a 5 μm','10 a 100 μm'],['ADN','Casi siempre circular, en el citoplasma','Lineal, en el núcleo'],['Orgánulos con membrana','No, salvo excepciones','Sí'],['Ribosomas','70S','80S'],['División','Bipartición','Mitosis']]}},
'Las dos tienen membrana, citoplasma, ribosomas y ADN. Lo que comparten es mucho y se explica por su origen común.']},
{t:'Los orgánulos',p:[
{lista:['**Núcleo**: guarda el ADN.','**Retículo y aparato de Golgi**: fabrican y envían proteínas y lípidos.','**Mitocondrias**: obtienen energía con oxígeno.','**Lisosomas**: digieren.','**Citoesqueleto**: da forma y mueve.']},
{tabla:{cab:['','Animal','Vegetal'],filas:[['Pared','No','Sí, de celulosa'],['Cloroplastos','No','Sí, en las partes verdes'],['Vacuola','Pequeñas','Una grande, hasta el 90 % del volumen'],['Centriolos','Sí','No en la mayoría'],['Reserva','Glucógeno','Almidón']]}},
'Las células vegetales también tienen mitocondrias. Es un error muy común pensar que usan solo cloroplastos.']}],
intermedio:[
{t:'El problema de ser grande',p:[
r`Una célula gasta en proporción a su volumen y se alimenta por su superficie. Además, la difusión se vuelve lenta. Para una proteína con $D=10\ud{\mu m^2/s}$, cruzar $1\ud{\mu m}$ lleva $17\ud{ms}$. Cruzar $10$, casi dos segundos. Cruzar $1\ud{mm}$, casi cinco horas.`,
'Las células eucariotas lo resuelven de varias maneras: compartimentos que concentran enzimas y sustratos, transporte activo por el citoesqueleto ([[B03.08]]), pliegues en la membrana y formas alargadas o planas.',
r`Hay bacterias gigantes que confirman la regla. *Thiomargarita magnifica*, descrita en 2022, llega a medir un centímetro. Es casi toda vacuola, y su citoplasma es una capa fina.`]},
{t:'Orgánulos que fueron bacterias',p:[
'Lynn Margulis defendió desde 1967 que las mitocondrias y los cloroplastos descienden de bacterias que vivían dentro de otra célula. Las pruebas son muchas:',
{lista:['Tienen ADN propio, circular, y ribosomas parecidos a los bacterianos.','Se dividen por su cuenta y no se fabrican desde cero.','Tienen dos membranas, y la interna se parece a la de las bacterias.','Algunos antibióticos que frenan ribosomas bacterianos les afectan.','Las comparaciones de genes sitúan a la mitocondria entre las alfaproteobacterias y al cloroplasto, entre las cianobacterias.']},
'La mayoría de sus genes pasó al núcleo. La mitocondria humana conserva 37, de los que 13 codifican proteínas, y sus otras mil y pico proteínas llegan del citoplasma.']}],
carrera:[
{t:'¿De dónde sale la célula eucariota?',p:[
r`La hipótesis más apoyada es que el hospedador fue una **arquea**. En 2015 se encontraron en sedimentos del Atlántico los genomas de las arqueas de Asgard, con genes que se creían exclusivos de eucariotas, como parientes de la actina y de las proteínas que doblan membranas. En los árboles actuales, los eucariotas salen de dentro de ese grupo. Eso deja dos dominios principales, bacterias y arqueas, y a nosotros como una rama mestiza.`,
r`Los genes eucariotas de información (copia, transcripción, traducción) se parecen a los de arqueas, y los del metabolismo, a los de bacterias. Se discute si la mitocondria llegó pronto y permitió lo demás, o si el hospedador ya era complejo. No se conocen eucariotas que nunca hayan tenido mitocondria: los que no la tienen la perdieron.`]},
{t:'Procariotas con orden interno',p:[
r`La célula procariota no es una bolsa. Tiene proteínas emparentadas con el citoesqueleto (FtsZ con la tubulina, MreB con la actina), un nucleoide organizado y **microcompartimentos** de proteína. En los carboxisomas de las cianobacterias, la enzima que fija el $\mathrm{CO_2}$ trabaja en un ambiente enriquecido. Las bacterias magnetotácticas tienen vesículas con cristales de magnetita.`,
r`Dentro de las células también hay compartimentos **sin membrana**. Son gotas ricas en proteínas y ARN que se separan del citoplasma como el aceite del agua, por muchas interacciones débiles. El nucléolo es una. Se forman y se deshacen en minutos.`]},
{t:'Hasta dónde llega el oxígeno',p:[
r`En una esfera que consume oxígeno a un ritmo $M$ por unidad de volumen, con concentración $C$ en la superficie, el centro se queda sin oxígeno si el radio supera`,
{f:r`R_{\max}=\sqrt{\frac{6DC}{M}}`},
r`Con valores de tejido, sale un par de décimas de milímetro. Por eso un animal de más de un milímetro necesita circulación o ser muy plano, y por eso un tumor no crece mucho sin vasos nuevos ([[B13.04]]).`]}]},
formulas:[
{n:'Superficie entre volumen',f:r`\frac SV=\frac3R=\frac6d`,d:r`Esfera de radio $R$ o diámetro $d$. En $\mathrm{\mu m^{-1}}$ si el radio va en micrómetros.`},
{n:'Tiempo de difusión',f:r`t\approx\frac{x^2}{6D}`,d:r`En tres dimensiones. $D$ de una proteína en el citoplasma: unos $10\ud{\mu m^2/s}$. De una molécula pequeña, unos 200 o 300.`},
{n:'Radio máximo con oxígeno por difusión',f:r`R_{\max}=\sqrt{\frac{6DC}{M}}`,d:r`Esfera sin circulación. $C$ en $\mathrm{mol/m^3}$, $M$ en $\mathrm{mol/(m^3\,s)}$ y $D$ en $\mathrm{m^2/s}$.`}],
ejemplo:{t:'Crecer sin pasar hambre',p:[
r`Compara una bacteria esférica de $1\ud{\mu m}$ de diámetro con una célula de $20$. ¿Cuánto cambia el volumen, la superficie y su cociente? ¿Cuánto tendría que plegar su membrana la grande para tener el cociente de la pequeña?`,
{pasos:[
['Volumen',r`$20^3=8000$ veces mayor.`],
['Superficie',r`$20^2=400$ veces mayor.`],
['Cociente',r`Pequeña: $\frac61=6\ud{\mu m^{-1}}$. Grande: $\frac6{20}=0,3\ud{\mu m^{-1}}$.`],
['Pliegues',r`Necesitaría $\frac{6}{0,3}=20$ veces más superficie.`]]}],
fin:['Las células del intestino lo hacen con microvellosidades, que multiplican por unas diez o veinte su cara activa. Muchas células consiguen lo mismo con membranas internas: el retículo endoplasmático de un hepatocito tiene decenas de veces más superficie que su membrana externa.'],
comprueba:[['20^3',8000,''],['6/(1[μm])',6,'μm^-1'],['(6/(1[μm]))/(6/(20[μm]))',20,''],['(1[mm])^2/(6*10[μm^2/s])',4.63,'h']]},
ejercicios:[
{nivel:'base',p:'Una célula eucariota tiene un diámetro 15 veces mayor que el de una bacteria. ¿Cuántas veces es mayor su volumen?',calc:'15^3',r:3375,u:'',pista:'El volumen va con el cubo.',sol:r`$15^3=3375$.`},
{nivel:'base',p:'¿Cuánto vale el cociente entre superficie y volumen de una esfera de 2 μm de diámetro?',calc:'6/(2[μm])',r:3,u:'μm^-1',pista:r`$\frac6d$.`,sol:r`$\frac62=3\ud{\mu m^{-1}}$.`},
{nivel:'intermedio',p:r`Una proteína tiene $D=10\ud{\mu m^2/s}$. ¿Cuántos segundos tarda en alejarse $10\ud{\mu m}$ por difusión?`,calc:'(10[μm])^2/(6*10[μm^2/s])',r:1.67,u:'s',pista:r`$t=\frac{x^2}{6D}$.`,sol:r`$\frac{100}{60}=1,67\ud{s}$.`},
{nivel:'intermedio',p:'¿Y cuántos milisegundos tarda en recorrer 1 μm, la anchura de una bacteria?',calc:'(1[μm])^2/(6*10[μm^2/s])',r:16.7,u:'ms',pista:'Diez veces menos distancia es cien veces menos tiempo.',sol:r`$\frac{1}{60}\ud{s}=16,7\ud{ms}$.`},
{nivel:'carrera',p:r`Una bacteria de $1\ud{\mu m^3}$ tiene 20 000 ribosomas, que se pueden tratar como esferas de 20 nm de diámetro. ¿Qué porcentaje de su volumen ocupan?`,calc:'20000*pi/6*(20[nm])^3/(1[μm^3])',r:8.38,u:'%',pista:r`Volumen de una esfera: $\frac{\pi d^3}{6}$.`,sol:r`$20\,000\cdot4189=8,38\cdot10^7\ud{nm^3}$, y $1\ud{\mu m^3}=10^9\ud{nm^3}$: el $8,38\ud{\%}$.`},
{nivel:'carrera',p:r`Un agregado de células consume $0,020\ud{mol/(m^3\,s)}$ de oxígeno. En su superficie hay $0,10\ud{mol/m^3}$ y $D=1,5\cdot10^{-9}\ud{m^2/s}$. ¿Qué radio máximo, en micrómetros, tiene el centro oxigenado?`,calc:'sqrt(6*1.5e-9[m^2/s]*0.1[mol/m^3]/(0.02[mol/m^3/s]))',r:212,u:'μm',pista:'Aplica la fórmula del radio máximo.',sol:r`$\sqrt{\frac{6\cdot1,5\cdot10^{-9}\cdot0,10}{0,020}}=2,12\cdot10^{-4}\ud{m}=212\ud{\mu m}$. Los organoides de laboratorio tienen justo ese problema.`}],
errores:[
['Decir que las procariotas no tienen ADN','No tienen núcleo. El ADN está en el citoplasma.'],
['Pensar que las plantas no tienen mitocondrias','Las tienen y respiran, de día y de noche.'],
['Creer que las arqueas son bacterias raras','Son otro dominio. En varios aspectos se parecen más a nosotros.']],
test:[
['base','¿Qué tienen todas las células?',['Membrana, ADN y ribosomas','Núcleo, membrana y mitocondrias','Pared celular'],0,'El resto depende del tipo.'],
['base','¿Qué estructura tiene una célula vegetal y no una animal?',['Mitocondrias','Núcleo','Pared de celulosa'],2,'También cloroplastos y una gran vacuola.'],
['base','¿Qué célula es procariota?',['La de una levadura','La de una bacteria','La de una ameba'],1,'Las otras dos tienen núcleo.'],
['intermedio','¿Qué prueba apoya que la mitocondria fue una bacteria?',['Que da energía','Que tiene ribosomas de tipo bacteriano','Que está en todas las células eucariotas del cuerpo'],1,'Y también ADN propio y división independiente.'],
['intermedio','Al duplicar el diámetro de una célula, ¿qué hace su superficie por unidad de volumen?',['Se duplica','No cambia','Se reduce a la mitad'],2,r`Va con $\frac1d$.`],
['intermedio','¿Cuánto más tarda una molécula en difundir 5 veces más lejos?',['25 veces','5 veces','125 veces'],0,'El tiempo va con el cuadrado de la distancia.'],
['carrera','¿Qué son las arqueas de Asgard?',['Bacterias con núcleo','Virus gigantes del Atlántico','Los parientes procariotas más cercanos a los eucariotas'],2,'Tienen genes antes considerados exclusivos nuestros.'],
['carrera','¿Qué es el nucléolo desde el punto de vista físico?',['Un orgánulo con doble membrana','Una gota separada, sin membrana','Un cristal de proteínas y ADN'],1,'Se forma por separación de fases.'],
['carrera','¿Por qué un animal grueso necesita circulación?',['La difusión del oxígeno llega a menos de un milímetro','Sus células son más grandes','Sus células no tienen mitocondrias suficientes'],0,r`$R_{\max}$ es de unas décimas de milímetro.`]],
resumen:['Las procariotas no tienen núcleo y son pequeñas. Las eucariotas tienen orgánulos.','Al crecer, el volumen aumenta más que la superficie y la difusión se vuelve lenta.','Mitocondrias y cloroplastos descienden de bacterias.','Los eucariotas surgieron de la unión de una arquea y una bacteria.'],
fuentes:[BIO('4.2','Prokaryotic Cells','4-2-prokaryotic-cells'),BIO('4.3','Eukaryotic Cells','4-3-eukaryotic-cells'),BIO('23.1','Eukaryotic Origins','23-1-eukaryotic-origins'),wiki('Célula eucariota','C%C3%A9lula_eucariota')]
})

ampliar('B03.03',{
minutos:60,
pregunta:'Tus células gastan una quinta parte de la energía o más en sacar sodio. ¿Para qué?',
clave:r`Para tener un desnivel que aprovechar. La **membrana** deja pasar pocas cosas sola. Las **proteínas de transporte** deciden el resto. Unas abren paso a favor del gradiente, sin gasto. Otras bombean en contra, con ATP. El sodio que se bombea fuera vuelve a entrar arrastrando glucosa, o produce las señales eléctricas de los nervios.`,
objetivos:['Describir el modelo de mosaico fluido.','Clasificar los tipos de transporte.','Calcular la energía de mover un soluto o un ion.','Explicar el cotransporte y su límite.'],
requiere:['B01.03','B01.01','B03.02'],
abre:['B03.05','B03.09','B11.06','B12.02'],
matematicas:[
{t:'Flujo',p:[
r`El **flujo** $J$ es la cantidad que cruza por unidad de superficie y de tiempo. Si la membrana tiene permeabilidad $P$ y hay una diferencia de concentración $\Delta C$, $J=P\,\Delta C$. Es como el agua por un filtro: más diferencia o más poros, más paso.`]},
{nivel:'intermedio',t:'Energía de un desnivel',p:[
r`Pasar un mol de una concentración $c_1$ a otra $c_2$ cuesta $RT\ln\frac{c_2}{c_1}$. Si $c_2>c_1$ es positivo y hay que pagarlo. A 37 °C, $RT=2,58\ud{kJ/mol}$, y un factor de diez cuesta $5,9\ud{kJ/mol}$.`]}],
niveles:{
base:[
{t:'Un mosaico fluido',p:[
'La membrana es una doble capa de fosfolípidos con proteínas metidas en ella. Los lípidos y muchas proteínas se deslizan de lado, como gente en una plaza. Singer y Nicolson lo llamaron **mosaico fluido** en 1972.',
'Las moléculas pequeñas y apolares, como el oxígeno y el dióxido de carbono, la atraviesan sin ayuda. El agua, a medias. Los iones y los azúcares, casi nada.',
{tabla:{cab:['Transporte','Dirección','Energía','Ejemplo'],filas:[['Difusión simple','A favor','No','Oxígeno'],['Difusión facilitada','A favor, por una proteína','No','Glucosa en el músculo'],['Transporte activo','En contra','Sí','Bomba de sodio y potasio'],['Endocitosis y exocitosis','Dentro de vesículas','Sí','Insulina que sale, bacteria engullida']]}}]},
{t:'La bomba de sodio y potasio',p:[
'En cada ciclo saca tres iones de sodio y mete dos de potasio, y gasta un ATP. Fuera queda mucho sodio y dentro, mucho potasio.',
{figura:esquema({alto:230,titulo:'La bomba de sodio y potasio en la membrana, con sus iones',piezas:[['trazo','M20 90h520v50h-520z',{relleno:'var(--c4)'}],['trazo','M240 80h80v70h-80z',{relleno:'var(--c1)'}],['texto',280,120,'bomba'],['flecha',265,190,265,35,'3 Na⁺',{color:'var(--c2)',dx:-35,dy:0}],['flecha',298,35,298,190,'2 K⁺',{color:'var(--c3)',dx:35,dy:0}],['texto',90,60,'fuera: 145 mM Na⁺, 4 mM K⁺'],['texto',90,180,'dentro: 12 mM Na⁺, 140 mM K⁺'],['texto',430,185,'ATP → ADP + fosfato']]}),pie:'Concentraciones típicas de una célula de mamífero.'},
'La energía no se pierde: queda en el desnivel, como el agua en un embalse.']}],
intermedio:[
{t:'Canales y transportadores',p:[
{lista:['**Canales**: un poro que se abre y se cierra. Dejan pasar millones de iones por segundo. Los de potasio dejan pasar potasio y no sodio, que es más pequeño, porque solo el primero encaja en el filtro sin su agua.','**Transportadores**: cambian de forma en cada viaje. De cientos a miles de moléculas por segundo. Se saturan, como las enzimas.']},
r`Las **acuaporinas** dejan pasar unos tres mil millones de moléculas de agua por segundo y ningún protón. Las descubrió Peter Agre.`,
{figura:grafica({x:[0,20],y:[0,100],ejeX:'concentración fuera (mM)',ejeY:'velocidad de entrada (% )',titulo:'Entrada por difusión simple y por un transportador',series:[{f:x=>4*x,nombre:'difusión simple'},{f:x=>100*x/(x+2),nombre:'transportador'}]}),pie:'La difusión simple crece en línea recta. El transportador se satura.'}]},
{t:'Colarse con el sodio',p:[
r`Un **cotransportador** acopla la bajada de un soluto a la subida de otro. En el intestino, SGLT1 mete una glucosa con dos iones de sodio. Si van en el mismo sentido se llama simporte y si van en sentidos opuestos, antiporte.`,
'Este mecanismo ha salvado millones de vidas. El **suero oral** contra las diarreas lleva sal y glucosa juntas: el sodio y la glucosa entran a la vez y el agua los sigue por ósmosis.',
r`Es **transporte activo secundario**. No gasta ATP directamente, pero depende del gradiente que creó la bomba. Si se bloquea la bomba con ouabaína, el cotransporte acaba parándose.`]}],
carrera:[
{t:'La energía de un ion',p:[
r`Un ion nota dos fuerzas: la concentración y el voltaje. Para entrar desde fuera,`,
{f:r`\Delta G=RT\ln\frac{c_{\text{dentro}}}{c_{\text{fuera}}}+zFV_m`},
r`con $z$ la carga, $F=96\,485\ud{C/mol}$ y $V_m$ el potencial de dentro respecto a fuera, unos $-70\ud{mV}$. Para el sodio, los dos términos son negativos y suman $-13,2\ud{kJ/mol}$. Para el potasio se oponen y casi se cancelan. Cuando $\Delta G=0$, el voltaje es el de equilibrio de ese ion: es la ecuación de Nernst ([[B12.02]]).`,
r`Un cotransportador con $n$ iones de sodio puede acumular un soluto sin carga hasta`,
{f:r`\frac{c_{\text{dentro}}}{c_{\text{fuera}}}\le e^{-n\Delta G_{\mathrm{Na}}/RT}`},
r`Con $n=1$ el máximo es $170$. Con $n=2$, casi $28\,000$. Por eso el riñón, que no puede dejar escapar glucosa, usa al final del túbulo la versión con dos.`]},
{t:'¿Es de verdad un mosaico fluido?',p:[
r`El modelo se ha matizado. Muchas proteínas están frenadas por el citoesqueleto, que forma cercados. La difusión lateral de un lípido es de alrededor de $1\ud{\mu m^2/s}$, y la de muchas proteínas, de diez a cien veces menor. El colesterol y los esfingolípidos pueden formar zonas más ordenadas, las **balsas lipídicas**, pequeñas y pasajeras. Se ven bien en membranas artificiales, y en células vivas su tamaño y su papel siguen en discusión.`,
r`Pasar un lípido de una cara a otra es muy raro sin ayuda. Lo hacen enzimas: flipasas y flopasas, con ATP, y escramblasas, sin él.`]},
{t:'Familias de bombas',p:[
{tabla:{cab:['Familia','Ejemplo','Nota'],filas:[['Tipo P','Sodio y potasio, calcio, protones del estómago','Se añaden a sí mismas un fosfato'],['Tipo V','Protones a los lisosomas','Giran, parientes de la ATP sintasa'],['ABC','P-glicoproteína, CFTR','La primera expulsa fármacos y causa resistencia. CFTR es un canal']]}},
r`El omeprazol inactiva la bomba de protones del estómago. Es un profármaco que solo se vuelve activo en medio ácido, así que actúa donde hace falta.`]}]},
formulas:[
{n:'Flujo por difusión',f:r`J=P\,\Delta C`,d:r`$J$ en $\mathrm{mol/(m^2\,s)}$, $P$ en m/s y $\Delta C$ en $\mathrm{mol/m^3}$, que equivale a mM.`},
{n:'Energía de un soluto sin carga',f:r`\Delta G=RT\ln\frac{c_2}{c_1}`,d:r`De la concentración $c_1$ a la $c_2$.`},
{n:'Energía de un ion al entrar',f:r`\Delta G=RT\ln\frac{c_{\text{dentro}}}{c_{\text{fuera}}}+zFV_m`,d:r`$V_m$ en voltios. Negativa: entra solo.`},
{n:'Bomba de sodio y potasio',f:r`3\,\mathrm{Na^+_{dentro}}+2\,\mathrm{K^+_{fuera}}+\mathrm{ATP}\to3\,\mathrm{Na^+_{fuera}}+2\,\mathrm{K^+_{dentro}}+\mathrm{ADP}+\mathrm{P_i}`,d:'Saca una carga positiva neta en cada ciclo.'}],
ejemplo:{t:'¿Le llega un ATP a la bomba?',p:[
r`Con sodio a $145\ud{mM}$ fuera y $12$ dentro, potasio a $4$ y $140$, y $V_m=-70\ud{mV}$ a 37 °C, ¿cuánta energía necesita cada ciclo? La hidrólisis de un ATP da unos $50\ud{kJ/mol}$.`,
{pasos:[
['Sacar un mol de sodio',r`Concentración: $2,577\ln\frac{145}{12}=6,42$. Voltaje: salir hacia el lado positivo cuesta $96,5\cdot0,070=6,75$. Total: $13,2\ud{kJ/mol}$.`],
['Meter un mol de potasio',r`Concentración: $2,577\ln\frac{140}{4}=9,16$. El voltaje ayuda: $-6,75$. Total: $2,4\ud{kJ/mol}$.`],
['Un ciclo',r`$3\cdot13,2+2\cdot2,4=44,4\ud{kJ/mol}$.`],
['Comparar',r`Con $50$ disponibles, sobra algo más de un 10 %.`]]}],
fin:['La bomba trabaja con un rendimiento cercano al 90 %. Si el ATP cae, como en un infarto, no puede con esos gradientes, entra sodio con agua y la célula se hincha. También se podría invertir: con gradientes enormes, la misma bomba fabrica ATP, y se ha comprobado en el laboratorio.'],
comprueba:[['8.314[J/mol/K]*310[K]*ln(145/12)+96485[C/mol]*70[mV]',13.2,'kJ/mol'],['8.314[J/mol/K]*310[K]*ln(140/4)-96485[C/mol]*70[mV]',2.41,'kJ/mol'],['3*13.18+2*2.41',44.4,'']]},
ejercicios:[
{nivel:'base',p:'Una bomba de sodio y potasio gasta 100 ATP por segundo. ¿Cuántos iones de sodio saca en ese tiempo?',calc:'3*100',r:300,u:'',pista:'Tres por cada ATP.',sol:r`$3\cdot100=300$, y mete 200 de potasio.`},
{nivel:'base',p:r`Una sustancia cruza una membrana con $P=2,0\cdot10^{-6}\ud{m/s}$ y una diferencia de concentración de $5\ud{mol/m^3}$. ¿Qué flujo hay, en $\mathrm{\mu mol/(m^2\,s)}$?`,calc:'2e-6[m/s]*5[mol/m^3]',r:10,u:'μmol/m^2/s',pista:r`$J=P\Delta C$.`,sol:r`$2,0\cdot10^{-6}\cdot5=10^{-5}\ud{mol/(m^2\,s)}=10\ud{\mu mol/(m^2\,s)}$.`},
{nivel:'intermedio',p:'¿Cuánta energía cuesta, en kJ/mol, meter glucosa en una célula contra un gradiente de diez veces a 310 K?',calc:'8.314[J/mol/K]*310[K]*ln(10)',r:5.93,u:'kJ/mol',pista:r`$RT\ln\frac{c_2}{c_1}$.`,sol:r`$2,577\cdot2,303=5,93\ud{kJ/mol}$.`},
{nivel:'intermedio',p:r`Una acuaporina deja pasar $3,0\cdot10^9$ moléculas de agua por segundo. ¿Cuántas acuaporinas harían falta para que entrara 1 pL en un segundo? (1 L de agua tiene 55,5 mol)`,calc:'1[pL]*55.5[mol/L]*6.022e23[mol^-1]/3e9',r:11100,u:'',pista:'Calcula las moléculas que hay en 1 pL.',sol:r`$10^{-12}\cdot55,5\cdot6,022\cdot10^{23}=3,34\cdot10^{13}$ moléculas. Entre $3\cdot10^9$ son $11\,100$. Un glóbulo rojo tiene unas 200 000.`},
{nivel:'carrera',p:r`Calcula $\Delta G$ para la entrada de potasio (4 mM fuera, 140 dentro) en una célula a $-90\ud{mV}$ y 310 K, en kJ/mol.`,calc:'8.314[J/mol/K]*310[K]*ln(140/4)-96485[C/mol]*90[mV]',r:.479,u:'kJ/mol',pista:'La concentración se opone y el voltaje ayuda.',sol:r`$9,163-8,684=0,479\ud{kJ/mol}$. Casi cero: a ese voltaje el potasio está cerca de su equilibrio.`},
{nivel:'carrera',p:r`La entrada de un mol de sodio libera $13,18\ud{kJ}$. ¿Hasta cuántas veces puede concentrar glucosa un cotransportador que usa 2 iones de sodio, a 310 K?`,calc:'exp(2*13.18[kJ/mol]/(8.314[J/mol/K]*310[K]))',r:27700,u:'',pista:r`$e^{n\,|\Delta G|/RT}$.`,sol:r`$e^{26,36/2,577}=e^{10,23}=27\,700$ veces, en condiciones ideales.`}],
errores:[
['Decir que la difusión facilitada gasta energía','Solo usa una proteína. Va a favor del gradiente.'],
['Confundir difusión y ósmosis','La ósmosis es el paso del agua a través de una membrana que retiene los solutos.'],
['Olvidar el voltaje al hablar de iones','El potasio está 35 veces más concentrado dentro y aun así casi no sale, porque el voltaje lo retiene.']],
test:[
['base','¿Qué cruza la membrana sin ayuda?',['El sodio','El oxígeno','La glucosa'],1,'Es pequeño y apolar.'],
['base','¿Qué distingue al transporte activo?',['Que usa proteínas','Que es muy rápido','Que va en contra del gradiente y gasta energía'],2,'La difusión facilitada también usa proteínas.'],
['base','¿Qué mueve la bomba en cada ciclo?',['3 Na⁺ fuera y 2 K⁺ dentro','2 Na⁺ fuera y 3 K⁺ dentro','3 Na⁺ dentro y 2 K⁺ fuera'],0,'Con un ATP.'],
['intermedio','¿Por qué el suero oral lleva glucosa y sal juntas?',['Porque sabe mejor','Porque la glucosa mata a las bacterias','Porque entran por el mismo transportador'],2,'El agua los sigue por ósmosis.'],
['intermedio','¿Qué indica que un transporte se sature?',['Que lo hace una proteína','Que es difusión simple','Que la membrana se ha roto en varios sitios'],0,'Hay un número limitado de sitios.'],
['intermedio','Se bloquea la bomba de sodio y potasio. ¿Qué le pasa al cotransporte de glucosa?',['Se acelera','Se va deteniendo','No le afecta porque no usa ATP'],1,'Desaparece el gradiente de sodio del que vive.'],
['carrera',r`¿Qué ocurre con un ion cuando $\Delta G=0$?`,['No hay flujo neto','El canal se cierra','Las concentraciones son iguales a los dos lados'],0,'El voltaje equilibra la diferencia de concentración.'],
['carrera','¿Qué ventaja tiene usar dos iones de sodio por glucosa?',['Es más rápido','Puede concentrarla mucho más','Gasta menos energía por cada glucosa'],1,'El límite se eleva al cuadrado, a cambio de más gasto.'],
['carrera','¿Dónde se activa el omeprazol?',['En la sangre','En cualquier célula con bombas de protones','En el medio ácido junto a la bomba del estómago'],2,'Es un profármaco.']],
resumen:['La membrana es una bicapa fluida con proteínas que deciden qué pasa.','El transporte a favor del gradiente no gasta energía. El que va en contra, sí.','La bomba de sodio y potasio crea gradientes que mueven muchos otros procesos.','En un ion cuentan la concentración y el voltaje.'],
fuentes:[BIO('5.1','Components and Structure','5-1-components-and-structure'),BIO('5.3','Active Transport','5-3-active-transport'),ANA('3.1','The Cell Membrane','3-1-the-cell-membrane'),wiki('Membrana plasmática','Membrana_plasm%C3%A1tica')]
})

ampliar('B03.04',{
minutos:55,
pregunta:'¿Cómo encuentra la célula un gen en un ovillo de dos metros metido en una bola de seis micras?',
clave:r`El ovillo está ordenado. El ADN se enrolla en carretes de proteína, los **nucleosomas**, y forma la **cromatina**. Las zonas que se usan están abiertas y las que no, apretadas. Cada cromosoma ocupa su territorio. El **núcleo** separa la copia del ARN de su traducción, y miles de **poros** controlan qué entra y qué sale.`,
objetivos:['Describir las partes del núcleo.','Explicar los niveles de empaquetamiento del ADN.','Distinguir eucromatina y heterocromatina.','Estimar el tráfico por los poros nucleares.'],
requiere:['B01.08','B02.09','B03.02'],
abre:['B03.10','B04.01','B04.06'],
matematicas:[
{t:'Factor de compactación',p:[
r`Es la longitud estirada entre la longitud que ocupa. Si un hilo de $50\ud{nm}$ se enrolla en un carrete de $11$, el factor es $\frac{50}{11}\approx4,5$. Dos empaquetamientos seguidos multiplican sus factores.`]}],
niveles:{
base:[
{t:'Las partes del núcleo',p:[
{lista:['**Envoltura**: dos membranas, continuas con el retículo endoplasmático.','**Poros**: puertas con control. Lo pequeño pasa solo; lo grande necesita una contraseña.','**Cromatina**: el ADN con sus proteínas.','**Nucléolo**: la fábrica de ribosomas.','**Lámina**: una malla de proteínas que da forma.']},
'Los glóbulos rojos de los mamíferos pierden el núcleo al madurar. No pueden fabricar proteínas nuevas y duran unos 120 días. Las fibras del músculo tienen cientos.']},
{t:'Cromatina y cromosomas',p:[
'Son lo mismo en dos estados. La mayor parte del tiempo el ADN está suelto, como cromatina, y se puede leer. Antes de dividirse, la célula lo compacta en **cromosomas**, que se transportan sin enredarse.',
'Un cromosoma de los dibujos, en forma de X, es un cromosoma ya copiado: dos **cromátidas** iguales unidas por el **centrómero**. Los extremos son los **telómeros**.',
{tabla:{cab:['Especie','Cromosomas'],filas:[['Ser humano','46 (23 parejas)'],['Perro','78'],['Mosca del vinagre','8'],['Olivo','46'],['Helecho *Ophioglossum*','Más de 1000 en alguna especie']]}},
'El número no indica complejidad.']}],
intermedio:[
{t:'Del ADN al cromosoma',p:[
r`Un **nucleosoma** son $147$ pares de ADN que dan $1,65$ vueltas alrededor de ocho histonas: dos de cada H2A, H2B, H3 y H4. La histona H1 sujeta la entrada y la salida. Con el tramo que los une, hay uno cada $200$ pares más o menos. Las histonas son ricas en lisina y arginina, positivas, que se pegan a los fosfatos.`,
{tabla:{cab:['Nivel','Compactación aproximada'],filas:[['Doble hélice','1'],['Collar de nucleosomas','6 o 7'],['Lazos en interfase','De cientos a mil'],['Cromosoma en metafase','Unas 10 000']]}},
'Los libros antiguos ponen después una fibra regular de 30 nm. Se ve en el tubo de ensayo, pero en la mayoría de las células vivas no se ha encontrado. La cromatina parece una cadena irregular, más o menos densa.']},
{t:'Abierta y cerrada',p:[
{lista:['**Eucromatina**: abierta, rica en genes, se copia pronto en la fase S.','**Heterocromatina constitutiva**: siempre cerrada. Centrómeros y telómeros, con mucho ADN repetido.','**Heterocromatina facultativa**: cerrada en unas células y no en otras, como el X inactivo ([[B02.10]]).']},
r`Cada cromosoma ocupa un **territorio**. Las zonas pobres en genes suelen estar junto a la lámina y las ricas, hacia el interior. Las mutaciones de la lámina A causan enfermedades muy distintas, entre ellas la progeria, un envejecimiento prematuro.`]}],
carrera:[
{t:'La aduana de los poros',p:[
r`El complejo del poro nuclear pesa unos $110$ millones de dalton y tiene simetría de ocho. Su interior está lleno de proteínas desordenadas ricas en fenilalanina y glicina, que forman una malla. Lo que mide menos de unos $40$ kilodalton pasa por difusión. Lo mayor necesita una **señal de localización nuclear** y una importina que se disuelva en la malla.`,
r`La dirección la da **Ran**, una proteína que lleva GTP dentro del núcleo y GDP fuera. Ran-GTP suelta la carga de las importinas y engancha la de las exportinas. Las enzimas que cambian su estado están una a cada lado. Es un gradiente químico usado como señal de «estás dentro». El coste es de un GTP por viaje, más o menos.`]},
{t:'El nucleosoma respira',p:[
r`Un nucleosoma tapa el ADN que lleva. Pero los extremos se despegan y se pegan muchas veces por segundo, con probabilidades de $10^{-2}$ a $10^{-1}$ en los bordes y de $10^{-5}$ en el centro. Un factor de transcripción aprovecha esos momentos. Si varios tienen sitios en el mismo nucleosoma, el primero ayuda al siguiente sin que se toquen: es una cooperación sin contacto directo.`,
r`Las **remodeladoras**, como SWI/SNF, deslizan o retiran nucleosomas con ATP. Alrededor del 20 % de los cánceres tiene mutada alguna de sus piezas.`,
r`Existen variantes de las histonas. CENP-A sustituye a H3 en el centrómero y marca dónde irá el cinetocoro, por encima de la secuencia de ADN.`]},
{t:'El nucléolo',p:[
r`Se forma alrededor de los genes de ARN ribosómico, unas $300$ copias en los cromosomas 13, 14, 15, 21 y 22. Tiene capas, como gotas dentro de gotas, y en cada una ocurre una etapa: copia, recorte y montaje con proteínas que llegan del citoplasma. Una célula en crecimiento fabrica miles de ribosomas por minuto. Un nucléolo grande es una de las pistas que usa un patólogo para sospechar de una célula tumoral.`]}]},
formulas:[
{n:'Número de nucleosomas',f:r`n\approx\frac{N}{200}`,d:r`$N$ pares de bases. La distancia entre nucleosomas varía de 160 a 220 según el tejido.`},
{n:'Longitud del ADN',f:r`L=0,34\,N\ud{nm}`,d:'Estirado, en forma B.'},
{n:'Factor de compactación',f:r`f=\frac{L_{\text{ADN}}}{L_{\text{cromosoma}}}`,d:'En metafase ronda 10 000.'}],
ejemplo:{t:'Lo que tiene que entrar por los poros',p:[
r`En las 8 horas de la fase S, una célula duplica sus 31 millones de nucleosomas. Cada uno necesita 8 histonas, que se fabrican en el citoplasma. El núcleo tiene 3000 poros. ¿Cuántas histonas por segundo pasan por cada uno?`,
{pasos:[
['Histonas totales',r`$31\cdot10^6\cdot8=2,5\cdot10^8$.`],
['Por segundo',r`$\frac{2,5\cdot10^8}{28\,800}=8600$.`],
['Por poro',r`$\frac{8600}{3000}=2,9$ por segundo.`],
['Capacidad',r`Un poro maneja del orden de $1000$ moléculas por segundo. Las histonas usan menos del 1 %.`]]}],
fin:['Sobra capacidad para el resto: factores de transcripción, polimerasas, proteínas para los ribosomas y, en sentido contrario, subunidades ribosómicas y ARN.'],
comprueba:[['31e6*8/(8[h])/3000',2.87,'s^-1'],['6.2e9/200/1e6',31,''],['0.34[nm]*6.2e9',2.11,'m']]},
ejercicios:[
{nivel:'base',p:'Una célula humana en metafase tiene 46 cromosomas. ¿Cuántas cromátidas hay?',calc:'46*2',r:92,u:'',pista:'Cada cromosoma está ya copiado.',sol:r`$46\cdot2=92$.`},
{nivel:'base',p:'¿Cuántos nanómetros de ADN se enrollan en un nucleosoma de 147 pares, a 0,34 nm por par?',calc:'147*0.34[nm]',r:50,u:'nm',pista:'Pares por avance.',sol:r`$147\cdot0,34=50\ud{nm}$, en un carrete de $11\ud{nm}$ de ancho.`},
{nivel:'intermedio',p:'El cromosoma 1 tiene 249 millones de pares y en metafase mide unos 10 μm. ¿Cuál es su factor de compactación?',calc:'249e6*0.34[nm]/(10[μm])',r:8470,u:'',pista:'Calcula su longitud estirado.',sol:r`$249\cdot10^6\cdot0,34\ud{nm}=8,47\ud{cm}$. $\frac{84\,700}{10}=8470$ veces.`},
{nivel:'intermedio',p:'Un núcleo con 2000 poros deja pasar 500 moléculas por segundo en cada uno. ¿Cuántos millones de moléculas pasan por minuto?',calc:'2000*500*60/1e6',r:60,u:'',pista:'Multiplica y pasa a minutos.',sol:r`$2000\cdot500\cdot60=6\cdot10^7$, es decir, 60 millones.`},
{nivel:'carrera',p:r`Un nucleosoma es como un cilindro de 11 nm de diámetro y 5,5 nm de alto. ¿Qué porcentaje de un núcleo de $500\ud{\mu m^3}$ ocupan 31 millones?`,calc:'31e6*pi/4*(11[nm])^2*5.5[nm]/(500[μm^3])',r:3.24,u:'%',pista:'Volumen de un cilindro: base por altura.',sol:r`Cada uno ocupa $523\ud{nm^3}$. En total, $16,2\ud{\mu m^3}$. $\frac{16,2}{500}=3,24\ud{\%}$. Queda mucho sitio: lo difícil no es que quepa, sino ordenarlo.`},
{nivel:'carrera',p:'El borde de un nucleosoma está despegado el 2 % del tiempo. Un factor, a una concentración igual a 50 veces su constante de disociación, solo se une cuando está despegado. ¿Qué porcentaje del tiempo está ocupado su sitio? Usa p = x/(1 + x) con x = 0,02 · 50.',calc:'0.02*50/(1+0.02*50)',r:50,u:'%',pista:'El nucleosoma hace que la concentración eficaz sea 50 veces menor.',sol:r`$x=1$ y $p=\frac12=50\ud{\%}$. En ADN desnudo sería el 98 %.`}],
errores:[
['Pensar que la cromatina y los cromosomas son cosas distintas','Son la misma molécula, más o menos compactada.'],
['Decir que un cromosoma siempre tiene forma de X','Solo cuando está copiado y condensado.'],
['Contar cromosomas por brazos o cromátidas','Se cuentan centrómeros.']],
test:[
['base','¿Qué se fabrica en el nucléolo?',['Los ribosomas','El ADN','Los lisosomas'],0,'Se montan las dos subunidades y salen por los poros.'],
['base','¿Qué célula humana madura no tiene núcleo?',['La neurona','El óvulo','El glóbulo rojo'],2,'Lo expulsa al madurar.'],
['base','¿Cuándo se ven los cromosomas condensados?',['Mientras la célula lee sus genes','Al dividirse','Siempre'],1,'El resto del tiempo están sueltos.'],
['intermedio','¿Qué forma el núcleo de un nucleosoma?',['Ocho histonas','Cuatro ribosomas','Una importina y una exportina'],0,'Dos copias de cuatro tipos.'],
['intermedio','¿Por qué las histonas se pegan bien al ADN?',['Tienen carga negativa','Tienen carga positiva','Reconocen una secuencia concreta de ADN'],1,'Son ricas en lisina y arginina.'],
['intermedio','¿Qué es la heterocromatina constitutiva?',['La que se copia en ARN sin parar','La que solo hay en bacterias','La que está siempre cerrada'],2,'En centrómeros y telómeros.'],
['carrera','¿Qué da la dirección al transporte por los poros?',['La gravedad','La carga del ADN','La distribución de Ran-GTP'],2,'Abunda dentro y escasea fuera.'],
['carrera','¿Qué marca la posición del centrómero en los humanos?',['La variante de histona CENP-A','Un gen de ARN ribosómico','La primera horquilla de replicación de cada ciclo'],0,'Es una marca epigenética.'],
['carrera','¿Qué se sabe de la fibra de 30 nm?',['Está en todas las células','Se ve in vitro, pero poco en células vivas','Es la forma del cromosoma en metafase'],1,'La cromatina en la célula es más irregular.']],
resumen:['El núcleo guarda el ADN y separa la copia de la traducción.','El ADN se enrolla en nucleosomas y se compacta hasta 10 000 veces en metafase.','La eucromatina está abierta y la heterocromatina, cerrada.','Los poros controlan el tráfico con señales y con el gradiente de Ran.'],
fuentes:[BIO('4.3','Eukaryotic Cells','4-3-eukaryotic-cells'),ANA('3.3','The Nucleus and DNA Replication','3-3-the-nucleus-and-dna-replication'),wiki('Núcleo celular','N%C3%BAcleo_celular'),wiki('Cromatina','Cromatina')]
})

ampliar('B03.05',{
minutos:55,
pregunta:'¿Cómo sabe una proteína recién hecha si tiene que salir de la célula o quedarse?',
clave:r`Lleva la dirección escrita. Un tramo de su secuencia la dirige al **retículo endoplasmático**. De ahí pasa al **aparato de Golgi**, que la retoca y la clasifica, y viaja en **vesículas** hasta la membrana, los lisosomas o el exterior. Es una red de reparto con etiquetas, y en ella el interior de cada compartimento equivale al exterior de la célula.`,
objetivos:['Seguir el camino de una proteína que se secreta.','Explicar la hipótesis de la señal.','Describir cómo se forman y se fusionan las vesículas.','Calcular la acidez y la acumulación en un lisosoma.'],
requiere:['B02.06','B02.07','B03.03'],
abre:['B03.09','B03.10','B07.06','B12.04'],
matematicas:[
{t:'Factores de diez en el pH',p:[
r`Dos compartimentos con pH 7,2 y 4,8 se llevan $2,4$ puntos. La concentración de protones es $10^{2,4}=251$ veces mayor en el segundo. Una resta de pH se convierte en un cociente.`]}],
niveles:{
base:[
{t:'La ruta',p:[
{pasos:[['Retículo rugoso','Los ribosomas pegados a él meten la proteína dentro mientras la fabrican. Se pliega y recibe azúcares.'],['Golgi','Una pila de sacos. La proteína los recorre y sale etiquetada.'],['Vesículas','Bolsitas de membrana que se desprenden de un sitio y se funden con otro.'],['Destino','Fuera de la célula, la membrana o los lisosomas.']]},
'El **retículo liso**, sin ribosomas, fabrica lípidos y hormonas esteroides. En el hígado ayuda a eliminar fármacos y alcohol. En el músculo almacena calcio.']},
{t:'Los lisosomas',p:[
'Son bolsas ácidas con unas sesenta enzimas que digieren. Reciclan orgánulos viejos y destruyen bacterias capturadas. Si se rompieran, sus enzimas apenas actuarían en el citoplasma, que no es ácido: es una medida de seguridad.',
'Cuando falta una de sus enzimas, lo que debería digerir se acumula. Son las **enfermedades lisosómicas**, como la de Tay-Sachs o la de Gaucher.',
'Los **peroxisomas** no pertenecen a esta red del mismo modo. Descomponen ácidos grasos y agua oxigenada.']}],
intermedio:[
{t:'La etiqueta de entrada',p:[
r`Günter Blobel propuso y demostró que las proteínas llevan señales en su secuencia. La de entrada al retículo son unos 20 aminoácidos con un centro apolar, casi siempre al principio. En cuanto asoma del ribosoma, una partícula de ARN y proteína, la **SRP**, se une a ella, frena la traducción y lleva el conjunto a un canal del retículo. La síntesis se reanuda y la cadena entra. La señal se corta.`,
{tabla:{cab:['Destino','Señal'],filas:[['Retículo','Tramo apolar en el extremo amino'],['Quedarse en el retículo','KDEL al final'],['Lisosoma','Manosa-6-fosfato, puesta en el Golgi'],['Núcleo','Lisinas y argininas juntas'],['Mitocondria','Hélice con cargas positivas al principio'],['Peroxisoma','SKL al final'],['Ninguna','El citoplasma']]}},
'Si a una proteína del citoplasma se le añade la señal de otra, cambia de destino. Es la prueba de que la señal basta.']},
{t:'Vesículas: brotar y fundirse',p:[
{lista:['**Cubiertas**: proteínas que doblan la membrana y escogen la carga. COPII va del retículo al Golgi. COPI, de vuelta. La **clatrina**, desde el Golgi y desde la membrana hacia dentro.','**Rab**: pequeñas proteínas con GTP que dan identidad a cada compartimento.','**SNARE**: dos medias cremalleras, una en la vesícula y otra en el destino. Al cerrarse acercan las membranas hasta que se funden.']},
'La toxina botulínica (el bótox) corta las SNARE de las neuronas. Sin fusión no hay neurotransmisor, y el músculo no se contrae.']}],
carrera:[
{t:'La selección en la endocitosis',p:[
r`El colesterol viaja en partículas LDL. Un receptor las captura, se concentra en fosas con clatrina y la vesícula se corta con ayuda de la **dinamina**, que gasta GTP. En el endosoma, el pH cercano a 6 separa la LDL de su receptor. El receptor vuelve a la membrana y la LDL sigue al lisosoma. Cada receptor hace un viaje de ida y vuelta en unos diez minutos.`,
r`Michael Brown y Joseph Goldstein lo descubrieron al estudiar la **hipercolesterolemia familiar**, en la que el receptor falla. La proteína PCSK9 dirige el receptor a destruirse, y los anticuerpos que la bloquean bajan el colesterol en sangre ([[B13.05]]).`]},
{t:'Una bomba y una trampa',p:[
r`La bomba de tipo V mete protones con ATP hasta un pH de 4,5 a 5. Cada mol de protones cuesta $RT\ln10\cdot\Delta\mathrm{pH}+F\Delta\psi$, unos $16\ud{kJ/mol}$.`,
r`Esa acidez atrapa bases débiles. La forma sin carga entra, gana un protón y ya no puede salir. Si solo cruza la forma neutra, la acumulación es`,
{f:r`\frac{C_{\text{lis}}}{C_{\text{cit}}}=\frac{1+10^{\mathrm pK_a-\mathrm{pH}_{\text{lis}}}}{1+10^{\mathrm pK_a-\mathrm{pH}_{\text{cit}}}}`},
r`Así se concentran muchos fármacos, como la cloroquina.`]},
{t:'Cómo se movía el Golgi',p:[
r`Hubo dos modelos: sacos fijos entre los que van vesículas con la carga, o sacos que maduran y avanzan llevándola dentro, mientras las vesículas devuelven enzimas hacia atrás. En levaduras se filmó cómo un saco cambiaba de enzimas con el tiempo, y moléculas demasiado grandes para una vesícula, como el colágeno, cruzan el Golgi. Hoy se acepta sobre todo la **maduración de cisternas**, quizá con conexiones y vesículas añadidas.`,
r`Cuando se acumulan proteínas mal plegadas en el retículo se activa una respuesta con tres sensores (IRE1, PERK y ATF6): menos traducción, más chaperonas y más degradación. Si no basta, la célula se suicida. Las células que secretan mucho, como las beta del páncreas, viven cerca de ese límite.`]}]},
formulas:[
{n:'Cociente de protones',f:r`\frac{[\mathrm{H^+}]_1}{[\mathrm{H^+}]_2}=10^{\mathrm{pH}_2-\mathrm{pH}_1}`,d:'Entre dos compartimentos.'},
{n:'Superficie de una vesícula',f:r`S=\pi d^2`,d:'Lo que aporta o quita al fundirse o desprenderse.'},
{n:'Coste de bombear protones',f:r`\Delta G=2,303\,RT\,\Delta\mathrm{pH}+F\,\Delta\psi`,d:r`$\Delta\psi$ es el potencial del interior del lisosoma respecto al citoplasma, en voltios.`},
{n:'Atrapamiento de una base débil',f:r`\frac{C_{\text{lis}}}{C_{\text{cit}}}=\frac{1+10^{\mathrm pK_a-\mathrm{pH}_{\text{lis}}}}{1+10^{\mathrm pK_a-\mathrm{pH}_{\text{cit}}}}`,d:'Una sola base, si solo cruza la forma sin carga.'}],
ejemplo:{t:'Una trampa para bases',p:[
r`Un fármaco es una base con $\mathrm pK_a=8,5$. ¿Cuánto se concentra en un lisosoma a pH 4,8 respecto al citoplasma, a 7,2?`,
{pasos:[
['Lisosoma',r`$1+10^{8,5-4,8}=1+10^{3,7}=5013$. Casi todo tiene carga.`],
['Citoplasma',r`$1+10^{8,5-7,2}=1+10^{1,3}=20,95$.`],
['Cociente',r`$\frac{5013}{20,95}=239$ veces.`]]}],
fin:[r`Es casi la diferencia de protones, $10^{2,4}=251$, porque la base está protonada en los dos lados. Con dos grupos básicos, como la cloroquina, la acumulación ideal sería cercana al cuadrado. En la realidad es menor, porque el propio fármaco sube el pH del lisosoma y atrae agua que lo hincha.`],
comprueba:[['(1+10^(8.5-4.8))/(1+10^(8.5-7.2))',239,''],['10^(7.2-4.8)',251,''],['ln(10)*8.314[J/mol/K]*310[K]*2.4+96485[C/mol]*20[mV]',16.2,'kJ/mol']]},
ejercicios:[
{nivel:'base',p:'Un lisosoma tiene pH 5 y el citoplasma, 7. ¿Cuántas veces más protones hay por litro en el lisosoma?',calc:'10^(7-5)',r:100,u:'',pista:'Cada punto es un factor diez.',sol:r`$10^2=100$.`},
{nivel:'base',p:r`Una célula renueva los $1200\ud{\mu m^2}$ de su membrana en 60 minutos. ¿Cuántos $\mathrm{\mu m^2}$ por minuto entran y salen?`,calc:'1200[μm^2]/(60[min])',r:20,u:'μm^2/min',pista:'Divide.',sol:r`$\frac{1200}{60}=20\ud{\mu m^2/min}$.`},
{nivel:'intermedio',p:r`¿Cuántas vesículas de 100 nm de diámetro por minuto hacen falta para mover $20\ud{\mu m^2}$ de membrana?`,calc:'20[μm^2]/(pi*(100[nm])^2)',r:637,u:'',pista:r`Superficie de cada una: $\pi d^2$.`,sol:r`Cada una lleva $0,0314\ud{\mu m^2}$. $\frac{20}{0,0314}=637$.`},
{nivel:'intermedio',p:'Una proteína sale del retículo con una semivida de 20 minutos. ¿Qué porcentaje ha salido a los 45 minutos?',calc:'1-2^(-45/20)',r:79,u:'%',pista:'Calcula lo que queda y resta.',sol:r`$1-2^{-2,25}=1-0,21=79\ud{\%}$.`},
{nivel:'carrera',p:r`¿Cuántos protones libres hay en un lisosoma esférico de $0,50\ud{\mu m}$ de diámetro a pH 4,8?`,calc:'pi/6*(0.5[μm])^3*10^(-4.8)*1[mol/L]*6.022e23[mol^-1]',r:625,u:'',pista:'Volumen por concentración por número de Avogadro.',sol:r`$V=6,54\cdot10^{-17}\ud{L}$ y $[\mathrm{H^+}]=1,58\cdot10^{-5}\ud{M}$. Salen 625. Casi todos los protones que se bombean quedan unidos a proteínas que hacen de tampón.`},
{nivel:'carrera',p:r`¿Cuánto cuesta, en kJ/mol, bombear protones a 310 K contra una diferencia de 2,4 unidades de pH, si el lisosoma está $20\ud{mV}$ más positivo?`,calc:'ln(10)*8.314[J/mol/K]*310[K]*2.4+96485[C/mol]*20[mV]',r:16.2,u:'kJ/mol',pista:'Suma el término químico y el eléctrico.',sol:r`$14,24+1,93=16,2\ud{kJ/mol}$. Con un ATP de $50$ se pueden mover como máximo tres.`}],
errores:[
['Pensar que todas las proteínas pasan por el Golgi','Solo las que entran en el retículo. Las del citoplasma, el núcleo y la mitocondria siguen otro camino.'],
['Creer que hay dos clases de ribosomas','Son los mismos. Se pegan al retículo si la proteína que fabrican lleva la señal.'],
['Suponer que el interior del retículo es como el citoplasma','Equivale al exterior. Lo que mira hacia dentro acabará mirando hacia fuera.']],
test:[
['base','¿Qué camino sigue una proteína que se secreta?',['Golgi, retículo, vesícula','Retículo, Golgi, vesícula','Núcleo, mitocondria, lisosoma'],1,'Y la vesícula se funde con la membrana.'],
['base','¿Qué hace un lisosoma?',['Digiere','Fabrica ATP','Copia el ADN'],0,'Con enzimas que trabajan en medio ácido.'],
['base','¿Qué ocurre si falta una enzima lisosómica?',['La célula deja de dividirse para siempre','El lisosoma se vuelve neutro','Se acumula lo que debía digerir'],2,'Son las enfermedades de depósito.'],
['intermedio','¿Qué hace la SRP?',['Corta la señal','Pliega la proteína dentro del retículo','Lleva el ribosoma al retículo'],2,'Reconoce la señal cuando asoma.'],
['intermedio','¿Qué señal dirige una enzima al lisosoma?',['Manosa-6-fosfato','KDEL','Una cola de adeninas'],0,'Se añade en el Golgi.'],
['intermedio','¿Cómo paraliza la toxina botulínica?',['Destruye el músculo','Corta las SNARE','Bloquea los ribosomas de la neurona'],1,'Impide que las vesículas se fundan.'],
['carrera','¿Qué separa a la LDL de su receptor?',['El pH del endosoma','La clatrina','Una proteasa de la membrana externa'],0,'Está cerca de 6.'],
['carrera','¿Por qué se acumulan las bases débiles en el lisosoma?',['Las bombea la V-ATPasa','Al ganar un protón no pueden salir','Se unen de forma covalente a las enzimas'],1,'La forma con carga no cruza la membrana.'],
['carrera','¿Qué apoya la maduración de las cisternas del Golgi?',['Que haya ribosomas en él','Que tenga su propio ADN','Que el colágeno, mayor que una vesícula, lo cruce'],2,'Avanza el saco entero.']],
resumen:['Las proteínas llevan en su secuencia la señal de su destino.','La ruta de secreción es retículo, Golgi, vesícula y membrana.','Las cubiertas forman vesículas y las SNARE las funden.','Los lisosomas son ácidos y digieren. Si falla una enzima, se acumula su sustrato.'],
fuentes:[BIO('4.4','The Endomembrane System and Proteins','4-4-the-endomembrane-system-and-proteins'),BIO('5.4','Bulk Transport','5-4-bulk-transport'),ANA('3.2','The Cytoplasm and Cellular Organelles','3-2-the-cytoplasm-and-cellular-organelles'),wiki('Aparato de Golgi','Aparato_de_Golgi')]
})

ampliar('B03.06',{
minutos:60,
pregunta:'¿Para qué respiras? ¿Qué hace exactamente el oxígeno dentro de ti?',
clave:r`Recoger electrones. Las **mitocondrias** arrancan electrones a los alimentos, los hacen bajar por una cadena de proteínas y usan esa energía para bombear protones. Al volver, los protones hacen girar una turbina, la **ATP sintasa**. El oxígeno espera al final y se convierte en agua. Sin él, la cadena se atasca en segundos.`,
objetivos:['Situar cada etapa de la respiración en la célula.','Explicar cómo un gradiente de protones fabrica ATP.','Calcular la fuerza protón-motriz y el rendimiento.','Comparar respiración y fermentación.'],
requiere:['B03.03','B01.07'],
abre:['B03.07','B06.04','B11.12','Q12.09'],
matematicas:[
{t:'Rendimiento',p:[
r`Es la energía útil entre la gastada. Si un proceso libera $2805\ud{kJ}$ y se guardan $1500$, el rendimiento es $\frac{1500}{2805}=53\ud{\%}$. El resto sale en forma de calor.`]},
{nivel:'intermedio',t:'Voltaje y energía',p:[
r`Mover un mol de cargas unidad a través de un voltaje $V$ supone $FV$ julios, con $F=96\,485\ud{C/mol}$. Con $0,18\ud{V}$ son $17,4\ud{kJ}$. Es el mismo producto carga por voltaje de una pila.`]}],
niveles:{
base:[
{t:'Quemar despacio',p:[
{f:r`\mathrm{C_6H_{12}O_6}+6\,\mathrm{O_2}\to6\,\mathrm{CO_2}+6\,\mathrm{H_2O}+\text{energía}`},
'Es la misma reacción que quemar azúcar en una hoguera, repartida en decenas de pasos. Así una parte de la energía se guarda en ATP en lugar de perderse toda como calor.',
{tabla:{cab:['Etapa','Dónde','Qué pasa'],filas:[['Glucólisis','Citoplasma','La glucosa se parte en dos piruvatos. No necesita oxígeno'],['Oxidación del piruvato y ciclo de Krebs','Matriz de la mitocondria','Se suelta el dióxido de carbono y se cargan transportadores de electrones'],['Cadena respiratoria','Membrana interna','Se gasta el oxígeno y sale casi todo el ATP']]}},
'El dióxido de carbono que espiras sale de los alimentos. El oxígeno que inspiras acaba en agua.']},
{t:'Sin oxígeno',p:[
'Cuando el oxígeno no llega, la glucólisis puede seguir si se recicla su transportador, el NAD⁺. Es la **fermentación**. En tus músculos da lactato. En las levaduras, alcohol y dióxido de carbono, y de ahí el pan y la cerveza.',
'Se obtienen 2 ATP por glucosa, en vez de unos 30. A cambio es muy rápida.',
'Una célula del corazón tiene miles de mitocondrias. Un glóbulo rojo, ninguna: así no gasta el oxígeno que transporta. Casi todo tu ADN mitocondrial viene de tu madre.']}],
intermedio:[
{t:'La idea de Mitchell',p:[
r`En 1961, Peter Mitchell propuso que los electrones y el ATP no estaban unidos por ningún compuesto químico, sino por un **gradiente de protones** a través de la membrana interna. Costó años que se aceptara. Es la teoría **quimiosmótica**.`,
{figura:esquema({alto:240,titulo:'Cadena respiratoria y ATP sintasa en la membrana interna de la mitocondria',piezas:[['trazo','M20 100h520v45h-520z',{relleno:'var(--c4)'}],['trazo','M50 90h55v65h-55z',{relleno:'var(--c1)'}],['texto',77,128,'I'],['trazo','M190 90h55v65h-55z',{relleno:'var(--c1)'}],['texto',217,128,'III'],['trazo','M320 90h55v65h-55z',{relleno:'var(--c1)'}],['texto',347,128,'IV'],['trazo','M450 85h45v65h-45z',{relleno:'var(--c3)'}],['circulo',472,175,26,{relleno:'var(--c3)'}],['texto',472,180,'ATP'],['flecha',77,85,77,45,'4 H⁺',{color:'var(--c2)'}],['flecha',217,85,217,45,'4 H⁺',{color:'var(--c2)'}],['flecha',347,85,347,45,'2 H⁺',{color:'var(--c2)'}],['flecha',472,40,472,82,'',{color:'var(--c2)'}],['texto',500,50,'H⁺'],['flecha',85,185,45,185,''],['texto',115,205,'NADH → NAD⁺'],['texto',345,190,'O₂ → H₂O'],['texto',250,225,'matriz'],['texto',250,20,'espacio entre membranas']]}),pie:'Protones bombeados por cada NADH. El complejo II, que no bombea, recibe los electrones del succinato.'},
r`La prueba más convincente: en vesículas artificiales con una bomba de protones bacteriana movida por la luz y una ATP sintasa de vaca, se fabricaba ATP al iluminarlas. Lo único que tenían en común era el gradiente.`]},
{t:'La fuerza protón-motriz',p:[
r`Tiene dos partes, el voltaje de la membrana y la diferencia de pH:`,
{f:r`\Delta p=\Delta\psi+\frac{2,303RT}{F}\,\Delta\mathrm{pH}`},
r`A 37 °C, cada punto de pH vale $61,5\ud{mV}$. Con $150\ud{mV}$ y medio punto salen unos $180\ud{mV}$. Parece poco, pero la membrana mide $5\ud{nm}$: son $36$ millones de voltios por metro, más que el campo que hace saltar un rayo en el aire.`,
'El cianuro y el monóxido de carbono bloquean el complejo IV. Los **desacoplantes** agujerean la membrana para los protones: se gasta oxígeno y se produce calor, sin ATP. La grasa parda de los bebés lo hace a propósito con la proteína UCP1.']}],
carrera:[
{t:'Una turbina de verdad',p:[
r`La ATP sintasa tiene un anillo que gira en la membrana con los protones y un eje que entra en una cabeza con tres centros. En cada vuelta, el eje obliga a cada centro a pasar por tres formas: abierta, floja y apretada. Salen tres ATP por vuelta. Paul Boyer lo dedujo y John Walker lo vio en la estructura. En 1997 se filmó el giro pegando un filamento al eje.`,
r`El anillo tiene un número de piezas distinto en cada especie, y cada una lleva un protón. En los animales son 8. Sumando el protón que cuesta traer el fosfato y cambiar ADP por ATP,`,
{f:r`\frac{\mathrm{H^+}}{\mathrm{ATP}}=\frac{c}{3}+1=\frac83+1=3,67`},
r`De los 10 protones que bombea un NADH salen como máximo $\frac{10}{3,67}=2,7$ ATP. Los valores medidos rondan $2,5$, y $1,5$ para el $\mathrm{FADH_2}$. Los libros antiguos usan 3 y 2, y de ahí el viejo total de 36 o 38 ATP.`]},
{t:'El electrón que se escapa',p:[
r`Cerca de un 0,1 a un 2 % de los electrones, según la medida y las condiciones, se escapa y convierte oxígeno en **superóxido**. La superóxido dismutasa y la catalasa lo eliminan. En cantidades pequeñas sirve de señal. La teoría que culpa a estos radicales del envejecimiento ha perdido fuerza: los antioxidantes en pastillas no alargan la vida en los ensayos en humanos ([[B10.09]]).`]},
{t:'Una red que se reforma',p:[
r`Las mitocondrias se funden y se dividen sin parar. Las dañadas pierden su voltaje, y eso las marca: la cinasa PINK1 se acumula en su superficie, llama a Parkin y la mitocondria se recicla. Mutaciones en esos genes causan formas tempranas de Parkinson.`,
r`Cada célula tiene de cientos a miles de copias del ADN mitocondrial. Una mutación puede estar en una parte, la **heteroplasmia**, y la enfermedad aparece cuando se supera un umbral, a menudo del 60 al 90 %. Eso explica que hermanos con la misma mutación tengan síntomas muy distintos.`,
r`Las crestas aumentan la superficie y concentran los complejos. Los detalles químicos de las rutas están en [[Q12.09]].`]}]},
formulas:[
{n:'Respiración de la glucosa',f:r`\mathrm{C_6H_{12}O_6}+6\,\mathrm{O_2}\to6\,\mathrm{CO_2}+6\,\mathrm{H_2O}`,d:r`Libera $2805\ud{kJ/mol}$ de calor de combustión. La energía libre estándar es algo mayor, unos $2870$.`},
{n:'Fuerza protón-motriz',f:r`\Delta p=\Delta\psi+\frac{2,303RT}{F}\Delta\mathrm{pH}`,d:'Valores absolutos, en voltios. A 37 °C, el factor es 61,5 mV por unidad de pH.'},
{n:'Energía de los protones',f:r`\Delta G=-nF\,\Delta p`,d:r`$n$ protones que vuelven a la matriz.`},
{n:'Protones por ATP',f:r`\frac{\mathrm{H^+}}{\mathrm{ATP}}=\frac c3+1`,d:r`$c$ es el número de piezas del anillo. El 1 corresponde al transporte de fosfato y nucleótidos.`}],
ejemplo:{t:'La cuenta de los treinta ATP',p:[
r`Suma el ATP de una glucosa, con $2,5$ por cada NADH de la mitocondria y $1,5$ por cada $\mathrm{FADH_2}$. Los 2 NADH de la glucólisis están en el citoplasma y, en el músculo, sus electrones entran con el valor de $1,5$.`,
{pasos:[
['ATP directo','Glucólisis, 2 netos. Ciclo de Krebs, 2. Total: 4.'],
['NADH de la mitocondria',r`2 del piruvato y 6 del ciclo: $8\cdot2,5=20$.`],
['FADH₂',r`2 del ciclo: $2\cdot1,5=3$.`],
['NADH del citoplasma',r`$2\cdot1,5=3$.`],
['Total',r`$4+20+3+3=30$ ATP.`]]}],
fin:[r`En el hígado y el corazón, otra lanzadera da a los NADH del citoplasma el valor completo y salen 32. Con $50\ud{kJ/mol}$ por ATP, 30 guardan $1500$ de los $2805\ud{kJ}$, un 53 %. Un motor de gasolina no llega al 40.`],
comprueba:[['2+2+8*2.5+2*1.5+2*1.5',30,''],['30*50/2805',53.5,'%'],['10/(8/3+1)',2.73,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos gramos de oxígeno se gastan al respirar 90 g de glucosa? (180 g/mol la glucosa y 32 g/mol el oxígeno)',calc:'90[g]/(180[g/mol])*6*32[g/mol]',r:96,u:'g',pista:'Seis moles de oxígeno por mol de glucosa.',sol:r`$0,5\ud{mol}$ de glucosa gasta $3\ud{mol}$ de oxígeno: $96\ud{g}$.`},
{nivel:'base',p:'Una glucosa da 30 ATP con oxígeno y 2 sin él. ¿Cuántas veces más glucosa hay que gastar sin oxígeno para obtener lo mismo?',calc:'30/2',r:15,u:'',pista:'Es un cociente.',sol:r`$\frac{30}{2}=15$ veces más.`},
{nivel:'intermedio',p:'Una mitocondria tiene un potencial de 150 mV y una diferencia de pH de 0,5. Con 61,5 mV por unidad de pH, ¿cuánto vale la fuerza protón-motriz?',calc:'150[mV]+61.5[mV]*0.5',r:181,u:'mV',pista:'Suma los dos términos.',sol:r`$150+30,75=181\ud{mV}$.`},
{nivel:'intermedio',p:'¿Cuánta energía liberan 4 moles de protones al cruzar 180 mV, en kilojulios?',calc:'4[mol]*96485[C/mol]*180[mV]',r:69.5,u:'kJ',pista:r`$nF\Delta p$.`,sol:r`$4\cdot96\,485\cdot0,180=69\,500\ud{J}=69,5\ud{kJ}$. Basta para un ATP, que necesita unos 50.`},
{nivel:'carrera',p:'El anillo de la ATP sintasa de las levaduras tiene 10 piezas. ¿Cuántos protones gasta por ATP, contando el del transporte?',calc:'10/3+1',r:4.33,u:'',pista:'Tres ATP por vuelta.',sol:r`$\frac{10}{3}+1=4,33$. Es menos eficiente que la nuestra, pero puede trabajar con menos fuerza protón-motriz.`},
{nivel:'carrera',p:'Una persona consume 250 mL de oxígeno por minuto en reposo (25 L por mol). Si cada molécula da 5 ATP, ¿cuántos milimoles de ATP fabrica por minuto?',calc:'250[mL]/(25[L/mol])*5',r:50,u:'mmol',pista:'Pasa los mililitros a moles.',sol:r`$\frac{0,250}{25}=0,010\ud{mol}$ de oxígeno. Por 5 son $0,050\ud{mol}=50\ud{mmol}$. En un día, 72 moles, unos 36 kg de ATP.`}],
errores:[
['Decir que el oxígeno se convierte en dióxido de carbono','El oxígeno del aire acaba en agua. El carbono y el oxígeno del dióxido de carbono vienen de la glucosa y del agua.'],
['Confundir respirar con la respiración celular','Ventilar los pulmones trae el oxígeno. La respiración celular ocurre en las mitocondrias.'],
['Creer que la glucólisis ocurre en la mitocondria','Ocurre en el citoplasma, y por eso funciona en los glóbulos rojos.']],
test:[
['base','¿Dónde acaba el oxígeno que respiras?',['En dióxido de carbono','En agua','En glucosa'],1,'Recoge los electrones al final de la cadena.'],
['base','¿Qué etapa no necesita mitocondrias?',['La glucólisis','El ciclo de Krebs','La cadena respiratoria'],0,'Ocurre en el citoplasma.'],
['base','¿Qué produce una levadura sin oxígeno?',['Lactato y agua','Oxígeno','Alcohol y dióxido de carbono'],2,'Es la fermentación alcohólica.'],
['intermedio','¿Qué une la cadena respiratoria con la síntesis de ATP?',['Un compuesto con fosfato','Un gradiente de protones','El contacto directo entre las proteínas'],1,'Es la teoría quimiosmótica.'],
['intermedio','¿Qué efecto tiene un desacoplante?',['Se consume oxígeno y se produce calor','Se detiene la cadena','Se fabrica más ATP con menos oxígeno'],0,'Los protones vuelven sin pasar por la sintasa.'],
['intermedio','¿Qué bloquea el cianuro?',['La glucólisis','La entrada de glucosa','El paso de electrones al oxígeno'],2,'Se une al complejo IV.'],
['carrera','¿Qué ocurre en cada vuelta de la ATP sintasa?',['Sale un ATP','Se bombea un sodio','Salen tres ATP'],2,'Uno por cada centro de la cabeza.'],
['carrera','Una mitocondria pierde su potencial. ¿Qué hace PINK1?',['Se acumula y la marca para reciclarla','Restablece la bomba de protones','Copia su ADN varias veces'],0,'Atrae a Parkin.'],
['carrera','¿Qué es la heteroplasmia?',['Tener mitocondrias del padre','Mezcla de ADN mitocondrial normal y mutado','Tener dos núcleos'],1,'La enfermedad aparece al superar un umbral.']],
resumen:['La respiración oxida glucosa y guarda algo más de la mitad de su energía en unos 30 ATP.','Los electrones bombean protones y los protones mueven la ATP sintasa.','El oxígeno recoge los electrones y se convierte en agua.','La fermentación da solo 2 ATP y no usa oxígeno.'],
fuentes:[BIO('7.4','Oxidative Phosphorylation','7-4-oxidative-phosphorylation'),BIO('7.3','Oxidation of Pyruvate and the Citric Acid Cycle','7-3-oxidation-of-pyruvate-and-the-citric-acid-cycle'),MIC('8.3','Cellular Respiration','8-3-cellular-respiration'),wiki('Mitocondria','Mitocondria')]
})
ampliar('B03.07',{
minutos:65,
pregunta:'¿De dónde sale la madera de un árbol, de la tierra o del aire?',
clave:r`Del aire. El **cloroplasto** usa la luz para arrancar electrones al agua y los carga en transportadores. Con ellos y con ATP convierte dióxido de carbono en azúcar. El oxígeno que respiras es el residuo de romper el agua. La enzima que fija el carbono, la **Rubisco**, es lenta y se equivoca, y medio mundo vegetal vive pendiente de ese defecto.`,
objetivos:['Separar las reacciones de la luz y el ciclo de Calvin.','Seguir los electrones del agua al NADPH.','Calcular energía de fotones, rendimiento y gasto de ATP.','Explicar la fotorrespiración y las plantas C₄ y CAM.'],
requiere:['B03.06'],
abre:['B08.08','B11.10','B14.08'],
matematicas:[
{t:'Moles de luz',p:[
r`Los fotones se cuentan en moles, como las moléculas. Un micromol son $6,02\cdot10^{17}$ fotones. A pleno sol caen unos $2000\ud{μmol}$ por metro cuadrado y segundo de luz útil para las plantas.`]},
{nivel:'intermedio',t:'Energía de un fotón',p:[
r`Cada fotón lleva $E=\frac{hc}{\lambda}$. Para un mol se multiplica por el número de Avogadro: $E=\frac{0,1196\ud{J{\cdot}m/mol}}{\lambda}$. Con $680\ud{nm}$ son $176\ud{kJ/mol}$. A menor longitud de onda, más energía.`]}],
niveles:{
base:[
{t:'Dos fábricas en una',p:[
{f:r`6\,\mathrm{CO_2}+6\,\mathrm{H_2O}+\text{luz}\to\mathrm{C_6H_{12}O_6}+6\,\mathrm{O_2}`},
'Es la respiración al revés. Ocurre en dos partes, dentro del cloroplasto.',
{tabla:{cab:['Parte','Dónde','Entra','Sale'],filas:[['Reacciones de la luz','Membranas de los tilacoides','Luz y agua','Oxígeno, ATP y NADPH'],['Ciclo de Calvin','Estroma, el líquido de alrededor','Dióxido de carbono, ATP y NADPH','Azúcar']]}},
'El ciclo de Calvin no usa luz directamente, pero se para a oscuras, porque se queda sin ATP y porque varias de sus enzimas se activan con la luz.']},
{t:'Por qué las hojas son verdes',p:[
'La **clorofila** absorbe sobre todo azul y rojo. El verde rebota o atraviesa la hoja más que los otros colores, y es lo que ves. Los carotenos amarillos y naranjas están ahí todo el año. En otoño la clorofila se destruye y quedan a la vista.',
'En el siglo XVII, Van Helmont plantó un sauce de 2 kg en una maceta. A los cinco años pesaba 77 kg y la tierra había perdido unos gramos. Concluyó que el árbol venía del agua. Acertó en parte: el hidrógeno viene de ella, y el carbono y casi todo el oxígeno, del aire.',
'Las plantas también respiran, de día y de noche. De día la fotosíntesis suele ganar con mucha ventaja.']}],
intermedio:[
{t:'El camino del electrón',p:[
'Hay dos **fotosistemas**, grupos de proteínas y pigmentos. Cientos de clorofilas hacen de antena y pasan la energía a un par central, que suelta un electrón.',
{pasos:[
['Fotosistema II','Pierde un electrón por cada fotón y lo recupera del agua. Dos moléculas de agua dan una de oxígeno y cuatro electrones.'],
['Citocromo b₆f','El electrón baja y se bombean protones al interior del tilacoide.'],
['Fotosistema I','Otro fotón vuelve a subir la energía del electrón.'],
['NADPH','El electrón acaba en el NADP⁺.'],
['ATP sintasa','Los protones salen por ella y se fabrica ATP, igual que en la mitocondria ([[B03.06]]).']]},
{figura:esquema({alto:230,titulo:'Esquema en Z: energía del electrón desde el agua hasta el NADPH',piezas:[['flecha',30,215,30,20,'energía'],['circulo',130,185,24,{relleno:'var(--c1)'}],['texto',130,190,'FS II'],['flecha',130,158,130,52,'luz',{color:'var(--c3)'}],['linea',135,50,235,95],['trazo','M225 85h70v36h-70z',{relleno:'var(--c4)'}],['texto',260,108,'b₆f'],['linea',295,110,345,135],['circulo',365,145,24,{relleno:'var(--c1)'}],['texto',365,150,'FS I'],['flecha',365,118,365,25,'luz',{color:'var(--c3)'}],['linea',370,25,455,55],['texto',500,62,'NADPH'],['flecha',55,205,100,195,''],['texto',75,225,'H₂O → O₂']]}),pie:'Dos empujones de luz por cada electrón. Entre uno y otro, la caída sirve para bombear protones.'}]},
{t:'El ciclo de Calvin',p:[
'La Rubisco une el dióxido de carbono a un azúcar de cinco carbonos, la ribulosa-1,5-bisfosfato. Salen dos moléculas de tres carbonos. El ATP y el NADPH las convierten en un azúcar sencillo, el gliceraldehído-3-fosfato. Cinco de cada seis se gastan en rehacer la ribulosa.',
{f:r`3\,\mathrm{CO_2}+9\,\mathrm{ATP}+6\,\mathrm{NADPH}\to\text{1 azúcar de 3 carbonos}`},
r`Por cada $\mathrm{CO_2}$ se gastan 3 ATP y 2 NADPH. La planta no exporta glucosa: hace **sacarosa** para enviarla por el floema y **almidón** para guardarla.`]}],
carrera:[
{t:'Una enzima que duda',p:[
r`La Rubisco confunde a veces el oxígeno con el dióxido de carbono. Entonces se pierde carbono ya fijado: es la **fotorrespiración**. La relación entre las dos velocidades es`,
{f:r`\frac{v_c}{v_o}=S\,\frac{[\mathrm{CO_2}]}{[\mathrm{O_2}]}`},
r`En una planta de trigo $S\approx90$. A 25 °C, el agua en equilibrio con la atmósfera tiene unas $250\ud{μM}$ de oxígeno. Junto a la enzima quedan unas $8\ud{μM}$ de $\mathrm{CO_2}$. Salen casi 3 aciertos por cada error. Con calor empeora, porque baja $S$ y el dióxido de carbono se disuelve menos.`,
r`Además hace unas 3 reacciones por segundo, cuando otras enzimas hacen miles. La planta lo compensa con cantidad: es la proteína más abundante de las hojas y una de las más abundantes del planeta.`]},
{t:'Tres formas de vivir con ella',p:[
{tabla:{cab:['Tipo','Truco','Ejemplos'],filas:[['C₃','Ninguno','Trigo, arroz, encina, casi todos los árboles'],['C₄','Concentran el dióxido de carbono en células alrededor de los vasos','Maíz, caña de azúcar, sorgo'],['CAM','Abren los estomas de noche y guardan el carbono como ácido','Cactus, piña, muchas crasas']]}},
r`El truco C₄ cuesta 2 ATP más por carbono y compensa con calor y luz. Ha aparecido más de sesenta veces en la evolución. Las C₄ son cerca del 3 % de las especies de plantas y fijan casi la cuarta parte del carbono de los continentes.`]},
{t:'Qué frena la hoja',p:[
r`El modelo de Farquhar dice que la fotosíntesis va al ritmo de su proceso más lento. Con poco $\mathrm{CO_2}$ manda la Rubisco. Con poca luz, el transporte de electrones $J$:`,
{f:r`A_j=\frac{J}{4}\,\frac{C_i-\Gamma^*}{C_i+2\Gamma^*}-R_d`},
r`$C_i$ es el dióxido de carbono dentro de la hoja y $\Gamma^*$ el punto en que la fijación y la fotorrespiración se compensan, unas 43 partes por millón a 25 °C. Es la pieza que usan los modelos del clima para calcular cuánto carbono absorben los bosques.`,
r`El rendimiento máximo teórico de convertir la luz solar en biomasa ronda el 4,6 % en C₃ y el 6 % en C₄. En el campo es raro pasar del 1 o 2 % en toda la temporada.`]}]},
formulas:[
{n:'Fotosíntesis',f:r`6\,\mathrm{CO_2}+6\,\mathrm{H_2O}\to\mathrm{C_6H_{12}O_6}+6\,\mathrm{O_2}`,d:'Balance neto. El oxígeno que sale procede del agua.'},
{n:'Energía de un mol de fotones',f:r`E=\frac{N_Ahc}{\lambda}`,d:r`$\lambda$ es la longitud de onda. $N_Ahc=0,1196\ud{J{\cdot}m/mol}$.`},
{n:'Especificidad de la Rubisco',f:r`\frac{v_c}{v_o}=S\frac{[\mathrm{CO_2}]}{[\mathrm{O_2}]}`,d:'Cociente entre carboxilar y oxigenar. Las concentraciones son las disueltas junto a la enzima.'},
{n:'Fotosíntesis limitada por la luz',f:r`A_j=\frac J4\frac{C_i-\Gamma^*}{C_i+2\Gamma^*}-R_d`,d:r`$J$ es el flujo de electrones y $R_d$ la respiración de la hoja, en micromoles por metro cuadrado y segundo.`}],
ejemplo:{t:'Del sol al saco de trigo',p:[
r`Un campo de trigo recibe $20\ud{MJ}$ de sol por metro cuadrado y día durante 100 días. Guarda el 1 % en materia seca, que contiene $17,5\ud{MJ/kg}$. La mitad es grano. ¿Cuántas toneladas por hectárea da?`,
{pasos:[
['Energía recibida',r`$20\cdot100=2000\ud{MJ/m^2}$.`],
['Energía guardada',r`El 1 %: $20\ud{MJ/m^2}$.`],
['Materia seca',r`$\frac{20}{17,5}=1,14\ud{kg/m^2}$.`],
['Grano',r`La mitad, $0,571\ud{kg/m^2}$. Una hectárea son $10\,000\ud{m^2}$: $5710\ud{kg}$, es decir, $5,7\ud{t}$.`]]}],
fin:[r`Es una cosecha buena de regadío. En los secanos de Castilla, donde falta agua, son frecuentes entre 2 y 4 toneladas.`],
comprueba:[['20[MJ/m^2]*100*0.01/(17.5[MJ/kg])',1.143,'kg/m^2'],['20[MJ/m^2]*100*0.01/(17.5[MJ/kg])*0.5*10000[m^2]',5714,'kg'],['3*9+0*1',27,'']]},
ejercicios:[
{nivel:'base',p:'Una planta fija 88 g de dióxido de carbono (44 g/mol). ¿Cuántos gramos de oxígeno (32 g/mol) suelta?',calc:'88[g]/(44[g/mol])*32[g/mol]',r:64,u:'g',pista:'Un mol por cada mol.',sol:r`$2\ud{mol}$ de dióxido de carbono dan $2\ud{mol}$ de oxígeno: $64\ud{g}$.`},
{nivel:'base',p:'Una hoja de 50 cm² fija 10 μmol de CO₂ por metro cuadrado y segundo. ¿Cuántos micromoles fija en una hora?',calc:'10[μmol/m^2/s]*50[cm^2]*1[h]',r:180,u:'μmol',pista:'50 cm² son 0,005 m².',sol:r`$10\cdot0,005\cdot3600=180\ud{μmol}$, unos 8 mg de dióxido de carbono.`},
{nivel:'intermedio',p:'¿Cuánta energía lleva un mol de fotones de 680 nm, en kilojulios por mol?',calc:'6.022e23[1/mol]*6.626e-34[J*s]*2.998e8[m/s]/(680[nm])',r:176,u:'kJ/mol',pista:r`$N_Ahc/\lambda$.`,sol:r`$\frac{0,1196}{680\cdot10^{-9}}=1,76\cdot10^5\ud{J/mol}=176\ud{kJ/mol}$.`},
{nivel:'intermedio',p:'Fijar un mol de CO₂ guarda 479 kJ y gasta al menos 8 moles de fotones de 176 kJ/mol. ¿Qué rendimiento supone, en %?',calc:'479/(8*176)',r:34,u:'%',pista:'Energía guardada entre energía de la luz.',sol:r`$\frac{479}{1408}=0,34$, un $34\ud{\%}$. Es el máximo con luz roja. El sol real, con colores que no sirven y pérdidas, deja mucho menos.`},
{nivel:'carrera',p:'Con S = 90, 8 μM de dióxido de carbono y 250 μM de oxígeno, ¿cuántas veces acierta la Rubisco por cada error?',calc:'90*8/250',r:2.88,u:'',pista:'Aplica la fórmula de la especificidad.',sol:r`$\frac{90\cdot8}{250}=2,88$. Una de cada cuatro reacciones usa oxígeno.`},
{nivel:'carrera',p:'En un cloroplasto iluminado hay 3,5 puntos de pH de diferencia y casi ningún voltaje. ¿Cuánta energía da un mol de protones a 25 °C, en kilojulios?',calc:'ln(10)*8.314[J/mol/K]*298.15[K]*3.5',r:20,u:'kJ/mol',tol:.01,pista:r`$2,303RT\,\Delta\mathrm{pH}$.`,sol:r`$2,303\cdot8,314\cdot298\cdot3,5=19\,970\ud{J/mol}$, unos $20\ud{kJ/mol}$. Es parecido a la mitocondria, que lo consigue sobre todo con voltaje.`}],
errores:[
['Creer que las plantas respiran solo de noche','Sus mitocondrias trabajan todo el día. De día, el consumo queda tapado por la fotosíntesis.'],
['Pensar que el oxígeno sale del dióxido de carbono','Sale del agua. Se demostró marcando el agua con oxígeno pesado.'],
['Llamar al ciclo de Calvin «fase nocturna»','Necesita el ATP y el NADPH que da la luz. En la mayoría de las plantas ocurre de día.']],
test:[
['base','¿De dónde procede casi toda la masa seca de un árbol?',['De los minerales del suelo','Del abono y las lluvias','Del dióxido de carbono y el agua'],2,'Los minerales son un pequeño porcentaje.'],
['base','¿Dónde ocurre el ciclo de Calvin?',['En el estroma del cloroplasto','En la membrana del tilacoide','En la mitocondria'],0,'Los tilacoides captan la luz.'],
['base','¿Qué color aprovecha menos la clorofila?',['El rojo','El verde','El azul'],1,'Por eso se ve verde.'],
['intermedio','¿Quién repone los electrones del fotosistema II?',['El NADPH','El agua','La glucosa'],1,'Al romperla se libera oxígeno.'],
['intermedio','¿Cuántos ATP y NADPH gasta fijar un CO₂ en una planta C₃?',['3 ATP y 2 NADPH','2 ATP y 3 NADPH','1 ATP y 1 NADPH'],0,'9 y 6 por cada tres carbonos.'],
['intermedio','Un herbicida bloquea la salida de electrones del fotosistema II. ¿Qué falta primero?',['Agua en la hoja','Dióxido de carbono en el estroma','ATP y NADPH'],2,'Se corta la cadena de los tilacoides.'],
['carrera','¿Por qué el calor favorece a las plantas C₄?',['Porque absorben más luz verde','Porque evitan la fotorrespiración, que crece con la temperatura','Porque no gastan agua ni necesitan estomas'],1,'Concentran dióxido de carbono junto a la Rubisco.'],
['carrera','¿Qué hace una planta CAM?',['Vive sin Rubisco y usa otra enzima en su lugar','Hace la fotosíntesis de noche','Toma el dióxido de carbono de noche'],2,'Lo guarda como ácido málico y lo usa de día.'],
['carrera','Con poca luz, ¿qué limita la fotosíntesis en el modelo de Farquhar?',['El transporte de electrones','La cantidad de Rubisco','La salida de oxígeno por los estomas'],0,'La Rubisco limita con mucha luz y poco dióxido de carbono.']],
resumen:['La luz mueve electrones del agua al NADPH y crea un gradiente que fabrica ATP.','El ciclo de Calvin fija CO₂ con la Rubisco y gasta 3 ATP y 2 NADPH por carbono.','La Rubisco también reacciona con oxígeno, y eso cuesta carbono.','Las plantas C₄ y CAM concentran el dióxido de carbono en el espacio o en el tiempo.'],
fuentes:[BIO('8.2','The Light-Dependent Reactions of Photosynthesis','8-2-the-light-dependent-reactions-of-photosynthesis'),BIO('8.3','Using Light Energy to Make Organic Molecules','8-3-using-light-energy-to-make-organic-molecules'),BIO('8.1','Overview of Photosynthesis','8-1-overview-of-photosynthesis'),wiki('Cloroplasto','Cloroplasto')]
})

ampliar('B03.08',{
minutos:55,
pregunta:'¿Cómo llega una molécula desde tu espalda hasta el dedo gordo del pie?',
clave:r`Sobre raíles. El **citoesqueleto** es una red de filamentos de proteína que da forma a la célula, la mueve y sirve de vía. Los **motores moleculares**, como la cinesina, caminan por ella gastando un ATP por paso. No es un andamio fijo: sus filamentos crecen y se deshacen sin parar, y ahí está su utilidad.`,
objetivos:['Distinguir los tres tipos de filamentos.','Explicar la polaridad y el crecimiento de microtúbulos y actina.','Calcular velocidades, fuerzas y rendimientos de los motores.','Relacionar el citoesqueleto con movimiento, división y enfermedad.'],
requiere:['B01.05','B03.02'],
abre:['B03.10','B11.03','B12.01'],
matematicas:[
{t:'Velocidad de un motor',p:[
r`Es la longitud del paso por el número de pasos por segundo. Con pasos de $8\ud{nm}$ y $100$ por segundo, $v=800\ud{nm/s}=0,8\ud{μm/s}$.`]},
{nivel:'intermedio',t:'Trabajo de una fuerza',p:[
r`Es fuerza por distancia: $W=Fd$. Un motor que tira con $6\ud{pN}$ durante $8\ud{nm}$ hace $48\cdot10^{-21}\ud{J}$. Un piconewton es la billonésima parte de un newton, más o menos el peso de cien bacterias.`]}],
niveles:{
base:[
{t:'Tres clases de filamentos',p:[
{tabla:{cab:['Filamento','Grosor','Hecho de','Para qué'],filas:[['Actina o microfilamentos','7 nm','Actina','Forma del borde, contracción, arrastre'],['Filamentos intermedios','10 nm','Queratina, vimentina, láminas','Resistir tirones'],['Microtúbulos','25 nm','Tubulina','Vías de transporte, reparto de cromosomas, cilios']]}},
'Los tres son polímeros: miles de piezas iguales unidas sin enlaces covalentes. Por eso se montan y desmontan deprisa.',
'Tu pelo y tus uñas son restos de células llenas de queratina, un filamento intermedio.']},
{t:'Caminar por dentro',p:[
'La **cinesina** tiene dos pies y una cola. Los pies pisan el microtúbulo y la cola agarra la carga, por ejemplo una vesícula. Casi siempre camina hacia el borde de la célula. La **dineína** hace el camino contrario.',
'La **miosina** camina sobre la actina. Cuando millones de miosinas tiran a la vez en filas ordenadas, el músculo se contrae ([[B11.03]]).',
'Los **cilios** y **flagelos** de nuestras células son haces de microtúbulos que se doblan con dineína. Los cilios de la tráquea barren el moco hacia arriba. El tabaco los paraliza, y de ahí la tos de quien fuma.']}],
intermedio:[
{t:'Filamentos con dos extremos distintos',p:[
'La tubulina es una pareja de proteínas, alfa y beta, siempre en la misma orientación. El microtúbulo es un tubo de 13 filas. Tiene un **extremo más**, que crece deprisa, y un **extremo menos**, sujeto al centrosoma, cerca del núcleo. Un motor sabe hacia dónde va porque lee esa orientación.',
{figura:esquema({alto:190,titulo:'Un microtúbulo con cinesina y dineína',piezas:[['circulo',50,110,20,{relleno:'var(--c4)'}],['texto',50,150,'centrosoma'],['trazo','M70 100h420v20h-420z',{relleno:'var(--c1)'}],['texto',85,90,'−'],['texto',480,90,'+'],['circulo',190,45,18,{relleno:'var(--c2)'}],['linea',190,63,185,98],['linea',190,63,200,98],['flecha',215,45,275,45,''],['texto',190,18,'cinesina'],['circulo',385,45,18,{relleno:'var(--c3)'}],['linea',385,63,380,98],['linea',385,63,395,98],['flecha',360,45,300,45,''],['texto',385,18,'dineína'],['texto',300,175,'cada dímero añade 8 nm a una fila']]}),pie:'La orientación del raíl decide el sentido de cada motor.'},
r`Un micrómetro de microtúbulo tiene $1000/8=125$ dímeros por fila. Con 13 filas son $1625$.`]},
{t:'Crecer y derrumbarse',p:[
'La tubulina lleva GTP al incorporarse y lo gasta poco después. Mientras el extremo tenga un casquete con GTP, el tubo crece. Si lo pierde, se deshace a gran velocidad. Es la **inestabilidad dinámica**: cada microtúbulo tantea la célula a ciegas, y solo dura si encuentra algo que lo sujete.',
'Dos medicamentos contra el cáncer actúan aquí. La **vincristina** impide que el microtúbulo se monte. El **paclitaxel** impide que se desmonte. Parecen opuestos y hacen lo mismo: sin tubos que cambien, la célula no puede dividirse. También dañan los nervios largos, que dependen de esos raíles.',
'La actina gasta ATP en lugar de GTP. Una célula que se arrastra monta actina por delante, se agarra al suelo y recoge la parte de atrás.']}],
carrera:[
{t:'Una concentración para cada extremo',p:[
r`Un extremo gana piezas en proporción a la concentración libre $C$ y las pierde a ritmo fijo:`,
{f:r`\frac{\dd n}{\dd t}=k_{on}C-k_{off}`},
r`Se queda quieto en la **concentración crítica** $C_c=\frac{k_{off}}{k_{on}}$. En la actina, el extremo rápido tiene $0,12\ud{μM}$ y el lento $0,6\ud{μM}$. Entre las dos, uno crece mientras el otro mengua: el filamento avanza sin cambiar de tamaño, como una cinta de correr. No viola la termodinámica, porque lo paga el ATP.`]},
{t:'Motores contra el calor',p:[
r`A esta escala, un motor recibe golpes del agua con energía del orden de $k_BT=4,3\ud{pN{\cdot}nm}$. Un ATP da unos $83\ud{pN{\cdot}nm}$, veinte veces más. La cinesina se para con unos $6\ud{pN}$ y da pasos de $8\ud{nm}$: usa hasta $48\ud{pN{\cdot}nm}$, más de la mitad.`,
r`Un filamento que crece también empuja, sin motor. Cada pieza de actina alarga $\delta=2,7\ud{nm}$. La fuerza máxima es`,
{f:r`F=\frac{k_BT}{\delta}\ln\frac{C}{C_c}`},
r`Con diez veces la concentración crítica salen $3,6\ud{pN}$ por filamento. *Listeria* aprovecha esto: roba la actina de la célula y monta detrás una cola que la dispara hacia la célula vecina.`,
r`La cinesina avanza mano sobre mano. Se comprobó en 2004 marcando un solo pie: daba saltos de unos $17\ud{nm}$, el doble del paso del centro.`]},
{t:'Cuando fallan',p:[
r`La **distrofina** une la actina del músculo a la membrana y al exterior. Sin ella, cada contracción rompe la fibra: es la distrofia muscular de Duchenne. La **tau**, que estabiliza microtúbulos en las neuronas, se suelta y forma ovillos en el alzhéimer. Los fallos en los cilios causan infecciones de repetición, infertilidad y, en la mitad de los casos, órganos en el lado contrario, porque un remolino de cilios decide la izquierda y la derecha en el embrión ([[B10.03]]).`,
r`Las bacterias también tienen citoesqueleto. FtsZ, pariente de la tubulina, forma el anillo que las divide, y MreB, pariente de la actina, guía la pared de los bacilos. Se descubrió en los años noventa.`]}]},
formulas:[
{n:'Velocidad de un motor',f:r`v=d\,k`,d:r`$d$ es el paso y $k$ el número de pasos por segundo.`},
{n:'Crecimiento de un extremo',f:r`\frac{\dd n}{\dd t}=k_{on}C-k_{off}`,d:'Piezas por segundo. Es negativo si la concentración está por debajo de la crítica.'},
{n:'Concentración crítica',f:r`C_c=\frac{k_{off}}{k_{on}}`,d:'La concentración libre a la que un extremo ni crece ni mengua.'},
{n:'Fuerza de polimerización',f:r`F=\frac{k_BT}{\delta}\ln\frac{C}{C_c}`,d:r`$\delta$ es lo que alarga cada pieza. A 37 °C, $k_BT=4,28\ud{pN{\cdot}nm}$.`}],
ejemplo:{t:'La cinta de correr de la actina',p:[
r`En el extremo rápido, $k_{on}=11,6\ud{μM^{-1}s^{-1}}$ y $k_{off}=1,4\ud{s^{-1}}$. En el lento, $1,3$ y $0,8$. Hay $0,3\ud{μM}$ de actina libre. Cada pieza alarga $2,7\ud{nm}$. ¿Qué hace el filamento?`,
{pasos:[
['Extremo rápido',r`$11,6\cdot0,3-1,4=2,08$ piezas por segundo. Crece.`],
['Extremo lento',r`$1,3\cdot0,3-0,8=-0,41$ piezas por segundo. Mengua.`],
['Crecimiento por delante',r`$2,08\cdot2,7=5,6\ud{nm/s}$.`],
['Balance',r`$2,08-0,41=1,67$ piezas por segundo. Aún se alarga, y baja la actina libre hasta que los dos ritmos se igualan.`],
['Régimen estable',r`$11,6C-1,4=-(1,3C-0,8)$, y $C=\frac{2,2}{12,9}=0,17\ud{μM}$.`]]}],
fin:['A esa velocidad, un filamento de 1 μm tardaría minutos en renovarse. En el borde de una célula que se arrastra se renueva en menos de uno, gracias a proteínas como la cofilina, que lo cortan y aceleran.'],
comprueba:[['11.6*0.3-1.4',2.08,''],['1.3*0.3-0.8',-0.41,''],['(1.4+0.8)/(11.6+1.3)',0.1705,''],['2.08[1/s]*2.7[nm]',5.62,'nm/s']]},
ejercicios:[
{nivel:'base',p:'Una cinesina da 100 pasos de 8 nm por segundo. ¿Qué velocidad lleva, en micrómetros por segundo?',calc:'100[1/s]*8[nm]',r:.8,u:'μm/s',pista:'1000 nm son 1 μm.',sol:r`$100\cdot8=800\ud{nm/s}=0,8\ud{μm/s}$.`},
{nivel:'base',p:'Una vesícula debe recorrer un axón de 1 m a 0,8 μm/s sin paradas. ¿Cuántos días tarda?',calc:'1[m]/(0.8[μm/s])',r:14.5,u:'d',pista:'Divide y pasa los segundos a días.',sol:r`$\frac{1}{0,8\cdot10^{-6}}=1,25\cdot10^6\ud{s}$. Entre $86\,400$ son $14,5\ud{d}$. Los transportes rápidos reales, con varios motores, van a unos 40 cm por día.`},
{nivel:'intermedio',p:'¿Cuántos dímeros de tubulina tiene un microtúbulo de 10 μm, con 13 filas y 8 nm por dímero?',calc:'10[μm]/(8[nm])*13',r:16250,u:'',pista:'Calcula una fila y multiplica por 13.',sol:r`$\frac{10\,000}{8}\cdot13=16\,250$ dímeros.`},
{nivel:'intermedio',p:'Una cinesina tira con 6 pN durante un paso de 8 nm. Un ATP da 50 kJ/mol. ¿Qué rendimiento alcanza, en %?',calc:'6[pN]*8[nm]*6.022e23[1/mol]/(50[kJ/mol])',r:57.8,u:'%',pista:'Pasa la energía del ATP a una sola molécula.',sol:r`Un ATP da $\frac{50\,000}{6,022\cdot10^{23}}=8,30\cdot10^{-20}\ud{J}$. El trabajo es $4,8\cdot10^{-20}\ud{J}$: un $57,8\ud{\%}$.`},
{nivel:'carrera',p:'¿Qué fuerza máxima ejerce un filamento de actina a 37 °C con una concentración libre diez veces la crítica? (2,7 nm por pieza)',calc:'1.381e-23[J/K]*310.15[K]/(2.7[nm])*ln(10)',r:3.65,u:'pN',pista:'Usa la fórmula de la fuerza de polimerización.',sol:r`$\frac{4,28}{2,7}\cdot2,303=3,65\ud{pN}$. Cien filamentos juntos empujan con cientos de piconewtons.`},
{nivel:'carrera',p:'Una vesícula de 0,25 μm de radio avanza a 0,8 μm/s en un citoplasma con viscosidad 1 Pa·s, mil veces la del agua. ¿Qué fuerza de rozamiento sufre? (6πηrv)',calc:'6*pi*1[Pa*s]*0.25[μm]*0.8[μm/s]',r:3.77,u:'pN',pista:'Sustituye en unidades del SI.',sol:r`$6\pi\cdot1\cdot0,25\cdot10^{-6}\cdot0,8\cdot10^{-6}=3,77\cdot10^{-12}\ud{N}=3,77\ud{pN}$. Una sola cinesina, que llega a 6, puede con ella.`}],
errores:[
['Imaginar el citoesqueleto como un esqueleto rígido','Se rehace en minutos. Solo los filamentos intermedios duran más.'],
['Creer que los motores deciden su destino','El sentido lo marca la polaridad del filamento. La carga lleva proteínas adaptadoras que eligen el motor.'],
['Confundir el flagelo bacteriano con el nuestro','El bacteriano es una hélice rígida que gira movida por protones. El nuestro es un haz de microtúbulos que se dobla gastando ATP.']],
test:[
['base','¿Qué filamento resiste mejor los tirones?',['El filamento intermedio','El microtúbulo','La actina'],0,'La queratina es el ejemplo clásico.'],
['base','¿Sobre qué camina la cinesina?',['Sobre la actina','Sobre los microtúbulos','Sobre la membrana'],1,'La miosina camina sobre actina.'],
['base','¿Qué hacen los cilios de la tráquea?',['Captan el oxígeno del aire','Calientan el aire que entra','Barren el moco hacia arriba'],2,'Limpian las vías respiratorias.'],
['intermedio','¿Dónde está el extremo menos de un microtúbulo?',['Pegado a la membrana','En la mitocondria','En el centrosoma'],2,'El extremo más mira al borde.'],
['intermedio','¿Qué pasa si un microtúbulo pierde su casquete de GTP?',['Se deshace deprisa','Crece con más rapidez','Se convierte en actina'],0,'Es la inestabilidad dinámica.'],
['intermedio','¿Por qué frena los tumores el paclitaxel?',['Rompe directamente el ADN de las células','Congela los microtúbulos y bloquea la mitosis','Corta el paso de glucosa a la célula'],1,'El huso necesita microtúbulos que cambien.'],
['carrera','La concentración de actina está entre las críticas de sus dos extremos. ¿Qué ocurre?',['El filamento se rompe por la mitad en pocos segundos','Crece por un lado y mengua por el otro','No cambia nada'],1,'Es la cinta de correr, pagada con ATP.'],
['carrera','¿Cómo se mueve *Listeria* dentro de la célula?',['Con un flagelo propio','Agarrada a una dineína','Empujada por una cola de actina'],2,'La fuerza sale de polimerizar.'],
['carrera','¿Qué proteína falta en la distrofia de Duchenne?',['La distrofina','La tubulina','La queratina'],0,'Une la actina a la membrana del músculo.']],
resumen:['Actina, filamentos intermedios y microtúbulos forman una red que cambia sin parar.','Microtúbulos y actina tienen dos extremos distintos, y eso orienta a los motores.','La cinesina avanza 8 nm por ATP con un rendimiento superior al 50 %.','Montar y desmontar filamentos genera fuerza y movimiento, y muchos fármacos actúan ahí.'],
fuentes:[BIO('4.5','The Cytoskeleton','4-5-the-cytoskeleton'),MIC('3.4','Unique Characteristics of Eukaryotic Cells','3-4-unique-characteristics-of-eukaryotic-cells'),wiki('Citoesqueleto','Citoesqueleto')]
})

ampliar('B03.09',{
minutos:60,
pregunta:'¿Cómo se entera una célula del hígado de que te has asustado?',
clave:r`Una molécula se lo dice. La **adrenalina** viaja por la sangre, encaja en un **receptor** de la superficie y no entra. El receptor cambia de forma y avisa a proteínas de dentro, que pasan el mensaje de una a otra y lo **amplifican**. Unas pocas hormonas acaban soltando millones de moléculas de glucosa en segundos.`,
objetivos:['Distinguir los tipos de señal y de receptor.','Seguir una cascada desde el receptor hasta la respuesta.','Calcular ocupación, amplificación y alcance de una señal.','Explicar cómo se apagan las señales y qué pasa si no lo hacen.'],
requiere:['B01.09','B03.03'],
abre:['B03.10','B11.02','B12.04','B13.04'],
matematicas:[
{t:'Multiplicar por etapas',p:[
r`Si cada molécula activa a 10, y cada una de ellas a 100, y cada una de estas a 100 más, el total es el producto: $10\cdot100\cdot100=100\,000$. Tres pasos modestos dan una amplificación enorme.`]},
{nivel:'intermedio',t:'Fracción de ocupación',p:[
r`Con una concentración $L$ de señal y una constante $K_d$, la parte de receptores ocupados es $\frac{L}{L+K_d}$ ([[B01.09]]). Con $L=2$ y $K_d=20$, $\frac{2}{22}=9\ud{\%}$.`]}],
niveles:{
base:[
{t:'Cómo hablan las células',p:[
{tabla:{cab:['Tipo','Alcance','Ejemplo'],filas:[['Contacto directo','La célula vecina','Una célula del embrión que frena a la de al lado'],['Paracrina','Unas décimas de milímetro','La histamina en una picadura'],['Sináptica','Millonésimas de centímetro','Un nervio y un músculo'],['Endocrina','Todo el cuerpo, por la sangre','La insulina, la adrenalina']]}},
'Solo responde la célula que tiene el receptor adecuado. La misma señal puede decir cosas distintas a células distintas: la adrenalina acelera el corazón y relaja los bronquios.']},
{t:'Recibir, transmitir, responder',p:[
'Hay tres pasos. La señal se une al **receptor**. El aviso pasa por varias proteínas, la **transducción**. Al final algo cambia: se abre un canal, se activa una enzima o se enciende un gen.',
'Las señales que se disuelven en grasa, como los esteroides, atraviesan la membrana y encuentran su receptor dentro. Actúan sobre los genes y tardan horas. Las demás se quedan fuera, y muchas actúan en segundos.',
'Una señal sirve si se puede apagar. Casi cada paso que enciende algo tiene otro que lo apaga. El cólera mata porque su toxina deja una de estas proteínas encendida en el intestino, que no para de soltar agua.']}],
intermedio:[
{t:'Tres familias de receptores',p:[
{lista:['**Canales que se abren con la señal.** Rápidos, en milisegundos. Los usan las sinapsis.','**Receptores acoplados a proteína G.** Cruzan la membrana siete veces. Tenemos unos 800, la mitad para oler. Cerca de un tercio de los medicamentos actúa sobre ellos.','**Receptores con actividad cinasa.** Se juntan por parejas y se ponen fosfatos uno a otro en tirosinas. Así funcionan la insulina y los factores de crecimiento.']},
'Una **cinasa** pone un fosfato en una proteína, y una **fosfatasa** lo quita. Es el interruptor más usado de la célula. Tenemos unas 500 cinasas.']},
{t:'La adrenalina paso a paso',p:[
{pasos:[
['Receptor','La adrenalina encaja y el receptor cambia de forma.'],
['Proteína G','Suelta GDP, toma GTP y se separa en dos partes activas.'],
['Adenilato ciclasa','Fabrica **AMP cíclico**, un segundo mensajero que se reparte por la célula.'],
['PKA','El AMP cíclico la activa. Empieza a poner fosfatos a otras enzimas.'],
['Respuesta','Se rompe glucógeno y sale glucosa a la sangre.']]},
{figura:esquema({alto:230,titulo:'Cascada de la adrenalina con amplificación en cada paso',piezas:[['trazo','M20 60h500v16h-500z',{relleno:'var(--c4)'}],['trazo','M60 45h34v46h-34z',{relleno:'var(--c1)'}],['circulo',77,30,10,{relleno:'var(--c2)'}],['texto',140,30,'adrenalina'],['texto',77,115,'receptor'],['flecha',100,85,165,85,''],['circulo',190,92,18,{relleno:'var(--c3)'}],['texto',190,97,'G'],['flecha',212,85,268,75,''],['trazo','M270 50h44v36h-44z',{relleno:'var(--c1)'}],['texto',292,105,'ciclasa'],['flecha',318,82,385,120,''],['texto',420,130,'AMP cíclico'],['flecha',420,140,420,165,''],['texto',420,182,'PKA'],['flecha',395,185,300,200,''],['texto',210,205,'glucógeno → glucosa'],['texto',480,40,'exterior']]}),pie:'El receptor sigue activo mientras tiene la adrenalina, y le da tiempo a encender varias proteínas G.'},
r`Otro segundo mensajero es el **calcio**. Dentro hay unos $100\ud{nM}$ y fuera $1,2\ud{mM}$, doce mil veces más. Basta abrir un canal un instante para que suba mucho.`]}],
carrera:[
{t:'Curvas que actúan de interruptor',p:[
r`Muchas respuestas no crecen poco a poco. Saltan. Se describen con la ecuación de Hill:`,
{f:r`y=\frac{L^n}{K^n+L^n}`},
r`Para pasar del 10 al 90 % de respuesta hay que multiplicar la señal por $81^{1/n}$. Con $n=1$, por 81. En la cascada de las MAP cinasas de los ovocitos de rana, la curva equivale a $n=4,9$, y basta con $2,45$ veces. Lo midieron Huang y Ferrell en 1996. Contribuyen varias etapas y que cada una necesite dos fosfatos.`,
r`Si además la salida refuerza la entrada, aparecen dos estados estables y la célula **recuerda** la señal cuando ya se ha ido. Así se vuelve irreversible una decisión como madurar o dividirse. Las realimentaciones negativas producen lo contrario: adaptación o pulsos.`]},
{t:'Hasta dónde llega un mensajero',p:[
r`Una molécula que se difunde con coeficiente $D$ y se destruye con ritmo $k$ llega a una distancia típica`,
{f:r`\lambda=\sqrt{\frac Dk}`},
r`Con $D=10\ud{μm^2/s}$ y $k=0,1\ud{s^{-1}}$, $\lambda=10\ud{μm}$, el tamaño de una célula. Por eso una célula puede tener AMP cíclico en una esquina y no en otra. Unas proteínas de anclaje, las AKAP, juntan la cinasa con sus dianas y con la enzima que destruye el mensajero.`]},
{t:'Cuando no se apaga',p:[
r`**Ras** es una proteína que funciona con GTP encendida y con GDP apagada, como las proteínas G. Está entre el receptor de crecimiento y el núcleo. Una sola mutación, muchas veces en la glicina 12, le impide romper el GTP. Queda encendida y la célula se divide sin permiso. Aparece en cerca del 20 % de los cánceres humanos ([[B13.04]]).`,
r`Durante cuarenta años se la consideró imposible de atacar. En 2021 se aprobó en Estados Unidos el sotorasib, que se une a la variante G12C y la bloquea con GDP dentro.`,
r`El **imatinib** inhibe la cinasa BCR-ABL, producto de una fusión de cromosomas en la leucemia mieloide crónica. Desde 2001 convirtió una enfermedad mortal en crónica para la mayoría.`,
r`El uso continuado de una señal también la gasta: la célula retira receptores. Es la **desensibilización**, y explica que ciertos inhaladores pierdan efecto si se abusa de ellos.`]}]},
formulas:[
{n:'Amplificación de una cascada',f:r`A=a_1a_2\cdots a_n`,d:r`$a_i$ es cuántas moléculas activa cada una en el paso $i$.`},
{n:'Ecuación de Hill',f:r`y=\frac{L^n}{K^n+L^n}`,d:r`$K$ es la señal que da la mitad de la respuesta y $n$ mide lo brusca que es.`},
{n:'Brusquedad de la respuesta',f:r`\frac{L_{90}}{L_{10}}=81^{1/n}`,d:'Cuánto hay que multiplicar la señal para pasar del 10 al 90 %.'},
{n:'Alcance de un mensajero',f:r`\lambda=\sqrt{\frac Dk}`,d:r`$D$ es el coeficiente de difusión y $k$ el ritmo de destrucción.`}],
ejemplo:{t:'De una hormona a cincuenta millones de glucosas',p:[
r`Se estima que cada molécula de adrenalina que llega al hígado provoca la salida de unas $5\cdot10^7$ moléculas de glucosa. Si la cascada tuviera 4 pasos iguales, ¿cuánto amplificaría cada uno? ¿Y con 3?`,
{pasos:[
['Plantear',r`Con pasos iguales, $a^4=5\cdot10^7$.`],
['Cuatro pasos',r`$a=(5\cdot10^7)^{1/4}=84$.`],
['Tres pasos',r`$a=(5\cdot10^7)^{1/3}=368$.`],
['Interpretar','Cada enzima activa hace su reacción decenas o cientos de veces antes de apagarse. No hace falta ningún paso extraordinario.']]}],
fin:['La amplificación permite usar hormonas a concentraciones de una milmillonésima de mol por litro. También multiplica los errores, y por eso cada paso tiene su apagado.'],
comprueba:[['5e7^0.25',84.1,''],['5e7^(1/3)',368.4,''],['84.1^4/1e7',5,'']]},
ejercicios:[
{nivel:'base',p:'Un receptor activa 10 proteínas G. Cada una hace fabricar 100 AMP cíclicos y cada uno acaba activando 100 enzimas. ¿Cuántas enzimas se activan en total?',calc:'10*100*100',r:100000,u:'',pista:'Multiplica los pasos.',sol:r`$10\cdot100\cdot100=100\,000$ enzimas.`},
{nivel:'base',p:'El calcio está a 1,2 mM fuera de la célula y a 100 nM dentro. ¿Cuántas veces más hay fuera?',calc:'1.2[mM]/(100[nM])',r:12000,u:'',pista:'1 mM es un millón de nM.',sol:r`$\frac{1\,200\,000}{100}=12\,000$ veces.`},
{nivel:'intermedio',p:'Una hormona está a 2 nM y su constante de disociación es 20 nM. ¿Qué porcentaje de los receptores está ocupado?',calc:'2/(2+20)',r:9.09,u:'%',pista:r`$\frac{L}{L+K_d}$.`,sol:r`$\frac{2}{22}=9,09\ud{\%}$. Con la amplificación puede bastar para una respuesta completa: hay receptores de reserva.`},
{nivel:'intermedio',p:'Una célula esférica de 10 μm de radio tiene 10 000 receptores. ¿Cuántos hay por micrómetro cuadrado?',calc:'10000/(4*pi*(10[μm])^2)*1[μm^2]',r:7.96,u:'',pista:r`La superficie es $4\pi r^2$.`,sol:r`$\frac{10\,000}{4\pi\cdot100}=\frac{10\,000}{1257}=7,96$ por micrómetro cuadrado.`},
{nivel:'carrera',p:'Una respuesta tiene un coeficiente de Hill de 4,9. ¿Por cuánto hay que multiplicar la señal para pasar del 10 al 90 %?',calc:'81^(1/4.9)',r:2.45,u:'',pista:r`$81^{1/n}$.`,sol:r`$81^{1/4,9}=2,45$. Con una curva normal habría que multiplicarla por 81.`},
{nivel:'carrera',p:'El AMP cíclico se difunde con D = 10 μm²/s y se destruye a 0,1 por segundo. ¿Hasta qué distancia típica llega?',calc:'sqrt(10[μm^2/s]/(0.1[1/s]))',r:10,u:'μm',pista:r`$\sqrt{D/k}$.`,sol:r`$\sqrt{100}=10\ud{μm}$. Si la destrucción fuera cien veces más rápida, solo 1 μm.`}],
errores:[
['Pensar que la hormona entra siempre en la célula','La mayoría se queda fuera. Entran las que se disuelven en grasa, como los esteroides.'],
['Creer que una señal significa siempre lo mismo','El efecto depende del receptor y de las proteínas de cada célula. La acetilcolina contrae el bíceps y frena el corazón.'],
['Olvidar el apagado','Las fosfatasas, la destrucción del mensajero y la retirada de receptores son tan importantes como el encendido.']],
test:[
['base','¿Por qué solo algunas células responden a una hormona?',['Porque la sangre solo llega a ellas','Porque tienen el receptor adecuado','Porque son las más grandes'],1,'La hormona llega a casi todas.'],
['base','¿Qué señal atraviesa la membrana sin ayuda?',['La insulina','La adrenalina','Un esteroide'],2,'Se disuelve en grasa.'],
['base','¿Qué es la transducción?',['El paso del mensaje por varias moléculas','La fabricación de la hormona','La unión de dos células'],0,'Va del receptor a la respuesta.'],
['intermedio','¿Qué hace una cinasa?',['Pone un fosfato a una molécula','Rompe hormonas en la sangre','Abre la membrana'],0,'La fosfatasa lo quita.'],
['intermedio','¿Qué fabrica la adenilato ciclasa?',['Calcio','Glucosa','AMP cíclico'],2,'Es un segundo mensajero.'],
['intermedio','¿Cómo está activa una proteína G?',['Con GDP','Con GTP','Sin ningún nucleótido'],1,'Al romperlo a GDP se apaga.'],
['carrera','¿Qué hace la mutación típica de Ras?',['Le impide romper el GTP','Borra la proteína de la célula','Le impide unirse al GTP'],0,'Queda siempre encendida.'],
['carrera','¿Qué da a una célula memoria de una señal pasajera?',['La difusión rápida de los mensajeros','Una realimentación negativa','Una realimentación positiva con dos estados estables'],2,'El sistema no vuelve atrás al retirar la señal.'],
['carrera','Aumentas la destrucción del AMP cíclico. ¿Qué pasa con su alcance?',['Aumenta','Disminuye','No cambia'],1,'Va con la raíz de D/k.']],
resumen:['Una señal solo actúa en células con su receptor.','Receptor, proteínas intermedias y segundos mensajeros transmiten y amplifican el aviso.','Las cascadas pueden responder de golpe, como un interruptor.','Una señal que no se apaga causa enfermedad, y muchos fármacos actúan ahí.'],
fuentes:[BIO('9.1','Signaling Molecules and Cellular Receptors','9-1-signaling-molecules-and-cellular-receptors'),BIO('9.2','Propagation of the Signal','9-2-propagation-of-the-signal'),BIO('9.3','Response to the Signal','9-3-response-to-the-signal'),wiki('Transducción de señal','Transducci%C3%B3n_de_se%C3%B1al')]
})

ampliar('B03.10',{
minutos:60,
pregunta:'¿Cómo consigue una célula repartir 46 cromosomas sin perder ninguno?',
clave:r`Los copia, mantiene unidas las dos copias de cada uno y no las separa hasta que **todas** están enganchadas por los dos lados. El **ciclo celular** es una serie de etapas con puntos de control entre ellas. Si algo falla y no se puede arreglar, la célula se suicida de forma ordenada, por **apoptosis**. Dividirse y morir son dos caras del mismo programa.`,
objetivos:['Ordenar las fases del ciclo y de la mitosis.','Contar cromosomas, cromátidas y ADN en cada fase.','Explicar cómo mandan las ciclinas y los puntos de control.','Calcular duraciones de fase y crecimiento con muerte.'],
requiere:['B02.03','B03.04','B03.08'],
abre:['B04.01','B10.02','B13.04'],
matematicas:[
{t:'Duplicarse muchas veces',p:[
r`Tras $n$ divisiones, una célula da $2^n$. Con $10$ son $1024$, y con $20$, algo más de un millón. El tiempo que tarda en doblarse una población es su **tiempo de duplicación**, $T$: en un tiempo $t$ se hace $2^{t/T}$ veces mayor.`]},
{nivel:'intermedio',t:'El ritmo y la mitad de tiempo',p:[
r`Un crecimiento con ritmo $\mu$ por hora sigue $N=N_0e^{\mu t}$. Se dobla cuando $e^{\mu T}=2$, es decir, $T=\frac{\ln2}{\mu}=\frac{0,693}{\mu}$.`]}],
niveles:{
base:[
{t:'Las etapas',p:[
{tabla:{cab:['Fase','Qué pasa','Duración en una célula humana típica de cultivo'],filas:[['G₁','La célula crece y decide si se divide','unas 11 h'],['S','Copia su ADN','unas 8 h'],['G₂','Revisa la copia y se prepara','unas 4 h'],['M','Mitosis y reparto del citoplasma','1 h']]}},
'Muchas células salen del ciclo y se quedan en **G₀**. Las neuronas, casi siempre para toda la vida. Las del hígado pueden volver si hace falta.',
'Con la **mitosis** creces, reparas heridas y renuevas la piel. Las dos hijas tienen el mismo ADN que la madre. Para hacer óvulos y espermatozoides existe otra división, la meiosis ([[B04.01]]).']},
{t:'La mitosis en cinco escenas',p:[
{pasos:[
['Profase','Los cromosomas se compactan y se hacen visibles. Se forma el huso de microtúbulos.'],
['Prometafase','Se deshace la envoltura del núcleo. El huso engancha los cromosomas.'],
['Metafase','Todos quedan alineados en el centro.'],
['Anafase','Las dos cromátidas de cada cromosoma se separan y van a polos opuestos.'],
['Telofase','Se rehacen dos núcleos.']]},
'Después el citoplasma se parte: es la **citocinesis**. En los animales, un anillo de actina estrangula la célula. En las plantas, que tienen pared, se construye un tabique por el medio.']}],
intermedio:[
{t:'Los mandos del ciclo',p:[
'El motor son las **cinasas dependientes de ciclina** o CDK. La cinasa está siempre, pero solo trabaja unida a una **ciclina**, y las ciclinas aparecen y se destruyen en cada vuelta. Tim Hunt las descubrió en huevos de erizo, viendo una proteína que desaparecía en cada división.',
{figura:grafica({x:[0,48],y:[0,1.1],ejeX:'horas',ejeY:'cantidad relativa',titulo:'Ciclinas E y B a lo largo de dos ciclos de 24 horas',series:[{f:x=>Math.exp(-((((x%24)-11.5)/3)**2)),nombre:'ciclina E'},{f:x=>{const h=x%24;return h<23.3?1/(1+Math.exp(-(h-18)/1.4)):Math.max(0,1-(h-23.3)/.5)},nombre:'ciclina B',raya:true}]}),pie:'Dibujo esquemático. La E sube para entrar en S. La B se acumula hasta la mitosis y se destruye de golpe.'},
'Hay tres controles principales. En G₁ se comprueba el tamaño, el alimento, las señales de crecimiento y el ADN. En G₂, que la copia esté completa. En la metafase, que cada cromosoma esté enganchado por los dos lados.']},
{t:'Morir con orden',p:[
'En la **apoptosis** la célula encoge, corta su ADN y se divide en paquetes que sus vecinas se comen. No derrama su contenido, así que no hay inflamación. En la **necrosis**, por un golpe o falta de sangre, la célula revienta e inflama.',
'La apoptosis talla los dedos del embrión, elimina linfocitos peligrosos y retira unas decenas de miles de millones de células tuyas cada día. La ejecutan las **caspasas**, proteínas que cortan a otras.',
'La mitocondria tiene un papel central. Si las proteínas de la familia BCL-2 permiten que se escape el **citocromo c**, la orden ya no se puede parar.']}],
carrera:[
{t:'El freno del huso',p:[
r`Cada cromosoma sin enganchar emite una señal de «esperad» que bloquea al complejo **APC/C**. Uno solo basta para detener a toda la célula. Cuando se engancha el último, el APC/C marca para destruir dos proteínas: la **securina** y la ciclina B. Sin securina queda libre la **separasa**, que corta los anillos de cohesina que unían las cromátidas. El paso no tiene marcha atrás, porque la proteína destruida no vuelve.`,
r`La tensión informa del enganche correcto. Si los dos microtúbulos tiran desde el mismo polo no hay tensión, y la cinasa Aurora B suelta el enganche para volver a probar.`]},
{t:'p53 y la decisión',p:[
r`Ante un daño en el ADN, **p53** deja de destruirse y se acumula. Activa p21, que frena las CDK y da tiempo a reparar. Si el daño persiste, enciende genes de apoptosis. Está mutada en cerca de la mitad de los cánceres humanos.`,
r`El paso de G₁ a S depende de **RB**, que secuestra a los factores E2F. Las CDK fosforilan RB, se sueltan los E2F, y estos fabrican más ciclina E, que fosforila más RB. Es una realimentación positiva: pasado el **punto de restricción**, la célula termina aunque le quites las señales de crecimiento.`]},
{t:'Medir el ciclo sin mirar células',p:[
r`Un citómetro mide el ADN de miles de células por segundo. Las de G₁ dan una señal, las de G₂ y M el doble, y las de S valores intermedios. En una población que crece hay más células jóvenes que viejas, porque cada división da dos recién nacidas. Por eso la fracción no es la duración exacta. Si una fase final $F$ ocupa una fracción $f$ de las células, dura`,
{f:r`t_F=T\,\frac{\ln(1+f)}{\ln2}`},
r`Con un 4 % en mitosis y 24 horas de ciclo salen $1,36\ud{h}$, y no los $0,96$ de la cuenta directa.`,
r`En un tumor, además, mueren células. El crecimiento neto es $\mu-\delta$. Un tumor puede dividirse cada día y tardar meses en doblar su tamaño, porque mueren casi tantas como nacen.`]}]},
formulas:[
{n:'Crecimiento por divisiones',f:r`N=N_0\,2^{t/T}`,d:r`$T$ es el tiempo de duplicación. Sirve si todas las células se dividen y ninguna muere.`},
{n:'Duración aproximada de una fase',f:r`t_F\approx fT`,d:r`$f$ es la fracción de células en esa fase. Con las fases cortas subestima o sobreestima algo.`},
{n:'Duración de la fase final',f:r`t_F=T\,\frac{\ln(1+f)}{\ln2}`,d:'Vale para una población en crecimiento exponencial, contando desde el inicio de la fase hasta la división.'},
{n:'Duplicación con muerte',f:r`T_n=\frac{\ln2}{\mu-\delta}`,d:r`$\mu$ es el ritmo de división y $\delta$ el de muerte.`}],
ejemplo:{t:'Leer un citómetro',p:[
r`En un cultivo que se dobla cada 24 horas, el 50 % de las células está en G₁, el 30 % en S y el 20 % en G₂ o M. ¿Cuánto dura cada fase?`,
{pasos:[
['G₂ y M',r`Es la fase final, con $f=0,20$: $24\cdot\frac{\ln1,20}{\ln2}=6,31\ud{h}$.`],
['S, G₂ y M juntas',r`$f=0,50$: $24\cdot\frac{\ln1,50}{\ln2}=14,04\ud{h}$.`],
['S',r`La diferencia: $14,04-6,31=7,73\ud{h}$.`],
['G₁',r`Lo que falta: $24-14,04=9,96\ud{h}$.`]]}],
fin:['La cuenta directa habría dado 4,8, 7,2 y 12 horas. El error está sobre todo en G₁, porque abundan las células recién nacidas.'],
comprueba:[['24[h]*ln(1.2)/ln(2)',6.31,'h'],['24[h]*(ln(1.5)-ln(1.2))/ln(2)',7.73,'h'],['24[h]*(1-ln(1.5)/ln(2))',9.96,'h']]},
ejercicios:[
{nivel:'base',p:'Una célula se divide 10 veces seguidas, y también todas sus descendientes. ¿Cuántas células hay al final?',calc:'2^10',r:1024,u:'',pista:'Dobla diez veces.',sol:r`$2^{10}=1024$ células.`},
{nivel:'base',p:'Una célula humana en G₁ tiene 46 moléculas de ADN en el núcleo. ¿Cuántas tiene en G₂?',calc:'46*2',r:92,u:'',pista:'En S se copia cada una.',sol:r`$46\cdot2=92$ moléculas, en 46 cromosomas de dos cromátidas. Al dividirse vuelven a tocar 46 a cada hija.`},
{nivel:'intermedio',p:'Siembras 10 000 células que se doblan cada 24 h. ¿Cuántos millones hay a los 7 días?',calc:'1e4*2^7/1e6',r:1.28,u:'',pista:'Son siete duplicaciones.',sol:r`$10\,000\cdot2^7=1\,280\,000$, es decir, $1,28$ millones.`},
{nivel:'intermedio',p:'Un 4 % de las células de un cultivo está en mitosis y el ciclo dura 24 h. ¿Cuántas horas dura la mitosis, con la cuenta directa?',calc:'0.04*24[h]',r:.96,u:'h',pista:'Fracción por duración.',sol:r`$0,04\cdot24=0,96\ud{h}$, casi una hora.`},
{nivel:'carrera',p:'Repite la cuenta anterior corrigiendo por el crecimiento exponencial. ¿Cuántas horas salen?',calc:'24[h]*ln(1.04)/ln(2)',r:1.36,u:'h',pista:r`$T\ln(1+f)/\ln2$.`,sol:r`$24\cdot\frac{0,0392}{0,693}=1,36\ud{h}$. Las células en mitosis son las más viejas y están poco representadas.`},
{nivel:'carrera',p:'Las células de un tumor se dividirían cada 24 h, pero muere un 1 % por hora. ¿Cada cuántas horas se dobla el tumor?',calc:'ln(2)/(ln(2)/(24[h])-0.01[1/h])',r:36.7,u:'h',pista:r`$\mu=\ln2/24$. Resta la muerte.`,sol:r`$\mu=0,02888$ por hora. Quedan $0,01888$, y $\frac{0,693}{0,01888}=36,7\ud{h}$.`}],
errores:[
['Decir que en la mitosis los cromosomas se reducen a la mitad','Eso es la meiosis. En la mitosis cada hija recibe los 46.'],
['Contar cromátidas como cromosomas','Se cuentan centrómeros. Un cromosoma con dos cromátidas unidas es uno.'],
['Creer que la muerte celular siempre es un fallo','La apoptosis es normal y necesaria. El cáncer suele empezar por perderla.']],
test:[
['base','¿En qué fase se copia el ADN?',['En G₁','En S','En M'],1,'S viene de síntesis.'],
['base','¿Qué se separa en la anafase?',['Las dos cromátidas de cada cromosoma','Los cromosomas del padre y de la madre','Las dos hebras de cada ADN'],0,'Van a polos opuestos.'],
['base','¿Dónde está casi siempre una neurona adulta?',['En S','En metafase','En G₀'],2,'Ha salido del ciclo.'],
['intermedio','¿Qué necesita una CDK para trabajar?',['Una ciclina','Una caspasa','Un cromosoma suelto'],0,'De ahí su nombre.'],
['intermedio','¿Qué distingue la apoptosis de la necrosis?',['Solo ocurre en células enfermas','Provoca más inflamación en los tejidos','No derrama el contenido'],2,'Las vecinas se comen los restos.'],
['intermedio','¿Cómo separan sus dos hijas las células vegetales?',['Con un anillo de actina que aprieta','Construyen un tabique por el medio','No llegan a separarlas'],1,'La pared les impide estrangularse.'],
['carrera','Queda un solo cromosoma sin enganchar. ¿Qué hace la célula?',['Espera, con el APC/C bloqueado','Sigue y lo pierde siempre','Entra de inmediato en apoptosis sin esperar'],0,'Basta uno para detener la anafase.'],
['carrera','¿Qué corta la separasa?',['Los microtúbulos del huso','La envoltura del núcleo','Los anillos de cohesina'],2,'Entonces las cromátidas quedan libres.'],
['carrera','¿Por qué hay más células en G₁ de lo que indica su duración?',['Porque son las más grandes','Porque cada división da dos recién nacidas','Porque el citómetro no detecta bien la fase S'],1,'En una población que crece abundan las jóvenes.']],
resumen:['El ciclo pasa por G₁, S, G₂ y M, y las CDK con sus ciclinas lo mueven.','La mitosis reparte copias idénticas a dos núcleos.','Los puntos de control detienen el ciclo hasta que todo está en orden.','La apoptosis elimina células sin inflamación, y perder ese freno favorece el cáncer.'],
fuentes:[BIO('10.2','The Cell Cycle','10-2-the-cell-cycle'),BIO('10.3','Control of the Cell Cycle','10-3-control-of-the-cell-cycle'),wiki('Ciclo celular','Ciclo_celular'),wiki('Apoptosis','Apoptosis')]
})

ampliar('B03.11',{
minutos:55,
pregunta:'¿Cuántos tipos de material hacen falta para construir un cuerpo?',
clave:r`Cuatro. **Epitelio** para cubrir, **conjuntivo** para sostener, **músculo** para mover y **nervioso** para avisar. Con ellos están hechos todos tus órganos. La diferencia entre un hueso y la sangre está sobre todo en lo que hay **entre** las células, y muchas propiedades de un tejido se calculan como las de cualquier material.`,
objetivos:['Reconocer los cuatro tejidos y sus variantes.','Relacionar la forma de un epitelio con su función.','Calcular superficies, renovación y esfuerzo mecánico.','Explicar las uniones celulares y la matriz extracelular.'],
requiere:['B03.02','B03.08'],
abre:['B07.01','B11.03','B11.04','B12.01'],
matematicas:[
{t:'Equilibrio entre lo que entra y lo que sale',p:[
r`Si un tejido tiene siempre $N$ células y cada una vive un tiempo $\tau$, cada día se fabrican $\frac{N}{\tau}$. Con $25$ billones de glóbulos rojos que viven 120 días son unos $200\,000$ millones al día.`]},
{nivel:'intermedio',t:'Esfuerzo y deformación',p:[
r`El **esfuerzo** es la fuerza entre el área, $\sigma=\frac FA$, en pascales. La **deformación** es lo que se alarga entre lo que medía. Su cociente, $E$, es la rigidez o módulo de Young. Un megapascal es un newton por milímetro cuadrado.`]}],
niveles:{
base:[
{t:'Los cuatro tejidos',p:[
{tabla:{cab:['Tejido','Aspecto','Ejemplos'],filas:[['Epitelial','Células apretadas, casi sin nada entre ellas, sin vasos','Piel, interior del intestino, glándulas'],['Conjuntivo','Células sueltas en una matriz abundante','Hueso, cartílago, tendón, grasa, sangre'],['Muscular','Células alargadas que se acortan','Esquelético, cardíaco, liso'],['Nervioso','Neuronas con prolongaciones, y glía','Cerebro, médula, nervios']]}},
'Un órgano combina varios. El estómago tiene epitelio por dentro, conjuntivo debajo, tres capas de músculo liso y una red de neuronas.']},
{t:'La forma dice la función',p:[
'Donde algo tiene que pasar deprisa, el epitelio es una sola capa finísima, como en los alvéolos del pulmón. Donde hay roce, tiene muchas capas y las de fuera están muertas, como en la piel. Donde hay que absorber, las células son altas y tienen **microvellosidades**.',
'El hueso es duro por el mineral y no se rompe como la tiza por el **colágeno**. La sangre es un tejido conjuntivo cuya matriz es líquida: el plasma.',
'El músculo del corazón late solo y está unido célula con célula para que la señal pase de una a otra. El liso rodea arterias e intestino y trabaja sin que lo decidas.']}],
intermedio:[
{t:'Cómo se sujetan las células',p:[
{tabla:{cab:['Unión','Qué hace','Dónde abunda'],filas:[['Estrecha','Cierra el hueco entre dos células','Intestino, vasos del cerebro'],['Adherente','Une los cinturones de actina','Epitelios'],['Desmosoma','Remacha los filamentos de queratina','Piel, corazón'],['Comunicante','Deja pasar iones y moléculas pequeñas','Corazón, músculo liso'],['Hemidesmosoma','Ancla a la lámina basal','Base de los epitelios']]}},
{figura:esquema({alto:250,titulo:'Célula epitelial del intestino con sus uniones',piezas:[['trazo','M150 60h100v140h-100z',{relleno:'var(--c4)'}],['trazo','M252 60h100v140h-100z',{relleno:'var(--c4)'}],['trazo','M155 60v-18h6v18M172 60v-18h6v18M189 60v-18h6v18M206 60v-18h6v18M223 60v-18h6v18M257 60v-18h6v18M274 60v-18h6v18M291 60v-18h6v18M308 60v-18h6v18M325 60v-18h6v18'],['circulo',200,150,18,{relleno:'var(--c1)'}],['circulo',302,150,18,{relleno:'var(--c1)'}],['circulo',251,75,6,{relleno:'var(--c2)'}],['circulo',251,105,6,{relleno:'var(--c3)'}],['circulo',251,170,6,{relleno:'var(--c1)'}],['flecha',420,70,262,75,''],['texto',465,74,'estrecha'],['flecha',420,105,262,105,''],['texto',475,109,'desmosoma'],['flecha',420,165,262,170,''],['texto',485,169,'comunicante'],['linea',140,206,362,206],['texto',250,228,'lámina basal'],['texto',75,55,'microvellosidades'],['texto',75,150,'núcleo'],['flecha',105,146,178,150,'']]}),pie:'Arriba, la luz del intestino. Las uniones estrechas obligan a pasar a través de la célula, que elige qué deja entrar.'},
r`Una microvellosidad es un cilindro. Si cada una mide $0,1\ud{μm}$ de ancho y $1\ud{μm}$ de largo y hay 30 por micrómetro cuadrado, la superficie crece $1+30\cdot\pi\cdot0,1\cdot1=10,4$ veces.`]},
{t:'Renovarse',p:[
'El epitelio del intestino se cambia en unos 5 días y la epidermis en unas 4 semanas. El hueso se recambia a razón de un 10 % al año. Las neuronas de la corteza duran toda la vida.',
'Detrás hay **células madre**, que se dividen y mantienen la reserva ([[B10.07]]). Donde más divisiones hay es donde más daña la quimioterapia: sangre, intestino y pelo.']}],
carrera:[
{t:'La matriz es un material compuesto',p:[
r`El **colágeno** I es una triple hélice que se ordena en fibrillas y aguanta la tracción. La **elastina** devuelve la forma. Los **proteoglicanos**, con azúcares cargados, atraen sodio y agua y resisten la compresión: el cartílago es sobre todo agua retenida, y no tiene vasos, por eso cicatriza tan mal.`,
{f:r`\sigma=\frac FA=E\,\varepsilon`},
r`Un tendón tiene $E\approx1,2\ud{GPa}$ y se rompe con unos $100\ud{MPa}$. El de Aquiles trabaja al correr cerca de su límite. La piel es mil veces más blanda. Para fabricar colágeno hace falta vitamina C, que mantiene activa la enzima que lo hidroxila: sin ella aparece el escorbuto.`]},
{t:'Las células sienten la rigidez',p:[
r`Las **integrinas** atraviesan la membrana y unen la matriz con la actina de dentro. La célula tira y nota cuánto cede. En 2006, el grupo de Dennis Discher cultivó células madre en geles con distinta rigidez: en los blandos, como el cerebro, empezaban a parecerse a neuronas, en los intermedios a músculo y en los duros a hueso. La química del medio era la misma.`,
r`Los tejidos también se clasifican por su origen en el embrión. Un epitelio puede venir del ectodermo, como la epidermis, o del endodermo, como el intestino ([[B10.02]]). Un tumor de epitelio se llama **carcinoma** y uno de conjuntivo o músculo, **sarcoma**. Los carcinomas son entre el 80 y el 90 % de los cánceres.`]},
{t:'Medir una barrera',p:[
r`La resistencia eléctrica de una capa de células mide lo cerradas que están sus uniones. Se multiplica por el área, porque una capa más ancha deja pasar más corriente. Una capa de vasos de piel da menos de $10\ud{\Omega{\cdot}cm^2}$ y la de los capilares del cerebro, más de $1000$. Esa **barrera hematoencefálica** protege y a la vez impide que lleguen muchos fármacos.`,
r`Al microscopio, la tinción de hematoxilina y eosina colorea los núcleos de morado y el citoplasma y el colágeno de rosa. Tiene más de un siglo y sigue siendo la primera prueba de casi cualquier biopsia. Para saber qué célula es cuál se añaden anticuerpos contra proteínas propias de cada tejido, como las queratinas en los epitelios.`]}]},
formulas:[
{n:'Recambio de un tejido',f:r`P=\frac N\tau`,d:r`Células fabricadas por unidad de tiempo si el número $N$ no cambia. $\tau$ es la vida media.`},
{n:'Aumento de superficie por microvellosidades',f:r`F=1+n\,\pi d\,h`,d:r`$n$ por unidad de área, de diámetro $d$ y altura $h$. Las puntas ya cuentan en el 1.`},
{n:'Esfuerzo y deformación',f:r`\sigma=\frac FA=E\varepsilon`,d:r`Vale en la parte recta de la curva. $\varepsilon$ es el alargamiento relativo.`},
{n:'Resistencia de una barrera',f:r`\mathrm{TEER}=(R-R_0)\,A`,d:'La resistencia medida menos la del soporte vacío, por el área.'}],
ejemplo:{t:'¿Cuántas células cambias al día?',p:[
r`Calcula las células que fabricas al día en los dos tejidos que más se renuevan. Tienes $25$ billones de glóbulos rojos que viven 120 días. En el intestino hay unos $0,17$ billones de células de epitelio que duran unos 4 días. (Un billón son $10^{12}$.)`,
{pasos:[
['Sangre',r`$\frac{25\cdot10^{12}}{120}=2,08\cdot10^{11}$ al día.`],
['Por segundo',r`Entre $86\,400$: $2,4$ millones de glóbulos rojos cada segundo.`],
['Intestino',r`$\frac{0,17\cdot10^{12}}{4}=4,3\cdot10^{10}$ al día.`],
['Comparar',r`La suma ronda $2,5\cdot10^{11}$. El cálculo completo de Sender y Milo, publicado en 2021, da unos $3,3\cdot10^{11}$ al día al añadir otras células de la sangre.`]]}],
fin:[r`En número gana la sangre. En masa no: un glóbulo rojo pesa diez veces menos que una célula del intestino.`],
comprueba:[['25e12/(120[d])*1[s]/1e6',2.411,''],['0.17e12/4/1e10',4.25,''],['(25e12/120+0.17e12/4)/1e11',2.508,'']]},
ejercicios:[
{nivel:'base',p:'Hay 5 millones de glóbulos rojos por microlitro. ¿Cuántos billones (10¹²) hay en 5 L de sangre?',calc:'5e6*5e6/1e12',r:25,u:'',pista:'Un litro tiene un millón de microlitros.',sol:r`$5\cdot10^6\cdot5\cdot10^6=25\cdot10^{12}$: $25$ billones. Son la mayoría de las células de tu cuerpo.`},
{nivel:'base',p:'La piel de un adulto mide 1,8 m² y tiene unos 2 mm de grosor. ¿Qué volumen ocupa, en litros?',calc:'1.8[m^2]*2[mm]',r:3.6,u:'L',pista:'Área por grosor.',sol:r`$1,8\cdot0,002=0,0036\ud{m^3}=3,6\ud{L}$.`},
{nivel:'intermedio',p:'¿Por cuánto multiplican la superficie 30 microvellosidades por μm², de 0,1 μm de diámetro y 1 μm de alto?',calc:'1+30*pi*0.1*1',r:10.4,u:'',pista:'Suma la pared de los cilindros.',sol:r`$1+30\cdot\pi\cdot0,1\cdot1=10,4$ veces.`},
{nivel:'intermedio',p:'Un tendón de 60 mm² de sección soporta 3000 N. ¿Qué esfuerzo sufre, en megapascales?',calc:'3000[N]/(60[mm^2])',r:50,u:'MPa',pista:'1 N/mm² es 1 MPa.',sol:r`$\frac{3000}{60}=50\ud{MPa}$, la mitad de lo que lo rompería.`},
{nivel:'carrera',p:'Ese tendón tiene un módulo de 1,2 GPa. ¿Qué porcentaje se alarga con 50 MPa?',calc:'50[MPa]/(1.2[GPa])',r:4.17,u:'%',pista:r`$\varepsilon=\sigma/E$.`,sol:r`$\frac{50}{1200}=4,17\ud{\%}$. Al volver devuelve la mayor parte de esa energía, como un muelle.`},
{nivel:'carrera',p:'Una capa de células en un filtro de 0,33 cm² tiene que alcanzar 300 Ω·cm² para considerarse cerrada. ¿Qué resistencia, sin contar el soporte, debe marcar el aparato, en ohmios?',calc:'300[Ω*cm^2]/(0.33[cm^2])',r:909,u:'Ω',pista:'La resistencia por área es R·A.',sol:r`$R=\frac{300}{0,33}=909\ud{\Omega}$. Con un filtro más grande bastaría una lectura menor.`}],
errores:[
['Pensar que la sangre no es un tejido','Tiene células y matriz, el plasma. Se clasifica como conjuntivo.'],
['Creer que el hueso está muerto','Tiene células y vasos y se remodela toda la vida. Lo que no crece ni duele es el mineral.'],
['Confundir membrana celular con lámina basal','La primera rodea cada célula. La segunda es una hoja de proteínas bajo todo el epitelio.']],
test:[
['base','¿A qué tejido pertenece el hueso?',['Epitelial','Muscular','Conjuntivo'],2,'Células en una matriz con mineral.'],
['base','¿Qué epitelio esperas en los alvéolos del pulmón?',['Una capa muy fina','Muchas capas','Uno con pelos'],0,'Los gases tienen que cruzar deprisa.'],
['base','¿Qué músculo mueve la comida por el intestino?',['El esquelético','El liso','El cardíaco'],1,'Trabaja sin que lo decidas.'],
['intermedio','¿Qué unión impide que algo se cuele entre dos células?',['La estrecha','La comunicante','El desmosoma'],0,'Sella el hueco.'],
['intermedio','¿Por qué cicatriza mal el cartílago?',['Porque contiene demasiado mineral','Porque no tiene vasos sanguíneos','Porque no tiene células'],1,'Los nutrientes llegan por difusión.'],
['intermedio','¿Qué tejidos daña antes la quimioterapia?',['El hueso y el tendón, que apenas se mueven','El cerebro','Los que más se dividen'],2,'Sangre, intestino y pelo.'],
['carrera','¿Qué mostró el experimento de los geles de distinta rigidez?',['Que la rigidez mata a las células madre','Que la rigidez influye en qué célula se forma','Que solo importa la química del medio de cultivo'],1,'Las células tiran de la matriz y responden.'],
['carrera','¿Qué es un carcinoma?',['Un tumor de la sangre','Un tumor benigno','Un tumor de epitelio'],2,'Los de conjuntivo y músculo son sarcomas.'],
['carrera','¿Por qué falla el colágeno en el escorbuto?',['Falta vitamina C para hidroxilarlo','Falta calcio en la sangre','Sobra elastina en los tejidos'],0,'La triple hélice pierde estabilidad.']],
resumen:['Hay cuatro tejidos animales: epitelial, conjuntivo, muscular y nervioso.','La forma de un epitelio sigue a su función, y sus uniones lo cierran o lo comunican.','La matriz da al conjuntivo su resistencia y también informa a las células.','La sangre y el intestino concentran casi todo el recambio celular diario.'],
fuentes:[BIO('33.2','Animal Primary Tissues','33-2-animal-primary-tissues'),ANA('4.1','Types of Tissues','4-1-types-of-tissues'),ANA('4.2','Epithelial Tissue','4-2-epithelial-tissue'),ANA('4.3','Connective Tissue Supports and Protects','4-3-connective-tissue-supports-and-protects')]
})

ampliar('B03.12',{
minutos:55,
pregunta:'¿Cómo se mantiene de pie un árbol de cincuenta metros sin huesos?',
clave:r`Con paredes y con agua a presión. Cada célula vegetal vive en una caja de **celulosa** y la hincha hasta varias atmósferas. Los árboles añaden **lignina**, que endurece la madera. Las plantas crecen toda la vida desde unos pocos puntos, los **meristemos**, y transportan el agua por células muertas y el azúcar por células vivas.`,
objetivos:['Reconocer los tejidos vegetales y su función.','Distinguir xilema y floema.','Relacionar presión, pared y crecimiento.','Calcular flujos en los vasos con la ley de Poiseuille.'],
requiere:['B03.02','B03.03'],
abre:['B08.06','B08.07','B08.08','B11.10'],
matematicas:[
{t:'Potencias de cuatro',p:[
r`El caudal de un tubo va con la cuarta potencia de su radio. Si el radio se dobla, pasa $2^4=16$ veces más agua. Si se hace cuatro veces mayor, $4^4=256$.`]},
{nivel:'intermedio',t:'Esfuerzo en una pared con presión',p:[
r`Un tubo de radio $r$ y pared fina de grosor $t$, con presión $P$ dentro, tiene en su pared un esfuerzo $\sigma=\frac{Pr}{t}$. Cuanto más fina la pared, más sufre. Es lo mismo que estira la pared de una lata.`]}],
niveles:{
base:[
{t:'Tres sistemas',p:[
{tabla:{cab:['Sistema','Qué hace','Células típicas'],filas:[['Dérmico','Cubre y protege','Epidermis con cutícula, estomas, pelos'],['Fundamental','Rellena, almacena, hace la fotosíntesis','Parénquima, colénquima, esclerénquima'],['Vascular','Transporta','Xilema y floema']]}},
'El **parénquima** tiene pared fina y está vivo: es la carne de una manzana. El **colénquima** da apoyo flexible, como los hilos del apio. El **esclerénquima** muere y deja una pared muy dura: el hueso de una aceituna o las fibras del lino.',
'El **xilema** sube agua y sales desde la raíz. El **floema** lleva azúcar desde las hojas a donde haga falta, hacia arriba o hacia abajo.']},
{t:'Crecer por las puntas',p:[
'Un animal crece por todas partes. Una planta, solo en los **meristemos**. Los de la punta de tallos y raíces alargan. El **cámbium**, un cilindro bajo la corteza, engorda. Un clavo en un tronco queda siempre a la misma altura.',
'Cada año el cámbium fabrica una capa clara y ancha en primavera y otra oscura y estrecha a final del verano: es un **anillo**. Contarlos da la edad.',
'Los **estomas** son poros con dos células que los abren y los cierran. Dejan entrar el dióxido de carbono y salir el agua. La planta negocia entre comer y secarse.']}],
intermedio:[
{t:'Xilema y floema',p:[
{tabla:{cab:['','Xilema','Floema'],filas:[['Células que conducen','Traqueidas y vasos, muertos y huecos','Tubos cribosos, vivos y sin núcleo'],['Qué llevan','Agua y minerales','Azúcar, aminoácidos, señales'],['Sentido','De la raíz a la hoja','De donde se produce a donde se gasta'],['Fuerza','Tira la evaporación, presión negativa','Empuja la ósmosis, presión positiva'],['Velocidad típica','Hasta decenas de metros por hora','Cerca de 1 metro por hora']]}},
'Cada tubo criboso depende de una **célula acompañante**, que tiene núcleo y lo mantiene vivo. Los pulgones clavan su pico en un solo tubo criboso, y la presión les mete la comida sin que tengan que chupar.',
{figura:esquema({alto:230,titulo:'Sección de un tallo joven de dicotiledónea',piezas:[['circulo',170,115,100,{relleno:'var(--c4)'}],['circulo',170,45,20,{relleno:'var(--c1)'}],['circulo',170,185,20,{relleno:'var(--c1)'}],['circulo',100,115,20,{relleno:'var(--c1)'}],['circulo',240,115,20,{relleno:'var(--c1)'}],['texto',170,120,'médula'],['trazo','M380 40h90v50h-90z',{relleno:'var(--c3)'}],['texto',425,70,'floema'],['trazo','M380 92h90v18h-90z',{relleno:'var(--c2)'}],['texto',510,106,'cámbium'],['trazo','M380 112h90v70h-90z',{relleno:'var(--c1)'}],['texto',425,152,'xilema'],['flecha',262,108,372,108,''],['texto',425,28,'hacia fuera'],['texto',425,205,'hacia dentro']]}),pie:'Los haces vasculares forman un anillo. En las monocotiledóneas, como el maíz, están dispersos.'}]},
{t:'Agua a presión',p:[
r`El interior de la célula tiene más soluto que el exterior. El agua entra por ósmosis e hincha la célula contra su pared. Esa presión, la **turgencia**, ronda de $0,3$ a $1\ud{MPa}$, varias veces la de una rueda de coche. Al faltar agua baja y la planta se marchita.`,
r`La pared lo aguanta. Con $0,6\ud{MPa}$ en una célula de $10\ud{μm}$ de radio y una pared de $0,2\ud{μm}$, el esfuerzo es $30\ud{MPa}$. La celulosa forma cables que resisten mucho más.`]}],
carrera:[
{t:'Crecer es ceder',p:[
r`Una célula vegetal multiplica su volumen por decenas o cientos sin fabricar apenas citoplasma: llena de agua su vacuola. Para eso la pared debe ceder. La ecuación de Lockhart, de 1965, lo resume:`,
{f:r`\frac1V\frac{\dd V}{\dd t}=\phi\,(P-Y)`},
r`$\phi$ es la extensibilidad de la pared e $Y$ el umbral de presión por debajo del cual no cede. La **auxina** activa bombas de protones que acidifican la pared. Unas proteínas, las **expansinas**, sueltan entonces los enlaces entre la celulosa y los otros azúcares, y sube $\phi$.`,
r`La dirección la deciden las fibras de celulosa. Si rodean la célula como los aros de un barril, la célula solo puede alargarse. Los microtúbulos de debajo de la membrana guían a las enzimas que las tejen.`]},
{t:'El precio de los vasos anchos',p:[
r`En un tubo fino, el agua avanza ordenada y su caudal sigue la ley de Hagen-Poiseuille:`,
{f:r`Q=\frac{\pi r^4}{8\eta}\,\frac{\Delta P}{L}`},
r`Un vaso ancho de roble, de $100\ud{μm}$ de radio, conduce como 256 de $25\ud{μm}$. Pero con anchura llega el riesgo: el agua va estirada, bajo tensión, y si entra una burbuja el vaso queda inútil. Es la **cavitación**. Las heladas y la sequía la provocan. Las coníferas, con traqueidas estrechas y válvulas en los poros, van más despacio y con más seguridad.`,
r`La altura máxima de los árboles, entre 120 y 130 metros según los cálculos hechos en secuoyas, parece venir de aquí: arriba la tensión es tan grande que las hojas ya no pueden hincharse ni crecer bien.`]},
{t:'Una organización sin órganos fijos',p:[
r`En la punta del tallo, unas pocas células madre se mantienen por un diálogo entre dos genes: *WUSCHEL* las conserva y *CLAVATA3*, que ellas fabrican, frena a *WUSCHEL*. Si falla el freno, el meristemo crece sin control. Los tomates grandes de huerta llevan mutaciones en esta vía.`,
r`Las células están comunicadas por canales que atraviesan las paredes, los **plasmodesmos**. Por ellos pasan azúcares, ARN y también los virus de plantas, que fabrican proteínas para ensancharlos. Una planta es, en parte, un citoplasma continuo ([[B10.08]]).`]}]},
formulas:[
{n:'Esfuerzo en la pared',f:r`\sigma=\frac{Pr}{t}`,d:r`$P$ es la turgencia, $r$ el radio y $t$ el grosor de la pared.`},
{n:'Ecuación de Lockhart',f:r`\frac1V\frac{\dd V}{\dd t}=\phi(P-Y)`,d:r`Vale con $P>Y$. $\phi$ se da en 1/(MPa·h).`},
{n:'Hagen-Poiseuille',f:r`Q=\frac{\pi r^4}{8\eta}\frac{\Delta P}{L}`,d:r`Caudal en un tubo liso. $\eta$ es la viscosidad, $1\ud{mPa{\cdot}s}$ en el agua a 20 °C.`},
{n:'Velocidad media en el tubo',f:r`v=\frac{r^2}{8\eta}\frac{\Delta P}{L}`,d:'El caudal entre la sección. En el centro va al doble.'}],
ejemplo:{t:'Agua por un vaso de madera',p:[
r`Un vaso tiene $50\ud{μm}$ de radio y la tensión cae $0,05\ud{MPa}$ por metro. ¿A qué velocidad sube el agua y cuánta pasa en una hora?`,
{pasos:[
['Datos en el SI',r`$r=5\cdot10^{-5}\ud{m}$, $\frac{\Delta P}{L}=5\cdot10^4\ud{Pa/m}$, $\eta=10^{-3}\ud{Pa{\cdot}s}$.`],
['Velocidad',r`$\frac{(5\cdot10^{-5})^2}{8\cdot10^{-3}}\cdot5\cdot10^4=0,0156\ud{m/s}$, unos 56 metros por hora.`],
['Sección',r`$\pi r^2=7,85\cdot10^{-9}\ud{m^2}$.`],
['Caudal',r`$1,23\cdot10^{-10}\ud{m^3/s}$, que en una hora son $0,44\ud{mL}$.`]]}],
fin:['Un árbol grande mueve cientos de litros en un día de verano. Le hacen falta miles de vasos trabajando a la vez, y los reales, con tabiques y paredes rugosas, conducen menos de lo calculado.'],
comprueba:[['(50[μm])^2/(8*1e-3[Pa*s])*0.05[MPa/m]',.015625,'m/s'],['pi*(50[μm])^4/(8*1e-3[Pa*s])*0.05[MPa/m]*1[h]',.4418,'mL'],['0.015625[m/s]*1[h]',56.25,'m']]},
ejercicios:[
{nivel:'base',p:'Un tronco tiene 85 anillos y 17 cm de radio sin corteza. ¿Cuántos milímetros engordó su radio cada año, de media?',calc:'17[cm]/85',r:2,u:'mm',pista:'Reparte el radio entre los años.',sol:r`$\frac{170}{85}=2\ud{mm}$ por año.`},
{nivel:'base',p:'Una hoja tiene 200 estomas por milímetro cuadrado en una cara de 25 cm². ¿Cuántos estomas hay?',calc:'200[1/mm^2]*25[cm^2]',r:500000,u:'',pista:'1 cm² son 100 mm².',sol:r`$25\ud{cm^2}=2500\ud{mm^2}$. Por 200 son $500\,000$ estomas.`},
{nivel:'intermedio',p:'Cada poro abierto ocupa unos 39,3 μm² y hay 200 por mm². ¿Qué porcentaje de la hoja está abierto?',calc:'200[1/mm^2]*39.27[μm^2]',r:.785,u:'%',tol:.01,pista:'1 mm² es un millón de μm².',sol:r`$\frac{200\cdot39,3}{10^6}=0,00785=0,785\ud{\%}$. Con menos del 1 % abierto, la hoja pierde agua a un ritmo cercano al de una superficie mojada, porque los poros pequeños difunden por los bordes.`},
{nivel:'intermedio',p:'Una célula de 10 μm de radio y pared de 0,2 μm tiene 0,6 MPa de turgencia. ¿Qué esfuerzo sufre la pared, en megapascales?',calc:'0.6[MPa]*10[μm]/(0.2[μm])',r:30,u:'MPa',pista:r`$Pr/t$.`,sol:r`$\frac{0,6\cdot10}{0,2}=30\ud{MPa}$, más de lo que aguantan muchos plásticos blandos.`},
{nivel:'carrera',p:'¿Cuántos vasos de 25 μm de radio conducen lo mismo que uno de 100 μm?',calc:'(100/25)^4',r:256,u:'',pista:'Cuarta potencia.',sol:r`$4^4=256$ vasos. Juntos ocupan 16 veces más sección que el ancho.`},
{nivel:'carrera',p:'Una célula crece según Lockhart con φ = 0,2 por MPa y hora, turgencia 0,6 MPa y umbral 0,35 MPa. ¿Cuántas horas tarda en doblar su volumen?',calc:'ln(2)/(0.2[1/MPa/h]*(0.6[MPa]-0.35[MPa]))',r:13.9,u:'h',pista:'Es un crecimiento exponencial.',sol:r`El ritmo es $0,2\cdot0,25=0,05$ por hora. $\frac{0,693}{0,05}=13,9\ud{h}$.`}],
errores:[
['Creer que el tronco se alarga desde abajo','Solo crecen en altura las puntas. Una marca en la corteza no sube.'],
['Pensar que el floema solo baja','Va de donde sobra azúcar a donde falta. En primavera sube desde la raíz a los brotes.'],
['Decir que la madera está viva','La mayor parte son paredes de células muertas. Vive el cámbium, la corteza interna y algunas células de la madera joven.']],
test:[
['base','¿Qué transporta el xilema?',['Azúcar','Agua y sales','Oxígeno'],1,'El azúcar va por el floema.'],
['base','Clavas un clavo a 1 m de altura en un árbol joven. ¿Dónde estará en veinte años?',['Mucho más arriba','Un poco más abajo','A 1 m'],2,'El tronco solo engorda a esa altura.'],
['base','¿Qué hacen los estomas?',['Regulan el paso de gases','Absorben sales minerales','Fabrican madera'],0,'Entra dióxido de carbono y sale vapor.'],
['intermedio','¿Qué células conductoras están vivas?',['Los vasos del xilema','Las traqueidas','Los tubos cribosos'],2,'Una célula acompañante las mantiene.'],
['intermedio','¿Por qué se marchita una planta?',['Baja la turgencia de sus células','Se rompe la celulosa','Se para la mitosis'],0,'Sin presión, el tejido se dobla.'],
['intermedio','¿Qué tejido produce la madera nueva?',['La epidermis','El cámbium','La médula'],1,'Xilema hacia dentro y floema hacia fuera.'],
['carrera','¿Qué efecto tiene la auxina en la pared?',['La endurece con lignina','La acidifica y la ablanda','La disuelve por completo hasta que desaparece'],1,'Las expansinas trabajan a pH ácido.'],
['carrera','¿Qué riesgo tienen los vasos anchos?',['Se quedan sin savia porque conducen menos','Atraen más a los pulgones','La cavitación con heladas o sequía'],2,'Una burbuja inutiliza el vaso entero.'],
['carrera','¿Qué deciden las fibras de celulosa colocadas como aros?',['Que la célula crezca a lo largo','Que la célula sea esférica','Que la célula no crezca'],0,'Impiden que se ensanche.']],
resumen:['Las plantas tienen tejido dérmico, fundamental y vascular, y crecen desde meristemos.','El xilema es una tubería muerta con agua bajo tensión. El floema, viva, lleva azúcar a presión.','La turgencia sostiene la planta y estira la pared cuando esta cede.','El caudal de un vaso va con la cuarta potencia del radio, y el riesgo de cavitación también crece.'],
fuentes:[BIO('30.1','The Plant Body','30-1-the-plant-body'),BIO('30.2','Stems','30-2-stems'),BIO('30.5','Transport of Water and Solutes in Plants','30-5-transport-of-water-and-solutes-in-plants'),wiki('Xilema','Xilema')]
})
