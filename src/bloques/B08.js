// Bloque B08 · Botánica
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]


ampliar('B08.01',{
minutos:50,
pregunta:'¿Qué tuvo que inventar un alga para vivir fuera del agua?',
clave:r`Casi todo. En el agua, un alga flota, bebe por toda su superficie y suelta los gametos al medio. En tierra pesa, se seca, se quema al sol y tiene que llevar el agua hacia arriba. Las plantas resolvieron cada problema con una pieza: cutícula, estomas, tejidos conductores, raíces, semillas y flores. La historia de las plantas es la historia de esos inventos.`,
objetivos:['Enumerar los problemas de vivir en tierra y sus soluciones.','Situar los grandes grupos de plantas en un árbol.','Explicar la alternancia de generaciones.','Calcular la altura máxima que alcanza el agua y fechar separaciones.'],
requiere:['B05.05','B03.02'],
abre:['B08.02','B08.03','B08.04','B08.05'],
matematicas:[
{t:'Presión y altura',p:[
r`Una columna de agua de altura $h$ pesa sobre su base con una presión $\rho g h$. Con $\rho=1000\ud{kg/m^3}$ y $g=9,81\ud{m/s^2}$, cada metro son $9810\ud{Pa}$, casi $0,01\ud{MPa}$.`]},
{nivel:'intermedio',t:'Relojes moleculares',p:[
r`Si dos linajes acumulan diferencias a ritmo constante, el tiempo de separación es $t=\frac{d}{2\mu}$: se divide entre dos porque el cambio ocurre en las dos ramas.`]}],
niveles:{
base:[
{t:'Seis problemas y seis piezas',p:[
{tabla:{cab:['Problema en tierra','Solución'],filas:[['Secarse','Cutícula de cera sobre la epidermis'],['Entonces no entra el CO₂','Estomas que se abren y se cierran'],['Sostenerse de pie','Paredes con lignina'],['Llevar agua y azúcar','Xilema y floema'],['Anclarse y beber','Raíces, casi siempre con hongos asociados'],['Reproducirse sin agua','Polen y semillas']]}},
'No llegaron todas a la vez. Los musgos tienen cutícula y estomas pero no vasos ni raíces verdaderas, y por eso son pequeños y viven en lo húmedo. Los helechos tienen vasos y aún sueltan esporas y necesitan agua para la fecundación. Las plantas con semilla se independizaron del agua.',
'Las primeras huellas de plantas en tierra son esporas de hace unos 470 millones de años, del Ordovícico.']},
{t:'El árbol, a grandes rasgos',p:[
{figura:esquema({alto:230,titulo:'Grandes grupos de plantas terrestres',piezas:[['linea',40,200,40,40],['linea',40,200,520,200],['texto',70,218,'algas verdes'],['linea',150,200,150,60],['texto',175,218,'musgos'],['linea',260,200,260,60],['texto',288,218,'helechos'],['linea',370,200,370,60],['texto',398,218,'coníferas'],['linea',480,200,480,60],['texto',500,218,'con flor'],['texto',120,150,'cutícula y estomas'],['texto',250,120,'vasos y lignina'],['texto',380,90,'semilla'],['texto',490,55,'flor y fruto'],['flecha',95,195,110,160,''],['flecha',205,195,230,130,''],['flecha',315,195,345,100,''],['flecha',425,195,455,65,'']]}),pie:'Cada invento aparece una sola vez y lo heredan todos los grupos de arriba.'},
'Hay unas 350 000 especies de plantas con flor y unas 1100 de coníferas. Las plantas hacen casi toda la producción de materia orgánica en tierra y buena parte del oxígeno que respiramos.']}],
intermedio:[
{t:'Dos vidas en una',p:[
'Las plantas alternan dos formas, una con una dotación de cromosomas y otra con dos. El **gametofito** es haploide y produce gametos. El **esporofito** es diploide y produce esporas.',
{tabla:{cab:['Grupo','Quién manda','Lo otro'],filas:[['Musgos','El gametofito, la alfombra verde','El esporofito, una cápsula que vive sobre él'],['Helechos','El esporofito, la fronda','Un gametofito diminuto en el suelo'],['Con semilla','El esporofito, el árbol','El gametofito reducido a unas pocas células: polen y saco embrionario']]}},
'La tendencia evolutiva es clara: el esporofito crece y el gametofito encoge hasta quedar protegido dentro de la planta madre. En una conífera, el gametofito masculino son tres células dentro de un grano de polen.',
'Nosotros no hacemos esto: nuestros gametos son células sueltas, no un organismo.']},
{t:'Un alga concreta',p:[
'Las plantas terrestres salieron de las **algas verdes** de agua dulce. Comparten con ellas la clorofila a y b, el almidón dentro del cloroplasto y la pared de celulosa. Los parientes vivos más cercanos son las zignematofíceas, algas filamentosas de charcas.',
'La vida en charcas que se secan explica mucho: ya tenían que soportar la desecación y la luz fuerte. Salir del agua fue, en parte, aprovechar lo que ya servía.']}],
carrera:[
{t:'El agua no sube por una bomba',p:[
r`La columna de agua en el xilema no se empuja desde abajo: se tira desde arriba. El agua que se evapora en la hoja deja la que queda bajo **tensión**, con presión negativa, y la cohesión entre moléculas transmite el tirón hasta la raíz ([[B08.07]]).`,
r`Para llegar a $100\ud{m}$ hace falta vencer el peso de la columna, $\rho g h=0,98\ud{MPa}$, más el rozamiento. El agua en tensión puede romperse y formar una burbuja, la **cavitación**, y ese vaso queda inservible.`,
{f:r`\Psi=\Psi_s+\Psi_p`},
r`El **potencial hídrico** suma el efecto de los solutos, siempre negativo, y el de la presión. El agua va de donde es mayor a donde es menor. En el aire seco llega a $-100\ud{MPa}$, y por eso la planta pierde agua sin remedio mientras tenga los estomas abiertos.`]},
{t:'Fechar el desembarco',p:[
r`Los fósiles dan una edad mínima: las esporas más antiguas tienen unos 470 millones de años, y la primera planta con tejido conductor reconocible, *Cooksonia*, unos 430. Los relojes moleculares suelen dar fechas más antiguas, de 500 a 515 millones de años, porque cuentan desde la separación de los linajes y no desde el primer fósil que se conserva.`,
{f:r`t=\frac{d}{2\mu}`},
r`La discrepancia es normal y tiene dos causas: el registro fósil es incompleto, y el reloj supone un ritmo constante que en realidad varía entre linajes. Se corrige calibrando con fósiles bien datados.`]},
{t:'Lo que cambió el planeta',p:[
r`Las plantas no se adaptaron a la tierra: la transformaron. Sus raíces y sus ácidos aceleraron la meteorización de las rocas, lo que consumió CO₂ y enfrió el clima. El carbono enterrado en los bosques del Carbonífero subió el oxígeno hasta cerca del $30\ud{\%}$, y con él aparecieron insectos gigantes. Esos mismos bosques son hoy el carbón que quemamos.`,
r`La lignina es difícil de degradar. Durante millones de años casi nada supo hacerlo, y la materia se acumuló. Cuando ciertos hongos aprendieron, hacia el final del Carbonífero, la acumulación cayó.`]}]},
formulas:[
{n:'Presión de una columna de agua',f:r`p=\rho g h`,d:'Lo que hay que vencer para subir el agua esa altura.'},
{n:'Potencial hídrico',f:r`\Psi=\Psi_s+\Psi_p`,d:'En megapascales. El agua va hacia el valor menor.'},
{n:'Reloj molecular',f:r`t=\frac{d}{2\mu}`,d:r`$d$, diferencias por posición; $\mu$, ritmo por año y rama.`},
{n:'Relación entre superficie y volumen',f:r`\frac SV=\frac{2}{e}`,d:'En una lámina de grosor e. Una hoja fina capta mucha luz con poca materia.'}],
ejemplo:{t:'¿Hasta dónde puede subir el agua?',p:[
r`Una secuoya mide $110\ud{m}$. El agua en sus hojas está a $-1,9\ud{MPa}$ y en el suelo, a $-0,1$. ¿Hay tirón suficiente? ¿Cuánto queda para el rozamiento?`,
{pasos:[
['Peso de la columna',r`$1000\cdot9,81\cdot110=1,08\cdot10^6\ud{Pa}=1,08\ud{MPa}$.`],
['Diferencia disponible',r`$-0,1-(-1,9)=1,8\ud{MPa}$.`],
['Sobra',r`$1,8-1,08=0,72\ud{MPa}$ para vencer el rozamiento de los vasos.`],
['Altura máxima',r`Si el límite de tensión fuera $-2,0\ud{MPa}$ y el rozamiento costara lo mismo por metro, la altura tope rondaría los $130\ud{m}$.`]]}],
fin:['Los árboles más altos medidos rondan los 116 metros. El límite real combina tensión, rozamiento y el riesgo de cavitación, y también que arriba las hojas reciben menos agua y crecen peor.'],
comprueba:[['1000[kg/m^3]*9.81[m/s^2]*110[m]',1.079,'MPa'],['(1.9-0.1)-1000*9.81*110/1e6',.721,'']]},
ejercicios:[
{nivel:'base',p:'¿Qué presión, en megapascales, ejerce una columna de agua de 30 m?',calc:'1000[kg/m^3]*9.81[m/s^2]*30[m]',r:.294,u:'MPa',pista:r`$\rho g h$.`,sol:r`$1000\cdot9,81\cdot30=294\,300\ud{Pa}=0,294\ud{MPa}$.`},
{nivel:'base',p:'Hay unas 350 000 especies de plantas con flor y 1100 de coníferas. ¿Cuántas veces más hay de las primeras?',calc:'350000/1100',r:318,u:'',pista:'Divide.',sol:r`$\frac{350\,000}{1100}=318$ veces.`},
{nivel:'intermedio',p:'Dos linajes difieren en el 4 % de las posiciones de un gen que cambia al 0,1 % por millón de años y rama. ¿Cuántos millones de años hace que se separaron?',calc:'0.04/(2*0.001)',r:20,u:'',pista:r`$\frac{d}{2\mu}$.`,sol:r`$\frac{0,04}{0,002}=20$ millones de años.`},
{nivel:'intermedio',p:'Una hoja tiene 0,2 mm de grosor. ¿Cuál es su relación entre superficie y volumen, en mm⁻¹, contando las dos caras?',calc:'2/0.2',r:10,u:'',pista:r`$\frac2e$.`,sol:r`$\frac{2}{0,2}=10$ por milímetro. Un tallo cilíndrico de 1 cm de radio da $0,2$.`},
{nivel:'carrera',p:'El potencial hídrico de una célula es −0,8 MPa por los solutos y +0,5 por la presión de la pared. ¿Cuánto vale en total, en MPa?',calc:'-0.8[MPa]+0.5[MPa]',r:-.3,u:'MPa',pista:'Suma los dos términos.',sol:r`$-0,3\ud{MPa}$. Tomará agua de cualquier sitio con un potencial mayor, como un suelo a $-0,05$.`},
{nivel:'carrera',p:'Las esporas más antiguas tienen 470 millones de años y el reloj molecular da 505. ¿Qué porcentaje de diferencia hay respecto al reloj?',calc:'(505-470)/505',r:6.93,u:'%',pista:'Divide la diferencia entre 505.',sol:r`$\frac{35}{505}=6,93\ud{\%}$. Es pequeña, y se explica por lo incompleto del registro fósil.`}],
errores:[
['Llamar plantas a todas las algas','Las algas pardas y rojas son linajes distintos. Solo las verdes son parientes de las plantas.'],
['Pensar que el esporofito y el gametofito son especies diferentes','Son dos fases de la misma.'],
['Creer que el agua sube empujada desde la raíz','Se tira desde las hojas. La presión radical existe pero es pequeña.']],
test:[
['base','¿Para qué sirve la cutícula?',['Para absorber la luz del sol con más eficacia','Para fijar el nitrógeno del aire','Para evitar perder agua'],2,'Es una capa de cera.'],
['base','¿Qué grupo no tiene vasos conductores?',['Las coníferas','Los musgos','Los helechos'],1,'Por eso son pequeños.'],
['base','¿De qué algas proceden las plantas terrestres?',['De las rojas','De las pardas','De las verdes'],2,'Comparten pigmentos y almidón.'],
['intermedio','¿Qué fase produce esporas?',['El gametofito','El esporofito','Las dos por igual'],1,'Es la diploide.'],
['intermedio','¿Qué domina en un helecho?',['El gametofito','Ninguno, son iguales','El esporofito'],2,'La fronda que vemos.'],
['intermedio','¿Qué permitió independizarse del agua para la fecundación?',['Los estomas','La cutícula','El polen'],2,'Lleva el gameto por el aire.'],
['carrera','¿Cómo está el agua dentro del xilema de un árbol alto?',['A presión atmosférica','A mucha presión positiva','A presión negativa, en tensión'],2,'Se tira desde las hojas.'],
['carrera','¿Por qué el reloj molecular da fechas más antiguas que los fósiles?',['Porque los fósiles de plantas siempre están mal datados','Porque el registro es incompleto y el ritmo varía','Porque las plantas no dejan fósiles'],1,'Se corrige con calibraciones.'],
['carrera','¿Qué efecto tuvo enterrar lignina en el Carbonífero?',['Subió el oxígeno de la atmósfera','Bajó el oxígeno','No cambió nada'],0,'Y dejó las reservas de carbón.']],
resumen:['Vivir en tierra exigió cutícula, estomas, vasos, raíces, semillas y flores.','Las plantas vienen de algas verdes de agua dulce.','Alternan esporofito y gametofito, y el segundo se reduce a lo largo de la evolución.','El agua sube por tensión, y eso impone un límite a la altura.'],
fuentes:[BIO('25.1','Early Plant Life','25-1-early-plant-life'),BIO('25.2','Green Algae: Precursors of Land Plants','25-2-green-algae-precursors-of-land-plants'),wiki('Embryophyta','Embryophyta')]
})

