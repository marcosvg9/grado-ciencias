// Bloque Q13 · Materiales, ingeniería química y medio ambiente
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))

ampliar('Q13.01',{
minutos:50,
pregunta:'¿Por qué una cuchara se dobla, un plato se rompe y una goma vuelve a su sitio?',
clave:r`Por cómo están unidos sus átomos y por los **defectos** que llevan dentro. En un metal, las capas resbalan y la cuchara se dobla. En una cerámica no pueden, y la grieta corre. En la goma hay cadenas enrolladas que se estiran y vuelven. La ciencia de materiales une cuatro cosas: **composición, estructura, propiedades y fabricación**. Si cambias una, cambian las demás.`,
objetivos:['Leer una curva de tracción.','Calcular alargamientos y cargas máximas.','Explicar por qué una grieta pequeña rompe una pieza grande.','Elegir un material con índices de mérito.'],
requiere:['Q03.09','Q03.10','Q04.05','Q10.12'],
abre:['Q13.02','Q13.03','Q13.04'],
matematicas:[
{t:'Tensión y deformación',p:[
r`La **tensión** es fuerza entre superficie: $\sigma=\frac FA$. Un newton por milímetro cuadrado es un megapascal. La **deformación** es cuánto se alarga respecto a lo que medía: $\varepsilon=\frac{\Delta L}{L_0}$, sin unidades. Así se comparan un hilo y una viga.`]},
{t:'Rectas en papel logarítmico',p:[
r`Para comparar materiales se dibuja $\log E$ frente a $\log\rho$. Los que tienen el mismo cociente $\frac{E}{\rho}$ caen en una recta de pendiente $1$, porque $\log E=\log\rho+\log C$. Los de $\frac{E^{1/2}}{\rho}$, en una de pendiente $2$.`]}],
niveles:{
base:[
{t:'Cuatro familias',p:[
{tabla:{cab:['Familia','Enlace','Rasgos','Ejemplos'],filas:[['Metales','Metálico','Se doblan, conducen','Acero, cobre'],['Cerámicas','Iónico o covalente','Duras, frágiles, aguantan calor','Ladrillo, alúmina'],['Polímeros','Covalente en la cadena, débil entre cadenas','Ligeros y blandos','Polietileno, goma'],['Compuestos','Mezcla de dos','Lo mejor de cada uno','Hormigón armado, fibra de carbono']]}},
r`La madera, el hueso y el nácar son compuestos que la naturaleza inventó antes. El nácar es casi todo tiza, en láminas pegadas con un poco de proteína, y resulta miles de veces más difícil de romper que la tiza.`]},
{t:'Rígido, resistente, duro, tenaz',p:[
r`En la calle son sinónimos. Aquí, no:`,
{lista:['**Rígido**: se deforma poco. Lo contrario de flexible.','**Resistente**: aguanta mucha fuerza antes de ceder.','**Duro**: no se raya.','**Tenaz**: absorbe mucha energía antes de romperse. Lo contrario de frágil.','**Dúctil**: se deja estirar mucho sin romperse.']},
r`Un vidrio es rígido, duro y frágil. Una bolsa de plástico es flexible y tenaz. El cristal de un reloj puede ser de zafiro: no se raya con las llaves, pero se parte si cae. La dureza se mide apretando una punta de diamante contra la pieza y mirando la huella: cuanto más pequeña, más duro. Es rápido, casi no estropea nada y se hace en cualquier taller.`]}],
intermedio:[
{t:'La curva de tracción',p:[
r`Se estira una probeta y se apunta la fuerza.`,
{figura:grafica({x:[0,30],y:[0,600],ejeX:'deformación (%)',ejeY:'tensión (MPa)',titulo:'Curvas de tracción',series:[{puntos:[[0,0],[.15,300],[2,300],[5,370],[10,430],[18,460],[24,440],[28,390]],nombre:'acero dulce'},{puntos:[[0,0],[.5,350],[2,420],[6,470],[11,490],[12,480]],nombre:'aleación de aluminio'},{puntos:[[0,0],[.15,550]],nombre:'alúmina'},{puntos:[[0,0],[2,28],[6,25],[30,25]],nombre:'polietileno'}]}),pie:'La cerámica se rompe sin avisar; el acero avisa. Valores orientativos.'},
{lista:['Al principio es una **recta**: si sueltas, vuelve. Su pendiente es el **módulo de Young**, $E$.','Después llega el **límite elástico**: lo que pase de ahí se queda deformado.','El máximo es la **resistencia a la tracción**.','El área bajo la curva es la energía absorbida: la **tenacidad**.']}]},
{t:'De dónde sale cada cosa',p:[
r`La **rigidez** depende del enlace. Es un muelle entre átomos: fuerte en el diamante ($1000\ud{GPa}$), medio en el acero ($200$) y débil entre las cadenas de un plástico ($1$). Apenas cambia con la fabricación.`,
r`La **resistencia**, en cambio, depende de los defectos, y se puede mejorar. Un metal cede porque unas líneas de átomos mal colocados, las **dislocaciones**, avanzan por el cristal. Es como mover una alfombra empujando una arruga: cuesta mucho menos que arrastrarla entera. En una cerámica también hay arrugas, pero moverlas pondría juntos iones del mismo signo, y no avanzan. Todo lo que frene la arruga endurece el metal ([[Q13.03]]).`]}],
carrera:[
{t:'Por qué las grietas mandan',p:[
r`Romper todos los enlaces de un plano pediría unos $\frac{E}{10}$: para el vidrio, $7000\ud{MPa}$. Un vaso real aguanta $50$. Alan Griffith explicó la diferencia en 1921: en la punta de una grieta la tensión se concentra. La grieta avanza cuando la energía elástica que se libera paga la superficie nueva.`,
{f:r`\sigma_f=\frac{K_{IC}}{Y\sqrt{\pi a}}`},
r`$K_{IC}$ es la **tenacidad a la fractura**; $a$, el tamaño de la grieta, e $Y$, un número cercano a $1$. Para el vidrio vale $0,7\ud{MPa\,m^{1/2}}$; para la alúmina, $4$; para un acero, de $50$ a $150$.`,
r`Consecuencia: la resistencia de una cerámica no es un número, sino una **estadística**. Depende de la peor grieta que le haya tocado. Una pieza grande tiene más probabilidades de llevar una mala. Se describe con la distribución de **Weibull**: $P=1-e^{-(\sigma/\sigma_0)^m}$. Un $m$ de $10$ es una cerámica corriente; un metal pasa de $50$. Por eso las piezas cerámicas importantes, como la cabeza de una prótesis de cadera, se prueban una a una con más carga de la que llevarán: la que tenía una mala grieta se rompe en la fábrica.`]},
{t:'Romperse despacio',p:[
{tabla:{cab:['Fallo','Qué pasa','Ejemplo'],filas:[['Fatiga','Cargas pequeñas repetidas hacen crecer una grieta','Un clip doblado veinte veces'],['Fluencia','Con calor, la pieza se alarga sola durante años','Álabes de turbina'],['Corrosión bajo tensión','Química y fuerza a la vez','Latón con amoniaco'],['Paso de dúctil a frágil','El frío inmoviliza las dislocaciones','Aceros de los años cuarenta en el mar']]}},
r`La fluencia importa por encima de unas $0,4$ veces la temperatura de fusión, en kelvin. El plomo ya está ahí a temperatura ambiente: las tuberías viejas se descuelgan por su propio peso.`]},
{t:'Elegir con números',p:[
r`Michael Ashby propuso combinar propiedades en un **índice** según la pieza. Para un tirante ligero y rígido se busca $\frac E\rho$ alto; para una viga, $\frac{E^{1/2}}{\rho}$; para un panel, $\frac{E^{1/3}}{\rho}$.`,
{tabla:{cab:['Material','E (GPa)','ρ (g/cm³)','E/ρ','Raíz de E entre ρ'],filas:[['Acero','205','7,85','26','1,8'],['Aluminio','70','2,70','26','3,1'],['Titanio','115','4,5','26','2,4'],['Fibra de carbono con resina','140','1,6','88','7,4'],['Madera, a lo largo','12','0,55','22','6,3']]}},
r`Como tirante, acero, aluminio y titanio empatan. El empate no es casual: en los metales, los enlaces más fuertes suelen ir con átomos más pesados. Como viga, gana la madera a los tres: por eso los primeros aviones eran de madera y las bicicletas caras son de carbono.`]}]},
formulas:[
{n:'Ley de Hooke',f:r`\sigma=E\,\varepsilon`,d:'Solo en la parte recta.'},
{n:'Fractura',f:r`\sigma_f=\frac{K_{IC}}{Y\sqrt{\pi a}}`,d:'Cuanto mayor es la grieta, menos aguanta.'},
{n:'Weibull',f:r`P=1-e^{-\left(\frac{\sigma}{\sigma_0}\right)^m}`,d:'Probabilidad de rotura de una cerámica.'},
{n:'Energía elástica',f:r`u=\frac{\sigma^2}{2E}`,d:'Por unidad de volumen.'}],
ejemplo:{t:'Un cable y una grieta',p:[
r`Un cable de acero de $5,00\ud{m}$ y $10,0\ud{mm^2}$ sujeta $2000\ud{N}$ ($E=205\ud{GPa}$). ¿Cuánto se alarga? Después, ¿qué tensión aguanta una placa de vidrio con una grieta de $0,10\ud{mm}$ ($K_{IC}=0,70\ud{MPa\,m^{1/2}}$, $Y=1,12$)?`,
{pasos:[
['Tensión del cable',r`$\frac{2000}{10,0}=200\ud{MPa}$.`],
['Deformación',r`$\frac{200}{205\,000}=9,76\cdot10^{-4}$.`],
['Alargamiento',r`$5,00\cdot9,76\cdot10^{-4}=4,88\ud{mm}$.`],
['Vidrio',r`$\frac{0,70}{1,12\sqrt{\pi\cdot1,0\cdot10^{-4}}}=\frac{0,70}{0,01985}=35\ud{MPa}$.`]]}],
fin:[r`La grieta de una décima no se ve, pero deja el vidrio a la mitad de un vaso nuevo. Con una de $1\ud{mm}$ aguantaría $11\ud{MPa}$. Así corta un cristalero: raya y dobla.`],
comprueba:[['2000[N]/10.0e-6[m^2]/205e9[Pa]*5.00[m]',4.88,'mm'],['0.70/(1.12*sqrt(pi*1.0e-4))',35.26,'']]},
ejercicios:[
{nivel:'base',p:r`Una barra de $20\ud{mm^2}$ soporta $3000\ud{N}$. ¿Qué tensión tiene, en MPa?`,calc:'3000[N]/20e-6[m^2]',r:150,u:'MPa',pista:'Newton por milímetro cuadrado.',sol:r`$\frac{3000}{20}=150\ud{MPa}$.`},
{nivel:'base',p:r`Una goma de $80\ud{mm}$ se estira hasta $200$. ¿Cuál es su deformación, en %?`,calc:'100*(200-80)/80',r:150,u:'',pista:'Lo que aumenta entre lo que medía.',sol:r`$\frac{120}{80}=150\ud{\%}$.`},
{nivel:'intermedio',p:r`¿Qué deformación elástica, en %, tiene un aluminio ($E=70\ud{GPa}$) a $140\ud{MPa}$?`,calc:'100*140/70000',r:.2,u:'',pista:r`$\frac\sigma E$.`,sol:r`$\frac{140}{70\,000}=0,002$: $0,2\ud{\%}$.`},
{nivel:'intermedio',p:r`¿Cuánta energía elástica, en $\ud{kJ/m^3}$, guarda un acero de muelle a $1000\ud{MPa}$ con $E=205\ud{GPa}$?`,calc:'1000e6^2/(2*205e9)/1000',r:2439,u:'',pista:r`$\frac{\sigma^2}{2E}$.`,sol:r`$\frac{10^{18}}{4,1\cdot10^{11}}=2,439\cdot10^6\ud{J/m^3}$: $2439\ud{kJ/m^3}$.`},
{nivel:'carrera',p:r`Una alúmina tiene $K_{IC}=4,0\ud{MPa\,m^{1/2}}$ e $Y=1,0$. ¿Qué grieta, en μm, la rompe a $300\ud{MPa}$?`,calc:'(4.0/300)^2/pi*1e6',r:56.6,u:'',pista:r`$a=\frac1\pi\left(\frac{K}{\sigma}\right)^2$.`,sol:r`$\frac{1,778\cdot10^{-4}}{\pi}=5,66\cdot10^{-5}\ud{m}$: $56,6\ud{\mu m}$.`},
{nivel:'carrera',p:r`Una cerámica tiene $\sigma_0=400\ud{MPa}$ y $m=10$. ¿Qué % de piezas se rompe a $250\ud{MPa}$?`,calc:'100*(1-exp(-(250/400)^10))',r:.905,u:'',pista:'Weibull.',sol:r`$0,625^{10}=0,00909$; $1-e^{-0,00909}=0,905\ud{\%}$.`}],
errores:[
['Confundir rígido con resistente','Una fibra de vidrio es menos rígida que un acero y más resistente.'],
['Creer que endurecer un acero lo hace más rígido','El módulo depende del enlace y casi no cambia.'],
['Dar la resistencia de una cerámica como un número fijo','Depende de la grieta mayor y del tamaño de la pieza.']],
test:[
['base','Un material que no se raya es…',['muy tenaz','duro','dúctil'],1,'Como el zafiro.'],
['base','Las cerámicas suelen ser…',['frágiles','muy dúctiles','buenas conductoras'],0,'Sus capas no resbalan.'],
['base','El hormigón armado es un material…',['metálico','polimérico','compuesto'],2,'Hormigón más acero.'],
['intermedio','La pendiente inicial de la curva de tracción es…',['el módulo de Young','la dureza del material','la tenacidad'],0,'Mide la rigidez.'],
['intermedio','Los metales se deforman porque se mueven…',['los núcleos','los granos enteros','las dislocaciones'],2,'La arruga en la alfombra.'],
['intermedio','El área bajo la curva de tracción indica…',['la densidad','la energía absorbida','la rigidez'],1,'La tenacidad.'],
['carrera','Si la grieta se hace cuatro veces mayor, la tensión de rotura…',['baja a la mitad','baja a la cuarta parte','no cambia'],0,'Va con la raíz.'],
['carrera','Para una viga ligera y rígida conviene un valor alto de…',[r`$E\rho$`,r`$\frac{\rho}{E}$`,r`$\frac{\sqrt E}{\rho}$`],2,'Índice de Ashby.'],
['carrera','Una pieza que se alarga sola con los años y el calor sufre…',['fatiga','fluencia','corrosión'],1,'Importa cerca de la fusión.']],
resumen:['Composición, estructura, propiedades y fabricación van unidas.','La rigidez depende del enlace; la resistencia, de los defectos.','Las grietas deciden cuándo se rompe una cerámica.','Se elige con índices que combinan propiedades.'],
fuentes:[['Wikipedia · Ciencia de materiales',wiki('Ciencia de materiales')],['Wikipedia · Módulo de Young',wiki('Módulo de Young')],['Wikipedia · Ensayo de tracción',wiki('Ensayo de tracción')],['Wikipedia · Fractura',wiki('Fractura')]]
})

