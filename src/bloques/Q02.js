// Bloque Q02 · Tabla periódica
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))
// Energías de ionización (kJ/mol) y radios covalentes (pm) de Z = 1 a 36, para las gráficas del bloque.
const EI=[1312,2372,520,900,801,1087,1402,1314,1681,2081,496,738,578,787,1012,1000,1251,1521,419,590,633,659,651,653,717,762,760,737,745,906,579,762,945,941,1140,1351]
const RC=[31,28,128,96,84,76,71,66,57,58,166,141,121,111,107,105,102,106,203,176,170,160,153,139,139,132,126,124,132,122,122,120,119,120,120,116]

ampliar('Q02.01',{
minutos:45,
pregunta:'¿Cómo pudo Mendeléyev describir un elemento que nadie había visto?',
clave:r`Porque las propiedades de los elementos se repiten con regularidad. En 1869 ordenó los $63$ conocidos, dejó huecos donde el patrón lo pedía y predijo qué iría en ellos. Hoy la tabla se ordena por el **número atómico**, y la repetición se explica con las capas de electrones.`,
objetivos:['Contar cómo se llegó a la tabla actual.','Explicar qué arregló el orden por número atómico.','Predecir una propiedad por interpolación.','Deducir la longitud de los periodos a partir de los orbitales.'],
requiere:['Q01.02'],
abre:['Q02.02'],
matematicas:[
{t:'Interpolar con vecinos',p:[
r`Si una propiedad cambia de forma suave, el valor de en medio se parece a la media de los de al lado. Entre $40$ y $60$ se espera cerca de $\frac{40+60}{2}=50$. Con vecinos arriba, abajo, a izquierda y a derecha se hace la media de los cuatro.`]},
{nivel:'carrera',t:'Parte entera',p:[
r`$\lfloor x\rfloor$ es el mayor entero que no supera a $x$: $\lfloor3,5\rfloor=3$ y $\lfloor4\rfloor=4$. Sirve para escribir reglas que avanzan de dos en dos.`]}],
niveles:{
base:[
{t:'De las tríadas a la tabla',p:[
{tabla:{cab:['Año','Quién','Idea'],filas:[['1817','Döbereiner','Tríadas: el elemento de en medio tiene propiedades y masa intermedias'],['1864','Newlands','Al ordenar por masa, las propiedades se repiten cada ocho'],['1869','Mendeléyev','Tabla con huecos y predicciones'],['1870','Meyer','Gráficas de volumen atómico que suben y bajan'],['1913','Moseley','El orden es el número atómico, no la masa']]}},
r`Cloro, bromo y yodo forman una tríada. La media de las masas del cloro y el yodo es $\frac{35,45+126,90}{2}=81,2$, cerca de los $79,9$ del bromo. Era una pista, pero solo juntaba elementos de tres en tres.`,
'Mendeléyev fue más lejos. Cuando un elemento no encajaba, prefirió dejar un hueco o dudar de la masa publicada. Esa confianza en el patrón es lo que lo distinguió de los demás.']},
{t:'La prueba: el germanio',p:[
'Debajo del silicio había un hueco. Mendeléyev lo llamó ekasilicio y escribió cómo sería. En 1886 Winkler descubrió el germanio.',
{tabla:{cab:['Propiedad','Predicción (1871)','Germanio'],filas:[['Masa atómica','72','72,6'],['Densidad','5,5 g/cm³','5,32 g/cm³'],['Color','Gris oscuro','Blanco grisáceo'],['Óxido','EO_{2}, denso y difícil de fundir','GeO_{2}, densidad 4,2 y funde a 1115 °C'],['Cloruro','Líquido, hierve por debajo de 100 °C','GeCl_{4}, hierve a 84 °C']]}},
'Con el galio y el escandio acertó de forma parecida. Una teoría que solo ordena lo conocido convence poco. Una que predice lo que falta, mucho.']}],
intermedio:[
{t:'El orden correcto',p:[
r`Ordenar por masa obligaba a hacer trampas. El teluro ($127,6$) pesa más que el yodo ($126,9$), pero por su química el yodo tiene que ir después, con el cloro y el bromo. Pasa lo mismo con el argón y el potasio, y con el cobalto y el níquel.`,
r`Moseley midió en 1913 los rayos X característicos de cada elemento. La raíz cuadrada de la frecuencia crece en línea recta con un número entero, que resultó ser la carga del núcleo. El teluro es el $52$ y el yodo, el $53$. Las inversiones de masa desaparecieron. También quedó claro cuántos elementos faltaban por descubrir: el $43$, el $61$, el $72$, el $75$…`,
{nota:'Ley periódica: las propiedades de los elementos se repiten de forma periódica cuando se ordenan por su número atómico.'}]},
{t:'La tabla de hoy',p:[
'Tiene 118 elementos en 7 periodos (filas) y 18 grupos (columnas). Las dos filas de abajo, lantánidos y actínidos, irían dentro, entre los grupos 2 y 4. Se sacan para que la tabla quepa en una página.',
'Hasta el uranio (92) casi todos se encuentran en la naturaleza. Los demás se fabrican. Los cuatro últimos en recibir nombre fueron nihonio (113), moscovio (115), teneso (117) y oganesón (118), en 2016. Con ellos el séptimo periodo quedó completo.']}],
carrera:[
{t:'De dónde salen 2, 8, 18 y 32',p:[
r`Cada periodo empieza cuando se ocupa un orbital $s$ de una capa nueva y termina al completar sus $p$. Por el medio se llenan los $d$ y los $f$ que toquen según la regla $n+l$ ([[Q01.05]]).`,
{tabla:{cab:['Periodo','Subniveles que se llenan','Elementos'],filas:[['1','1s','2'],['2 y 3','ns, np','8'],['4 y 5',r`ns, (n−1)d, np`,'18'],['6 y 7',r`ns, (n−2)f, (n−1)d, np`,'32']]}},
r`Las longitudes son de la forma $2k^2$ y, salvo la primera, van por parejas:`,
{f:r`L(n)=2\left\lfloor\frac{n+2}{2}\right\rfloor^2`},
r`Las parejas aparecen porque el $4s$ se llena antes que el $3d$. Si el orden fuera el del hidrógeno, el tercer periodo tendría $18$ elementos. La fórmula predice un octavo periodo de $50$, con orbitales $5g$, aunque los efectos relativistas lo complican ([[Q02.09]]).`]},
{t:'Otras formas de dibujarla',p:[
'La tabla no tiene una forma única. La de Janet, o de escalón izquierdo, ordena las filas por n + l y coloca el helio sobre el berilio. Hay espirales y tablas en tres dimensiones. Cada una destaca una regularidad distinta.',
r`La cuestión de fondo es qué se clasifica. Si es la configuración del átomo aislado, el helio va con los $s^2$. Si es la química, con los gases nobles. El hidrógeno pierde un electrón como un alcalino y gana uno como un halógeno, y no se parece bien a ninguno. La IUPAC recomienda una tabla de $18$ columnas, pero no impone esa ni otra como la única correcta.`]}]},
formulas:[
{n:'Interpolación con cuatro vecinos',f:r`P\approx\frac{P_{\text{arriba}}+P_{\text{abajo}}+P_{\text{izq}}+P_{\text{der}}}{4}`,d:'Estimación de una propiedad que cambia con suavidad. Falla cerca de los bordes de la tabla.'},
{n:'Ley de Moseley',f:r`\sqrt\nu=a\,(Z-b)`,d:r`Para la línea Kα, $b\approx1$. Con energías, $E\approx10,2\ud{eV}\,(Z-1)^2$.`},
{n:'Longitud de un periodo',f:r`L(n)=2\left\lfloor\frac{n+2}{2}\right\rfloor^2`,d:'2, 8, 8, 18, 18, 32, 32. Consecuencia del orden de llenado.'}],
ejemplo:{t:'Predecir el germanio',p:[
r`Con masas de silicio $28,09$, estaño $118,71$, galio $69,72$ y arsénico $74,92\ud{u}$, estima la masa atómica del elemento que ocupa el hueco entre los cuatro.`,
{pasos:[
['Vecinos en vertical',r`$\frac{28,09+118,71}{2}=73,40\ud{u}$.`],
['Vecinos en horizontal',r`$\frac{69,72+74,92}{2}=72,32\ud{u}$.`],
['Media de los cuatro',r`$\frac{73,40+72,32}{2}=72,86\ud{u}$.`]]}],
fin:[r`El germanio tiene $72,63\ud{u}$: un error del $0,3\ud{\%}$. En 1871 no se conocía aún el galio, y Mendeléyev tuvo que apañarse con menos datos.`],
comprueba:[['(28.09[u]+118.71[u]+69.72[u]+74.92[u])/4',72.86,'u'],['(72.86-72.63)/72.63*100',.317,'']]},
ejercicios:[
{nivel:'base',p:'Calcio (40,08) y bario (137,33) son los extremos de una tríada. ¿Qué masa predice la regla de Döbereiner para el estroncio, en u?',calc:'(40.08[u]+137.33[u])/2',r:88.7,u:'u',pista:'La media de los extremos.',sol:r`$\frac{40,08+137,33}{2}=88,7\ud{u}$. La real es $87,62$.`},
{nivel:'base',p:'¿Cuántos elementos hay desde el hidrógeno hasta el final del cuarto periodo?',calc:'2+8+8+18',r:36,u:'',pista:'Suma las longitudes de los periodos.',sol:r`$2+8+8+18=36$. El último es el kriptón.`},
{nivel:'intermedio',p:'El punto de ebullición del H_{2}S es de −60 °C y el del H_{2}Te, de −2 °C. ¿Qué valor, en grados Celsius, se espera por interpolación para el H_{2}Se?',calc:'(-60-2)/2',r:-31,u:'',pista:'El selenio está entre el azufre y el teluro.',sol:r`$\frac{-60-2}{2}=-31$ grados. El valor medido es de $-41$. Para el agua, extrapolar da un desastre, por el enlace de hidrógeno.`},
{nivel:'intermedio',p:'¿Cuántos elementos tendría un periodo en el que se llenaran los subniveles s, p y d?',calc:'2+6+10',r:18,u:'',pista:'Un orbital s, tres p y cinco d.',sol:r`$2+6+10=18$, como en el cuarto y el quinto.`},
{nivel:'carrera',p:r`La línea Kα de un elemento está a $6,404\ud{keV}$. ¿Cuál es su número atómico según Moseley?`,calc:'1+sqrt(6.404[keV]/(0.75*13.606[eV]))',r:26,u:'',pista:r`$Z=1+\sqrt{\frac{E}{10,2\ud{eV}}}$.`,sol:r`$\sqrt{\frac{6404}{10,204}}=25,05$, y $Z=26$: hierro.`},
{nivel:'carrera',p:'¿Cuántos elementos tendría el octavo periodo si se cumpliera la regla de las longitudes?',calc:'2*5^2',r:50,u:'',pista:r`$\left\lfloor\frac{8+2}{2}\right\rfloor=5$.`,sol:r`$2\cdot5^2=50$. Se añadirían los $18$ elementos con $5g$.`}],
errores:[
['Creer que la tabla se ordena por masa','Se ordena por número atómico. El argón pesa más que el potasio y va antes.'],
['Pensar que Mendeléyev conocía los electrones','El electrón se descubrió en 1897. Él encontró la regularidad sin saber la causa.'],
['Suponer que todas las filas miden igual','Tienen 2, 8, 8, 18, 18, 32 y 32 elementos.']],
test:[
['base','¿Qué hizo Mendeléyev con los elementos que faltaban?',['Los llenó con otros elementos ya repetidos','Dejó huecos y predijo sus propiedades','No se dio cuenta de que faltaban'],1,'Acertó con el galio, el escandio y el germanio.'],
['base','¿Qué ordena la tabla actual?',['La masa atómica media','La fecha de descubrimiento','El número atómico'],2,'Lo demostró Moseley en 1913.'],
['base','¿Cuántos elementos tiene la tabla?',['118','92','103'],0,'Siete periodos completos.'],
['intermedio','¿Por qué va el teluro antes que el yodo?',['Porque pesa menos','Porque tiene menos protones','Porque se descubrió antes'],1,'52 frente a 53, aunque pese más.'],
['intermedio','¿Qué midió Moseley?',['La frecuencia de los rayos X de cada elemento','La densidad y el punto de fusión de cada metal','La carga del electrón'],0,'Su raíz cuadrada crece en línea recta con Z.'],
['intermedio','¿Por qué se dibujan aparte los lantánidos?',['Porque son radiactivos','Porque no son metales','Por comodidad de espacio'],2,'Van en el sexto periodo, después del bario.'],
['carrera','¿Por qué el tercer periodo tiene 8 elementos y no 18?',['Porque no hay más elementos','Porque el 4s se llena antes que el 3d','Porque el 3d no existe'],1,'El argón cierra el periodo con el 3p completo.'],
['carrera','En la tabla de Janet, el helio va…',['con los halógenos','fuera de la tabla','sobre el berilio'],2,r`Los dos tienen una configuración externa $s^2$.`],
['carrera','¿Qué orbitales nuevos aparecerían en un octavo periodo?',[r`Los $5g$`,r`Los $3f$`,r`Los $1p$`],0,r`$n+l=5+4=9$, después del $8s$.`]],
resumen:['Las propiedades de los elementos se repiten al ordenarlos por el número atómico.','Mendeléyev acertó porque dejó huecos y predijo lo que iría en ellos.','Moseley sustituyó la masa por la carga nuclear como criterio.','La longitud de cada periodo sale de los subniveles que se llenan en él.'],
fuentes:[['OpenStax · Química 2ed, 2.5 La tabla periódica',OS+'2-5-la-tabla-periodica'],['Wikipedia · Tabla periódica de los elementos',wiki('Tabla periódica de los elementos')],['Wikipedia · Dmitri Mendeléyev',wiki('Dmitri Mendeléyev')]]
})