ampliar('B08.02',{
minutos:50,
pregunta:'¿Por qué un musgo nunca llega a ser un árbol?',
clave:r`Porque no tiene tubos ni madera. Un musgo mueve el agua célula a célula y se sostiene por la presión del agua en sus células, como un globo lleno. Eso funciona hasta pocos centímetros. A cambio, puede secarse casi del todo y revivir al mojarse, algo que un roble no sabe hacer. No es una planta fracasada: es otra apuesta.`,
objetivos:['Describir los tres grupos de briófitos.','Explicar por qué su tamaño está limitado.','Entender su ciclo, dominado por el gametofito.','Estimar el papel de las turberas en el carbono.'],
requiere:['B08.01'],
abre:['B08.03','B14.08'],
matematicas:[
{t:'Difundir cuesta tiempo al cuadrado',p:[
r`El tiempo que tarda algo en difundir crece con el cuadrado de la distancia: $t=\frac{L^2}{2D}$. Si dobla la distancia, el tiempo se multiplica por cuatro.`]},
{nivel:'intermedio',t:'Capas y volúmenes',p:[
r`Una capa de superficie $A$ y grosor $e$ tiene volumen $Ae$. En $1\ud{km^2}$, un milímetro son $1000\ud{m^3}$.`]}],
niveles:{
base:[
{t:'Tres grupos',p:[
{tabla:{cab:['Grupo','Rasgo','Número aproximado de especies'],filas:[['Musgos','Hojitas en espiral alrededor de un tallito','13 000'],['Hepáticas','Láminas aplanadas o con hojas en dos filas','7500'],['Antoceros','Esporofito en forma de cuerno, que crece desde la base','220']]}},
'Ninguno tiene raíces verdaderas. Se agarran con **rizoides**, filamentos sin vasos. Tampoco tienen xilema, aunque algunos musgos poseen células conductoras sencillas.',
'Viven en lo húmedo: suelos de bosque, rocas, troncos, tejados del norte. También en la Antártida y en desiertos, donde esperan secos a la siguiente lluvia.']},
{t:'Secarse y volver',p:[
'Muchos musgos son **poiquilohídricos**: su contenido de agua sigue al del aire. Al secarse, detienen la fotosíntesis, protegen sus membranas con azúcares y proteínas, y quedan en suspenso. Con la primera lluvia reanudan la actividad en minutos u horas.',
'Una planta vascular no puede: mantiene su interior húmedo y se muere si se seca. Por eso un musgo coloniza una roca desnuda y un roble no.',
'El precio es crecer muy despacio. Un musgo solo trabaja mientras está mojado, y en un clima con lluvias repartidas eso puede ser una pequeña parte del año. A cambio no gasta nada en raíces, ni en madera, ni en defender un cuerpo grande, y puede vivir en sitios donde no cabe ninguna otra planta: la corteza de un árbol, un muro, una roca al sol.',
'Por eso los encontramos en todos los continentes, la Antártida incluida, y suelen ser los primeros en llegar a un suelo desnudo. Al retener agua y acumular restos, preparan el terreno para las plantas que vienen después.']}],
intermedio:[
{t:'El ciclo al revés',p:[
'En un musgo, la alfombra verde es el **gametofito**, haploide. Sobre ella crecen unos tallitos con una cápsula: ese es el **esporofito**, diploide, que no es independiente y vive a costa de la madre.',
{pasos:[
['Gametos','En la punta del gametofito se forman anterozoides móviles y ovocélulas.'],
['Agua','El anterozoide nada hasta la ovocélula. Basta una película de rocío o una gota de lluvia.'],
['Cápsula','El cigoto crece sobre el gametofito y forma la cápsula.'],
['Esporas','La cápsula las suelta al aire. Si caen en sitio húmedo, germinan y dan un nuevo gametofito.']]},
'Depender del agua para la fecundación los ata a los sitios húmedos, aunque sus esporas viajen lejos.']},
{t:'Por qué no crecen',p:[
r`Sin vasos, el agua va de célula a célula por difusión y por los espacios entre paredes. La difusión es muy lenta a distancias grandes: con $D\approx10^{-9}\ud{m^2/s}$, recorrer un centímetro lleva unas 14 horas, y un metro, más de 15 años.`,
'Tampoco tienen lignina para sostenerse. El agua los mantiene tiesos; al secarse, se arrugan. De ahí que midan milímetros o pocos centímetros, con alguna excepción de unos 50 cm en agua.']}],
carrera:[
{t:'Las turberas',p:[
r`El musgo *Sphagnum* crea su propio hábitat. Acidifica el agua intercambiando iones, retiene hasta veinte veces su peso en agua y resiste la descomposición. El resultado es una **turbera**: materia vegetal muerta que no se descompone porque falta oxígeno y sobra acidez.`,
r`Las turberas cubren cerca del $3\ud{\%}$ de la tierra firme y guardan del orden de 500 gigatoneladas de carbono, más que toda la biomasa de los bosques del mundo. Drenarlas las convierte en emisoras: el oxígeno entra y la materia se oxida. En España quedan turberas en la cornisa cantábrica y en algunos puntos de montaña, muy reducidas y protegidas.`]},
{t:'Un modo de vida distinto',p:[
r`Al ser el gametofito la fase dominante, las mutaciones se expresan de inmediato: no hay una segunda copia que las tape. Eso hace la selección más eficaz y, quizá, explica que su genoma cambie despacio.`,
r`El musgo *Physcomitrium patens* es un organismo modelo. Permite sustituir genes por recombinación homóloga con mucha más facilidad que cualquier planta con flor, algo raro fuera de las levaduras.`,
r`En 2014 germinaron musgos antárticos extraídos de un testigo de turba de más de 1500 años de antigüedad. En 2021 se logró lo mismo con briófitos de 400 años atrapados bajo un glaciar canadiense en retroceso.`]},
{t:'Las algas que no son plantas',p:[
{tabla:{cab:['Grupo','Pigmentos','Notas'],filas:[['Verdes','Clorofila a y b','Parientes de las plantas'],['Rojas','Clorofila a y ficobilinas','Mar profundo. El agar y el nori vienen de ellas'],['Pardas','Clorofila a y c','Grandes algas. Los bosques de laminarias'],['Diatomeas','Clorofila a y c','Pared de sílice. Gran parte de la producción marina']]}},
r`Las algas rojas y pardas no son plantas: su cloroplasto procede de una segunda captura, en la que una célula se tragó a otra que ya tenía cloroplasto ([[B03.03]]). Juntas hacen cerca de la mitad de la fotosíntesis del planeta.`]}]},
formulas:[
{n:'Tiempo de difusión',f:r`t=\frac{L^2}{2D}`,d:r`En una dimensión. En agua, $D\approx10^{-9}\ud{m^2/s}$.`},
{n:'Carbono de una turbera',f:r`C=A\,h\,\rho\,f`,d:'Superficie, grosor, densidad y fracción de carbono.'},
{n:'Agua retenida',f:r`m_{agua}=k\,m_{seca}`,d:r`En *Sphagnum*, $k$ llega a 20.`}],
ejemplo:{t:'Lo que guarda una turbera',p:[
r`Una turbera de $4\ud{km^2}$ tiene $3\ud{m}$ de turba, con densidad seca de $100\ud{kg/m^3}$ y un $50\ud{\%}$ de carbono. ¿Cuántas toneladas guarda? ¿Cuántos años de emisiones de 2000 coches?`,
{pasos:[
['Volumen',r`$4\cdot10^6\cdot3=1,2\cdot10^7\ud{m^3}$.`],
['Masa seca',r`$1,2\cdot10^7\cdot100=1,2\cdot10^9\ud{kg}$.`],
['Carbono',r`$6\cdot10^8\ud{kg}$, es decir $600\,000$ toneladas.`],
['Comparación',r`Un coche emite unas $2\ud{t}$ de CO₂ al año, que son $0,545\ud{t}$ de carbono. $2000$ coches, $1091\ud{t}$ al año: la turbera guarda 550 años de esas emisiones.`]]}],
fin:['Se acumuló a razón de un milímetro al año o menos. Drenarla la libera en décadas. Por eso conservar turberas sale más barato que replantar bosques.'],
comprueba:[['4e6*3*100*0.5/1000',6e5,''],['4e6*3*100*0.5/1000/(2000*2*12/44)',550,'']]},
ejercicios:[
{nivel:'base',p:'Un musgo seco pesa 20 g y retiene 20 veces su peso en agua. ¿Cuántos gramos pesa empapado?',calc:'20+20*20',r:420,u:'',pista:'Suma el agua a la masa seca.',sol:r`$20+400=420$ gramos.`},
{nivel:'base',p:'Una turbera crece 1 mm al año. ¿Cuántos años tardó en acumular 3 m?',calc:'3[m]/(1[mm])',r:3000,u:'',pista:'Pasa los metros a milímetros.',sol:r`$\frac{3000}{1}=3000$ años.`},
{nivel:'intermedio',p:'¿Cuántas horas tarda una molécula en difundir 1 cm en agua, con D = 10⁻⁹ m²/s?',calc:'(0.01[m])^2/(2*1e-9[m^2/s])',r:13.9,u:'h',pista:r`$\frac{L^2}{2D}$.`,sol:r`$\frac{10^{-4}}{2\cdot10^{-9}}=50\,000\ud{s}=13,9$ horas. A un metro serían 15 años y medio.`},
{nivel:'intermedio',p:'Hay 13 000 especies de musgos y 220 de antoceros. ¿Qué porcentaje de esos dos grupos son antoceros?',calc:'220/13220',r:1.66,u:'%',pista:'Divide entre el total.',sol:r`$\frac{220}{13\,220}=1,66\ud{\%}$.`},
{nivel:'carrera',p:'Las turberas guardan 500 Gt de carbono y ocupan el 3 % de 149 millones de km² de tierra firme. ¿Cuántas toneladas por hectárea son?',calc:'500e9/(0.03*149e6*100)',r:1119,u:'',pista:'Un km² son 100 hectáreas.',sol:r`$\frac{5\cdot10^{11}}{4,47\cdot10^8}=1119$ toneladas por hectárea. Un bosque templado ronda las 200.`},
{nivel:'carrera',p:'Un musgo fotosintetiza solo mientras está húmedo, 6 horas tras cada lluvia, y llueve 80 días al año. ¿Qué porcentaje del año trabaja?',calc:'80*6/(365*24)',r:5.48,u:'%',pista:'Calcula las horas.',sol:r`$\frac{480}{8760}=5,48\ud{\%}$. Crecer despacio no es un defecto: es lo que permite ese modo de vida.`}],
errores:[
['Llamar raíces a los rizoides','Fijan, pero no conducen ni absorben como una raíz verdadera.'],
['Creer que la parte verde del musgo es como la de un árbol','Es el gametofito, haploide. En un árbol la parte verde es el esporofito.'],
['Pensar que las turberas son terrenos baldíos','Guardan más carbono por hectárea que un bosque.']],
test:[
['base','¿Con qué se fijan los musgos?',['Con raíces','Con zarcillos','Con rizoides'],2,'Son filamentos sin vasos.'],
['base','¿Qué necesitan los briófitos para la fecundación?',['Viento fuerte','Agua líquida','Insectos'],1,'El anterozoide nada.'],
['base','¿Por qué no crecen en altura?',['Porque no tienen clorofila en sus hojas','Porque sus esporas pesan demasiado para volar','Porque no tienen vasos ni lignina'],2,'Dependen de la difusión.'],
['intermedio','¿Qué fase es la alfombra verde de un musgo?',['El esporofito','Una espora grande','El gametofito'],2,'Es haploide.'],
['intermedio','¿Qué significa poiquilohídrico?',['Que vive solo en el agua','Que su contenido de agua sigue al del ambiente','Que guarda agua en una raíz'],1,'Se seca y revive.'],
['intermedio','¿De qué vive el esporofito de un musgo?',['Del suelo, con sus propias raíces','De otros musgos','Del gametofito sobre el que crece'],2,'No es independiente.'],
['carrera','¿Por qué se conserva la materia en una turbera?',['Porque hace mucho frío siempre','Por falta de oxígeno y mucha acidez','Porque no hay bacterias en el planeta'],1,'Sphagnum crea esas condiciones.'],
['carrera','¿Qué pasa al drenar una turbera?',['Se libera CO₂ al oxidarse la materia','Absorbe mucho más carbono que antes','No cambia nada apreciable en el balance'],0,'Entra oxígeno.'],
['carrera','¿Por qué las algas rojas y pardas no son plantas?',['Porque viven en el mar','Porque su cloroplasto viene de una segunda captura','Porque no hacen fotosíntesis'],1,'Son linajes distintos.']],
resumen:['Los briófitos son musgos, hepáticas y antoceros, sin vasos ni raíces verdaderas.','Su tamaño lo limita la difusión y la falta de lignina.','Domina el gametofito, y la fecundación necesita agua.','Las turberas guardan enormes cantidades de carbono.'],
fuentes:[BIO('25.3','Bryophytes','25-3-bryophytes'),BIO('25.2','Green Algae: Precursors of Land Plants','25-2-green-algae-precursors-of-land-plants'),wiki('Embryophyta','Embryophyta')]
})

ampliar('B08.03',{
minutos:50,
pregunta:'¿Cómo pudieron existir bosques antes de que hubiera semillas?',
clave:r`Con tubos y esporas. Los helechos y sus parientes inventaron el **xilema** con lignina, y con él la posibilidad de sostenerse y de subir agua. Así crecieron los primeros bosques, hace 380 millones de años, hechos de licopodios de treinta metros. Pero su gameto masculino todavía tiene que nadar, y por eso dependen de la humedad para reproducirse.`,
objetivos:['Describir los grupos de plantas vasculares sin semilla.','Explicar qué aporta la lignina y el xilema.','Seguir el ciclo con dos individuos independientes.','Calcular transporte, caudal y números de esporas.'],
requiere:['B08.01','B08.02'],
abre:['B08.04','B08.07'],
matematicas:[
{t:'Tubos y cuarta potencia',p:[
r`El caudal por un tubo estrecho crece con la cuarta potencia del radio. Doblar el radio multiplica el caudal por $2^4=16$ con la misma diferencia de presión.`]},
{nivel:'intermedio',t:'Probabilidad de que alguna acierte',p:[
r`Si cada espora tiene una probabilidad $p$ muy pequeña y hay $n$, el número medio de aciertos es $np$ y la probabilidad de que no acierte ninguna es $e^{-np}$.`]}],
niveles:{
base:[
{t:'Quiénes son',p:[
{tabla:{cab:['Grupo','Rasgos','Especies aproximadas'],filas:[['Licopodios','Hojas pequeñas con una sola vena. Linaje muy antiguo','1300'],['Equisetos','Tallos huecos con sílice y verticilos de ramitas','15'],['Helechos','Frondas grandes y divididas, enrolladas al nacer','10 500']]}},
'Los licopodios y los equisetos actuales son pequeños, pero sus parientes del Carbonífero formaban bosques. *Lepidodendron* alcanzaba 30 metros con un tronco sostenido por corteza, no por madera, y vivía pocos años.',
'La fronda enrollada de un helecho que se despliega se llama báculo, y es uno de los rasgos del grupo.']},
{t:'La madera, antes de la madera',p:[
'La **lignina** es un polímero rígido que rellena la pared celular. Da resistencia y la hace impermeable, lo que permite usar células muertas y huecas como tuberías.',
'Un vaso de xilema es eso: una fila de células muertas, vacías, con la pared reforzada. El agua sube por ellas sin atravesar membranas. El **floema** lleva azúcares en el otro sentido y, al contrario que el xilema, necesita células vivas.']}],
intermedio:[
{t:'Dos plantas en un ciclo',p:[
{pasos:[
['Esporas','En el envés de la fronda, los soros producen esporas haploides.'],
['Prótalo','La espora germina y da un gametofito de pocos milímetros, en forma de corazón, que vive solo.'],
['Fecundación','Produce anterozoides que nadan por una película de agua hasta la ovocélula.'],
['Fronda','El cigoto crece y da el helecho, que acaba por independizarse.']]},
{figura:esquema({alto:200,titulo:'Ciclo de un helecho',piezas:[['texto',90,35,'esporas (n)'],['flecha',90,48,90,95,''],['circulo',90,120,24,{relleno:'var(--c3)'}],['texto',90,170,'prótalo (n)'],['flecha',125,120,215,120,'agua'],['circulo',250,120,14,{relleno:'var(--c2)'}],['texto',250,170,'cigoto (2n)'],['flecha',275,110,360,75,''],['trazo','M380 40h90v70h-90z',{relleno:'var(--c1)'}],['texto',425,130,'helecho (2n)'],['flecha',425,30,200,20,'meiosis']]}),pie:'Las dos fases viven por separado, a diferencia de lo que ocurre en los musgos.'},
'El prótalo es pequeño y frágil, y necesita suelo húmedo y sombra. Ahí está el cuello de botella del grupo.']},
{t:'Por qué el xilema cambia la escala',p:[
r`Un vaso conduce mucho mejor que una fila de células vivas. El caudal por un tubo sigue la ley de Poiseuille, $Q=\frac{\pi r^4\Delta p}{8\eta L}$: depende de la cuarta potencia del radio. Un vaso de $20\ud{μm}$ mueve $16$ veces más que uno de $10$.`,
'A cambio, un tubo ancho cavita con más facilidad. Las plantas reparten el riesgo: muchos tubos estrechos son más seguros, y unos pocos anchos, más rápidos.']}],
carrera:[
{t:'Dos tipos de hoja',p:[
r`Los licopodios tienen **micrófilos**: hojas pequeñas con una sola vena, que probablemente surgieron como salientes del tallo. Los helechos y las plantas con semilla tienen **megáfilos**, con nervadura ramificada, originados al aplanarse y unirse sistemas de ramas.`,
r`Los megáfilos aparecen tarde, en el Devónico, y su retraso se atribuye al CO₂: con mucho CO₂ bastaban pocos estomas, y una hoja grande con pocos estomas se recalienta. Al bajar el CO₂ unas cinco veces, aumentó la densidad de estomas, mejoró la refrigeración por evaporación y las hojas grandes se hicieron viables.`]},
{t:'Dos tamaños de espora',p:[
r`La mayoría de los helechos produce un solo tipo de espora. Algunos licopodios y helechos acuáticos producen dos: **megásporas** grandes, que dan gametofitos femeninos, y **micrósporas** pequeñas, masculinas. Esta separación es el paso previo a la semilla ([[B08.04]]), y apareció varias veces por separado.`,
r`El número de esporas es enorme. Un helecho grande suelta del orden de $10^8$ al año, y una fracción ínfima llega a planta. La contrapartida es la dispersión: hay helechos con la misma especie en varios continentes, algo raro en plantas con semilla.`]},
{t:'Dos rarezas útiles',p:[
r`Los equisetos acumulan sílice en su epidermis, hasta un $25\ud{\%}$ de su peso seco. Por eso se usaban para fregar y pulir, y se les llama cola de caballo o limpiaplatas.`,
r`El helecho acuático *Azolla* alberga cianobacterias que fijan nitrógeno, y se emplea desde hace siglos como abono en los arrozales de Asia. En el Eoceno, hace 49 millones de años, cubrió el océano Ártico durante unos 800 000 años; su enterramiento pudo retirar bastante CO₂ y contribuir al enfriamiento global que siguió.`,
r`Los helechos no son reliquias en retirada. La mayoría de las especies actuales se diversificó **después** de las plantas con flor, aprovechando la sombra de sus bosques.`]}]},
formulas:[
{n:'Caudal por un tubo',f:r`Q=\frac{\pi r^4\Delta p}{8\eta L}`,d:r`$\eta$ es la viscosidad del agua, $10^{-3}\ud{Pa\cdot s}$.`},
{n:'Esporas que prosperan',f:r`N=n\,p`,d:'Con p muy pequeña, el resultado puede ser menor que uno.'},
{n:'Ninguna acierta',f:r`P_0=e^{-np}`,d:'Cuando los sucesos son raros e independientes.'}],
ejemplo:{t:'Un vaso ancho y otro estrecho',p:[
r`Compara dos vasos de $1\ud{mm}$ de longitud con una diferencia de presión de $10\ud{kPa}$: uno de $10\ud{μm}$ de radio y otro de $40$.`,
{pasos:[
['El estrecho',r`$Q=\frac{\pi(10^{-5})^4\cdot10^4}{8\cdot10^{-3}\cdot10^{-3}}=3,93\cdot10^{-11}\ud{m^3/s}$, unos $0,14\ud{mL/h}$.`],
['El ancho',r`Radio cuatro veces mayor: $4^4=256$ veces más caudal, $36\ud{mL/h}$.`],
['Por sección',r`El ancho tiene 16 veces más área. Su eficacia por unidad de área es 16 veces mejor.`],
['El precio','Cavita antes, y una burbuja inutiliza un tubo que valía por 256.']]}],
fin:['Las coníferas usan traqueidas estrechas y seguras. Muchos árboles de hoja caduca, vasos anchos que rellenan cada primavera. Las dos estrategias funcionan en climas distintos.'],
comprueba:[['pi*(1e-5[m])^4*10[kPa]/(8*1e-3[Pa*s]*1[mm])',3.927e-11,'m^3/s'],['4^4',256,''],['4^4/4^2',16,'']]},
ejercicios:[
{nivel:'base',p:'Un helecho suelta 100 millones de esporas y prospera 1 de cada 50 millones. ¿Cuántas plantas nuevas salen de media?',calc:'1e8/5e7',r:2,u:'',pista:'Divide.',sol:r`$2$ plantas. Basta para mantener la población.`},
{nivel:'base',p:'Un equiseto seco pesa 40 g y es un 25 % de sílice. ¿Cuántos gramos de sílice tiene?',calc:'40*0.25',r:10,u:'',pista:'Es un porcentaje.',sol:r`$40\cdot0,25=10$ gramos.`},
{nivel:'intermedio',p:'Un vaso pasa de 15 a 30 μm de radio. ¿Por cuánto se multiplica su caudal?',calc:'2^4',r:16,u:'',pista:'Cuarta potencia.',sol:r`$2^4=16$ veces, con la misma diferencia de presión.`},
{nivel:'intermedio',p:'Un Lepidodendron medía 30 m y crecía en 15 años. ¿Cuántos metros por año?',calc:'30/15',r:2,u:'',pista:'Divide.',sol:r`$2$ metros al año. Los árboles actuales de esa altura tardan mucho más.`},
{nivel:'carrera',p:'Se sueltan 10⁸ esporas y cada una prospera con probabilidad 10⁻⁸. ¿Qué probabilidad hay de que no prospere ninguna, en porcentaje?',calc:'exp(-1)',r:36.8,u:'%',pista:r`$e^{-np}$ con $np=1$.`,sol:r`$e^{-1}=36,8\ud{\%}$. Con una media de una por planta, más de un tercio no deja descendencia.`},
{nivel:'carrera',p:'Un prótalo de 5 mm de diámetro necesita una película de agua para la fecundación. Si llueve 60 días al año y queda húmedo 2 días tras cada lluvia, ¿qué porcentaje del año puede fecundar?',calc:'60*2/365',r:32.9,u:'%',pista:'Cuenta los días húmedos.',sol:r`$\frac{120}{365}=32,9\ud{\%}$. En un clima seco, ese porcentaje se desploma.`}],
errores:[
['Creer que los helechos tienen flores','No las tienen. La leyenda de la flor del helecho nace justo de eso.'],
['Pensar que los bosques del Carbonífero eran de árboles como los de hoy','Eran licopodios y equisetos gigantes, parientes de plantas hoy pequeñas.'],
['Confundir las esporas con semillas','Una espora es una sola célula haploide. Una semilla lleva un embrión y reservas.']],
test:[
['base','¿Qué aporta la lignina?',['Rigidez e impermeabilidad','Color verde a las hojas jóvenes','Azúcares para las células vivas'],0,'Permite tubos de células muertas.'],
['base','¿Dónde están los soros de un helecho?',['En la raíz','En el envés de la fronda','Dentro del tallo'],1,'Producen las esporas.'],
['base','¿Qué grupo formaba bosques en el Carbonífero?',['Los licopodios','Las coníferas de hoja en aguja','Las palmeras de los trópicos'],0,'Llegaban a 30 metros.'],
['intermedio','¿Qué es un prótalo?',['Una raíz joven con muchos pelos','Una espora de tamaño muy grande','El gametofito del helecho'],2,'Vive de forma independiente.'],
['intermedio','¿Por qué el agua es imprescindible para su reproducción?',['Porque el anterozoide nada','Porque la espora no germina en seco','Porque la fronda se marchita'],0,'El gameto masculino es móvil.'],
['intermedio','¿Por qué un vaso ancho conduce tantísimo más?',['Porque tiene más clorofila','Porque el caudal va con la cuarta potencia del radio','Porque es más largo'],1,'Es la ley de Poiseuille.'],
['carrera','¿Qué diferencia un micrófilo de un megáfilo?',['El micrófilo tiene una sola vena','El micrófilo es siempre más verde','El megáfilo no tiene estomas'],0,'Tienen orígenes distintos.'],
['carrera','¿Qué relación hay entre hojas grandes y CO₂?',['Ninguna','Al bajar el CO₂ aumentaron los estomas y se pudo refrigerar la hoja','Con más CO₂ las hojas crecen siempre más'],1,'Explica el retraso de los megáfilos.'],
['carrera','¿Cuándo se diversificaron la mayoría de los helechos actuales?',['Después de las plantas con flor','Antes que los licopodios gigantes','En pleno Carbonífero, con los bosques de carbón'],0,'Aprovecharon su sombra.']],
resumen:['Licopodios, equisetos y helechos tienen vasos pero no semillas.','La lignina permite tubos de células muertas y sostenerse en altura.','Su gametofito es independiente y la fecundación necesita agua.','Producir dos tamaños de espora anticipa la semilla.'],
fuentes:[BIO('25.4','Seedless Vascular Plants','25-4-seedless-vascular-plants'),BIO('25.1','Early Plant Life','25-1-early-plant-life'),wiki('Pteridophyta','Pteridophyta')]
})