ampliar('Q13.02',{
minutos:50,
pregunta:'¿Por qué el cemento se endurece también debajo del agua?',
clave:r`Porque no se seca: **reacciona** con el agua. Los granos de cemento se disuelven y forman un gel de silicato que crece y se entrelaza como un fieltro. Cerámicas, vidrios y cementos salen de lo mismo, arena, arcilla y caliza, tratadas con calor. Cambia el orden de los átomos: cristal en la cerámica, desorden en el vidrio y gel en el cemento.`,
objetivos:['Relacionar la cocción con los poros y la resistencia.','Explicar qué es un vidrio y cómo se templa.','Calcular la mezcla de un vidrio y de un hormigón.','Estimar el CO₂ del cemento.'],
requiere:['Q13.01','Q09.03','Q04.05','Q06.01'],
abre:['Q13.11'],
matematicas:[
{t:'Exponenciales que tardan de un segundo a mil años',p:[
r`La viscosidad de un vidrio cambia tanto con la temperatura que se da su logaritmo. La ecuación de Vogel, Fulcher y Tammann es $\log\eta=A+\frac{B}{T-T_0}$. Cerca de $T_0$ se dispara. Agua: $10^{-3}\ud{Pa\,s}$; miel, $10$; vidrio que se sopla, $10^3$ a $10^6$; vidrio que se recuece, $10^{12}$.`]}],
niveles:{
base:[
{t:'Cerámica: barro más fuego',p:[
r`La arcilla mojada se moldea porque sus láminas resbalan sobre una película de agua. Al secarse, se endurece, pero si se moja vuelve a ser barro. Por encima de unos $600$ °C pierde el agua que llevaba **dentro** de sus cristales y ya no hay vuelta atrás. Hacia $1000$ aparece un poco de vidrio que pega los granos.`,
{tabla:{cab:['Producto','Cocción (°C)','Poros'],filas:[['Terracota, ladrillo','900 a 1050','Muchos: un botijo suda y se enfría'],['Gres','1200 a 1280','Pocos'],['Porcelana','1300 a 1400','Casi ninguno; deja pasar luz']]}},
r`El esmalte es una capa de vidrio que se funde encima y tapa los poros.`]},
{t:'Vidrio: un líquido parado',p:[
r`Si la arena fundida se enfría deprisa, los átomos no tienen tiempo de ordenarse. Se quedan con el desorden de un líquido y la rigidez de un sólido. El vidrio de ventana lleva **arena** (SiO_{2}), **sosa** (Na_{2}CO_{3}), que baja la temperatura de fusión de $1700$ a unos $1000$ °C, y **caliza** (CaCO_{3}), sin la cual se disolvería en agua.`,
r`No es cierto que los cristales de las catedrales sean más gruesos por abajo porque hayan escurrido. A temperatura ambiente harían falta muchísimos más años que la edad del universo. Se fabricaban desiguales.`]}],
intermedio:[
{t:'Cemento Portland',p:[
r`Se cuecen caliza y arcilla a $1450$ °C. Salen unas bolas, el **clínker**, que se muelen con un poco de yeso.`,
{tabla:{cab:['Componente','Qué es','Qué hace'],filas:[['Alita, C₃S','3CaO·SiO₂','Endurece en días'],['Belita, C₂S','2CaO·SiO₂','Endurece en meses'],['Aluminato, C₃A','3CaO·Al₂O₃','Fragua muy deprisa; lo frena el yeso'],['Ferrito, C₄AF','4CaO·Al₂O₃·Fe₂O₃','Da el color gris']]}},
r`En este oficio C es CaO, S es SiO_{2} y H es agua. Al hidratarse:`,
{f:r`\mathrm{2\,C_3S+6\,H\longrightarrow C_3S_2H_3+3\,CH}`},
r`El gel C–S–H da la resistencia. El CH, hidróxido de calcio, pone el pH por encima de $12$, y eso protege al hierro de dentro ([[Q08.08]]). Cuando el CO_{2} del aire lo va neutralizando, el hierro se oxida, se hincha y revienta el hormigón.`]},
{t:'El agua justa',p:[
r`**Hormigón** es cemento, agua, arena y grava. La reacción gasta unos $0,4\ud{kg}$ de agua por kilo de cemento. La que sobra deja poros. Por eso con una relación agua-cemento de $0,4$ se llega a $60\ud{MPa}$ y con $0,7$, a $25$. Echar agua con la manguera para que corra mejor es estropearlo.`,
r`Aguanta diez veces más apretado que estirado. De ahí el acero dentro. Y suerte que los dos se dilatan casi lo mismo.`]}],
carrera:[
{t:'Sinterizar: soldar polvo sin fundir',p:[
r`Las cerámicas avanzadas, como la alúmina de una prótesis o la circona de un diente, se hacen prensando un polvo fino y calentándolo a dos tercios de su temperatura de fusión. Los átomos viajan por difusión hacia los cuellos entre granos, y los poros se cierran. Lo empuja la **energía superficial**: un polvo de una micra tiene muchísima superficie y quiere perderla. La densidad pasa del $60$ al $99\ud{\%}$ y la pieza encoge. Si la densidad sube de $0,60$ a $0,98$, cada lado se queda en $\sqrt[3]{\frac{0,60}{0,98}}=0,849$: hay que modelarla un $18\ud{\%}$ más grande.`,
r`Los poros restan mucho: $\sigma=\sigma_0e^{-nP}$, con $n$ de $4$ a $7$. Un $10\ud{\%}$ de poros deja la resistencia a la mitad.`,
r`La **circona** con algo de itrio tiene un truco. En la punta de una grieta cambia de estructura, se hincha un $4\ud{\%}$ y la aprieta hasta cerrarla.`]},
{t:'La transición vítrea',p:[
r`Un cristal funde a una temperatura fija. Un vidrio se ablanda poco a poco, y por debajo de $T_g$ (unos $550$ °C el de ventana) queda congelado fuera del equilibrio. Si se enfría más despacio, $T_g$ sale algo más baja. En la red, cada silicio se une a cuatro oxígenos. Cada Na_{2}O rompe un puente Si–O–Si y deja dos oxígenos sueltos: menos uniones, menos viscosidad. El boro, en cambio, da redes que apenas se dilatan ($3,3\cdot10^{-6}$ por grado frente a $9$): la fuente del horno.`]},
{t:'Apretar la superficie',p:[
r`Como el vidrio se rompe por grietas de la superficie, se deja esa piel **comprimida**. En el **templado térmico** se enfría con aire: la piel se para antes y el centro, al encoger después, la aprieta. Aguanta cuatro veces más y se deshace en trocitos sin filo. En el **templado químico** de un móvil se sumerge en KNO_{3} fundido: entran K^{+} grandes donde había Na^{+} pequeños. La compresión llega a $800\ud{MPa}$ en unas decenas de micras.`]},
{t:'El CO₂ del cemento',p:[
r`El mundo hace unos cuatro mil millones de toneladas al año, y de ahí sale cerca del $8\ud{\%}$ del CO_{2} humano. Más de la mitad no viene del combustible, sino de la propia caliza: CaCO_{3} ⟶ CaO + CO_{2}. Con hornos eléctricos seguiría saliendo. Las salidas: mezclar cenizas, escorias o arcilla calcinada, capturar el CO_{2}, y gastar menos hormigón. El de los romanos llevaba ceniza volcánica y lleva dos mil años en el mar.`]}]},
formulas:[
{n:'Viscosidad de un vidrio',f:r`\log\eta=A+\frac{B}{T-T_0}`,d:'Vogel, Fulcher y Tammann.'},
{n:'Efecto de los poros',f:r`\sigma=\sigma_0\,e^{-nP}`,d:r`$P$: fracción de poros; $n$ de $4$ a $7$.`},
{n:'Encogimiento al sinterizar',f:r`\frac{L}{L_0}=\sqrt[3]{\frac{\rho_0}{\rho}}`,d:'La masa no cambia.'},
{n:'Calcinación',f:r`\mathrm{CaCO_3\longrightarrow CaO+CO_2}`,d:r`$+178\ud{kJ/mol}$.`}],
ejemplo:{t:'El CO₂ de una tonelada de clínker',p:[
r`Un clínker lleva un $65\ud{\%}$ de CaO en masa. ¿Cuánto CO_{2} sale de la caliza por tonelada? Si el horno gasta $3,5\ud{GJ}$ de un carbón que emite $95\ud{kg}$ de CO_{2} por GJ, ¿cuánto suma?`,
{pasos:[
['Moles de CaO',r`$\frac{650\ud{kg}}{56,08}=11,59\ud{kmol}$.`],
['CO₂ de la caliza',r`Uno por cada CaO: $11,59\cdot44,01=510\ud{kg}$.`],
['CO₂ del horno',r`$3,5\cdot95=333\ud{kg}$.`],
['Total',r`$843\ud{kg}$; la caliza pone el $61\ud{\%}$.`]]}],
fin:[r`Un metro cúbico de hormigón con $300\ud{kg}$ de cemento arrastra unos $230\ud{kg}$ de CO_{2}. Sustituir un tercio del clínker por escoria quita casi un tercio.`],
comprueba:[['650/56.08*44.01',510.1,''],['650/56.08*44.01+3.5*95',842.6,'']]},
ejercicios:[
{nivel:'base',p:r`Un hormigón lleva $350\ud{kg}$ de cemento y $175$ de agua. ¿Cuál es la relación agua-cemento?`,calc:'175/350',r:.5,u:'',pista:'Divide.',sol:r`$\frac{175}{350}=0,5$.`},
{nivel:'base',p:r`¿Cuántos kg de CaO salen de $100\ud{kg}$ de CaCO_{3}? ($56,08$ y $100,09\ud{g/mol}$.)`,calc:'100*56.08/100.09',r:56,u:'',pista:'Uno por uno, en moles.',sol:r`$100\cdot\frac{56,08}{100,09}=56\ud{kg}$.`},
{nivel:'intermedio',p:r`Una cerámica pasa de densidad relativa $0,55$ a $0,99$. ¿Qué % encoge cada lado?`,calc:'100*(1-(0.55/0.99)^(1/3))',r:17.8,u:'',pista:'Raíz cúbica del cociente.',sol:r`$\sqrt[3]{0,5556}=0,822$: encoge un $17,8\ud{\%}$.`},
{nivel:'intermedio',p:r`Una alúmina sin poros aguanta $400\ud{MPa}$. Con $n=6$ y un $5\ud{\%}$ de poros, ¿cuántos MPa aguanta?`,calc:'400*exp(-6*0.05)',r:296,u:'',pista:r`$\sigma_0e^{-nP}$.`,sol:r`$400\cdot0,7408=296\ud{MPa}$.`},
{nivel:'carrera',p:r`Un vidrio cumple $\log\eta=-1,5+\frac{4000}{T-540}$, con $T$ en kelvin. ¿A qué temperatura vale $10^{12}$, en K?`,calc:'540+4000/(12+1.5)',r:836,u:'',pista:'Despeja T.',sol:r`$540+\frac{4000}{13,5}=836\ud{K}$.`},
{nivel:'carrera',p:r`Una fuente sale del horno a $200$ °C y toca agua a $20$. Si la superficie no puede encoger, $\sigma=\frac{E\alpha\Delta T}{1-\nu}$. Con $E=64\ud{GPa}$, $\alpha=3,3\cdot10^{-6}$ y $\nu=0,20$, ¿cuántos MPa sufre?`,calc:'64000*3.3e-6*180/(1-0.20)',r:47.5,u:'',pista:r`$\Delta T=180$.`,sol:r`$\frac{38,0}{0,80}=47,5\ud{MPa}$. Con vidrio de ventana serían unas tres veces más, y se rompería.`}],
errores:[
['Decir que el cemento se seca','Se hidrata. Por eso se riega los primeros días.'],
['Llamar cristal al vidrio','No tiene orden: es un sólido amorfo.'],
['Creer que más agua mejora el hormigón','Lo hace más cómodo de verter y mucho más débil.']],
test:[
['base','El cemento endurece porque…',['se evapora el agua','reacciona con el agua','se enfría'],1,'Por eso fragua sumergido.'],
['base','En el vidrio, los átomos están…',['desordenados','en cubos perfectos','en capas que resbalan'],0,'Como en un líquido.'],
['base','La sosa se añade a la arena para…',['dar color al vidrio','hacerlo más pesado','que funda antes'],2,'Baja de 1700 a 1000 °C.'],
['intermedio','El pH alto del hormigón sirve para…',['que fragüe antes','proteger el acero','darle el color gris'],1,'El hierro queda pasivado.'],
['intermedio','Al subir la relación agua-cemento, la resistencia…',['baja','sube','no cambia'],0,'Quedan más poros.'],
['intermedio','El yeso del cemento sirve para…',['abaratar el transporte','ponerlo blanco','frenar el fraguado'],2,'Controla el aluminato.'],
['carrera','El vidrio templado aguanta más porque su superficie está…',['comprimida','estirada','cristalizada'],0,'La grieta no se abre.'],
['carrera','La fuerza que impulsa la sinterización es…',['la gravedad','la energía superficial','el campo eléctrico'],1,'Muchos granos finos tienen mucha superficie.'],
['carrera','Aunque el horno fuera eléctrico, el clínker emitiría CO₂ por…',['la arcilla','el yeso','la caliza'],2,'Más de la mitad viene de ahí.']],
resumen:['Arcilla, arena y caliza dan cerámica, vidrio y cemento.','El vidrio es un sólido sin orden que se ablanda poco a poco.','El cemento reacciona con el agua; la que sobra lo debilita.','La caliza suelta CO₂ aunque el horno sea limpio.'],
fuentes:[['Wikipedia · Cemento Portland',wiki('Cemento Portland')],['Wikipedia · Vidrio',wiki('Vidrio')],['Wikipedia · Cerámica',wiki('Cerámica')],['Wikipedia · Vidrio templado',wiki('Vidrio templado')]]
})