ampliar('Q02.02',{
minutos:45,
pregunta:'¿Qué se puede saber de un elemento con solo mirar en qué casilla está?',
clave:r`Casi toda su configuración externa. El **periodo** dice cuál es la última capa ocupada. El **bloque** ($s$, $p$, $d$ o $f$), qué tipo de orbital se está llenando. El **grupo**, cuántos electrones de valencia hay. Y de ahí sale su química.`,
objetivos:['Localizar un elemento a partir de su número atómico.','Escribir su configuración externa mirando la tabla.','Nombrar las familias y sus rasgos.','Discutir los casos dudosos: helio, hidrógeno y grupo 3.'],
requiere:['Q01.05','Q02.01'],
abre:['Q02.03','Q02.06','Q02.07'],
matematicas:[
{t:'Contar con los gases nobles',p:[
r`Los gases nobles cierran cada periodo y tienen $Z=2$, $10$, $18$, $36$, $54$, $86$ y $118$. Para situar un elemento se le resta el gas noble anterior. Con $Z=34$: $34-18=16$. Está en la posición $16$ del cuarto periodo.`]}],
niveles:{
base:[
{t:'Filas, columnas y bloques',p:[
{figura:esquema({alto:230,titulo:'Bloques s, p, d y f de la tabla periódica',piezas:[
['trazo','M30 30h26v26h26v156h-52z',{color:'var(--c1)',relleno:'var(--c1)'}],['trazo','M342 56h156v156h-156z',{color:'var(--c2)',relleno:'var(--c2)'}],['trazo','M82 108h260v104h-260z',{color:'var(--c3)',relleno:'var(--c3)'}],['trazo','M472 30h26v26h-26z',{color:'var(--c1)',relleno:'var(--c1)'}],
['texto',56,140,'s'],['texto',212,165,'d'],['texto',420,130,'p'],['texto',485,48,'He'],['texto',212,95,'el bloque f se escribe aparte'],['texto',43,22,'1'],['texto',485,22,'18'],['texto',355,48,'13'],['texto',95,100,'3']]}),pie:'Dos columnas s, diez d y seis p. El bloque f tiene catorce y va entre las primeras del d.'},
r`El ancho de cada bloque es el número de electrones que caben: $2$ en $s$, $6$ en $p$, $10$ en $d$ y $14$ en $f$.`,
r`Para el azufre: tercer periodo, cuarta columna del bloque $p$. Su configuración externa es $3s^2\,3p^4$. En el bloque $d$ hay que restar uno a la capa: el hierro, en el cuarto periodo, llena los $3d$.`]},
{t:'Familias con nombre',p:[
{tabla:{cab:['Grupo','Nombre','Configuración externa','Rasgo'],filas:[['1','Alcalinos',r`$ns^1$`,'Metales blandos que reaccionan con el agua. Forman iones +1'],['2','Alcalinotérreos',r`$ns^2$`,'Iones +2'],['3 a 12','Metales de transición',r`$(n-1)d^x\,ns^y$`,'Duros, con varios estados de oxidación y compuestos de color'],['16','Calcógenos',r`$ns^2\,np^4$`,'Forman −2 con los metales'],['17','Halógenos',r`$ns^2\,np^5$`,'Moléculas X_{2}. Forman −1'],['18','Gases nobles',r`$ns^2\,np^6$`,'Casi no reaccionan']]}},
'El hidrógeno se coloca en el grupo 1 por su configuración, pero no es un alcalino: es un gas y un no metal.']}],
intermedio:[
{t:'Del número atómico a la casilla, y al revés',p:[
{pasos:[
['Periodo','Es el del gas noble siguiente. Para Z = 50, entre el kriptón (36) y el xenón (54): quinto periodo.'],
['Posición',r`$50-36=14$.`],
['Grupo','En los periodos 4 y 5, la posición es el grupo: el 14. Es el estaño. En los periodos 2 y 3 hay que sumar diez a partir de la tercera posición. En el 6 y el 7, restar catorce después de los lantánidos o actínidos.']]},
r`Para bajar una casilla en un grupo se suma la longitud del periodo que se recorre: $8$, $8$, $18$, $18$, $32$, $32$. En los alcalinos: $3$, $11$, $19$, $37$, $55$, $87$.`]},
{t:'Electrones de valencia',p:[
r`En los bloques $s$ y $p$ son los de la última capa: el número del grupo, o el grupo menos diez a partir del $13$. En el bloque $d$ cuentan también los $(n-1)d$, así que el manganeso, del grupo $7$, tiene siete y llega al estado +7.`,
r`En los elementos posteriores los $d$ ya no participan. El galio es $[\mathrm{Ar}]\,3d^{10}\,4s^2\,4p^1$ y su valencia es tres. Lo mismo pasa con el cinc, el cadmio y el mercurio, que tienen los $d$ completos. La IUPAC define los metales de transición como los que tienen el subnivel $d$ incompleto en el átomo o en algún ion corriente. Según eso, el grupo $12$ queda fuera.`]}],
carrera:[
{t:'El grupo 3 y otras fronteras',p:[
r`¿Qué va debajo del itrio, el lantano o el lutecio? El lantano es $[\mathrm{Xe}]\,5d^1\,6s^2$ y el lutecio, $[\mathrm{Xe}]\,4f^{14}\,5d^1\,6s^2$. Los dos encajan. Si se pone el lutecio, el bloque $f$ tiene catorce columnas, el $d$ queda sin partir y las tendencias de radio y de punto de fusión siguen mejor a las del escandio y el itrio. Un informe provisional de la IUPAC de 2021 se inclinó por el lutecio, y muchas tablas impresas siguen con el lantano o dejan el hueco.`,
r`El torio no tiene ningún electrón $5f$ en su estado fundamental, $6d^2\,7s^2$, y está en el bloque $f$. Un bloque reúne elementos por la zona donde se llena un tipo de orbital. No garantiza la configuración de cada uno.`]},
{t:'Relaciones en diagonal',p:[
r`Al bajar, los átomos crecen, y al ir a la derecha encogen. En diagonal, los dos efectos casi se compensan. El litio se parece al magnesio, el berilio al aluminio y el boro al silicio. El litio, como el magnesio, forma un nitruro al arder en aire (Li_{3}N), y su carbonato se descompone al calentarlo. El Be^{2+} y el Al^{3+} tienen hidróxidos que se disuelven tanto en ácidos como en bases.`,
r`Lo que comparten es la relación entre la carga y el radio del ion, que decide cuánto polariza a sus vecinos ([[Q02.07]]).`]},
{t:'Anomalías del segundo periodo',p:[
r`El primer elemento de cada grupo es el raro. No tiene orbitales $d$ próximos en energía, su átomo es muy pequeño y sus $2p$ no tienen ningún nodo radial: ocupan la misma zona que los $2s$, lo que favorece la hibridación y los enlaces $\pi$. Por eso el carbono y el nitrógeno forman dobles y triples enlaces con facilidad y el silicio y el fósforo prefieren enlaces sencillos. El CO_{2} es un gas y el SiO_{2}, un mineral.`]}]},
formulas:[
{n:'Posición en el periodo',f:r`x=Z-Z_{\text{gas noble anterior}}`,d:'En los periodos 4 y 5 coincide con el grupo.'},
{n:'Electrones de valencia, bloques s y p',f:r`v=G\ (G\le2),\qquad v=G-10\ (G\ge13)`,d:r`$G$ es el número del grupo. El helio es una excepción, con dos.`},
{n:'Configuración externa del bloque d',f:r`(n-1)d^{\,G-2}\,ns^2`,d:r`$G$ entre $3$ y $12$. No se cumple en el cromo, el cobre y otros.`}],
ejemplo:{t:'¿Quién es el elemento 82?',p:[
r`Sitúa el elemento de $Z=82$ en la tabla y escribe su configuración.`,
{pasos:[
['Periodo','Entre el xenón (54) y el radón (86): sexto.'],
['Posición',r`$82-54=28$. Tras los dos $6s$ vienen catorce $4f$ y diez $5d$: suman $26$. Quedan dos en $6p$.`],
['Grupo',r`Dos electrones $p$: grupo $12+2=14$. Está bajo el estaño.`],
['Configuración',r`$[\mathrm{Xe}]\,4f^{14}\,5d^{10}\,6s^2\,6p^2$: plomo.`]]}],
fin:[r`Comprobación: $54+14+10+2+2=82$. Valencia cuatro, pero su estado más estable es el $+2$, por el efecto del par inerte ([[Q02.07]]).`],
comprueba:[['54+14+10+2+2',82,''],['82-54-2-14-10',2,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos electrones de valencia tiene un elemento del grupo 15?',calc:'15-10',r:5,u:'',pista:r`$G-10$.`,sol:r`$15-10=5$: $ns^2\,np^3$.`},
{nivel:'base',p:'El calcio tiene Z = 20. ¿Qué número atómico tiene el elemento que está justo debajo?',calc:'20+18',r:38,u:'',pista:'De un periodo al siguiente, en esa zona, hay 18 elementos.',sol:r`$20+18=38$: estroncio.`},
{nivel:'intermedio',p:'¿Qué número atómico tiene el elemento del grupo 16 y el quinto periodo?',calc:'36+16',r:52,u:'',pista:'En ese periodo, la posición es el grupo.',sol:r`$36+16=52$: teluro.`},
{nivel:'intermedio',p:'¿Cuántos electrones d tiene el ion M^{2+} de un metal del grupo 9?',calc:'9-2',r:7,u:'',pista:'Un catión de transición pierde primero los s.',sol:r`Nueve electrones de valencia menos dos: $9-2=7$. Es el caso del Co^{2+}, $d^7$.`},
{nivel:'carrera',p:r`Si se descubriera el elemento situado debajo del radio ($Z=88$), ¿qué número atómico tendría?`,calc:'88+32',r:120,u:'',pista:'El séptimo periodo tiene 32 elementos.',sol:r`$88+32=120$. Todavía no se ha conseguido.`},
{nivel:'carrera',p:'¿Cuántos elementos hay en el bloque p de la tabla actual? El helio no se cuenta.',calc:'6*6',r:36,u:'',pista:'Desde el segundo periodo hasta el séptimo.',sol:r`Seis columnas por seis periodos: $36$.`}],
errores:[
['Escribir 4d para el hierro',r`El hierro está en el cuarto periodo, pero llena los $3d$. En el bloque $d$ se resta uno y en el $f$, dos.`],
['Meter el hidrógeno entre los metales alcalinos','Comparte la configuración, pero no la química.'],
['Contar los d completos como valencia','En el galio o el arsénico ya no participan.']],
test:[
['base','¿Qué comparten los elementos de un mismo grupo?',['El número de capas','La configuración externa','La masa'],1,'De ahí su química parecida.'],
['base','¿En qué bloque está el cobre?',['En el d','En el s','En el p'],0,'Grupo 11.'],
['base','¿Cómo se llaman los elementos del grupo 17?',['Alcalinos','Calcógenos','Halógenos'],2,'Flúor, cloro, bromo, yodo…'],
['intermedio',r`Un átomo termina en $4s^2\,4p^3$. ¿Dónde está?`,['Periodo 4, grupo 15','Periodo 3, grupo 5','Periodo 4, grupo 5'],0,'Es el arsénico.'],
['intermedio','¿Qué elemento no es de transición según la IUPAC?',['El hierro','El cobre','El cinc'],2,r`Tiene $3d^{10}$ en el átomo y en el ion.`],
['intermedio','¿Cuántas columnas tiene el bloque f?',['10','14','6'],1,'Siete orbitales por dos electrones.'],
['carrera','¿A quién se parece más el litio en su química?',['Al berilio','Al magnesio','Al cesio'],1,'Es la relación en diagonal.'],
['carrera','¿Por qué el silicio no forma con facilidad dobles enlaces?',['Porque es un metal de transición con orbitales d','Porque no tiene electrones p','Porque sus orbitales p se solapan mal de lado'],2,'El átomo es grande y los enlaces son largos.'],
['carrera',r`El torio no tiene electrones $5f$ en su estado fundamental. ¿Qué indica?`,['Que un bloque no fija cada configuración','Que está mal colocado','Que no es un metal'],0,'El bloque señala una zona de llenado.']],
resumen:['El periodo indica la capa externa y el bloque, el orbital que se llena.','El grupo da los electrones de valencia y con ellos la química.',r`En el bloque $d$ se llena la capa anterior y en el $f$, la de dos antes.`,'El segundo periodo es especial, y hay parecidos en diagonal.'],
fuentes:[['OpenStax · Química 2ed, 2.5 La tabla periódica',OS+'2-5-la-tabla-periodica'],['OpenStax · Química 2ed, 6.4 Estructura electrónica de los átomos',OS+'6-4-estructura-electronica-de-los-atomos-configuraciones-de-electrones'],['OpenStax · Química 2ed, 18.1 Periodicidad',OS+'18-1-periodicidad']]
})

ampliar('Q02.03',{
minutos:50,
pregunta:'¿Por qué el ion sodio es la mitad de grande que el átomo de sodio?',
clave:r`Porque ha perdido su última capa entera. El tamaño de un átomo lo decide un tira y afloja: cuántas **capas** tiene y cuánta **carga efectiva** nota la de fuera. Los cationes encogen, los aniones crecen y los radios aumentan hacia abajo y hacia la izquierda.`,
objetivos:['Predecir qué átomo o ion es mayor.','Obtener radios a partir de distancias entre núcleos.','Calcular radios metálicos con la celda unidad.','Repartir una distancia iónica y corregir por la electronegatividad.'],
requiere:['Q01.06','Q02.02'],
abre:['Q02.04','Q03.02','Q04.05'],
matematicas:[
{t:'Repartir una distancia',p:[
r`Un átomo no tiene borde, así que se mide la distancia entre dos núcleos y se reparte. Si son iguales, a medias: en el Cl_{2} hay $199\ud{pm}$ y el radio es $99,5$. Si no lo son, se resta el radio conocido.`]},
{nivel:'intermedio',t:'Diagonales de un cubo',p:[
r`En un cubo de lado $a$, la diagonal de una cara mide $a\sqrt2$ y la del cubo, $a\sqrt3$. Salen de aplicar el teorema de Pitágoras una y dos veces.`]}],
niveles:{
base:[
{t:'Qué se entiende por radio',p:[
{tabla:{cab:['Radio','Cómo se obtiene','Ejemplo'],filas:[['Covalente','Mitad de la distancia en un enlace sencillo','Cl: 102 pm'],['Metálico','Mitad de la distancia entre vecinos en el metal','Cu: 128 pm'],['Iónico','Reparto de la distancia entre un catión y un anión','Na^{+}: 102 pm'],['De Van der Waals','Mitad de la distancia entre átomos que se tocan sin enlazarse','Cl: 175 pm']]}},
'No se pueden mezclar. El mismo cloro mide 102 o 175 pm según se pregunte por el enlace o por el contacto. Los valores de una tabla son medias de muchos compuestos y varían un poco de una fuente a otra.']},
{t:'Tendencias en la tabla',p:[
{figura:grafica({x:[0,37],y:[0,220],ejeX:'número atómico, Z',ejeY:'radio covalente (pm)',titulo:'Radio covalente de los elementos 1 a 36',series:[{puntos:RC.map((v,i)=>[i+1,v])}],marcas:[[3,'Li'],[11,'Na'],[19,'K'],[9,'F'],[17,'Cl'],[35,'Br']].map(([Z,t])=>({x:Z,y:RC[Z-1],texto:t}))}),pie:'Radios de Cordero y otros (2008). Cada periodo empieza con un pico y baja.'},
{lista:['**Hacia abajo crece**, porque se añade una capa.','**Hacia la derecha baja**, porque la carga efectiva aumenta y tira de los electrones.']},
'En los metales de transición casi no cambia: los electrones que entran van a una capa interna y tapan la carga que se añade.']}],
intermedio:[
{t:'Iones',p:[
'Un catión es menor que su átomo. Pierde electrones, a menudo la capa externa entera, y los que quedan se repelen menos. Un anión es mayor: el mismo núcleo tiene que sujetar más electrones.',
{tabla:{cab:['Ion','O^{2−}','F^{−}','Na^{+}','Mg^{2+}','Al^{3+}'],filas:[['Protones','8','9','11','12','13'],['Electrones','10','10','10','10','10'],['Radio (pm)','140','133','102','72','54']]}},
r`Es una serie **isoelectrónica**: todos tienen diez electrones. Manda el número de protones. Los radios son de Shannon, para iones rodeados por seis vecinos. Con más vecinos, el ion mide algo más.`]},
{t:'Radios a partir de un cristal',p:[
r`Los rayos X dan el lado $a$ de la celda unidad con mucha precisión ([[Q04.05]]). En una red cúbica centrada en las caras, los átomos se tocan a lo largo de la diagonal de la cara. En una centrada en el cuerpo, a lo largo de la del cubo:`,
{f:r`4r=a\sqrt2\ \text{(caras)},\qquad 4r=a\sqrt3\ \text{(cuerpo)}`},
r`El cobre, centrado en las caras, tiene $a=361,5\ud{pm}$ y $r=127,8\ud{pm}$.`,
r`En la sal, la arista es dos veces la suma de los radios: $a=564\ud{pm}$, y $r_++r_-=282\ud{pm}$. Con $102$ y $181$ salen $283$.`]}],
carrera:[
{t:'Cómo repartir entre dos iones distintos',p:[
r`La difracción da la suma y no cada radio. Pauling usó parejas isoelectrónicas. En el KCl los dos iones tienen los $18$ electrones del argón, y supuso que sus radios son inversamente proporcionales a la carga efectiva:`,
{f:r`\frac{r_+}{r_-}=\frac{Z_--\sigma}{Z_+-\sigma}`},
r`Con $\sigma=11,25$ para la configuración del argón, la carga efectiva es $5,75$ para el Cl^{−} y $7,75$ para el K^{+}. De los $314\ud{pm}$, $180$ son del cloruro y $134$ del potasio.`,
r`Los mapas de densidad electrónica dan otra respuesta. Si el corte se pone en el mínimo de densidad entre los núcleos, los cationes salen unos $14\ud{pm}$ mayores y los aniones, otro tanto menores. Son los radios de cristal. Las dos escalas predicen bien las distancias siempre que no se mezclen.`]},
{t:'Correcciones al radio covalente',p:[
r`La suma de radios covalentes falla si los átomos tienen electronegatividades muy distintas. El enlace es más corto. Una corrección clásica es la de Schomaker y Stevenson:`,
{f:r`d_{AB}=r_A+r_B-9\,|\chi_A-\chi_B|\quad(\text{pm})`},
r`Para el Si–F, $111+57=168$ y se miden $156$. La corrección da $149$: se pasa. La polaridad acorta el enlace, pero no es el único efecto. El orden de enlace importa más: C–C, C=C y C≡C miden $154$, $134$ y $120\ud{pm}$.`]},
{t:'Contracciones',p:[
r`Hay dos sitios donde el radio no crece como se espera al bajar. El galio ($122\ud{pm}$) es casi igual que el aluminio ($121$), porque entre ellos se han llenado los $3d$, que apantallan mal. Y el hafnio ($175$) es igual que el circonio ($175$), por la **contracción lantánida** ([[Q01.06]]). A esa se suma, en los elementos pesados, la contracción relativista de los orbitales $s$ ([[Q02.09]]).`,
r`Consecuencia: los metales de la tercera serie de transición tienen casi el tamaño de los de la segunda y el doble de masa. El osmio y el iridio, con más de $22\ud{g/cm^3}$, son los más densos.`]}]},
formulas:[
{n:'Radio en una red centrada en las caras',f:r`r=\frac{a\sqrt2}{4}`,d:r`$a$ es la arista de la celda. Cu, Ag, Au, Al, Ni.`},
{n:'Radio en una red centrada en el cuerpo',f:r`r=\frac{a\sqrt3}{4}`,d:'Fe, Na, W, Cr.'},
{n:'Distancia entre iones',f:r`d=r_++r_-`,d:'Con radios de la misma escala y del mismo número de vecinos.'},
{n:'Reparto de Pauling',f:r`\frac{r_+}{r_-}=\frac{Z_--\sigma}{Z_+-\sigma}`,d:r`Solo para dos iones isoelectrónicos. $\sigma$ es $4,15$ con la configuración del neón y $11,25$ con la del argón.`}],
ejemplo:{t:'Los radios del Na^{+} y el F^{−}',p:[
r`En el NaF, el catión y el anión están a $231\ud{pm}$. Los dos tienen diez electrones, con $\sigma=4,15$. Calcula sus radios con el método de Pauling.`,
{pasos:[
['Cargas efectivas',r`F^{−}: $9-4,15=4,85$. Na^{+}: $11-4,15=6,85$.`],
['Proporción',r`Los radios van al revés: $\frac{r_+}{r_-}=\frac{4,85}{6,85}=0,708$.`],
['Repartir',r`$r_+=231\cdot\frac{4,85}{4,85+6,85}=95,8\ud{pm}$ y $r_-=135,2\ud{pm}$.`]]}],
fin:[r`Pauling publicó $95$ y $136\ud{pm}$. La escala de Shannon da $102$ y $133$. La suma apenas cambia, y es lo único que se mide directamente.`],
comprueba:[['231[pm]*4.85/(4.85+6.85)',95.8,'pm'],['231[pm]*6.85/(4.85+6.85)',135.2,'pm'],['361.5[pm]*sqrt(2)/4',127.8,'pm'],['314[pm]*5.75/13.5',133.7,'pm']]},
ejercicios:[
{nivel:'base',p:'En la molécula de Br_{2} los núcleos están a 228 pm. ¿Qué radio covalente tiene el bromo?',calc:'228[pm]/2',r:114,u:'pm',pista:'Los dos átomos son iguales.',sol:r`$\frac{228}{2}=114\ud{pm}$.`},
{nivel:'base',p:'Estima la longitud del enlace C–Cl con radios covalentes de 76 pm (C) y 102 pm (Cl).',calc:'76[pm]+102[pm]',r:178,u:'pm',pista:'Suma los radios.',sol:r`$76+102=178\ud{pm}$. En el clorometano se miden $178\ud{pm}$.`},
{nivel:'intermedio',p:'El hierro cristaliza en una red centrada en el cuerpo con a = 286,65 pm. ¿Qué radio metálico tiene?',calc:'286.65[pm]*sqrt(3)/4',r:124.1,u:'pm',pista:'Los átomos se tocan en la diagonal del cubo.',sol:r`$\frac{286,65\cdot1,732}{4}=124,1\ud{pm}$.`},
{nivel:'intermedio',p:'El MgO tiene la estructura de la sal, con una arista de 421,2 pm. Si el O^{2−} mide 140 pm, ¿cuánto mide el Mg^{2+}?',calc:'421.2[pm]/2-140[pm]',r:70.6,u:'pm',pista:'La arista contiene dos veces la suma de los radios.',sol:r`$210,6-140=70,6\ud{pm}$. En las tablas aparecen $72$.`},
{nivel:'carrera',p:r`En el KCl los iones están a $314\ud{pm}$. Con $\sigma=11,25$, ¿qué radio, en picómetros, corresponde al Cl^{−}?`,calc:'314[pm]*7.75/(5.75+7.75)',r:180.3,u:'pm',pista:'El radio del anión es proporcional a la carga efectiva del catión.',sol:r`$314\cdot\frac{7,75}{13,5}=180,3\ud{pm}$.`},
{nivel:'carrera',p:r`Estima con la corrección de Schomaker y Stevenson el enlace H–Cl. Radios: $31$ y $102\ud{pm}$. Electronegatividades: $2,20$ y $3,16$.`,calc:'31[pm]+102[pm]-9[pm]*(3.16-2.20)',r:124.4,u:'pm',pista:r`$r_A+r_B-9\,\Delta\chi$.`,sol:r`$133-8,6=124,4\ud{pm}$. Se miden $127,5$.`}],
errores:[
['Pensar que más electrones es siempre más grande','En un mismo periodo ocurre lo contrario, porque también hay más protones.'],
['Comparar un radio covalente con uno iónico','Miden cosas distintas. El Na covalente (166 pm) y el Na^{+} (102 pm) salen de escalas diferentes.'],
['Ordenar iones isoelectrónicos por su carga y al revés','Con los mismos electrones, el de más protones es el menor: Al^{3+} < Mg^{2+} < Na^{+} < F^{−} < O^{2−}.']],
test:[
['base','¿Qué átomo es mayor?',['El potasio','El calcio','El sodio'],0,'Está más abajo y más a la izquierda.'],
['base','Al formar un anión, el átomo…',['encoge','no cambia','crece'],2,'Más electrones para el mismo núcleo.'],
['base','¿Cómo cambia el radio de izquierda a derecha en un periodo?',['Aumenta','Disminuye','Va en zigzag'],1,'Sube la carga efectiva.'],
['intermedio','¿Cuál es el menor?',['K^{+}','Cl^{−}','Ca^{2+}'],2,'Son isoelectrónicos y el calcio tiene más protones.'],
['intermedio','En una red centrada en las caras, los átomos se tocan a lo largo de…',['la arista','la diagonal de la cara','la diagonal del cubo'],1,r`$4r=a\sqrt2$.`],
['intermedio','¿Por qué cambian poco los radios del V al Cu?',['Porque los electrones entran en una capa interna','Porque todos tienen la misma carga en el núcleo','Porque son gases'],0,r`Los $3d$ compensan casi toda la carga que se añade.`],
['carrera','¿Qué mide la difracción de rayos X en un cristal iónico?',['El radio del catión','La electronegatividad','La suma de los radios'],2,'Repartirla exige un criterio.'],
['carrera','¿Por qué el galio no es mayor que el aluminio?',['Por los electrones 3d','Por los electrones 4f','Por la relatividad'],0,'Apantallan mal la carga nuclear.'],
['carrera','Un enlace entre átomos muy distintos en electronegatividad suele ser…',['más largo que la suma de radios','más corto que la suma de radios','imposible'],1,'La parte iónica lo refuerza.']],
resumen:['El radio crece hacia abajo y disminuye hacia la derecha.','Los cationes son menores que sus átomos, y los aniones, mayores.','En una serie isoelectrónica manda el número de protones.','Los radios salen de repartir distancias medidas, y cada escala tiene su criterio.'],
fuentes:[['OpenStax · Química 2ed, 6.5 Variaciones periódicas de las propiedades de los elementos',OS+'6-5-variaciones-periodicas-de-las-propiedades-de-los-elementos'],['Wikipedia · Radio atómico',wiki('Radio atómico')],['Wikipedia · Radio iónico',wiki('Radio iónico')]]
})

ampliar('Q02.04',{
minutos:50,
pregunta:'¿Por qué nunca se ha visto un compuesto con Na^{2+}?',
clave:r`Porque el primer electrón del sodio cuesta $496\ud{kJ/mol}$ y el segundo, $4562$. El segundo ya es de una capa interna. La **energía de ionización** mide lo que cuesta arrancar un electrón, y sus saltos delatan dónde acaba la valencia.`,
objetivos:['Definir las energías de ionización sucesivas.','Explicar la tendencia y sus dos excepciones por periodo.','Deducir el grupo de un elemento a partir de los saltos.','Relacionar la ionización con la luz, la temperatura y la serie isoelectrónica.'],
requiere:['Q01.06','Q02.03'],
abre:['Q02.05','Q03.02'],
matematicas:[
{t:'Buscar un salto',p:[
r`En una lista que crece, el salto se ve con cocientes. En $578$, $1817$, $2745$, $11\,577$ los cocientes son $3,1$, $1,5$ y $4,2$. El mayor está entre el tercero y el cuarto.`]},
{nivel:'carrera',t:'Extrapolar una recta',p:[
r`Si tres puntos con abscisas seguidas están casi en línea, el siguiente se estima sumando otra vez la última diferencia: $y_4\approx y_3+(y_3-y_2)=2y_3-y_2$.`]}],
niveles:{
base:[
{t:'Qué es y cómo varía',p:[
r`Es la energía mínima para arrancar un electrón a un átomo aislado, en estado gaseoso y en su nivel fundamental:`,
{f:r`\mathrm{X(g)\rightarrow X^+(g)+e^-}\qquad E_{i,1}>0`},
{figura:grafica({x:[0,37],y:[0,2600],ejeX:'número atómico, Z',ejeY:'primera ionización (kJ/mol)',titulo:'Primera energía de ionización de los elementos 1 a 36',series:[{puntos:EI.map((v,i)=>[i+1,v])}],marcas:[[2,'He'],[10,'Ne'],[18,'Ar'],[36,'Kr'],[3,'Li'],[11,'Na'],[19,'K']].map(([Z,t])=>({x:Z,y:EI[Z-1],texto:t}))}),pie:'Los gases nobles están en las cimas y los alcalinos, en los valles.'},
'Hacia la derecha sube, porque la carga efectiva es mayor y el átomo, más pequeño. Hacia abajo baja, porque el electrón externo está más lejos. Los metales ionizan con poca energía. Los no metales, con mucha.']},
{t:'Uno detrás de otro',p:[
'Se puede seguir arrancando electrones hasta dejar solo el núcleo. Cada uno cuesta más que el anterior, porque se separa de un ion cada vez más positivo.',
{tabla:{cab:['kJ/mol','1.ª','2.ª','3.ª','4.ª'],filas:[['Na','496','4 562','6 910','9 543'],['Mg','738','1 451','7 733','10 543'],['Al','578','1 817','2 745','11 577']]}},
'El salto grande señala que se ha entrado en una capa interna. El sodio pierde uno, el magnesio dos y el aluminio tres. Por eso forman Na^{+}, Mg^{2+} y Al^{3+}.']}],
intermedio:[
{t:'Dos bajadas que se repiten',p:[
{lista:[r`**Del grupo 2 al 13.** El boro ($801$) ioniza con menos energía que el berilio ($900$). Pierde un electrón $2p$, menos penetrante y más alto en energía que el $2s$.`,r`**Del grupo 15 al 16.** El oxígeno ($1314$) está por debajo del nitrógeno ($1402$). En $2p^4$ hay dos electrones emparejados en un orbital, que se repelen, y al perder uno queda el $2p^3$ con todos los espines paralelos.`]},
'Son diferencias de menos del 15 %, pero se explican sin inventar nada: basta con mirar de qué orbital sale el electrón. En el cuarto periodo pasa igual entre el calcio y el galio. Entre el arsénico y el selenio la bajada es muy pequeña, porque los orbitales son mayores y la repulsión se nota menos.']},
{t:'Con luz',p:[
r`Un fotón puede ionizar si su energía alcanza la de ionización. La longitud de onda máxima es`,
{f:r`\lambda_{\text{máx}}=\frac{hcN_A}{E_i}=\frac{119\,627}{E_i}\ud{nm}`},
r`con $E_i$ en $\mathrm{kJ/mol}$. El cesio, con $376$, ioniza por debajo de $318\ud{nm}$, ultravioleta próximo. El hidrógeno necesita menos de $91\ud{nm}$, que el aire absorbe por completo. Se habla de **radiación ionizante** cuando los fotones superan unos $10$ o $12\ud{eV}$, lo que hace falta para las moléculas de un ser vivo.`]}],
carrera:[
{t:'Series isoelectrónicas',p:[
r`Para iones con los mismos electrones, la fórmula de un electrón con apantallamiento, $E_i\approx13,6\left(\frac{Z-\sigma}{n^*}\right)^2$, predice que $\sqrt{E_i}$ crece en línea recta con $Z$. En la serie de once electrones (en eV):`,
{tabla:{cab:['Ion','Na','Mg^{+}','Al^{2+}','Si^{3+}'],filas:[[r`$E_i$`,'5,139','15,035','28,448','45,142'],[r`$\sqrt{E_i}$`,'2,267','3,878','5,334','6,719']]}},
r`Las diferencias, $1,61$, $1,46$ y $1,39$, no son iguales, pero cambian con suavidad. Así se han detectado valores mal medidos y se han estimado otros. Es la misma idea que la ley de Moseley, aplicada a los electrones de fuera en lugar de a los de dentro.`]},
{t:'Energía total de un átomo',p:[
r`La suma de todas las energías de ionización es la energía total del átomo cambiada de signo. Para el helio, $24,587+54,418=79,005\ud{eV}$. Es el número que un cálculo cuántico tiene que reproducir ([[Q01.06]]).`,
r`La última ionización de cualquier átomo sale exacta con Bohr, porque solo queda un electrón: $13,6\,Z^2\ud{eV}$, con una pequeña corrección relativista.`]},
{t:'Ionización por temperatura',p:[
r`En un gas caliente los choques ionizan. La ecuación de Saha da el equilibrio:`,
{f:r`\frac{n_+n_e}{n_0}=\frac{2g_+}{g_0}\left(\frac{2\pi m_ek_BT}{h^2}\right)^{3/2}e^{-E_i/k_BT}`},
r`La exponencial no lo decide todo. El factor de la izquierda, enorme, cuenta los estados libres del electrón. Por eso el hidrógeno de una estrella ya está medio ionizado a unos $10\,000\ud{K}$, cuando $k_BT$ es solo $0,86\ud{eV}$, unas quince veces menos que $13,6$. En los análisis por plasma, los elementos que ionizan con facilidad, como el sodio, molestan: llenan el gas de electrones y desplazan el equilibrio de los demás ([[Q11.09]]).`]}]},
formulas:[
{n:'Primera energía de ionización',f:r`\mathrm{X(g)\rightarrow X^+(g)+e^-}`,d:r`Siempre positiva. En $\mathrm{kJ/mol}$ o en eV: $1\ud{eV}\equiv96,49\ud{kJ/mol}$.`},
{n:'Energía para formar un catión',f:r`E(\mathrm{X^{z+}})=\sum_{k=1}^{z}E_{i,k}`,d:'Se suman todas las ionizaciones hasta la carga que se quiera.'},
{n:'Longitud de onda máxima',f:r`\lambda_{\text{máx}}=\frac{hcN_A}{E_i}`,d:r`$hcN_A=0,119627\ud{J\,m/mol}$.`},
{n:'Última ionización',f:r`E_{i,Z}=13,6\ud{eV}\cdot Z^2`,d:'Ion con un solo electrón.'}],
ejemplo:{t:'Identificar un elemento por sus saltos',p:[
r`Un elemento del tercer periodo tiene energías de ionización de $787$, $1577$, $3232$, $4356$, $16\,091$ y $19\,805\ud{kJ/mol}$. ¿Cuál es? ¿Cuánto cuesta formar su catión $4+$?`,
{pasos:[
['Cocientes',r`$2,0$, $2,0$, $1,3$, $3,7$ y $1,2$. El salto está entre la cuarta y la quinta.`],
['Grupo','Tiene cuatro electrones de valencia: grupo 14.'],
['Elemento','En el tercer periodo, el silicio.'],
['Energía',r`$787+1577+3232+4356=9952\ud{kJ/mol}$.`]]}],
fin:[r`Son unos $103\ud{eV}$ por átomo. Ningún enlace devuelve tanto, y por eso no hay iones Si^{4+} aislados en los compuestos: el silicio comparte electrones.`],
comprueba:[['787[kJ/mol]+1577[kJ/mol]+3232[kJ/mol]+4356[kJ/mol]',9952,'kJ/mol'],['16091/4356',3.69,''],['9952[kJ/mol]/(6.022e23[1/mol])',103.1,'eV']]},
ejercicios:[
{nivel:'base',p:'¿Cuánta energía cuesta pasar un mol de magnesio gaseoso a Mg^{2+}? Las dos primeras ionizaciones son 738 y 1451 kJ/mol.',calc:'738[kJ/mol]+1451[kJ/mol]',r:2189,u:'kJ/mol',pista:'Suma las dos.',sol:r`$738+1451=2189\ud{kJ/mol}$.`},
{nivel:'base',p:'Las cuatro primeras ionizaciones de un elemento son 590, 1145, 4912 y 6491 kJ/mol. ¿Cuántos electrones de valencia tiene?',calc:'2',r:2,u:'',pista:'Busca el salto.',sol:r`El salto está entre la segunda y la tercera, así que tiene $2$. Es el calcio.`},
{nivel:'intermedio',p:'¿Cuál es la longitud de onda máxima que ioniza átomos de sodio (495,8 kJ/mol)?',calc:'6.626e-34[J*s]*2.998e8[m/s]*6.022e23[1/mol]/(495.8[kJ/mol])',r:241,u:'nm',pista:r`$\lambda=\frac{119\,627}{E_i}$.`,sol:r`$\frac{119\,627}{495,8}=241\ud{nm}$, ultravioleta.`},
{nivel:'intermedio',p:'¿Cuánta energía, en kilojulios, hace falta para ionizar 1,00 g de cesio gaseoso (132,9 g/mol; 375,7 kJ/mol)?',calc:'1[g]/(132.9[g/mol])*375.7[kJ/mol]',r:2.83,u:'kJ',pista:'Pasa los gramos a moles.',sol:r`$\frac{1,00}{132,9}\cdot375,7=2,83\ud{kJ}$.`},
{nivel:'carrera',p:'¿Qué energía, en electronvoltios, cuesta arrancar el último electrón del litio?',calc:'13.606[eV]*3^2',r:122.5,u:'eV',pista:'El Li^{2+} tiene un solo electrón.',sol:r`$13,606\cdot9=122,5\ud{eV}$.`},
{nivel:'carrera',p:r`Estima la ionización del Si^{3+} extrapolando $\sqrt{E_i}$ desde Mg^{+} ($15,035\ud{eV}$) y Al^{2+} ($28,448\ud{eV}$).`,calc:'(2*sqrt(28.448[eV])-sqrt(15.035[eV]))^2',r:46.1,u:'eV',pista:r`$\sqrt{E_4}\approx2\sqrt{E_3}-\sqrt{E_2}$.`,sol:r`$(2\cdot5,334-3,878)^2=6,790^2=46,1\ud{eV}$. El valor medido es $45,1$: un $2\ud{\%}$ de error.`}],
errores:[
['Olvidar que el átomo está en estado gaseoso','Arrancar un electrón a un metal sólido cuesta menos. Esa energía es otra, la función de trabajo.'],
['Pensar que los alcalinos sueltan energía al ionizarse','También cuesta. Los compuestos iónicos se forman porque la red cristalina devuelve más de lo que se gastó.'],
['Comparar la segunda ionización del Na con la del Mg sin mirar capas','La del sodio es mayor, porque ya es de una capa interna.']],
test:[
['base','¿Qué elemento ioniza con menos energía?',['El litio','El cesio','El flúor'],1,'Está abajo y a la izquierda.'],
['base','La segunda energía de ionización es siempre…',['menor que la primera','igual a la primera','mayor que la primera'],2,'Se arranca de un ion positivo.'],
['base','¿Qué indica un salto grande entre ionizaciones?',['Que se entra en una capa interna','Que el átomo es radiactivo','Que cambia el elemento'],0,'Así se cuentan los electrones de valencia.'],
['intermedio','¿Por qué el oxígeno ioniza con menos energía que el nitrógeno?',['Porque es un átomo más grande','Porque tiene un par en un orbital p','Porque tiene menos protones'],1,'Alivia repulsión y deja un subnivel semilleno.'],
['intermedio','¿Por qué el boro ioniza con menos energía que el berilio?',['Porque el electrón que sale es 2p','Porque tiene menos carga','Porque es un gas'],0,'Está más alto en energía que el 2s.'],
['intermedio','¿Qué luz ioniza con más facilidad?',['La roja','La infrarroja','La ultravioleta lejana'],2,'Sus fotones llevan más energía.'],
['carrera',r`En una serie isoelectrónica, ¿qué crece casi en línea recta con $Z$?`,[r`$E_i$`,r`$\frac{1}{E_i}$`,r`$\sqrt{E_i}$`],2,'Como en la ley de Moseley.'],
['carrera','¿Qué representa la suma de todas las ionizaciones de un átomo?',['Su energía total, cambiada de signo','Su afinidad electrónica multiplicada por Z','Su masa'],0,'Es lo que cuesta separarlo en núcleo y electrones quietos.'],
['carrera','¿Por qué el hidrógeno se ioniza a unos 10 000 K, si kT es mucho menor que 13,6 eV?',['Porque los fotones son rojos','Porque hay muchísimos estados libres para el electrón','Porque la molécula ya estaba rota de antes, sin necesidad de energía'],1,'Es el factor que acompaña a la exponencial en la ecuación de Saha.']],
resumen:['La energía de ionización sube hacia la derecha y baja hacia abajo.','Hay dos bajadas por periodo: al empezar los p y al emparejar el primero.','El salto entre ionizaciones sucesivas dice cuántos electrones de valencia hay.','Con la misma configuración, la raíz de la energía crece casi en línea recta con Z.'],
fuentes:[['OpenStax · Química 2ed, 6.5 Variaciones periódicas de las propiedades de los elementos',OS+'6-5-variaciones-periodicas-de-las-propiedades-de-los-elementos'],['Wikipedia · Energía de ionización',wiki('Energía de ionización')],['NIST · Base de datos de espectros atómicos: energías de ionización','https://physics.nist.gov/PhysRefData/ASD/ionEnergy.html']]
})

ampliar('Q02.05',{
minutos:55,
pregunta:'El cloro atrapa electrones con más energía que el flúor. ¿Por qué se dice que el flúor es el más electronegativo?',
clave:r`Porque son cosas distintas. La **afinidad electrónica** es la energía que se suelta cuando un átomo aislado gana un electrón, y se mide. La **electronegatividad** es la tendencia a atraer los electrones de un enlace. No es una energía ni se mide directamente: se calcula, y hay varias escalas.`,
objetivos:['Distinguir afinidad electrónica y electronegatividad.','Usar la diferencia de electronegatividad para juzgar un enlace.','Calcular electronegatividades de Pauling, Mulliken y Allred-Rochow.','Relacionarla con la dureza química.'],
requiere:['Q02.04'],
abre:['Q02.07','Q03.02','Q03.05'],
matematicas:[
{t:'Cuidado con el signo',p:[
r`Aquí la afinidad electrónica se da positiva si se **libera** energía. La entalpía del proceso tiene el signo contrario: para el cloro, $A=349\ud{kJ/mol}$ y $\Delta H=-349\ud{kJ/mol}$. Hay libros que llaman afinidad a la entalpía. Mira siempre qué criterio usan.`]},
{nivel:'intermedio',t:'Media geométrica y aritmética',p:[
r`La aritmética de $a$ y $b$ es $\frac{a+b}{2}$ y la geométrica, $\sqrt{ab}$. La segunda nunca es mayor. Pauling probó con las dos para estimar cuánto debería valer un enlace sin polaridad.`]}],
niveles:{
base:[
{t:'Afinidad electrónica',p:[
{f:r`\mathrm{X(g)+e^-\rightarrow X^-(g)}\qquad\Delta H=-A`},
{tabla:{cab:['Elemento','F','Cl','Br','I','O','S','C','N','Na','He'],filas:[['A (kJ/mol)','328','349','325','295','141','200','122','≈ 0','53','< 0']]}},
'Los halógenos son los que más energía sueltan, porque con un electrón completan la capa. Los gases nobles no aceptan ninguno: tendría que ir a una capa nueva. El nitrógeno tampoco, porque obligaría a emparejar en un subnivel semilleno.',
'El flúor debería ganar al cloro y no lo hace. Es tan pequeño que el electrón que llega se encuentra muy cerca de los otros nueve, y la repulsión se come parte de la ganancia. Pasa lo mismo con el oxígeno y el azufre.']},
{t:'Electronegatividad',p:[
r`En un enlace, los electrones compartidos no siempre se reparten por igual. La **electronegatividad**, $\chi$, compara la fuerza con que cada átomo tira de ellos. En la escala de Pauling el flúor tiene $3,98$, el máximo, y el cesio y el francio, alrededor de $0,8$.`,
{tabla:{cab:['Elemento','H','Li','C','N','O','F','Na','Si','P','S','Cl'],filas:[['Valor de χ','2,20','0,98','2,55','3,04','3,44','3,98','0,93','1,90','2,19','2,58','3,16']]}},
'Aumenta hacia la derecha y hacia arriba. Es una de las ideas más útiles de la química: con ella se adivina qué átomo queda con carga parcial negativa y por dónde atacará un reactivo.',
r`Como orientación, con una diferencia menor de $0,5$ el enlace se considera poco polar. Entre $0,5$ y $1,7$, polar. Por encima, con bastante carácter iónico. Los límites son convencionales y no hay un salto real en ellos.`]}],
intermedio:[
{t:'La escala de Pauling',p:[
r`Pauling observó que el enlace A–B suele ser más fuerte que la media de A–A y B–B. Atribuyó el exceso, $\Delta$, a la atracción entre las cargas parciales:`,
{f:r`|\chi_A-\chi_B|=0,102\sqrt{\Delta},\qquad\Delta=D_{AB}-\frac{D_{AA}+D_{BB}}{2}`},
r`con las energías en $\mathrm{kJ/mol}$. Solo da diferencias. Para tener una escala se fijó el hidrógeno en $2,20$. El factor es la conversión de unidades, $\frac{1}{\sqrt{96,5}}$: con electronvoltios vale $1$.`]},
{t:'La escala de Mulliken',p:[
r`Mulliken propuso en 1934 algo más directo. Un átomo que tira de los electrones de otro es el que cuesta ionizar y agradece ganar uno:`,
{f:r`\chi_M=\frac{E_i+A}{2}`},
r`Es una energía por electrón y se calcula para cada átomo por separado. Para el flúor, $\frac{17,42+3,40}{2}=10,4\ud{eV}$, y para el sodio, $2,84$. Se pasa a valores del tipo de Pauling dividiendo aproximadamente entre $2,8$. Coinciden bien.`,
r`Es la explicación de la pregunta inicial. El flúor pierde por poco en afinidad, pero gana por mucho en energía de ionización: $17,42$ frente a $12,97\ud{eV}$ del cloro.`]}],
carrera:[
{t:'Una fuerza: Allred y Rochow',p:[
r`Otra definición es la fuerza eléctrica con que el núcleo atrae a un electrón situado en el borde del átomo, $\frac{Z^*e^2}{r^2}$, ajustada a la escala de Pauling:`,
{f:r`\chi_{AR}=0,744+0,359\,\frac{Z^*}{r^2}`},
r`con $r$, el radio covalente, en ángstroms (1 Å = 100 pm). $Z^*$ se calcula con las reglas de Slater contando **todos** los electrones de valencia, porque el que se imagina en el borde es uno más. Con esta escala el galio sale más electronegativo que el aluminio, como indica su química.`,
r`Allen propuso en 1989 la energía media de los electrones de valencia, que se mide con espectroscopia. Que cuatro definiciones tan distintas ordenen los elementos casi igual indica que hay algo real detrás.`]},
{t:'Electronegatividad y dureza como derivadas',p:[
r`Si la energía de un átomo se escribe en función del número de electrones, $E(N)$, y se aproxima por una parábola que pasa por el catión, el átomo y el anión, resulta`,
{f:r`\chi=-\left(\frac{\partial E}{\partial N}\right)=\frac{E_i+A}{2},\qquad\eta=\frac12\left(\frac{\partial^2E}{\partial N^2}\right)=\frac{E_i-A}{2}`},
r`La primera derivada es la electronegatividad de Mulliken: el potencial químico de los electrones con el signo cambiado. Al unirse dos átomos, la carga pasa del menos al más electronegativo hasta que se igualan. La segunda, $\eta$, es la **dureza**, la resistencia a cambiar de carga. Una especie dura es pequeña y poco polarizable, como el F^{−}. Una blanda, lo contrario, como el I^{−}. Los ácidos duros prefieren bases duras, y los blandos, blandas ([[Q02.07]]).`]},
{t:'No es una propiedad fija',p:[
r`La electronegatividad depende del estado del átomo. Un carbono $sp$ atrae más que uno $sp^3$, porque sus orbitales tienen más carácter $s$ y están más cerca del núcleo. Por eso el hidrógeno del etino es ácido y el del etano, no. También sube con el estado de oxidación. Un solo número por elemento es una media útil.`,
r`Y las segundas afinidades son siempre negativas: meter un electrón en un O^{−} cuesta unos $750\ud{kJ/mol}$. El ion O^{2−} no existe aislado. Solo se mantiene dentro de un cristal o una disolución que lo estabilice.`]}]},
formulas:[
{n:'Afinidad electrónica',f:r`A=-\Delta H\ [\mathrm{X(g)+e^-\rightarrow X^-(g)}]`,d:'Positiva si se libera energía. Otros textos usan el signo contrario.'},
{n:'Pauling',f:r`|\chi_A-\chi_B|=0,102\sqrt{D_{AB}-\tfrac12(D_{AA}+D_{BB})}`,d:r`Energías de enlace en $\mathrm{kJ/mol}$. Con el hidrógeno en $2,20$.`},
{n:'Mulliken',f:r`\chi_M=\frac{E_i+A}{2}`,d:'En electronvoltios.'},
{n:'Allred-Rochow',f:r`\chi_{AR}=0,744+0,359\,\frac{Z^*}{r^2}`,d:r`$r$ en ángstroms. $Z^*$ con pantalla de todos los electrones de valencia.`},
{n:'Dureza',f:r`\eta=\frac{E_i-A}{2}`,d:'En electronvoltios. Hay autores que omiten el factor un medio.'}],
ejemplo:{t:'La electronegatividad del cloro, de tres maneras',p:[
r`Datos: energías de enlace H–H $436$, Cl–Cl $243$ y H–Cl $431\ud{kJ/mol}$. Ionización $12,97\ud{eV}$, afinidad $3,61\ud{eV}$, radio $0,99$ Å.`,
{pasos:[
['Pauling',r`$\Delta=431-\frac{436+243}{2}=91,5$. $0,102\sqrt{91,5}=0,98$. $\chi=2,20+0,98=3,18$.`],
['Mulliken',r`$\frac{12,97+3,61}{2}=8,29\ud{eV}$. Entre $2,8$, da $2,96$.`],
['Allred-Rochow',r`$\sigma=7\cdot0,35+8\cdot0,85+2=11,25$ y $Z^*=5,75$. $0,744+0,359\cdot\frac{5,75}{0,99^2}=2,85$.`]]}],
fin:['El valor de las tablas es 3,16 en la escala de Pauling y 2,83 en la de Allred-Rochow. Al comparar elementos hay que usar siempre la misma escala.'],
comprueba:[['2.20+0.102*sqrt(431-(436+243)/2)',3.18,''],['(12.97[eV]+3.61[eV])/2',8.29,'eV'],['0.744+0.359*(17-(7*0.35+8*0.85+2))/0.99^2',2.85,'']]},
ejercicios:[
{nivel:'base',p:'¿Qué diferencia de electronegatividad hay en el enlace O–H? Usa 3,44 y 2,20.',calc:'3.44-2.20',r:1.24,u:'',pista:'Resta.',sol:r`$3,44-2,20=1,24$: un enlace polar, con el oxígeno negativo.`},
{nivel:'base',p:'¿Cuánta energía se libera cuando 0,50 mol de átomos de cloro gaseosos ganan un electrón cada uno (349 kJ/mol)?',calc:'0.5[mol]*349[kJ/mol]',r:174.5,u:'kJ',pista:'Moles por afinidad.',sol:r`$0,50\cdot349=174,5\ud{kJ}$.`},
{nivel:'intermedio',p:'¿Cuánta energía cuesta, por mol, pasar un electrón de un átomo de sodio (ionización 496 kJ/mol) a uno de cloro (afinidad 349 kJ/mol), los dos aislados?',calc:'496[kJ/mol]-349[kJ/mol]',r:147,u:'kJ/mol',pista:'Se gasta la ionización y se recupera la afinidad.',sol:r`$496-349=147\ud{kJ/mol}$. Hay que ponerlos. La sal se forma porque los iones se atraen ([[Q03.02]]).`},
{nivel:'intermedio',p:'Calcula la electronegatividad de Mulliken del oxígeno (ionización 13,62 eV, afinidad 1,46 eV).',calc:'(13.62[eV]+1.46[eV])/2',r:7.54,u:'eV',pista:'Media de las dos energías.',sol:r`$\frac{13,62+1,46}{2}=7,54\ud{eV}$.`},
{nivel:'carrera',p:r`Calcula la electronegatividad de Allred-Rochow del carbono. $r=0,77$ Å y $\sigma=4\cdot0,35+2\cdot0,85$.`,calc:'0.744+0.359*(6-4*0.35-2*0.85)/0.77^2',r:2.5,u:'',pista:r`$Z^*=2,90$.`,sol:r`$0,744+0,359\cdot\frac{2,90}{0,593}=2,5$.`},
{nivel:'carrera',p:'¿Qué dureza, en electronvoltios, tiene el ion Na^{+}? Su energía de ionización es de 47,29 eV y su afinidad, la ionización del sodio, 5,14 eV.',calc:'(47.29[eV]-5.14[eV])/2',r:21.1,u:'eV',pista:r`$\eta=\frac{E_i-A}{2}$.`,sol:r`$\frac{47,29-5,14}{2}=21,1\ud{eV}$: un ácido muy duro. El Ag^{+} tiene $6,9$.`}],
errores:[
['Usar afinidad y electronegatividad como sinónimos','La primera es de un átomo aislado y se mide. La segunda es de un átomo en un enlace.'],
['Creer que todos los átomos sueltan energía al ganar un electrón','El helio, el berilio o el nitrógeno no forman aniones estables aislados.'],
['Tomar 1,7 como una frontera exacta entre covalente e iónico','El HF tiene una diferencia de 1,78 y es una molécula.']],
test:[
['base','¿Cuál es el elemento más electronegativo?',['El cloro','El flúor','El oxígeno'],1,'3,98 en la escala de Pauling.'],
['base','¿Cuál tiene la mayor afinidad electrónica?',['El cloro','El flúor','El sodio'],0,'El flúor es demasiado pequeño y la repulsión le resta.'],
['base','En el enlace C–Cl, la carga parcial negativa está en…',['el carbono','ninguno','el cloro'],2,'Es más electronegativo.'],
['intermedio','¿En qué se basa la escala de Mulliken?',['En la ionización y la afinidad','En los radios covalentes medidos','En los puntos de fusión'],0,'Es la media de las dos.'],
['intermedio','Pauling compara la energía del enlace A–B con…',['la del enlace más fuerte','la media de A–A y B–B','la de ionización de A'],1,'El exceso indica polaridad.'],
['intermedio','¿Qué átomo no forma un anión estable aislado?',['El azufre','El yodo','El nitrógeno'],2,'Tendría que emparejar en un subnivel semilleno.'],
['carrera','¿Qué representa la electronegatividad en términos de E(N)?',['La segunda derivada','La primera derivada, con signo menos','El valor en el mínimo'],1,'Es el potencial químico electrónico cambiado de signo.'],
['carrera','¿Qué carbono es más electronegativo?',[r`El $sp^3$`,r`El $sp^2$`,r`El $sp$`],2,r`Tiene más carácter $s$.`],
['carrera','¿Dónde existe el ion O^{2−}?',['En un cristal que lo estabiliza','Aislado en el vacío','En el aire'],0,'La segunda afinidad es muy desfavorable.']],
resumen:['La afinidad electrónica es la energía que se libera al ganar un electrón. El máximo es el del cloro.','La electronegatividad mide la atracción por los electrones de un enlace. El máximo es el del flúor.','Pauling, Mulliken y Allred-Rochow la definen de formas distintas y ordenan casi igual.','La dureza mide la resistencia a cambiar de carga.'],
fuentes:[['OpenStax · Química 2ed, 6.5 Variaciones periódicas de las propiedades de los elementos',OS+'6-5-variaciones-periodicas-de-las-propiedades-de-los-elementos'],['OpenStax · Química 2ed, 7.2 Enlace covalente',OS+'7-2-enlace-covalente'],['Wikipedia · Electronegatividad',wiki('Electronegatividad')],['Wikipedia · Afinidad electrónica',wiki('Afinidad electrónica')]]
})

ampliar('Q02.06',{
minutos:50,
pregunta:'¿Por qué el cobre conduce la electricidad y el azufre no?',
clave:r`En un metal los electrones de valencia están poco sujetos y son de todos. En un no metal están fijos en enlaces o en moléculas. Entre los dos hay una franja de **semimetales**, como el silicio, que conducen poco y cada vez mejor al calentarse. Esa es la mejor prueba para distinguirlos.`,
objetivos:['Distinguir metales, no metales y semimetales por sus propiedades.','Calcular resistencias y comparar conductividades.','Explicar qué son los alótropos y usar sus densidades.','Aplicar el criterio de Goldhammer y Herzfeld.'],
requiere:['Q02.02','Q02.04'],
abre:['Q03.09','Q13.03'],
matematicas:[
{t:'Resistencia de un hilo',p:[
r`La resistencia crece con la longitud y baja con la sección: $R=\rho\frac LA$. La **resistividad** $\rho$ es del material. Su inversa es la conductividad, $\sigma=\frac1\rho$, que se mide en siemens por metro. Cuanto más alta, mejor conduce. Una sección de $1\ud{mm^2}$ son $10^{-6}\ud{m^2}$.`]},
{nivel:'intermedio',t:'Crecer con una exponencial',p:[
r`Si algo va como $e^{-a/T}$, el cociente entre dos temperaturas es $e^{a(1/T_1-1/T_2)}$. No hace falta conocer el valor en ninguna de las dos.`]}],
niveles:{
base:[
{t:'Dos familias y una frontera',p:[
{tabla:{cab:['','Metales','No metales'],filas:[['Aspecto','Brillo, casi siempre gris','Variado, sin brillo metálico'],['Al golpearlos','Se deforman','Se rompen, si son sólidos'],['Electricidad y calor','Conducen bien','Aíslan'],['Electrones','Los pierden: cationes','Los ganan o los comparten'],['Óxidos','Básicos: CaO','Ácidos: SO_{3}'],['Cuántos hay','Más de 90','Unos 17']]}},
'La frontera es una escalera que baja del boro al astato. A un lado y a otro están los **semimetales** o metaloides: boro, silicio, germanio, arsénico, antimonio y teluro. Brillan como un metal y se rompen como un vidrio.',
'Casi todas estas reglas tienen excepciones. El mercurio es líquido. El grafito es un no metal y conduce. El manganeso es un metal y se rompe al golpearlo. El sodio se corta con un cuchillo. Por eso conviene mirar varias propiedades a la vez y no fiarse de una sola.']},
{t:'La prueba del calor',p:[
r`La conductividad eléctrica de los elementos sólidos abarca más de veinte órdenes de magnitud: plata, $6\cdot10^7\ud{S/m}$; silicio puro, unos $4\cdot10^{-4}$; azufre, $10^{-15}$.`,
'Hay una prueba mejor que el valor: calentar. **Un metal conduce peor al calentarse**, porque los átomos vibran más y estorban a los electrones, que ya eran libres. **Un semiconductor conduce mejor**, porque el calor libera electrones que no lo eran.']}],
intermedio:[
{t:'Qué decide el carácter metálico',p:[
r`Hacen falta pocos electrones de valencia, fáciles de soltar, y muchos orbitales vacíos cercanos para que se repartan. Por eso el carácter metálico crece hacia abajo y hacia la izquierda, al revés que la energía de ionización. El grupo $14$ lo enseña entero:`,
{tabla:{cab:['Elemento','C (diamante)','Si','Ge','Sn (blanco)','Pb'],filas:[['Tipo','No metal','Semimetal','Semimetal','Metal','Metal'],['Salto de energía (eV)','5,5','1,12','0,66','0','0']]}},
r`En un semiconductor puro la conductividad va como`,
{f:r`\sigma\propto e^{-E_g/2k_BT}`},
r`con $E_g$ el salto entre la banda llena y la vacía ([[Q03.09]]). En el silicio se multiplica por veintidós entre $300$ y $350\ud{K}$. En la práctica se controla con impurezas.`]},
{t:'Alótropos: un elemento, varias sustancias',p:[
r`Un mismo elemento puede formar estructuras distintas, los **alótropos**. El carbono es diamante, grafito, grafeno o fullereno. El fósforo blanco arde solo al aire y el rojo sirve para las cajas de cerillas.`,
r`El estaño es metal por encima de 13 °C, la forma blanca, y por debajo se convierte despacio en la gris, con estructura de diamante y semiconductora. La densidad pasa de $7,29$ a $5,77\ud{g/cm^3}$. El metal se hincha un $26\ud{\%}$ y se deshace en polvo: es la **peste del estaño**, que ha arruinado tubos de órgano en iglesias frías.`]}],
carrera:[
{t:'Un criterio con números',p:[
r`En 1927 Goldhammer y Herzfeld preguntaron cuándo deja un átomo de sujetar a sus electrones. Si los átomos están muy juntos y son muy polarizables, el campo de los vecinos refuerza la polarización hasta que se vuelve infinita: los electrones quedan libres. La condición es`,
{f:r`\frac{R_m}{V_m}\ge1,\qquad R_m=\frac{4\pi}{3}N_A\alpha'`},
r`con $R_m$ la refracción molar, $\alpha'$ el volumen de polarizabilidad y $V_m$ el volumen molar del sólido. Para el sodio, $\frac{60,8}{23,7}=2,6$: metal. Para el xenón, $\frac{10,2}{35}=0,29$: aislante. Acierta con casi toda la tabla, y los semimetales caen cerca de $1$.`]},
{t:'Hacer metal a presión',p:[
r`El criterio dice que basta con reducir $V_m$. El yodo se vuelve metálico a unos $16\ud{GPa}$, y el xenón, a unos $130$. El oxígeno, cerca de $100\ud{GPa}$. Para el hidrógeno se predijo en 1935 y se han anunciado pruebas por encima de $400\ud{GPa}$, todavía discutidas. En el interior de Júpiter, donde está líquido y caliente, se cree que forma una capa metálica enorme y que de ella nace su campo magnético.`,
'Así que «metal» no es una propiedad del elemento, sino de un elemento en unas condiciones. La tabla se refiere a 25 °C y 1 bar.']},
{t:'Los nombres',p:[
r`En física, un semimetal es un sólido cuyas bandas se solapan muy poco, como el bismuto o el antimonio. En química se usa para los elementos de la frontera. No son el mismo conjunto. La IUPAC no fija una lista de metaloides. El polonio es un metal, y el astato probablemente también, aunque nadie ha visto un trozo: el isótopo más estable dura ocho horas.`]}]},
formulas:[
{n:'Resistencia de un conductor',f:r`R=\rho\frac LA=\frac{L}{\sigma A}`,d:r`$\rho$ en $\mathrm{\Omega\,m}$, $\sigma$ en $\mathrm{S/m}$.`},
{n:'Conductividad de un semiconductor puro',f:r`\sigma\propto e^{-E_g/2k_BT}`,d:r`$k_B=8,617\cdot10^{-5}\ud{eV/K}$. Deja fuera un factor que cambia poco con la temperatura.`},
{n:'Criterio de Goldhammer y Herzfeld',f:r`\frac{4\pi N_A\alpha'}{3V_m}\ge1`,d:r`$\alpha'$ en $\mathrm{cm^3}$ por átomo y $V_m$ en $\mathrm{cm^3/mol}$. Es una regla aproximada.`}],
ejemplo:{t:'¿Metal o aislante?',p:[
r`El volumen de polarizabilidad del sodio es de $24,1\cdot10^{-24}\ud{cm^3}$ y su volumen molar, de $23,7\ud{cm^3/mol}$. Para el xenón sólido son $4,04\cdot10^{-24}$ y $35\ud{cm^3/mol}$. Aplica el criterio.`,
{pasos:[
['Sodio',r`$R_m=\frac{4\pi}{3}\cdot6,022\cdot10^{23}\cdot24,1\cdot10^{-24}=60,8\ud{cm^3/mol}$. $\frac{60,8}{23,7}=2,56$.`],
['Xenón',r`$R_m=10,2\ud{cm^3/mol}$. $\frac{10,2}{35}=0,29$.`],
['Conclusión','El sodio supera 1 y es un metal. El xenón está muy por debajo.']]}],
fin:[r`Para que el xenón llegara a $1$ habría que comprimirlo a menos de un tercio de su volumen. Ocurre a unos $130\ud{GPa}$, más de un millón de atmósferas.`],
comprueba:[['4*pi/3*6.022e23*24.1e-24/23.7',2.56,''],['4*pi/3*6.022e23*4.04e-24/35',.291,''],['(7.29/5.77-1)*100',26.3,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué resistencia tienen $10\ud{m}$ de hilo de cobre de $1,5\ud{mm^2}$? $\rho=1,68\cdot10^{-8}\ud{\Omega\,m}$.`,calc:'1.68e-8[Ω*m]*10[m]/(1.5[mm^2])',r:.112,u:'Ω',pista:r`$1,5\ud{mm^2}=1,5\cdot10^{-6}\ud{m^2}$.`,sol:r`$\frac{1,68\cdot10^{-8}\cdot10}{1,5\cdot10^{-6}}=0,112\ud{\Omega}$.`},
{nivel:'base',p:r`La conductividad de la plata es $6,3\cdot10^7\ud{S/m}$ y la del grafito, en su mejor dirección, unos $2,5\cdot10^6$. ¿Cuántas veces mejor conduce la plata?`,calc:'6.3e7/2.5e6',r:25.2,u:'',pista:'Divide.',sol:r`$\frac{6,3\cdot10^7}{2,5\cdot10^6}=25,2$ veces. El grafito es muy buen conductor para ser un no metal.`},
{nivel:'intermedio',p:'¿Qué volumen ocupan 100 g de estaño blanco (7,29 g/cm³) después de convertirse en gris (5,77 g/cm³)?',calc:'100[g]/(5.77[g/cm^3])',r:17.3,u:'cm^3',pista:'La masa no cambia.',sol:r`$\frac{100}{5,77}=17,3\ud{cm^3}$. Antes ocupaba $13,7$.`},
{nivel:'intermedio',p:r`¿Por cuánto se multiplica la conductividad del silicio puro ($E_g=1,12\ud{eV}$) entre $300$ y $350\ud{K}$? Usa solo la exponencial.`,calc:'exp(1.12/(2*8.617e-5)*(1/300-1/350))',r:22.1,u:'',pista:r`$\frac{E_g}{2k_B}=6499\ud{K}$.`,sol:r`$e^{6499\left(\frac{1}{300}-\frac{1}{350}\right)}=e^{3,095}=22,1$.`,tol:.02},
{nivel:'carrera',p:r`El silicio cristalino tiene un volumen molar de $12,06\ud{cm^3/mol}$ y un volumen de polarizabilidad, como átomo libre, de $5,38\cdot10^{-24}\ud{cm^3}$. ¿Cuánto vale el cociente de Goldhammer y Herzfeld?`,calc:'4*pi/3*6.022e23*5.38e-24/12.06',r:1.13,u:'',pista:r`$R_m=\frac{4\pi}{3}N_A\alpha'$.`,sol:r`$R_m=13,57\ud{cm^3/mol}$, y $\frac{13,57}{12,06}=1,13$. Cae cerca de $1$, como corresponde a un elemento de la frontera.`},
{nivel:'carrera',p:r`¿A qué volumen molar habría que comprimir el xenón ($R_m=10,2\ud{cm^3/mol}$) para que el criterio lo diera por metálico?`,calc:'4*pi/3*6.022e23[1/mol]*4.04e-24[cm^3]',r:10.2,u:'cm^3/mol',pista:'El cociente tiene que llegar a 1.',sol:r`$V_m=R_m=10,2\ud{cm^3/mol}$, menos de un tercio del que ocupa a presión normal.`}],
errores:[
['Creer que un metal conduce mejor al calentarlo','Es al revés. Eso lo hacen los semiconductores.'],
['Pensar que todo lo que brilla es un metal','El silicio, el yodo y la pirita brillan y no lo son.'],
['Suponer que un elemento tiene una sola forma','El carbono, el fósforo, el azufre y el estaño tienen varias, con propiedades muy distintas.']],
test:[
['base','¿Cuál es un semimetal?',['El silicio','El azufre','El aluminio'],0,'Está en la escalera de la frontera.'],
['base','Al calentar un hilo de cobre, su resistencia…',['baja','se anula','sube'],2,'Los átomos vibran más y estorban a los electrones.'],
['base','El óxido de un no metal suele ser…',['básico','ácido','conductor'],1,'Como el SO_{3} o el CO_{2}.'],
['intermedio','¿Qué es la peste del estaño?',['Una infección por bacterias','Un cambio de alótropo','Una oxidación rápida'],1,'Pasa de la forma metálica a la gris.'],
['intermedio','En el grupo 14, el carácter metálico…',['aumenta hacia abajo','disminuye hacia abajo','no cambia'],0,'Del diamante al plomo.'],
['intermedio','¿Por qué conduce mejor el silicio al calentarlo?',['Porque se funde','Porque se oxida y pierde peso','Porque se liberan electrones'],2,'Superan el salto entre bandas.'],
['carrera','¿Qué hace metálico a un elemento al comprimirlo?',['Que gana protones','Que sus átomos se polarizan unos a otros','Que se enfría y se ordena mejor'],1,r`Sube el cociente $\frac{R_m}{V_m}$.`],
['carrera','¿Dónde se cree que hay mucho hidrógeno metálico?',['En la atmósfera de la Tierra','En las nubes de Venus','En el interior de Júpiter'],2,'Allí la presión es enorme.'],
['carrera','En física de sólidos, ¿cuál es un semimetal?',['El bismuto','El silicio','El boro'],0,'Sus bandas se solapan un poco. El silicio es un semiconductor.']],
resumen:['Los metales pierden electrones con facilidad, conducen y se deforman.','Un metal conduce peor al calentarse, y un semiconductor, mejor.','Los alótropos son formas distintas de un mismo elemento.','A presión suficiente, casi todo se vuelve metal.'],
fuentes:[['OpenStax · Química 2ed, 18.1 Periodicidad',OS+'18-1-periodicidad'],['Wikipedia · Semimetal',wiki('Semimetal')],['Wikipedia · Metal',wiki('Metal')]]
})

ampliar('Q02.07',{
minutos:55,
pregunta:'¿Por qué el cromo puede estar en +2, +3 y +6, y el sodio solo en +1?',
clave:r`El **estado de oxidación** es la carga que tendría un átomo si todos sus enlaces fueran iónicos. Depende de cuántos electrones de valencia pueda usar sin que cueste demasiado. En los metales de transición hay varios con energías parecidas. Y ese número cambia por completo la química del elemento.`,
objetivos:['Asignar estados de oxidación.','Predecir los estados habituales de un elemento por su posición.','Relacionar el estado de oxidación con el carácter ácido o básico de los óxidos.','Usar el potencial iónico y la teoría de ácidos duros y blandos.'],
requiere:['Q02.02','Q02.05'],
abre:['Q02.08','Q08.01','Q09.06'],
matematicas:[
{t:'Una ecuación con una incógnita',p:[
r`La suma de los estados de oxidación es la carga total. En el SO_{4}^{2−}, $x+4\cdot(-2)=-2$, y $x=+6$.`]}],
niveles:{
base:[
{t:'Reglas para asignarlo',p:[
{lista:['En un elemento sin combinar, cero: O_{2}, Fe, S_{8}.','En un ion de un solo átomo, su carga.','El flúor, siempre −1.','El oxígeno, −2, salvo en los peróxidos (−1) y con el flúor.','El hidrógeno, +1 con los no metales y −1 con los metales.','Los alcalinos +1, y los alcalinotérreos, +2.','La suma da la carga total de la especie.']},
r`En el KMnO_{4}: $1+x+4\cdot(-2)=0$, y el manganeso está en $+7$. No quiere decir que haya un ion Mn^{7+}. Es una forma de llevar las cuentas de los electrones, y resulta muy útil en las reacciones redox ([[Q08.01]]).`]},
{t:'Qué estados son de esperar',p:[
{tabla:{cab:['Grupo','1','2','13','14','15','16','17'],filas:[['Máximo','+1','+2','+3','+4','+5','+6','+7'],['Mínimo','','','','−4','−3','−2','−1']]}},
'El máximo es el número de electrones de valencia: se pierden todos. El mínimo, los que faltan para completar la capa, con signo negativo. El nitrógeno recorre toda la escala, del −3 del amoniaco al +5 del ácido nítrico.',
'El oxígeno y el flúor no llegan a su máximo. Haría falta un elemento más electronegativo que ellos.']}],
intermedio:[
{t:'Ácidos y básicos según el estado',p:[
'Un mismo elemento da óxidos con carácter distinto. A mayor estado de oxidación, más ácido:',
{tabla:{cab:['Óxido','CrO','Cr_{2}O_{3}','CrO_{3}'],filas:[['Estado','+2','+3','+6'],['Carácter','Básico','Anfótero','Ácido'],['En agua','Cr(OH)_{2}','Cr(OH)_{3}','H_{2}CrO_{4}']]}},
'Un átomo con mucha carga positiva tira tanto de los electrones del oxígeno que debilita el enlace O–H y suelta el protón. Con poca carga, lo que se suelta es el OH entero. **Anfótero** significa que reacciona con ácidos y con bases, como el Al_{2}O_{3}.',
'En un periodo pasa lo mismo de izquierda a derecha: Na_{2}O y MgO son básicos, Al_{2}O_{3} es anfótero, y SiO_{2}, P_{4}O_{10}, SO_{3} y Cl_{2}O_{7}, cada vez más ácidos.']},
{t:'El par inerte',p:[
r`Al bajar por los grupos $13$, $14$ y $15$ gana terreno un estado dos unidades menor. El aluminio es siempre $+3$, y el talio prefiere $+1$. El carbono es $+4$, y el plomo, $+2$. El bismuto, $+3$ y no $+5$. El par $ns^2$ no participa: es el **efecto del par inerte**.`,
'La razón principal es que los enlaces de los átomos pesados son débiles y ya no compensan lo que cuesta usar esos dos electrones. En el sexto periodo se añade que los 6s están más sujetos por la relatividad. Consecuencia práctica: el Pb(IV) y el Tl(III) son oxidantes fuertes, y la batería del coche se aprovecha de ello.']}],
carrera:[
{t:'Potencial iónico y reglas de Fajans',p:[
r`Un catión pequeño y con mucha carga deforma la nube del anión y da carácter covalente al enlace. Se mide con el **potencial iónico**, $\phi=\frac zr$. Las reglas de Fajans resumen cuándo es mayor el carácter covalente:`,
{lista:['Catión pequeño y de carga alta.','Anión grande y de carga alta, fácil de deformar.','Catión sin configuración de gas noble, como el Ag^{+} o el Cu^{+}, con electrones d que apantallan mal.']},
r`Con $r$ en ángstroms, el Na^{+} tiene $\phi=0,98$, el Mg^{2+}, $2,8$, y el Al^{3+}, $5,6$. El NaCl funde a $801$ grados y conduce fundido. El AlCl_{3} sublima a unos $180$ y forma moléculas. En agua, los cationes con $\phi$ alto dan disoluciones ácidas: el del aluminio está tan rodeado de carga que arranca protones al agua que lo rodea ([[Q07.07]]).`]},
{t:'Duros y blandos',p:[
r`Pearson propuso en 1963 una regla sencilla: **los ácidos duros prefieren bases duras, y los blandos, blandas**.`,
{tabla:{cab:['','Duros','Blandos'],filas:[['Ácidos','H^{+}, Li^{+}, Mg^{2+}, Al^{3+}, Fe^{3+}, Ti^{4+}','Cu^{+}, Ag^{+}, Hg^{2+}, Pd^{2+}, Pt^{2+}'],['Bases','F^{−}, OH^{−}, O^{2−}, NH_{3}, CO_{3}^{2−}','I^{−}, S^{2−}, CN^{−}, CO, fosfinas'],['Interacción','Sobre todo electrostática','Sobre todo covalente']]}},
'Explica la geología: el aluminio y el titanio se encuentran como óxidos, y el cobre, la plata y el mercurio, como sulfuros. También por qué el mercurio envenena: se une al azufre de las proteínas. Y qué ligando elegir para retirar cada metal.']},
{t:'Estados altos y bajos',p:[
r`Los estados altos se alcanzan con ligandos pequeños y muy electronegativos: MnO_{4}^{−}, OsO_{4}, PtF_{6}. El récord lo tiene el iridio, con $+9$ en el catión [IrO_{4}]^{+}, detectado en fase gaseosa en 2014. Los estados bajos, cero o negativos, se estabilizan con ligandos que retiran densidad del metal, como el CO. En el Ni(CO)_{4} el níquel está en cero ([[Q09.11]]).`,
r`En la serie $3d$ el máximo sube del escandio ($+3$) al manganeso ($+7$) y después baja, porque la carga nuclear sujeta cada vez más los $d$. En las series $4d$ y $5d$ los estados altos son mucho más estables: el CrO_{3} es un oxidante violento y el WO_{3}, un polvo inofensivo.`]}]},
formulas:[
{n:'Suma de estados de oxidación',f:r`\sum_in_i\,x_i=q`,d:r`$n_i$ átomos con estado $x_i$. $q$ es la carga total de la especie.`},
{n:'Límites para los grupos 14 a 17',f:r`x_{\text{máx}}=G-10,\qquad x_{\text{mín}}=G-18`,d:r`$G$ es el número del grupo. No los alcanzan el oxígeno ni el flúor por arriba.`},
{n:'Potencial iónico',f:r`\phi=\frac zr`,d:r`$z$ es la carga y $r$ el radio. Aquí, en ángstroms. Mide cuánto polariza un catión.`}],
ejemplo:{t:'Dos cromos distintos',p:[
r`Halla el estado de oxidación del cromo en el K_{2}Cr_{2}O_{7} y en el [Cr(NH_{3})_{6}]Cl_{3}. ¿Cuál es el oxidante?`,
{pasos:[
['Dicromato',r`$2\cdot(+1)+2x+7\cdot(-2)=0$, y $x=+6$.`],
['Complejo','El amoniaco es neutro. Los tres cloruros suman −3, así que el cromo está en +3.'],
['Oxidante',r`El Cr(VI) puede ganar tres electrones y pasar a Cr(III), que es muy estable. El oxidante es el dicromato.`]]}],
fin:['El Cr(VI) es cancerígeno y el Cr(III), no. El estado de oxidación no es un detalle contable: cambia la toxicidad, el color y la reactividad.'],
comprueba:[['(14-2)/2',6,''],['3/0.535',5.61,''],['2/0.72',2.78,'']]},
ejercicios:[
{nivel:'base',p:'¿Qué estado de oxidación tiene el azufre en el H_{2}SO_{4}?',calc:'4*2-2*1',r:6,u:'',pista:r`$2\cdot1+x+4\cdot(-2)=0$.`,sol:r`$x=8-2=6$.`},
{nivel:'base',p:'¿Y el nitrógeno en el NH_{4}^{+}?',calc:'1-4',r:-3,u:'',pista:'La suma es +1.',sol:r`$x+4=1$, y $x=-3$.`},
{nivel:'intermedio',p:'¿Cuál es el estado de oxidación medio del hierro en la magnetita, Fe_{3}O_{4}?',calc:'8/3',r:2.67,u:'',pista:'Puede salir fraccionario.',sol:r`$3x=8$, y $x=2,67$. Hay dos Fe(III) por cada Fe(II).`},
{nivel:'intermedio',p:'¿Cuál es el estado de oxidación más bajo del selenio, del grupo 16?',calc:'16-18',r:-2,u:'',pista:r`$G-18$.`,sol:r`$16-18=-2$, como en el H_{2}Se.`},
{nivel:'carrera',p:r`Calcula el potencial iónico del Be^{2+} ($r=0,45$ Å), en unidades de carga por ángstrom.`,calc:'2/0.45',r:4.44,u:'',pista:r`$\frac zr$.`,sol:r`$\frac{2}{0,45}=4,44$. Se parece más al del Al^{3+} ($5,6$) que al del Mg^{2+} ($2,8$). Es la relación en diagonal.`},
{nivel:'carrera',p:'¿Qué estado de oxidación tiene el iridio en el catión [IrO_{4}]^{+}?',calc:'1+4*2',r:9,u:'',pista:'Los oxígenos, −2.',sol:r`$x-8=1$, y $x=9$. Usa todos sus electrones de valencia: es del grupo $9$.`}],
errores:[
['Confundir estado de oxidación con carga real','En el CO_{2} el carbono es +4, y su carga parcial calculada no llega a +1.'],
['Poner siempre −2 al oxígeno y +1 al hidrógeno','En el H_{2}O_{2} el oxígeno está en −1, y en el NaH, el hidrógeno en −1.'],
['Pensar que un óxido de metal es siempre básico','El CrO_{3} y el Mn_{2}O_{7} son ácidos. Depende del estado de oxidación.']],
test:[
['base','¿Qué estado de oxidación tiene el oxígeno en el H_{2}O_{2}?',['−2','−1','0'],1,'Es un peróxido.'],
['base','¿Cuál es el estado máximo del fósforo?',['+5','+3','+7'],0,'Tiene cinco electrones de valencia.'],
['base','¿Y el estado de oxidación del hierro metálico?',['+2','+3','0'],2,'Es un elemento sin combinar.'],
['intermedio','¿Qué óxido es más ácido?',['MnO','MnO_{2}','Mn_{2}O_{7}'],2,'El de mayor estado de oxidación.'],
['intermedio','¿Qué ion es más estable?',['Tl^{+}','Tl^{3+}','Al^{+}'],0,'Es el efecto del par inerte.'],
['intermedio','Un hidróxido anfótero…',['no reacciona con nada','reacciona con ácidos y con bases','se disuelve muy bien en agua'],1,'Como el Al(OH)_{3}.'],
['carrera','¿Por qué el AlCl_{3} es más covalente que el NaCl?',['Porque el Al^{3+} polariza mucho al cloruro','Porque el cloro es más grande en el AlCl_{3}','Porque el aluminio no es un metal'],0,'Tiene un potencial iónico alto.'],
['carrera','¿Con qué se unirá mejor el Hg^{2+}?',['Con F^{−}','Con grupos con oxígeno','Con grupos con azufre'],2,'Un ácido blando prefiere una base blanda.'],
['carrera','¿Qué ligandos estabilizan un estado de oxidación cero?',['El fluoruro','El CO','El óxido'],1,'Retira densidad electrónica del metal.']],
resumen:['El estado de oxidación es una cuenta de electrones que supone enlaces iónicos.','El máximo de un grupo es su número de electrones de valencia.','Al subir el estado de oxidación, los óxidos se vuelven más ácidos.','El potencial iónico y la dureza explican qué compuestos prefiere cada ion.'],
fuentes:[['Wikipedia · Estado de oxidación',wiki('Estado de oxidación')],['Wikipedia · Efecto del par inerte',wiki('Efecto del par inerte')],['OpenStax · Química 2ed, 18.1 Periodicidad',OS+'18-1-periodicidad']]
})

ampliar('Q02.08',{
minutos:60,
pregunta:'¿Cómo se pasa de «óxido de hierro(III)» a su fórmula sin haberla visto nunca?',
clave:r`Con las cargas. Un compuesto es neutro, así que las cargas positivas y negativas tienen que compensarse. El nombre da los iones, y los **subíndices** salen de igualar las cargas: dos Fe^{3+} con tres O^{2−}, Fe_{2}O_{3}. Lo demás son convenios que se aprenden una vez.`,
objetivos:['Formular y nombrar compuestos binarios con los tres sistemas.','Reconocer los oxoaniones y sus ácidos.','Nombrar sales, hidróxidos e hidratos.','Usar la nomenclatura de adición y la de hidrógeno de la IUPAC.'],
requiere:['Q02.07'],
abre:['Q05.01','Q05.03','Q09.07'],
matematicas:[
{t:'Igualar cargas',p:[
r`Se busca el mínimo común múltiplo. Con cargas $3$ y $2$ es $6$: hacen falta $\frac63=2$ cationes y $\frac62=3$ aniones. Equivale a cruzar las cargas como subíndices y simplificar. Con cargas $2$ y $2$, cruzar daría $2$ y $2$, que se simplifica a $1$ y $1$: MgO, y no Mg_{2}O_{2}. La excepción son los peróxidos, como el Na_{2}O_{2}, donde los dos oxígenos están unidos de verdad y no se simplifica.`]}],
niveles:{
base:[
{t:'Compuestos de dos elementos',p:[
'Se escribe primero el elemento menos electronegativo y se nombra al revés: el segundo con la terminación **-uro**, u **óxido** si es oxígeno. Hay tres maneras correctas:',
{tabla:{cab:['Fórmula','Con prefijos','Con el estado de oxidación','Con la carga'],filas:[['Fe_{2}O_{3}','trióxido de dihierro','óxido de hierro(III)','óxido de hierro(3+)'],['CuCl_{2}','dicloruro de cobre','cloruro de cobre(II)','cloruro de cobre(2+)'],['CaF_{2}','difluoruro de calcio','fluoruro de calcio','fluoruro de calcio'],['N_{2}O_{4}','tetraóxido de dinitrógeno','óxido de nitrógeno(IV), ambiguo','—']]}},
'Los números romanos indican el estado de oxidación. Se usan solo si el elemento tiene varios estados posibles, y van pegados al nombre, sin espacio. Entre no metales se prefieren los prefijos: *di*, *tri*, *tetra*, *penta*, *hexa*… porque el estado de oxidación no distingue el NO_{2} del N_{2}O_{4}.']},
{t:'Hidrógeno, hidróxidos y nombres propios',p:[
{lista:['Con un metal, **hidruro**: NaH, hidruro de sodio.','Con un halógeno o azufre, el hidrógeno va delante: HCl, cloruro de hidrógeno. Disuelto en agua es ácido clorhídrico.','Con OH^{−}, **hidróxido**: Al(OH)_{3}, hidróxido de aluminio.','Con O_{2}^{2−}, **peróxido**: Na_{2}O_{2}, peróxido de sodio.']},
'Si el metal solo tiene un estado posible, como el sodio, el calcio, el cinc o el aluminio, no se pone número. Se conservan los nombres de agua y amoniaco. En las recomendaciones de 2005 la IUPAC retiró «fosfina» y «arsina» como nombres preferidos y propone fosfano y arsano. Los vas a encontrar de las dos formas.',
'Desde 2005 los halogenuros de oxígeno se escriben al revés que antes. El OF_{2} se llama difluoruro de oxígeno, como siempre, pero el compuesto que antes era Cl_{2}O, óxido de dicloro, ahora es OCl_{2}, dicloruro de oxígeno.']}],
intermedio:[
{t:'Ácidos con oxígeno y sus sales',p:[
'Los nombres tradicionales aceptados dependen del estado de oxidación del átomo central. Al perder los hidrógenos, el ácido da un anión, y la terminación cambia: **-oso** pasa a **-ito** e **-ico**, a **-ato**.',
{tabla:{cab:['Estado del cloro','Ácido','Fórmula','Anión'],filas:[['+1','hipocloroso','HClO','hipoclorito, ClO^{−}'],['+3','cloroso','HClO_{2}','clorito, ClO_{2}^{−}'],['+5','clórico','HClO_{3}','clorato, ClO_{3}^{−}'],['+7','perclórico','HClO_{4}','perclorato, ClO_{4}^{−}']]}},
'El ácido con terminación -ico es el más corriente de cada elemento, y a partir de él se cuentan los demás. Con un oxígeno menos es -oso, con dos menos, hipo- y -oso, y con uno más, per- y -ico. El fósforo y el boro añaden otra complicación: su ácido corriente lleva más agua, H_{3}PO_{4} y H_{3}BO_{3}. El dicromato y el difosfato, P_{2}O_{7}^{4−}, salen de unir dos aniones quitando una molécula de agua.',
'Los más frecuentes hay que saberlos de memoria: nitrato NO_{3}^{−}, nitrito NO_{2}^{−}, sulfato SO_{4}^{2−}, sulfito SO_{3}^{2−}, carbonato CO_{3}^{2−}, fosfato PO_{4}^{3−}, permanganato MnO_{4}^{−}, cromato CrO_{4}^{2−}, dicromato Cr_{2}O_{7}^{2−} y el catión amonio, NH_{4}^{+}.']},
{t:'Formular una sal',p:[
{pasos:[
['Iones','Sulfato de aluminio: Al^{3+} y SO_{4}^{2−}.'],
['Igualar',r`Mínimo común múltiplo de $3$ y $2$: $6$. Dos aluminios y tres sulfatos.`],
['Escribir','Al_{2}(SO_{4})_{3}, con paréntesis porque el grupo se repite.']]},
'Si queda algún hidrógeno ácido se nombra junto al anión: NaHCO_{3} es hidrogenocarbonato de sodio, el bicarbonato de la cocina. Los **hidratos** llevan agua en el cristal: CuSO_{4}·5H_{2}O, sulfato de cobre(II) pentahidrato.']}],
carrera:[
{t:'Nomenclatura de adición',p:[
'La IUPAC ofrece un sistema que vale para cualquier oxoácido o ion sin saber nombres tradicionales. Se trata como un átomo central con ligandos: **oxido** (O), **hidroxido** (OH), **hidrido** (H).',
{tabla:{cab:['Fórmula','Escrita por estructura','Nombre de adición'],filas:[['H_{2}SO_{4}','[SO_{2}(OH)_{2}]','dihidroxidodioxidoazufre'],['HNO_{3}','[NO_{2}(OH)]','hidroxidodioxidonitrógeno'],['SO_{4}^{2−}','[SO_{4}]^{2−}','tetraoxidosulfato(2−)'],['H_{3}PO_{3}','[PHO(OH)_{2}]','hidridodihidroxidooxidofósforo']]}},
'Tiene una ventaja: refleja la estructura. El H_{3}PO_{3} tiene solo dos hidrógenos ácidos, y el nombre lo dice, porque el tercero está unido al fósforo. Es el mismo sistema de los complejos ([[Q09.07]]).']},
{t:'Nomenclatura de hidrógeno',p:[
'Otra opción nombra los hidrógenos por delante, sin espacio con el paréntesis: H_{2}SO_{4}, dihidrogeno(tetraoxidosulfato). Para iones con hidrógeno, HSO_{4}^{−}, hidrogeno(tetraoxidosulfato)(1−). «Hidrogeno» va aquí sin tilde, porque actúa como prefijo.',
'Los tres sistemas son correctos. En un artículo se elige uno y se mantiene. Lo que no vale es inventar mezclas, como «sulfato de hidrógeno(II)». En las etiquetas de los productos y en la legislación aparece además un número, el CAS, que identifica cada sustancia sin depender del idioma ni del sistema: el agua es la 7732-18-5. Cuando el nombre comercial es confuso, es lo que hay que buscar.']},
{t:'Cuando la fórmula no basta',p:[
r`La fórmula empírica de un sólido iónico no indica moléculas. El PCl_{5} sólido es [PCl_{4}]^{+}[PCl_{6}]^{−}, y el N_{2}O_{5} sólido, nitrato de nitroilo, [NO_{2}]^{+}[NO_{3}]^{−}. Muchos óxidos no son estequiométricos: la wustita es Fe_{0,95}O, y se escribe Fe_{1−x}O. A los huecos que dejan los hierros que faltan los compensan algunos Fe^{3+}: en $100$ oxígenos con $95$ hierros hacen falta $10$ de carga $3+$. Los nombres sistemáticos suponen composiciones exactas y aquí se quedan cortos. Tampoco dicen cómo están colocados los átomos: el rutilo y la anatasa son los dos dióxido de titanio, con cristales y usos distintos, y hay que añadir el nombre del mineral.`]}]},
formulas:[
{n:'Neutralidad',f:r`m\,z_++n\,z_-=0`,d:r`Para $\mathrm{M}_m\mathrm{X}_n$, con cargas $z_+$ y $z_-$ con su signo.`},
{n:'Subíndices',f:r`m=\frac{\operatorname{mcm}}{z_+},\qquad n=\frac{\operatorname{mcm}}{|z_-|}`,d:r`$\operatorname{mcm}$ es el mínimo común múltiplo de las dos cargas en valor absoluto.`},
{n:'Estado del átomo central en un oxoanión',f:r`x=2n_{\mathrm O}-n_{\mathrm H}+q`,d:r`Para $\mathrm{H}_{n_H}\mathrm{X}\mathrm{O}_{n_O}^{\,q}$ con un solo átomo central y sin peróxidos.`}],
ejemplo:{t:'De la fórmula al nombre',p:[
'Nombra el Fe_{2}(SO_{4})_{3} y di cuántos átomos tiene cada unidad de fórmula.',
{pasos:[
['Anión','SO_{4}^{2−}: sulfato.'],
['Carga del hierro',r`$2x+3\cdot(-2)=0$, y $x=+3$.`],
['Nombre','Sulfato de hierro(III). Con prefijos, tris(sulfato) de dihierro.'],
['Átomos',r`$2+3\cdot(1+4)=17$.`]]}],
fin:['Comprobación de cargas: dos hierros aportan +6 y tres sulfatos, −6. Se usa «tris» y no «tri» porque el grupo que se repite es complejo y «trisulfato» sería otro ion.'],
comprueba:[['3*2/2',3,''],['2+3*(1+4)',17,''],['2*4-0-1',7,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos iones cloruro hay en la fórmula del cloruro de aluminio?',calc:'3/1',r:3,u:'',pista:'Al^{3+} y Cl^{−}.',sol:r`Hacen falta $3$: AlCl_{3}.`},
{nivel:'base',p:'¿Cuántos átomos en total tiene la fórmula del óxido de hierro(III)?',calc:'6/3+6/2',r:5,u:'',pista:'Fe_{2}O_{3}.',sol:r`$2+3=5$.`},
{nivel:'intermedio',p:'¿Cuántos átomos de oxígeno hay en una unidad de fórmula de nitrato de calcio?',calc:'2*3',r:6,u:'',pista:'Ca^{2+} y NO_{3}^{−}.',sol:r`Ca(NO_{3})_{2}: $2\cdot3=6$.`},
{nivel:'intermedio',p:'¿Y de hidrógeno en el sulfato de cobre(II) pentahidrato?',calc:'5*2',r:10,u:'',pista:'Cada agua tiene dos.',sol:r`$5\cdot2=10$.`},
{nivel:'carrera',p:'¿Qué estado de oxidación tiene el fósforo en el dihidrogenofosfito, H_{2}PO_{3}^{−}? Aplica las reglas habituales, sin mirar la estructura.',calc:'2*3-2-1',r:3,u:'',pista:r`$2n_O-n_H+q$.`,sol:r`$6-2-1=3$.`},
{nivel:'carrera',p:'En una wustita de fórmula Fe_{0,95}O, ¿qué porcentaje de los hierros es Fe(III)?',calc:'(2-2*0.95)/0.95',r:10.5,u:'%',pista:r`Si $y$ es la cantidad de Fe(III), $3y+2(0,95-y)=2$.`,sol:r`$y=2-1,90=0,10$, y $\frac{0,10}{0,95}=0,105$, un $10,5\ud{\%}$.`}],
errores:[
['Poner el número romano con un espacio o como subíndice','Se escribe hierro(III), pegado. No es un subíndice: es el estado de oxidación.'],
['Confundir sulfuro, sulfito y sulfato','S^{2−}, SO_{3}^{2−} y SO_{4}^{2−}. Son tres sustancias muy distintas.'],
['Quitar el paréntesis','CaOH_{2} no es Ca(OH)_{2}: en la primera fórmula solo hay un oxígeno.']],
test:[
['base','¿Cuál es la fórmula del sulfuro de sodio?',['Na_{2}S','NaS','Na_{2}SO_{4}'],0,'Na^{+} y S^{2−}.'],
['base','¿Cómo se llama el CuO?',['óxido de cobre(I)','dióxido de cobre','óxido de cobre(II)'],2,'El cobre está en +2.'],
['base','¿Qué ion es el nitrato?',['NO_{2}^{−}','NO_{3}^{−}','N^{3−}'],1,'NO_{2}^{−} es el nitrito y N^{3−}, el nitruro.'],
['intermedio','El ácido que da el anión clorito es el…',['cloroso','clórico','clorhídrico'],0,'-oso da -ito.'],
['intermedio','¿Cuál es la fórmula del fosfato de magnesio?',['MgPO_{4}','Mg_{2}(PO_{4})_{3}','Mg_{3}(PO_{4})_{2}'],2,'Seis cargas de cada signo.'],
['intermedio','¿Qué es el bicarbonato de sodio?',['Na_{2}CO_{3}','NaHCO_{3}','NaHCO_{2}'],1,'Hidrogenocarbonato de sodio.'],
['carrera','En la nomenclatura de adición, el grupo OH se llama…',['hidrido','oxido','hidroxido'],2,'Sin tilde, como ligando.'],
['carrera','¿Qué indica el nombre hidridodihidroxidooxidofósforo?',['Que hay un hidrógeno unido al fósforo','Que hay tres hidrógenos ácidos','Que el fósforo está en +5'],0,'El H_{3}PO_{3} solo tiene dos hidrógenos ácidos.'],
['carrera','¿Qué hay en el PCl_{5} sólido?',['Moléculas PCl_{5} apiladas','Iones PCl_{4}^{+} y PCl_{6}^{−}','Iones P^{5+} y Cl^{−}'],1,'En fase gaseosa sí hay moléculas PCl_{5}.']],
resumen:['Los subíndices salen de igualar las cargas de los iones.','En los compuestos binarios valen tres sistemas: prefijos, número romano o carga.','-oso da -ito e -ico da -ato.','La nomenclatura de adición describe la estructura y sirve para cualquier oxoácido o complejo.'],
fuentes:[['OpenStax · Química 2ed, 2.7 Nomenclatura química',OS+'2-7-nomenclatura-quimica'],['Wikipedia · Nomenclatura IUPAC de los compuestos inorgánicos','https://es.wikipedia.org/wiki/Nomenclatura_IUPAC'],['Wikipedia · Estado de oxidación',wiki('Estado de oxidación')]]
})

ampliar('Q02.09',{
minutos:50,
pregunta:'¿Por qué el oro es amarillo y la plata no?',
clave:r`Por la **relatividad**. En un átomo con muchos protones, los electrones $s$ se mueven cerca del núcleo a más de la mitad de la velocidad de la luz. Eso los hace más pesados, contrae sus orbitales y cambia las energías. En el oro, el salto entre $5d$ y $6s$ baja hasta el azul, y el metal lo absorbe.`,
objetivos:['Estimar cuándo importa la relatividad en un átomo.','Explicar el color del oro y la liquidez del mercurio.','Describir cómo se fabrican los elementos superpesados.','Calcular ritmos de producción y discutir la isla de estabilidad.'],
requiere:['Q01.06','Q02.02'],
abre:['F12.06','F15.05'],
matematicas:[
{t:'El factor de Lorentz',p:[
r`$\gamma=\frac{1}{\sqrt{1-(v/c)^2}}$ mide lo relativista que es algo. A $v=0,1c$ vale $1,005$: casi nada. A $0,6c$, $1,25$. A medida que $v$ se acerca a $c$ crece sin límite.`]}],
niveles:{
base:[
{t:'Electrones muy rápidos',p:[
r`En el modelo de Bohr, el electrón más interno se mueve a una fracción de la velocidad de la luz que depende de los protones:`,
{f:r`\frac vc\approx\frac{Z}{137}`},
r`En el hidrógeno es un $0,7\ud{\%}$ y no importa. En el oro, $\frac{79}{137}=0,58$. A esa velocidad la inercia del electrón aumenta y su orbital encoge alrededor de un $18\ud{\%}$. Los orbitales $s$ de fuera también se contraen, porque pasan un rato junto al núcleo.`,
'El efecto directo es que los electrones 6s quedan más sujetos de lo que la tabla haría esperar.']},
{t:'Dos rarezas que se ven a simple vista',p:[
{lista:['**El oro es amarillo.** Los 6s bajan y los 5d suben. El salto entre ellos cae en la luz azul. Un metal que absorbe el azul se ve amarillo. En la plata ese salto está en el ultravioleta y refleja todos los colores.','**El mercurio es líquido.** Sus dos electrones 6s están tan sujetos que apenas participan en el enlace metálico. Los átomos se unen poco y el metal funde a −39 °C.']},
'Los cálculos sin relatividad predicen un oro parecido a la plata, y un mercurio sólido a temperatura ambiente. También explican una parte importante del voltaje de la batería de plomo de los coches: unos 1,7 de sus 2,1 voltios, según un cálculo de 2011.']}],
intermedio:[
{t:'Dos efectos, uno directo y otro indirecto',p:[
{tabla:{cab:['Orbitales','Qué les pasa','Por qué'],filas:[['s y, algo menos, p','Se contraen y bajan de energía','Se acercan mucho al núcleo'],['d y f','Se expanden y suben','Los s contraídos los apantallan mejor'],['p, d y f','Se dividen en dos','Interacción espín-órbita']]}},
'Consecuencias en la tabla:',
{lista:['El oro tiene una afinidad electrónica enorme para un metal, 223 kJ/mol, y forma el ion Au^{−} en el CsAu.','El radio del oro es algo menor que el de la plata.','El talio, el plomo y el bismuto prefieren un estado dos unidades menor: es el par inerte ([[Q02.07]]).','El volframio y sus vecinos alcanzan estados altos con más facilidad, porque los 5d están más disponibles.']}]},
{t:'Elementos superpesados',p:[
'A partir del 104 se les llama transactínidos o superpesados. No existen en la naturaleza. Se fabrican lanzando un haz de iones contra una lámina de un elemento pesado, para que alguna vez dos núcleos se fundan:',
{f:r`^{249}_{98}\mathrm{Cf}+{}^{48}_{20}\mathrm{Ca}\rightarrow{}^{294}_{118}\mathrm{Og}+3\,^1_0\mathrm n`},
'Del oganesón se han detectado muy pocos átomos, cinco o seis, y cada uno dura menos de una milésima de segundo. Se identifican por la cadena de partículas alfa que emiten, que termina en núcleos conocidos.',
'Aun así se hace química con ellos, átomo a átomo. Se ha comprobado que el copernicio (112) se adhiere débilmente al oro, como un mercurio más volátil.']}],
carrera:[
{t:'Las energías según Dirac',p:[
r`La ecuación de Dirac da para el $1s$ de un átomo con un electrón y núcleo puntual`,
{f:r`E_{1s}=m_ec^2\left[\sqrt{1-(Z\alpha)^2}-1\right],\qquad\alpha=\frac{1}{137,036}`},
r`Al desarrollar en serie, el primer término es el de Bohr, $-\frac12m_ec^2(Z\alpha)^2$, y el siguiente, $-\frac18m_ec^2(Z\alpha)^4$. Para el oro la diferencia es del $10\ud{\%}$. La fórmula deja de tener sentido en $Z=137$. Con el tamaño real del núcleo, el límite pasa a unos $173$: a partir de ahí el nivel $1s$ cae tan hondo que el vacío podría crear pares electrón-positrón. No es una prohibición de que exista el átomo, como se lee a veces.`,
r`Para cálculos con moléculas se usan pseudopotenciales relativistas, que sustituyen los electrones internos por un campo equivalente, o hamiltonianos aproximados de dos componentes ([[Q06.11]]).`]},
{t:'La isla de estabilidad',p:[
r`Los núcleos pesados tienden a fisionarse por la repulsión entre protones. Los que tienen capas completas resisten más. La teoría sitúa la próxima capa de neutrones en $N=184$ y la de protones en $114$, $120$ o $126$, según el modelo. Cerca de ahí habría núcleos de vida mucho más larga: la **isla de estabilidad**.`,
r`Los datos apuntan en esa dirección. Del copernicio 277 al 285, con ocho neutrones más, la vida pasa de menos de un milisegundo a unos $30$ segundos. Pero las reacciones posibles dan núcleos con pocos neutrones. El flerovio más pesado conocido tiene $N=175$ o $176$, y no se sabe cómo llegar a $184$.`]},
{t:'¿Sigue mandando la columna?',p:[
r`En el oganesón, el espín-órbita separa mucho los $7p_{1/2}$ de los $7p_{3/2}$. Los cálculos predicen que sería sólido a temperatura ambiente, que aceptaría un electrón y que su nube sería casi uniforme, sin capas marcadas. Un gas noble que ni es gas ni es noble. En el octavo periodo, los $8s$, $5g$, $7d$, $6f$ y $8p_{1/2}$ tendrían energías tan próximas que la configuración perdería su valor para predecir la química.`]}]},
formulas:[
{n:'Velocidad del electrón interno',f:r`\frac vc\approx Z\alpha=\frac{Z}{137,036}`,d:r`Electrón $1s$ en el modelo de Bohr.`},
{n:'Contracción relativista',f:r`\frac{a}{a_0}=\frac1\gamma=\sqrt{1-(Z\alpha)^2}`,d:r`Estimación para el radio del $1s$.`},
{n:'Energía de Dirac del 1s',f:r`E=m_ec^2\left[\sqrt{1-(Z\alpha)^2}-1\right]`,d:r`$m_ec^2=511\ud{keV}$. Un electrón y núcleo puntual.`},
{n:'Ritmo de una reacción nuclear',f:r`\dot N=n_{\text{sup}}\,\sigma\,I`,d:r`$n_{\text{sup}}$: núcleos del blanco por unidad de superficie. $I$: proyectiles por segundo. $\sigma$: sección eficaz, con $1\ud{pb}=10^{-40}\ud{m^2}$.`}],
ejemplo:{t:'Cuánto tarda en aparecer un átomo de oganesón',p:[
r`Un blanco de ^{249}Cf de $0,35\ud{mg/cm^2}$ recibe $1,5\cdot10^{13}$ iones de calcio por segundo. La sección eficaz es de $0,5\ud{pb}$. ¿Cuántos átomos se forman al día?`,
{pasos:[
['Núcleos del blanco',r`$\frac{0,35\cdot10^{-3}}{249}\cdot6,022\cdot10^{23}=8,46\cdot10^{17}\ud{cm^{-2}}=8,46\cdot10^{21}\ud{m^{-2}}$.`],
['Ritmo',r`$8,46\cdot10^{21}\cdot0,5\cdot10^{-40}\cdot1,5\cdot10^{13}=6,35\cdot10^{-6}\ud{s^{-1}}$.`],
['Por día',r`$6,35\cdot10^{-6}\cdot86\,400=0,55$ átomos.`]]}],
fin:['Y solo si se detectaran todos. En los experimentos reales se han visto unos pocos en meses de haz, porque la intensidad y la eficacia fueron menores.'],
comprueba:[['0.35e-3[g/cm^2]/(249[g/mol])*6.022e23[1/mol]',8.46e21,'1/m^2'],['8.46e21[1/m^2]*0.5e-40[m^2]*1.5e13[1/s]*1[d]',.548,''],['(1-sqrt(1-(79/137.036)^2))*100',18.3,''],['511[keV]*(1-sqrt(1-(79/137.036)^2))/(0.5*511[keV]*(79/137.036)^2)',1.101,'']]},
ejercicios:[
{nivel:'base',p:r`¿A qué fracción de la velocidad de la luz se mueve un electrón $1s$ del mercurio ($Z=80$)?`,calc:'80/137.036',r:.584,u:'',pista:r`$\frac{Z}{137}$.`,sol:r`$\frac{80}{137,036}=0,584$.`},
{nivel:'base',p:r`¿Cuántos neutrones tiene el oganesón 294 ($Z=118$)?`,calc:'294-118',r:176,u:'',pista:r`$A-Z$.`,sol:r`$294-118=176$.`},
{nivel:'intermedio',p:r`¿Cuánto vale $\gamma$ para el electrón $1s$ del plomo ($Z=82$)?`,calc:'1/sqrt(1-(82/137.036)^2)',r:1.248,u:'',pista:r`$\frac vc=0,598$.`,sol:r`$\frac{1}{\sqrt{1-0,358}}=1,248$.`},
{nivel:'intermedio',p:'El oro absorbe luz de energía superior a unos 2,4 eV. ¿A qué longitud de onda corresponde?',calc:'6.626e-34[J*s]*2.998e8[m/s]/(2.4[eV])',r:517,u:'nm',pista:r`$\lambda=\frac{1240}{E}$.`,sol:r`$\frac{1240}{2,4}=517\ud{nm}$. Refleja el verde, el amarillo y el rojo, y absorbe el azul.`},
{nivel:'carrera',p:r`Calcula con la fórmula de Dirac la energía de enlace del $1s$ del U^{91+} ($Z=92$), en kiloelectronvoltios.`,calc:'511[keV]*(1-sqrt(1-(92/137.036)^2))',r:132.3,u:'keV',pista:r`$Z\alpha=0,6714$.`,sol:r`$511\,(1-\sqrt{1-0,4507})=132,3\ud{keV}$. Bohr da $115$. El valor medido es $131,8$: el núcleo no es un punto.`},
{nivel:'carrera',p:r`Con una sección eficaz de $1,0\ud{pb}$, un blanco de $1,0\cdot10^{22}$ núcleos por metro cuadrado y $6,0\cdot10^{12}$ proyectiles por segundo, ¿cuántos días hay que esperar de media por cada átomo?`,calc:'1/(1e22[1/m^2]*1e-40[m^2]*6e12[1/s])/(1[d])',r:1.93,u:'',pista:r`$\dot N=n\sigma I$, y el tiempo es su inverso.`,sol:r`$\dot N=6,0\cdot10^{-6}\ud{s^{-1}}$. $\frac{1}{\dot N}=1,67\cdot10^5\ud{s}=1,93$ días.`}],
errores:[
['Creer que la relatividad solo importa en astronomía','Está en el color de un anillo y en el arranque de un coche.'],
['Decir que ningún elemento puede pasar de Z = 137','Ese límite supone un núcleo puntual. Con el tamaño real se va a unos 173, y tampoco entonces es una prohibición.'],
['Pensar que la isla de estabilidad da elementos estables','Se esperan vidas más largas, quizá de minutos, días o años. No estables como el plomo.']],
test:[
['base','¿Qué átomo tiene los electrones internos más rápidos?',['El uranio','El hierro','El carbono'],0,r`Van como $\frac{Z}{137}$.`],
['base','¿Por qué es amarillo el oro?',['Porque emite luz amarilla','Porque refleja el azul','Porque absorbe el azul'],2,'Refleja el resto.'],
['base','Los elementos más pesados que el uranio se obtienen sobre todo…',['en minas muy profundas','en laboratorios y reactores','en meteoritos ricos en hierro'],1,'Solo hay trazas naturales de neptunio y plutonio.'],
['intermedio','¿Qué les pasa a los orbitales d por la relatividad?',['Se contraen','Se expanden','No cambian'],1,'Los s contraídos los apantallan mejor.'],
['intermedio','¿Cómo se identifica un átomo superpesado?',['Por su cadena de desintegraciones alfa','Por su color','Pesándolo en una balanza de precisión'],0,'Termina en núcleos ya conocidos.'],
['intermedio','¿Por qué es líquido el mercurio?',['Porque es muy denso','Porque es radiactivo y se calienta','Porque sus 6s apenas participan en el enlace'],2,'Están muy sujetos.'],
['carrera','¿Dónde se espera la próxima capa cerrada de neutrones?',['En N = 126','En N = 184','En N = 100'],1,'La de 126 es la del plomo 208.'],
['carrera','La primera corrección de Dirac a la energía de Bohr va como…',[r`$(Z\alpha)^2$`,r`$Z\alpha$`,r`$(Z\alpha)^4$`],2,r`El término $(Z\alpha)^2$ es el de Bohr.`],
['carrera','Según los cálculos, el oganesón sería…',['sólido a temperatura ambiente','un gas más inerte que el helio','un metal alcalino'],0,'El espín-órbita altera su capa externa.']],
resumen:[r`La velocidad de los electrones internos crece con $Z$, y con ella los efectos relativistas.`,'Los orbitales s se contraen y los d y f se expanden.','De ahí vienen el color del oro, el mercurio líquido y el par inerte.','Los superpesados se fabrican átomo a átomo, y se busca una isla de núcleos más estables.'],
fuentes:[['Wikipedia · Química cuántica relativista',wiki('Química cuántica relativista')],['Wikipedia · Isla de estabilidad',wiki('Isla de estabilidad')],['Wikipedia · Oganesón',wiki('Oganesón')],['Ahuja y otros · Relativity and the lead-acid battery (2011)','https://arxiv.org/abs/1008.4872']]
})

ampliar('Q02.10',{
minutos:50,
revisada:'2026-12-31',
pregunta:'Un móvil lleva unos treinta elementos. ¿Se puede acabar alguno?',
clave:r`Los átomos no se gastan, salvo el helio que escapa al espacio y los que se desintegran. Lo que se agota son los **yacimientos concentrados**. Reunir un metal disperso cuesta energía y dinero. Por eso importan tres cosas: cuánto hay concentrado, quién lo controla y cuánto se recicla.`,
objetivos:['Distinguir recurso, reserva y abundancia.','Calcular el cociente entre reservas y producción y ver sus límites.','Seguir un metal a lo largo de varios ciclos de reciclaje.','Estimar el trabajo mínimo de separación y el efecto del crecimiento.'],
requiere:['Q02.01','Q01.10'],
abre:['Q05.10','Q13.11'],
matematicas:[
{t:'Años de reservas',p:[
r`Si hay $R$ y se gasta $P$ cada año, alcanza para $\frac RP$ años, siempre que nada cambie. Es una foto fija, no un pronóstico.`]},
{nivel:'carrera',t:'Sumar un consumo que crece',p:[
r`Si el consumo empieza en $P$ y crece con una tasa continua $r$, lo gastado hasta el año $t$ es $\int_0^tPe^{rt'}\,\dd t'=\frac Pr(e^{rt}-1)$. Al igualarlo a $R$ se despeja $t=\frac1r\ln\left(1+\frac{rR}{P}\right)$.`]}],
niveles:{
base:[
{t:'Abundante no es lo mismo que disponible',p:[
{tabla:{cab:['Palabra','Significado'],filas:[['Abundancia','Cuánto hay en la corteza, esté como esté'],['Recurso','Concentraciones que podrían llegar a explotarse'],['Reserva','La parte que se puede extraer hoy de forma rentable']]}},
'Las tierras raras no son raras. El cerio abunda casi tanto como el cobre. Pero están repartidas, mezcladas entre sí y cuesta separarlas. El oro es escaso de verdad, unos 4 miligramos por tonelada de corteza, y se explota porque en algunos sitios la naturaleza lo ha concentrado mil veces.',
'Las reservas cambian con el precio y con la técnica. Las del litio han crecido año tras año, aunque se extrae más que nunca, porque se ha buscado más.']},
{t:'Quién lo tiene',p:[
'Datos del Servicio Geológico de Estados Unidos para 2025:',
{tabla:{cab:['Elemento','Producción mundial','Reservas','Primer productor'],filas:[['Tierras raras (en óxidos)','390 000 t','Más de 85 millones de t','China, 270 000 t'],['Litio','290 000 t','37 millones de t','Australia, 92 000 t'],['Galio (primario)','900 t','Subproducto del aluminio','China, 99 %']]}},
'La producción de litio no incluye la de Estados Unidos, que no se publica. El 88 % del litio se usa en baterías, y el primer uso mundial de las tierras raras son los imanes.',
'El riesgo a corto plazo no es que se acaben, sino que un solo país pueda cortar el suministro. La Unión Europea tiene una lista de 34 materias primas críticas, 17 de ellas estratégicas. Para estas se ha fijado como metas para 2030 extraer el 10 % de lo que consume, procesar el 40 %, reciclar el 25 % y no depender de un solo país externo en más del 65 %.']}],
intermedio:[
{t:'Subproductos: el problema del galio',p:[
r`Muchos elementos no tienen minas propias. El galio se obtiene del aluminio, el indio del cinc, el telurio del cobre y el helio del gas natural. Aunque se dispare la demanda de indio para pantallas, nadie extrae más cinc por eso. La oferta apenas responde al precio.`,
r`El helio es un caso aparte. Se forma en la corteza por desintegración alfa del uranio y el torio, a lo largo de millones de años. Cuando se suelta, sube y acaba escapando al espacio. Los imanes superconductores de las resonancias de los hospitales dependen de él.`]},
{t:'Reciclar, vuelta a vuelta',p:[
r`Si en cada ciclo se recupera una fracción $\eta$, tras $n$ ciclos queda $\eta^n$. Y la suma de todo el uso que da una tonelada es una serie geométrica:`,
{f:r`1+\eta+\eta^2+\ldots=\frac{1}{1-\eta}`},
r`Con un $50\ud{\%}$, cada tonelada se usa dos veces. Con un $90\ud{\%}$, diez. Pasar del $90$ al $95$ la duplica otra vez. Las últimas pérdidas son las que más cuentan.`,
r`La fracción de cada ciclo es el producto de tres: lo que se recoge, lo que se separa y lo que se recupera al fundir. Con $0,45\cdot0,80\cdot0,95$ queda $0,34$. Casi siempre falla la recogida. El plomo de las baterías de coche se recicla en más de un $95\ud{\%}$ en Europa y Estados Unidos, y de las tierras raras se recuperan cantidades muy pequeñas.`]}],
carrera:[
{t:'El precio termodinámico de separar',p:[
r`Extraer un mol de un componente que está en fracción molar $x$ de una mezcla ideal muy grande cuesta como mínimo`,
{f:r`W_{\text{mín}}=RT\ln\frac1x`},
r`Para $x=10^{-6}$, a $298\ud{K}$, son $34\ud{kJ/mol}$. Es poco: menos que evaporar un mol de agua. El logaritmo hace que diluir mil veces más solo añada $17\ud{kJ/mol}$. Pero los procesos reales gastan de cientos a miles de veces el mínimo, porque hay que mover y moler toda la roca. En la práctica el coste va como $\frac1x$, la masa que se trata, y no como su logaritmo.`,
r`Eso explica por qué sale a cuenta la **minería urbana**: una tonelada de móviles viejos tiene más oro que una tonelada de mineral, muchas veces más. La dificultad está en que lleva cincuenta elementos a la vez, aleados y pegados.`]},
{t:'Crecer cambia las cuentas',p:[
r`Con reservas para $128$ años al ritmo actual y un consumo que crece un $5\ud{\%}$ anual, el plazo baja a $\frac{1}{0,05}\ln(1+0,05\cdot128)=40$ años. Con el mismo crecimiento y el doble de reservas, a $52$. **Duplicar lo que hay añade solo doce años.** Frenar el crecimiento o reciclar pesa más que encontrar yacimientos.`,
r`El modelo es simple a propósito. Ni las reservas son fijas ni el consumo crece siempre igual. Se han anunciado muchos agotamientos que no llegaron. Sirve para ver qué variable importa, no para poner fechas.`]},
{t:'Sustituir',p:[
r`La química ofrece alternativas. Las baterías de fosfato de hierro no llevan cobalto ni níquel. Las de ion sodio no llevan litio, y a cambio almacenan menos energía por kilo. En los imanes de neodimio, repartir el disprosio solo en los bordes de los granos ahorra gran parte. Hay catalizadores de hierro para reacciones que usaban paladio. Al comparar opciones se mira el ciclo de vida entero: extracción, uso, duración y final ([[Q13.11]]).`]}]},
formulas:[
{n:'Cociente reservas/producción',f:r`T=\frac RP`,d:'En años. Supone consumo constante y reservas fijas.'},
{n:'Con crecimiento continuo',f:r`T=\frac1r\ln\left(1+\frac{rR}{P}\right)`,d:r`$r$ es la tasa anual en tanto por uno.`},
{n:'Usos por reciclaje',f:r`N=\frac{1}{1-\eta}`,d:r`$\eta$ es la fracción recuperada en cada ciclo.`},
{n:'Trabajo mínimo de separación',f:r`W=RT\ln\frac1x`,d:r`Por mol extraído de una mezcla ideal muy grande, con fracción molar $x$.`}],
ejemplo:{t:'¿Cuánto litio queda?',p:[
r`Las reservas son de $37$ millones de toneladas y la producción, de $290\,000$ al año. Calcula el plazo con consumo constante, con un crecimiento del $5\ud{\%}$ y con ese crecimiento y reservas dobles.`,
{pasos:[
['Constante',r`$\frac{37\cdot10^6}{2,9\cdot10^5}=128$ años.`],
['Con crecimiento',r`$\frac{1}{0,05}\ln(1+0,05\cdot127,6)=20\cdot\ln7,38=40$ años.`],
['Reservas dobles',r`$20\cdot\ln(1+0,05\cdot255,2)=20\cdot\ln13,76=52$ años.`]]}],
fin:['Los recursos conocidos de litio son varias veces mayores que las reservas, y las baterías se pueden reciclar. No es una fecha de caducidad, pero sí una razón para diseñar baterías que se desmonten bien.'],
comprueba:[['37e6[t]/(2.9e5[t])',127.6,''],['ln(1+0.05*127.6)/0.05',40,''],['ln(1+0.05*255.2)/0.05',52.4,''],['8.314[J/mol/K]*298[K]*ln(1e6)',34.2,'kJ/mol']]},
ejercicios:[
{nivel:'base',p:'¿Qué porcentaje de las 390 000 t de tierras raras de 2025 produjo China, con 270 000 t?',calc:'270000[t]/(390000[t])',r:69.2,u:'%',pista:'Parte entre total.',sol:r`$\frac{270}{390}=0,692$, un $69,2\ud{\%}$.`},
{nivel:'base',p:'Un mineral de cobre tiene un 0,60 % de metal. ¿Cuántas toneladas de mineral hay que tratar para obtener 1,0 t, si se recupera todo?',calc:'1[t]/0.006',r:167,u:'t',pista:'Divide entre la fracción.',sol:r`$\frac{1}{0,006}=167\ud{t}$.`},
{nivel:'intermedio',p:'Se recoge el 60 % de unos aparatos, se separa el 85 % del metal y se recupera el 95 % al fundir. ¿Qué porcentaje vuelve al ciclo?',calc:'0.6*0.85*0.95',r:48.5,u:'%',pista:'Se multiplican.',sol:r`$0,60\cdot0,85\cdot0,95=0,4845$, un $48,5\ud{\%}$.`},
{nivel:'intermedio',p:'Si en cada ciclo se recupera el 80 % de un metal, ¿cuántas veces se usa de media cada tonelada extraída?',calc:'1/(1-0.8)',r:5,u:'',pista:r`$\frac{1}{1-\eta}$.`,sol:r`$\frac{1}{0,2}=5$.`},
{nivel:'carrera',p:r`¿Qué trabajo mínimo, en kilojulios por mol, cuesta extraer uranio del agua del mar a $298\ud{K}$? Su fracción molar es $2,5\cdot10^{-10}$.`,calc:'8.314[J/mol/K]*298[K]*ln(1/2.5e-10)',r:54.8,u:'kJ/mol',pista:r`$RT\ln\frac1x$, con $RT=2,478\ud{kJ/mol}$.`,sol:r`$2,478\cdot22,11=54,8\ud{kJ/mol}$. Lo caro no es eso, sino mover el agua: un kilo de uranio está en $300\,000$ toneladas.`},
{nivel:'carrera',p:'Un metal tiene reservas para 60 años al consumo actual. Si el consumo crece un 3 % continuo al año, ¿para cuántos años alcanza?',calc:'ln(1+0.03*60)/0.03',r:34.3,u:'',pista:r`$\frac1r\ln(1+rT)$.`,sol:r`$\frac{\ln2,8}{0,03}=34,3$ años.`}],
errores:[
['Leer las reservas como todo lo que queda','Son lo que hoy sale a cuenta extraer. Cambian con el precio y la técnica.'],
['Creer que las tierras raras son escasas','Son difíciles de separar y su producción está concentrada en pocos sitios.'],
['Pensar que reciclar el 90 % casi equivale al 100 %','Tras diez ciclos queda un 35 %.']],
test:[
['base','¿Qué es una reserva?',['Lo que se puede extraer hoy de forma rentable','Todo lo que hay en la corteza terrestre','Lo que guarda un país en sus almacenes'],0,'La abundancia es mucho mayor.'],
['base','¿Para qué se usa la mayor parte del litio?',['Medicinas','Vidrio','Baterías'],2,'Un 88 %, según los datos de 2026.'],
['base','¿Qué elemento se pierde de verdad al soltarlo?',['El cobre','El helio','El hierro'],1,'Escapa de la atmósfera.'],
['intermedio','¿Por qué no sube la producción de galio cuando sube su precio?',['Porque está prohibido extraerlo','Porque es un subproducto del aluminio','Porque ya no queda'],1,'Depende de cuánto aluminio se fabrique.'],
['intermedio','Reciclar pasa del 90 al 95 %. ¿Qué ocurre con los usos de cada tonelada?',['Se duplican','Suben un 5 %','No cambian'],0,'De diez a veinte.'],
['intermedio','¿Qué paso suele limitar el reciclaje de aparatos?',['La fundición','El transporte del metal puro','La recogida'],2,'Muchos se quedan en un cajón.'],
['carrera','El trabajo mínimo de separación crece con la dilución de forma…',['logarítmica','lineal','cuadrática'],0,r`$RT\ln\frac1x$.`],
['carrera','¿Por qué el coste real depende de la ley del mineral mucho más de lo que dice ese mínimo?',['Porque la entropía es negativa','Porque hay que mover y moler toda la roca','Porque los metales reaccionan entre sí'],1,'El gasto va con la masa tratada.'],
['carrera','Con un consumo que crece de forma exponencial, duplicar las reservas…',['duplica el plazo','lo reduce','lo alarga unos pocos años'],2,'El plazo va con el logaritmo.']],
resumen:['Los átomos no se gastan. Se agotan los yacimientos concentrados.','El riesgo inmediato es que la producción esté en pocas manos.','El reciclaje multiplica el uso, y las últimas pérdidas son las que más importan.','Con un consumo creciente, aumentar las reservas alarga poco el plazo.'],
fuentes:[['USGS · Mineral Commodity Summaries 2026: litio','https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf'],['USGS · Mineral Commodity Summaries 2026: tierras raras','https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-rare-earths.pdf'],['Comisión Europea · Materias primas críticas','https://commission.europa.eu/topics/competitiveness/critical-raw-materials_en'],['EuChemS · Tabla periódica de la escasez','https://www.euchems.eu/euchems-periodic-table/']]
})