ampliar('B08.04',{
minutos:50,
pregunta:'¿Qué hay dentro de un piñón que no hay en una espora?',
clave:r`Un hijo con la comida hecha. Una **semilla** lleva un embrión ya formado, un almacén de reservas y una cubierta protectora. Puede esperar años y viajar lejos. Además, las plantas con semilla sustituyeron al gameto que nada por un grano de **polen** que vuela. Con esas dos piezas dejaron de depender del agua, y así colonizaron secos, fríos y altos.`,
objetivos:['Explicar qué resuelven el polen y la semilla.','Describir los grupos de gimnospermas.','Seguir el ciclo de un pino con sus tiempos.','Calcular dispersión de polen y reservas de una semilla.'],
requiere:['B08.03'],
abre:['B08.05','B08.09'],
matematicas:[
{t:'Energía de unas reservas',p:[
r`Un gramo de grasa da unos $37\ud{kJ}$ y uno de almidón, $17$. Una semilla de $0,5\ud{g}$ con un $50\ud{\%}$ de grasa guarda $0,25\cdot37=9,3\ud{kJ}$.`]},
{nivel:'intermedio',t:'Caer y volar',p:[
r`Algo que cae a velocidad $v$ desde una altura $h$ tarda $\frac hv$, y con un viento $u$ recorre $\frac{h\,u}{v}$. Cuanto más despacio cae, más lejos llega.`]}],
niveles:{
base:[
{t:'Las dos invenciones',p:[
{tabla:{cab:['Problema','Antes','Con semilla'],filas:[['Llevar el gameto masculino','Un anterozoide que nada','Un grano de polen que vuela o lo lleva un animal'],['Proteger al hijo','Una espora de una célula','Un embrión con cubierta'],['Alimentarlo','Nada: germina y se las arregla','Reservas de grasa o almidón'],['Esperar','Poco','Años, a veces siglos']]}},
'**Gimnosperma** significa semilla desnuda: el óvulo no está encerrado en un ovario, sino sobre una escama. Un piñón se ve a simple vista en la piña abierta.',
{tabla:{cab:['Grupo','Especies aproximadas','Notas'],filas:[['Coníferas','630','Pinos, abetos, cipreses, tejos, secuoyas'],['Cícadas','350','Aspecto de palmera. Muchas amenazadas'],['Ginkgo','1','*Ginkgo biloba*, único superviviente de su linaje'],['Gnetales','100','Incluye la rarísima *Welwitschia* del desierto del Namib']]}}]},
{t:'Hechas para el frío y la sequía',p:[
'Las coníferas dominan los bosques boreales y de montaña. Sus hojas en aguja tienen poca superficie, una cutícula gruesa y los estomas hundidos: pierden poca agua. Esto importa en invierno, cuando el suelo está helado y el agua, aunque abundante, no se puede absorber.',
'Su forma cónica deja resbalar la nieve. Su resina sella heridas y repele insectos. Y el fuego, lejos de arruinarlas, abre las piñas de algunas especies, como el pino carrasco mediterráneo.']}],
intermedio:[
{t:'El calendario de un pino',p:[
{pasos:[
['Primavera','Los conos masculinos sueltan nubes de polen. Un pino adulto puede producir miles de millones de granos.'],
['Llegada','El polen cae sobre un cono femenino joven y queda atrapado en una gota.'],
['Espera','Pasan unos trece meses hasta la fecundación: algo único entre las plantas.'],
['Semilla','El embrión madura dentro de la piña, que tarda otro año en abrirse.']]},
'En total, de la polinización a la semilla suelta pasan dos o tres años. Las plantas con flor lo resuelven en semanas o meses.',
'El grano de polen de muchos pinos lleva dos sacos de aire, como flotadores, que lo hacen caer más despacio.']},
{t:'Madera de coníferas',p:[
r`El xilema de las coníferas está formado por **traqueidas**: células estrechas, de 10 a $40\ud{μm}$, cerradas en los extremos, por las que el agua pasa a través de poros con una válvula. Si un conducto cavita, la válvula se cierra y aísla la burbuja.`,
'El resultado es madera homogénea, segura y lenta. Es la madera blanda del comercio, con la que se hace la mayor parte del papel y de la construcción ligera.',
'Las plantas con flor usan vasos de mayor diámetro, abiertos de extremo a extremo: más caudal y más riesgo.']}],
carrera:[
{t:'La nube de polen',p:[
r`La polinización por el viento es un juego de números. Se calcula que hacen falta del orden de $10^5$ a $10^6$ granos por óvulo fecundado. Por eso la primavera deja una capa amarilla sobre los coches cerca de un pinar, y por eso muchas alergias respiratorias son a polen de plantas anemófilas, nunca a flores vistosas.`,
{f:r`x=\frac{h\,u}{v_s}`},
r`La mayoría del polen cae cerca, pero la cola de la distribución llega muy lejos: se ha recogido polen de pino a cientos de kilómetros de la costa. El polen se conserva miles de años en los sedimentos, y el estudio de esos granos, la **palinología**, permite reconstruir la vegetación y el clima del pasado.`]},
{t:'Semillas que esperan',p:[
r`Una semilla seca baja su metabolismo casi a cero. El récord comprobado es una palmera datilera germinada a partir de una semilla de unos 2000 años hallada en Masada, y una *Silene stenophylla* regenerada de tejido de fruto de 32 000 años conservado en el permafrost siberiano.`,
r`Muchas necesitan un disparador: frío prolongado, fuego, paso por el tubo digestivo de un animal o simple desgaste de la cubierta. Es un reloj que evita germinar en el momento equivocado. El Banco de Semillas del Milenio, en Reino Unido, guarda semillas de más de 40 000 especies a $-20\ud{^\circ C}$.`]},
{t:'Fósiles vivientes y linajes en apuros',p:[
r`El ginkgo es el único superviviente de un grupo con fósiles de hace 270 millones de años. Prácticamente desapareció en estado silvestre y se conservó cultivado en China. Hoy es un árbol urbano frecuente por su resistencia a la contaminación. Seis ginkgos sobrevivieron a la bomba de Hiroshima a poco más de un kilómetro del centro, y siguen vivos.`,
r`Las cícadas son el grupo de plantas más amenazado: más del $60\ud{\%}$ de sus especies está en peligro, por el coleccionismo y la pérdida de hábitat. La *Welwitschia* del Namib produce solo dos hojas en toda su vida, que crecen desde la base durante más de mil años.`,
r`Y en 1994 se descubrió en Australia el pino de Wollemi, conocido hasta entonces solo por fósiles de 90 millones de años. Quedaban menos de cien ejemplares silvestres, en un cañón cuya localización exacta sigue siendo secreta.`]}]},
formulas:[
{n:'Distancia que recorre el polen',f:r`x=\frac{h\,u}{v_s}`,d:r`$h$, altura de salida; $u$, viento; $v_s$, velocidad de caída.`},
{n:'Energía de una semilla',f:r`E=m\,(f_g\cdot37+f_a\cdot17)`,d:'En kilojulios, con la masa en gramos y las fracciones de grasa y almidón.'},
{n:'Granos por semilla',f:r`k=\frac{\text{polen producido}}{\text{semillas formadas}}`,d:'En plantas de viento, entre cien mil y un millón.'}],
ejemplo:{t:'¿Hasta dónde llega el polen de un pino?',p:[
r`Un grano con sacos de aire cae a $2\ud{cm/s}$ y sale a $20\ud{m}$ de altura con un viento de $5\ud{m/s}$. ¿Cuánto tarda en caer y hasta dónde llega? ¿Y uno sin sacos, que cae a $6\ud{cm/s}$?`,
{pasos:[
['Tiempo',r`$\frac{20}{0,02}=1000\ud{s}$, algo más de un cuarto de hora.`],
['Distancia',r`$1000\cdot5=5000\ud{m}$: 5 kilómetros.`],
['Sin sacos',r`Cae tres veces más deprisa, $333\ud{s}$, y llega a $1,7\ud{km}$.`],
['Lectura','Los sacos triplican el alcance. Pesan poco y salen muy a cuenta.']]}],
fin:['Es un cálculo con viento constante y sin turbulencia. En la realidad la mayor parte cae cerca y una fracción pequeña llega mucho más lejos.'],
comprueba:[['20[m]/(2[cm/s])',1000,'s'],['20[m]/(2[cm/s])*5[m/s]',5000,'m'],['20[m]/(6[cm/s])*5[m/s]',1667,'m']]},
ejercicios:[
{nivel:'base',p:'Un piñón pesa 0,6 g y tiene un 50 % de grasa, a 37 kJ por gramo. ¿Cuántos kilojulios guarda en grasa?',calc:'0.6*0.5*37',r:11.1,u:'',pista:'Calcula primero los gramos de grasa.',sol:r`$0,3\cdot37=11,1\ud{kJ}$, como media galleta.`},
{nivel:'base',p:'Un pino suelta 10 mil millones de granos y forma 20 000 semillas. ¿Cuántos granos por semilla?',calc:'1e10/20000',r:500000,u:'',pista:'Divide.',sol:r`$500\,000$ granos por semilla. Es lo normal con polinización por viento.`},
{nivel:'intermedio',p:'Un grano cae a 3 cm/s desde 25 m con un viento de 4 m/s. ¿A cuántos metros llega?',calc:'25[m]/(3[cm/s])*4[m/s]',r:3333,u:'m',pista:'Calcula el tiempo de caída.',sol:r`$\frac{25}{0,03}=833\ud{s}$, y $833\cdot4=3333$ metros.`},
{nivel:'intermedio',p:'Una piña tarda 2 años desde la polinización. Si un pino vive 200 años y empieza a los 15, ¿cuántas cosechas completa como mucho?',calc:'(200-15)/2',r:92.5,u:'',pista:'Divide los años fértiles entre 2.',sol:r`$\frac{185}{2}=92,5$: unas 92 cosechas, aunque se solapan de año en año.`},
{nivel:'carrera',p:'Una semilla gasta 0,02 mW mientras espera. ¿Cuántos años aguanta con 11 kJ de reservas, si gastara siempre eso?',calc:'11[kJ]/(0.02[mW])/(365.25*24*3600[s])',r:17.4,u:'',pista:'Divide la energía entre la potencia.',sol:r`$\frac{11\,000}{2\cdot10^{-5}}=5,5\cdot10^8\ud{s}=17,4$ años. Seca de verdad, el gasto es mucho menor y aguanta más.`},
{nivel:'carrera',p:'El 60 % de las 350 especies de cícadas está amenazado. ¿Cuántas no lo están?',calc:'350*0.4',r:140,u:'',pista:'Es el 40 %.',sol:r`$350\cdot0,4=140$ especies. Es el grupo de plantas con mayor proporción amenazada.`}],
errores:[
['Pensar que las coníferas tienen flores pequeñas','No tienen flores. Tienen conos, con otra estructura.'],
['Creer que el polen de las flores vistosas causa más alergia','Es pegajoso y lo llevan insectos. Las alergias vienen del polen que vuela.'],
['Confundir semilla y fruto','La semilla lleva el embrión. El fruto es el ovario maduro, y las gimnospermas no lo tienen.']],
test:[
['base','¿Qué significa gimnosperma?',['Semilla desnuda','Planta que no llega a formar semilla','Semilla doble, con dos embriones'],0,'No está encerrada en un ovario.'],
['base','¿Qué ventaja da la hoja en aguja?',['Captar más luz','Perder poca agua','Atraer insectos'],1,'Poca superficie y estomas hundidos.'],
['base','¿Qué lleva una semilla que no lleva una espora?',['Un embrión y reservas','Clorofila para empezar a fotosintetizar','Una sola célula, sin nada más'],0,'Por eso puede esperar y viajar.'],
['intermedio','¿Cuánto tarda un pino desde la polinización hasta la fecundación?',['Unas horas','Unos trece meses','Diez años'],1,'Es un caso único.'],
['intermedio','¿Qué son las traqueidas?',['Células conductoras estrechas y cerradas en los extremos','Hojas modificadas para la reproducción','Granos de polen con sacos de aire'],0,'Forman el xilema de las coníferas.'],
['intermedio','¿Para qué sirven los sacos de aire del polen de pino?',['Para que flote en el agua de los ríos','Para almacenar azúcar durante el viaje','Para caer más despacio y llegar más lejos'],2,'Triplican el alcance.'],
['carrera','¿Qué estudia la palinología?',['Los granos de polen conservados en sedimentos','Las enfermedades que afectan a los pinares','El crecimiento de la madera año a año'],0,'Permite reconstruir el clima pasado.'],
['carrera','¿Por qué una traqueida que cavita no arruina el árbol?',['Porque se rellena sola de inmediato','Porque las válvulas de sus poros aíslan la burbuja','Porque el aire se disuelve al instante'],1,'Es madera segura y lenta.'],
['carrera','¿Qué es el pino de Wollemi?',['Una especie descubierta en 1994 y conocida antes solo por fósiles','Un pino plantado por toda Europa desde hace siglos','Un híbrido obtenido en el laboratorio'],0,'Quedan muy pocos silvestres.']],
resumen:['El polen y la semilla independizaron la reproducción del agua.','Las gimnospermas tienen el óvulo desnudo sobre una escama.','Las coníferas dominan climas fríos y secos, con traqueidas seguras.','La semilla permite esperar años y viajar lejos.'],
fuentes:[BIO('26.1','Evolution of Seed Plants','26-1-evolution-of-seed-plants'),BIO('26.2','Gymnosperms','26-2-gymnosperms'),wiki('Gymnospermae','Gymnospermae')]
})