ampliar('Q13.03',{
minutos:55,
pregunta:'¿Por qué un herrero mete la espada al rojo en agua?',
clave:r`Para atrapar el carbono. Al rojo, el hierro disuelve carbono entre sus átomos. Si se enfría despacio, el carbono sale y queda un acero blando. Si se enfría de golpe, no le da tiempo: la red se deforma y aparece la **martensita**, durísima y frágil. Con la misma composición, el **enfriamiento** decide. Casi toda la metalurgia consiste en poner obstáculos a las dislocaciones.`,
objetivos:['Explicar las cuatro formas de endurecer un metal.','Leer el diagrama hierro-carbono.','Usar la regla de la palanca.','Entender temple, revenido y envejecimiento.'],
requiere:['Q13.01','Q04.06','Q09.06'],
abre:['Q13.04','Q13.11'],
matematicas:[
{t:'La regla de la palanca',p:[
r`Entre dos fases, una con $C_\alpha$ de carbono y otra con $C_\beta$, el total $C_0$ debe cuadrar: $C_0=x\,C_\alpha+(1-x)C_\beta$. Despejando, $x=\frac{C_\beta-C_0}{C_\beta-C_\alpha}$. Es un balancín: cuanto más cerca está $C_0$ de una fase, más hay de esa.`]}],
niveles:{
base:[
{t:'Mezclar para mejorar',p:[
r`El hierro puro es blando, el aluminio puro se raya con la uña y el oro puro no sirve para un anillo de diario. Una **aleación** mezcla átomos de otro tamaño, que estorban el resbalar de las capas.`,
{tabla:{cab:['Aleación','Lleva','Se usa en'],filas:[['Acero','Hierro y hasta un 2 % de carbono','Casi todo'],['Fundición','Hierro y de 2 a 4,5 % de carbono','Tapas de alcantarilla'],['Inoxidable','Acero con más de 10,5 % de cromo','Cubiertos'],['Bronce','Cobre y estaño','Campanas'],['Latón','Cobre y cinc','Grifos, trompetas'],['Duraluminio','Aluminio, cobre, magnesio','Aviones'],['Oro de 18 quilates','75 % de oro, plata, cobre','Joyas']]}}]},
{t:'Doblar un clip',p:[
r`Dobla un clip y vuelve a ponerlo recto. Por ese sitio ya cuesta más doblarlo: se ha **endurecido** al deformarse. Las dislocaciones se han multiplicado y se estorban, como coches en un atasco. Si sigues, se rompe. Si lo calientas al rojo y lo dejas enfriar, los cristales se rehacen y vuelve a ser blando: eso es **recocer**. En una fábrica de latas o de alambre se alternan los dos pasos: estirar, recocer, estirar otra vez. Sin los hornos intermedios, el metal se agrietaría a mitad de camino.`]}],
intermedio:[
{t:'Cuatro maneras de poner obstáculos',p:[
{tabla:{cab:['Método','Obstáculo','Ejemplo'],filas:[['Solución sólida','Átomos de otro tamaño','Latón'],['Deformación en frío','Otras dislocaciones','Alambre estirado'],['Grano fino','Las fronteras entre cristales','Aceros de construcción'],['Precipitados','Partículas diminutas de otra fase','Aluminio de avión']]}},
r`Casi siempre se gana resistencia y se pierde ductilidad. La excepción es el **grano fino**, que mejora las dos cosas: la frontera entre dos cristales detiene tanto a la dislocación como a la grieta, porque al otro lado las capas apuntan en otra dirección. Cumple la ley de **Hall y Petch**: $\sigma_y=\sigma_0+\frac{k}{\sqrt d}$, con $d$ el tamaño del grano.`]},
{t:'El mapa hierro-carbono',p:[
r`El hierro cambia de estructura: cúbica centrada en el cuerpo (**ferrita**) hasta $912$ °C y centrada en las caras (**austenita**) por encima. En los huecos de la austenita cabe hasta un $2,1\ud{\%}$ de carbono; en la ferrita, solo un $0,02$.`,
{figura:esquema({alto:290,titulo:'Diagrama hierro-carbono simplificado',piezas:[
['linea',60,245,530,245,{}],['linea',60,245,60,20,{}],
['trazo','M60 117L113 173L223 65',{color:'var(--c1)',grosor:3}],['trazo','M60 173L530 173',{color:'var(--c2)',grosor:3}],['trazo','M223 65L530 65',{color:'var(--c1)',grosor:3}],['trazo','M60 117L63 173',{color:'var(--c1)',grosor:3}],
['texto',120,95,'austenita'],['texto',330,125,'austenita + cementita'],['texto',330,212,'ferrita + cementita (perlita)'],['texto',395,50,'empieza a fundir, 1148 °C'],['texto',455,165,'727 °C',{color:'var(--c2)'}],
['circulo',113,173,5,{color:'var(--c2)',relleno:'var(--c2)'}],['texto',113,262,'0,77'],['texto',223,262,'2,1'],['texto',60,262,'0'],['texto',375,262,'carbono (% en masa)'],['texto',53,121,'912',{ancla:'end'}],['texto',62,14,'temperatura (°C)',{ancla:'start'}]]}),pie:'Con 0,77 % de carbono, la austenita se transforma entera en perlita a 727 °C.'},
r`Al enfriar despacio un acero del $0,77\ud{\%}$ sale **perlita**: láminas alternas de ferrita blanda y cementita (Fe_{3}C) dura. Un compuesto natural. Con menos carbono aparecen además granos de ferrita, y el acero es más blando: chapa de coche. Con más, una red de cementita, y es más duro: una lima.`]},
{t:'Templar y revenir',p:[
r`**Temple**: a $850$ °C y al agua o al aceite. Sale martensita, tan frágil que una lima se parte al caer. **Revenido**: se recalienta a $200$ a $600$ °C y parte del carbono sale en granitos finos. Pierde algo de dureza y gana mucha tenacidad. Los antiguos lo medían por el color del óxido: amarillo paja para una navaja, azul para un muelle.`]}],
carrera:[
{t:'Martensita: un cambio sin viaje',p:[
r`La perlita necesita que el carbono **se difunda**, y eso lleva tiempo. Los diagramas **TTT** (tiempo, temperatura y transformación) tienen forma de C: arriba hay poco empuje; abajo, poca movilidad. Lo más rápido es hacia $550$ °C, menos de un segundo en un acero simple. Si se enfría tan deprisa que se esquiva esa nariz, la red se cizalla de golpe, a la velocidad del sonido, con el carbono dentro. Queda una celda estirada, **tetragonal**. Empieza a una temperatura $M_s$ que baja unos $400$ grados por cada $1\ud{\%}$ de carbono.`,
r`Cromo, níquel y molibdeno retrasan la perlita. Permiten templar piezas gruesas con aceite o con aire. A eso se le llama **templabilidad**: no es cuánto se endurece, sino hasta qué hondura. Un eje de camión de acero simple quedaría duro por fuera y blando por dentro.`]},
{t:'El descubrimiento de un sábado',p:[
r`En 1906 Alfred Wilm templó una aleación de aluminio y cobre y midió su dureza. Nada. Unos días después volvió a medir y se había endurecido sola. El cobre, disuelto en caliente y atrapado al enfriar, se agrupa despacio en discos de pocos nanómetros. Cada disco frena una dislocación.`,
r`El empuje necesario para pasar entre dos obstáculos separados $L$ es $\tau=\frac{Gb}{L}$ (**Orowan**), con $b$ el salto de la dislocación. Con demasiado tiempo, los precipitados grandes crecen a costa de los pequeños, $L$ aumenta y la pieza se ablanda: está **sobreenvejecida**. Hay un punto óptimo, y por eso no se suelda a la ligera el ala de un avión: el calor de la soldadura disuelve o engorda los precipitados y deja una franja débil. Se remacha.`]},
{t:'Aguantar al rojo',p:[
r`Los álabes de un reactor trabajan a más de mil grados tirando como un camión colgado. Son **superaleaciones** de níquel con cubitos ordenados de Ni_{3}Al. En ellos, al contrario que en casi todo, la resistencia **sube** con la temperatura hasta unos $700$ °C. Y se funden en un solo cristal: sin fronteras de grano no hay por dónde resbalar.`,
r`Otras rarezas útiles: el **nitinol**, que recuerda su forma porque pasa de martensita a austenita al calentarlo, y abre una arteria; los **vidrios metálicos**, sin cristales ni dislocaciones, y las aleaciones de **alta entropía**, con cinco metales a partes iguales.`]}]},
formulas:[
{n:'Regla de la palanca',f:r`x_\alpha=\frac{C_\beta-C_0}{C_\beta-C_\alpha}`,d:'Fracción en masa de la fase α.'},
{n:'Hall y Petch',f:r`\sigma_y=\sigma_0+\frac{k}{\sqrt d}`,d:'Grano fino, más resistencia.'},
{n:'Orowan',f:r`\tau=\frac{Gb}{L}`,d:r`$L$: distancia entre precipitados.`},
{n:'Quilates',f:r`\text{quilates}=24\,w_{Au}`,d:r`$w_{Au}$: fracción en masa de oro.`}],
ejemplo:{t:'Un acero de 0,40 % enfriado despacio',p:[
r`Justo por debajo de $727$ °C, la ferrita lleva $0,022\ud{\%}$ de carbono y la cementita, $6,70$. ¿Cuánta cementita tiene el acero? ¿Cuánta perlita, si la perlita lleva $0,77$?`,
{pasos:[
['Cementita total',r`$\frac{0,40-0,022}{6,70-0,022}=\frac{0,378}{6,678}=5,7\ud{\%}$.`],
['Perlita',r`Palanca entre ferrita y austenita de $0,77$: $\frac{0,378}{0,748}=50,5\ud{\%}$.`],
['Resto',r`$49,5\ud{\%}$ de granos de ferrita.`]]}],
fin:[r`Al microscopio se ven mitad granos claros y mitad oscuros rayados. Un metalúrgico lee así el carbono de un acero de un vistazo.`],
comprueba:[['100*(0.40-0.022)/(6.70-0.022)',5.66,''],['100*(0.40-0.022)/(0.77-0.022)',50.5,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos quilates tiene un oro con un $58,5\ud{\%}$ de oro?`,calc:'24*0.585',r:14,u:'',pista:'24 quilates es oro puro.',sol:r`$24\cdot0,585=14$.`},
{nivel:'base',p:r`Un bronce de $5,0\ud{kg}$ lleva un $12\ud{\%}$ de estaño. ¿Cuántos kg de cobre tiene?`,calc:'5.0*0.88',r:4.4,u:'',pista:'El resto es cobre.',sol:r`$5,0\cdot0,88=4,4\ud{kg}$.`},
{nivel:'intermedio',p:r`Un acero cumple $\sigma_y=70+\frac{0,74}{\sqrt d}$ (MPa, con $d$ en metros). ¿Cuánto vale con granos de $25\ud{\mu m}$?`,calc:'70+0.74/sqrt(25e-6)',r:218,u:'',pista:r`$\sqrt{25\cdot10^{-6}}=0,005$.`,sol:r`$70+148=218\ud{MPa}$.`},
{nivel:'intermedio',p:r`Una aleación con $40\ud{\%}$ de níquel está entre un sólido de $52$ y un líquido de $37\ud{\%}$. ¿Qué % es sólido?`,calc:'100*(40-37)/(52-37)',r:20,u:'',pista:'Palanca.',sol:r`$\frac{3}{15}=20\ud{\%}$.`},
{nivel:'carrera',p:r`¿Qué tensión, en MPa, hace falta para pasar entre precipitados separados $50\ud{nm}$ en aluminio? ($G=26\ud{GPa}$, $b=0,286\ud{nm}$.)`,calc:'26000*0.286/50',r:149,u:'',pista:'Orowan.',sol:r`$26\,000\cdot\frac{0,286}{50}=149\ud{MPa}$.`},
{nivel:'carrera',p:r`El carbono se difunde en austenita a $950$ °C con $D=1,8\cdot10^{-11}\ud{m^2/s}$. ¿Cuántas horas tarda en entrar $1,0\ud{mm}$, con $x=\sqrt{Dt}$?`,calc:'(1.0e-3)^2/1.8e-11/3600',r:15.4,u:'',pista:r`$t=\frac{x^2}{D}$.`,sol:r`$\frac{10^{-6}}{1,8\cdot10^{-11}}=55\,556\ud{s}=15,4\ud{h}$.`}],
errores:[
['Pensar que templar siempre endurece','Un aluminio con cobre o un cobre recién templados quedan blandos.'],
['Usar un acero templado sin revenir','Es duro y se parte con un golpe.'],
['Leer la palanca al revés','La fase más abundante es la que tiene la composición más cercana.']],
test:[
['base','El acero es hierro con…',['un poco de carbono','una parte grande de estaño','aluminio'],0,'Hasta un 2 %.'],
['base','Una aleación suele ser más dura que el metal puro porque…',['los átomos pesan bastante más','los átomos distintos estorban','tiene más electrones'],1,'Las capas resbalan peor.'],
['base','Recocer un metal lo deja…',['más duro','magnético','más blando'],2,'Se rehacen los cristales.'],
['intermedio','Mejora resistencia y tenacidad a la vez…',['deformar en frío','afinar el grano','templar sin revenir'],1,'Hall y Petch.'],
['intermedio','El revenido sirve para…',['quitar fragilidad','añadir carbono','fundir la superficie'],0,'A cambio de algo de dureza.'],
['intermedio','La perlita está formada por…',['granos de austenita rodeados de grafito','carbono puro','láminas de ferrita y cementita'],2,'Blanda y dura alternadas.'],
['carrera','La martensita se forma…',['por difusión lenta del carbono','solo en aluminio','sin difusión del carbono'],2,'La red se cizalla de golpe.'],
['carrera','Una aleación sobreenvejecida es más blanda porque los precipitados…',['están más separados','se han vuelto a disolver','son más pequeños'],0,r`$\tau=\frac{Gb}{L}$.`],
['carrera','Los álabes de un solo cristal resisten la fluencia porque…',['pesan menos','no tienen fronteras de grano','son de cerámica'],1,'No hay por dónde resbalar.']],
resumen:['Endurecer es frenar dislocaciones.','Misma composición y distinto enfriamiento dan aceros distintos.','Temple y luego revenido: duro y tenaz.','Precipitados de nanómetros sostienen aviones y turbinas.'],
fuentes:[['Wikipedia · Acero',wiki('Acero')],['Wikipedia · Diagrama hierro-carbono',wiki('Diagrama hierro-carbono')],['Wikipedia · Martensita',wiki('Martensita')],['Wikipedia · Envejecimiento térmico',wiki('Envejecimiento térmico')]]
})

ampliar('Q13.04',{
minutos:50,
pregunta:'¿Por qué el oro, molido muy fino, es rojo?',
clave:r`Porque en lo muy pequeño el **tamaño** cambia las propiedades. En una bolita de oro de $20\ud{nm}$, los electrones oscilan todos a la vez con la luz verde y se la quedan: lo que pasa es rojo. Un nanómetro es la millonésima de un milímetro. Ahí mandan dos cosas: casi todo es **superficie** y los electrones notan las **paredes**.`,
objetivos:['Calcular superficie y átomos externos de una partícula.','Explicar el color de puntos cuánticos y de oro.','Describir cómo se fabrican y se ven.','Valorar usos y riesgos.'],
requiere:['Q13.01','Q03.09','Q04.11'],
abre:['Q13.11'],
matematicas:[
{t:'Superficie entre volumen',p:[
r`En una esfera, $\frac{4\pi r^2}{\frac43\pi r^3}=\frac3r$. Diez veces más pequeña, diez veces más superficie por gramo. Por gramo: $\frac{6}{\rho d}$, con $d$ el diámetro. Con $\rho=10^7\ud{g/m^3}$ y $d=10\ud{nm}$: $60\ud{m^2}$ en cada gramo, un piso.`]}],
niveles:{
base:[
{t:'Hacerse una idea',p:[
{tabla:{cab:['Cosa','Tamaño (nm)'],filas:[['Un pelo','80 000'],['Un glóbulo rojo','7000'],['Un virus','100'],['Una nanopartícula','1 a 100'],['La anchura del ADN','2'],['Un átomo','0,2']]}},
r`Corta un dado de azúcar en dados de un nanómetro. Pesa lo mismo, pero su superficie pasa de seis centímetros cuadrados a seis mil metros cuadrados: casi un campo de fútbol. Las reacciones ocurren en la superficie, así que todo va más deprisa. Por eso el platino del catalizador de un coche va en granos de pocos nanómetros: con el mismo metal, trabajan muchos más átomos. También explica un peligro cotidiano. Un saco de harina no arde, pero la misma harina en nube, dentro de un silo, puede hacerlo de golpe.`]},
{t:'Nada nuevo bajo el sol',p:[
r`La copa romana de **Licurgo**, del siglo IV, es verde con la luz delante y roja con la luz detrás: lleva oro y plata en partículas de unos $70\ud{nm}$. Las vidrieras rojas y la salsa holandesa también son asunto de partículas pequeñas. Y las patas de una salamanquesa se pegan al techo gracias a millones de pelillos de $200\ud{nm}$ que aprovechan las fuerzas de Van der Waals ([[Q03.10]]).`]}],
intermedio:[
{t:'Los átomos de fuera',p:[
r`En un grano de oro de $3\ud{nm}$, casi la mitad de los átomos están en la superficie, con vecinos de menos. Eso les da energía y ganas de reaccionar. El oro, que es el metal más tranquilo, cataliza en granos de $3\ud{nm}$ la oxidación del CO a temperatura ambiente. También **funde antes**: a $4\ud{nm}$, varios cientos de grados por debajo.`]},
{t:'Puntos cuánticos',p:[
r`Un cristalito de CdSe de $3\ud{nm}$ brilla en verde y uno de $6$, en rojo. Misma sustancia. Cuando el electrón está encerrado en una caja más estrecha, sus escalones se separan, como una cuerda de guitarra más corta da una nota más aguda. Están en algunas pantallas de televisión, donde una luz azul los enciende y cada tamaño devuelve un color muy puro. Alekséi Yekímov, Louis Brus y Moungi Bawendi recibieron por ellos el Nobel de 2023.`]},
{t:'Las formas del carbono',p:[
{tabla:{cab:['Forma','Qué es','Rasgo'],filas:[['Fulereno C₆₀','Un balón de 60 átomos','Acepta electrones'],['Nanotubo','Una hoja enrollada','Metal o semiconductor según cómo se enrolle'],['Grafeno','Una sola hoja','El más resistente medido: 130 GPa']]}},
r`Andre Geim y Konstantín Novosiólov sacaron grafeno en 2004 con cinta adhesiva y un trozo de grafito. Nobel en 2010. Para aprovechar esa resistencia en una pieza grande hay que repartir bien las hojas o los tubos dentro de un plástico, y tienden a apelotonarse. De momento, sus mejores usos son otros: electrodos de batería, sensores y plásticos que conducen.`]}],
carrera:[
{t:'La cuenta de Brus',p:[
r`Para una partícula de radio $R$, la energía de la luz que emite es la del material grande más la del encierro, menos la atracción entre electrón y hueco:`,
{f:r`E=E_g+\frac{h^2}{8R^2}\left(\frac1{m_e}+\frac1{m_h}\right)-\frac{1,79\,e^2}{4\pi\varepsilon_0\varepsilon_rR}`},
r`Las masas son las **efectivas**. En CdSe, $0,13$ y $0,45$ veces la del electrón libre, y $E_g=1,74\ud{eV}$. El encierro se nota cuando $R$ es menor que el radio del excitón, unos $5\ud{nm}$. Para partículas muy pequeñas, la fórmula exagera, porque supone paredes infinitas.`]},
{t:'Plasmones',p:[
r`En un metal no hay hueco entre bandas. Aquí oscila toda la nube de electrones: es el **plasmón localizado**. La frecuencia depende del tamaño, de la forma y de **lo que hay alrededor**. Oro de $20\ud{nm}$ en agua: $520\ud{nm}$. Si las partículas se juntan, la absorción se va hacia $600$ o más y el líquido pasa de rojo a azul. Así funciona la línea de un test de embarazo o de antígenos: un anticuerpo lleva pegado oro rojo.`]},
{t:'Hacerlas y verlas',p:[
r`**De arriba abajo** se talla, como los chips, con luz ultravioleta extrema. **De abajo arriba** se hacen crecer. La receta clásica del oro es de Turkevich: una sal de oro hirviendo y citrato, que reduce y a la vez recubre. Para que salgan iguales hay que separar dos momentos: un nacimiento muy breve y un crecimiento lento (**LaMer**). Un recubrimiento evita que se peguen, por carga o por cadenas que se estorban ([[Q04.11]]).`,
{tabla:{cab:['Técnica','Da'],filas:[['Microscopio electrónico de transmisión','Forma, tamaño y hasta los átomos'],['Difracción de rayos X','Tamaño del cristal: las rayas se ensanchan'],['Dispersión dinámica de luz','Tamaño con su capa de agua'],['Fuerza atómica','Relieve, con una punta'],['Adsorción de nitrógeno (BET)','Superficie por gramo']]}},
r`En difracción, **Scherrer**: $D=\frac{0,9\,\lambda}{\beta\cos\theta}$, con $\beta$ la anchura de la raya en radianes. Ninguna técnica basta sola. El microscopio ve unos cientos de partículas, y quizá no las típicas; la luz dispersada ve millones, pero las grandes tapan a las pequeñas.`]},
{t:'Usos y cautelas',p:[
r`Las vacunas de ARN viajan en gotitas de grasa de unos $100\ud{nm}$. Las cremas solares llevan TiO_{2} o ZnO en granos tan finos que no blanquean. Con óxido de hierro magnético se separan células con un imán.`,
r`¿Son peligrosas? Depende de cuál y de la vía. Lo que más preocupa es **respirar** polvo fino o fibras largas y rígidas: ciertos nanotubos irritan el pulmón de un modo que recuerda al amianto. La plata de algunos calcetines acaba en el agua y daña a los microbios útiles. La Unión Europea obliga a indicar «nano» en los ingredientes de cosméticos y alimentos.`]}]},
formulas:[
{n:'Superficie por gramo',f:r`S=\frac{6}{\rho\,d}`,d:'Esferas de diámetro d.'},
{n:'Energía de encierro',f:r`\Delta E=\frac{h^2}{8\mu R^2}`,d:r`$\frac1\mu=\frac1{m_e}+\frac1{m_h}$.`},
{n:'Scherrer',f:r`D=\frac{0,9\,\lambda}{\beta\cos\theta}`,d:'Tamaño del cristal por la anchura de una raya.'},
{n:'Punto de fusión',f:r`T(d)=T_\infty\left(1-\frac{\beta}{d}\right)`,d:r`Gibbs y Thomson; para el oro, $\beta\approx1,5\ud{nm}$.`}],
ejemplo:{t:'El color de un punto de CdSe',p:[
r`Estima la luz de un punto de CdSe de $R=2,5\ud{nm}$, con $E_g=1,74\ud{eV}$, $\mu=0,101\,m_e$ y $\varepsilon_r=9,5$. Datos: $\frac{h^2}{8m_e}=0,376\ud{eV\,nm^2}$ y $\frac{e^2}{4\pi\varepsilon_0}=1,44\ud{eV\,nm}$.`,
{pasos:[
['Encierro',r`$\frac{0,376}{0,101\cdot2,5^2}=0,596\ud{eV}$.`],
['Atracción',r`$\frac{1,79\cdot1,44}{9,5\cdot2,5}=0,109\ud{eV}$.`],
['Total',r`$1,74+0,596-0,109=2,23\ud{eV}$.`],
['Color',r`$\frac{1240}{2,23}=557\ud{nm}$: verde amarillento.`]]}],
fin:[r`Con $R=4\ud{nm}$ sale $1,90\ud{eV}$, $652\ud{nm}$, rojo. El mismo polvo, dos colores.`],
comprueba:[['1.74+0.376/(0.101*2.5^2)-1.79*1.44/(9.5*2.5)',2.227,''],['1240/(1.74+0.376/(0.101*2.5^2)-1.79*1.44/(9.5*2.5))',556.8,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántas partículas de $20\ud{nm}$ puestas en fila ocupan $1\ud{mm}$?`,calc:'1e6/20',r:50000,u:'',pista:r`$1\ud{mm}=10^6\ud{nm}$.`,sol:r`$\frac{10^6}{20}=50\,000$.`},
{nivel:'base',p:r`Un cubo de $1\ud{cm}$ se corta en cubos de $1\ud{mm}$. ¿Por cuánto se multiplica su superficie?`,calc:'1000*6*0.01/6',r:10,u:'',pista:'Hay mil cubitos.',sol:r`$\frac{1000\cdot6\cdot0,01}{6}=10$.`},
{nivel:'intermedio',p:r`¿Cuántos metros cuadrados por gramo tiene un TiO_{2} de $20\ud{nm}$ ($4,0\ud{g/cm^3}$)?`,calc:'6/(4.0e6*20e-9)',r:75,u:'',pista:r`$\frac{6}{\rho d}$, con $\rho$ en $\ud{g/m^3}$.`,sol:r`$\frac{6}{4,0\cdot10^6\cdot2\cdot10^{-8}}=75\ud{m^2/g}$.`},
{nivel:'intermedio',p:r`Con $T_\infty=1337\ud{K}$ y $\beta=1,5\ud{nm}$, ¿a qué temperatura, en K, funde un oro de $5,0\ud{nm}$?`,calc:'1337*(1-1.5/5.0)',r:936,u:'',pista:'Gibbs y Thomson.',sol:r`$1337\cdot0,70=936\ud{K}$: unos $663$ °C en vez de $1064$.`},
{nivel:'carrera',p:r`Una raya a $2\theta=38,2$° tiene una anchura de $0,0140\ud{rad}$ con $\lambda=0,15406\ud{nm}$. ¿Qué tamaño de cristal hay, en nm?`,calc:'0.9*0.15406/(0.0140*cos(19.1*pi/180))',r:10.5,u:'',pista:r`$\theta=19,1$°.`,sol:r`$\frac{0,13865}{0,0140\cdot0,9449}=10,5\ud{nm}$.`},
{nivel:'carrera',p:r`¿Cuántos átomos de oro tiene una esfera de $5,0\ud{nm}$ de diámetro? (Hay $59$ átomos por nanómetro cúbico.)`,calc:'59*pi*5.0^3/6',r:3862,u:'',pista:r`$\frac{\pi d^3}{6}$.`,sol:r`$59\cdot65,45=3862$.`}],
errores:[
['Pensar que nano significa nuevo o peligroso','Solo indica tamaño. El humo y la ceniza ya las traían.'],
['Atribuir el color del oro y del CdSe a lo mismo','En el metal es un plasmón; en el semiconductor, encierro cuántico.'],
['Confundir el tamaño del cristal con el del grano','Scherrer da el cristal; un grano puede tener muchos.']],
test:[
['base','Un nanómetro es…',['la milésima parte de un milímetro','un millón de metros','la millonésima de un milímetro'],2,r`$10^{-9}\ud{m}$.`],
['base','Al dividir un sólido en granos más finos aumenta su…',['masa','superficie','densidad'],1,'La masa es la misma.'],
['base','El oro en partículas de 20 nm se ve…',['rojo','dorado','transparente'],0,'Absorbe el verde.'],
['intermedio','Un punto cuántico más pequeño emite luz…',['más roja','más azul','igual'],1,'Escalones más separados.'],
['intermedio','Un nanotubo es metal o semiconductor según…',['cómo está enrollado','la longitud que tenga','su color'],0,'La quiralidad del tubo.'],
['intermedio','Las nanopartículas funden antes porque…',['llevan impurezas del disolvente','pesan muy poco','tienen mucha superficie'],2,'Con vecinos de menos.'],
['carrera','Si el radio de un punto cuántico se reduce a la mitad, la energía de encierro…',['se dobla','se multiplica por cuatro','no cambia'],1,r`Va con $\frac{1}{R^2}$.`],
['carrera','Al juntarse, las partículas de oro pasan de rojo a…',['azul','amarillo','incoloro'],0,'El plasmón se desplaza.'],
['carrera','Para obtener tamaños muy iguales conviene…',['agitar con fuerza y sin recubrir','un nacimiento largo','nacer de golpe y crecer despacio'],2,'LaMer.']],
resumen:['Por debajo de 100 nm el tamaño cambia las propiedades.','Mucha superficie: más reacción y fusión más baja.','Encierro en semiconductores y plasmones en metales dan color.','El riesgo depende del material y de la vía; cuidado con respirarlo.'],
fuentes:[['Wikipedia · Nanopartícula',wiki('Nanopartícula')],['Wikipedia · Punto cuántico',wiki('Punto cuántico')],['Wikipedia · Grafeno',wiki('Grafeno')],['Wikipedia · Nanotubo de carbono',wiki('Nanotubo de carbono')]]
})

ampliar('Q13.05',{
minutos:55,
pregunta:'¿Cómo se sabe lo que pasa dentro de una fábrica sin mirar cada tubo?',
clave:r`Llevando las cuentas, como en un banco. Lo que **entra** menos lo que **sale**, más lo que se **produce**, es lo que se **acumula**. La masa no desaparece y la energía tampoco. Con esa frase y unas pocas medidas se calculan todos los caudales de una planta. Es lo primero que se hace al diseñarla, y lo primero que se revisa cuando algo va mal.`,
objetivos:['Plantear un balance en una frontera elegida.','Contar incógnitas y ecuaciones.','Resolver recirculaciones y purgas.','Sumar la energía de una mezcla o de un horno.'],
requiere:['Q05.05','Q05.06','Q06.01','F07.05'],
abre:['Q13.06','Q13.07','Q13.08'],
matematicas:[
{t:'Sistemas de ecuaciones pequeños',p:[
r`Dos incógnitas piden dos ecuaciones independientes. Mezclar $x$ kilos al $10\ud{\%}$ con $y$ al $60$ para hacer $100$ al $30$: $x+y=100$ y $0,10x+0,60y=30$. Se despeja $x=100-y$: $10+0,50y=30$, $y=40$. El balance de la tercera sustancia ya no aporta nada: es la resta de los otros dos.`]},
{t:'Sumar una serie que se encoge',p:[
r`Si en cada vuelta queda una fracción $r$ de lo anterior, el total es $1+r+r^2+\dots=\frac{1}{1-r}$. Con $r=0,8$: $5$. Es lo que crece una recirculación.`]}],
niveles:{
base:[
{t:'Una frase y una raya',p:[
{f:r`\text{entra}-\text{sale}+\text{se genera}-\text{se consume}=\text{se acumula}`},
r`Se dibuja una raya cerrada alrededor de lo que interesa: un tanque, media fábrica o un país. Solo cuentan los tubos que **cortan** la raya. En una planta que lleva horas funcionando igual (**estado estacionario**), no se acumula nada.`,
r`Una bañera: entran $12$ litros por minuto y se van $9$. Se acumulan $3$. En diez minutos hay treinta litros más. Con el dinero del mes funciona igual. Y con el carbono del planeta: lo que emitimos menos lo que absorben bosques y mares es lo que se queda en el aire.`]},
{t:'Secar fruta',p:[
r`Entran $100\ud{kg}$ de ciruelas con un $80\ud{\%}$ de agua y salen pasas con un $30$. ¿Cuántas pasas? El truco es seguir lo que **no cambia**: la materia seca. Hay $20\ud{kg}$, y en las pasas son el $70\ud{\%}$: $\frac{20}{0,70}=28,6\ud{kg}$. El resto, $71,4$, es agua evaporada.`,
r`A esa sustancia que entra y sale por un solo sitio se la llama **de enlace**. Buscarla resuelve la mitad de los problemas.`]}],
intermedio:[
{t:'El método',p:[
{pasos:[
['Dibuja','Un bloque por equipo, una flecha por corriente.'],
['Apunta','Todo lo conocido, con sus unidades.'],
['Elige una base','Por ejemplo, 100 kg de alimentación. Al final se escala.'],
['Cuenta','Incógnitas menos ecuaciones independientes. Debe dar cero.'],
['Resuelve','Empieza por donde falte una sola cosa.'],
['Comprueba','Con el balance que no usaste.']]},
r`Ese recuento son los **grados de libertad**. Si da $2$, faltan dos datos; si da $-1$, sobra uno y quizá se contradicen. Con $N$ sustancias sin reacción hay $N$ balances, y ninguno más.`]},
{t:'Cuando hay reacción',p:[
r`La masa total se conserva; los moles, no siempre. Hay dos caminos. Contar **átomos**, que nunca se pierden. O usar el **avance** $\xi$: cada sustancia cambia $\nu\,\xi$, con $\nu$ su coeficiente, negativo si se gasta.`,
{tabla:{cab:['Palabra','Significa'],filas:[['Conversión','Parte del reactivo que ha reaccionado'],['Selectividad','De lo que ha reaccionado, parte que dio lo que querías'],['Rendimiento','Conversión por selectividad'],['Exceso','Lo que se pone de más del reactivo barato']]}},
r`En una caldera se pone un $10$ o un $20\ud{\%}$ de aire de más. Con poco, sale CO y humo. Con demasiado, se calienta nitrógeno para nada.`]}],
carrera:[
{t:'Recircular y purgar',p:[
r`Si en una pasada reacciona solo el $20\ud{\%}$, no se tira el resto: se separa y se devuelve a la entrada. La conversión **global** puede acercarse al $100\ud{\%}$ aunque la de **una pasada** sea baja.`,
{figura:esquema({alto:200,titulo:'Recirculación con purga',piezas:[
['linea',130,75,210,75,{}],['linea',130,125,210,125,{}],['linea',130,75,130,125,{}],['linea',210,75,210,125,{}],['texto',170,104,'reactor'],
['linea',300,75,390,75,{}],['linea',300,125,390,125,{}],['linea',300,75,300,125,{}],['linea',390,75,390,125,{}],['texto',345,104,'separador'],
['flecha',20,100,128,100,'',{}],['flecha',210,100,298,100,'',{}],['flecha',390,100,500,100,'',{color:'var(--c3)'}],['texto',455,92,'producto',{color:'var(--c3)'}],['texto',50,122,'entrada'],
['trazo','M345 75V30H85V95',{color:'var(--c1)'}],['flecha',85,70,85,97,'',{color:'var(--c1)'}],['texto',200,22,'recirculación',{color:'var(--c1)'}],['flecha',345,30,450,30,'',{color:'var(--c2)'}],['texto',490,35,'purga',{color:'var(--c2)'}],['texto',250,180,'De la planta solo salen el producto y la purga']]}),pie:'Lo que no reacciona da otra vuelta. La purga saca lo que estorba.'},
r`Pero si con la entrada llega algo que no reacciona, como argón, y el producto sale limpio, el argón se **acumula** sin fin. Por eso se abre una pequeña **purga**. En estado estacionario, sale por ella todo el inerte que entra: $F\,y_F=P\,y_P$. Purgar mucho tira reactivo; purgar poco llena el circuito de inerte. Se busca el punto medio con euros en la mano.`]},
{t:'Balance de energía',p:[
r`En un aparato abierto en estado estacionario, sin contar alturas ni velocidades:`,
{f:r`\dot Q-\dot W=\sum_{sale}\dot n_i\hat h_i-\sum_{entra}\dot n_i\hat h_i`},
r`Se usa la entalpía y no la energía interna porque empujar el fluido dentro y fuera también cuesta. Lo cómodo es inventar un camino: enfriar los reactivos a $25$ °C, hacer allí la reacción con $\Delta H^\circ$ y calentar los productos.`,
r`Si no se pierde calor, los gases salen a la **temperatura de llama adiabática**. El metano con el aire justo llega a unos $1950$ °C. Con un $100\ud{\%}$ de exceso de aire, a unos $1200$: el nitrógeno y el oxígeno de sobra se llevan el calor.`]},
{t:'Cuando cambia con el tiempo',p:[
r`Un tanque de volumen $V$ con agua salada a $c_0$ al que entra agua limpia con caudal $q$, bien agitado: $V\frac{dc}{dt}=-q\,c$, y $c=c_0e^{-qt/V}$. Tras renovar tres veces el volumen queda un $5\ud{\%}$. Por eso para ventilar un aula no basta con cambiar el aire una vez.`]},
{t:'Las medidas nunca cuadran',p:[
r`En una planta real, los caudalímetros fallan un $2\ud{\%}$ y las cuentas no salen. Se hace una **reconciliación**: se cambian las medidas lo mínimo, más las peores, hasta que cumplan los balances. Si una pide un cambio enorme, ese aparato está roto o hay una fuga. Así se han encontrado tuberías perforadas que nadie veía: el balance de agua no cerraba. Las mejores plantas lo repiten solas cada pocos minutos.`]}]},
formulas:[
{n:'Balance general',f:r`\frac{dn}{dt}=\dot n_{entra}-\dot n_{sale}+\dot n_{gen}`,d:'Para cada sustancia.'},
{n:'Avance',f:r`\dot n_i=\dot n_{i,0}+\nu_i\,\xi`,d:r`$\nu_i$ negativo en los reactivos.`},
{n:'Purga',f:r`F\,y_F=P\,y_P`,d:'El inerte que entra sale por la purga.'},
{n:'Lavado de un tanque',f:r`c=c_0\,e^{-\frac{qt}{V}}`,d:'Bien agitado.'}],
ejemplo:{t:'Síntesis con inerte',p:[
r`Una planta hace A ⟶ B. Entran $100\ud{mol/s}$ con un $1,0\ud{\%}$ de inerte. El separador saca solo B. En la purga hay un $10\ud{\%}$ de inerte. ¿Cuánto se purga y qué conversión global hay? Si en cada pasada reacciona el $25\ud{\%}$ de A, ¿cuánto A entra al reactor?`,
{pasos:[
['Purga',r`$100\cdot0,010=0,10\,P$: $P=10\ud{mol/s}$.`],
['A perdido',r`$10\cdot0,90=9,0\ud{mol/s}$.`],
['Conversión global',r`$\frac{99-9}{99}=90,9\ud{\%}$.`],
['A que entra al reactor',r`Reaccionan $90\ud{mol/s}$, el $25\ud{\%}$: $\frac{90}{0,25}=360\ud{mol/s}$.`]]}],
fin:[r`Por el reactor pasa casi cuatro veces lo que entra en la fábrica. Ese es el precio de la baja conversión: tubos gordos y compresores que mueven gas en círculo.`],
comprueba:[['100*0.010/0.10',10,''],['100*(99-10*0.90)/99',90.9,'']]},
ejercicios:[
{nivel:'base',p:r`A un depósito entran $50\ud{L/min}$ y salen $35$. ¿Cuántos litros más hay a los $20$ minutos?`,calc:'(50-35)*20',r:300,u:'',pista:'Entra menos sale.',sol:r`$15\cdot20=300\ud{L}$.`},
{nivel:'base',p:r`Se evaporan $500\ud{kg}$ de zumo con un $12\ud{\%}$ de sólidos hasta un $60\ud{\%}$. ¿Cuántos kg de concentrado salen?`,calc:'500*0.12/0.60',r:100,u:'',pista:'Sigue los sólidos.',sol:r`$\frac{60}{0,60}=100\ud{kg}$.`},
{nivel:'intermedio',p:r`¿Cuántos kg de ácido al $98\ud{\%}$ hay que mezclar con agua para hacer $200\ud{kg}$ al $35\ud{\%}$?`,calc:'200*0.35/0.98',r:71.4,u:'',pista:'Balance de ácido.',sol:r`$\frac{70}{0,98}=71,4\ud{kg}$. Y el ácido se echa sobre el agua.`},
{nivel:'intermedio',p:r`Arden $10\ud{mol/s}$ de metano con un $20\ud{\%}$ de exceso de aire ($21\ud{\%}$ de O_{2}). ¿Cuántos mol/s de aire entran?`,calc:'10*2*1.20/0.21',r:114.3,u:'',pista:'CH₄ pide dos O₂.',sol:r`$\frac{24}{0,21}=114,3\ud{mol/s}$.`},
{nivel:'carrera',p:r`Un aula de $180\ud{m^3}$ recibe $0,25\ud{m^3/s}$ de aire limpio. ¿Cuántos minutos tarda un contaminante en bajar al $10\ud{\%}$?`,calc:'180/0.25*ln(10)/60',r:27.6,u:'',pista:r`$t=\frac Vq\ln10$.`,sol:r`$720\cdot2,303=1658\ud{s}=27,6\ud{min}$.`},
{nivel:'carrera',p:r`En un circuito sin purga reacciona en cada pasada el $30\ud{\%}$ de A y el resto vuelve. ¿Cuántas veces pasa por el reactor, de media, cada molécula?`,calc:'1/0.30',r:3.33,u:'',pista:r`$1+0,7+0,7^2+\dots$`,sol:r`$\frac{1}{1-0,7}=3,33$ veces.`}],
errores:[
['Hacer balance de litros','El volumen no se conserva: 50 mL de agua y 50 de alcohol dan unos 96. Usa masa o moles.'],
['Contar las corrientes internas','Si la frontera no las corta, no entran en la cuenta.'],
['Añadir el balance total como ecuación extra','Es la suma de los demás: no aporta información.']],
test:[
['base','En estado estacionario, la acumulación es…',['máxima','cero','igual a la entrada'],1,'Nada cambia con el tiempo.'],
['base','Al secar fruta conviene seguir…',['la materia seca','el agua evaporada','el volumen'],0,'Es lo que no cambia.'],
['base','En un balance solo cuentan las corrientes que…',['son líquidas','van calientes','cortan la frontera'],2,'La raya que has elegido.'],
['intermedio','Si las incógnitas superan en dos a las ecuaciones, …',['faltan dos datos','el problema es imposible siempre','sobran datos'],0,'Dos grados de libertad.'],
['intermedio','El rendimiento es…',['conversión más exceso de reactivo','conversión por selectividad','masa entre volumen'],1,'Lo que reacciona y lo que de eso sirve.'],
['intermedio','Demasiado aire en una caldera…',['aumenta mucho la temperatura','produce más CO','se lleva calor inútilmente'],2,'Calienta nitrógeno.'],
['carrera','La purga sirve para…',['aumentar la presión del reactor','calentar la entrada','que no se acumule el inerte'],2,'Sale lo mismo que entra.'],
['carrera','Una conversión global alta con poca conversión por pasada se logra…',['recirculando','añadiendo inerte','bajando el caudal a cero'],0,'Lo que no reacciona vuelve.'],
['carrera','En un sistema abierto el balance de energía usa la entalpía porque incluye…',['la altura a la que está el tanque','el trabajo de empujar el fluido','la energía nuclear'],1,r`$h=u+Pv$.`]],
resumen:['Entra, sale, se genera, se acumula.','Elegir frontera y base, y seguir lo que no cambia.','Recircular sube la conversión global; la purga saca los inertes.','La energía se cuenta con entalpías y un camino cómodo.'],
fuentes:[['Wikipedia · Balance de materia',wiki('Balance de materia')],['Wikipedia · Ingeniería química',wiki('Ingeniería química')],['OpenStax · Química 2ed, 5.2 Calorimetría',OS+'5-2-calorimetria']]
})

ampliar('Q13.06',{
minutos:55,
pregunta:'¿Da igual hacer una reacción en un cubo o en un tubo?',
clave:r`No. En un **tubo**, la mezcla entra concentrada y se va gastando por el camino. En un **tanque agitado**, lo que entra se diluye al instante y todo reacciona a la concentración baja de la salida. Por eso, para casi todo, el tanque tiene que ser mayor. Elegir la forma decide el tamaño, cuánto sale de lo que quieres y si el calor se puede controlar.`,
objetivos:['Calcular el volumen de un tanque y de un tubo.','Comparar una cascada de tanques.','Elegir reactor según la selectividad.','Explicar el descontrol térmico.'],
requiere:['Q13.05','Q06.04','Q06.05','Q06.07'],
abre:['Q13.08','Q13.11'],
matematicas:[
{t:'El área bajo una curva',p:[
r`Dibuja $\frac1r$ frente a la conversión. El volumen de un tubo es el **área bajo la curva**; el de un tanque, el **rectángulo** con la altura del final. Para orden uno, $\int_0^X\frac{dX}{1-X}=-\ln(1-X)$. Con $X=0,9$: $2,30$. El rectángulo: $\frac{0,9}{0,1}=9$.`]}],
niveles:{
base:[
{t:'Tres formas de cocinar',p:[
{tabla:{cab:['Reactor','Se parece a','Se usa para'],filas:[['Discontinuo','Una olla: se llena, se espera, se vacía','Medicamentos, tintes, cerveza'],['Tanque agitado continuo','Un vaso bajo el grifo que rebosa','Líquidos, depuradoras'],['Tubular','Una tubería larga','Gases, plásticos, amoniaco']]}},
r`La olla sirve para hacer hoy una cosa y mañana otra. Los continuos no paran nunca: salen más baratos cuando se hacen miles de toneladas de lo mismo. No se pierde tiempo en llenar, calentar, vaciar y limpiar, y el producto sale siempre igual.`]},
{t:'El tiempo dentro',p:[
r`El **tiempo de residencia** es volumen entre caudal: $\tau=\frac Vq$. Un tanque de $10\ud{m^3}$ con $2\ud{m^3/min}$ da cinco minutos de media. En un tubo ideal todas las moléculas tardan lo mismo. En un tanque, unas salen al momento y otras se quedan mucho: es una media con mucha dispersión.`,
r`Más tiempo, más conversión, pero cada vez cuesta más: lo que queda está más diluido. Pasar del $90$ al $99\ud{\%}$ exige tanto tubo como llegar al $90$. Por eso muchas plantas se paran en el $90$, separan lo que queda y lo devuelven al principio.`]}],
intermedio:[
{t:'Las dos ecuaciones',p:[
r`Salen del balance del [[Q13.05]]. Para orden uno y volumen constante, con $c_0$ a la entrada y $c$ a la salida:`,
{f:r`\text{tanque:}\ \frac{c}{c_0}=\frac{1}{1+k\tau}\qquad\text{tubo:}\ \frac{c}{c_0}=e^{-k\tau}`},
{tabla:{cab:['Conversión','kτ en tubo','kτ en tanque','Cuántas veces mayor'],filas:[['50 %','0,69','1,0','1,4'],['90 %','2,3','9','3,9'],['99 %','4,6','99','21']]}},
r`El reactor discontinuo cumple la misma ecuación que el tubo, con el tiempo de reloj en lugar de $\tau$. Se entiende bien si imaginas el tubo como una fila de ollas diminutas sobre una cinta: cada una lleva su mezcla y cocina su tiempo sin juntarse con las demás.`,r`Hay una excepción útil. Si la reacción **fabrica** su propio catalizador, como la levadura que se multiplica, empieza despacio. Entonces conviene un tanque, donde siempre hay levadura, y después un tubo para rematar.`]},
{t:'Tanques en fila',p:[
r`Repartir el volumen en $N$ tanques iguales acerca el comportamiento al del tubo: $\frac{c}{c_0}=\frac{1}{(1+k\tau/N)^N}$. Con tres ya se gana casi todo. Muchas depuradoras tienen por eso la balsa dividida con tabiques. Más allá de cinco o seis, cada tanque nuevo ahorra poco volumen y añade bombas, agitadores y averías.`]}],
carrera:[
{t:'Lo que quieres y lo que no',p:[
r`Casi siempre hay una segunda reacción que estropea. Dos casos:`,
{lista:['**En paralelo**: A da lo bueno con orden $a$ y lo malo con orden $b$. Si $a>b$, interesa A concentrado: tubo. Si $a<b$, diluido: tanque.','**En serie**: A ⟶ B ⟶ C, y quieres B. Conviene el tubo, y pararlo a tiempo.']},
r`Para la serie, el máximo de B en un tubo llega a $\tau=\frac{\ln(k_1/k_2)}{k_1-k_2}$. En un tanque, a $\tau=\frac{1}{\sqrt{k_1k_2}}$, y es más bajo. Con $k_1=10\,k_2$: $77\ud{\%}$ frente a $58$.`,
r`La temperatura también elige: subirla favorece la reacción de mayor energía de activación. Y también la forma de añadir: si lo malo necesita mucho B, se pone todo el A y se va echando B gota a gota.`]},
{t:'Reactores de verdad',p:[
r`Para medir el reparto de tiempos se inyecta un tinte y se mira cuándo sale. Aparecen dos males: **atajos**, líquido que pasa de largo, y **rincones muertos**. Se describe con los tanques en serie equivalentes o con un número de dispersión.`,
r`Si el catalizador es un grano poroso, el reactivo debe entrar hasta el centro. Si reacciona más deprisa de lo que se difunde, solo trabaja la cáscara. El **módulo de Thiele** compara ambas cosas, $\phi=\frac{R}{3}\sqrt{\frac{k}{D}}$, y la **eficacia** es cerca de $\frac1\phi$ cuando $\phi$ es grande. Granos más finos la mejoran, pero frenan el gas. Una salida es poner el metal activo solo en la cáscara. Otra, hacer canales rectos, como el panal del catalizador de un coche, por donde el gas pasa casi sin esfuerzo.`]},
{t:'El calor',p:[
r`El calor que **produce** una reacción crece con la temperatura como una exponencial. El que se **retira** por la pared crece como una recta. Donde se cruzan hay un punto de trabajo. Si la curva de producción pasa por encima de la recta en todas partes, la temperatura se dispara: es el **descontrol térmico**.`,
r`El tamaño empeora las cosas. El calor crece con el volumen y la pared, con la superficie: una mezcla que en un matraz ni se nota, en un tanque de diez metros cúbicos puede hervir. Las defensas: añadir un reactivo **poco a poco**, diluir, refrigerar con reserva, y una válvula de alivio calculada para el peor caso. También ayudan los **microrreactores**, canales de menos de un milímetro: tienen tanta pared por litro que el calor sale al instante, y si algo falla hay muy poca cantidad dentro.`,
r`En una reacción **reversible** que suelta calor, calentar acelera pero baja el equilibrio ([[Q07.02]]). Lo mejor es empezar caliente y acabar más frío: lechos de catalizador con enfriamiento entre medias, como en el [[Q13.08]].`]}]},
formulas:[
{n:'Tanque, orden uno',f:r`X=\frac{k\tau}{1+k\tau}`,d:r`$\tau=\frac Vq$.`},
{n:'Tubo, orden uno',f:r`X=1-e^{-k\tau}`,d:'También vale para el discontinuo.'},
{n:'N tanques iguales',f:r`X=1-\frac{1}{(1+k\tau/N)^N}`,d:'Con N grande, es el tubo.'},
{n:'Máximo intermedio en un tubo',f:r`\tau_{max}=\frac{\ln(k_1/k_2)}{k_1-k_2}`,d:'Para A ⟶ B ⟶ C.'}],
ejemplo:{t:'¿Qué tamaño hace falta?',p:[
r`Una reacción de orden uno tiene $k=0,25\ud{min^{-1}}$. Hay que convertir el $90\ud{\%}$ de $40\ud{L/min}$. Compara un tubo, un tanque y tres tanques iguales.`,
{pasos:[
['Tubo',r`$\tau=\frac{2,303}{0,25}=9,21\ud{min}$; $V=368\ud{L}$.`],
['Un tanque',r`$\tau=\frac{0,9}{0,1\cdot0,25}=36\ud{min}$; $V=1440\ud{L}$.`],
['Tres tanques',r`$1+\frac{k\tau}{3}=\sqrt[3]{10}=2,154$: $\tau=\frac{3\cdot1,154}{0,25}=13,9\ud{min}$; $V=554\ud{L}$.`]]}],
fin:[r`Tres tanques de $185\ud{L}$ hacen lo mismo que uno de $1440$. Aun así, a veces se elige el grande: es más fácil de limpiar y su temperatura es igual en todas partes.`],
comprueba:[['ln(10)/0.25*40',368.4,''],['3*(10^(1/3)-1)/0.25*40',554,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué tiempo de residencia, en min, tiene un tanque de $600\ud{L}$ con $20\ud{L/min}$?`,calc:'600/20',r:30,u:'',pista:r`$\frac Vq$.`,sol:r`$\frac{600}{20}=30\ud{min}$.`},
{nivel:'base',p:r`En un tanque con $k\tau=4$, ¿qué conversión hay, en %?`,calc:'100*4/5',r:80,u:'',pista:r`$\frac{k\tau}{1+k\tau}$.`,sol:r`$\frac45=80\ud{\%}$.`},
{nivel:'intermedio',p:r`¿Y en un tubo con el mismo $k\tau=4$?`,calc:'100*(1-exp(-4))',r:98.2,u:'',pista:r`$1-e^{-k\tau}$.`,sol:r`$1-0,0183=98,2\ud{\%}$.`},
{nivel:'intermedio',p:r`Dos tanques iguales en fila, con $k\tau=2$ en total: ¿qué conversión dan, en %?`,calc:'100*(1-1/(1+1)^2)',r:75,u:'',pista:r`$k\tau=1$ en cada uno.`,sol:r`$1-\frac14=75\ud{\%}$. Uno solo daría $66,7$.`},
{nivel:'carrera',p:r`En A ⟶ B ⟶ C con $k_1=0,50$ y $k_2=0,050\ud{min^{-1}}$, ¿a cuántos minutos hay más B en un tubo?`,calc:'ln(10)/0.45',r:5.12,u:'',pista:r`$\frac{\ln(k_1/k_2)}{k_1-k_2}$.`,sol:r`$\frac{2,303}{0,45}=5,12\ud{min}$.`},
{nivel:'carrera',p:r`Un grano de $R=3,0\ud{mm}$ tiene $k=4,0\ud{s^{-1}}$ y $D=1,0\cdot10^{-6}\ud{m^2/s}$. ¿Cuánto vale el módulo de Thiele?`,calc:'3.0e-3/3*sqrt(4.0/1.0e-6)',r:2,u:'',pista:r`$\frac R3\sqrt{\frac kD}$.`,sol:r`$0,0010\cdot2000=2$: trabaja algo menos de la mitad del grano.`}],
errores:[
['Pensar que dentro de un tanque la concentración es la media','Es la de la salida. Por eso reacciona despacio.'],
['Escalar un reactor manteniendo solo el volumen por kilo','La superficie para enfriar crece menos que el volumen.'],
['Buscar siempre la máxima conversión','Con reacciones en serie, pasarse estropea el producto.']],
test:[
['base','La concentración dentro de un tanque bien agitado es la de…',['la entrada','la salida','el centro'],1,'Se mezcla al instante.'],
['base','Para fabricar lotes pequeños y variados conviene un reactor…',['discontinuo','tubular','de un kilómetro'],0,'Como una olla.'],
['base','El tiempo de residencia es…',['caudal entre volumen','masa entre volumen','volumen entre caudal'],2,r`$\tau=\frac Vq$.`],
['intermedio','Para orden uno y alta conversión ocupa menos…',['el tanque','el tubo','los dos igual'],1,'Trabaja con más concentración.'],
['intermedio','Una cascada de muchos tanques pequeños se parece a…',['un tubo','un tanque grande','un matraz'],0,'En el límite es igual.'],
['intermedio','Pasar del 90 al 99 % en un tubo exige…',['un 9 % más de volumen','diez veces el volumen','doblar el volumen'],2,'De 2,3 a 4,6.'],
['carrera','Si la reacción indeseada tiene mayor orden, conviene…',['un tubo','un tanque agitado','subir la concentración'],1,'Diluir la frena más.'],
['carrera','El descontrol térmico es más fácil en un tanque grande porque…',['hay menos pared por litro','se agita peor el aire','pesa más'],0,'Se retira menos calor.'],
['carrera','Un módulo de Thiele grande indica que…',['todo el grano trabaja por igual','la reacción es lenta','solo trabaja la cáscara'],2,'La difusión manda.']],
resumen:['El tanque trabaja a la concentración de salida; el tubo la va gastando.','Varios tanques en fila se acercan al tubo.','La forma del reactor decide cuánto producto bueno sale.','El calor crece con el volumen y se retira por la superficie.'],
fuentes:[['Wikipedia · Reactor químico',wiki('Reactor químico')],['Wikipedia · Reactor de tanque agitado continuo',wiki('Reactor de tanque agitado continuo')],['OpenStax · Química 2ed, 12.3 Leyes de velocidad',OS+'12-3-leyes-de-velocidad']]
})

ampliar('Q13.07',{
minutos:55,
pregunta:'¿Por qué separar cuesta más que fabricar?',
clave:r`Porque mezclar sale gratis y desmezclar va contra la entropía. Echa sal en agua y se reparte sola; para recuperarla hay que pagar. Entre un tercio y la mitad de la energía de la industria química se va en **separar**. Todas las técnicas buscan una **diferencia**: de ebullición, de tamaño, de solubilidad. Y casi todas la repiten muchas veces.`,
objetivos:['Calcular la energía mínima de una separación.','Hallar los platos de una destilación.','Comparar extracción en una o varias etapas.','Elegir la técnica adecuada.'],
requiere:['Q13.05','Q04.10','Q04.09'],
abre:['Q13.08','Q13.10'],
matematicas:[
{t:'Multiplicar etapa tras etapa',p:[
r`Si cada etapa multiplica la proporción $\frac{x}{1-x}$ por $\alpha$, tras $N$ etapas se ha multiplicado por $\alpha^N$. Para pasar de una proporción a otra: $N=\frac{\ln(\text{final/inicial})}{\ln\alpha}$. De $\frac{5}{95}$ a $\frac{95}{5}$ hay que multiplicar por $361$. Con $\alpha=2,5$: $6,4$ etapas; con $1,1$, $62$.`]}],
niveles:{
base:[
{t:'Busca la diferencia',p:[
{tabla:{cab:['Diferencia','Técnica','En casa'],filas:[['Tamaño','Filtrar, tamizar, membranas','El filtro del café'],['Densidad','Decantar, centrifugar','La centrifugadora de ensalada'],['Ebullición','Destilar, evaporar','El vapor de la olla'],['Solubilidad','Extraer, cristalizar','Hacer té'],['Afinidad por una superficie','Adsorber','El carbón de la campana'],['Imán','Separación magnética','Latas en el reciclaje']]}}]},
{t:'Destilar',p:[
r`Al hervir vino, el vapor lleva más alcohol que el líquido, porque el alcohol es más volátil. Si se condensa ese vapor y se hierve otra vez, sube más. Una **columna** hace todas esas destilaciones en un solo aparato: el vapor sube, el líquido baja y en cada plato se tocan. Arriba sale lo volátil; abajo, lo pesado.`,
r`Las torres altas y delgadas que se ven en una refinería son eso. El alambique, en cambio, es una sola etapa: por eso el aguardiente se destila dos o tres veces. Dentro de la columna hay bandejas con agujeros o un relleno de chapas plegadas: lo que importa es que vapor y líquido se toquen mucho y rocen poco.`]}],
intermedio:[
{t:'Platos y reflujo',p:[
r`La **volatilidad relativa** $\alpha$ dice lo fácil que es. Con $\alpha$ constante, el vapor en equilibrio es $y=\frac{\alpha x}{1+(\alpha-1)x}$. Parte de lo que sale por arriba se devuelve: es el **reflujo** $R$. Mucho reflujo, pocos platos y mucha energía; poco, al revés.`,
{figura:grafica({x:[0,1],y:[0,1],ejeX:'volátil en el líquido',ejeY:'volátil en el vapor',titulo:'Método de McCabe y Thiele con reflujo total',series:[{f:x=>2.5*x/(1+1.5*x),nombre:'equilibrio, α = 2,5'},{f:x=>x,nombre:'diagonal',raya:true,color:'var(--borde)'},{puntos:(()=>{const p=[[.95,.95]];let y=.95;for(let i=0;i<12&&y>.05;i++){const x=y/(2.5-1.5*y);p.push([x,y],[x,x]);y=x}return p})(),nombre:'escalones',color:'var(--c2)'}]}),pie:'Cada escalón es una etapa ideal. Con reflujo total salen los mínimos posibles.'},
r`Si la mezcla forma un **azeótropo**, como el alcohol al $95,6\ud{\%}$, la curva toca la diagonal y los escalones no pasan de ahí ([[Q04.10]]). Para el alcohol de los biocombustibles se remata con una zeolita cuyos huecos dejan entrar el agua y no el etanol.`]},
{t:'Extraer en varias veces',p:[
r`Una sustancia se reparte entre agua y un disolvente que no se mezcla, con cociente $K=\frac{c_{org}}{c_{agua}}$. Lo que queda en el agua tras $n$ extracciones con $V_o$ cada una:`,
{f:r`\frac{q_n}{q_0}=\left(\frac{V_a}{V_a+K\,V_o}\right)^n`},
r`Es como aclarar la ropa: dos aclarados con media cuba limpian mejor que uno con la cuba entera. En la industria se hace a **contracorriente**: el agua más agotada se encuentra con el disolvente más limpio. El café se descafeína así, con CO_{2} a presión: por encima de $31$ °C y $74\ud{bar}$ no es líquido ni gas, entra en el grano como un gas y disuelve como un líquido. Al bajar la presión se va sin dejar rastro.`]}],
carrera:[
{t:'El mínimo que exige la naturaleza',p:[
r`Separar del todo un mol de mezcla ideal cuesta, como poco, $-RT\sum x_i\ln x_i$. Para mitad y mitad a $25$ °C: $1,72\ud{kJ}$. Una columna real gasta de diez a veinte veces más, porque el calor entra abajo a alta temperatura y sale arriba a una menor. Se ahorra usando el calor de la cabeza de una columna para hervir el fondo de otra, o subiéndolo de temperatura con un compresor, como hace una bomba de calor.`,
r`Para el agua de mar, el mínimo es la presión osmótica: $27\ud{bar}$, o sea $0,75\ud{kWh/m^3}$; y al recuperar la mitad del agua, $1,06$. La **ósmosis inversa** gasta entre $2,5$ y $3,5$. Evaporar, unos $650$ si no se aprovechara el calor; con varias etapas encadenadas, unos $10$ a $15$ eléctricos equivalentes. En los años setenta la ósmosis pedía $15$: el truco fue un intercambiador que recupera la presión de la salmuera.`]},
{t:'Fenske, Underwood y Gilliland',p:[
r`**Fenske** da los platos mínimos, con reflujo total:`,
{f:r`N_{min}=\frac{\ln\left[\frac{x_D}{1-x_D}\cdot\frac{1-x_B}{x_B}\right]}{\ln\alpha}`},
r`Underwood da el reflujo mínimo, con infinitos platos. En la práctica se trabaja con $1,1$ a $1,3$ veces ese mínimo y cerca del doble de platos. Un plato real rinde como un $50$ a $80\ud{\%}$ de uno ideal. Con $\alpha$ por debajo de $1,1$ se busca otra cosa: el propileno y el propano necesitan más de cien platos y torres de noventa metros.`]},
{t:'Membranas y sólidos con huecos',p:[
r`En una **membrana**, el flujo es $J=\frac{P}{\ell}\,\Delta p$. Cuanto más permeable, menos selectiva: es el límite de **Robeson**. En ósmosis inversa, $J=A(\Delta P-\Delta\pi)$: la presión tiene que ganar a la osmótica, y la sal que se acumula junto a la membrana lo complica. Además hay que filtrar antes muy bien: las algas y la cal la ciegan en semanas. Y la salmuera que sobra, el doble de salada que el mar, se diluye y se devuelve con difusores para no dañar las praderas marinas.`,
r`En la **adsorción por cambio de presión** dos torres con zeolita se turnan: una retiene el nitrógeno a presión mientras la otra se vacía. Es lo que hay dentro del concentrador de oxígeno de un enfermo. Las redes metal-orgánicas (**MOF**) tienen hasta $7000\ud{m^2}$ por gramo y huecos a medida; valieron el Nobel de Química de 2025.`]},
{t:'Cristalizar',p:[
r`Un cristal rechaza lo que no encaja, así que sale purísimo en un solo paso. Azúcar, sal y casi todos los medicamentos acaban así. Un mismo medicamento puede cristalizar de varias formas (**polimorfos**) que se disuelven a distinta velocidad, así que hay que vigilar cuál sale. Hay que enfriar despacio y sembrar: con mucha **sobresaturación** aparecen miles de cristales minúsculos que atrapan suciedad y no se filtran.`]}]},
formulas:[
{n:'Trabajo mínimo',f:r`W_{min}=-RT\sum x_i\ln x_i`,d:'Por mol de mezcla ideal.'},
{n:'Fenske',f:r`N_{min}=\frac{\ln\left[\frac{x_D(1-x_B)}{(1-x_D)x_B}\right]}{\ln\alpha}`,d:'Etapas ideales con reflujo total.'},
{n:'Extracciones sucesivas',f:r`\frac{q_n}{q_0}=\left(\frac{V_a}{V_a+KV_o}\right)^n`,d:'Lo que queda sin extraer.'},
{n:'Ósmosis inversa',f:r`J=A(\Delta P-\Delta\pi)`,d:'El agua pasa solo si la presión supera a la osmótica.'}],
ejemplo:{t:'Benceno y tolueno',p:[
r`Se quiere un $98\ud{\%}$ de benceno arriba y un $2\ud{\%}$ abajo, con $\alpha=2,4$. Entran $100\ud{kmol/h}$ a partes iguales. ¿Cuánto sale por cada lado? ¿Cuántas etapas ideales como mínimo?`,
{pasos:[
['Balance',r`$50=0,98D+0,02(100-D)$: $D=\frac{48}{0,96}=50\ud{kmol/h}$.`],
['Factor total',r`$\frac{0,98}{0,02}\cdot\frac{0,98}{0,02}=2401$.`],
['Fenske',r`$\frac{\ln2401}{\ln2,4}=\frac{7,784}{0,8755}=8,9$.`],
['Columna real',r`Unas $18$ ideales; con platos del $70\ud{\%}$, unas $26$.`]]}],
fin:[r`Pedir $99,9$ en los dos lados sube el mínimo a $15,8$. La pureza cuesta: cada nueve más añade unas $2,6$ etapas por lado.`],
comprueba:[['ln(0.98/0.02*0.98/0.02)/ln(2.4)',8.89,''],['ln(999*999)/ln(2.4)',15.78,'']]},
ejercicios:[
{nivel:'base',p:r`Con $K=4$, se extraen $100\ud{mL}$ de agua con $100\ud{mL}$ de disolvente. ¿Qué % queda en el agua?`,calc:'100*100/(100+4*100)',r:20,u:'',pista:r`$\frac{V_a}{V_a+KV_o}$.`,sol:r`$\frac{100}{500}=20\ud{\%}$.`},
{nivel:'base',p:r`¿Y si se usan dos veces $50\ud{mL}$?`,calc:'100*(100/(100+4*50))^2',r:11.1,u:'',pista:'Eleva al cuadrado.',sol:r`$\left(\frac13\right)^2=11,1\ud{\%}$.`},
{nivel:'intermedio',p:r`Con $\alpha=2,5$ y un líquido con $0,40$ de volátil, ¿cuánto hay en el vapor?`,calc:'2.5*0.40/(1+1.5*0.40)',r:.625,u:'',pista:'Curva de equilibrio.',sol:r`$\frac{1,0}{1,6}=0,625$.`},
{nivel:'intermedio',p:r`Una membrana tiene $A=1,2\ud{L/(m^2\,h\,bar)}$. Con $60\ud{bar}$ y una osmótica de $35$, ¿cuántos litros da cada $\ud{m^2}$ por hora?`,calc:'1.2*(60-35)',r:30,u:'',pista:r`$A(\Delta P-\Delta\pi)$.`,sol:r`$1,2\cdot25=30$ litros por metro cuadrado y hora.`},
{nivel:'carrera',p:r`¿Cuánta energía mínima, en kJ, cuesta separar un mol de aire ($79$ y $21\ud{\%}$) a $298\ud{K}$?`,calc:'-8.314*298*(0.79*ln(0.79)+0.21*ln(0.21))/1000',r:1.27,u:'',pista:r`$-RT\sum x\ln x$.`,sol:r`$2478\cdot0,514=1273\ud{J}$: $1,27\ud{kJ}$.`},
{nivel:'carrera',p:r`¿Cuántas etapas mínimas pide una mezcla con $\alpha=1,15$ para pasar de un $1$ a un $99\ud{\%}$?`,calc:'ln(99*99)/ln(1.15)',r:65.8,u:'',pista:'Fenske.',sol:r`$\frac{9,190}{0,1398}=65,8$.`}],
errores:[
['Gastar todo el disolvente de una vez','Repartido en varias extracciones saca más.'],
['Creer que más platos rompen un azeótropo','La curva toca la diagonal: hay que cambiar de método o de presión.'],
['Enfriar de golpe para cristalizar','Salen cristales finos y sucios, que además tapan el filtro y retienen disolvente. Hay que volver a disolverlos todos y empezar otra vez, más despacio y con una siembra.']],
test:[
['base','La destilación aprovecha la diferencia de…',['color','tamaño','volatilidad'],2,'Lo volátil sube.'],
['base','Separar cuesta energía porque…',['mezclar aumenta la entropía','hay rozamiento en las tuberías','las moléculas pesan'],0,'Hay que deshacer ese aumento.'],
['base','Hacer té es un ejemplo de…',['destilación fraccionada','extracción','adsorción'],1,'El agua disuelve lo que le gusta.'],
['intermedio','Aumentar el reflujo permite…',['usar menos platos','gastar menos energía','romper el azeótropo'],0,'A cambio de hervir más.'],
['intermedio','Tres extracciones pequeñas frente a una grande con el mismo volumen…',['extraen menos','extraen igual','extraen más'],2,'Como aclarar la ropa.'],
['intermedio','Una mezcla con α cercana a 1 es…',['muy fácil de destilar','muy difícil de destilar','imposible de enfriar'],1,'Hacen falta muchas etapas.'],
['carrera','En ósmosis inversa, el agua pasa si la presión…',['supera a la osmótica','es de un bar','es menor que la osmótica'],0,r`$\Delta P-\Delta\pi>0$.`],
['carrera','La ecuación de Fenske supone reflujo…',['mínimo','nulo','total'],2,'Por eso da las etapas mínimas.'],
['carrera','En las membranas de gases, más permeabilidad suele ir con…',['más selectividad','menos selectividad','más temperatura'],1,'Límite de Robeson.']],
resumen:['Separar exige energía; hay un mínimo que fija la entropía.','Cada técnica explota una diferencia y la repite.','Reflujo y platos se compensan.','Membranas, adsorción y cristalización evitan hervir.'],
fuentes:[['Wikipedia · Destilación fraccionada',wiki('Destilación fraccionada')],['Wikipedia · Extracción líquido-líquido',wiki('Extracción líquido-líquido')],['Wikipedia · Ósmosis inversa',wiki('Ósmosis inversa')],['Wikipedia · Cristalización',wiki('Cristalización')]]
})

ampliar('Q13.08',{
minutos:55,
pregunta:'¿Qué química hay detrás del pan, de una batería y de la gasolina?',
clave:r`Tres procesos gigantes. El **amoniaco** saca nitrógeno del aire y lo convierte en abono: la mitad de las personas comemos gracias a él. El **ácido sulfúrico**, el producto más fabricado, sirve para hacer abonos, metales y baterías. El **refino** parte el petróleo en combustibles y en las piezas de los plásticos. En los tres se repite la misma pelea: velocidad contra equilibrio.`,
objetivos:['Explicar las condiciones de la síntesis de amoniaco.','Seguir las etapas del ácido sulfúrico.','Distinguir destilación, craqueo y reformado.','Calcular consumos y emisiones.'],
requiere:['Q13.06','Q13.07','Q07.02','Q09.04'],
abre:['Q13.09','Q13.11'],
matematicas:[
{t:'Cuentas con toneladas',p:[
r`Un megamol es un millón de moles. Entre toneladas y megamoles las masas molares valen igual: $17\ud{t}$ de NH_{3} son $1\ud{Mmol}$. Así una ecuación ajustada se lee directamente en toneladas: $28$ de N_{2} con $6$ de H_{2} dan $34$ de NH_{3}.`]}],
niveles:{
base:[
{t:'Pan del aire',p:[
r`El aire es casi todo nitrógeno, pero las plantas no pueden usarlo: su triple enlace es durísimo ([[Q09.04]]). Fritz Haber lo unió a hidrógeno en 1909 y Carl Bosch lo llevó a una fábrica en 1913:`,
{f:r`\mathrm{N_2+3\,H_2\rightleftharpoons 2\,NH_3}\qquad\Delta H^\circ=-92\ud{kJ}`},
r`Hoy se hacen unos $180$ millones de toneladas al año. Cerca de la mitad del nitrógeno de tus proteínas ha pasado por una de esas fábricas.`]},
{t:'El ácido y el petróleo',p:[
r`El **ácido sulfúrico** sale de quemar azufre, que sobra al limpiar el petróleo. Se hacen más de $250$ millones de toneladas al año. Más de la mitad se usa para convertir roca fosfórica en abono soluble.`,
r`El **petróleo** es una mezcla de miles de hidrocarburos. En una torre se separa por ebullición:`,
{tabla:{cab:['Fracción','Carbonos','Hierve a (°C)'],filas:[['Gases','1 a 4','Menos de 30'],['Gasolina y nafta','5 a 12','30 a 200'],['Queroseno','10 a 16','150 a 275'],['Gasóleo','14 a 20','200 a 350'],['Fuelóleo y asfalto','Más de 20','Más de 350']]}}]}],
intermedio:[
{t:'Amoniaco: la pelea',p:[
r`La reacción suelta calor y pasa de cuatro moles de gas a dos. Le Châtelier pide **frío y presión**. Pero en frío no se mueve. El arreglo: un catalizador de hierro, de $400$ a $500$ °C y de $100$ a $250$ atmósferas. En cada vuelta reacciona solo un $15$ o $20\ud{\%}$. El amoniaco se licúa enfriando y el resto **vuelve** ([[Q13.05]]).`,
r`El hidrógeno sale del gas natural: CH_{4} + H_{2}O ⟶ CO + 3 H_{2}, a $850$ °C, y luego CO + H_{2}O ⟶ CO_{2} + H_{2}. Ahí está casi todo el CO_{2}: unas $1,8$ toneladas por cada una de amoniaco, más del $1\ud{\%}$ del mundial. Con agua y electricidad limpia se evitaría.`]},
{t:'Sulfúrico en cuatro pasos',p:[
{pasos:[
['Quemar','S + O_{2} ⟶ SO_{2}.'],
['Oxidar','2 SO_{2} + O_{2} ⇌ 2 SO_{3}, con V_{2}O_{5} a unos 430 °C. Da calor.'],
['Absorber','El SO_{3} se disuelve en sulfúrico del 98 %, no en agua: con agua formaría una niebla imposible de atrapar.'],
['Diluir','Se añade agua poco a poco.']]},
r`Como la oxidación calienta el gas y eso baja el equilibrio, se hace en cuatro lechos con enfriamiento entre medias. Entre el tercero y el cuarto se retira el SO_{3} (**doble absorción**): la conversión pasa del $98$ al $99,7\ud{\%}$ y se emite diez veces menos SO_{2}. El calor sobrante da electricidad: la planta vende energía.`]}],
carrera:[
{t:'El catalizador de hierro',p:[
r`El paso lento es romper el N_{2} en la superficie ([[Q06.09]]). Gerhard Ertl lo siguió átomo a átomo y recibió el Nobel de 2007. El hierro está en mitad del **volcán**: se une al nitrógeno lo bastante para romperlo y no tanto como para no soltarlo. El potasio le da electrones y ayuda; la alúmina impide que los granos se peguen; el azufre y el CO lo envenenan. El rutenio va mejor a baja presión, pero es muy caro.`,
r`La temperatura óptima baja conforme hay más amoniaco. En el diagrama de conversión y temperatura se sigue una línea quebrada que nunca toca el equilibrio. El mínimo teórico con gas natural es de unos $20\ud{GJ/t}$; las mejores plantas gastan $28$. Las de 1950, más de $60$.`]},
{t:'Del amoniaco al ácido nítrico',p:[
r`**Ostwald**: el amoniaco se quema sobre una malla de platino y rodio a $850$ °C y da NO en un milisegundo: 4 NH_{3} + 5 O_{2} ⟶ 4 NO + 6 H_{2}O. Con más tiempo daría N_{2}, que es lo estable: aquí manda la **cinética**. Luego se oxida a NO_{2} y se absorbe en agua. El N_{2}O que se escapa calienta unas $270$ veces más que el CO_{2}, y se destruye con otro catalizador.`]},
{t:'Refino: cambiar moléculas',p:[
{tabla:{cab:['Proceso','Qué hace','Catalizador'],filas:[['Craqueo catalítico','Parte cadenas largas por carbocationes','Zeolita, a 520 °C y pocos segundos'],['Hidrocraqueo','Parte y añade H₂','Metal y ácido'],['Reformado','Endereza en anillos aromáticos; da H₂','Platino con renio'],['Alquilación','Une trozos pequeños ramificados','Ácido fuerte'],['Hidrodesulfuración','Saca el azufre como H₂S','Cobalto y molibdeno'],['Craqueo con vapor','Da etileno y propileno','Ninguno; 850 °C']]}},
r`El **octano** mide lo que aguanta una gasolina antes de explotar sola al comprimirla: las cadenas rectas, mal; las ramificadas y los aromáticos, bien. El isooctano vale $100$ y el heptano, $0$. Antes se arreglaba con tetraetilo de plomo, que llenó de plomo el aire de las ciudades durante décadas. El último país dejó de venderlo para coches en 2021.`,
r`En el craqueo catalítico, el catalizador se cubre de carbón en segundos. Pasa a otro recipiente donde ese carbón **se quema**, y vuelve caliente: su propio veneno da el calor que necesita la reacción.`]},
{t:'Todo está enlazado',p:[
r`El azufre del petróleo hace sulfúrico; el sulfúrico, abono fosfatado; el reformado da hidrógeno para quitar azufre. El CO_{2} del amoniaco se vende para hacer urea o refrescos. Por eso las fábricas se agrupan en polos, unidas por tuberías.`]}]},
formulas:[
{n:'Síntesis de amoniaco',f:r`\mathrm{N_2+3H_2\rightleftharpoons2NH_3}`,d:r`$-92\ud{kJ}$; de $400$ a $500$ °C y de $100$ a $250\ud{atm}$.`},
{n:'Oxidación del SO₂',f:r`\mathrm{2SO_2+O_2\rightleftharpoons2SO_3}`,d:r`$-198\ud{kJ}$; $\mathrm{V_2O_5}$.`},
{n:'Reformado con vapor',f:r`\mathrm{CH_4+2H_2O\longrightarrow CO_2+4H_2}`,d:r`Suma de dos pasos: $+165\ud{kJ}$.`},
{n:'Oxidación del amoniaco',f:r`\mathrm{4NH_3+5O_2\longrightarrow4NO+6H_2O}`,d:'Sobre platino y rodio.'}],
ejemplo:{t:'Gas y CO₂ para una tonelada de amoniaco',p:[
r`¿Cuánto hidrógeno, cuánto metano como materia prima y cuánto CO_{2} supone fabricar $1,00\ud{t}$ de NH_{3}? No cuentes el combustible.`,
{pasos:[
['Moles de amoniaco',r`$\frac{1000\ud{kg}}{17,03}=58,7\ud{kmol}$.`],
['Hidrógeno',r`$\frac32\cdot58,7=88,1\ud{kmol}$: $178\ud{kg}$.`],
['Metano',r`Cada CH_{4} da $4$ H_{2}: $22,0\ud{kmol}$, $353\ud{kg}$.`],
['CO₂',r`$22,0\cdot44,01=969\ud{kg}$.`]]}],
fin:[r`Con el combustible de los hornos se llega a las $1,8$ toneladas de una planta media. El hidrógeno por electrólisis pediría unos $178\cdot50=8900\ud{kWh}$: lo que gastan dos o tres hogares en un año.`],
comprueba:[['1000/17.03*1.5*2.016',177.6,''],['1000/17.03*1.5/4*44.01',969,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántas toneladas de NH_{3} salen, como mucho, de $28\ud{t}$ de N_{2} con hidrógeno de sobra?`,calc:'28/28*2*17',r:34,u:'',pista:'Uno da dos.',sol:r`$1\ud{Mmol}$ de N_{2} da $2$: $34\ud{t}$.`},
{nivel:'base',p:r`¿Cuántas toneladas de H_{2}SO_{4} ($98\ud{g/mol}$) salen de $16\ud{t}$ de azufre ($32$)?`,calc:'16/32*98',r:49,u:'',pista:'Un S da un ácido.',sol:r`$0,5\cdot98=49\ud{t}$.`},
{nivel:'intermedio',p:r`Una planta de $2000\ud{t}$ diarias de H_{2}SO_{4} convierte el $99,7\ud{\%}$ del SO_{2}. ¿Cuántas toneladas de SO_{2} emite al día?`,calc:'2000/98.08*64.07*0.003/0.997',r:3.93,u:'',pista:'El 0,3 % de lo que entró.',sol:r`$20,39\ud{Mmol}\cdot\frac{0,003}{0,997}\cdot64,07=3,93\ud{t}$.`},
{nivel:'intermedio',p:r`Una gasolina lleva un $85\ud{\%}$ en volumen de isooctano y el resto, heptano. Según la definición, ¿qué octanaje tiene?`,calc:'0.85*100',r:85,u:'',pista:'El isooctano vale 100 y el heptano, 0.',sol:r`Por definición, $85$.`},
{nivel:'carrera',p:r`En la síntesis entran $100\ud{mol}$ (1 de N_{2} por 3 de H_{2}) y sale un gas con un $18\ud{\%}$ de NH_{3}. ¿Qué conversión de N_{2} hubo, en %?`,calc:'100*(0.18*100/(2*(1+0.18)))/25',r:30.5,u:'',pista:r`El total de moles es $100-2\xi$.`,sol:r`$\frac{2\xi}{100-2\xi}=0,18$: $\xi=\frac{18}{2,36}=7,63$; $\frac{7,63}{25}=30,5\ud{\%}$.`},
{nivel:'carrera',p:r`Si $K_p=1,6\cdot10^{-4}\ud{atm^{-2}}$ a $400$ °C, con $y=0,25$ de NH_{3}, $0,1875$ de N_{2} y $0,5625$ de H_{2}, ¿a qué presión, en atm, hay equilibrio?`,calc:'sqrt(0.25^2/(0.1875*0.5625^3*1.6e-4))',r:108,u:'',pista:r`$K_p=\frac{y_{NH_3}^2}{y_{N_2}y_{H_2}^3P^2}$.`,sol:r`$P=\sqrt{\frac{0,0625}{0,1875\cdot0,1780\cdot1,6\cdot10^{-4}}}=108\ud{atm}$.`}],
errores:[
['Pensar que se trabaja en caliente para tener más amoniaco','En caliente hay menos en el equilibrio, pero llega antes.'],
['Absorber el SO₃ en agua','Forma una niebla de ácido que se escapa por la chimenea.'],
['Confundir destilar con craquear','Destilar separa lo que hay; craquear rompe moléculas.']],
test:[
['base','La síntesis de amoniaco sirve sobre todo para hacer…',['plásticos','abonos','baterías'],1,'Nitrógeno para las plantas.'],
['base','En la torre de destilación del petróleo, los gases salen…',['por arriba','por abajo','por el centro'],0,'Son los más volátiles.'],
['base','El ácido sulfúrico se fabrica a partir de…',['cloro','nitrógeno','azufre'],2,'Que sobra al limpiar petróleo.'],
['intermedio','La presión alta favorece el amoniaco porque…',['calienta el gas y lo acelera','el producto tiene menos moles','disuelve el hierro'],1,'De cuatro moles a dos.'],
['intermedio','Entre los lechos de V₂O₅ se enfría el gas para…',['recuperar el equilibrio','apagar el catalizador','licuar el oxígeno'],0,'La reacción da calor.'],
['intermedio','El CO₂ de una planta de amoniaco viene sobre todo de…',['quemar el nitrógeno','el catalizador','hacer el hidrógeno'],2,'Del gas natural.'],
['carrera','El paso lento sobre el hierro es…',['soltar el amoniaco ya formado','disolver el hidrógeno','romper el N₂'],2,'Triple enlace.'],
['carrera','En la oxidación del amoniaco se usan milisegundos porque…',['el producto estable es N₂','el platino se fundiría después','el NO es sólido'],0,'Se corta antes de llegar.'],
['carrera','El carbón depositado en el craqueo catalítico se…',['vende como grafito','quema y da calor','disuelve en agua caliente'],1,'Y el catalizador vuelve caliente.']],
resumen:['Amoniaco: velocidad contra equilibrio, y recirculación.','Sulfúrico: cuatro lechos, enfriar entre medias y doble absorción.','El refino separa y luego transforma moléculas.','Las plantas comparten calor y productos.'],
fuentes:[['Wikipedia · Proceso de Haber',wiki('Proceso de Haber')],['Wikipedia · Ácido sulfúrico',wiki('Ácido sulfúrico')],['Wikipedia · Refinación del petróleo',wiki('Refinación del petróleo')],['Wikipedia · Craqueo',wiki('Craqueo')]]
})

ampliar('Q13.09',{
minutos:55,
pregunta:'¿Por qué el ozono es bueno arriba y malo abajo?',
clave:r`Es la misma molécula en dos sitios. A $25\ud{km}$ absorbe la luz ultravioleta que nos quemaría. A la altura de la nariz irrita los pulmones y quema las hojas. La química del aire la hacen el **sol** y unas pocas sustancias en cantidades ridículas: partes por millón, y a veces por billón. Por eso podemos estropearla, y también arreglarla.`,
objetivos:['Explicar cómo se forma y se destruye el ozono.','Describir el esmog y la lluvia ácida.','Calcular tiempos de vida y concentraciones.','Entender el efecto invernadero con números.'],
requiere:['Q06.04','Q06.10','Q04.02','Q11.05'],
abre:['Q13.10','Q13.11'],
matematicas:[
{t:'Estado estacionario y tiempo de vida',p:[
r`Si algo se emite a un ritmo $E$ y desaparece en proporción a lo que hay, $\frac{dm}{dt}=E-\frac m\tau$. Se estabiliza en $m=E\tau$. Es una bañera con el desagüe abierto. Con $600\ud{Mt}$ de metano al año y una vida de $9$ años: $5400\ud{Mt}$ en el aire.`]},
{t:'Partes por millón',p:[
r`En gases, ppm son moléculas por millón de moléculas. Para pasar a $\ud{\mu g/m^3}$ a $25$ °C y $1\ud{atm}$, donde un mol ocupa $24,5\ud{L}$: ppb por masa molar entre $24,5$. Ozono: $60\cdot\frac{48}{24,5}=118$.`]}],
niveles:{
base:[
{t:'Qué hay en el aire',p:[
{tabla:{cab:['Gas','Cantidad','Cuánto dura'],filas:[['Nitrógeno','78,1 %','Millones de años'],['Oxígeno','20,9 %','Miles de años'],['Argón','0,93 %','Para siempre'],['Vapor de agua','0 a 4 %','Unos 9 días'],['CO₂','Unas 425 ppm y subiendo','Siglos'],['Metano','1,9 ppm','Unos 9 años'],['Ozono, junto al suelo','20 a 100 ppb','Semanas']]}},
r`Lo que dura más de un año se reparte por todo el planeta. Lo que dura días se queda en la región. Por eso da igual dónde se emita el CO_{2}, y no da igual dónde se emita el humo.`]},
{t:'Tres problemas que no son el mismo',p:[
{lista:['**Agujero de ozono**: falta filtro para el ultravioleta. Lo causan gases con cloro y bromo.','**Calentamiento**: sobran gases que retienen calor. CO_{2}, metano, N_{2}O.','**Mala calidad del aire**: partículas, NO_{2} y ozono a la altura de la calle.']},
r`Se confunden mucho. El agujero de ozono no es la causa del calentamiento.`]}],
intermedio:[
{t:'La capa de ozono',p:[
r`Sydney **Chapman** lo explicó en 1930 con cuatro pasos:`,
{f:r`\begin{aligned}\mathrm{O_2}&\xrightarrow{h\nu}\mathrm{2\,O}&\qquad\mathrm{O+O_2}&\to\mathrm{O_3}\\\mathrm{O_3}&\xrightarrow{h\nu}\mathrm{O_2+O}&\mathrm{O+O_3}&\to\mathrm{2\,O_2}\end{aligned}`},
r`El ozono se hace y se deshace sin parar, y cada vez se queda con un fotón dañino. La cuenta daba el doble de lo que se medía: faltaba un ladrón. Son **ciclos catalíticos**:`,
{f:r`\begin{aligned}\mathrm{Cl+O_3}&\to\mathrm{ClO+O_2}\\\mathrm{ClO+O}&\to\mathrm{Cl+O_2}\end{aligned}`},
r`El cloro sale como entró y vuelve a empezar: miles de veces. Mario Molina y Sherwood Rowland avisaron en 1974 de que los **CFC** de neveras y aerosoles lo llevaban hasta allí arriba. Con Paul Crutzen, recibieron el Nobel de 1995. El **Protocolo de Montreal** los prohibió desde 1987 y la capa se está recuperando: es el mejor ejemplo de que se puede.`]},
{t:'El esmog del verano',p:[
r`Los coches emiten NO, que pasa a NO_{2}, marrón. El sol lo rompe y el oxígeno suelto hace ozono. El NO lo deshace, y quedaría en tablas. Pero los vapores de disolventes, gasolina y árboles gastan el NO por otro camino, y el ozono se acumula. El pico llega por la **tarde** y a menudo **fuera** de la ciudad, porque en el centro el NO fresco se lo come.`]},
{t:'Lluvia ácida',p:[
r`La lluvia limpia ya es algo ácida, pH $5,6$, por el CO_{2}. El SO_{2} del carbón y los NO_{x} forman sulfúrico y nítrico y la bajan a $4$. Lagos sin peces, bosques enfermos y estatuas de mármol comidas. En Europa, quitar el azufre a los combustibles ha reducido las emisiones de SO_{2} más de un $90\ud{\%}$ desde 1980.`]}],
carrera:[
{t:'El detergente del aire',p:[
r`El radical **OH** limpia la atmósfera. Nace cuando la luz rompe el ozono y el átomo O excitado choca con agua. Hay uno por cada diez billones de moléculas y vive un segundo, pero ataca a casi todo: metano, CO, disolventes. El tiempo de vida de una sustancia es $\tau=\frac{1}{k[\mathrm{OH}]}$. Con $[\mathrm{OH}]=10^6$ por centímetro cúbico: isopreno, hora y media; CO, dos meses; metano, nueve años; CFC, no reacciona, y por eso sube.`]},
{t:'El agujero de la Antártida',p:[
r`Joseph Farman y sus compañeros lo anunciaron en 1985. ¿Por qué allí? En el invierno, el aire queda encerrado en un remolino a $-80$ °C. Se forman **nubes** de hielo y ácido nítrico. En su superficie, formas tranquilas del cloro (HCl y ClONO_{2}) se convierten en Cl_{2}. Cuando vuelve el sol, en septiembre, se rompe de golpe. Como apenas hay átomos de O, manda otro ciclo, el del dímero ClOOCl, que va con el **cuadrado** de ClO. En unas semanas se pierde más de la mitad del ozono.`]},
{t:'Efecto invernadero con números',p:[
r`La Tierra absorbe $240\ud{W/m^2}$ y debe devolver lo mismo. Con $\sigma T^4$ saldrían $255\ud{K}$: $-18$ °C. La media real es de unos $15$ °C. Los $33$ grados de diferencia los ponen el vapor de agua, las nubes y el CO_{2}, que absorben infrarrojo ([[Q11.05]]) y emiten desde más arriba, donde hace más frío.`,
r`La banda del CO_{2} en $15\ud{\mu m}$ ya está saturada en el centro. Al añadir más, crecen los **bordes**, y el efecto va con el logaritmo:`,
{f:r`\Delta F=5,35\,\ln\frac{C}{C_0}\ \ud{W/m^2}`},
r`Doblar el CO_{2} suma $3,7\ud{W/m^2}$. Con las respuestas del vapor de agua, el hielo y las nubes, el calentamiento más probable es de unos $3$ grados, entre $2,5$ y $4$. El metano absorbe donde hay ventana libre: kilo por kilo, unas $28$ veces más en cien años. ¿Cómo se sabe que el carbono nuevo es nuestro? Lleva menos ^{13}C y nada de ^{14}C, y el oxígeno baja a la vez.`]},
{t:'Partículas',p:[
r`Las **PM2,5** miden menos de $2,5\ud{\mu m}$ y llegan al fondo del pulmón. La mayoría no salen del tubo: se **forman** en el aire, como el nitrato de amonio con el amoniaco del campo y los NO_{x} de la ciudad. Son el contaminante que más vidas quita. A la vez, las de sulfato reflejan luz y enfrían un poco: al limpiarlas se descubre calentamiento que estaba tapado.`]}]},
formulas:[
{n:'Cantidad en equilibrio',f:r`m=E\,\tau`,d:r`$E$: emisión por año; $\tau$: tiempo de vida.`},
{n:'Vida frente al OH',f:r`\tau=\frac{1}{k\,[\mathrm{OH}]}`,d:'El radical que limpia el aire.'},
{n:'Forzamiento del CO₂',f:r`\Delta F=5,35\ln\frac{C}{C_0}`,d:r`En $\ud{W/m^2}$.`},
{n:'Temperatura sin invernadero',f:r`T=\left(\frac{S(1-a)}{4\sigma}\right)^{1/4}`,d:r`$S=1361\ud{W/m^2}$; $a=0,30$.`}],
ejemplo:{t:'De 280 a 425 ppm',p:[
r`Calcula la temperatura de la Tierra sin gases de invernadero. Después, el forzamiento del CO_{2} al pasar de $280$ a $425\ud{ppm}$ y el calentamiento final, con $0,8$ grados por $\ud{W/m^2}$.`,
{pasos:[
['Energía absorbida',r`$\frac{1361\cdot0,70}{4}=238\ud{W/m^2}$.`],
['Temperatura',r`$\left(\frac{238}{5,67\cdot10^{-8}}\right)^{1/4}=255\ud{K}$.`],
['Forzamiento',r`$5,35\ln1,518=2,23\ud{W/m^2}$.`],
['Calentamiento',r`$0,8\cdot2,23=1,8$ grados a la larga.`]]}],
fin:[r`Aún no se ha llegado a esa cifra, porque los océanos tardan décadas en calentarse y los aerosoles tapan una parte. Con metano y los demás gases, el forzamiento es mayor.`],
comprueba:[['(1361*0.70/4/5.67e-8)^0.25',254.6,''],['5.35*ln(425/280)',2.232,'']]},
ejercicios:[
{nivel:'base',p:r`El aire tiene $425\ud{ppm}$ de CO_{2}. ¿Cuántas moléculas de CO_{2} hay en $10\,000$ de aire?`,calc:'425e-6*10000',r:4.25,u:'',pista:'Por millón.',sol:r`$4,25$ de cada diez mil.`},
{nivel:'base',p:r`Se emiten $40\ud{t}$ al día de un gas que dura $5$ días. ¿Cuántas toneladas hay en el aire?`,calc:'40*5',r:200,u:'',pista:r`$m=E\tau$.`,sol:r`$40\cdot5=200\ud{t}$.`},
{nivel:'intermedio',p:r`¿Cuántos $\ud{\mu g/m^3}$ son $21\ud{ppb}$ de NO_{2} ($46\ud{g/mol}$) a $25$ °C?`,calc:'21*46/24.5',r:39.4,u:'',pista:r`Por $M$ y entre $24,5$.`,sol:r`$\frac{966}{24,5}=39,4\ud{\mu g/m^3}$.`},
{nivel:'intermedio',p:r`El enlace O–O del ozono pide $105\ud{kJ/mol}$. ¿Qué longitud de onda máxima, en nm, lo rompe? ($N_Ahc=0,1196\ud{J\,m/mol}$.)`,calc:'0.1196/105000*1e9',r:1139,u:'',pista:r`$\lambda=\frac{N_Ahc}{E}$.`,sol:r`$\frac{0,1196}{105\,000}=1,139\cdot10^{-6}\ud{m}$: $1139\ud{nm}$. El enlace es débil; pero para dar el O excitado hace falta ultravioleta.`},
{nivel:'carrera',p:r`El CO reacciona con OH con $k=2,4\cdot10^{-13}\ud{cm^3/s}$. Con $10^6$ OH por $\ud{cm^3}$, ¿cuántos días dura?`,calc:'1/(2.4e-13*1e6)/86400',r:48.2,u:'',pista:r`$\frac{1}{k[OH]}$.`,sol:r`$4,17\cdot10^6\ud{s}=48,2$ días.`},
{nivel:'carrera',p:r`¿Qué forzamiento, en $\ud{W/m^2}$, da pasar de $280$ a $560\ud{ppm}$?`,calc:'5.35*ln(2)',r:3.71,u:'',pista:'Doblar.',sol:r`$5,35\cdot0,693=3,71\ud{W/m^2}$.`}],
errores:[
['Mezclar agujero de ozono y cambio climático','Son gases, alturas y mecanismos distintos.'],
['Creer que más NOₓ siempre da más ozono','En el centro de la ciudad, el NO lo destruye.'],
['Pensar que 425 ppm es demasiado poco para importar','El nitrógeno y el oxígeno no absorben infrarrojo: cuentan los que sí.']],
test:[
['base','El ozono de la estratosfera nos protege de…',['la luz ultravioleta','el calor','los meteoritos'],0,'La absorbe.'],
['base','El principal componente del aire es…',['el oxígeno','el CO₂','el nitrógeno'],2,'El 78 %.'],
['base','La lluvia ácida la causan sobre todo…',['los CFC de las neveras antiguas','los óxidos de azufre y nitrógeno','el metano'],1,'Dan sulfúrico y nítrico.'],
['intermedio','Un átomo de cloro destruye miles de moléculas de ozono porque…',['es muy pesado','se regenera','se une al agua'],1,'Es un catalizador.'],
['intermedio','El ozono del esmog alcanza su máximo…',['por la tarde','de madrugada','cuando llueve'],0,'Necesita sol.'],
['intermedio','Los CFC llegan a la estratosfera porque…',['son más ligeros que el aire','los lanzan los aviones','nada los destruye abajo'],2,'Ni OH ni lluvia.'],
['carrera','El agujero de la Antártida necesita…',['mucho calor','vientos del norte','nubes de hielo en invierno'],2,'Activan el cloro.'],
['carrera','El efecto del CO₂ crece con el logaritmo porque…',['el gas se acaba disolviendo en el mar','la banda está casi saturada','el gas se licúa'],1,'Solo crecen los bordes.'],
['carrera','El radical OH es importante porque…',['oxida casi todo','es muy abundante','refleja la luz del sol'],0,'El detergente del aire.']],
resumen:['Unas pocas moléculas y el sol gobiernan la química del aire.','El cloro destruye ozono en ciclos; Montreal lo frenó.','NOₓ, vapores orgánicos y sol dan esmog.','El forzamiento del CO₂ va con el logaritmo de su concentración.'],
fuentes:[['Wikipedia · Capa de ozono',wiki('Capa de ozono')],['Wikipedia · Esmog fotoquímico',wiki('Esmog fotoquímico')],['Wikipedia · Efecto invernadero',wiki('Efecto invernadero')],['Wikipedia · Lluvia ácida',wiki('Lluvia ácida')]]
})

ampliar('Q13.10',{
minutos:55,
pregunta:'¿Qué hay que hacerle al agua de un río para poder beberla?',
clave:r`Quitarle tres cosas: lo que **flota** en ella, lo que está **vivo** y lo que está **disuelto** y sobra. Cada una pide su química: una sal de aluminio junta el barro, el cloro mata los microbios y el carbón atrapa moléculas. El suelo hace algo parecido gratis: sus arcillas tienen carga y guardan los iones que alimentan a las plantas.`,
objetivos:['Calcular dureza, alcalinidad y oxígeno disuelto.','Describir la potabilización y la depuración.','Explicar el cambio iónico del suelo.','Predecir la movilidad de un metal.'],
requiere:['Q07.06','Q07.10','Q08.09','Q11.03'],
abre:['Q13.11'],
matematicas:[
{t:'Equivalentes: contar cargas',p:[
r`En agua y suelos se cuentan **cargas**. Un mol de Ca^{2+} son dos equivalentes. $40,1\ud{mg/L}$ de Ca^{2+} es $1\ud{mmol/L}$ y $2\ud{meq/L}$. En un agua, los equivalentes de cationes y de aniones deben coincidir: si no cuadran en un $5\ud{\%}$, el análisis está mal.`]}],
niveles:{
base:[
{t:'Del río al grifo',p:[
{pasos:[
['Rejas','Quitan ramas y plásticos.'],
['Coagular y flocular','Una sal de aluminio o hierro junta el barro en copos.'],
['Decantar','Los copos caen.'],
['Filtrar','Arena, y a menudo carbón activo.'],
['Desinfectar','Ozono o luz ultravioleta, y un poco de cloro que dura hasta tu casa.']]},
r`El barro no se hunde solo porque sus granos tienen carga negativa y se repelen ([[Q04.11]]). El Al^{3+} la anula. La cloración del agua, desde hace poco más de un siglo, ha evitado más muertes que casi cualquier medicamento.`,r`Donde no hay red, sirve hervir el agua un minuto. También dejarla seis horas al sol en una botella de plástico transparente: la luz ultravioleta y el calor matan casi todo.`]},
{t:'Agua dura',p:[
r`Lleva calcio y magnesio. No daña la salud, pero deja cal en la cafetera y gasta jabón. Al calentarla:`,
{f:r`\mathrm{Ca(HCO_3)_2\longrightarrow CaCO_3\downarrow+CO_2+H_2O}`},
r`Es la misma reacción que hace las estalactitas, allí porque se escapa el CO_{2}. Un **descalcificador** cambia Ca^{2+} por Na^{+} en una resina, que se recarga con sal.`]},
{t:'Lo que respira un río',p:[
r`En agua a $20$ °C caben $9,1\ud{mg/L}$ de oxígeno. Si llega basura orgánica, las bacterias se la comen y gastan ese oxígeno. La **DBO** mide cuánto en cinco días. Agua residual de ciudad: unos $300\ud{mg/L}$. Sin depurar, el río se queda sin aire y los peces mueren.`]}],
intermedio:[
{t:'La depuradora',p:[
r`Hace lo mismo que el río, pero en horas y en un tanque. Tras rejas y decantación, se mete aire y millones de bacterias se comen la materia disuelta: son los **lodos activos**. Luego se posan, y una parte vuelve al tanque: otra recirculación ([[Q13.05]]). Los lodos sobrantes se fermentan sin aire y dan **metano**, que mueve la planta.`,
r`Falta quitar nitrógeno y fósforo. Si no, crecen algas, tapan la luz, mueren, se pudren y dejan el agua sin oxígeno: **eutrofización**. El nitrógeno se elimina en dos pasos: con aire, NH_{4}^{+} ⟶ NO_{3}^{−}; sin aire, NO_{3}^{−} ⟶ N_{2}. El fósforo se precipita con hierro. Cada vez más plantas lo recuperan como estruvita, un abono, porque las minas de fósforo son pocas.`]},
{t:'El suelo es una despensa con carga',p:[
r`Las arcillas y el humus tienen carga **negativa** y sujetan K^{+}, Ca^{2+}, Mg^{2+} y NH_{4}^{+}. Las raíces los cambian por H^{+}. La **capacidad de intercambio** se mide en centimoles de carga por kilo: $2$ en una arena, $20$ en un buen suelo, $200$ en el humus.`,
r`El nitrato es negativo y no se agarra: la lluvia lo arrastra al acuífero. De ahí que sobre abono en los pozos de muchas comarcas. En suelos ácidos, por debajo de pH $5,5$, se suelta Al^{3+}, que mata raíces. Se corrige con caliza molida. El humus hace algo más: pega los granos en terrones, con huecos grandes por donde entra el aire y pequeños que guardan el agua. Un suelo sin él se apelmaza y se lo lleva la lluvia.`]}],
carrera:[
{t:'El sistema del carbonato',p:[
r`Casi todo el pH de las aguas naturales lo decide el CO_{2}. Con $\mathrm{p}K_1=6,35$ y $\mathrm{p}K_2=10,33$, entre pH $7$ y $9$ manda el HCO_{3}^{−}. La **alcalinidad**, $[\mathrm{HCO_3^-}]+2[\mathrm{CO_3^{2-}}]+[\mathrm{OH^-}]-[\mathrm{H^+}]$, es la reserva que frena una acidificación. No cambia al entrar CO_{2}, pero el pH sí baja.`,
r`El mar se ha tragado una cuarta parte del CO_{2} que emitimos. Su pH ha pasado de $8,2$ a $8,1$: parece poco, y es un $25\ud{\%}$ más de H^{+}. Gasta carbonato, que necesitan corales y moluscos. Un agua disuelve o deposita cal según el **índice de Langelier**, $pH-pH_s$.`]},
{t:'El cloro y sus cuentas',p:[
r`Cl_{2} + H_{2}O ⟶ HOCl + H^{+} + Cl^{−}. El HOCl ($\mathrm{p}K_a=7,5$) desinfecta casi cien veces mejor que el OCl^{−}: por eso una piscina se mantiene cerca de pH $7,2$. Lo que cuenta es concentración por **tiempo** ($c\cdot t$). Con materia orgánica forma cloroformo y otros subproductos, que se vigilan. Así que primero se limpia y luego se clora.`]},
{t:'Metales: a veces atrapados, a veces sueltos',p:[
r`Lo decide la pareja **pH y potencial** ([[Q08.09]]). Con oxígeno, el hierro es óxido sólido y sujeta arsénico en su superficie. Si el subsuelo se queda sin oxígeno, las bacterias respiran hierro en vez de aire: Fe(III) pasa a Fe^{2+}, se disuelve y **suelta el arsénico**. Eso ocurre bajo el delta del Ganges, donde millones de personas beben de pozos contaminados sin que nadie haya vertido nada. El remedio barato usa la misma química al revés: airear el agua, dejar que caiga el óxido de hierro y filtrarlo.`,
r`Un contaminante viaja por un acuífero más despacio que el agua. El **factor de retardo** es $R=1+\frac{\rho_b}{\theta}K_d$, con $\rho_b$ la densidad del suelo, $\theta$ su porosidad y $K_d$ el reparto. Un nitrato, $R=1$; un plaguicida graso, cien.`]},
{t:'Lo que dura',p:[
r`Los **PFAS**, de sartenes, espumas de incendio y tejidos impermeables, tienen enlaces C–F que casi nada rompe. Están en el agua de medio mundo en nanogramos por litro. El carbón activo y las resinas los sacan del agua, pero luego hay que destruirlos a más de mil grados. Hacerlos en origen de otra manera sale más barato ([[Q13.11]]).`]}]},
formulas:[
{n:'Dureza',f:r`D=100,1\left([\mathrm{Ca^{2+}}]+[\mathrm{Mg^{2+}}]\right)`,d:r`En $\ud{mg/L}$ de CaCO₃, con milimoles por litro.`},
{n:'Decaimiento de la DBO',f:r`DBO_t=L_0\left(1-e^{-kt}\right)`,d:r`$k$ cerca de $0,23$ por día.`},
{n:'Fracción de HOCl',f:r`\alpha=\frac{1}{1+10^{pH-7,5}}`,d:'La forma que desinfecta.'},
{n:'Factor de retardo',f:r`R=1+\frac{\rho_b}{\theta}K_d`,d:'Cuántas veces más lento que el agua.'}],
ejemplo:{t:'La etiqueta de un agua mineral',p:[
r`Una botella indica Ca^{2+} $80,2\ud{mg/L}$, Mg^{2+} $24,3$, Na^{+} $23,0$, HCO_{3}^{−} $366$, SO_{4}^{2−} $28,8$ y Cl^{−} $17,7$. ¿Qué dureza tiene? ¿Cuadran las cargas?`,
{pasos:[
['Milimoles',r`Ca: $2,00$; Mg: $1,00$; Na: $1,00$.`],
['Dureza',r`$100,1\cdot3,00=300\ud{mg/L}$ de CaCO_{3}: dura.`],
['Cationes',r`$2\cdot2,00+2\cdot1,00+1,00=7,00\ud{meq/L}$.`],
['Aniones',r`$\frac{366}{61,0}+\frac{2\cdot28,8}{96,1}+\frac{17,7}{35,5}=6,00+0,60+0,50=7,10$.`],
['Error',r`$\frac{0,10}{14,1}=0,7\ud{\%}$: el análisis es bueno.`]]}],
fin:[r`En grados franceses, que usan muchos lavavajillas, son $30$: uno por cada $10\ud{mg/L}$.`],
comprueba:[['100.1*(80.2/40.08+24.3/24.31)',300.4,''],['366/61.02+2*28.8/96.06+17.7/35.45',7.097,'']]},
ejercicios:[
{nivel:'base',p:r`Un agua lleva $60,1\ud{mg/L}$ de Ca^{2+} ($40,08\ud{g/mol}$) y nada de Mg. ¿Qué dureza tiene, en mg/L de CaCO_{3}?`,calc:'60.1/40.08*100.1',r:150,u:'',pista:'Un calcio, un carbonato.',sol:r`$1,5\cdot100,1=150\ud{mg/L}$.`},
{nivel:'base',p:r`Un vertido de $50\ud{L/s}$ tiene una DBO de $300\ud{mg/L}$. ¿Cuántos kg de oxígeno gasta al día?`,calc:'50*300*86400/1e6',r:1296,u:'',pista:'Caudal por concentración por tiempo.',sol:r`$15\ud{g/s}\cdot86\,400=1296\ud{kg}$.`},
{nivel:'intermedio',p:r`¿Qué % del cloro está como HOCl a pH $7,2$?`,calc:'100/(1+exp((7.2-7.5)*ln(10)))',r:66.6,u:'',pista:r`$\frac{1}{1+10^{pH-7,5}}$.`,sol:r`$\frac{1}{1+0,501}=66,6\ud{\%}$.`},
{nivel:'intermedio',p:r`Un suelo tiene $15\ud{cmol_c/kg}$. ¿Cuántos gramos de K^{+} ($39,1\ud{g/mol}$) podría sujetar un kilo?`,calc:'0.15*39.1',r:5.87,u:'',pista:'Un potasio, una carga.',sol:r`$0,15\cdot39,1=5,87\ud{g}$.`},
{nivel:'carrera',p:r`Con $\rho_b=1,6\ud{kg/L}$, $\theta=0,32$ y $K_d=3,8\ud{L/kg}$, el agua avanza $40\ud{m}$ al año. ¿Cuántos metros avanza el contaminante?`,calc:'40/(1+1.6/0.32*3.8)',r:2,u:'',pista:r`$R=20$.`,sol:r`$\frac{40}{1+19}=2\ud{m}$ al año.`},
{nivel:'carrera',p:r`Si la DBO a cinco días es $200\ud{mg/L}$ y $k=0,23\ud{d^{-1}}$, ¿cuál es la total?`,calc:'200/(1-exp(-0.23*5))',r:293,u:'',pista:r`$L_0=\frac{DBO_5}{1-e^{-5k}}$.`,sol:r`$\frac{200}{0,683}=293\ud{mg/L}$.`}],
errores:[
['Pensar que el agua dura es mala para la salud','Es incómoda para las tuberías, no para ti.'],
['Creer que un agua transparente es potable','Ni los microbios ni el arsénico se ven.'],
['Echar cloro antes de filtrar','Se gasta con la materia orgánica y forma subproductos.']],
test:[
['base','El cloro se añade al agua para…',['quitar toda la cal','matar microbios','darle sabor'],1,'Y protege hasta el grifo.'],
['base','Un agua dura lleva mucho…',['calcio y magnesio','sodio','oxígeno'],0,'Los que dan cal.'],
['base','Un vertido orgánico mata peces porque…',['calienta el agua','la vuelve salada','agota el oxígeno'],2,'Se lo gastan las bacterias.'],
['intermedio','El nitrato llega fácil a los acuíferos porque…',['pesa poco y se evapora','el suelo no lo retiene','es un gas'],1,'Negativo, como las arcillas.'],
['intermedio','La eutrofización la causan sobre todo…',['nitrógeno y fósforo','hierro y cobre','sal común'],0,'Son abono para las algas.'],
['intermedio','Las sales de aluminio se usan para…',['desinfectar el agua del todo','ablandarla','juntar el barro en copos'],2,'Anulan su carga.'],
['carrera','Al subir el pH de una piscina a 8,2, el cloro desinfecta…',['peor','mejor','igual'],0,'Pasa a OCl⁻.'],
['carrera','El arsénico se libera en un acuífero cuando…',['entra mucho oxígeno del exterior','se reduce el óxido de hierro','baja la temperatura'],1,'Estaba pegado a ellos.'],
['carrera','Al entrar CO₂ en el mar, la alcalinidad…',['se dobla','baja mucho','no cambia'],2,'Cambia el pH, no la reserva de carga.']],
resumen:['Potabilizar es quitar lo que flota, lo vivo y lo disuelto.','Las bacterias limpian las aguas residuales si tienen aire.','El suelo guarda cationes y deja escapar nitrato.','pH y potencial deciden si un metal se mueve.'],
fuentes:[['Wikipedia · Agua potable',wiki('Agua potable')],['Wikipedia · Tratamiento de aguas residuales',wiki('Tratamiento de aguas residuales')],['Wikipedia · Agua dura',wiki('Agua dura')],['Wikipedia · Capacidad de intercambio catiónico',wiki('Capacidad de intercambio catiónico')]]
})

ampliar('Q13.11',{
minutos:50,
pregunta:'¿Cómo se trabaja con sustancias peligrosas sin hacerse daño?',
clave:r`Distinguiendo **peligro** de **riesgo**. El peligro es lo que la sustancia puede hacer; el riesgo, lo que es probable que haga según cuánta hay y cómo te llega. Un león es peligroso; detrás de un cristal, el riesgo es casi cero. Lo mejor es no tener león: cambiar la sustancia por otra. Eso es la **química sostenible**: diseñar para que el problema no exista.`,
objetivos:['Interpretar una curva de dosis y respuesta.','Leer una etiqueta y ordenar las medidas.','Calcular exposición y margen de seguridad.','Medir lo verde de un proceso.'],
requiere:['Q05.10','Q13.05'],
abre:[],
matematicas:[
{t:'La curva en S',p:[
r`La respuesta a una dosis suele ser $R=\frac{D^n}{D_{50}^n+D^n}$. Con $D=D_{50}$, la mitad. Dibujada con la dosis en escala logarítmica tiene forma de S. Con $n=2$ y $D=\frac{D_{50}}{3}$: $\frac{1}{9+1}=10\ud{\%}$.`]}],
niveles:{
base:[
{t:'La dosis hace el veneno',p:[
r`Lo dijo Paracelso hace quinientos años. El agua, en exceso, mata; el cianuro de una almendra amarga suelta no llega a hacer daño. Cuenta también la **vía** (respirar, tragar, tocar) y el **tiempo**: siete copas repartidas en la semana no hacen lo mismo que siete en una noche, aunque ninguna de las dos cosas sea sana.`,
r`«Natural» no quiere decir inofensivo ni «químico» quiere decir malo. La toxina más potente que se conoce la fabrica una bacteria.`]},
{t:'La etiqueta',p:[
{tabla:{cab:['Pictograma','Avisa de'],filas:[['Llama','Arde con facilidad'],['Llama sobre un círculo','Aviva el fuego'],['Líquido que corroe','Quema piel y metales'],['Calavera','Mata en poca cantidad'],['Exclamación','Irrita'],['Persona con estrella en el pecho','Daño a largo plazo: cáncer, fertilidad, pulmón'],['Pez y árbol','Daña el medio ambiente'],['Bomba que estalla','Explosivo'],['Botella','Gas a presión']]}},
r`Rombo blanco con borde rojo: es igual en casi todo el mundo. Las frases **H** dicen el peligro y las **P**, qué hacer. La **ficha de datos de seguridad** tiene siempre dieciséis apartados en el mismo orden; el cuarto son los primeros auxilios.`]},
{t:'En tu casa',p:[
r`La regla de oro es **no mezclar productos de limpieza**. La lejía con un ácido o con amoniaco suelta gases que dañan los pulmones. No cambies un producto de envase: muchas intoxicaciones de niños son lejía en una botella de agua. Si hay un accidente, en España atiende las $24$ horas el Servicio de Información Toxicológica: 91 562 04 20. Y en una urgencia, el 112.`]}],
intermedio:[
{t:'Primero eliminar, lo último los guantes',p:[
{pasos:[
['Eliminar','¿Hace falta esa sustancia?'],
['Sustituir','Heptano por hexano; agua por disolvente.'],
['Aislar y ventilar','Vitrina, circuito cerrado.'],
['Organizar','Menos tiempo, menos gente, formación.'],
['Protegerse','Gafas, guantes, mascarilla.']]},
r`Los guantes van al final porque dependen de que nadie se equivoque. Y no hay guante para todo: cada material aguanta unos disolventes y otros lo atraviesan en minutos. Una buena costumbre es preguntarse antes de empezar: ¿qué es lo peor que puede pasar, y qué haría yo en el primer minuto?`]},
{t:'De la dosis al límite',p:[
r`En un ensayo se busca la dosis más alta **sin efecto** (NOAEL). Se divide entre $10$ por si las personas son más sensibles que los animales y entre otros $10$ por las personas más delicadas:`,
{f:r`IDA=\frac{NOAEL}{100}`},
r`Es la **ingesta diaria admisible**. Para los cancerígenos que dañan el ADN no se supone un umbral: se busca que sea tan poco como se pueda.`]}],
carrera:[
{t:'Del cuerpo hacia dentro',p:[
r`Cuatro pasos: absorción, distribución, metabolismo y excreción. El hígado añade oxígeno y luego azúcar o glutatión, para que la sustancia se disuelva en agua y salga. A veces el arreglo **crea** el problema: un producto inofensivo se vuelve reactivo por el camino. Por eso el benceno, que cuesta oxidar, daña la médula, y el tolueno, con un CH_{3} fácil de oxidar, mucho menos.`,
r`Lo que se disuelve en grasa y no se degrada se **acumula**. El reparto entre octanol y agua ($\log K_{ow}$) lo anuncia: por encima de $4$ o $5$, el pez concentra miles de veces lo del agua, y el águila que come peces, más. El DDT adelgazó así la cáscara de sus huevos.`]},
{t:'Grandes accidentes, grandes lecciones',p:[
{tabla:{cab:['Suceso','Qué falló','Qué cambió'],filas:[['Seveso, Italia, 1976','Un reactor sin enfriar','Directiva europea que lleva su nombre'],['Bhopal, India, 1984','Almacén enorme de un intermedio tóxico y defensas apagadas','Fabricarlo y gastarlo en el momento'],['Talidomida, 1957 a 1961','No se probó en embarazo','Ensayos obligatorios de nuevos fármacos']]}},
r`Trevor Kletz lo resumió en la idea de **seguridad inherente**: «lo que no tienes no puede escaparse». Menos cantidad, sustancias más suaves, condiciones más tranquilas y plantas más simples. En Europa, el reglamento **REACH** pone la carga de la prueba en quien vende: sin datos no hay mercado.`]},
{t:'Medir lo verde',p:[
r`Paul Anastas y John Warner publicaron en 1998 doce principios. Los que más pesan: prevenir antes que limpiar, aprovechar los átomos, catalizar y diseñar para que se degrade. Tres números:`,
{lista:['**Economía atómica**: masa del producto entre la de todos los reactivos ([[Q05.10]]).','**Factor E**: kilos de residuo por kilo de producto. Refino, $0,1$; plásticos, de $1$ a $5$; fármacos, de $25$ a más de $100$.','**Análisis de ciclo de vida**: todo, de la mina al vertedero.']},
r`Casi todo el residuo de un fármaco es **disolvente**. El ibuprofeno pasó de seis etapas con un $40\ud{\%}$ de economía atómica a tres con un $77$, o más del $95$ si se aprovecha el ácido acético.`,
r`El ciclo de vida da sorpresas. Una bolsa de algodón hay que usarla decenas de veces o más para compensar una de plástico en clima; en basura del mar gana el algodón desde el primer día. El resultado depende de **qué** se mide y hasta dónde, y eso debe decirse siempre.`]}]},
formulas:[
{n:'Curva de dosis y respuesta',f:r`R=\frac{D^n}{D_{50}^n+D^n}`,d:'Hill. La mitad responde en la dosis 50.'},
{n:'Ingesta admisible',f:r`IDA=\frac{NOAEL}{100}`,d:r`En $\ud{mg/kg}$ de peso y día.`},
{n:'Factor E',f:r`E=\frac{m_{residuos}}{m_{producto}}`,d:'Cuanto menor, mejor.'},
{n:'Concentración en una sala',f:r`c=\frac{G}{Q}`,d:r`$G$: lo que se emite por minuto; $Q$: aire limpio por minuto.`}],
ejemplo:{t:'¿Hay que ventilar más?',p:[
r`En un taller se evaporan $120\ud{g}$ de tolueno por hora. Toma como límite de exposición $192\ud{mg/m^3}$. ¿Qué caudal de aire hace falta para quedar en la cuarta parte del límite? La sala mide $200\ud{m^3}$.`,
{pasos:[
['Objetivo',r`$\frac{192}{4}=48\ud{mg/m^3}$.`],
['Caudal',r`$Q=\frac{120\,000\ud{mg/h}}{48}=2500\ud{m^3/h}$.`],
['Renovaciones',r`$\frac{2500}{200}=12,5$ por hora.`]]}],
fin:[r`Es muchísimo aire, y en invierno hay que calentarlo. Una campana que capte el vapor donde nace lo arregla con una décima parte. Y cambiar a una pintura al agua, con nada. Es la jerarquía en acción.`],
comprueba:[['120000/(192/4)',2500,''],['120000/(192/4)/200',12.5,'']]},
ejercicios:[
{nivel:'base',p:r`Una IDA es $5\ud{mg/kg}$ al día. ¿Cuántos mg admite una persona de $64\ud{kg}$?`,calc:'5*64',r:320,u:'',pista:'Por el peso.',sol:r`$5\cdot64=320\ud{mg}$ al día.`},
{nivel:'base',p:r`Un proceso da $20\ud{kg}$ de producto y $500$ de residuos. ¿Cuál es su factor E?`,calc:'500/20',r:25,u:'',pista:'Residuo entre producto.',sol:r`$\frac{500}{20}=25$.`},
{nivel:'intermedio',p:r`Un NOAEL es $30\ud{mg/kg}$ al día. ¿Cuánto vale la IDA?`,calc:'30/100',r:.3,u:'',pista:'Dos factores de diez.',sol:r`$\frac{30}{100}=0,3\ud{mg/kg}$ al día.`},
{nivel:'intermedio',p:r`Con $n=2$, ¿qué % responde a una dosis doble de $D_{50}$?`,calc:'100*4/(1+4)',r:80,u:'',pista:r`$\frac{2^2}{1+2^2}$.`,sol:r`$\frac45=80\ud{\%}$.`},
{nivel:'carrera',p:r`Una sustancia se elimina con una vida media de $6,0\ud{h}$. Tomando $100\ud{mg}$ cada $12\ud{h}$, ¿cuántos mg hay justo después de una toma, a la larga?`,calc:'100/(1-0.5^(12/6.0))',r:133,u:'',pista:r`$\frac{D}{1-2^{-12/6}}$.`,sol:r`$\frac{100}{0,75}=133\ud{mg}$.`},
{nivel:'carrera',p:r`¿Qué economía atómica, en %, tiene una adición de $28,05\ud{g}$ de etileno y $18,02$ de agua para dar etanol ($46,07$)?`,calc:'100*46.07/(28.05+18.02)',r:100,u:'',pista:'No sobra nada.',sol:r`$\frac{46,07}{46,07}=100\ud{\%}$.`}],
errores:[
['Confundir peligro con riesgo','El riesgo incluye cuánta hay y cómo te llega.'],
['Empezar por los guantes','Son la última barrera, no la primera.'],
['Llamar verde a algo por un solo dato','Hay que mirar todo el ciclo y decir qué se ha medido.']],
test:[
['base','El riesgo depende de…',['solo la sustancia','el peligro y la exposición','el color de la etiqueta'],1,'León y cristal.'],
['base','Mezclar lejía con otros limpiadores es…',['peligroso','más eficaz','recomendable con agua caliente'],0,'Puede soltar gases tóxicos.'],
['base','Un pictograma con una llama indica que…',['está caliente','es corrosivo','es inflamable'],2,'Lejos de chispas.'],
['intermedio','La medida que se debe probar primero es…',['ponerse guantes y gafas','ventilar más','eliminar la sustancia'],2,'Lo que no hay no daña.'],
['intermedio','Una sustancia que se disuelve en grasa y no se degrada…',['se acumula','se evapora siempre','es inofensiva'],0,'Sube por la cadena alimentaria.'],
['intermedio','El factor de cien de la IDA cubre…',['los errores de la balanza del laboratorio','las diferencias entre individuos','el precio del ensayo'],1,'Diez por diez.'],
['carrera','El tolueno es menos dañino que el benceno porque…',['hierve antes y se va sin tocar nada','se oxida por el CH₃ y se elimina','no entra en el cuerpo'],1,'Da un ácido soluble.'],
['carrera','La seguridad inherente propone…',['tener menos cantidad de lo peligroso','más alarmas','más carteles'],0,'Lo que no tienes no se escapa.'],
['carrera','La mayor parte del residuo de un fármaco suele ser…',['metal','producto caducado','disolvente'],2,'Por eso se recicla o se evita.']],
resumen:['Peligro no es riesgo; la dosis y la vía deciden.','Eliminar y sustituir van antes que protegerse.','Los límites llevan márgenes de seguridad.','La química sostenible evita el residuo en lugar de limpiarlo.'],
fuentes:[['Wikipedia · Química sostenible',wiki('Química sostenible')],['Wikipedia · Toxicología',wiki('Toxicología')],['Wikipedia · Sistema global armonizado de clasificación y etiquetado de productos químicos',wiki('Sistema global armonizado de clasificación y etiquetado de productos químicos')],['Wikipedia · Análisis de ciclo de vida',wiki('Análisis de ciclo de vida')]]
})