ampliar('B08.05',{
minutos:55,
pregunta:'¿Por qué hay nueve especies con flor por cada conífera que existe?',
clave:r`Porque inventaron dos cosas que aceleran todo. La **flor** contrata a un animal para llevar el polen, lo que ahorra producirlo a toneladas y permite ser raro y vivir disperso. El **fruto** contrata a otro para llevar la semilla. A eso se suma un ciclo rápido y vasos anchos. En unos 50 millones de años pasaron de nada a dominar casi todos los paisajes.`,
objetivos:['Describir las partes de una flor y del fruto.','Explicar la doble fecundación.','Comparar monocotiledóneas y eudicotiledóneas.','Calcular eficiencia de la polinización y coevolución.'],
requiere:['B08.04','B05.04'],
abre:['B08.09','B08.10','B14.06'],
matematicas:[
{t:'Eficiencia',p:[
r`Si de $10\,000$ granos llegan $10$ al sitio adecuado, la eficiencia es $\frac{10}{10\,000}=0,1\ud{\%}$. Multiplicarla por mil permite producir mil veces menos polen.`]},
{nivel:'intermedio',t:'Duplicaciones de una radiación',p:[
r`Si un grupo pasa de 100 a 300 000 especies, se ha multiplicado por 3000, que son $\frac{\ln3000}{\ln2}=11,6$ duplicaciones. En 100 millones de años, una cada 8,6 millones.`]}],
niveles:{
base:[
{t:'Las piezas de una flor',p:[
{figura:esquema({alto:230,titulo:'Partes de una flor',piezas:[['linea',280,215,280,150],['trazo','M235 150c0 -25 90 -25 90 0z',{relleno:'var(--c3)'}],['linea',280,150,280,70],['circulo',280,60,13,{relleno:'var(--c2)'}],['texto',355,55,'estigma'],['texto',350,105,'estilo'],['texto',200,140,'ovario'],['linea',235,145,185,80],['circulo',180,72,10,{relleno:'var(--c1)'}],['linea',325,145,375,80],['circulo',380,72,10,{relleno:'var(--c1)'}],['texto',120,60,'antera y filamento'],['trazo','M210 160c-60 30 -40 60 20 40z',{relleno:'var(--c4)'}],['trazo','M350 160c60 30 40 60 -20 40z',{relleno:'var(--c4)'}],['texto',470,180,'pétalos'],['texto',280,228,'receptáculo']]}),pie:'El conjunto de estambres es el androceo, y el de carpelos, el gineceo.'},
{tabla:{cab:['Pieza','Función'],filas:[['Sépalos','Protegen el capullo'],['Pétalos','Atraen con color y olor'],['Estambres','Producen el polen en las anteras'],['Carpelos','Encierran los óvulos. Forman el ovario, el estilo y el estigma']]}},
'Una flor **completa** tiene las cuatro. Muchas no: las del trigo no tienen pétalos porque las poliniza el viento, y las de la calabaza son de un solo sexo.']},
{t:'Del ovario al fruto',p:[
'Tras la fecundación, los óvulos se convierten en semillas y el ovario, en **fruto**. Un tomate, una judía verde y una avellana son frutos. Una manzana incluye además el receptáculo, y una fresa es un receptáculo carnoso con los frutos de verdad en la superficie, esos puntitos.',
'El fruto paga a un animal con pulpa a cambio de transporte. Por eso madura, cambia de color y se vuelve dulce justo cuando la semilla ya está lista, y antes es verde, duro y amargo.']}],
intermedio:[
{t:'Dos espermatozoides, dos destinos',p:[
{pasos:[
['Germinar','El polen cae en el estigma y emite un tubo que baja por el estilo.'],
['Llegar','El tubo lleva dos células espermáticas hasta el óvulo.'],
['Primera unión','Una fecunda la ovocélula y da el **embrión**, con dos juegos de cromosomas.'],
['Segunda unión','La otra se une a dos núcleos del saco y da el **endospermo**, con tres juegos.']]},
'Es la **doble fecundación**, exclusiva de las plantas con flor. Su gracia es que las reservas solo se fabrican si ha habido fecundación. Una conífera las prepara antes, por si acaso, y las desperdicia si no hay semilla.',
'Casi toda la agricultura del mundo come endospermo: el grano de trigo, el arroz, el maíz. Es tejido triploide, con tres juegos de cromosomas.']},
{t:'Dos grandes grupos',p:[
{tabla:{cab:['','Monocotiledóneas','Eudicotiledóneas'],filas:[['Cotiledones','Uno','Dos'],['Hojas','Nervios paralelos','Nervios ramificados'],['Flores','Piezas de tres en tres','De cuatro o cinco en cinco'],['Haces del tallo','Dispersos','En anillo'],['Raíz','Fasciculada','Principal con ramas'],['Ejemplos','Trigo, maíz, palmeras, orquídeas','Roble, rosa, girasol, judía']]}},
'Las monocotiledóneas son unas 70 000 especies e incluyen casi todos los cereales. Las eudicotiledóneas, unas 210 000. Hay además linajes antiguos aparte, como los nenúfares y el magnolio.']}],
carrera:[
{t:'Por qué gana un animal al viento',p:[
r`El viento reparte el polen al azar: la probabilidad de acertar en un estigma de la misma especie es ínfima. Un insecto visita flores de la misma especie una tras otra, porque le sale a cuenta aprenderse una sola. Esa **fidelidad floral** multiplica la eficiencia por mil o más.`,
r`La consecuencia es profunda: una planta polinizada por animales puede vivir aislada y rara. De ahí que haya selvas con cientos de especies de árboles y un solo individuo por hectárea en cada una, algo imposible con polinización por viento.`,
r`Charles Darwin llamó a la aparición rápida de las plantas con flor un *abominable misterio*. Hoy se explica por la suma de flor, fruto, ciclo corto, vasos anchos y muchas duplicaciones del genoma, no por una sola causa.`]},
{t:'Contratos y trampas',p:[
r`Hay coevolución estrecha. Darwin vio la orquídea malgache *Angraecum sesquipedale*, con un espolón de $30\ud{cm}$, y predijo que debía existir una polilla con una trompa así. Se descubrió 41 años después de su muerte.`,
r`También hay engaño. Las orquídeas del género *Ophrys*, frecuentes en España, imitan la forma y el olor de una abeja hembra: el macho intenta aparearse y se lleva el polen sin cobrar nada. Y hay fraude en la otra dirección: abejorros que perforan la base de la corola y roban el néctar sin polinizar.`,
{f:r`\Delta=\frac{B-C}{B}`},
r`El contrato se mantiene mientras el beneficio supere el coste para los dos. Producir néctar cuesta entre un 3 y un $37\ud{\%}$ del presupuesto energético de la flor.`]},
{t:'Duplicar el genoma',p:[
r`Las plantas con flor duplican su genoma con mucha frecuencia: casi todas descienden de uno o varios episodios de **poliploidía** ([[B04.09]]). Una duplicación aporta copias de repuesto que pueden cambiar de función, y a veces crea una especie nueva de golpe, porque el híbrido duplicado no cruza con sus padres.`,
r`El trigo panadero es hexaploide, con tres genomas de especies distintas. El algodón, el café, la patata y la fresa cultivada también son poliploides. En el laboratorio se duplican genomas con colchicina para obtener variedades de fruto grande o estériles sin pepitas.`]}]},
formulas:[
{n:'Eficiencia de la polinización',f:r`e=\frac{\text{granos que llegan}}{\text{granos producidos}}`,d:'Con viento, del orden de 10⁻⁵. Con animales, mucho mayor.'},
{n:'Beneficio neto de la planta',f:r`\Delta=\frac{B-C}{B}`,d:'B, semillas logradas, en energía. C, coste del néctar y los pétalos.'},
{n:'Ritmo de una radiación',f:r`n=\frac{\ln(N/N_0)}{\ln2}`,d:'Duplicaciones del número de especies.'}],
ejemplo:{t:'¿Compensa pagar a un insecto?',p:[
r`Una planta de viento produce $10^6$ granos, cada uno con un coste de $10^{-7}\ud{J}$, y acierta uno de cada $10^5$. Otra, con flor, produce $10^4$, acierta uno de cada $100$ y gasta además $2\ud{J}$ en pétalos y néctar. Compara.`,
{pasos:[
['De viento',r`Coste: $10^6\cdot10^{-7}=0,1\ud{J}$. Aciertos: $10^6\cdot10^{-5}=10$.`],
['Con flor',r`Polen: $10^4\cdot10^{-7}=0,001\ud{J}$. Total con la flor: $2,001\ud{J}$. Aciertos: $10^4\cdot0,01=100$.`],
['Coste por acierto',r`De viento, $\frac{0,1}{10}=0,01\ud{J}$. Con flor, $\frac{2,001}{100}=0,02\ud{J}$.`],
['Conclusión','Por acierto cuesta el doble, y aun así compensa: logra diez veces más semillas y puede vivir aislada.']]}],
fin:['La ventaja decisiva no es el ahorro, sino la precisión. Cuando los individuos están lejos unos de otros, el viento deja de servir y el insecto sigue encontrando la flor.'],
comprueba:[['1e6*1e-7',.1,''],['(2+1e4*1e-7)/(1e4*0.01)',.02,''],['1e4*0.01/(1e6*1e-5)',10,'']]},
ejercicios:[
{nivel:'base',p:'Una flor tiene las piezas de tres en tres y nervios paralelos. ¿Cuántos cotiledones cabe esperar en su semilla?',calc:'1',r:1,u:'',pista:'Mira la tabla de los dos grupos.',sol:r`Es una monocotiledónea, así que $1$ cotiledón.`},
{nivel:'base',p:'Hay 280 000 especies con flor y 630 de coníferas. ¿Cuántas veces más hay de las primeras?',calc:'280000/630',r:444,u:'',pista:'Divide.',sol:r`$444$ veces más.`},
{nivel:'intermedio',p:'De 8000 granos de polen llegan 80 a un estigma. ¿Qué eficiencia hay, en porcentaje?',calc:'80/8000',r:1,u:'%',pista:'Divide.',sol:r`$1\ud{\%}$, una cifra propia de la polinización por animales.`},
{nivel:'intermedio',p:'El endospermo del trigo es triploide. Si el genoma haploide tiene 17 000 millones de pares de bases, ¿cuántos miles de millones hay en una célula del endospermo?',calc:'17*3',r:51,u:'',pista:'Multiplica por tres.',sol:r`$51$ mil millones. El genoma del trigo es enorme comparado con el nuestro.`},
{nivel:'carrera',p:'Un grupo pasa de 200 a 250 000 especies en 120 millones de años. ¿Cuántos millones de años tarda de media en duplicarse el número de especies?',calc:'120/(ln(1250)/ln(2))',r:11.66,u:'',pista:'Cuenta primero las duplicaciones.',sol:r`$\frac{\ln1250}{\ln2}=10,3$ duplicaciones. $\frac{120}{10,3}=11,66$ millones de años cada una.`},
{nivel:'carrera',p:'Una flor gasta 2,5 J y el néctar es el 20 % de ese gasto. Si produce 40 semillas de 0,3 J cada una, ¿cuál es el beneficio neto relativo?',calc:'(40*0.3-2.5)/(40*0.3)',r:79.2,u:'%',pista:r`$\frac{B-C}{B}$.`,sol:r`$B=12\ud{J}$, $C=2,5$. $\frac{9,5}{12}=79,2\ud{\%}$.`}],
errores:[
['Creer que todas las flores son vistosas','Las de las gramíneas y los robles no tienen pétalos: las poliniza el viento.'],
['Pensar que el fruto siempre es dulce','Una vaina, una nuez y un grano de trigo también son frutos.'],
['Confundir polinización y fecundación','La polinización es el transporte del polen. La fecundación ocurre después, dentro del óvulo.']],
test:[
['base','¿Dónde se produce el polen?',['En el estigma, al final del estilo','En el ovario, junto a los óvulos','En las anteras'],2,'Forman parte de los estambres.'],
['base','¿En qué se convierte el ovario tras la fecundación?',['En fruto','En pétalo','En raíz'],0,'Y los óvulos, en semillas.'],
['base','¿Qué grupo tiene nervios paralelos?',['Las monocotiledóneas','Las eudicotiledóneas','Las coníferas'],0,'Como el trigo.'],
['intermedio','¿Qué forma la segunda célula espermática?',['Otro embrión','El endospermo','La cubierta de la semilla'],1,'Con tres juegos de cromosomas.'],
['intermedio','¿Qué ventaja tiene la doble fecundación?',['Que el polen vuela mucho más lejos','Que la flor dura más tiempo abierta','Que las reservas solo se hacen si hay fecundación'],2,'Evita desperdiciar recursos.'],
['intermedio','¿Qué parte del grano de trigo comemos sobre todo?',['El endospermo','El embrión de la semilla','La raíz de la planta joven'],0,'Es tejido de reserva.'],
['carrera','¿Por qué la polinización por animales permite ser una especie rara?',['Porque el insecto visita flores de la misma especie','Porque las plantas raras producen mucho más polen','Porque el viento no llega al interior de la selva'],0,'Es la fidelidad floral.'],
['carrera','¿Qué predijo Darwin al ver una orquídea con un espolón de 30 cm?',['Que la flor era estéril','Que existía una polilla con una trompa así de larga','Que el viento la polinizaba'],1,'Se confirmó décadas después.'],
['carrera','¿Qué aporta duplicar el genoma a una planta?',['Copias de repuesto que pueden cambiar de función','Un número menor de cromosomas','Inmunidad frente a las plagas'],0,'Y a veces una especie nueva de golpe.']],
resumen:['La flor y el fruto contratan animales para mover polen y semillas.','La doble fecundación forma el embrión y las reservas a la vez.','Monocotiledóneas y eudicotiledóneas se distinguen por cotiledones, nervios y flores.','La poliploidía frecuente ayuda a explicar su diversidad.'],
fuentes:[BIO('26.3','Angiosperms','26-3-angiosperms'),BIO('32.1','Reproductive Development and Structure','32-1-reproductive-development-and-structure'),BIO('32.2','Pollination and Fertilization','32-2-pollination-and-fertilization'),wiki('Magnoliophyta','Magnoliophyta')]
})

ampliar('B08.06',{
minutos:50,
pregunta:'¿Cómo encuentra una raíz el agua si no ve nada?',
clave:r`Creciendo hacia donde hay. La punta de la raíz avanza y se ramifica más allí donde el suelo está húmedo y tiene nutrientes, y menos donde no. No busca: crece donde le sale a cuenta. Y casi nunca va sola: un hongo prolonga sus pelos por el suelo a cambio de azúcares. La mayor parte de lo que absorbe una planta pasa antes por ese hongo.`,
objetivos:['Describir las zonas y los tejidos de una raíz.','Explicar la absorción de agua e iones y el papel de la endodermis.','Entender la micorriza y los nódulos de nitrógeno.','Calcular superficie de absorción y caudales.'],
requiere:['B08.01','B03.01'],
abre:['B08.07','B08.10','B14.09'],
matematicas:[
{t:'Superficie de un cilindro fino',p:[
r`Un pelo de radio $r$ y longitud $L$ tiene una superficie lateral de $2\pi r L$. Mil pelos de $5\ud{μm}$ y $1\ud{mm}$ suman $31\ud{mm^2}$, mucho más que el trozo de raíz del que salen.`]},
{nivel:'intermedio',t:'Caudal y concentración',p:[
r`Si entran $Q$ litros de agua con $c$ milimoles por litro, llegan $Qc$ milimoles. Para saber si basta, se compara con lo que la planta necesita.`]}],
niveles:{
base:[
{t:'De la punta hacia arriba',p:[
{pasos:[
['Cofia','Un casquete de células que protege la punta y se gasta al avanzar. Nota la gravedad.'],
['Zona de división','El meristemo, donde se fabrican células nuevas.'],
['Zona de alargamiento','Las células se estiran. Aquí es donde la raíz avanza de verdad.'],
['Zona de pelos','Cada pelo es una célula alargada. Dura días y se sustituye.'],
['Zona madura','Salen las raíces laterales, desde dentro.']]},
'Un trozo de raíz que ya tiene pelos deja de avanzar: empuja la punta. Por eso una raíz sortea una piedra en lugar de empujarla.']},
{t:'Dos formas de enraizar',p:[
{tabla:{cab:['Tipo','Aspecto','Dónde'],filas:[['Axonomorfa','Una raíz principal gruesa con ramas','Eudicotiledóneas: zanahoria, roble'],['Fasciculada','Muchas raíces parecidas','Monocotiledóneas: trigo, césped']]}},
'Hay raíces especializadas: tubérculos de reserva como el boniato, neumatóforos que salen del fango a respirar en los manglares, y raíces aéreas de las orquídeas que absorben humedad del aire.',
'No todo lo subterráneo es raíz. La patata es un tallo engrosado, y lo demuestran sus yemas, los ojos.']}],
intermedio:[
{t:'Dos caminos y una aduana',p:[
'El agua y los iones cruzan la corteza de la raíz por dos vías: entre las paredes celulares, sin entrar en ninguna célula, o pasando de célula en célula.',
{figura:esquema({alto:200,titulo:'Corte de una raíz joven',piezas:[['circulo',260,100,88,{relleno:'var(--c4)'}],['circulo',260,100,46],['circulo',260,100,22,{relleno:'var(--c1)'}],['texto',260,105,'xilema'],['texto',90,45,'epidermis con pelos'],['flecha',150,60,195,85,''],['texto',80,165,'corteza'],['flecha',135,160,200,135,''],['texto',440,160,'endodermis'],['flecha',400,150,300,128,''],['linea',348,100,372,100],['linea',360,92,360,108]]}),pie:'La endodermis rodea el cilindro central y controla lo que entra.'},
'Antes de llegar al xilema, todo tiene que atravesar la **endodermis**, una capa de células con un cinturón impermeable, la banda de Caspary. Ahí el agua está obligada a entrar en una célula y pasar por su membrana, donde hay transportadores que eligen. Es la aduana de la planta.',
'Sin ella, un suelo salino llenaría de sodio el xilema. Con ella, la planta decide qué sube.']},
{t:'Socios',p:[
{tabla:{cab:['Asociación','Quién','Qué aporta cada uno'],filas:[['Micorriza','Hongos del suelo y casi todas las plantas','El hongo da fósforo y agua; la planta, azúcares'],['Nódulos','Bacterias Rhizobium y leguminosas','La bacteria fija nitrógeno del aire; la planta, energía y refugio'],['Bacterias de la rizosfera','Muchas bacterias del suelo','Liberan nutrientes y compiten con patógenos']]}},
'Las micorrizas aparecen ya en los fósiles de las primeras plantas terrestres, de hace 400 millones de años. Probablemente salir del agua fue, en parte, un trabajo en equipo.']}],
carrera:[
{t:'Por qué hace falta tanta raíz',p:[
r`El fósforo se mueve muy mal por el suelo: su coeficiente de difusión aparente ronda $10^{-11}\ud{m^2/s}$, mil veces menos que en agua libre. Una raíz agota en pocos días el fósforo de los milímetros que la rodean y crea una zona vacía. Para conseguir más hay que ir a buscarlo, y ahí gana el hongo: sus hifas son cien veces más finas y llegan mucho más lejos por gramo de carbono invertido.`,
r`El nitrato, en cambio, viaja con el agua. Para capturarlo basta con absorber mucha agua, y por eso se lava con la lluvia hacia los acuíferos y los ríos, donde causa eutrofización ([[B14.10]]).`,
{f:r`A=2\pi r L`},
r`Un estudio clásico midió la raíz de una planta de centeno de cuatro meses: $620\ud{km}$ de longitud total y $237\ud{m^2}$ de superficie contando los pelos, en $0,05\ud{m^3}$ de suelo.`]},
{t:'Fijar nitrógeno cuesta caro',p:[
r`La enzima **nitrogenasa** rompe el triple enlace del N₂ y gasta unos 16 ATP por molécula. Además se destruye con el oxígeno, de modo que el nódulo mantiene el oxígeno bajísimo con una proteína parecida a la hemoglobina, la **leghemoglobina**, que da al interior del nódulo un color rosado.`,
r`A la planta le cuesta entre un 5 y un $12\ud{\%}$ de su fotosíntesis. Compensa en suelos pobres y no compensa si hay nitrato abundante: entonces la leguminosa reduce los nódulos. La rotación con leguminosas aprovecha esto y es anterior en milenios a su explicación.`]},
{t:'Hacia abajo y hacia el agua',p:[
r`La cofia percibe la gravedad con unos granos de almidón que sedimentan, los **estatolitos**. Su posición redistribuye la auxina ([[B08.07]]), que en la raíz inhibe el alargamiento: el lado de abajo crece menos y la punta se curva hacia abajo.`,
r`La raíz también responde a la humedad, y ese estímulo manda sobre la gravedad. Y crece de forma preferente donde encuentra un buen parche: se llama **forrajeo**. Una planta reparte sus raíces como un animal reparte su tiempo de búsqueda.`,
r`Las raíces de distintas plantas, e incluso de distintos individuos de la misma especie, se reconocen y ajustan su crecimiento. Los hongos las conectan en redes por las que pasan carbono y señales, aunque cuánto importa eso en un bosque real sigue siendo objeto de discusión y de resultados contradictorios.`]}]},
formulas:[
{n:'Superficie de un pelo',f:r`A=2\pi r L`,d:'Multiplicada por el número de pelos, da la superficie de absorción.'},
{n:'Nutriente que llega con el agua',f:r`n=Q\,c`,d:'Caudal de agua por concentración. Vale para el nitrato, no para el fósforo.'},
{n:'Zona agotada',f:r`\delta\approx\sqrt{2Dt}`,d:'Distancia hasta la que la raíz ha vaciado el suelo en un tiempo t.'}],
ejemplo:{t:'Lo que suman unos pelos',p:[
r`Un centímetro de raíz de $0,5\ud{mm}$ de radio tiene $5000$ pelos de $5\ud{μm}$ de radio y $0,8\ud{mm}$ de largo. ¿Cuánta superficie añaden?`,
{pasos:[
['Superficie del trozo',r`$2\pi\cdot0,5\cdot10 =31,4\ud{mm^2}$.`],
['Un pelo',r`$2\pi\cdot0,005\cdot0,8=0,0251\ud{mm^2}$.`],
['Los 5000',r`$126\ud{mm^2}$.`],
['Total',r`$157\ud{mm^2}$: los pelos multiplican la superficie por cinco con muy poca materia.`]]}],
fin:['Y además entran en poros donde la raíz no cabe. Al trasplantar se rompen casi todos, y de ahí que la planta se marchite unos días.'],
comprueba:[['2*pi*0.5[mm]*10[mm]',31.4,'mm^2'],['2*pi*0.005*0.8*5000',125.7,''],['(2*pi*0.5*10+2*pi*0.005*0.8*5000)/(2*pi*0.5*10)',5,'']]},
ejercicios:[
{nivel:'base',p:'Una raíz crece 1,5 cm al día. ¿Cuántos centímetros avanza en tres semanas?',calc:'1.5*21',r:31.5,u:'',pista:'Son 21 días.',sol:r`$1,5\cdot21=31,5$ centímetros.`},
{nivel:'base',p:'Una planta de centeno tiene 620 km de raíces. ¿Cuántos metros son por cada uno de sus 80 días de vida?',calc:'620[km]/80',r:7750,u:'m',pista:'Pasa a metros y divide.',sol:r`$\frac{620\,000}{80}=7750$ metros al día.`},
{nivel:'intermedio',p:'Una raíz absorbe 2 L de agua al día con 1,5 mmol de nitrato por litro. ¿Cuántos milimoles capta?',calc:'2[L]*1.5[mmol/L]',r:3,u:'mmol',pista:'Caudal por concentración.',sol:r`$2\cdot1,5=3$ milimoles al día.`},
{nivel:'intermedio',p:'Un nódulo fija nitrógeno y le cuesta a la planta el 8 % de su fotosíntesis, que son 50 kJ al día. ¿Cuántos kilojulios gasta?',calc:'50*0.08',r:4,u:'',pista:'Es un porcentaje.',sol:r`$50\cdot0,08=4\ud{kJ}$ diarios.`},
{nivel:'carrera',p:'El fósforo difunde con D = 10⁻¹¹ m²/s. ¿Cuántos milímetros mide la zona agotada tras 10 días?',calc:'sqrt(2*1e-11[m^2/s]*10[d])',r:4.16,u:'mm',pista:r`$\sqrt{2Dt}$, con el tiempo en segundos.`,sol:r`$t=864\,000\ud{s}$. $\sqrt{2\cdot10^{-11}\cdot8,64\cdot10^5}=4,16\cdot10^{-3}\ud{m}$: $4,16$ milímetros.`},
{nivel:'carrera',p:'La nitrogenasa gasta 16 ATP por molécula de N₂, y cada ATP rinde 50 kJ/mol. ¿Cuántos kilojulios cuesta fijar un mol de N₂?',calc:'16*50[kJ/mol]',r:800,u:'kJ/mol',pista:'Multiplica.',sol:r`$800\ud{kJ/mol}$. El proceso industrial de Haber y Bosch gasta del orden de $500$, y consume cerca del 1 % de la energía del mundo.`}],
errores:[
['Llamar raíz a todo lo que está bajo tierra','La patata y el jengibre son tallos.'],
['Creer que la raíz absorbe por toda su superficie','Casi todo entra por la zona de pelos, cerca de la punta.'],
['Pensar que la planta toma los nutrientes sin ayuda','En la mayoría de los casos los recibe de un hongo.']],
test:[
['base','¿Qué protege la punta de la raíz?',['El xilema','Un pelo absorbente','La cofia'],2,'Se desgasta al avanzar.'],
['base','¿Dónde se absorbe casi toda el agua?',['En la cofia que protege la punta','En la parte vieja de la raíz','En la zona de pelos'],2,'Cerca de la punta.'],
['base','¿Qué raíz tiene el trigo?',['Axonomorfa','Fasciculada','Aérea'],1,'Es una monocotiledónea.'],
['intermedio','¿Qué obliga a hacer la banda de Caspary?',['Que el agua suba mucho más deprisa','Que la raíz se ramifique hacia el agua','Que todo pase por una membrana antes del xilema'],2,'Es una aduana.'],
['intermedio','¿Qué recibe la planta de una micorriza?',['Sombra','Fósforo y agua','Nitrógeno del aire'],1,'A cambio de azúcares.'],
['intermedio','¿Qué bacterias fijan nitrógeno en las leguminosas?',['Las lactobacterias','Las cianobacterias del mar','Las del género Rhizobium'],2,'Viven en nódulos.'],
['carrera','¿Por qué hace falta tanta raíz para el fósforo?',['Porque la planta lo gasta muy deprisa','Porque difunde muy despacio y se agota alrededor','Porque se evapora'],1,'Hay que ir a buscarlo.'],
['carrera','¿Para qué sirve la leghemoglobina?',['Para dar color rosado a la flor','Para transportar azúcares por el floema','Para mantener bajo el oxígeno en el nódulo'],2,'La nitrogenasa se destruye con oxígeno.'],
['carrera','¿Qué estímulo manda sobre la gravedad en una raíz?',['La luz del sol','El viento dominante','La humedad'],2,'La raíz va hacia el agua.']],
resumen:['La raíz crece por la punta y absorbe por la zona de pelos.','La endodermis obliga a pasar por una membrana y filtra lo que sube.','Micorrizas y nódulos aportan fósforo y nitrógeno a cambio de azúcares.','El fósforo exige explorar el suelo, y el nitrato llega con el agua.'],
fuentes:[BIO('30.3','Roots','30-3-roots'),BIO('31.2','The Soil','31-2-the-soil'),BIO('31.3','Nutritional Adaptations of Plants','31-3-nutritional-adaptations-of-plants'),wiki('Raíz (botánica)','Ra%C3%ADz_(bot%C3%A1nica)')]
})

ampliar('B08.07',{
minutos:55,
pregunta:'¿Cómo llega el agua a la copa de un árbol sin ninguna bomba?',
clave:r`Tirando de ella. El agua se evapora en las hojas, y como las moléculas se agarran entre sí, al irse unas tiran de las de atrás. La columna entera queda **en tensión**, como una cuerda estirada. El sol pone la energía y el árbol solo tiene que dejar que pase. Por el floema, en cambio, el azúcar se mueve a presión, y ahí sí gasta energía.`,
objetivos:['Describir los tejidos de un tallo y el crecimiento secundario.','Explicar la cohesión y la tensión en el xilema.','Entender el transporte por el floema.','Calcular caudales, velocidades y anillos de crecimiento.'],
requiere:['B08.06','B08.03'],
abre:['B08.08','B08.10'],
matematicas:[
{t:'Anillos y área',p:[
r`Un anillo entre los radios $r$ y $r+e$ tiene un área de unos $2\pi r e$. Al crecer el tronco, el mismo grosor de anillo representa más madera cada año.`]},
{nivel:'intermedio',t:'Velocidad a partir del caudal',p:[
r`$v=\frac{Q}{A}$. Conviene pasar todo a las mismas unidades. Cien litros al día son $1,16\ud{cm^3/s}$, y repartidos por una sección de $10\ud{cm^2}$ dan $v=0,116\ud{cm/s}$.`]}],
niveles:{
base:[
{t:'Qué hay en un tallo',p:[
{tabla:{cab:['Tejido','Trabajo'],filas:[['Epidermis','Cubre, con cutícula'],['Parénquima','Relleno vivo, reservas y fotosíntesis'],['Colénquima','Sostiene lo que todavía crece'],['Esclerénquima','Sostiene con paredes rígidas, células muertas'],['Xilema','Sube agua y sales'],['Floema','Reparte azúcares']]}},
'En las eudicotiledóneas los haces de xilema y floema se ordenan en un anillo, y en las monocotiledóneas están dispersos. Por eso una palmera no engorda como un roble: le falta el anillo que lo permite.']},
{t:'El tronco por dentro',p:[
{pasos:[
['Cámbium','Una capa de células que se divide todo el año y añade xilema hacia dentro y floema hacia fuera.'],
['Madera','El xilema viejo se acumula y forma el tronco. Casi todo él está muerto.'],
['Anillos','En primavera los vasos son anchos y claros; en verano, estrechos y oscuros. La pareja es un año.'],
['Corteza','Todo lo que hay fuera del cámbium. Incluye el floema y el corcho.']]},
'Una herida en anillo alrededor del tronco mata al árbol: corta el floema y las raíces se quedan sin azúcar, aunque el agua siga subiendo un tiempo.']}],
intermedio:[
{t:'La cuerda de agua',p:[
'El agua se evapora por los estomas de la hoja. Al salir, se tira de la que queda en los vasos. Como las moléculas de agua se atraen entre sí, la columna aguanta ese tirón sin romperse y sube desde la raíz.',
{tabla:{cab:['','Xilema','Floema'],filas:[['Células','Muertas y huecas','Vivas, con una célula acompañante'],['Mueve','Agua y sales','Azúcares y otras moléculas'],['Sentido','Siempre hacia arriba','De donde sobra a donde falta'],['Fuerza','Tensión, desde la hoja','Presión, generada por la planta'],['Gasta energía','No','Sí']]}},
'La prueba más sencilla de que el floema va a presión la dan los pulgones: clavan su estilete en un tubo y el líquido los llena solo. Si se corta el insecto y se deja el estilete, sigue saliendo savia.']},
{t:'Los estomas deciden',p:[
'Abrir un estoma es dejar entrar CO₂ y, a la vez, dejar salir agua. La planta no puede tener una cosa sin la otra, y todo su diseño es un reparto de ese conflicto.',
{figura:grafica({x:[0,24],y:[0,1],ejeX:'hora del día',ejeY:'apertura (relativa)',titulo:'Apertura de los estomas a lo largo del día',series:[{f:t=>t<6||t>20?.05:Math.max(.05,Math.sin((t-6)*Math.PI/14)),nombre:'día normal'},{f:t=>t<6||t>20?.05:Math.max(.05,Math.sin((t-6)*Math.PI/14))*(t>11&&t<16?.3:1),nombre:'día seco'}]}),pie:'Con calor y sequía al mediodía, muchas plantas cierran y renuncian a fotosintetizar unas horas.'}]}],
carrera:[
{t:'Hasta dónde aguanta la columna',p:[
r`El agua en tensión está en un estado inestable: en teoría debería hervir, porque su presión es negativa. Se mantiene líquida porque no hay dónde empezar una burbuja en un tubo estrecho y mojado. Si entra aire por un poro, la burbuja crece de golpe y el vaso queda **cavitado**. Se oye con sensores acústicos: un árbol estresado cruje en ultrasonidos.`,
{f:r`\Psi_{\text{hoja}}=\Psi_{\text{suelo}}-\rho g h-\Delta P_{\text{roce}}`},
r`Cada especie tiene un umbral de tensión que soporta sin perder la mitad de su conductividad. Comparar ese umbral con la tensión que de hecho alcanza en verano da su margen de seguridad, y predice bastante bien qué especies mueren en las sequías extremas. En la de 2017 y 2018 murieron pinares enteros en el interior peninsular.`]},
{t:'Empujar el azúcar',p:[
r`La hipótesis del **flujo por presión**, propuesta por Ernst Münch en 1930, explica el floema. En la hoja, la planta carga sacarosa activamente en el tubo. El agua entra por ósmosis y sube la presión hasta $1$ o $2\ud{MPa}$. En la raíz o el fruto se descarga el azúcar, baja la presión, y la diferencia empuja el líquido de un extremo al otro.`,
r`La savia del floema lleva del 10 al $30\ud{\%}$ de azúcar y avanza a $0,5$ o $1\ud{m/h}$, cien veces más despacio que el xilema. De ahí se saca el sirope de arce y, en otro sentido, de ahí viven los pulgones, que han de beber mucho para obtener los pocos aminoácidos que lleva y sueltan el resto como melaza.`,
r`Cuando hay más de un destino, los más fuertes se llevan más: un fruto en crecimiento gana a una hoja joven. Ese reparto entre **fuentes y sumideros** es lo que manipula la poda, y lo que decide el tamaño de un tomate.`]},
{t:'Leer un tronco',p:[
r`Los anillos registran el clima: un año húmedo da un anillo ancho. La **dendrocronología** compara patrones de anchura y data madera con precisión de un año. Así se fechan vigas de catedrales y se reconstruyen sequías de hace milenios. Con el pino longevo de California se ha construido una serie continua de más de 9000 años.`,
r`El dato se usa también para calibrar el carbono 14, porque la proporción de ese isótopo en la atmósfera ha variado. Y en 2024 el análisis de anillos confirmó un pico enorme de radiación en el año 775, hoy atribuido a una tormenta solar.`]}]},
formulas:[
{n:'Velocidad de la savia',f:r`v=\frac QA`,d:'Caudal entre sección conductora.'},
{n:'Potencial en la hoja',f:r`\Psi_{\text{hoja}}=\Psi_{\text{suelo}}-\rho g h-\Delta P_{\text{roce}}`,d:'Todo en megapascales.'},
{n:'Área de un anillo',f:r`A\approx2\pi r e`,d:'Madera añadida en un año.'},
{n:'Eficiencia del uso del agua',f:r`W=\frac{\text{CO}_2\ \text{fijado}}{\text{H}_2\text{O perdida}}`,d:'Del orden de 1 a 10 gramos de materia seca por litro de agua.'}],
ejemplo:{t:'Un roble en un día de verano',p:[
r`Un roble transpira $250\ud{L}$ al día por una sección de albura de $80\ud{cm^2}$, de los cuales el $10\ud{\%}$ son vasos abiertos. Mide $18\ud{m}$. ¿A qué velocidad va el agua y qué tensión hace falta?`,
{pasos:[
['Caudal',r`$250$ litros al día son $2,89\ud{cm^3/s}$.`],
['Sección útil',r`$8\ud{cm^2}$.`],
['Velocidad',r`$\frac{2,89}{8}=0,36\ud{cm/s}$, unos $13\ud{m/h}$.`],
['Altura',r`$\rho g h=1000\cdot9,81\cdot18=0,177\ud{MPa}$.`],
['Con el roce',r`Si el rozamiento cuesta otro tanto y el suelo está a $-0,3\ud{MPa}$, la hoja estará cerca de $-0,65\ud{MPa}$, un valor cómodo.`]]}],
fin:['En un día seco con el suelo a −1,2 MPa, la hoja bajaría a −1,55 y la planta cerraría estomas. Transpirar menos reduce el roce y alivia la tensión.'],
comprueba:[['250[L]/(1[d])',2.894,'cm^3/s'],['250[L]/(1[d])/(8[cm^2])',.3617,'cm/s'],['1000[kg/m^3]*9.81[m/s^2]*18[m]',.1766,'MPa']]},
ejercicios:[
{nivel:'base',p:'Un tronco tiene 95 anillos. ¿Cuántos años tiene el árbol, aproximadamente?',calc:'95',r:95,u:'',pista:'Cada pareja clara y oscura es un año.',sol:r`Unos $95$ años, contados a la altura del corte.`},
{nivel:'base',p:'Un árbol transpira 180 L al día. ¿Cuántos litros al año?',calc:'180*365',r:65700,u:'',pista:'Multiplica por los días.',sol:r`$65\,700$ litros, unas 65 toneladas de agua.`},
{nivel:'intermedio',p:'La savia del floema avanza a 0,8 m/h. ¿Cuántas horas tarda en recorrer 12 m?',calc:'12[m]/(0.8[m/h])',r:15,u:'h',pista:'Espacio entre velocidad.',sol:r`$\frac{12}{0,8}=15$ horas.`},
{nivel:'intermedio',p:'Un tronco de 20 cm de radio añade un anillo de 3 mm. ¿Cuántos cm² de madera gana en esa sección?',calc:'2*pi*20*0.3',r:37.7,u:'',pista:r`$2\pi r e$.`,sol:r`$2\pi\cdot20\cdot0,3=37,7\ud{cm^2}$. Con 40 cm de radio serían el doble, con el mismo grosor.`},
{nivel:'carrera',p:'Una planta fija 4 g de materia seca por litro de agua transpirada. ¿Cuántos litros necesita para producir 1 kg?',calc:'1[kg]/(4[g/L])',r:250,u:'L',pista:'Divide.',sol:r`$\frac{1000}{4}=250$ litros. Un kilo de trigo ronda esa cifra.`},
{nivel:'carrera',p:'El suelo está a −1,0 MPa y la hoja de un árbol de 25 m a −2,2. Descontada la altura, ¿cuántos MPa quedan para vencer el rozamiento?',calc:'2.2-1.0-1000*9.81*25/1e6',r:.955,u:'',pista:'Resta la columna de agua.',sol:r`$1,2-0,245=0,955\ud{MPa}$. Si el suelo se secase a $-1,8$, el margen desaparecería.`}],
errores:[
['Creer que la raíz bombea el agua hacia arriba','El tirón viene de la evaporación en las hojas.'],
['Pensar que todo el tronco conduce agua','Solo lo hace la albura, la parte externa. El duramen es madera ya inactiva.'],
['Confundir xilema y floema','Uno sube agua por tensión y el otro reparte azúcar a presión.']],
test:[
['base','¿Qué capa hace engordar el tronco?',['La corteza','El cámbium','El duramen'],1,'Añade xilema y floema.'],
['base','¿Qué transporta el floema?',['Agua del suelo','Oxígeno','Azúcares'],2,'Desde las hojas a donde haga falta.'],
['base','¿Por qué se ven anillos?',['Porque el árbol se tumba cada año','Porque los vasos de primavera y verano son distintos','Porque la corteza se parte'],1,'Anchos y claros, luego estrechos y oscuros.'],
['intermedio','¿Qué mantiene unida la columna de agua?',['La presión que ejerce la raíz desde abajo','Una bomba situada en la base del tronco','La atracción entre moléculas de agua'],2,'Es la cohesión.'],
['intermedio','¿Qué pierde la planta al abrir los estomas?',['Azúcar','Nitrógeno','Agua'],2,'Y a cambio entra CO₂.'],
['intermedio','¿Qué demuestran los pulgones sobre el floema?',['Que lleva solo agua','Que va a presión','Que no tiene azúcar'],1,'La savia llena el estilete sola.'],
['carrera','¿Qué es la cavitación en el xilema?',['Que el tubo se llena de aire y deja de conducir','Que la raíz se pudre por exceso de agua','Que el agua del tronco se congela en invierno'],0,'Ocurre con mucha tensión.'],
['carrera','¿Qué propone la hipótesis de Münch?',['Que la savia del floema sube por capilaridad','Que el azúcar lo mueve el viento de las hojas','Que cargar azúcar genera presión que empuja la savia'],2,'Es el flujo por presión.'],
['carrera','¿Para qué sirve la dendrocronología?',['Para medir el agua de un árbol','Para fechar maderas y reconstruir el clima','Para contar las hojas'],1,'Compara patrones de anillos.']],
resumen:['El tallo lleva xilema y floema, y el cámbium añade madera cada año.','El agua sube en tensión gracias a la evaporación y la cohesión.','El floema mueve azúcar a presión, de fuentes a sumideros.','Los anillos guardan el clima de cada año.'],
fuentes:[BIO('30.2','Stems','30-2-stems'),BIO('30.5','Transport of Water and Solutes in Plants','30-5-transport-of-water-and-solutes-in-plants'),wiki('Tallo','Tallo'),wiki('Xilema','Xilema')]
})

ampliar('B08.08',{
minutos:50,
pregunta:'¿Por qué una hoja es plana y no una bola?',
clave:r`Porque la luz llega desde fuera y el CO₂ está muy diluido. Una lámina delgada expone mucha superficie con poca materia, deja que la luz llegue a todas sus células y acorta el camino del gas hasta el cloroplasto. El precio es perder agua. Toda hoja es un acuerdo entre captar carbono y no secarse, y cada clima lo resuelve de otra manera.`,
objetivos:['Describir la anatomía de una hoja.','Explicar el funcionamiento de los estomas.','Comparar las estrategias C3, C4 y CAM.','Calcular transpiración y balance de carbono.'],
requiere:['B08.07','B03.06'],
abre:['B08.10','B14.04'],
matematicas:[
{t:'Área foliar de un árbol',p:[
r`El **índice de área foliar** es la superficie de hoja por superficie de suelo. Con un índice de 5, bajo un metro cuadrado de bosque hay $5\ud{m^2}$ de hoja.`]},
{nivel:'intermedio',t:'Resistencias en serie',p:[
r`Si un gas pasa por dos obstáculos seguidos, las resistencias se suman: $r_{total}=r_1+r_2$, y el flujo es $\frac{\Delta c}{r_{total}}$. Manda la mayor.`]}],
niveles:{
base:[
{t:'Por dentro',p:[
{figura:esquema({alto:200,titulo:'Corte de una hoja',piezas:[['trazo','M40 50h470v22h-470z',{relleno:'var(--c1)'}],['trazo','M40 72h470v46h-470z',{relleno:'var(--c3)'}],['trazo','M40 118h470v38h-470z',{relleno:'var(--c4)'}],['trazo','M40 156h470v20h-470z',{relleno:'var(--c1)'}],['texto',250,64,'epidermis con cutícula'],['texto',250,98,'parénquima en empalizada'],['texto',250,140,'parénquima esponjoso'],['circulo',300,176,9,{relleno:'var(--c2)'}],['circulo',326,176,9,{relleno:'var(--c2)'}],['texto',420,195,'estoma'],['circulo',150,137,13]]}),pie:'Las células alargadas de arriba captan la luz; las de abajo, con huecos, dejan circular el gas.'},
{lista:['**Epidermis.** Transparente, con cutícula. Casi sin cloroplastos.','**Empalizada.** Células alargadas y apretadas, llenas de cloroplastos.','**Esponjoso.** Células sueltas con mucho aire entre ellas.','**Estomas.** Casi siempre en el envés, para evitar el sol directo y el viento.','**Nervios.** Llevan el xilema y el floema hasta cada rincón.']}]},
{t:'La válvula',p:[
'Un estoma son dos células que se curvan al llenarse de agua y dejan un poro. Para abrirlo, bombean potasio hacia dentro, el agua entra detrás por ósmosis y la célula se hincha. Para cerrarlo, sacan el potasio.',
'Abren con luz, con poco CO₂ dentro de la hoja y con el reloj interno. Cierran con sequía, con calor fuerte o de noche. La señal de la sequía es una hormona, el **ácido abscísico**, que la raíz manda cuando el suelo se seca: la hoja se entera antes de notar la falta de agua.']}],
intermedio:[
{t:'El dilema',p:[
r`Por el mismo poro entra CO₂ y sale vapor de agua. Pero el aire tiene $420$ partes por millón de CO₂ y el interior de la hoja está saturado de vapor, de modo que salen del orden de 200 a 400 moléculas de agua por cada CO₂ que entra.`,
{tabla:{cab:['Hoja','Rasgos','Dónde'],filas:[['De sol','Gruesa, empalizada doble, pequeña','Copa de un árbol'],['De sombra','Fina y ancha, poca empalizada','Interior de la copa'],['De clima seco','Pequeña, cutícula gruesa, estomas hundidos y pelos','Monte mediterráneo'],['Acuática','Sin cutícula, estomas arriba o ausentes','Nenúfar']]}},
'Un mismo árbol fabrica los dos primeros tipos a la vez. La hoja no es un plano fijo, sino una respuesta al sitio donde le toca crecer.']},
{t:'Tres maneras de fijar carbono',p:[
{tabla:{cab:['Ruta','Cómo','Ventaja','Ejemplos'],filas:[['C3','La rubisco fija el CO₂ directamente','Sencilla y barata','Trigo, arroz, roble'],['C4','Lo concentra primero en otras células','Rinde con calor y luz fuerte','Maíz, caña, sorgo'],['CAM','Abre de noche y guarda el CO₂ como ácido','Ahorra muchísima agua','Cactus, piña, agave']]}},
r`El problema que resuelven las dos últimas es que la **rubisco** confunde el CO₂ con el O₂. Cuando se equivoca, la planta pierde carbono y energía: es la **fotorrespiración**, y empeora con el calor. Concentrar el CO₂ alrededor de la enzima lo evita.`]}],
carrera:[
{t:'Las cuentas del intercambio',p:[
{f:r`A=\frac{c_a-c_i}{r_a+r_s},\qquad E=\frac{w_i-w_a}{r_a+r_s}`},
r`El flujo de CO₂ hacia dentro y el de agua hacia fuera comparten casi las mismas resistencias: la de la capa de aire quieto pegada a la hoja y la del estoma. Como el agua difunde $1,6$ veces mejor, la relación entre lo que gana y lo que pierde está acotada.`,
r`La hoja puede mejorar el trato de dos maneras: bajando $c_i$, es decir, consumiendo el CO₂ más deprisa, o aprovechando momentos de aire húmedo. Las plantas C4 hacen lo primero y las CAM, lo segundo de forma radical.`]},
{t:'Dos inventos repetidos',p:[
r`La ruta **C4** ha aparecido más de 60 veces por separado, casi todas en los últimos 30 millones de años, cuando bajó el CO₂ atmosférico. Es un caso espectacular de evolución convergente ([[B05.06]]). Las plantas C4 son el $3\ud{\%}$ de las especies y hacen cerca del $23\ud{\%}$ de la fotosíntesis terrestre, porque dominan las sabanas tropicales.`,
r`La ruta **CAM** separa en el tiempo lo que la C4 separa en el espacio. De noche abre los estomas, cuando el aire está húmedo y fresco, y guarda el CO₂ como ácido málico en la vacuola; de día cierra y lo libera dentro. Una planta CAM puede fijar diez veces más carbono por litro de agua que una C3, a cambio de crecer despacio. Si masticas una hoja de *Kalanchoe* al amanecer sabe ácida, y por la tarde no.`,
r`Un proyecto internacional intenta desde 2008 instalar la maquinaria C4 en el arroz. Sería un salto de rendimiento, y sigue sin lograrse: hacen falta cambios anatómicos y bioquímicos a la vez.`]},
{t:'Nacer, durar y caer',p:[
r`Hay una relación general entre lo que cuesta una hoja y lo que dura, válida en todo el mundo: las hojas caras y gruesas viven años y rinden poco por gramo; las baratas y finas viven meses y rinden mucho. Es el **espectro económico foliar**, descrito a partir de miles de especies.`,
r`Caducas y perennes son dos soluciones. Un haya fabrica hojas baratas y las tira antes del invierno, cuando no habría luz ni agua líquida. Una encina mantiene hojas duras tres años y aprovecha cualquier día templado de invierno, frecuente en el clima mediterráneo.`,
r`Antes de caer, la hoja recupera buena parte de su nitrógeno y su fósforo, y la clorofila se degrada: aparecen los carotenos amarillos que ya estaban y, en algunas especies, antocianos rojos fabricados a propósito. La planta recicla entre la mitad y dos tercios del nitrógeno de sus hojas.`]}]},
formulas:[
{n:'Flujo de CO₂',f:r`A=\frac{c_a-c_i}{r_a+r_s}`,d:'Diferencia de concentración entre resistencias en serie.'},
{n:'Transpiración',f:r`E=\frac{w_i-w_a}{r_a+r_s}`,d:'Mismo esquema, con vapor de agua.'},
{n:'Índice de área foliar',f:r`\mathrm{IAF}=\frac{\text{superficie de hoja}}{\text{superficie de suelo}}`,d:'De 1 en un matorral a 8 en un bosque denso.'},
{n:'Eficiencia instantánea',f:r`\frac AE`,d:'Moléculas de CO₂ fijadas por molécula de agua perdida.'}],
ejemplo:{t:'Cuánta agua gasta un maizal',p:[
r`Un maizal tiene un índice de área foliar de 4 y transpira $4\ud{mmol}$ de agua por metro cuadrado de hoja y segundo durante 10 horas al día. ¿Cuántos litros por hectárea y día? ¿Y en milímetros de lluvia?`,
{pasos:[
['Hoja por hectárea',r`$4\cdot10^4=4\cdot10^4\ud{m^2}$.`],
['Por segundo',r`$4\cdot10^4\cdot0,004=160\ud{mol/s}$.`],
['En el día',r`$160\cdot36\,000=5,76\cdot10^6\ud{mol}$.`],
['En litros',r`$\cdot18\ud{g/mol}=1,04\cdot10^8\ud{g}=103\,700\ud{L}$, que sobre una hectárea son $10,4\ud{mm}$.`]]}],
fin:['Diez milímetros al día es una cifra alta, propia de un cultivo regado en verano. Explica por qué el maíz es un cultivo exigente en agua, aunque su ruta C4 sea eficiente por molécula fijada.'],
comprueba:[['4*1e4*4[mmol/s]*10[h]*18[g/mol]',103680,'kg'],['4*1e4*0.004*36000*18/1000/1e4',10.37,'']]},
ejercicios:[
{nivel:'base',p:'Una hoja mide 12 cm por 6 cm. ¿Cuántos cm² tiene contando las dos caras?',calc:'2*12*6',r:144,u:'',pista:'Multiplica y dobla.',sol:r`$2\cdot72=144\ud{cm^2}$.`},
{nivel:'base',p:'Un bosque tiene un índice de área foliar de 6. ¿Cuántos m² de hoja hay sobre una hectárea?',calc:'6*10000',r:60000,u:'',pista:'Una hectárea son 10 000 m².',sol:r`$60\,000\ud{m^2}$, seis hectáreas de hoja.`},
{nivel:'intermedio',p:'Se pierden 300 moléculas de agua por cada CO₂ fijado. ¿Cuántos gramos de agua por gramo de carbono?',calc:'300*18/12',r:450,u:'',pista:'Compara masas molares.',sol:r`$\frac{300\cdot18}{12}=450$ gramos de agua por gramo de carbono.`},
{nivel:'intermedio',p:'La resistencia de la capa de aire es 0,4 y la del estoma, 2,1 s/cm. ¿Qué porcentaje del total aporta el estoma?',calc:'2.1/2.5',r:84,u:'%',pista:'Súmalas primero.',sol:r`$\frac{2,1}{2,5}=84\ud{\%}$. El estoma manda, y por eso cerrarlo es tan eficaz.`},
{nivel:'carrera',p:'El aire tiene 420 ppm de CO₂ y la hoja mantiene 250 dentro, con una resistencia total de 2,5 s/cm. Si se cierra el estoma hasta 8 s/cm y el interior baja a 150, ¿por cuánto se multiplica la entrada de CO₂?',calc:'((420-150)/8)/((420-250)/2.5)',r:.496,u:'',pista:'Calcula cada flujo.',sol:r`$\frac{33,8}{68}=0,496$: casi la mitad. Cerrar ahorra mucha agua y cuesta la mitad del carbono.`},
{nivel:'carrera',p:'Una hoja cuesta 0,8 g de materia y produce 0,02 g al día. ¿Cuántos días tarda en devolver lo invertido?',calc:'0.8/0.02',r:40,u:'',pista:'Divide.',sol:r`$40$ días. Una hoja cara debe durar bastante más que eso para salir a cuenta.`}],
errores:[
['Pensar que los estomas están para respirar','Sirven sobre todo para dejar entrar CO₂. El intercambio de oxígeno va con ello.'],
['Creer que las plantas CAM son más productivas','Ahorran agua y crecen despacio.'],
['Decir que la hoja se pone amarilla porque fabrica un pigmento nuevo','El amarillo ya estaba. Se ve al desaparecer la clorofila.']],
test:[
['base','¿Dónde hay más cloroplastos?',['En la epidermis','En el parénquima en empalizada','En la cutícula'],1,'Son células alargadas bajo la superficie.'],
['base','¿Dónde suelen estar los estomas?',['En el envés','En los nervios','En la cutícula'],0,'Protegidos del sol directo.'],
['base','¿Qué entra por un estoma abierto?',['Nitrógeno del suelo','Azúcar','CO₂'],2,'Y sale vapor de agua.'],
['intermedio','¿Qué ion bombean las células del estoma para abrirlo?',['Potasio','Hierro del suelo','Calcio de la pared'],0,'El agua entra detrás por ósmosis.'],
['intermedio','¿Qué hormona ordena cerrar en la sequía?',['La auxina','El ácido abscísico','La insulina'],1,'La envía la raíz.'],
['intermedio','¿Qué error comete la rubisco?',['Fija oxígeno en lugar de CO₂','Rompe el agua antes de tiempo','Fabrica clorofila de más en la sombra'],0,'Causa la fotorrespiración.'],
['carrera','¿Qué hace una planta CAM de noche?',['Nada, está parada','Abre los estomas y guarda el CO₂ como ácido','Pierde todas sus hojas'],1,'De día cierra y lo libera.'],
['carrera','¿Cuántas veces ha aparecido la ruta C4?',['Una sola vez, en el antepasado del maíz','Dos veces, en el maíz y en la caña','Más de sesenta, por separado'],2,'Es convergencia evolutiva.'],
['carrera','¿Qué dice el espectro económico foliar?',['Que las hojas caras duran más y rinden menos por gramo','Que todas las hojas cuestan prácticamente igual','Que las hojas más finas son las que más viven'],0,'Vale en todo el mundo.']],
resumen:['La hoja es una lámina que capta luz y deja circular el gas.','Los estomas reparten el conflicto entre captar CO₂ y perder agua.','C4 y CAM concentran el CO₂ y evitan la fotorrespiración.','El coste y la duración de una hoja van ligados.'],
fuentes:[BIO('30.4','Leaves','30-4-leaves'),BIO('30.5','Transport of Water and Solutes in Plants','30-5-transport-of-water-and-solutes-in-plants'),wiki('Hoja','Hoja')]
})

ampliar('B08.09',{
minutos:50,
pregunta:'¿Por qué una flor paga con néctar en vez de hacerlo todo ella?',
clave:r`Porque está clavada en el suelo y necesita que su polen llegue a otra planta de su especie. Contratar a un animal es más barato que producir polen a toneladas. La misma lógica vale para el fruto. Y como las plantas no pueden elegir pareja moviéndose, han desarrollado métodos químicos para no fecundarse a sí mismas.`,
objetivos:['Relacionar la forma de una flor con su polinizador.','Explicar los mecanismos para evitar la autofecundación.','Comparar los tipos de fruto y de dispersión.','Calcular germinación, dispersión y rendimiento de un cultivo.'],
requiere:['B08.05'],
abre:['B08.10','B14.06','B15.04'],
matematicas:[
{t:'Decaimiento con la distancia',p:[
r`Muchas semillas se reparten según $n=n_0e^{-x/\lambda}$. Con $\lambda=5\ud{m}$, a $15\ud{m}$ queda $e^{-3}=5\ud{\%}$ de la densidad inicial.`]},
{nivel:'intermedio',t:'Cadenas de porcentajes',p:[
r`Si germina el $60\ud{\%}$, sobrevive el $30\ud{\%}$ de los que germinan y florece el $50\ud{\%}$ de los supervivientes, llega a flor el $0,6\cdot0,3\cdot0,5=9\ud{\%}$.`]}],
niveles:{
base:[
{t:'Cada flor, su cliente',p:[
{tabla:{cab:['Polinizador','Flores que lo atraen'],filas:[['Abejas','Azules o amarillas, con guías, olor dulce, plataforma donde posarse'],['Mariposas','Tubo estrecho y largo, colores vivos, de día'],['Polillas','Blancas, muy olorosas, abiertas de noche'],['Aves','Rojas, mucho néctar, sin olor, firmes'],['Moscas','Color pardo y olor a carne podrida'],['Viento','Sin pétalos, anteras colgantes, estigmas plumosos']]}},
'Las abejas ven el ultravioleta y no el rojo. Muchas flores que a nosotros nos parecen lisas tienen dibujos ultravioleta que señalan el néctar, como las luces de una pista de aterrizaje.']},
{t:'Frutos y viajes',p:[
{tabla:{cab:['Dispersión','Rasgos del fruto','Ejemplo'],filas:[['Viento','Alas o plumas','Arce, diente de león'],['Animal que lo come','Pulpa dulce, semilla dura','Cereza, higo'],['Animal que lo lleva pegado','Ganchos','Lampazo'],['Agua','Flota y es impermeable','Coco'],['Por sí misma','Estalla al secarse','Retama, violeta']]}},
'La semilla que atraviesa un tubo digestivo suele germinar mejor: el jugo desgasta la cubierta y el animal la deja con abono.']}],
intermedio:[
{t:'No casarse consigo mismo',p:[
'Autofecundarse garantiza semilla pero pierde variabilidad y saca a la luz los alelos recesivos dañinos, la **depresión por consanguinidad**. Las plantas lo evitan de varias maneras:',
{lista:['**Momentos distintos.** Las anteras y el estigma maduran en días diferentes en la misma flor.','**Posiciones distintas.** Estilos largos y cortos en plantas diferentes, como en la prímula.','**Sexos separados.** Flores masculinas y femeninas, en la misma planta o en pies distintos, como el sauce o el kiwi.','**Rechazo químico.** La **autoincompatibilidad**: el estigma reconoce el polen propio por sus genes y detiene el tubo.']},
'El sistema de autoincompatibilidad tiene decenas de versiones en una población, igual que el HLA humano ([[B07.06]]), y por la misma razón: ser raro da ventaja, porque tu polen es compatible con casi todo el mundo.']},
{t:'Cuando conviene autofecundarse',p:[
'La autofecundación no siempre es mala. Una planta que coloniza una isla sola no tiene con quién cruzarse, y ahí asegurar semilla vale más que la variabilidad. Muchas malas hierbas y plantas de ambientes extremos se autofecundan.',
'Y hay un punto intermedio: flores que se abren y, si nadie las visita, acaban cerrándose sobre sí mismas. Es un seguro.']}],
carrera:[
{t:'Dónde cae la semilla',p:[
{f:r`n(x)=n_0\,e^{-x/\lambda}`},
r`Debajo del árbol madre la densidad de semillas es máxima, y justo ahí la mortalidad también lo es, porque se concentran los patógenos y los que comen semillas de esa especie. El resultado es que el número de plantas que sobreviven tiene un máximo a cierta distancia del tronco.`,
r`Esa idea, propuesta por Daniel Janzen y Joseph Connell hacia 1970, explica por qué en las selvas tropicales los árboles de una misma especie están separados y caben cientos de especies en una hectárea. Los experimentos la apoyan, sobre todo cuando los patógenos del suelo son específicos.`]},
{t:'Semillas y agricultura',p:[
r`Domesticar un cereal consistió, sobre todo, en seleccionar plantas cuyo tallo **no** se rompe al madurar, de modo que la espiga se mantenga entera hasta la cosecha. En el trigo y la cebada, esa pérdida de la dispersión natural aparece en el registro arqueológico a lo largo de unos 2000 años. Una planta domesticada depende del agricultor: ya no sabe sembrarse sola.`,
r`Buena parte de la agricultura depende además de los polinizadores. Del $75\ud{\%}$ de los cultivos que se benefician de ellos, muchos no dependen por completo, y por eso la cifra en volumen de alimento baja a cerca del $35\ud{\%}$. Las almendras de California necesitan cada febrero el traslado de más de un millón de colmenas.`,
r`La apicultura no sustituye a los polinizadores silvestres. Muchas plantas necesitan abejas que vibran para soltar el polen, como los abejorros en el tomate, algo que la abeja de la miel no hace.`]},
{t:'Clonar en vez de cruzarse',p:[
r`La reproducción **asexual** es común: estolones de la fresa, rizomas del bambú, bulbos del ajo, tubérculos de la patata. Produce copias idénticas, y por eso el plátano Cavendish del supermercado es un único clon estéril, sin pepitas, vulnerable a una enfermedad que ya ha arrasado una variedad anterior.`,
r`Hay casos extremos. Un bosque de álamos de Utah llamado Pando es un solo individuo de unas 47 000 ramas unidas por las raíces, con decenas de miles de años. Y la vid, el olivo y el manzano se multiplican por injerto desde hace siglos: cada variedad es un clon mantenido vivo durante generaciones.`]}]},
formulas:[
{n:'Densidad de semillas',f:r`n(x)=n_0\,e^{-x/\lambda}`,d:r`$\lambda$, distancia característica de dispersión.`},
{n:'Supervivencia encadenada',f:r`p=p_1p_2p_3`,d:'Germinación, supervivencia y llegada a la reproducción.'},
{n:'Semillas por planta',f:r`S=F\cdot\acute{o}\cdot e`,d:'Flores por planta, óvulos por flor y eficacia de la polinización.'}],
ejemplo:{t:'De la flor a la planta adulta',p:[
r`Una planta tiene 40 flores, cada una con 25 óvulos. Se fecunda el $60\ud{\%}$. De las semillas germina el $30\ud{\%}$, sobrevive el primer año el $8\ud{\%}$ y llega a florecer el $40\ud{\%}$ de esos. ¿Cuántas plantas nuevas salen?`,
{pasos:[
['Óvulos',r`$40\cdot25=1000$.`],
['Semillas',r`$600$.`],
['Germinan',r`$180$.`],
['Sobreviven y florecen',r`$180\cdot0,08\cdot0,4=5,76$.`]]}],
fin:['Casi seis descendientes por planta en una población estable es demasiado: significa que la mortalidad real es mayor, o que la población crece. El número que importa es si de media cada planta deja una.'],
comprueba:[['40*25*0.6*0.3',180,''],['40*25*0.6*0.3*0.08*0.4',5.76,'']]},
ejercicios:[
{nivel:'base',p:'Un girasol tiene 1200 flores diminutas y cuaja el 70 %. ¿Cuántas semillas da?',calc:'1200*0.7',r:840,u:'',pista:'Es un porcentaje.',sol:r`$840$ semillas. Lo que llamamos una flor de girasol son en realidad muchas.`},
{nivel:'base',p:'Una colmena poliniza 0,4 hectáreas de almendro. ¿Cuántas colmenas hacen falta para 500 000 hectáreas?',calc:'500000/0.4/1e6',r:1.25,u:'',pista:'Divide y pasa a millones.',sol:r`$1,25$ millones de colmenas.`},
{nivel:'intermedio',p:'Las semillas se reparten con λ = 4 m. ¿Qué porcentaje de la densidad inicial hay a 10 m?',calc:'exp(-10/4)',r:8.21,u:'%',pista:r`$e^{-x/\lambda}$.`,sol:r`$e^{-2,5}=8,21\ud{\%}$.`},
{nivel:'intermedio',p:'Germina el 50 %, sobrevive el 20 % y florece el 30 %. ¿Qué porcentaje de las semillas llega a florecer?',calc:'0.5*0.2*0.3',r:3,u:'%',pista:'Multiplica los tres.',sol:r`$3\ud{\%}$.`},
{nivel:'carrera',p:'La densidad de semillas cae con λ = 3 m y la supervivencia sube como 1 − e^(−x/6). ¿A cuántos metros del tronco hay más plántulas?',calc:'6*ln(1+3/6)',r:2.43,u:'',pista:'Deriva el producto, iguala a cero y despeja.',sol:r`Derivando $e^{-x/3}(1-e^{-x/6})$ sale $e^{-x/6}=\frac{6}{3+6}$, y de ahí $x=6\ln\frac32=2,43$ metros. Debajo del árbol no es el mejor sitio.`},
{nivel:'carrera',p:'Si los polinizadores aportan el 35 % del volumen de alimento y desaparecieran la mitad, perdiendo esa parte, ¿qué porcentaje del alimento se perdería?',calc:'0.35*0.5',r:17.5,u:'%',pista:'La mitad de ese 35 %.',sol:r`$17,5\ud{\%}$. No sería hambruna total, pero sí la pérdida de frutas, hortalizas y frutos secos, los alimentos más ricos en vitaminas.`}],
errores:[
['Creer que toda flor necesita insectos','Las gramíneas y muchos árboles van con el viento.'],
['Pensar que autofecundarse es siempre un fallo','En plantas aisladas es la única forma de dejar descendencia.'],
['Confundir polinización con dispersión','Una mueve el polen y la otra, la semilla.']],
test:[
['base','¿Qué color no ven las abejas?',['El azul','El rojo','El amarillo'],1,'Ven en cambio el ultravioleta.'],
['base','¿Qué dispersa un fruto con ganchos?',['El viento de otoño','El agua de un río','Un animal, pegado a su pelo'],2,'Como el lampazo.'],
['base','¿Qué le pasa a muchas semillas al pasar por un animal?',['Germinan mejor','Se vuelven estériles','Pierden el embrión'],0,'Se desgasta la cubierta.'],
['intermedio','¿Qué es la autoincompatibilidad?',['Un rechazo químico del polen propio','Una flor que nace ya sin estambres','Una semilla que nunca llega a germinar'],0,'El estigma reconoce los genes.'],
['intermedio','¿Qué consecuencia tiene la consanguinidad?',['Más variabilidad','Aparecen alelos recesivos dañinos','Más néctar'],1,'Es la depresión por consanguinidad.'],
['intermedio','¿Por qué hay muchas versiones del gen de autoincompatibilidad?',['Porque ese gen muta en cada generación','Porque las plantas eligen la versión que quieren','Porque ser raro da ventaja al polen'],2,'Igual que en el HLA.'],
['carrera','¿Qué explica la hipótesis de Janzen y Connell?',['Que las semillas caen siempre lejos','Que las plántulas sobreviven mejor lejos del árbol madre','Que los árboles se agrupan por especies'],1,'Los patógenos se concentran cerca.'],
['carrera','¿Qué se seleccionó al domesticar los cereales?',['Que la espiga no se rompa al madurar','Que las semillas vuelen todavía más lejos','Que la planta sea perenne y dure años'],0,'Dejaron de dispersarse solos.'],
['carrera','¿Qué es Pando?',['Un bosque de álamos que es un solo individuo clonal','Una variedad antigua de trigo','Un tipo de polen fósil del Carbonífero'],0,'Tiene unas 47 000 ramas.']],
resumen:['La forma de una flor anuncia a qué polinizador se dirige.','Varios mecanismos evitan la autofecundación, y a veces conviene permitirla.','El fruto paga el transporte de la semilla.','Caer lejos del árbol madre mejora las posibilidades.'],
fuentes:[BIO('32.2','Pollination and Fertilization','32-2-pollination-and-fertilization'),BIO('32.3','Asexual Reproduction','32-3-asexual-reproduction'),wiki('Flor','Flor'),wiki('Fruto','Fruto')]
})

ampliar('B08.10',{
minutos:50,
pregunta:'¿Por qué una encina tiene hojas duras y un haya las pierde en otoño?',
clave:r`Porque en la península ibérica hay dos climas con dos problemas distintos. En el norte atlántico el problema es el invierno, y la solución es tirar las hojas y esperar. En el centro y el sur el problema es el verano seco, y la solución es una hoja dura que aguante y aproveche los inviernos templados. Casi toda nuestra flora se entiende con esa clave.`,
objetivos:['Describir las grandes regiones de vegetación ibéricas.','Explicar las adaptaciones al verano seco.','Relacionar el fuego, el pastoreo y la vegetación actual.','Calcular índices climáticos y tasas de endemismo.'],
requiere:['B08.08','B08.05'],
abre:['B14.03','B14.10'],
matematicas:[
{t:'Un índice sencillo de sequía',p:[
r`Un mes es seco, según Gaussen, si la precipitación en milímetros es menor que el doble de la temperatura media en grados: $P<2T$. Con $23\ud{^\circ C}$ y $15\ud{mm}$, lo es.`]},
{nivel:'intermedio',t:'Porcentaje de una parte',p:[
r`Si hay 7500 especies y 1500 son exclusivas, el $20\ud{\%}$ es endémico. Comparar ese porcentaje entre territorios dice dónde hay más especies propias.`]}],
niveles:{
base:[
{t:'Tres Españas verdes',p:[
{tabla:{cab:['Región','Clima','Vegetación'],filas:[['Eurosiberiana','Lluvias todo el año, veranos frescos','Hayedos, robledales, praderas. Cornisa cantábrica y Pirineos'],['Mediterránea','Verano seco y caluroso','Encinares, alcornocales, pinares, matorral. El 80 % del territorio'],['Macaronésica','Suave y húmedo todo el año','Laurisilva y pinar canario']]}},
'A eso se suma el piso de alta montaña en Pirineos, Sierra Nevada y el Sistema Central, y las zonas semiáridas del sureste, las más secas de Europa continental.']},
{t:'Especies que hay que conocer',p:[
{tabla:{cab:['Nombre','Especie','Dónde'],filas:[['Encina','Quercus ilex','Toda la España mediterránea'],['Alcornoque','Quercus suber','Suroeste, suelos silíceos. Da el corcho'],['Haya','Fagus sylvatica','Norte húmedo y montañas'],['Pino carrasco','Pinus halepensis','Levante y sur, seco'],['Pino silvestre','Pinus sylvestris','Montaña'],['Enebro y sabina','Juniperus','Parameras frías y secas'],['Jara','Cistus ladanifer','Matorral tras el fuego'],['Drago','Dracaena draco','Canarias']]}},
'La **dehesa** es un paisaje creado por personas: encinas o alcornoques aclarados sobre pasto, con ganado. Mantiene mucha biodiversidad y depende de que se siga usando.']}],
intermedio:[
{t:'Cómo se aguanta el verano',p:[
{lista:['**Hojas duras.** Pequeñas, coriáceas, con cutícula gruesa. Es el rasgo esclerófilo de la encina.','**Pelos y colores claros.** Reflejan luz y crean una capa de aire quieto. El tomillo y la lavanda.','**Raíces profundas.** La encina llega a decenas de metros si el terreno lo permite.','**Pasar el verano dormido.** Muchas herbáceas completan su ciclo en primavera y resisten como semilla o bulbo.','**Aceites esenciales.** Romero, tomillo y lavanda. Reducen la pérdida de agua y disuaden a los herbívoros.']},
'Es un conjunto de rasgos que ha aparecido de forma parecida en los otros cuatro climas mediterráneos del mundo: California, Chile central, El Cabo y el suroeste australiano. Las especies no son parientes, y las comunidades se parecen mucho.']},
{t:'El fuego forma parte del paisaje',p:[
'En clima mediterráneo el fuego es antiguo, y muchas especies cuentan con él. El alcornoque rebrota porque su corcho protege las yemas. La encina rebrota desde la cepa. El pino carrasco muere pero abre sus piñas con el calor y siembra una alfombra de plántulas. La jara germina gracias al choque térmico.',
'El problema actual no es que haya fuego, sino su régimen: el abandono del campo ha acumulado combustible continuo, y los incendios son más grandes e intensos de lo que estas especies toleran. Si se queman dos veces en pocos años, el pinar no se recupera y pasa a matorral.']}],
carrera:[
{t:'Un territorio con mucha flora',p:[
r`La península ibérica y Baleares tienen alrededor de $7500$ especies de plantas vasculares, más que cualquier otro país europeo, y cerca de un $20\ud{\%}$ son endémicas. Las razones son tres: la variedad de climas y suelos en poco espacio, la posición entre Europa y África, y haber servido de **refugio glacial**.`,
r`Durante las glaciaciones, el hielo borró la flora del centro y el norte de Europa. En Iberia, Italia y los Balcanes sobrevivieron poblaciones en valles abrigados. Al retirarse el hielo, Europa se repobló desde esos refugios, y en los genes de las hayas europeas se lee todavía ese origen.`,
r`Canarias es otro caso. Sus islas suman unas 600 especies endémicas, con casos espectaculares de radiación: el género *Echium* tiene allí más de veinte especies a partir de un antepasado herbáceo, varias de ellas leñosas. La **laurisilva** de las medianías es un resto de bosques que cubrieron el Mediterráneo hace millones de años, y vive de la niebla que trae el alisio.`]},
{t:'Contar la sequía',p:[
{f:r`Q=\frac{2000\,P}{(T_M+T_m)(T_M-T_m)}`},
r`Hay muchos índices. El de Emberger, con la precipitación anual y las temperaturas media de las máximas del mes más cálido y de las mínimas del más frío en kelvin, sitúa a cada localidad en un piso mediterráneo, de árido a húmedo. El criterio de Gaussen, más simple, cuenta los meses con $P<2T$.`,
r`Las proyecciones climáticas para la península coinciden en más calor y veranos más secos. Se espera que los límites de los bosques caducifolios suban en altitud y retrocedan hacia el norte, y que avancen la encina y el matorral. Ya se observa mortalidad de pinares en los bordes secos de su distribución.`]},
{t:'Lo que casi no queda',p:[
r`El bosque maduro ocupa una fracción mínima del territorio. Llevamos milenios talando, pastoreando y quemando; muchos pinares actuales son repoblaciones del siglo XX, hechas a menudo en lugares que habrían tenido encinar.`,
r`Quedan reliquias valiosas: los pinsapares de la serranía de Ronda y Grazalema, con *Abies pinsapo*, un abeto que sobrevivió al final de la última glaciación; los bosques de tejo cantábricos; los acebuchales y los sabinares de la paramera. Y, a otra escala, hay en Baleares una pradera clonal de *Posidonia oceanica*, que es una planta con flor marina, con una antigüedad estimada en más de $100\,000$ años.`]}]},
formulas:[
{n:'Mes seco de Gaussen',f:r`P<2T`,d:'Precipitación en mm y temperatura media en grados Celsius.'},
{n:'Índice de Emberger',f:r`Q=\frac{2000\,P}{(T_M+T_m)(T_M-T_m)}`,d:'Con las temperaturas en kelvin. Cuanto menor, más árido.'},
{n:'Porcentaje de endemismos',f:r`e=\frac{\text{especies exclusivas}}{\text{especies totales}}`,d:'Mide cuánto de la flora es propia de un territorio.'}],
ejemplo:{t:'¿Qué vegetación cabe esperar?',p:[
r`Una localidad tiene $480\ud{mm}$ de lluvia al año, con $12\ud{mm}$ en julio y $23\ud{^\circ C}$ de media ese mes, y cuatro meses con $P<2T$. Las máximas medias de julio son $33\ud{^\circ C}$ y las mínimas de enero, $2$. Sitúala.`,
{pasos:[
['Gaussen en julio',r`$2T=46>12$: mes seco, claramente.`],
['Duración',r`Cuatro meses secos: verano mediterráneo marcado.`],
['Emberger',r`$T_M=306,15\ud{K}$ y $T_m=275,15$. $Q=\frac{2000\cdot480}{581,3\cdot31}=53,3$.`],
['Lectura','Un valor así corresponde al piso semiárido o seco: encinar aclarado, coscoja, romeral. Un hayedo necesitaría el triple de lluvia y ningún mes seco.']]}],
fin:['El índice resume el clima en un número, y por eso no ve el suelo, la pendiente ni la historia de usos. Dos laderas con el mismo índice pueden tener vegetación muy distinta.'],
comprueba:[['2*23',46,''],['2000*480/((306.15+275.15)*(306.15-275.15))',53.3,'']]},
ejercicios:[
{nivel:'base',p:'Un mes tiene 18 °C de media y 30 mm de lluvia. ¿Cuántos milímetros le faltan para no ser seco según Gaussen?',calc:'2*18-30',r:6,u:'',pista:r`El límite es $2T$.`,sol:r`$36-30=6$ milímetros. Está justo en el límite.`},
{nivel:'base',p:'En la península hay 7500 especies y 1500 son endémicas. ¿Qué porcentaje?',calc:'1500/7500',r:20,u:'%',pista:'Divide.',sol:r`$20\ud{\%}$, una cifra alta para un territorio continental europeo.`},
{nivel:'intermedio',p:'Un alcornoque se descorcha cada 9 años y vive 200. Si el primer descorche es a los 40, ¿cuántas sacas da?',calc:'(200-40)/9',r:17.8,u:'',pista:'Divide los años productivos.',sol:r`$\frac{160}{9}=17,8$: unas 17 sacas en toda su vida.`},
{nivel:'intermedio',p:'Una dehesa tiene 40 encinas por hectárea con copas de 8 m de diámetro. ¿Qué porcentaje del suelo cubren?',calc:'40*pi*4^2/10000',r:20.1,u:'%',pista:'Área de un círculo por el número.',sol:r`$40\cdot50,3=2011\ud{m^2}$ de $10\,000$: un $20,1\ud{\%}$. Es la cobertura típica de una dehesa.`},
{nivel:'carrera',p:'Calcula el índice de Emberger con P = 350 mm, máximas medias del mes más cálido de 35 °C y mínimas del más frío de 0 °C.',calc:'2000*350/((308.15+273.15)*(308.15-273.15))',r:34.4,u:'',pista:'Pasa las temperaturas a kelvin.',sol:r`$\frac{700\,000}{581,3\cdot35}=34,4$: piso semiárido, propio del sureste peninsular.`},
{nivel:'carrera',p:'Una pradera de Posidonia crece 2 cm al año y mide 15 km. ¿Cuántos miles de años lleva creciendo, si se extendiera siempre en la misma dirección?',calc:'15[km]/(2[cm])/1000',r:750,u:'',pista:'Divide la longitud entre el crecimiento anual.',sol:r`$\frac{1,5\cdot10^6}{2}=750\,000$ años. La estimación real, con crecimiento en todas direcciones, ronda los $100\,000$.`}],
errores:[
['Creer que el matorral mediterráneo es un bosque degradado y nada más','Muchas de sus especies son propias de ahí y no dependen de que haya habido bosque.'],
['Pensar que todo incendio es ajeno al ecosistema','El fuego es antiguo aquí. Lo que ha cambiado es su frecuencia e intensidad.'],
['Llamar bosque autóctono a cualquier pinar','Buena parte son repoblaciones recientes.']],
test:[
['base','¿Qué árbol domina la España mediterránea?',['El haya','La encina','El abedul'],1,'Quercus ilex.'],
['base','¿Qué es una dehesa?',['Un bosque que nadie ha tocado nunca','Un desierto del sureste peninsular','Un paisaje de arbolado aclarado con ganado'],2,'Lo mantienen las personas.'],
['base','¿De qué árbol se saca el corcho?',['Del alcornoque','Del pino carrasco','Del tejo'],0,'Quercus suber.'],
['intermedio','¿Qué significa que una hoja sea esclerófila?',['Que es dura y coriácea','Que se cae siempre en otoño','Que es muy grande y ancha'],0,'Resiste el verano seco.'],
['intermedio','¿Cómo sobrevive al fuego el pino carrasco?',['Rebrotando desde la cepa','Sembrando con sus piñas, que el calor abre','Con raíces muy profundas'],1,'El árbol muere.'],
['intermedio','¿Qué comparten California, Chile central y el sur peninsular?',['Las mismas especies de plantas, una por una','Un origen común reciente de su flora','Un clima mediterráneo y una vegetación parecida'],2,'Es convergencia.'],
['carrera','¿Qué fue Iberia durante las glaciaciones?',['Un refugio desde el que se repobló Europa','Una zona enteramente cubierta por el hielo','Un desierto sin plantas vasculares'],0,'Se lee en los genes de las hayas.'],
['carrera','¿Qué es la laurisilva?',['Un pinar de repoblación','Un bosque de niebla canario, resto de una flora antigua','Un matorral del sureste'],1,'Vive del alisio.'],
['carrera','¿Qué mide el índice de Emberger?',['La altura media de los árboles','La riqueza de especies de un lugar','El grado de aridez de un clima mediterráneo'],2,'Con lluvia y temperaturas extremas.']],
resumen:['Iberia tiene una región atlántica, una mediterránea muy extensa y la macaronésica.','La hoja dura, las raíces profundas y el ciclo de primavera responden al verano seco.','El fuego forma parte del sistema, pero su régimen actual lo desborda.','La flora ibérica es la más rica de Europa, por su variedad y por haber sido refugio glacial.'],
fuentes:[BIO('44.3','Terrestrial Biomes','44-3-terrestrial-biomes'),BIO('44.2','Biogeography','44-2-biogeography'),wiki('Bosque y matorral mediterráneo','Bosque_y_matorral_mediterr%C3%A1neo'),wiki('Quercus ilex','Quercus_ilex')]
})
