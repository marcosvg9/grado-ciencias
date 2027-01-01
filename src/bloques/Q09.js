// Bloque Q09 · Inorgánica y coordinación
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))

ampliar('Q09.01',{
minutos:45,
pregunta:'¿Por qué el elemento más ligero es tan difícil de guardar, y los más tranquilos tardaron tanto en reaccionar?',
clave:r`El **hidrógeno** tiene un solo electrón: puede perderlo, ganarlo o compartirlo, y forma compuestos con casi todos. Los **gases nobles** tienen la capa llena y no piden nada. Entre los dos ocupan los extremos de la química. Ambos son gases ligeros y de moléculas que apenas se atraen, y por eso licuarlos cuesta tanto.`,
objetivos:['Clasificar los hidruros.','Explicar cómo se produce y se guarda el hidrógeno.','Justificar la poca reactividad de los gases nobles y sus excepciones.','Hacer cuentas de energía con hidrógeno.'],
requiere:['Q02.07','Q06.01','Q08.01'],
abre:['Q09.04','Q09.12','Q13.08'],
matematicas:[
{t:'Energía por kilo y por litro',p:[
r`Son dos preguntas distintas. Por kilo importa la masa molar; por litro, la densidad. El hidrógeno da $120\ud{MJ/kg}$ y la gasolina $43$. Pero a $1\ud{bar}$ un litro de hidrógeno pesa $0,082\ud{g}$ y da $0,0098\ud{MJ}$, frente a los $32\ud{MJ}$ del litro de gasolina. Siempre hay que preguntar: «¿por qué cantidad?».`]}],
niveles:{
base:[
{t:'Un elemento sin grupo',p:[
r`El hidrógeno se coloca sobre los alcalinos porque tiene un electrón, pero no es un metal. También le falta uno para llenar la capa, como a los halógenos. Por eso hace tres papeles:`,
{tabla:{cab:['Papel','Ejemplo','Con quién'],filas:[['Lo comparte','CH_{4}, H_{2}O, HCl','No metales'],['Lo gana: H^{−}','NaH, CaH_{2}','Metales muy reductores'],['Lo cede: H^{+}','H_{3}O^{+} en el agua','Ácidos']]}},
r`En el universo es tres cuartas partes de la materia corriente. En la Tierra casi todo está en el agua. El gas H_{2} es tan ligero que una parte escapa al espacio: a temperatura ambiente sus moléculas van a casi $2\ud{km/s}$ de media.`,
r`Arde con el oxígeno dando solo agua. Con el aire forma mezclas explosivas entre el $4$ y el $75\ud{\%}$, un margen enorme. La llama casi no se ve de día.`]},
{t:'Los que no reaccionan',p:[
r`Helio, neón, argón, kriptón, xenón y radón tienen la capa completa. Son gases de un solo átomo. El **argón** es casi un $1\ud{\%}$ del aire que respiras: más de veinte veces la cantidad de CO_{2}.`,
{lista:['**Helio**: globos, imanes de resonancia, buceo profundo.','**Neón**: el rojo anaranjado de los letreros.','**Argón**: soldar sin que el metal se oxide; rellenar dobles ventanas.','**Xenón**: lámparas de cine, anestesia, motores de satélites.','**Radón**: radiactivo; se acumula en casas sobre granito y causa cáncer de pulmón.']}]}],
intermedio:[
{t:'De dónde sale el hidrógeno',p:[
r`Se fabrican unos cien millones de toneladas al año, y casi todo sale de combustibles fósiles. El método principal es el **reformado** del gas natural a $850$ °C con níquel, seguido de otra reacción con vapor:`,
{f:r`CH_4+H_2O\to CO+3H_2\qquad\Delta H=+206\ud{kJ/mol}`},
{f:r`CO+H_2O\to CO_2+H_2\qquad\Delta H=-41\ud{kJ/mol}`},
r`Por cada kilo de H_{2} salen $5,5\ud{kg}$ de CO_{2} solo por las ecuaciones, y cerca de $9$ contando el combustible. A ese se le llama gris. Si se captura el CO_{2}, azul. El **verde** se hace con electrólisis y electricidad renovable ([[Q08.06]]). Más de la mitad del total acaba en amoniaco y en refinerías.`]},
{t:'Tres clases de hidruros',p:[
{lista:['**Iónicos**, con los metales de los grupos 1 y 2: NaH, CaH_{2}. Contienen H^{−}, y con agua sueltan H_{2} en el acto. Sirven para secar disolventes.','**Covalentes**: CH_{4}, NH_{3}, H_{2}O, HF. Su acidez crece hacia la derecha y hacia abajo.','**Metálicos**: los átomos se meten en los huecos del metal. El paladio absorbe 900 veces su volumen y se usa de filtro.']},
r`En el acero ese mismo proceso es un problema: lo vuelve quebradizo ([[Q08.08]]).`]},
{t:'El helio se acaba',p:[
r`Todo el helio de los globos salió de las rocas: cada partícula alfa del uranio y el torio es un núcleo de helio que captura dos electrones. Se acumula en algunos yacimientos de gas natural. Cuando llega al aire es tan ligero que termina perdiéndose. No se fabrica, y a $4,2\ud{K}$ es el único líquido que enfría bien los imanes superconductores de los hospitales.`]}],
carrera:[
{t:'Guardar hidrógeno',p:[
{tabla:{cab:['Forma','g de H_{2} por litro','Problema'],filas:[['Gas, 1 bar','0,08','Ocupa muchísimo'],['Gas, 700 bar','40','Depósitos de fibra de carbono'],['Líquido, 20 K','71','Licuarlo gasta un tercio de su energía'],['Amoniaco líquido','121','Tóxico; hay que romperlo después'],['Hidruro de magnesio','110','Pesa; suelta el gas a 300 °C']]}},
r`Un detalle mecanocuántico complica el líquido. Los dos protones pueden tener los espines paralelos (**orto**) o antiparalelos (**para**). A temperatura ambiente hay tres partes de orto por una de para; a $20\ud{K}$ lo estable es casi todo para. El cambio es lento y desprende $527\ud{J/g}$, más que los $446$ que cuesta evaporarlo. Si se licúa deprisa, el depósito se evapora solo en unos días. Se añade un catalizador para convertirlo durante el enfriado.`]},
{t:'La química del xenón',p:[
r`En 1962 Neil Bartlett vio que el PtF_{6} arrancaba un electrón al O_{2}. La energía de ionización del O_{2} ($1175\ud{kJ/mol}$) es casi igual a la del xenón ($1170$). Lo probó y obtuvo un sólido amarillo anaranjado. Los libros decían que era imposible.`,
{tabla:{cab:['Compuesto','Forma','Pares en el Xe'],filas:[['XeF_{2}','Lineal','2 de enlace y 3 libres'],['XeF_{4}','Plana cuadrada','4 y 2'],['XeO_{3}','Pirámide','3 y 1; explota']]}},
r`En XeF_{2} no hacen falta orbitales $d$: tres átomos en línea comparten cuatro electrones (**enlace de tres centros y cuatro electrones**), y cada unión vale la mitad. Solo el flúor y el oxígeno consiguen compuestos estables, porque son los que más tiran. El radón debería reaccionar mejor, pero dura $3,8$ días.`]},
{t:'Hidrógeno con deuterio',p:[
r`Ningún otro elemento tiene isótopos tan distintos: el deuterio pesa el doble. El enlace C–D tiene menos energía de punto cero y se rompe unas siete veces más despacio que el C–H a $25$ °C ([[Q06.08]]). Los químicos lo usan para descubrir qué enlace se rompe en el paso lento. Y desde 2017 hay medicamentos con deuterio, como la deutetrabenazina, que el hígado elimina más despacio y permiten tomar menos dosis.`]}]},
formulas:[
{n:'Energía por litro',f:r`\frac{W}{V}=\rho\,q`,d:r`$q=120\ud{MJ/kg}$ si el agua sale como vapor; $142$ si se condensa.`},
{n:'Factor de compresión',f:r`\rho=\frac{pM}{ZRT}`,d:r`A $700\ud{bar}$, $Z$ es cerca de $1,5$.`},
{n:'Velocidad media cuadrática',f:r`v=\sqrt{\frac{3RT}{M}}`,d:r`Para H_{2} a $298\ud{K}$, $1920\ud{m/s}$.`}],
ejemplo:{t:'El depósito de un coche de hidrógeno',p:[
r`Un coche guarda $5,6\ud{kg}$ de H_{2} a $700\ud{bar}$ y $15$ °C ($Z=1,46$). ¿Qué volumen ocupa? ¿Cuántos litros de gasolina ($32\ud{MJ/L}$) tienen la misma energía?`,
{pasos:[
['Densidad ideal',r`$\frac{7,00\cdot10^{7}\cdot2,016\cdot10^{-3}}{8,314\cdot288}=58,9\ud{g/L}$.`],
['Densidad real',r`$\frac{58,9}{1,46}=40,4\ud{g/L}$.`],
['Volumen',r`$\frac{5600}{40,4}=139\ud{L}$.`],
['Energía',r`$5,6\cdot120=672\ud{MJ}$, como $21\ud{L}$ de gasolina.`]]}],
fin:[r`El coche aprovecha el doble que uno de gasolina, así que recorre unos $600\ud{km}$. Pero comprimir el gas ya ha gastado más de un $10\ud{\%}$ de su energía.`],
comprueba:[['5.6[kg]*1.46*8.314[J/mol/K]*288[K]/(700[bar]*2.016[g/mol])',138.7,'L'],['5.6*120/32',21,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos MJ dan $3,0\ud{kg}$ de hidrógeno, a $120\ud{MJ/kg}$?`,calc:'3.0*120',r:360,u:'',pista:'Multiplica.',sol:r`$3,0\cdot120=360\ud{MJ}$.`},
{nivel:'base',p:r`¿Qué número de oxidación tiene el xenón en XeO_{3}?`,calc:'3*2',r:6,u:'',pista:'El oxígeno es −2.',sol:r`$x-6=0$: $+6$.`},
{nivel:'intermedio',p:r`¿Cuántos kg de CO_{2} ($44,01$) salen por kg de H_{2} ($2,016$) en CH_{4} + 2 H_{2}O → CO_{2} + 4 H_{2}?`,calc:'44.01/(4*2.016)',r:5.46,u:'',pista:'Uno por cada cuatro.',sol:r`$\frac{44,01}{8,064}=5,46\ud{kg}$.`},
{nivel:'intermedio',p:r`¿Qué volumen de H_{2} a $298\ud{K}$ y $1,00\ud{bar}$ suelta $1,00\ud{g}$ de CaH_{2} ($42,09\ud{g/mol}$) en agua?`,calc:'2*1.00[g]/42.09[g/mol]*8.314[J/mol/K]*298[K]/1.00[bar]',r:1.18,u:'L',pista:'Dos H_{2} por fórmula.',sol:r`$0,0475\ud{mol}$ por $24,78\ud{L/mol}$: $1,18\ud{L}$.`},
{nivel:'carrera',p:r`Al pasar de orto a para, un gramo de H_{2} da $527\ud{J}$, y evaporarlo cuesta $446\ud{J}$. ¿Qué fracción, en %, debe convertirse para evaporar la mitad del depósito?`,calc:'100*0.5*446/527',r:42.3,u:'',pista:r`Calor necesario entre calor disponible.`,sol:r`$\frac{223}{527}=0,423$: $42,3\ud{\%}$.`},
{nivel:'carrera',p:r`¿Qué velocidad media cuadrática tiene el helio ($4,003\ud{g/mol}$) a $1000\ud{K}$, la temperatura de la alta atmósfera?`,calc:'sqrt(3*8.314[J/mol/K]*1000[K]/4.003[g/mol])',r:2.5,u:'km/s',pista:r`$\sqrt{3RT/M}$.`,sol:r`$2496\ud{m/s}$, es decir, $2,5\ud{km/s}$. La velocidad de escape son $11,2$: se van solo los más rápidos, pero durante miles de millones de años.`}],
errores:[
['Llamar fuente de energía al hidrógeno','Es una forma de guardarla: antes hay que gastar más de la que dará.'],
['Creer que los gases nobles nunca reaccionan','El xenón tiene decenas de compuestos.'],
['Comparar combustibles solo por kilo','Por litro el hidrógeno sale muy perdedor.']],
test:[
['base','En NaH, el hidrógeno está como…',['H^{−}','H^{+}, igual que en un ácido','H_{2} atrapado en los huecos'],0,'El sodio le cede su electrón.'],
['base','El gas noble más abundante en el aire es…',['el helio','el neón','el argón'],2,'Casi un 1 %.'],
['base','Casi todo el hidrógeno industrial sale…',['de la electrólisis con renovables','del gas natural y el carbón','del aire'],1,'Por reformado.'],
['intermedio','El helio terrestre procede de…',['la formación del planeta, sobre todo','la desintegración alfa','las plantas'],1,'Del uranio y el torio.'],
['intermedio','Un hidruro iónico con agua…',['se disuelve sin más, como la sal','no hace nada','desprende H_{2}'],2,'H^{−} + H_{2}O → H_{2} + OH^{−}.'],
['intermedio','El radón es peligroso porque…',['es radiactivo','reacciona con la sangre','desplaza todo el oxígeno'],0,'Sus descendientes se quedan en el pulmón.'],
['carrera','Bartlett probó con xenón porque…',['era muy abundante en su laboratorio','se ioniza casi como el O_{2}','es un metal'],1,r`$1170$ y $1175\ud{kJ/mol}$.`],
['carrera','El hidrógeno líquido mal preparado se evapora solo por…',['el paso de orto a para','las fugas a través del acero','la radiación cósmica'],0,'Desprende más calor del que pide evaporarse.'],
['carrera','Un fármaco con deuterio puede durar más porque…',['el deuterio es radiactivo','pesa el doble en la báscula','el enlace C–D se rompe más despacio'],2,'Tiene menos energía de punto cero.']],
resumen:['El hidrógeno puede perder, ganar o compartir su electrón.','Da mucha energía por kilo y muy poca por litro.','Los gases nobles tienen la capa llena; el xenón reacciona con flúor y oxígeno.','Casi todo el hidrógeno actual emite CO_{2} al fabricarse.'],
fuentes:[['OpenStax · Química 2ed, 18.5 Incidencia, preparación y compuestos de hidrógeno',OS+'18-5-incidencia-preparacion-y-compuestos-de-hidrogeno'],['OpenStax · Química 2ed, 18.12 Gases nobles',OS+'18-12-incidencia-preparacion-y-propiedades-de-los-gases-nobles'],['Wikipedia · Hidrógeno',wiki('Hidrógeno')],['Wikipedia · Xenón',wiki('Xenón')]]
})

ampliar('Q09.02',{
minutos:45,
pregunta:'¿Por qué el sodio explota en el agua y la sal de mesa, que es medio sodio, no?',
clave:r`Porque en la sal el sodio ya ha hecho lo que quería: soltar un electrón. Los **alcalinos** (grupo 1) tienen uno de sobra y los **alcalinotérreos** (grupo 2), dos. Los dan con tanta facilidad que no existen libres en la naturaleza. Una vez convertidos en iones son de lo más tranquilo que hay: están en el mar, en tus nervios y en tus huesos.`,
objetivos:['Explicar las tendencias de los dos grupos.','Predecir solubilidad y estabilidad de sus sales.','Calcular la dureza de un agua.','Conocer sus usos industriales y biológicos.'],
requiere:['Q02.04','Q03.02','Q08.04'],
abre:['Q09.07','Q13.02','Q13.10'],
matematicas:[
{t:'Dureza en una sola unidad',p:[
r`El Ca^{2+} y el Mg^{2+} se expresan juntos como si todo fuera CaCO_{3} ($100,09\ud{g/mol}$). Con $80\ud{mg/L}$ de Ca^{2+}: $\frac{80}{40,08}=2,0\ud{mmol/L}$, que son $200\ud{mg/L}$ de CaCO_{3}. Un **grado francés** son $10\ud{mg/L}$: aquí, $20$ grados.`]}],
niveles:{
base:[
{t:'Los alcalinos: uno de sobra',p:[
r`Litio, sodio, potasio, rubidio y cesio son metales blandos, que se cortan con un cuchillo, y tan ligeros que los tres primeros flotan en el agua. Con ella:`,
{f:r`2Na+2H_2O\to2NaOH+H_2`},
r`El calor puede encender el hidrógeno. El litio burbujea; el sodio corre fundido por la superficie; el potasio arde con llama violeta, y el cesio revienta el recipiente. Se guardan en aceite. Al bajar en el grupo, el electrón está más lejos y se pierde mejor.`,
{tabla:{cab:['Ion','Color a la llama','Dónde lo ves'],filas:[['Li^{+}','Rojo carmín','Baterías; tratamiento del trastorno bipolar'],['Na^{+}','Amarillo intenso','Sal, lejía, vidrio'],['K^{+}','Violeta','Abonos, plátanos'],['Ca^{2+}','Rojo ladrillo','Huesos, cemento, leche'],['Ba^{2+}','Verde','Radiografías del estómago']]}},
r`Los fuegos artificiales son, sobre todo, este grupo de iones.`]},
{t:'Los alcalinotérreos: dos',p:[
r`Berilio, magnesio, calcio, estroncio y bario son más duros y menos violentos. El magnesio arde con una luz blanca cegadora. Está en el centro de la clorofila. El calcio sostiene los huesos y dispara la contracción de los músculos.`,
r`El agua **dura** lleva mucho Ca^{2+} y Mg^{2+}. Al calentarla, el hidrogenocarbonato se descompone y queda cal en la cafetera:`,
{f:r`Ca(HCO_3)_2\to CaCO_3+CO_2+H_2O`},
r`Se quita con vinagre, que es un ácido. El agua dura no es mala para la salud; estropea calderas y hace que el jabón no haga espuma.`]}],
intermedio:[
{t:'Por qué unas sales se disuelven y otras no',p:[
r`Compiten la energía de red, que mantiene el sólido, y la hidratación, que lo deshace. Las del grupo 1 son casi todas solubles. En el grupo 2, con carga doble, hay de todo:`,
{lista:['**Hidróxidos**: más solubles al bajar. El Mg(OH)_{2} es una leche para el estómago; el Ba(OH)_{2} es una base fuerte.','**Sulfatos**: menos solubles al bajar. El MgSO_{4} es un laxante; el BaSO_{4} no se disuelve nada.']},
r`Con el OH^{−}, pequeño, manda la red: al crecer el metal, se debilita mucho. Con el SO_{4}^{2−}, grande, el tamaño del metal casi no cambia la red, y manda la hidratación, que baja. Gracias a eso se puede tragar BaSO_{4} para una radiografía, aunque el Ba^{2+} disuelto sea un veneno.`]},
{t:'Cal, sosa y Solvay',p:[
r`Al calentar piedra caliza a $900$ °C queda **cal viva**, CaO, y se va el CO_{2}. Con agua da cal apagada, Ca(OH)_{2}, que al secarse en la pared vuelve a tomar CO_{2} del aire y se hace piedra de nuevo.`,
r`El **carbonato de sodio** del vidrio y los detergentes se hace con el método Solvay (1861): sal, caliza y amoniaco, que se recupera. La reacción global, $2NaCl+CaCO_3\to Na_2CO_3+CaCl_2$, no va sola en ese sentido. Va por etapas, y la clave es que el NaHCO_{3} precipita en frío. Su residuo es CaCl_{2}, el que se echa en las carreteras heladas.`]},
{t:'El raro de cada familia',p:[
r`El primero siempre es distinto: pequeño y muy polarizante. El **litio** forma Li_{3}N con el nitrógeno del aire, y su carbonato se descompone al calentar, como el de magnesio. Es la **relación diagonal**: la carga entre el radio es parecida. El **berilio** se parece al aluminio: óxido anfótero y compuestos covalentes. Su polvo daña los pulmones de forma irreversible.`]}],
carrera:[
{t:'Carbonatos: a qué temperatura se rompen',p:[
{tabla:{cab:['Carbonato','ΔH (kJ/mol)','ΔS (J/mol·K)','T a 1 bar (°C)'],filas:[['MgCO_{3}','101','175','300'],['CaCO_{3}','178','161','840 a 900'],['SrCO_{3}','235','171','1100'],['BaCO_{3}','269','172','1290']]}},
r`La entropía es casi la misma: se forma un mol de gas. Cambia la entalpía. Un catión pequeño estabiliza mucho el óxido, con su O^{2−} pequeño, y poco el carbonato, que es grande. Además deforma al CO_{3}^{2−} y lo ayuda a partirse. Sirve la regla $T\approx\frac{\Delta H}{\Delta S}$, aunque en el caso del magnesio la reacción es lenta y en la práctica pide más de $500$ °C.`]},
{t:'Electrones sueltos en un líquido',p:[
r`El sodio se disuelve en amoniaco líquido, a $-33$ °C, sin reaccionar, y sale un azul profundo. Son **electrones solvatados**, rodeados de moléculas de NH_{3}. Conduce como una sal. Si se concentra, los electrones se juntan y el líquido pasa a tener brillo de bronce y a conducir como un metal. Esta disolución reduce anillos aromáticos (reacción de Birch).`]},
{t:'Atrapar un ion a medida',p:[
r`Los alcalinos apenas forman complejos, salvo con moléculas que los rodeen. Los **éteres corona** son anillos de oxígenos. El 18-corona-6 tiene un hueco de $2,6$ a $3,2$ ångströms, perfecto para el K^{+}, de $2,76$ de diámetro. Lo prefiere al Na^{+} unas $50$ veces en metanol. Charles Pedersen los descubrió por accidente y compartió el Nobel de 1987.`,
r`Así se logra que el KMnO_{4} se disuelva en benceno. La membrana de tus células hace lo mismo con más finura: el **canal de potasio** deja pasar K^{+} diez mil veces mejor que Na^{+}, aunque el sodio es menor. Sus oxígenos están a la distancia exacta para sustituir al agua que rodea al potasio. Al sodio le quedan lejos y no le compensa desvestirse.`]},
{t:'Ablandar agua',p:[
r`Una resina de **intercambio iónico** cambia cada Ca^{2+} por dos Na^{+}. Se regenera con salmuera concentrada: con tanto sodio, el equilibrio se invierte. El agua sale sin cal y con algo más de sodio. En un lavavajillas es la sal que se repone.`]}]},
formulas:[
{n:'Dureza',f:r`D=100,1\,([Ca^{2+}]+[Mg^{2+}])`,d:r`En mg/L de CaCO_{3} con concentraciones en mmol/L. Entre $10$, grados franceses.`},
{n:'Temperatura de descomposición',f:r`T\approx\frac{\Delta H^\circ}{\Delta S^\circ}`,d:r`Donde la presión de CO_{2} llega a $1\ud{bar}$.`},
{n:'Poder polarizante',f:r`\phi\propto\frac{z}{r}`,d:r`Parecido en Li^{+} y Mg^{2+}: relación diagonal.`}],
ejemplo:{t:'La cal de una lavadora',p:[
r`Un agua tiene $96\ud{mg/L}$ de Ca^{2+} ($40,08$) y $24\ud{mg/L}$ de Mg^{2+} ($24,31$). ¿Qué dureza tiene? Si en la resistencia se deposita el $5\ud{\%}$ del calcio como CaCO_{3}, ¿cuánto queda tras $200$ lavados de $10\ud{L}$ calientes?`,
{pasos:[
['Concentraciones',r`$\frac{96}{40,08}=2,40$ y $\frac{24}{24,31}=0,987\ud{mmol/L}$.`],
['Dureza',r`$100,1\cdot3,38=339\ud{mg/L}$: $34$ grados franceses, muy dura.`],
['Calcio total',r`$2000\cdot2,40=4790\ud{mmol}$.`],
['Cal',r`$0,05\cdot4,79\cdot100,09=24\ud{g}$.`]]}],
fin:[r`Una capa de $1\ud{mm}$ de cal aumenta varios puntos el consumo, porque aísla la resistencia. Se sabe que un agua es dura si pasa de $30$ grados.`],
comprueba:[['100.1*(96/40.08+24/24.31)',338.6,''],['0.05*2000*96/40.08/1000*100.09',23.97,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos gramos de H_{2} ($2,016$) salen de $4,60\ud{g}$ de sodio ($22,99$) en agua?`,calc:'4.60/22.99/2*2.016',r:.202,u:'',pista:'Un H_{2} por cada dos Na.',sol:r`$0,200\ud{mol}$ de Na dan $0,100$ de H_{2}: $0,202\ud{g}$.`},
{nivel:'base',p:r`Un agua tiene $1,5\ud{mmol/L}$ de Ca^{2+} y $0,5$ de Mg^{2+}. ¿Cuántos grados franceses de dureza son?`,calc:'100.1*2.0/10',r:20,u:'',pista:'Suma y multiplica por 10.',sol:r`$2,0\cdot100,1=200\ud{mg/L}$: $20$ grados.`},
{nivel:'intermedio',p:r`¿Qué masa de CaO ($56,08$) da una tonelada de caliza pura ($100,09$), en kg?`,calc:'1000*56.08/100.09',r:560,u:'',pista:'Uno a uno.',sol:r`$1000\cdot0,5603=560\ud{kg}$. El resto se ha ido al aire.`},
{nivel:'intermedio',p:r`¿Qué masa de BaSO_{4} ($233,4\ud{g/mol}$) se disuelve en $1,00\ud{L}$ de agua, si $K_{ps}=1,1\cdot10^{-10}$? Da mg.`,calc:'sqrt(1.1e-10)*233.4*1000',r:2.45,u:'',pista:r`$s=\sqrt{K_{ps}}$.`,sol:r`$1,05\cdot10^{-5}\ud{mol}$: $2,45\ud{mg}$.`},
{nivel:'carrera',p:r`Estima a qué temperatura la presión de CO_{2} del SrCO_{3} llega a $1\ud{bar}$: $\Delta H=235\ud{kJ/mol}$, $\Delta S=171\ud{J/(mol\,K)}$.`,calc:'235[kJ/mol]/171[J/mol/K]',r:1374,u:'K',pista:r`$\frac{\Delta H}{\Delta S}$.`,sol:r`$\frac{235\,000}{171}=1374\ud{K}$, unos $1100$ °C.`},
{nivel:'carrera',p:r`Una resina tiene $1,8\ud{mol}$ de sitios Na^{+} por litro. ¿Cuántos litros de agua con $3,0\ud{mmol/L}$ de Ca^{2+} ablanda cada litro de resina?`,calc:'1.8/2/3.0e-3',r:300,u:'',pista:'Cada calcio ocupa dos sitios.',sol:r`$\frac{0,90}{0,0030}=300\ud{L}$.`}],
errores:[
['Pensar que el Na^{+} es tan peligroso como el sodio','Son especies distintas: el ion ya ha perdido el electrón.'],
['Creer que toda sal del grupo 2 es soluble','Carbonatos, fosfatos y varios sulfatos no lo son.'],
['Llamar insalubre al agua dura','Estropea aparatos. Para la salud es un aporte de calcio.']],
test:[
['base','Al bajar en el grupo 1, la reacción con agua es…',['más violenta','más suave, porque pesan más','siempre igual'],0,'El electrón está más lejos.'],
['base','El amarillo de una llama suele deberse al…',['calcio que hay en el aire','potasio','sodio'],2,'Basta una traza.'],
['base','La cal de la cafetera es…',['sal común que ha precipitado','carbonato de calcio','óxido de hierro'],1,'Se disuelve en vinagre.'],
['intermedio','Se puede tragar BaSO_{4} porque…',['el bario es inofensivo para el cuerpo','es casi insoluble','se evapora'],1,'No llega Ba^{2+} a la sangre.'],
['intermedio','El litio se parece al…',['magnesio','cesio, por estar en su grupo','hierro'],0,'Relación diagonal.'],
['intermedio','En el método Solvay, la clave es que precipita…',['el cloruro de sodio','el cloruro de calcio de desecho','el NaHCO_{3}'],2,'En frío y con mucho CO_{2}.'],
['carrera','Los carbonatos con catión pequeño se rompen antes porque…',['su óxido es muy estable','tienen mucha más entropía','pesan menos'],0,'Red fuerte con O^{2−}.'],
['carrera','El azul del sodio en amoniaco se debe a…',['iones Na^{+} con amoniaco alrededor','impurezas de cobre','electrones solvatados'],2,'Absorben en el rojo.'],
['carrera','El canal de potasio rechaza al Na^{+} porque…',['es demasiado grande para entrar','no compensa perder su agua','tiene carga contraria'],1,'Los oxígenos le quedan lejos.']],
resumen:['Los grupos 1 y 2 pierden uno y dos electrones con facilidad.','Sus hidróxidos se disuelven más al bajar y sus sulfatos, menos.','La dureza suma calcio y magnesio y se expresa como CaCO_{3}.','El tamaño del ion explica canales, éteres corona y carbonatos.'],
fuentes:[['OpenStax · Química 2ed, 18.1 Periodicidad',OS+'18-1-periodicidad'],['OpenStax · Química 2ed, 18.6 Carbonatos',OS+'18-6-incidencia-preparacion-y-propiedades-de-los-carbonatos'],['Wikipedia · Alcalinotérreos',wiki('Alcalinotérreos')],['Wikipedia · Agua dura',wiki('Agua dura')]]
})

ampliar('Q09.03',{
minutos:50,
pregunta:'¿Por qué el CO₂ es un gas y el SiO₂, arena, si están en el mismo grupo?',
clave:r`Porque el carbono hace bien dobles enlaces y el silicio no. En el CO_{2} cada carbono queda satisfecho con dos oxígenos y la molécula termina ahí. El silicio prefiere cuatro enlaces sencillos, y cada oxígeno une dos silicios: sale una red sin fin. El **boro**, al que le faltan electrones, resuelve el problema de otra manera: los comparte entre tres átomos.`,
objetivos:['Explicar los enlaces de tres centros del diborano.','Comparar las formas del carbono.','Clasificar silicatos por cómo comparten oxígenos.','Describir cómo se purifica el silicio.'],
requiere:['Q03.03','Q03.06','Q08.09'],
abre:['Q09.11','Q13.02','Q13.04'],
matematicas:[
{t:'Contar oxígenos compartidos',p:[
r`Cada tetraedro tiene $4$ oxígenos. Uno compartido cuenta como medio para cada silicio. Si se comparten $c$, los oxígenos por silicio son $4-\frac c2$. Con $c=2$, $3$: la fórmula es SiO_{3}^{2−}. Con $c=4$, $2$: SiO_{2}, sin carga. La carga por silicio es $4-c$, negativa.`]}],
niveles:{
base:[
{t:'Las caras del carbono',p:[
r`Un solo elemento y materiales opuestos, según cómo se unan sus átomos:`,
{tabla:{cab:['Forma','Enlaces','Cómo es'],filas:[['Diamante','Cuatro, en red','El más duro; aislante; transparente'],['Grafito','Tres, en capas','Blando, negro, conduce'],['Grafeno','Una sola capa','Un átomo de grueso; muy resistente'],['Fulereno C_{60}','Tres, en una bola','Como un balón de fútbol']]}},
r`Al escribir con un lápiz dejas capas de grafito que resbalan. A presión normal, el diamante es la forma **menos** estable, pero tarda más que la edad del universo en cambiar.`,
r`Con oxígeno da CO_{2}, y si falta oxígeno, **CO**, que no huele y mata: se pega a la hemoglobina unas $240$ veces mejor que el O_{2}. Un detector en casa cuesta muy poco.`]},
{t:'Silicio: la roca y el chip',p:[
r`La corteza terrestre es un $28\ud{\%}$ de silicio, casi todo unido a oxígeno: arena, granito, arcilla, vidrio. El SiO_{4}^{4−} es un **tetraedro** con el silicio en el centro. Con esa única pieza, como en un juego de construcción, la naturaleza hace cientos de minerales.`,
r`El elemento puro es gris, brillante y semiconductor. Es la base de los chips y de las placas solares.`]},
{t:'El boro',p:[
r`Es escaso y muy útil. El **vidrio de borosilicato** de las fuentes de horno aguanta los cambios de temperatura porque se dilata tres veces menos que el corriente. Turquía tiene la mayor parte de las reservas del mundo.`]}],
intermedio:[
{t:'Diborano: dos electrones para tres átomos',p:[
r`El boro tiene tres electrones de valencia. En BF_{3} se queda con seis alrededor: le falta un par, y por eso es un ácido de Lewis. El BH_{3} no aguanta y se une a otro: **B_{2}H_{6}**. Parece necesitar catorce electrones, pero solo hay doce.`,
{figura:esquema({alto:180,titulo:'Diborano',piezas:[
['linea',200,90,120,40],['linea',200,90,120,140],['linea',360,90,440,40],['linea',360,90,440,140],
['trazo','M200 90Q280 10 360 90',{color:'var(--c2)',grosor:4}],['trazo','M200 90Q280 170 360 90',{color:'var(--c2)',grosor:4}],
...[[200,90,'B','var(--c1)'],[360,90,'B','var(--c1)'],[280,48,'H','var(--c2)'],[280,132,'H','var(--c2)'],[115,37,'H','var(--tinta)'],[115,143,'H','var(--tinta)'],[445,37,'H','var(--tinta)'],[445,143,'H','var(--tinta)']].flatMap(([x,y,t,c])=>[['circulo',x,y,15,{color:c,relleno:'var(--papel)'}],['texto',x,y+5,t,{color:c}]])]}),pie:'Cada puente naranja es un par de electrones repartido entre dos boros y un hidrógeno.'},
r`Cuatro enlaces B–H normales gastan ocho. Los otros cuatro electrones forman dos puentes B–H–B, cada uno con un par para **tres** átomos. No es un enlace de hidrógeno: es un enlace covalente de tres centros y dos electrones.`]},
{t:'Silicatos: cuántos oxígenos se comparten',p:[
{tabla:{cab:['Comparte','Estructura','Fórmula','Ejemplo'],filas:[['0','Tetraedros sueltos','SiO_{4}^{4−}','Olivino, granate'],['1','Parejas','Si_{2}O_{7}^{6−}','Epidota'],['2','Anillos o cadenas','SiO_{3}^{2−}','Berilo; piroxenos'],['2 y 3','Cadenas dobles','Si_{4}O_{11}^{6−}','Amianto azul'],['3','Láminas','Si_{2}O_{5}^{2−}','Mica, talco, arcilla'],['4','Red','SiO_{2}','Cuarzo']]}},
r`La forma se nota en la mano. Las cadenas dan fibras, y las del **amianto** son tan finas que llegan al fondo del pulmón y causan cáncer décadas después. Las láminas se separan con la uña. La red es dura por igual en todas direcciones.`]},
{t:'Silicio para un chip',p:[
{pasos:[
['Reducir',r`SiO_{2} + 2 C → Si + 2 CO en un horno eléctrico a $2000$ °C: $98\ud{\%}$ de pureza.`],
['Volver gas',r`Con HCl da SiHCl_{3}, que hierve a $32$ °C y se destila.`],
['Depositar','Con H_{2} a 1100 °C vuelve a ser silicio, sobre varillas.'],
['Cristalizar','Se funde y se tira despacio de una semilla: sale un cilindro de un solo cristal.']]},
r`Queda con un átomo extraño por cada mil millones. Es de lo más puro que se fabrica a gran escala.`]}],
carrera:[
{t:'Reglas de Wade: geometría contando pares',p:[
r`Los hidruros de boro forman jaulas que son un poliedro completo o al que le faltan esquinas. Cada B–H aporta dos electrones al esqueleto; cada H de más, uno; las cargas negativas, una cada una. Con $n$ vértices ocupados:`,
{tabla:{cab:['Pares de esqueleto','Tipo','Falta','Ejemplo'],filas:[['n + 1','Closo','Nada','B_{6}H_{6}^{2−}, octaedro'],['n + 2','Nido','Un vértice','B_{5}H_{9}, pirámide'],['n + 3','Aracno','Dos vértices','B_{4}H_{10}']]}},
r`En B_{5}H_{9}: $5\cdot2+4=14$ electrones, $7$ pares, $n+2$. Es un octaedro sin una punta. Las mismas cuentas sirven para agregados de metales: un fragmento Fe(CO)_{3} aporta dos electrones, igual que B–H.`]},
{t:'Por qué el silicio no hace dobles enlaces',p:[
r`El enlace $\pi$ necesita que dos orbitales $p$ se solapen de lado. En el carbono, $134\ud{pm}$ de distancia lo permiten: el segundo enlace vale $270\ud{kJ/mol}$, contra $346$ del primero. En el silicio los átomos son mayores, sus capas internas se repelen y el $\pi$ se queda en unos $100$.`,
r`Con oxígeno se ve mejor. Dos Si–O sencillos ($2\cdot452=904$) ganan de largo a un Si=O (unos $640$). En el carbono, dos C–O ($2\cdot358=716$) pierden frente a un C=O del CO_{2} ($804$). De esa resta salen los gases y las rocas. Con sustituyentes enormes que no dejan acercarse a nadie, desde 1981 se han aislado moléculas con Si=Si.`]},
{t:'BF₃ es peor ácido que BBr₃',p:[
r`Por electronegatividad debería ser al revés. En BF_{3}, un par del flúor se mete en el orbital vacío del boro, y el solape $2p$–$2p$ es bueno: eso alivia la falta de electrones. Al aceptar un par hay que renunciar a esa ayuda. En BBr_{3} el solape $2p$–$4p$ es malo y el boro está más disponible. Otros cálculos dan más peso a la fuerza del enlace que se forma. Aún se discute.`]},
{t:'Siliconas y zeolitas',p:[
{lista:['**Siliconas**: cadenas Si–O–Si con grupos CH_{3}. El ángulo es muy flexible y siguen siendo blandas a −100 °C. Aguantan 200 °C. Se hacen con cobre, silicio y CH_{3}Cl (Rochow).','**Zeolitas**: redes donde un Al^{3+} sustituye a un Si^{4+}. Falta una carga positiva por cada uno, que pone un catión. Sus poros, de 3 a 10 ångströms, filtran moléculas por tamaño. Con H^{+} son los ácidos que parten el petróleo.','**Carburos**: el SiC de las lijas; el CaC_{2}, con C_{2}^{2−}, que da acetileno con agua.','**Nitruro de boro**: como el carbono, un electrón menos y otro más. Hay uno blando en capas y otro casi tan duro como el diamante.']}]}]},
formulas:[
{n:'Oxígenos por silicio',f:r`\frac{O}{Si}=4-\frac c2`,d:r`$c$: oxígenos compartidos por tetraedro.`},
{n:'Pares de esqueleto',f:r`P=\frac{2n+h+q}{2}`,d:r`$n$ grupos B–H, $h$ hidrógenos de más, $q$ cargas negativas.`},
{n:'Zeolitas',f:r`M^{z+}_{x/z}[(AlO_2)_x(SiO_2)_y]\cdot wH_2O`,d:'Un catión compensa cada aluminio.'}],
ejemplo:{t:'¿Qué estructura tiene el B₁₀H₁₄?',p:[
r`Cuenta los electrones del esqueleto del decaborano y del B_{12}H_{12}^{2−}, y di de qué poliedro vienen.`,
{pasos:[
['Decaborano',r`Diez B–H y cuatro H de más: $10\cdot2+4=24$ electrones, $12$ pares.`],
['Tipo',r`$12=10+2$: **nido**. Viene de un poliedro de once vértices al que le falta uno.`],
['B_{12}H_{12}^{2−}',r`$12\cdot2+2=26$ electrones, $13$ pares: $n+1$, **closo**.`],
['Forma','Un icosaedro completo, de veinte caras.']]}],
fin:[r`El B_{12}H_{12}^{2−} resiste ácidos y calor como pocas moléculas. Es el equivalente en tres dimensiones del benceno: los electrones van por toda la jaula.`],
comprueba:[['(10*2+4)/2',12,''],['(12*2+2)/2',13,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos electrones de valencia tiene en total el B_{2}H_{6}?`,calc:'2*3+6',r:12,u:'',pista:'Tres por boro y uno por hidrógeno.',sol:r`$6+6=12$.`},
{nivel:'base',p:r`¿Cuántos oxígenos por silicio hay si cada tetraedro comparte tres?`,calc:'4-3/2',r:2.5,u:'',pista:r`$4-\frac c2$.`,sol:r`$4-1,5=2,5$: Si_{2}O_{5}^{2−}.`},
{nivel:'intermedio',p:r`¿Qué masa de silicio ($28,09$) se obtiene de $1000\ud{kg}$ de SiO_{2} ($60,08$) con un $85\ud{\%}$ de rendimiento, en kg?`,calc:'1000*28.09/60.08*0.85',r:397,u:'',pista:'Uno a uno.',sol:r`$467,5\cdot0,85=397\ud{kg}$.`},
{nivel:'intermedio',p:r`¿Qué fracción de la hemoglobina, en %, lleva CO si la presión de CO es $\frac{1}{240}$ de la de O_{2} y toda está ocupada?`,calc:'100*240*(1/240)/(1+240*(1/240))',r:50,u:'',pista:r`$\frac{[HbCO]}{[HbO_2]}=240\frac{p_{CO}}{p_{O_2}}$.`,sol:r`La razón vale $1$: un $50\ud{\%}$. Basta un $0,09\ud{\%}$ de CO en el aire.`},
{nivel:'carrera',p:r`¿Cuántos pares de esqueleto tiene el B_{4}H_{10}?`,calc:'(4*2+6)/2',r:7,u:'',pista:'Seis hidrógenos de más.',sol:r`$\frac{8+6}{2}=7=n+3$: aracno.`},
{nivel:'carrera',p:r`Estima la energía por mol de CO_{2} de pasar de dos C=O ($804$) a cuatro C–O ($358$), en kJ.`,calc:'2*804-4*358',r:176,u:'',pista:'Enlaces rotos menos formados.',sol:r`$1608-1432=176\ud{kJ}$: hay que ponerlos. El CO_{2} no se hace red salvo a cientos de miles de atmósferas.`}],
errores:[
['Llamar enlace de hidrógeno al puente del diborano','Es covalente, de tres centros, con hidrógeno de carga algo negativa.'],
['Decir que el diamante es eterno','A presión normal el grafito es más estable. El cambio es lentísimo.'],
['Confundir silicio y silicona','Uno es un elemento semiconductor; la otra, un polímero con oxígeno y metilos.']],
test:[
['base','El grafito escribe porque…',['sus capas resbalan','es un metal muy blando','contiene plomo'],0,'Se unen por fuerzas débiles.'],
['base','La unidad básica de las rocas más comunes es…',['la molécula de CO_{2}','el cubo de NaCl, repetido','el tetraedro SiO_{4}'],2,'Comparte oxígenos.'],
['base','El CO es peligroso porque…',['huele muy mal y marea','ocupa el sitio del O_{2}','es un ácido fuerte'],1,'Se une a la hemoglobina.'],
['intermedio','En el diborano, cada puente B–H–B tiene…',['cuatro electrones, como un doble enlace','dos electrones','uno'],1,'Para tres átomos.'],
['intermedio','La mica se separa en hojas porque comparte…',['tres oxígenos','ninguno, son tetraedros sueltos','cuatro oxígenos'],0,'Forma láminas.'],
['intermedio','El silicio se purifica convirtiéndolo en SiHCl_{3} porque…',['es más barato que la arena','es un sólido muy duro','se puede destilar'],2,'Hierve a 32 °C.'],
['carrera','Un borano con n + 2 pares de esqueleto es…',['nido','closo, sin huecos','aracno'],0,'Le falta un vértice.'],
['carrera','SiO_{2} es una red porque…',['el silicio es un metal pesado','el oxígeno no hace dobles enlaces','dos Si–O valen más que un Si=O'],2,r`$904$ frente a unos $640\ud{kJ/mol}$.`],
['carrera','En una zeolita hace falta un catión por cada…',['silicio de la red cristalina','aluminio','molécula de agua'],1,'Sustituye Al^{3+} a Si^{4+}.']],
resumen:['El carbono hace dobles enlaces; el silicio prefiere redes de enlaces sencillos.','Al boro le faltan electrones: enlaces de tres centros y jaulas.','Los silicatos se clasifican por los oxígenos compartidos.','Las reglas de Wade relacionan pares de esqueleto y geometría.'],
fuentes:[['OpenStax · Química 2ed, 18.3 Estructura y propiedades generales de los metaloides',OS+'18-3-estructura-y-propiedades-generales-de-los-metaloides'],['Wikipedia · Diborano',wiki('Diborano')],['Wikipedia · Silicato',wiki('Silicato')],['Wikipedia · Silicona',wiki('Silicona')]]
})

ampliar('Q09.04',{
minutos:55,
pregunta:'¿Por qué el nitrógeno del aire no hace casi nada y el fósforo blanco arde solo?',
clave:r`El N_{2} tiene un triple enlace de $945\ud{kJ/mol}$, el más fuerte entre dos átomos iguales. El fósforo no hace bien enlaces múltiples y se une en P_{4}, un tetraedro con ángulos de $60$° muy forzados. La misma diferencia separa al **oxígeno** (O_{2}, un gas) del **azufre** (S_{8}, un sólido amarillo). El segundo periodo hace dobles enlaces; el tercero, cadenas.`,
objetivos:['Explicar las formas de los elementos de los grupos 15 y 16.','Recorrer los estados de oxidación del nitrógeno.','Describir cómo se hacen los ácidos nítrico y sulfúrico.','Entender la química del ozono y los peróxidos.'],
requiere:['Q07.02','Q08.09','Q09.01'],
abre:['Q09.12','Q13.08','Q13.09'],
matematicas:[
{t:'De energía a longitud de onda',p:[
r`Un fotón de longitud $\lambda$ lleva por mol $E=\frac{N_Ahc}{\lambda}$, que es $\frac{119\,627}{\lambda}\ud{kJ/mol}$ con $\lambda$ en nm. Para romper un enlace de $498\ud{kJ/mol}$ hacen falta fotones de menos de $240\ud{nm}$: ultravioleta.`]}],
niveles:{
base:[
{t:'Nitrógeno: mucho y difícil de usar',p:[
r`El $78\ud{\%}$ del aire es N_{2}. Entra y sale de tus pulmones sin más. Las plantas lo necesitan, pero no pueden romperlo. Lo hacen los rayos, unas bacterias de las raíces de las legumbres y, desde 1910, las fábricas de **amoniaco**. Cerca de la mitad del nitrógeno de tu cuerpo ha pasado por una de ellas.`,
{tabla:{cab:['Compuesto','N. oxid. del N','Uso o efecto'],filas:[['NH_{3}','−3','Abonos, limpieza'],['N_{2}O','+1','Gas de la risa; efecto invernadero'],['NO','+2','Señal que dilata las arterias'],['NO_{2}','+4','Gas pardo del tráfico'],['HNO_{3}','+5','Abonos, explosivos']]}}]},
{t:'Fósforo, oxígeno y azufre',p:[
{lista:['**Fósforo blanco**: P_{4}, ceroso y venenoso. Se enciende solo por encima de 30 °C y se guarda bajo agua.','**Fósforo rojo**: cadenas. Estable; está en el rascador de las cajas de cerillas.','**Oxígeno**: la mitad de la masa de la corteza, casi toda en rocas.','**Ozono**, O_{3}: arriba nos protege del ultravioleta; a ras de suelo irrita los pulmones.','**Azufre**: anillos S_{8} amarillos. No huele. Lo que huele a huevo podrido es el H_{2}S.']},
r`Tus huesos son fosfato de calcio, y el ADN lleva fosfato en cada eslabón. El fosfato de los abonos sale de minas, sobre todo de Marruecos, y no tiene sustituto.`]}],
intermedio:[
{t:'Ácido nítrico en tres pasos',p:[
{pasos:[
['Quemar amoniaco',r`4 NH_{3} + 5 O_{2} → 4 NO + 6 H_{2}O, sobre una malla de platino y rodio a $850$ °C, en una milésima de segundo. Si dura más, sale N_{2}.`],
['Oxidar',r`2 NO + O_{2} → 2 NO_{2}. Va mejor en frío.`],
['Absorber',r`3 NO_{2} + H_{2}O → 2 HNO_{3} + NO. El NO vuelve al paso anterior.`]]},
r`Es el proceso Ostwald. El ácido acaba en nitrato de amonio, que es abono y, mal guardado, explosivo: en 2020 estallaron unas $2700\ud{t}$ en el puerto de Beirut. El tercer paso es una **dismutación**: el nitrógeno pasa de $+4$ a $+5$ y $+2$.`]},
{t:'Ácido sulfúrico: el más fabricado',p:[
r`Más de $250$ millones de toneladas al año, la mayor parte para abonos fosfatados. Se quema azufre, que sobra en las refinerías, y se hace el **método de contacto**:`,
{f:r`2SO_2+O_2\rightleftharpoons2SO_3\qquad\Delta H=-198\ud{kJ/mol}`},
r`Sobre V_{2}O_{5}, a unos $420$ °C y en varias capas con enfriamiento entre ellas: se pasa del $99,5\ud{\%}$. El SO_{3} no se echa en agua, porque haría una niebla imposible de recoger. Se disuelve en sulfúrico concentrado y después se diluye.`,
r`El ácido concentrado además **deshidrata**: convierte el azúcar en un carbón esponjoso. Diluirlo desprende $880\ud{kJ}$ por kilo; por eso se echa el ácido sobre el agua, poco a poco, y nunca al revés.`]},
{t:'Los ácidos del fósforo engañan',p:[
r`Solo son ácidos los hidrógenos unidos a **oxígeno**, no los unidos al fósforo:`,
{tabla:{cab:['Ácido','Estructura','H ácidos'],filas:[['H_{3}PO_{4}','OP(OH)_{3}','3'],['H_{3}PO_{3}','HPO(OH)_{2}','2'],['H_{3}PO_{2}','H_{2}PO(OH)','1']]}},
r`El fosfórico da su punto ácido a los refrescos de cola. Al calentarlo, dos moléculas pierden agua y se unen: P–O–P. Es el enlace del ATP ([[Q12.07]]).`]}],
carrera:[
{t:'Por qué cambia todo en el tercer periodo',p:[
r`Energías de enlace, en kJ/mol:`,
{tabla:{cab:['','Sencillo','Múltiple','Gana'],filas:[['N','160 (N–N)','945 (N≡N)','Un triple vale más que tres sencillos (480)'],['P','200 (P–P)','480 (P≡P)','Tres sencillos (600)'],['O','145 (O–O)','498 (O=O)','Un doble vale más que dos sencillos (290)'],['S','265 (S–S)','425 (S=S)','Dos sencillos (530)']]}},
r`Los enlaces N–N y O–O sencillos son débiles porque los pares libres de átomos tan pequeños se repelen. De ahí la fragilidad de la hidracina y de los peróxidos. El azufre hace cadenas largas: a $159$ °C los anillos S_{8} se abren y se enganchan en hilos de cientos de miles de átomos. El líquido amarillo se vuelve rojo y tan espeso que no cae al volcar el vaso.`]},
{t:'Oxígeno excitado',p:[
r`El O_{2} normal es un **triplete**: dos electrones desapareados. Por eso lo atrae un imán. Y por eso, aunque quemar un árbol sea muy favorable, el árbol no arde solo: las moléculas corrientes tienen los electrones emparejados, y la reacción de un triplete con ellas está prohibida por el espín.`,
r`Con $94\ud{kJ/mol}$ se pasa al **singlete**, que sí reacciona con dobles enlaces. Un colorante iluminado se los da. Así envejecen los aceites en botella transparente, y así funciona la terapia fotodinámica: se acumula el colorante en un tumor y se ilumina con luz roja.`]},
{t:'Ozono: fabricar y destruir',p:[
r`En la estratosfera, la luz de menos de $240\ud{nm}$ rompe O_{2}, y cada átomo se une a otra molécula. El ozono absorbe hasta $320\ud{nm}$ y nos protege. Un átomo de cloro lo destruye en cadena ([[Q06.06]]). Su enlace vale $1,5$ y su ángulo es de $117$°. Es un oxidante fortísimo ($2,08\ud{V}$) que depura agua sin dejar sabor. Debe fabricarse en el sitio, porque no se puede guardar.`]},
{t:'Más allá del octeto',p:[
r`El SF_{6} tiene seis enlaces y es tan inerte que se usa como aislante en la red eléctrica. Atrapa calor unas $24\,000$ veces más que el CO_{2} por kilo, y dura miles de años. No se recurre a los orbitales $d$, que tienen demasiada energía: los cálculos muestran enlaces muy polares, con el azufre cargado en positivo, y electrones repartidos entre varios centros.`,
r`El HSO_{3}F con SbF_{5} es un **superácido**: miles de millones de veces más fuerte que el sulfúrico. Consigue protonar hasta el metano. George Olah estudió en él los carbocationes y ganó el Nobel de 1994.`]}]},
formulas:[
{n:'Ostwald',f:r`4NH_3+5O_2\to4NO+6H_2O`,d:r`$\Delta H=-905\ud{kJ}$. Con platino y rodio.`},
{n:'Contacto',f:r`2SO_2+O_2\rightleftharpoons2SO_3`,d:r`$\Delta H=-198\ud{kJ}$. Con V_{2}O_{5}.`},
{n:'Fotón para romper un enlace',f:r`\lambda_{max}=\frac{119\,627}{D}`,d:r`En nm, con $D$ en kJ/mol.`},
{n:'Azufre y oxígeno',f:r`S_8+8O_2\to8SO_2`,d:r`$-297\ud{kJ}$ por mol de azufre.`}],
ejemplo:{t:'Ácido sulfúrico a partir de azufre',p:[
r`Una planta quema $500\ud{t}$ de azufre ($32,06$) al día con un rendimiento global del $99,5\ud{\%}$. ¿Cuánto H_{2}SO_{4} ($98,08$) hace? ¿Cuánto SO_{2} ($64,06$) se escapa?`,
{pasos:[
['Proporción','Un azufre da un H_{2}SO_{4}.'],
['Producción ideal',r`$500\cdot\frac{98,08}{32,06}=1530\ud{t}$.`],
['Real',r`$1530\cdot0,995=1522\ud{t}$.`],
['Pérdidas',r`$500\cdot0,005\cdot\frac{64,06}{32,06}=5,0\ud{t}$ de SO_{2} al día.`]]}],
fin:[r`Parece un rendimiento magnífico y aun así son cinco toneladas de gas irritante cada día. Por eso se añade una última torre que lo lava. El calor de las reacciones mueve turbinas: la planta vende electricidad.`],
comprueba:[['500*98.08/32.06*0.995',1522,''],['500*0.005*64.06/32.06',5,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué número de oxidación tiene el nitrógeno en N_{2}O_{5}?`,calc:'5*2/2',r:5,u:'',pista:'Cada oxígeno, −2.',sol:r`$2x-10=0$: $+5$.`},
{nivel:'base',p:r`¿Cuántos moles de OH^{−} neutralizan $0,20\ud{mol}$ de H_{3}PO_{3}?`,calc:'0.20*2',r:.4,u:'',pista:'Solo dos hidrógenos están en oxígenos.',sol:r`$0,20\cdot2=0,4\ud{mol}$.`},
{nivel:'intermedio',p:r`¿Cuántos kg de HNO_{3} ($63,01$) se pueden hacer con $1000\ud{kg}$ de NH_{3} ($17,03$), si el rendimiento es del $93\ud{\%}$?`,calc:'1000/17.03*63.01*0.93',r:3441,u:'',pista:'El NO se recircula: un N da un N.',sol:r`$3700\cdot0,93=3441\ud{kg}$.`},
{nivel:'intermedio',p:r`¿Qué longitud de onda máxima rompe el N≡N ($945\ud{kJ/mol}$)?`,calc:'6.022e23[1/mol]*6.626e-34[J*s]*2.998e8[m/s]/945[kJ/mol]',r:127,u:'nm',pista:r`$\frac{119\,627}{D}$.`,sol:r`$\frac{119\,627}{945}=127\ud{nm}$: ultravioleta lejano, que no llega al suelo.`},
{nivel:'carrera',p:r`¿A qué longitud de onda emite el oxígeno singlete al volver a triplete ($94,3\ud{kJ/mol}$)?`,calc:'119627/94.3',r:1269,u:'',pista:r`$\frac{119\,627}{E}$.`,sol:r`$1269\ud{nm}$, infrarrojo cercano. Así se detecta.`},
{nivel:'carrera',p:r`¿Cuántos kJ se liberan por mol de P_{4} al formarse desde P_{2}? P≡P vale $480$ y P–P, $200$.`,calc:'6*200-2*480',r:240,u:'',pista:'P_{4} tiene seis enlaces.',sol:r`2 P_{2} → P_{4}: $1200-960=240\ud{kJ}$.`}],
errores:[
['Contar todos los H de un oxoácido como ácidos','Los unidos al fósforo no lo son.'],
['Pensar que el ozono es siempre bueno, o siempre malo','Depende de dónde esté: arriba protege, abajo irrita.'],
['Echar agua sobre ácido sulfúrico','Hierve y salpica. Se echa el ácido sobre el agua.']],
test:[
['base','El N_{2} reacciona poco por…',['su triple enlace','ser un gas noble como el argón','su color'],0,r`$945\ud{kJ/mol}$.`],
['base','El olor a huevo podrido es de…',['azufre puro, el elemento','dióxido de azufre','H_{2}S'],2,'El azufre no huele.'],
['base','El ácido más fabricado del mundo es…',['el nítrico, para explosivos','el sulfúrico','el cítrico'],1,'Casi todo para abonos.'],
['intermedio','En 3 NO_{2} + H_{2}O → 2 HNO_{3} + NO, el nitrógeno…',['solo se oxida, por el agua','dismuta','no cambia'],1,'De +4 a +5 y +2.'],
['intermedio','El H_{3}PO_{2} tiene de hidrógenos ácidos…',['uno','dos, los unidos al fósforo','tres'],0,'Solo uno está en un OH.'],
['intermedio','En el método de contacto se enfría entre capas porque…',['el catalizador se funde a 100 °C','el SO_{2} es un líquido','la reacción da calor'],2,'Y el calor la frena.'],
['carrera','El enlace O–O sencillo es débil por…',['la repulsión de pares libres','la gran masa del oxígeno','el espín de los núcleos'],0,'Son átomos muy pequeños.'],
['carrera','La madera no arde sola en el aire porque el O_{2}…',['está muy diluido en nitrógeno','no es un oxidante fuerte','es un triplete'],2,'Su reacción está prohibida por espín.'],
['carrera','Los enlaces del SF_{6} se explican hoy con…',['seis orbitales d llenos del azufre','electrones en varios centros','enlaces de hidrógeno'],1,'Muy polares.']],
resumen:['En el segundo periodo ganan los enlaces múltiples; en el tercero, los sencillos.','El nitrógeno recorre de −3 a +5; por eso hay tantos óxidos.','Nítrico y sulfúrico se hacen oxidando con catalizador.','El O_{2} es un triplete: reacciona despacio aunque sea favorable.'],
fuentes:[['OpenStax · Química 2ed, 18.7 Nitrógeno',OS+'18-7-incidencia-preparacion-y-propiedades-del-nitrogeno'],['OpenStax · Química 2ed, 18.10 Azufre',OS+'18-10-incidencia-preparacion-y-propiedades-del-azufre'],['Wikipedia · Ácido sulfúrico',wiki('Ácido sulfúrico')],['Wikipedia · Ozono',wiki('Ozono')]]
})

ampliar('Q09.05',{
minutos:45,
pregunta:'¿Por qué el flúor ataca al vidrio y la sartén antiadherente está llena de flúor?',
clave:r`A los **halógenos** les falta un electrón para llenar la capa, y el flúor es el que más tira. Como elemento reacciona con casi todo. Pero una vez unido al carbono forma el enlace sencillo más fuerte de la química orgánica, $485\ud{kJ/mol}$, y ya no lo suelta. Lo que hace peligroso al elemento es lo que hace tan estables a sus compuestos.`,
objetivos:['Comparar los halógenos y su poder oxidante.','Explicar la acidez del HF y de los oxoácidos del cloro.','Predecir la forma de los interhalógenos.','Entender la desinfección con cloro.'],
requiere:['Q03.04','Q07.06','Q08.04'],
abre:['Q10.05','Q13.09','Q13.11'],
matematicas:[
{t:'Partes por millón en agua',p:[
r`Un litro de agua pesa un millón de miligramos, así que $1\ud{mg/L}$ es $1\ud{ppm}$. Para dejar $50\ud{m^3}$ de piscina con $2\ud{mg/L}$ hacen falta $50\,000\cdot2=100\,000\ud{mg}$, es decir, $100\ud{g}$.`]}],
niveles:{
base:[
{t:'La familia',p:[
{tabla:{cab:['Elemento','A 25 °C','Color','Dónde está'],filas:[['Flúor','Gas','Amarillo muy pálido','Dentífrico, teflón'],['Cloro','Gas','Verde amarillento','Sal, lejía, PVC'],['Bromo','Líquido','Rojo oscuro','Mar Muerto, retardantes de llama'],['Yodo','Sólido','Gris; vapor violeta','Algas, tiroides']]}},
r`Van por parejas: F_{2}, Cl_{2}. Al bajar, las moléculas son mayores, se atraen más y pasan de gas a sólido. «Halógeno» significa «que forma sales»: con un metal, ganan un electrón y dan fluoruros, cloruros, bromuros y yoduros.`,
r`Cada uno desplaza a los que tiene debajo. Si se burbujea cloro en agua con yoduro, aparece el color pardo del yodo:`,
{f:r`Cl_2+2I^-\to2Cl^-+I_2`},
r`El yodo se descubrió en 1811 en cenizas de algas. Sin él, la glándula tiroides se hincha: por eso se yoda la sal.`]},
{t:'Cloro para vivir más',p:[
r`Echar una pizca de cloro al agua acabó con el cólera y el tifus en las ciudades. Es una de las medidas que más vidas han salvado. En una piscina lo que mata bacterias es el **ácido hipocloroso**, HClO. El olor fuerte «a cloro» no es señal de limpieza: son **cloraminas**, que se forman al reaccionar con sudor y orina.`]}],
intermedio:[
{t:'Oxidantes de arriba abajo',p:[
{tabla:{cab:['Par','E° (V)','Enlace X–X (kJ/mol)','Hidratación de X^{−} (kJ/mol)'],filas:[['F_{2}/F^{−}','+2,87','158','−506'],['Cl_{2}/Cl^{−}','+1,36','242','−364'],['Br_{2}/Br^{−}','+1,09','193','−337'],['I_{2}/I^{−}','+0,54','151','−296']]}},
r`El cloro tiene más afinidad electrónica que el flúor, y aun así el flúor oxida mucho más. Dos motivos: su enlace es débil, porque los pares libres se estorban, y su ion, tan pequeño, se hidrata muchísimo.`,
r`El F_{2} no se puede sacar oxidando fluoruros con otro reactivo, porque no hay nada más fuerte. Se obtiene por electrólisis de KF disuelto en HF, sin agua. Henri Moissan lo logró en 1886, después de que varios químicos murieran en el intento.`]},
{t:'Los ácidos',p:[
r`HCl, HBr y HI son fuertes. El **HF es débil** (pKa $3,2$): su enlace es fuertísimo y los iones quedan pegados por enlaces de hidrógeno. Débil no quiere decir inofensivo. Atraviesa la piel casi sin doler, atrapa el calcio de la sangre como CaF_{2} y puede parar el corazón. También disuelve el vidrio: $SiO_2+6HF\to H_2SiF_6+2H_2O$.`,
r`En los **oxoácidos**, cada oxígeno de más tira de electrones y reparte la carga del anión:`,
{tabla:{cab:['Ácido','N. oxid. del Cl','pKa'],filas:[['HClO','+1','7,5'],['HClO_{2}','+3','2,0'],['HClO_{3}','+5','−1'],['HClO_{4}','+7','−10']]}},
r`Una regla sencilla: pKa $\approx8-5p$, donde $p$ es el número de oxígenos sin hidrógeno.`]},
{t:'El pH de una piscina',p:[
r`El HClO desinfecta unas cien veces mejor que el ClO^{−}. A pH $7,5$ hay mitad de cada; a pH $8,5$, solo un $9\ud{\%}$ de HClO. Por eso no sirve de nada echar más cloro si el pH está alto. Se ajusta entre $7,2$ y $7,6$.`]}],
carrera:[
{t:'Interhalógenos',p:[
r`Los halógenos se combinan entre sí: un átomo grande en el centro y un número impar de pequeños alrededor. El modelo RPECV acierta las formas:`,
{tabla:{cab:['Molécula','Pares libres','Forma'],filas:[['ClF_{3}','2','En T'],['BrF_{5}','1','Pirámide cuadrada'],['IF_{7}','0','Bipirámide pentagonal'],['I_{3}^{−}','3','Lineal']]}},
r`El ClF_{3} prende fuego al hormigón, al agua y al amianto. Se usa, con muchísimo cuidado, para limpiar cámaras en las fábricas de chips. El I_{3}^{−}, en cambio, es inofensivo: se mete en la hélice del almidón y da el azul oscuro de las valoraciones con yodo.`]},
{t:'El enlace de halógeno',p:[
r`En un enlace C–I, los electrones se acumulan en un cinturón alrededor del yodo y dejan la punta algo positiva: el **hueco sigma**. Esa punta atrae a un oxígeno o un nitrógeno en línea recta, a $180$°. Vale entre $5$ y $40\ud{kJ/mol}$, crece F < Cl < Br < I y es más direccional que el de hidrógeno. Tus hormonas tiroideas, con yodo, encajan en sus receptores gracias a él. Se usa para diseñar fármacos.`]},
{t:'Uranio y flúor',p:[
r`Para enriquecer uranio se necesita un gas. El UF_{6} sublima a $56$ °C, y el flúor tiene un solo isótopo natural: toda diferencia de masa viene del uranio. La razón de velocidades es $\sqrt{\frac{352}{349}}=1,0043$. Con una ventaja tan pequeña harían falta más de mil etapas de difusión; las centrifugadoras necesitan muchas menos.`]},
{t:'Demasiado estables',p:[
{lista:['Los **CFC** no se queman ni son tóxicos, y por eso se pusieron en todas las neveras. Como nada los rompe abajo, llegan a la estratosfera, y allí el ultravioleta suelta el cloro ([[Q06.06]]). El Protocolo de Montreal los prohibió y el ozono se recupera.','Los **PFAS** son cadenas con C–F, que repelen agua y grasa. No se degradan: están en la sangre de casi toda la población. La Unión Europea limita en el agua potable la suma de veinte de ellos a 0,1 µg/L.','Los **HFC** no dañan el ozono, pero calientan miles de veces más que el CO_{2}. Se están retirando.']},
r`En una sartén, el teflón ya formado es inerte. El problema está en las sustancias empleadas para fabricarlo, y en calentarla vacía por encima de $350$ °C, cuando suelta gases irritantes.`,
r`La lección se repite: al aprobar una sustancia hay que preguntar también cuánto tarda en desaparecer.`]}]},
formulas:[
{n:'Fracción de HClO',f:r`\frac{[HClO]}{C}=\frac{1}{1+10^{pH-pK_a}}`,d:r`$pK_a=7,5$.`},
{n:'Regla de Pauling para oxoácidos',f:r`pK_a\approx8-5p`,d:r`$p$: oxígenos sin hidrógeno. Error de una unidad.`},
{n:'Separación por difusión',f:r`\alpha=\sqrt{\frac{M_2}{M_1}}`,d:r`Por etapa. Tras $N$ etapas, $\alpha^N$.`}],
ejemplo:{t:'Poner a punto una piscina',p:[
r`Una piscina de $60\ud{m^3}$ tiene pH $8,2$ y $1,5\ud{mg/L}$ de cloro libre total. ¿Cuánto HClO hay? ¿Qué pasa si se baja el pH a $7,2$? ¿Cuánto cloro habría que añadir, sin tocar el pH, para lograr lo mismo?`,
{pasos:[
['A pH 8,2',r`$\frac{1}{1+10^{0,7}}=0,166$: $0,25\ud{mg/L}$ útiles.`],
['A pH 7,2',r`$\frac{1}{1+10^{-0,3}}=0,666$: $1,00\ud{mg/L}$.`],
['Sin tocar el pH',r`Habría que llegar a $\frac{1,00}{0,166}=6,0\ud{mg/L}$.`],
['Añadido',r`$(6,0-1,5)\cdot60=270\ud{g}$ de cloro.`]]}],
fin:[r`Un vaso de ácido hace el trabajo de un cuarto de kilo de cloro. Y con $6\ud{mg/L}$ se irritan los ojos y se destiñen los bañadores.`],
comprueba:[['1.5/(1+10^(-0.3))',.999,''],['(0.999/0.1663-1.5)*60',270.4,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué número de oxidación tiene el cloro en NaClO_{3}?`,calc:'3*2-1',r:5,u:'',pista:'Sodio +1, oxígeno −2.',sol:r`$1+x-6=0$: $+5$.`},
{nivel:'base',p:r`¿Cuántos gramos de cloro hacen falta para poner $2,0\ud{mg/L}$ en $75\ud{m^3}$ de agua?`,calc:'2.0*75',r:150,u:'',pista:r`$1\ud{mg/L}$ es $1\ud{g/m^3}$.`,sol:r`$2,0\cdot75=150\ud{g}$.`},
{nivel:'intermedio',p:r`¿Qué voltaje estándar tiene Cl_{2} + 2 Br^{−} → 2 Cl^{−} + Br_{2}?`,calc:'1.36[V]-1.09[V]',r:.27,u:'V',pista:'Cátodo menos ánodo.',sol:r`$1,36-1,09=0,27\ud{V}$. Así se extrae bromo del agua de mar.`},
{nivel:'intermedio',p:r`¿Qué porcentaje del cloro está como HClO a pH $7,0$?`,calc:'100/(1+10^(-0.5))',r:76,u:'',pista:r`$pH-pK_a=-0,5$.`,sol:r`$\frac{1}{1+0,316}=0,76$: $76\ud{\%}$.`},
{nivel:'carrera',p:r`¿Cuántas etapas de difusión, con $\alpha=1,0043$, hacen falta para multiplicar la razón isotópica por $5,0$?`,calc:'ln(5.0)/ln(1.0043)',r:375,u:'',pista:r`$\alpha^N=5$.`,sol:r`$\frac{1,609}{0,004291}=375$ etapas ideales. En la realidad, más del triple, porque en cada una solo pasa parte del gas.`},
{nivel:'carrera',p:r`¿Qué concentración de HF, en mol/L, da un pH de $2,0$? ($pK_a=3,2$.)`,calc:'0.01^2/10^(-3.2)+0.01',r:.168,u:'',pista:r`$c=\frac{h^2}{K_a}+h$.`,sol:r`$\frac{10^{-4}}{6,31\cdot10^{-4}}+0,01=0,168\ud{M}$. Con HCl bastaría $0,01$.`}],
errores:[
['Creer que un ácido débil no es peligroso','El HF es débil y una quemadura pequeña puede matar.'],
['Echar más cloro cuando la piscina huele','El olor es de cloraminas; suele faltar cloro libre, o sobrar pH.'],
['Confundir cloro y cloruro','Uno es un gas oxidante; el otro está en la sal.']],
test:[
['base','A temperatura ambiente, el bromo es…',['un gas','un líquido','un sólido gris'],1,'Rojo oscuro y muy volátil.'],
['base','Si se burbujea Cl_{2} en una disolución de KI…',['aparece yodo','no pasa nada','aparece flúor'],0,'El cloro oxida al yoduro.'],
['base','Lo que desinfecta una piscina es sobre todo…',['el cloruro','la cloramina','el ácido hipocloroso'],2,'HClO, sin carga, entra en las bacterias.'],
['intermedio','El F_{2} oxida más que el Cl_{2} por…',['su enlace débil y la gran hidratación del F^{−}','su mayor afinidad electrónica','su mayor masa'],0,'En afinidad gana el cloro.'],
['intermedio','De estos ácidos, el más fuerte es…',['HClO','HClO_{2}','HClO_{4}'],2,'Más oxígenos reparten la carga.'],
['intermedio','Si sube el pH de una piscina, el cloro…',['se evapora entero','desinfecta peor','desinfecta mejor'],1,'Pasa a ClO^{−}.'],
['carrera','La forma del ClF_{3} es…',['triangular plana','en T','tetraédrica'],1,'Con dos pares libres en el plano ecuatorial.'],
['carrera','En un enlace de halógeno, el yodo actúa…',['como zona positiva, por su hueco sigma','cediendo un protón','como base de Lewis'],0,'Atrae al par libre de otro átomo.'],
['carrera','Los CFC dañan el ozono porque…',['reaccionan con él a ras de suelo','calientan el aire','duran lo bastante para llegar arriba'],2,'Allí el ultravioleta suelta el cloro.']],
resumen:['Los halógenos ganan un electrón; el poder oxidante baja del flúor al yodo.','El HF es un ácido débil y muy peligroso.','Más oxígenos hacen más fuerte a un oxoácido.','La estabilidad del enlace C–F es útil y, en el ambiente, un problema.'],
fuentes:[['OpenStax · Química 2ed, 18.11 Halógenos',OS+'18-11-incidencia-preparacion-y-propiedades-de-los-halogenos'],['Wikipedia · Halógenos',wiki('Halógenos')],['Wikipedia · Flúor',wiki('Flúor')],['Wikipedia · Interhalógeno',wiki('Interhalógeno')]]
})

ampliar('Q09.06',{
minutos:50,
pregunta:'¿Por qué el hierro tiene dos iones, el manganeso seis y el calcio solo uno?',
clave:r`Porque los **metales de transición** van llenando los orbitales $d$, que tienen casi la misma energía que los $s$ de la capa siguiente. Pueden soltar más o menos electrones según con quién estén. De ahí salen sus colores, su magnetismo y su talento como catalizadores: cambiar de estado de oxidación les cuesta poco.`,
objetivos:['Relacionar la configuración d con los estados de oxidación.','Explicar las tendencias de radio y de punto de fusión.','Entender cómo se extraen el hierro, el titanio y el cinc.','Conocer la química de los lantánidos.'],
requiere:['Q01.05','Q02.07','Q06.02'],
abre:['Q09.07','Q13.03'],
matematicas:[
{t:'La temperatura a la que algo empieza a ir solo',p:[
r`$\Delta G=\Delta H-T\Delta S$. Si $\Delta H$ y $\Delta S$ son positivas, la reacción va sola por encima de $T=\frac{\Delta H}{\Delta S}$. Con $\Delta H=370\ud{kJ}$ y $\Delta S=309\ud{J/K}$: $1197\ud{K}$. Cuidado con las unidades: hay que pasar los kJ a J.`]}],
niveles:{
base:[
{t:'Los metales de siempre',p:[
r`Hierro, cobre, plata, oro, níquel, cinc, titanio, wolframio: los metales de las herramientas, las monedas y los cables. Son duros, densos y conducen bien. Ocupan el centro de la tabla.`,
r`Sus sales tienen color, al contrario que las del grupo 1 o 2:`,
{tabla:{cab:['Ion en agua','Color','Ejemplo'],filas:[['Cu^{2+}','Azul','Sulfato para las viñas'],['Ni^{2+}','Verde','Baños de niquelado'],['Co^{2+}','Rosa','Indicador de humedad'],['Fe^{3+}','Amarillo pardo','Herrumbre'],['MnO_{4}^{−}','Violeta','Permanganato'],['Zn^{2+}','Ninguno','Cremas solares (ZnO)']]}},
r`El cinc no da color porque tiene los $d$ llenos. Muchas gemas son un cristal incoloro con una traza de estos metales: el rubí es óxido de aluminio con un $1\ud{\%}$ de cromo.`]},
{t:'Hierro: del mineral al acero',p:[
r`En el **alto horno** se echan mineral, carbón de coque y caliza por arriba, y aire caliente por abajo. El carbón da CO, y este quita el oxígeno:`,
{f:r`Fe_2O_3+3CO\to2Fe+3CO_2`},
r`Sale **arrabio**, con un $4\ud{\%}$ de carbono, duro y quebradizo. Soplando oxígeno se quema casi todo el carbono y queda acero. La caliza se lleva la arena del mineral en forma de escoria, que acaba en el cemento. Cada tonelada de acero emite casi dos de CO_{2}: un $7\ud{\%}$ del total mundial. Ya hay plantas piloto que usan hidrógeno en lugar de CO.`]}],
intermedio:[
{t:'Estados de oxidación',p:[
r`Al ionizarse pierden primero los $4s$: el Fe ($3d^64s^2$) da Fe^{2+} ($3d^6$) y Fe^{3+} ($3d^5$). El máximo crece hasta el manganeso y luego baja, porque los electrones $d$ están cada vez más sujetos al núcleo:`,
{tabla:{cab:['Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn'],filas:[['+3','+4','+5','+6','+7','+3 (+6)','+3','+2','+2','+2'],['solo','+3','+4, +3, +2','+3','+4, +2','+2','+2','—','+1','solo']]}},
r`La primera fila es el máximo habitual; la segunda, otros corrientes. Los estados altos solo aparecen con O o F, y son oxidantes: CrO_{4}^{2−}, MnO_{4}^{−}. Al bajar en el grupo ocurre lo contrario que en el bloque $p$: los altos son **más** estables. El WO_{3} es tranquilo; el CrO_{3} prende fuego al alcohol.`]},
{t:'Tamaños y puntos de fusión',p:[
r`El radio cambia poco a lo largo de la fila: cada electrón $d$ apantalla mal y el núcleo encoge el átomo. Por eso se mezclan tan bien en aleaciones. El punto de fusión sube hasta la mitad de la fila, cuando hay más electrones desapareados para enlazar, y luego baja. El wolframio, a $3422$ °C, es el récord; el mercurio es líquido ([[Q02.09]]).`,
r`Entre la segunda y la tercera fila apenas hay diferencia de tamaño: catorce **lantánidos** por medio han ido encogiendo los átomos (**contracción lantánida**). Zirconio y hafnio son tan parecidos que separarlos lleva cientos de pasos. Y hay que hacerlo: en un reactor nuclear, uno deja pasar los neutrones y el otro se los traga.`]}],
carrera:[
{t:'Diagramas de Ellingham',p:[
r`Se dibuja $\Delta G$ de formar cada óxido, por mol de O_{2}, frente a la temperatura. Un metal quita el oxígeno a cualquiera que esté por encima de su línea.`,
{figura:grafica({x:[0,2000],y:[-1200,0],ejeX:'temperatura (°C)',ejeY:'ΔG (kJ por mol de O₂)',titulo:'Diagrama de Ellingham simplificado',series:[{f:t=>-544+.13*(t+273),nombre:'2 Fe → 2 FeO'},{f:t=>-702+.2*(t+273),nombre:'2 Zn → 2 ZnO'},{f:t=>-1117+.209*(t+273),nombre:'Al → Al₂O₃'},{f:t=>-221-.179*(t+273),nombre:'2 C → 2 CO',color:'var(--tinta)',raya:true}]}),pie:'Casi todas suben, porque se gasta gas. La del carbono baja, porque se forma más gas. Rectas aproximadas, sin cambios de fase.'},
r`La línea del carbono baja y acaba cortando a casi todas. Ahí está media historia de la metalurgia: a más calor, más metales al alcance. El hierro cede hacia $750$ °C. Para el aluminio harían falta $2000$ °C, y además formaría carburo: por eso se usa electricidad ([[Q08.06]]).`]},
{t:'Titanio: abundante y caro',p:[
r`Es el noveno elemento de la corteza, pero con carbón da TiC. El proceso **Kroll** lo convierte en TiCl_{4}, un líquido que se destila, y lo reduce con magnesio a $850$ °C en argón: $TiCl_4+2Mg\to Ti+2MgCl_2$. Va por lotes, tarda días y gasta unas diez veces más energía por kilo que el acero. Por eso se reserva para aviones, prótesis y submarinos.`,
r`El **níquel** tiene un truco propio (Mond, 1890): con CO a $50$ °C forma Ni(CO)_{4}, un gas que arrastra solo al níquel. A $230$ °C se deshace y deja el metal con un $99,99\ud{\%}$. El gas es letal en partes por millón.`]},
{t:'Lantánidos',p:[
r`Casi todos son $+3$. Sus electrones $4f$ están enterrados y no participan en los enlaces. De ahí tres consecuencias:`,
{lista:['Se parecen tanto que se separan con cientos de etapas de extracción líquido-líquido.','Sus espectros tienen líneas **finas**, como las de un átomo suelto: europio para el rojo, terbio para el verde, neodimio para el láser.','Conservan todo el magnetismo de espín y orbital. Con hierro y boro, el neodimio da los imanes más fuertes: los de turbinas, altavoces y motores eléctricos.']},
r`No son tan raros: el cerio abunda como el cobre. Lo raro es encontrarlos concentrados y separarlos sin contaminar ([[Q02.10]]). El cerio tiene además un $+4$, y el óxido que va y viene entre los dos guarda oxígeno en los catalizadores de los coches.`]},
{t:'Por qué catalizan',p:[
r`Reúnen tres cosas: orbitales $d$ parcialmente llenos que dan y reciben electrones, varios estados de oxidación de energía parecida y sitios libres donde se pegan las moléculas. El hierro rompe el N_{2}; el níquel hidrogena aceites; el platino y el rodio limpian el humo del coche. El enlace con la superficie tiene que ser intermedio: ni tan débil que nada se pegue, ni tan fuerte que nada se vaya ([[Q06.07]]).`]}]},
formulas:[
{n:'Temperatura de inversión',f:r`T=\frac{\Delta H^\circ}{\Delta S^\circ}`,d:r`Desde donde $\Delta G^\circ<0$, si las dos son positivas.`},
{n:'Reducción con carbono',f:r`MO+C\to M+CO`,d:'La entropía del CO empuja al calentar.'},
{n:'Momento magnético de solo espín',f:r`\mu=\sqrt{n(n+2)}\;\mu_B`,d:r`$n$: electrones desapareados. Falla en los lantánidos.`}],
ejemplo:{t:'¿A qué temperatura se saca cinc con carbón?',p:[
r`ZnO + C → Zn(g) + CO. Entalpías de formación en kJ/mol: ZnO $-350,5$; CO $-110,5$; Zn(g) $+130,4$. Entropías en J/(mol·K): ZnO $43,7$; C $5,7$; Zn(g) $161,0$; CO $197,7$.`,
{pasos:[
['Entalpía',r`$130,4-110,5+350,5=370,4\ud{kJ}$.`],
['Entropía',r`$161,0+197,7-43,7-5,7=309,3\ud{J/K}$.`],
['Temperatura',r`$\frac{370\,400}{309,3}=1198\ud{K}$, $924$ °C.`],
['Ebullición del cinc',r`$907$ °C: sale como vapor.`]]}],
fin:[r`Por eso se conocieron antes el cobre y el hierro: el cinc se escapaba por la chimenea y se volvía a oxidar. En la India medieval ya se condensaba en recipientes cerrados. El latón, sin embargo, es mucho más antiguo: se hacía calentando cobre con mineral de cinc.`],
comprueba:[['370.4[kJ/mol]/309.3[J/mol/K]',1197.5,'K'],['130.4-110.5+350.5',370.4,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos electrones $d$ tiene el Co^{2+} (Co: $3d^74s^2$)?`,calc:'7',r:7,u:'',pista:'Se van los 4s.',sol:r`Pierde los dos $4s$ y queda $3d^7$: $7$.`},
{nivel:'base',p:r`¿Cuántos kg de hierro ($55,85$) hay en $1000\ud{kg}$ de Fe_{2}O_{3} ($159,7$)?`,calc:'1000*2*55.85/159.7',r:699,u:'',pista:'Dos hierros por fórmula.',sol:r`$1000\cdot0,699=699\ud{kg}$.`},
{nivel:'intermedio',p:r`¿Qué momento magnético, en magnetones, tiene el Mn^{2+} ($3d^5$, cinco desapareados)?`,calc:'sqrt(5*7)',r:5.92,u:'',pista:r`$\sqrt{n(n+2)}$.`,sol:r`$\sqrt{35}=5,92$.`},
{nivel:'intermedio',p:r`¿Cuántos kg de magnesio ($24,31$) hacen falta para obtener $100\ud{kg}$ de titanio ($47,87$) por el método Kroll?`,calc:'100/47.87*2*24.31',r:101.6,u:'',pista:'Dos magnesios por titanio.',sol:r`$2,089\ud{kmol}\cdot2\cdot24,31=101,6\ud{kg}$: más de un kilo por kilo.`},
{nivel:'carrera',p:r`Con las rectas del diagrama, $-544+0,13T$ para el FeO y $-221-0,179T$ para el CO, ¿a qué temperatura se cortan?`,calc:'(544-221)/(0.13+0.179)',r:1045,u:'',pista:'Iguala.',sol:r`$\frac{323}{0,309}=1045\ud{K}$, unos $770$ °C.`},
{nivel:'carrera',p:r`¿Qué $\Delta G$, en kJ por mol de O_{2}, tiene $\frac43$ Al + O_{2} → $\frac23$ Al_{2}O_{3} a $1000$ °C? Usa $-1117+0,209T$.`,calc:'-1117+0.209*1273',r:-851,u:'',pista:'T en kelvin.',sol:r`$-1117+266=-851\ud{kJ}$. El aluminio le quita el oxígeno al hierro: es la reacción de la **termita**, que suelda raíles.`}],
errores:[
['Quitar antes los electrones d que los s','Al ionizarse se van primero los 4s.'],
['Creer que las tierras raras son escasas','Están dispersas y cuesta separarlas.'],
['Pensar que todo ion de transición tiene color','Con los d vacíos o llenos no lo hay por esa vía: Sc^{3+}, Zn^{2+}.']],
test:[
['base','El color de un rubí se debe a…',['una traza de cromo','el óxido de aluminio puro','el hierro fundido'],0,'El óxido de aluminio puro es incoloro.'],
['base','En el alto horno, lo que quita el oxígeno al mineral es…',['el aire','la caliza','el CO'],2,'Sale del carbón.'],
['base','El Zn^{2+} no da color porque…',['no se disuelve','tiene los d llenos','es muy pequeño'],1,'No hay saltos d-d.'],
['intermedio','Fe^{3+} tiene la configuración…',['3d³4s²','3d⁵','3d⁶'],1,'Se van los dos 4s y un 3d.'],
['intermedio','Al bajar en un grupo del bloque d, los estados de oxidación altos son…',['más estables','menos estables','imposibles'],0,'Al revés que en el bloque p.'],
['intermedio','Zirconio y hafnio se parecen tanto por…',['tener la misma masa','ser radiactivos','la contracción lantánida'],2,'Tienen casi el mismo tamaño.'],
['carrera','En un diagrama de Ellingham, la línea de 2 C + O_{2} → 2 CO baja porque…',['aumentan los moles de gas','el carbón se funde','el CO es un sólido'],0,r`$\Delta S>0$ y $-T\Delta S$ crece.`],
['carrera','El titanio no se reduce con carbón porque…',['no hay mineral suficiente','formaría carburo','se evapora'],1,'Por eso se usa magnesio sobre el cloruro.'],
['carrera','Los espectros de los lantánidos tienen líneas finas porque…',['son elementos muy puros','están muy fríos','los 4f están protegidos del entorno'],2,'Casi no notan a sus vecinos.']],
resumen:['Los electrones d permiten varios estados de oxidación.','Color, magnetismo y catálisis vienen de orbitales d a medio llenar.','Ellingham dice qué reductor sirve y a qué temperatura.','En los lantánidos los 4f quedan escondidos: química igual y espectros finos.'],
fuentes:[['OpenStax · Química 2ed, 19.1 Metales de transición y sus compuestos',OS+'19-1-incidencia-preparacion-y-propiedades-de-los-metales-de-transicion-y-sus-compuestos'],['Wikipedia · Metal de transición',wiki('Metal de transición')],['Wikipedia · Contracción lantánida',wiki('Contracción lantánida')],['Wikipedia · Lantánidos',wiki('Lantánidos')]]
})

ampliar('Q09.07',{
minutos:55,
pregunta:'¿Por qué al echar amoniaco sobre el sulfato de cobre el azul se vuelve mucho más intenso?',
clave:r`Porque el cobre cambia de compañía. En agua lleva moléculas de H_{2}O alrededor; el amoniaco las sustituye y se forma [Cu(NH_{3})_{4}(H_{2}O)_{2}]^{2+}. Un **complejo** es un metal central que acepta pares de electrones de varios **ligandos**. Así viajan el hierro en la sangre y el calcio en un detergente.`,
objetivos:['Identificar metal, ligandos, índice de coordinación y carga.','Nombrar y formular complejos.','Usar constantes de formación.','Explicar el efecto quelato y el HSAB.'],
requiere:['Q07.04','Q07.10','Q02.08','Q09.06'],
abre:['Q09.08','Q09.09','Q09.11','Q09.12','Q11.03'],
matematicas:[
{t:'Constantes enormes y logaritmos',p:[
r`Las constantes de formación van de $10^2$ a $10^{50}$, así que se dan como $\log\beta$. Si las etapas tienen $K_1,K_2\dots$, $\beta=K_1K_2\cdots$ y los logaritmos se suman: $4,1+3,5+2,9+2,1=12,6$. Para pasar a energía: $\Delta G^\circ=-5,71\log\beta\ud{kJ/mol}$ a $25$ °C.`]}],
niveles:{
base:[
{t:'Un centro y sus acompañantes',p:[
r`En [Co(NH_{3})_{6}]Cl_{3} hay un ion Co^{3+} rodeado de seis amoniacos. Forman un bloque que no se separa en agua: la **esfera de coordinación**, lo que va entre corchetes. Fuera quedan los cloruros, libres.`,
{lista:['**Ligando**: lo que se une, con un par libre. H_{2}O, NH_{3}, Cl^{−}, CN^{−}, CO.','**Índice de coordinación**: cuántos enlaces recibe el metal. Los más comunes, 6 y 4.','**Carga**: la del metal más la de los ligandos.']},
r`Alfred Werner lo demostró hacia 1893 con un experimento sencillo: añadir nitrato de plata y pesar el AgCl. De [Co(NH_{3})_{6}]Cl_{3} precipitan tres cloruros; de [Co(NH_{3})_{5}Cl]Cl_{2}, solo dos. El tercero está atado al cobalto.`,
{tabla:{cab:['Índice','Forma','Ejemplo'],filas:[['2','Lineal','[Ag(NH_{3})_{2}]^{+}'],['4','Tetraedro','[CoCl_{4}]^{2−}'],['4','Cuadrado plano','[PtCl_{4}]^{2−}'],['6','Octaedro','[Fe(CN)_{6}]^{4−}']]}}]},
{t:'Poner nombre',p:[
{pasos:[
['Ligandos primero','Por orden alfabético, sin contar los prefijos.'],
['Sus nombres','Neutros: agua (acua), NH_{3} (ammin), CO (carbonil). Negativos, en -o: cloruro o cloro, ciano, hidroxo.'],
['Cuántos','di, tri, tetra, penta, hexa.'],
['Metal','Con su nombre, o acabado en -ato si el complejo es negativo.'],
['Número de oxidación','En romanos y entre paréntesis.']]},
r`K_{4}[Fe(CN)_{6}] es hexacianoferrato(II) de potasio. [Co(NH_{3})_{6}]Cl_{3}, cloruro de hexaamminocobalto(III). En libros recientes verás «clorido» y «cianido»: es la recomendación actual de la IUPAC. Las dos formas conviven.`,
r`Para pasar del nombre a la fórmula se hace al revés: primero el metal, luego los ligandos y al final la carga, sumando. Tetracloroplatinato(II) es Pt^{2+} con cuatro Cl^{−}: [PtCl_{4}]^{2−}. Si va con potasio, hacen falta dos K^{+} para compensar.`]}],
intermedio:[
{t:'Ligandos con varias manos',p:[
r`Un ligando que se agarra por varios átomos es un **quelato**, del griego «pinza». La etilendiamina (en) tiene dos; el EDTA^{4−}, seis, y envuelve al metal entero. Forman complejos mucho más estables:`,
{tabla:{cab:['Complejo','log β','Partículas que libera'],filas:[['[Ni(NH_{3})_{6}]^{2+}','8,6','6 entran, 6 salen'],['[Ni(en)_{3}]^{2+}','18,3','3 entran, 6 salen'],['[Ni(EDTA)]^{2−}','18,6','1 entra, 6 salen']]}},
r`Los enlaces son casi iguales: nitrógeno con níquel. La diferencia está en la **entropía**. Al cambiar seis aguas por tres moléculas de en, quedan más partículas sueltas. También se ve de otro modo: si una mano se suelta, la otra la mantiene cerca y vuelve a agarrarse.`,
r`El EDTA está en champús y detergentes para atrapar calcio, y en los hospitales para intoxicaciones por plomo.`]},
{t:'Duros con duros, blandos con blandos',p:[
r`Ralph Pearson propuso en 1963 una regla que funciona sorprendentemente bien:`,
{tabla:{cab:['','Metales','Ligandos'],filas:[['**Duros**: pequeños, muy cargados','Al^{3+}, Fe^{3+}, Ca^{2+}, Ti^{4+}','F^{−}, O (agua, fosfato)'],['**Blandos**: grandes, deformables','Ag^{+}, Hg^{2+}, Cd^{2+}, Pt^{2+}, Au^{+}','S, I^{−}, CN^{−}, CO']]}},
r`Por eso el aluminio se encuentra como óxido y el mercurio como sulfuro. Y por eso el mercurio es tan tóxico: se agarra al azufre de las proteínas.`]},
{t:'Un azul que cambia',p:[
r`Cu^{2+} + 4 NH_{3}, con $\log\beta=13,0$. Con $0,10\ud{M}$ de NH_{3} libre, la razón entre complejo e ion es $10^{13}\cdot10^{-4}=10^{9}$. No queda cobre libre. Esa es la razón de que los precipitados de AgCl o Cu(OH)_{2} se disuelvan en amoniaco ([[Q07.10]]).`]}],
carrera:[
{t:'Constante condicional',p:[
r`El EDTA tiene seis protones ácidos. El metal compite con ellos, y a pH bajo pierde. Si $\alpha$ es la fracción de Y^{4−}:`,
{f:r`K'=\alpha_{Y^{4-}}K`},
{tabla:{cab:['pH','α de Y^{4−}','log K′ del Ca (10,7)','log K′ del Fe(III) (25,1)'],filas:[['2','4·10⁻¹⁴','−2,7','11,7'],['5','4·10⁻⁷','4,3','18,7'],['10','0,35','10,2','24,6 (sin contar OH^{−})']]}},
r`Para valorar bien se pide $K'>10^{8}$. A pH $2$ se puede valorar el hierro sin que estorbe el calcio; a pH $10$, el calcio y el magnesio de un agua dura. El mismo reactivo mide una cosa u otra según el pH.`]},
{t:'Irving y Williams',p:[
r`Con casi cualquier ligando, la estabilidad de los iones $+2$ sigue el mismo orden:`,
{f:r`Mn^{2+}<Fe^{2+}<Co^{2+}<Ni^{2+}<Cu^{2+}>Zn^{2+}`},
r`El radio baja, y se añade la energía del campo cristalino ([[Q09.09]]). El cobre gana un extra al deformarse. Las células tienen un problema con esto: si dejaran cobre libre, se metería en todas las proteínas. Por eso lo llevan siempre acompañado, y la concentración de Cu^{+} libre es menor que un ion por célula.`]},
{t:'Estable no es lo mismo que lento',p:[
r`Henry Taube distinguió **inerte** (cambia despacio) de **lábil** (deprisa). El [Co(NH_{3})_{6}]^{3+} en ácido debería deshacerse, con una constante de $10^{25}$, y dura días. El [Ni(CN)_{4}]^{2−} es estabilísimo y cambia sus cianuros en milisegundos.`,
{tabla:{cab:['Ion con agua','Cambios por segundo'],filas:[['Cu^{2+}','10⁹ a 10¹⁰'],['Ca^{2+}','10⁸ a 10⁹'],['Ni^{2+}','3·10⁴'],['Al^{3+}','1'],['Cr^{3+}','2·10⁻⁶: una semana']]}},
r`Son inertes sobre todo los $d^3$ y los $d^6$ de bajo espín. Werner tuvo suerte: el cobalto(III) y el cromo(III) cambian tan despacio que pudo separar sus isómeros.`]},
{t:'Aguas ácidas',p:[
r`Un metal muy cargado tira de los electrones de su agua y la hace soltar un protón. El [Fe(H_{2}O)_{6}]^{3+} tiene pKa $2,2$, más ácido que el vinagre. Las disoluciones de hierro(III) son amarillas por el ion [Fe(OH)(H_{2}O)_{5}]^{2+}; el ion con seis aguas es violeta muy pálido. Si se sube el pH se encadenan y precipitan. Lo mismo hace el Al^{3+} en los suelos ácidos, donde frena el crecimiento de las raíces ([[Q07.07]]).`]}]},
formulas:[
{n:'Formación',f:r`\beta_n=\frac{[ML_n]}{[M][L]^n}`,d:r`Producto de las $K$ de cada etapa.`},
{n:'Condicional',f:r`K'=\alpha_LK`,d:r`$\alpha_L$: fracción del ligando libre en forma activa.`},
{n:'Energía',f:r`\Delta G^\circ=-RT\ln\beta`,d:r`$-5,71\log\beta\ud{kJ/mol}$ a $298\ud{K}$.`}],
ejemplo:{t:'Plomo en la sangre',p:[
r`Un niño intoxicado tiene $0,50\ud{\mu M}$ de plomo. Se le da CaEDTA hasta $0,10\ud{mM}$ en el plasma. Con $\log K$ de $18,0$ para el Pb y $10,7$ para el Ca, y $1,2\ud{mM}$ de Ca^{2+} libre, ¿cuánto Pb^{2+} queda libre?`,
{pasos:[
['Intercambio','Pb^{2+} + CaY^{2−} ⇌ PbY^{2−} + Ca^{2+}.'],
['Constante',r`$10^{18,0-10,7}=10^{7,3}=2,0\cdot10^{7}$.`],
['Razón',r`$\frac{[PbY]}{[Pb]}=2,0\cdot10^{7}\cdot\frac{0,10}{1,2}=1,66\cdot10^{6}$.`],
['Plomo libre',r`$\frac{5,0\cdot10^{-7}}{1,66\cdot10^{6}}=3,0\cdot10^{-13}\ud{M}$.`]]}],
fin:[r`Se usa la sal de **calcio**, no EDTA a secas: si no, se llevaría el calcio de la sangre y pararía el corazón. Ha ocurrido por confundir los dos frascos.`],
comprueba:[['10^(18.0-10.7)*0.10/1.2/1e6',1.663,''],['5.0e-7/1.663e6*1e13',3.007,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué número de oxidación tiene el hierro en K_{3}[Fe(CN)_{6}]?`,calc:'6-3',r:3,u:'',pista:'Seis cianuros −1 y tres potasios +1.',sol:r`$3+x-6=0$: $+3$.`},
{nivel:'base',p:r`¿Cuántos moles de AgCl precipitan de $0,10\ud{mol}$ de [Co(NH_{3})_{5}Cl]Cl_{2}?`,calc:'0.10[mol]*2',r:.2,u:'mol',pista:'Solo los de fuera.',sol:r`$0,10\cdot2=0,2\ud{mol}$.`},
{nivel:'intermedio',p:r`¿Qué $\log\beta$ tiene un complejo con etapas de $\log K$ $4,1$; $3,5$; $2,9$ y $2,1$?`,calc:'4.1+3.5+2.9+2.1',r:12.6,u:'',pista:'Se suman.',sol:r`$4,1+3,5+2,9+2,1=12,6$.`},
{nivel:'intermedio',p:r`¿Cuántos kJ/mol favorece el efecto quelato a [Ni(en)_{3}]^{2+} ($18,3$) frente a [Ni(NH_{3})_{6}]^{2+} ($8,6$), en valor absoluto?`,calc:'8.314*298*ln(10)*(18.3-8.6)/1000',r:55.3,u:'',pista:r`$5,71\,\Delta\log\beta$.`,sol:r`$5,705\cdot9,7=55,3\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`¿Cuánto vale $\log K'$ del Mg-EDTA ($\log K=8,8$) a pH $10$, con $\alpha=0,35$?`,calc:'8.8+ln(0.35)/ln(10)',r:8.34,u:'',pista:r`Suma $\log\alpha$.`,sol:r`$8,8-0,456=8,34$: se puede valorar.`},
{nivel:'carrera',p:r`Con $\beta_2=1,7\cdot10^{7}$ para [Ag(NH_{3})_{2}]^{+} y $[NH_3]=0,50\ud{M}$, ¿cuántos moles de complejo hay por cada mol de Ag^{+} libre, en millones?`,calc:'1.7e7*0.50^2/1e6',r:4.25,u:'',pista:r`$\beta_2[NH_3]^2$.`,sol:r`$1,7\cdot10^{7}\cdot0,25=4,25\cdot10^{6}$: $4,25$ millones.`}],
errores:[
['Contar los iones de fuera del corchete como ligandos','No están unidos al metal.'],
['Igualar índice de coordinación y número de ligandos','Tres en ocupan seis posiciones.'],
['Creer que un complejo estable cambia despacio','Son cosas distintas: una es energía; la otra, velocidad.']],
test:[
['base','En [Co(NH_{3})_{5}Cl]Cl_{2}, el índice de coordinación es…',['5','8','6'],2,'Cinco amoniacos y un cloruro.'],
['base','Un ligando es una especie que…',['cede un par de electrones al metal','cede protones','siempre tiene carga positiva'],0,'Es una base de Lewis.'],
['base','K_{4}[Fe(CN)_{6}] se llama…',['cianuro de hierro y potasio','hexacianoferrato(II) de potasio','hexacianohierro(IV) de potasio'],1,'Complejo negativo: -ato.'],
['intermedio','El efecto quelato se debe sobre todo a…',['la entropía','un enlace metal-nitrógeno más corto','el color'],0,'Quedan más partículas libres.'],
['intermedio','El Hg^{2+} prefiere unirse a…',['fluoruro','oxígeno','azufre'],2,'Blando con blando.'],
['intermedio','El AgCl se disuelve en amoniaco porque…',['el amoniaco es un ácido','se forma [Ag(NH_{3})_{2}]^{+}','se oxida la plata'],1,'Retira Ag^{+} del equilibrio.'],
['carrera','A pH 2, el EDTA sirve para valorar Fe^{3+} y no Ca^{2+} porque…',['el calcio precipita en ácido','la constante condicional del Ca es muy baja','el hierro reduce al EDTA'],1,'Hay muy poco Y⁴⁻ libre.'],
['carrera','Un complejo inerte es el que…',['cambia de ligandos despacio','no conduce la corriente','tiene una constante muy alta'],0,'Habla de velocidad.'],
['carrera','Según Irving y Williams, el ion +2 que forma complejos más estables es…',['Mn^{2+}','Zn^{2+}','Cu^{2+}'],2,'Radio pequeño y deformación favorable.']],
resumen:['Un complejo es un metal que acepta pares de sus ligandos.','Se nombra por ligandos, metal y número de oxidación.','Los quelatos son más estables, sobre todo por entropía.','Estabilidad y rapidez de cambio son propiedades distintas.'],
fuentes:[['OpenStax · Química 2ed, 19.2 Química de coordinación de los metales de transición',OS+'19-2-quimica-de-coordinacion-de-los-metales-de-transicion'],['Wikipedia · Complejo (química)',wiki('Complejo (química)')],['Wikipedia · Agente quelante',wiki('Agente quelante')],['Wikipedia · Número de coordinación',wiki('Número de coordinación')]]
})

ampliar('Q09.08',{
minutos:50,
pregunta:'¿Cómo pueden dos sustancias con la misma fórmula curar un cáncer una y no hacer nada la otra?',
clave:r`Porque importa **dónde** está cada ligando. En [Pt(NH_{3})_{2}Cl_{2}], si los dos cloruros están juntos, en *cis*, el platino puede agarrarse a dos puntos vecinos del ADN. Si están enfrentados, en *trans*, no llega. Son **isómeros**: los mismos átomos, colocados de otra manera.`,
objetivos:['Distinguir los tipos de isomería.','Dibujar y contar isómeros de complejos.','Reconocer complejos quirales.','Usar el efecto trans para planear una síntesis.'],
requiere:['Q09.07','Q03.04'],
abre:['Q09.10','Q09.11','Q09.12','Q10.03'],
matematicas:[
{t:'Contar colocaciones sin repetir',p:[
r`En un octaedro hay $6!=720$ maneras de colocar seis ligandos distintos. Pero girar el octaedro entero no crea una molécula nueva, y hay $24$ giros. Quedan $\frac{720}{24}=30$ isómeros. Con ligandos repetidos no basta con dividir: hay que dibujar con orden, empezando por elegir quién está enfrente de quién.`]}],
niveles:{
base:[
{t:'Cis y trans',p:[
r`En un **cuadrado plano** con dos ligandos de cada tipo, los iguales pueden ser vecinos (*cis*, a $90$°) o estar enfrentados (*trans*, a $180$°).`,
{figura:esquema({alto:210,titulo:'Cisplatino y transplatino',piezas:[
...[[140,'cis'],[420,'trans']].flatMap(([x,n])=>[['linea',x-55,50,x+55,140,{}],['linea',x+55,50,x-55,140,{}],['circulo',x,95,18,{color:'var(--c1)',relleno:'var(--papel)'}],['texto',x,100,'Pt',{color:'var(--c1)'}],['texto',x,195,n]]),
['texto',75,48,'Cl',{color:'var(--c3)'}],['texto',205,48,'Cl',{color:'var(--c3)'}],['texto',70,158,'H₃N',{color:'var(--c2)'}],['texto',210,158,'NH₃',{color:'var(--c2)'}],
['texto',355,48,'Cl',{color:'var(--c3)'}],['texto',490,48,'NH₃',{color:'var(--c2)'}],['texto',350,158,'H₃N',{color:'var(--c2)'}],['texto',485,158,'Cl',{color:'var(--c3)'}]]}),pie:'La misma fórmula. Solo el cis, a la izquierda, es un medicamento.'},
r`Barnett Rosenberg lo encontró por casualidad en 1965. Estudiaba bacterias en un campo eléctrico y dejaron de dividirse. No era el campo: los electrodos de platino soltaban un poco de este complejo. Con él, el cáncer de testículo pasó de ser casi siempre mortal a curarse en más de nueve de cada diez casos.`]},
{t:'En el octaedro',p:[
r`Hay seis posiciones, todas equivalentes al principio. [Co(NH_{3})_{4}Cl_{2}]^{+} tiene dos isómeros con colores muy distintos: el *cis* es violeta y el *trans*, verde. Con tres y tres hay otras dos opciones:`,
{lista:['***fac***: los tres iguales en una cara, todos vecinos entre sí.','***mer***: los tres en una línea que da la vuelta, con dos enfrentados.']},
r`Un truco para no perderse al dibujar: coloca primero un ligando arriba y pregunta qué tiene justo debajo. Las parejas enfrentadas lo dicen todo. Si en dos dibujos las tres parejas coinciden y no hay quiralidad, son el mismo isómero, aunque parezcan distintos.`,
r`El tetraedro no tiene *cis* ni *trans*, porque todos sus vértices son vecinos. Werner lo aprovechó: contó los isómeros que aparecían y dedujo que el cobalto tenía que estar en un octaedro. Ningún otro poliedro de seis puntas daba la cuenta.`]}],
intermedio:[
{t:'Imágenes en el espejo',p:[
r`Tres ligandos en rodean al metal como las palas de una hélice, que puede girar a la derecha (**Δ**) o a la izquierda (**Λ**). Son **enantiómeros**: cada uno es el reflejo del otro y no se pueden superponer, como tus manos. Giran la luz polarizada en sentidos opuestos.`,
r`La prueba rápida: si el complejo tiene un plano de simetría, no es quiral. *trans*-[Co(en)_{2}Cl_{2}]^{+} lo tiene; *cis*, no. Así que la fórmula da **tres** isómeros: uno *trans* y dos *cis* en espejo.`,
r`En 1914 Werner separó un complejo quiral sin un solo carbono. Hasta entonces se creía que solo los compuestos orgánicos podían desviar la luz.`]},
{t:'Cambios en la conexión',p:[
{tabla:{cab:['Tipo','Qué cambia','Ejemplo'],filas:[['De ionización','Quién está dentro y quién fuera','[Co(NH_{3})_{5}Br]SO_{4} (violeta) y [Co(NH_{3})_{5}SO_{4}]Br (rojo)'],['De hidratación','Agua dentro o fuera','[Cr(H_{2}O)_{6}]Cl_{3} (violeta) y [Cr(H_{2}O)_{5}Cl]Cl_{2}·H_{2}O (verde)'],['De enlace','Por qué átomo se une','Co–NO_{2} (amarillo) y Co–ONO (rojo)'],['De coordinación','Reparto entre dos metales','[Co(NH_{3})_{6}][Cr(CN)_{6}] y al revés']]}},
r`Se distinguen con química sencilla. El primero de los bromuros da precipitado con Ba^{2+}; el otro, con Ag^{+}. El SCN^{−} puede unirse por el azufre o por el nitrógeno: el platino, blando, elige S; el hierro(III), duro, N. A veces se ve el cambio en directo: el isómero Co–ONO, rojo, se vuelve amarillo en unos días dentro del frasco, porque la unión por nitrógeno es más estable.`]}],
carrera:[
{t:'Cuántos isómeros hay',p:[
{tabla:{cab:['Octaedro','Geométricos','Contando espejos'],filas:[['MA_{4}B_{2}','2','2'],['MA_{3}B_{3}','2','2'],['MA_{2}B_{2}C_{2}','5','6'],['M(AA)_{3}','1','2'],['M(AA)_{2}B_{2}','2','3'],['MABCDEF','15','30']]}},
r`El método de Bailar: se escriben las tres parejas enfrentadas. Con A_{2}B_{2}C_{2} salen (AA)(BB)(CC), (AA)(BC)(BC), (BB)(AC)(AC), (CC)(AB)(AB) y (AB)(AC)(BC). Cinco. Solo la última, con ninguna pareja igual enfrentada, carece de plano de simetría: cuenta doble.`]},
{t:'El efecto trans',p:[
r`En los cuadrados planos, un ligando hace que se vaya antes el que tiene **enfrente**. El orden, medido con platino:`,
{f:r`H_2O<NH_3<Cl^-<Br^-<I^-<NO_2^-<PR_3<CO\approx CN^-`},
r`Para hacer cisplatino se parte de [PtCl_{4}]^{2−}. El primer NH_{3} entra donde sea. El segundo se coloca enfrente de un Cl^{−}, que empuja más que el NH_{3}: queda junto al primero, en *cis*. Si se empieza por [Pt(NH_{3})_{4}]^{2+} y se añade Cl^{−}, sale el *trans*. En la práctica se pasa por el yoduro, que empuja aún más y evita mezclas.`,
r`Hay dos causas. Un ligando que da mucha densidad por la vía $\sigma$ debilita el enlace opuesto. Uno que acepta por la vía $\pi$ estabiliza el estado intermedio, con cinco ligandos. El mecanismo es **asociativo**: primero entra uno y después se va el otro.`]},
{t:'Separar y medir manos',p:[
r`Dos enantiómeros tienen igual punto de fusión, solubilidad y espectro. Para separarlos se añade un ion quiral, como el tartrato. Las dos sales que se forman ya no son imagen en el espejo una de otra (son **diastereoisómeros**), y una cristaliza antes.`,
r`El **dicroísmo circular** mide la diferencia de absorción entre luz polarizada a derecha y a izquierda. La **configuración absoluta** se decide por difracción de rayos X con dispersión anómala. Para [Co(en)_{3}]^{3+} se hizo en 1955: el que desvía la luz a la derecha es Λ.`]},
{t:'Se mueven',p:[
r`No todos los isómeros se pueden guardar. En la pentacoordinación, los ligandos cambian de sitio sin soltarse (**pseudorrotación de Berry**) con una barrera de pocos kJ/mol. El PF_{5} tiene dos clases de flúor, pero en RMN a temperatura ambiente se ve una sola señal: se intercambian más deprisa de lo que el aparato distingue. Al enfriar por debajo de cierta temperatura, otras moléculas parecidas sí muestran las dos señales por separado.`]}]},
formulas:[
{n:'Seis ligandos distintos',f:r`N=\frac{6!}{24}=30`,d:'Quince parejas de enantiómeros.'},
{n:'Rotación específica',f:r`[\alpha]=\frac{\alpha}{\ell\,c}`,d:r`$\ell$ en dm y $c$ en g/mL.`},
{n:'Exceso enantiomérico',f:r`ee=\frac{|R-S|}{R+S}\cdot100`,d:r`Cero en una mezcla al $50\ud{\%}$.`}],
ejemplo:{t:'Identificar dos complejos de cobalto',p:[
r`Dos sólidos, uno verde y otro violeta, tienen la fórmula CoCl_{3}·4NH_{3} ($233,4\ud{g/mol}$). Se disuelven $1,000\ud{g}$ de cada uno, se añade AgNO_{3} en exceso y se obtienen $0,614\ud{g}$ de AgCl ($143,3$) en los dos casos. ¿Qué son?`,
{pasos:[
['Moles de complejo',r`$\frac{1,000}{233,4}=4,28\cdot10^{-3}$.`],
['Moles de AgCl',r`$\frac{0,614}{143,3}=4,28\cdot10^{-3}$.`],
['Cloruros libres','Uno. Los otros dos están unidos al cobalto.'],
['Fórmula','[Co(NH_{3})_{4}Cl_{2}]Cl: índice seis.'],
['Dos colores','El cis y el trans. El verde es el trans.']]}],
fin:[r`Con una balanza y nitrato de plata, sin rayos X ni espectros, se deduce la estructura. Así trabajaba Werner, y recibió el Nobel en 1913.`],
comprueba:[['1.000/233.4*1000',4.284,''],['0.614/143.3*1000',4.285,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos isómeros geométricos tiene [Pt(NH_{3})_{2}Br_{2}], cuadrado plano?`,calc:'2',r:2,u:'',pista:'Iguales juntos o enfrentados.',sol:r`Cis y trans: $2$.`},
{nivel:'base',p:r`¿Y un complejo tetraédrico MA_{2}B_{2}?`,calc:'1',r:1,u:'',pista:'Todos los vértices son vecinos.',sol:r`Solo $1$.`},
{nivel:'intermedio',p:r`¿Cuántos isómeros en total, con espejos, tiene [Cr(en)_{2}Cl_{2}]^{+}?`,calc:'1+2',r:3,u:'',pista:'Uno de ellos es quiral.',sol:r`El trans y los dos cis: $3$.`},
{nivel:'intermedio',p:r`Una disolución de $0,010\ud{g/mL}$ en un tubo de $2,0\ud{dm}$ gira la luz $3,2$°. ¿Qué rotación específica tiene?`,calc:'3.2/(2.0*0.010)',r:160,u:'',pista:r`$\frac{\alpha}{\ell c}$.`,sol:r`$\frac{3,2}{0,020}=160$.`},
{nivel:'carrera',p:r`¿Cuántos isómeros geométricos tiene un cuadrado plano con cuatro ligandos distintos?`,calc:'3',r:3,u:'',pista:'¿Quién está enfrente de A?',sol:r`B, C o D: $3$. Ninguno es quiral, porque el plano de la molécula es de simetría.`},
{nivel:'carrera',p:r`Una muestra tiene un $92\ud{\%}$ de un enantiómero y un $8\ud{\%}$ del otro. ¿Qué exceso enantiomérico tiene, en %?`,calc:'92-8',r:84,u:'',pista:'Diferencia.',sol:r`$92-8=84\ud{\%}$.`}],
errores:[
['Dibujar dos veces el mismo isómero girado','Antes de contar, intenta superponerlos girándolos.'],
['Buscar cis y trans en un tetraedro','No existen.'],
['Creer que toda molécula cis es quiral','Depende de los planos de simetría: el cisplatino no lo es.']],
test:[
['base','En el cisplatino, los dos cloruros están…',['enfrentados','uno al lado del otro','fuera de la esfera'],1,'A 90°.'],
['base','Un isómero tiene…',['la misma fórmula y otra disposición','distinto número de átomos','distinta carga'],0,'De ahí que pueda tener otras propiedades.'],
['base','En un isómero *fac*, los tres ligandos iguales…',['están en línea','están fuera del complejo','ocupan una cara del octaedro'],2,'Son vecinos entre sí.'],
['intermedio','¿Cuál es quiral?',['trans-[Co(en)_{2}Cl_{2}]^{+}','[Co(NH_{3})_{6}]^{3+}','[Co(en)_{3}]^{3+}'],2,'Es una hélice.'],
['intermedio','Co–NO_{2} y Co–ONO son isómeros de…',['enlace','ionización','hidratación'],0,'Cambia el átomo que se une.'],
['intermedio','[Co(NH_{3})_{5}Br]SO_{4} da precipitado con…',['Ag^{+}','Ba^{2+}','los dos'],1,'El sulfato está libre y el bromuro no.'],
['carrera','Por el efecto trans, al tratar [PtCl_{4}]^{2−} con dos NH_{3} sale…',['el trans','una mezcla de tetraedros','el cis'],2,'El segundo entra enfrente de un cloruro.'],
['carrera','Un complejo MA_{2}B_{2}C_{2} tiene en total…',['6 estereoisómeros','5 estereoisómeros','3 estereoisómeros'],0,'Cinco geométricos, uno de ellos quiral.'],
['carrera','Para separar dos enantiómeros se…',['destilan a presión baja','combinan con otra especie quiral','filtran por tamaño'],1,'Se forman diastereoisómeros.']],
resumen:['Los isómeros comparten fórmula y se diferencian en la disposición.','Hay isómeros cis y trans, fac y mer, y ópticos.','Un plano de simetría descarta la quiralidad.','El efecto trans permite elegir el isómero que se fabrica.'],
fuentes:[['OpenStax · Química 2ed, 19.2 Química de coordinación de los metales de transición',OS+'19-2-quimica-de-coordinacion-de-los-metales-de-transicion'],['Wikipedia · Isomería',wiki('Isomería')],['Wikipedia · Cisplatino',wiki('Cisplatino')],['Wikipedia · Alfred Werner',wiki('Alfred Werner')]]
})

ampliar('Q09.09',{
minutos:55,
pregunta:'¿Por qué el hierro de la sangre cambia de tamaño al coger oxígeno?',
clave:r`Porque los ligandos separan los cinco orbitales $d$ en dos grupos. Si la separación $\Delta$ es pequeña, los electrones se reparten por todos; si es grande, se aprietan en los de abajo. El hierro con oxígeno pasa del primer caso al segundo, se encoge y cabe en el anillo que lo sujeta. Esa idea, el **campo cristalino**, explica de paso colores, imanes y estabilidades.`,
objetivos:['Dibujar el desdoblamiento en octaedro, tetraedro y cuadrado plano.','Predecir alto o bajo espín.','Calcular la energía de estabilización.','Entender la serie espectroquímica con orbitales moleculares.'],
requiere:['Q09.07','Q03.07'],
abre:['Q09.10','Q09.11','Q09.12'],
matematicas:[
{t:'El baricentro',p:[
r`Si cinco niveles iguales se separan sin perder energía en total, lo que suben unos lo bajan otros. Tres bajan $x$ y dos suben $y$, con $x+y=\Delta$ y $3x=2y$. Sale $x=\frac25\Delta$ e $y=\frac35\Delta$. De ahí vienen los famosos $0,4$ y $0,6$.`]}],
niveles:{
base:[
{t:'Orbitales que se estorban',p:[
r`En un ion suelto, los cinco orbitales $d$ tienen la misma energía. Seis ligandos se acercan por los ejes. Dos de los orbitales, los **e_{g}**, apuntan justo hacia ellos: sus electrones notan más repulsión y suben. Los otros tres, los **t_{2g}**, apuntan entre los ejes y bajan.`,
{figura:esquema({alto:200,titulo:'Desdoblamiento en un octaedro',piezas:[
...[0,1,2,3,4].map(i=>['linea',40+i*30,110,62+i*30,110,{grosor:3}]),['texto',115,135,'ion suelto'],
['linea',200,110,290,60,{raya:true,color:'var(--borde)'}],['linea',200,110,290,145,{raya:true,color:'var(--borde)'}],
...[0,1].map(i=>['linea',325+i*35,60,350+i*35,60,{grosor:3,color:'var(--c2)'}]),...[0,1,2].map(i=>['linea',307+i*35,145,332+i*35,145,{grosor:3,color:'var(--c1)'}]),
['texto',355,45,'e_{g}',{color:'var(--c2)'}],['texto',355,170,'t_{2g}',{color:'var(--c1)'}],
['flecha',450,140,450,64,''],['flecha',450,66,450,142,''],['texto',475,107,'Δₒ',{ancla:'start'}]]}),pie:'Tres orbitales bajan 0,4 Δ y dos suben 0,6 Δ.'},
r`$\Delta$ corresponde a la energía de la luz visible. Por eso estos compuestos tienen color: absorben justo la luz que sube un electrón de abajo arriba.`]},
{t:'Apretados o repartidos',p:[
r`El cuarto electrón tiene que elegir. Subir cuesta $\Delta$. Quedarse abajo, emparejado con otro, cuesta la **energía de apareamiento** $P$.`,
{lista:['$\\Delta<P$: sube. **Alto espín**, muchos desapareados, muy magnético.','$\\Delta>P$: se queda. **Bajo espín**, pocos desapareados.']},
r`Es como un autobús con asientos dobles. Si los asientos libres están a mano, cada uno se sienta solo. Si hay que subir al segundo piso, se comparte.`,
r`Solo hay que elegir con cuatro a siete electrones $d$. Con uno, dos o tres caben todos abajo sin emparejarse, y con ocho, nueve o diez no hay más que una manera de colocarlos.`]}],
intermedio:[
{t:'De qué depende Δ',p:[
r`Del **ligando**, en un orden que apenas cambia de un metal a otro (**serie espectroquímica**):`,
{f:r`I^-<Br^-<Cl^-<F^-<OH^-<H_2O<NH_3<en<NO_2^-<CN^-<CO`},
r`Del **metal**: a más carga, más $\Delta$; y al bajar de fila crece un $50\ud{\%}$, así que el platino o el rodio casi siempre son de bajo espín. Y de la **geometría**: en el tetraedro hay menos ligandos y ninguno apunta a los orbitales.`,
{f:r`\Delta_t=\frac49\Delta_o`},
r`Por eso los tetraédricos son prácticamente siempre de alto espín.`,
{tabla:{cab:['Complejo','Δ (cm⁻¹)','P (cm⁻¹)','Espín'],filas:[['[Fe(H_{2}O)_{6}]^{2+}','10 400','17 600','Alto: 4 desapareados'],['[Fe(CN)_{6}]^{4−}','32 800','17 600','Bajo: 0'],['[CoF_{6}]^{3−}','13 100','21 000','Alto: 4'],['[Co(NH_{3})_{6}]^{3+}','22 900','21 000','Bajo: 0']]}}]},
{t:'La energía que se gana',p:[
r`La **energía de estabilización** suma $-0,4\Delta$ por cada electrón de abajo y $+0,6\Delta$ por cada uno de arriba. Un $d^3$ gana $1,2\Delta$; un $d^6$ de bajo espín, $2,4\Delta$, menos lo que cuesten las parejas de más. Los $d^0$, $d^5$ de alto espín y $d^{10}$ ganan cero.`,
r`Se ve en los datos. La energía de hidratación de los iones $+2$ debería subir en línea recta del calcio al cinc, porque encogen. En realidad dibuja dos jorobas, y toca la recta justo en $d^0$, $d^5$ y $d^{10}$.`]}],
carrera:[
{t:'Jahn y Teller: el cobre se estira',p:[
r`Si en los orbitales de arriba quedan electrones mal repartidos, la molécula se deforma para deshacer el empate. El Cu^{2+}, $d^9$, tiene tres electrones en los dos e_{g}. El octaedro se alarga: cuatro ligandos a $1,97$ y dos a $2,4$ ångströms. Lo mismo hacen $d^4$ de alto espín y $d^7$ de bajo.`,
r`Explica que el cobre coja cuatro amoniacos y suelte a medias dos aguas, y por qué encabeza la serie de Irving y Williams ([[Q09.07]]). Con huecos desiguales en los t_{2g} la deformación es mucho menor.`]},
{t:'Cuadrado plano',p:[
r`Si se sigue estirando hasta perder dos ligandos, queda un plano. Un orbital, el $x^2-y^2$, se dispara hacia arriba y los otros cuatro bajan. Es perfecto para **ocho** electrones: llenan los cuatro. Así están Pt^{2+}, Pd^{2+}, Au^{3+}, Rh^{+} y el Ni^{2+} con ligandos fuertes. El [NiCl_{4}]^{2−}, con ligandos débiles, es un tetraedro con dos electrones desapareados; el [Ni(CN)_{4}]^{2−}, un cuadrado sin ninguno. Basta un imán para distinguirlos.`]},
{t:'Campo de ligandos: lo que de verdad pasa',p:[
r`El modelo de cargas tiene un fallo evidente: el CO, sin carga, produce más separación que el F^{−}, que la tiene. Hay que usar orbitales moleculares ([[Q03.07]]). Los seis pares de los ligandos se combinan con $s$, $p$ y los e_{g}. Lo que llamábamos e_{g} es en realidad un orbital **antienlazante**, e_{g}*, y $\Delta$ mide la fuerza del enlace $\sigma$. Además están los $\pi$:`,
{lista:['**Donadores π** (I^{−}, Cl^{−}, OH^{−}): sus pares llenos empujan a los t_{2g} hacia arriba. Δ disminuye.','**Solo σ** (NH_{3}, en): en medio.','**Aceptores π** (CN^{−}, CO): tienen orbitales vacíos donde los t_{2g} descargan electrones, y bajan. Δ crece.']},
r`La serie espectroquímica queda explicada de un golpe.`]},
{t:'En la hemoglobina',p:[
r`Sin oxígeno, el Fe^{2+} tiene cinco ligandos y alto espín. Con dos electrones en e_{g}*, que empujan a los ligandos, es demasiado grande y sobresale unos $0,4$ ångströms del anillo. El O_{2}, aceptor $\pi$, sube $\Delta$; los seis electrones bajan y el radio pasa de $0,78$ a $0,61$ ångströms. El hierro entra en el plano, tira de la proteína y avisa a las otras tres subunidades ([[Q12.04]]).`,
r`También hay compuestos en la frontera, con $\Delta\approx P$, que pasan de un estado a otro con un poco de calor, presión o luz. Cambian de color y de imán a la vez. Se estudian como sensores y memorias.`]}]},
formulas:[
{n:'Estabilización en octaedro',f:r`EECC=(-0,4\,n_{t_{2g}}+0,6\,n_{e_g})\Delta_o`,d:r`Más $P$ por cada pareja de más respecto al ion suelto.`},
{n:'Tetraedro',f:r`\Delta_t=\frac49\Delta_o`,d:'Con el mismo metal, ligando y distancia.'},
{n:'De número de onda a energía',f:r`E=hcN_A\tilde\nu`,d:r`$1000\ud{cm^{-1}}$ son $11,96\ud{kJ/mol}$.`},
{n:'Onda absorbida',f:r`\lambda=\frac{10^7}{\tilde\nu}`,d:r`En nm, con $\tilde\nu$ en $\ud{cm^{-1}}$.`}],
ejemplo:{t:'Hierro con agua y hierro con cianuro',p:[
r`Compara la energía de estabilización del Fe^{2+} ($d^6$) en [Fe(H_{2}O)_{6}]^{2+} ($\Delta=10\,400$) y en [Fe(CN)_{6}]^{4−} ($32\,800\ud{cm^{-1}}$). $P=17\,600$.`,
{pasos:[
['Con agua',r`$\Delta<P$: cuatro abajo y dos arriba. $(-1,6+1,2)\Delta=-0,4\cdot10\,400=-4160\ud{cm^{-1}}$.`],
['Con cianuro',r`$\Delta>P$: seis abajo. $-2,4\cdot32\,800=-78\,720\ud{cm^{-1}}$.`],
['Parejas de más',r`Tres parejas frente a una del ion suelto: $+2\cdot17\,600=35\,200$.`],
['Neto',r`$-43\,520\ud{cm^{-1}}=-521\ud{kJ/mol}$.`]]}],
fin:[r`El primero vale solo $-50\ud{kJ/mol}$. El hierro del ferrocianuro está tan sujeto que se permite en la sal de mesa como antiapelmazante (E 536), aunque lleve seis cianuros.`],
comprueba:[['-2.4*32800+2*17600',-43520,''],['6.626e-34[J*s]*2.998e8[m/s]*6.022e23[1/mol]*4352000[1/m]',520.6,'kJ/mol']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos electrones desapareados tiene un $d^3$ octaédrico?`,calc:'3',r:3,u:'',pista:'Uno en cada orbital de abajo.',sol:r`Los $3$, sin elección posible.`},
{nivel:'base',p:r`¿Y un $d^6$ de alto espín?`,calc:'6-2',r:4,u:'',pista:'Seis electrones en cinco orbitales.',sol:r`Una pareja y $4$ sueltos.`},
{nivel:'intermedio',p:r`Un complejo tiene $\Delta=20\,300\ud{cm^{-1}}$. ¿Qué longitud de onda absorbe, en nm?`,calc:'1e7/20300',r:493,u:'',pista:r`$\frac{10^7}{\tilde\nu}$.`,sol:r`$493\ud{nm}$, verde azulado: el [Ti(H_{2}O)_{6}]^{3+} se ve violeta.`},
{nivel:'intermedio',p:r`¿Cuánto vale la EECC, en unidades de $\Delta_o$, de un $d^8$?`,calc:'-0.4*6+0.6*2',r:-1.2,u:'',pista:'Seis abajo y dos arriba.',sol:r`$-2,4+1,2=-1,2$.`},
{nivel:'carrera',p:r`Si $\Delta_o=9000\ud{cm^{-1}}$, ¿cuánto valdría $\Delta_t$ con los mismos ligandos?`,calc:'9000*4/9',r:4000,u:'',pista:r`$\frac49$.`,sol:r`$9000\cdot\frac49=4000\ud{cm^{-1}}$: infrarrojo.`},
{nivel:'carrera',p:r`¿Qué EECC neta, en $\ud{cm^{-1}}$, tiene el [Co(NH_{3})_{6}]^{3+} ($\Delta=22\,900$, $P=21\,000$)?`,calc:'-2.4*22900+2*21000',r:-12960,u:'',pista:'Dos parejas de más.',sol:r`$-54\,960+42\,000=-12\,960\ud{cm^{-1}}$. De alto espín serían solo $-9160$: gana el bajo.`}],
errores:[
['Olvidar las parejas de más','En bajo espín hay que sumar P por cada una nueva.'],
['Buscar alto y bajo espín en d³ o d⁸','Solo hay elección entre d⁴ y d⁷.'],
['Creer que los ligandos con carga separan más','El CO, neutro, está arriba de la serie.']],
test:[
['base','En un octaedro, los orbitales que suben son…',['los que apuntan a los ligandos','los tres que pasan entre los ejes','todos por igual'],0,'Los dos e_{g}.'],
['base','Un complejo es de alto espín si…',['Δ es mayor que P','no tiene electrones d','Δ es menor que P'],2,'Sale más barato subir que emparejarse.'],
['base','El color de muchos complejos se debe a…',['el reflejo del metal','saltos entre orbitales d','la luz que emiten'],1,'Absorben una parte del visible.'],
['intermedio','¿Qué ligando produce mayor separación?',['I^{−}','CN^{−}','H_{2}O'],1,'Es aceptor π.'],
['intermedio','Los complejos tetraédricos suelen ser de…',['alto espín','bajo espín','espín cero siempre'],0,r`$\Delta_t$ es menos de la mitad.`],
['intermedio','Tienen EECC nula los iones…',['d³ y d⁸','d⁶ de bajo espín','d⁵ de alto espín y d¹⁰'],2,'Reparto igual entre todos los orbitales.'],
['carrera','El Cu^{2+} se rodea de un octaedro alargado por…',['su pequeño tamaño','un enlace de hidrógeno','el efecto Jahn-Teller'],2,'Tres electrones en dos orbitales e_{g}.'],
['carrera','El cuadrado plano es típico de…',['d⁸ con ligandos fuertes','d⁰ con cualquier ligando','d¹⁰'],0,'Llenan cuatro orbitales y dejan vacío el más alto.'],
['carrera','El CO separa tanto porque…',['tiene mucha carga negativa','acepta electrones t_{2g}','pesa muy poco'],1,'Retrodonación: los baja de energía.']],
resumen:['Los ligandos separan los orbitales d: tres abajo y dos arriba en el octaedro.','Δ frente a P decide el espín.','La serie espectroquímica se explica con enlaces σ y π.','d⁹ se deforma; d⁸ con campo fuerte se hace plano.'],
fuentes:[['OpenStax · Química 2ed, 19.3 Propiedades espectroscópicas y magnéticas',OS+'19-3-propiedades-espectroscopicas-y-magneticas-de-los-compuestos-de-coordinacion'],['Wikipedia · Teoría del campo cristalino',wiki('Teoría del campo cristalino')],['Wikipedia · Serie espectroquímica',wiki('Serie espectroquímica')],['Wikipedia · Efecto Jahn-Teller',wiki('Efecto Jahn-Teller')]]
})

ampliar('Q09.10',{
minutos:55,
pregunta:'¿Por qué el permanganato tiñe una bañera con una pizca y el sulfato de manganeso es casi incoloro?',
clave:r`Los dos llevan manganeso. En el Mn^{2+}, el salto de electrones entre orbitales $d$ está **doblemente prohibido** y apenas absorbe luz. En el MnO_{4}^{−} no hay electrones $d$: lo que salta es un electrón del oxígeno al metal, y eso sí está permitido. La intensidad va de $0,02$ a $2400$: cien mil veces más.`,
objetivos:['Predecir el color a partir de la luz absorbida.','Aplicar las reglas de selección.','Medir electrones desapareados con una balanza.','Leer un diagrama de Tanabe-Sugano.'],
requiere:['Q09.09','Q01.07'],
abre:['Q11.04','Q09.12'],
matematicas:[
{t:'Resolver dos números de un espectro',p:[
r`Con tres bandas y dos incógnitas ($\Delta$ y $B$) basta una suma. Para un $d^8$ octaédrico: $\tilde\nu_1=\Delta$ y $\tilde\nu_2+\tilde\nu_3=3\Delta+15B$. Con $8500$, $13\,800$ y $25\,300$: $15B=39\,100-25\,500=13\,600$ y $B=907\ud{cm^{-1}}$.`]}],
niveles:{
base:[
{t:'Se ve lo que sobra',p:[
r`La luz blanca lleva todos los colores. Si una sustancia se queda con uno, a tus ojos llega la mezcla del resto, el **complementario**:`,
{tabla:{cab:['Absorbe (nm)','Color absorbido','Se ve'],filas:[['400 a 440','Violeta','Amarillo verdoso'],['440 a 490','Azul','Naranja'],['490 a 570','Verde','Púrpura o rojo'],['570 a 590','Amarillo','Violeta azulado'],['590 a 700','Naranja y rojo','Azul verdoso']]}},
r`El sulfato de cobre absorbe el rojo y se ve azul. Si se calienta pierde el agua, cambia la separación $\Delta$ y se queda blanco. Una gota de agua devuelve el azul: es una prueba de laboratorio muy antigua.`,
r`Con amoniaco en lugar de agua, $\Delta$ es mayor, la absorción se mueve hacia el amarillo y el azul se hace más profundo.`]},
{t:'Imanes diminutos',p:[
r`Cada electrón gira como un imán. Si va en pareja con otro, se anulan. Una sustancia con electrones **desapareados** es atraída por un imán: es **paramagnética**. Si todos van en pareja, es muy débilmente repelida: **diamagnética**.`,
r`La fuerza de la atracción permite contar cuántos hay:`,
{tabla:{cab:['Desapareados','1','2','3','4','5'],filas:[['Momento (magnetones)','1,73','2,83','3,87','4,90','5,92']]}},
r`Así, con una balanza y un imán, se sabe si un complejo de hierro es de alto o de bajo espín.`]}],
intermedio:[
{t:'Dos prohibiciones',p:[
{lista:['**De espín**: el número de electrones desapareados no debe cambiar.','**De Laporte**: en una molécula con centro de simetría no se puede ir de un orbital d a otro d.']},
r`Son prohibiciones con rendijas: las vibraciones rompen la simetría un instante, y el acoplamiento espín-órbita mezcla espines. La intensidad delata cuántas se saltan:`,
{tabla:{cab:['Tipo de salto','ε (L/(mol·cm))','Ejemplo'],filas:[['Prohibido por las dos','0,01 a 1','[Mn(H_{2}O)_{6}]^{2+}, rosa palidísimo'],['d–d permitido por espín','1 a 100','[Cu(H_{2}O)_{6}]^{2+}'],['d–d sin centro de simetría','50 a 1000','[CoCl_{4}]^{2−}, azul intenso'],['Transferencia de carga','1000 a 50 000','MnO_{4}^{−}, sangre']]}},
r`El papel que cambia de azul a rosa con la humedad juega con esto: el cobalto pasa de un tetraedro con cloruros a un octaedro con agua, y su absorción cae unas cien veces.`]},
{t:'Transferencia de carga',p:[
r`El electrón salta de un sitio a otro de la molécula. Del **ligando al metal** si el metal está muy oxidado: MnO_{4}^{−} violeta, CrO_{4}^{2−} amarillo, herrumbre. Del **metal al ligando** si este tiene orbitales vacíos bajos: los complejos de rutenio de algunas células solares. Y entre **dos metales**: el azul de Prusia lleva Fe^{2+} y Fe^{3+} unidos por cianuros, y un electrón que pasa de uno a otro al absorber luz roja.`]},
{t:'Rubí y esmeralda',p:[
r`Las dos gemas son cristales incoloros con Cr^{3+}. En el rubí, óxido de aluminio, el cromo está apretado y $\Delta$ es mayor: absorbe verde y violeta, y se ve rojo. En la esmeralda, un silicato de berilio, tiene más sitio; absorbe amarillo y rojo, y se ve verde. El mismo ion se ve rojo o verde según la casa donde vive.`]}],
carrera:[
{t:'Medir el momento',p:[
r`La **susceptibilidad** de un paramagnético sigue la ley de Curie. El producto $\chi_MT$ da el espín sin hacer más cuentas:`,
{f:r`\chi_MT=\frac{g^2}{8}S(S+1)\;\ud{cm^3\,K/mol}`},
r`Con $g=2$: $0,375$ para un electrón; $1,00$ para dos; $4,375$ para cinco. Si baja al enfriar, los iones vecinos se acoplan al revés (**antiferromagnetismo**). El acetato de cobre(II) tiene dos Cu^{2+} unidos por cuatro puentes y casi no es magnético a baja temperatura.`,
r`El **método de Evans** lo mide en un tubo de RMN: el paramagnético desplaza la señal del disolvente respecto a un capilar con disolvente puro. Basta una gota. Los químicos de complejos lo hacen a diario, porque no hay que aislar el sólido ni destruir la muestra.`]},
{t:'Cuando sobra momento',p:[
r`La fórmula de solo espín supone que el giro orbital está bloqueado. No lo está cuando los t_{2g} se reparten de forma desigual: el Co^{2+} de alto espín da de $4,7$ a $5,2$ en vez de $3,87$. En los lantánidos manda el momento total $J$: el Dy^{3+} llega a $10,6$.`]},
{t:'Tanabe y Sugano',p:[
r`Con más de un electrón $d$ cuenta también la repulsión entre ellos, medida por el parámetro $B$ de Racah. Los diagramas representan la energía de cada estado, $E/B$, frente a $\Delta/B$. Se busca la vertical en que las razones entre bandas coinciden con las medidas y se leen $\Delta$ y $B$.`,
{figura:grafica({x:[0,20],y:[0,50],ejeX:'Δ/B',ejeY:'E/B',titulo:'Tripletes de un d⁸ en octaedro',series:[{f:x=>x,nombre:'³T₂'},{f:x=>(15+3*x-Math.sqrt(225+x*x-18*x))/2,nombre:'³T₁(F)'},{f:x=>(15+3*x+Math.sqrt(225+x*x-18*x))/2,nombre:'³T₁(P)'}],marcas:[{x:9.37,y:9.37,texto:'8500 cm⁻¹'},{x:9.37,y:15.55,texto:''},{x:9.37,y:27.56,texto:''}]}),pie:'Energías sobre el estado fundamental ³A₂. La vertical marca el [Ni(H₂O)₆]²⁺, con Δ/B de 9,4.'},
r`El $B$ de un complejo siempre es menor que el del ion suelto. La razón $\beta=\frac{B}{B_0}$ mide cuánto se extienden los electrones hacia los ligandos: cuanto más covalente el enlace, menor. Es la serie **nefelauxética**, «que expande la nube». Para el níquel con agua, $\frac{907}{1041}=0,87$.`]},
{t:'Estados que brillan',p:[
r`En el rubí, el Cr^{3+} cae a un estado con otro espín y del que solo sale con un salto prohibido: espera unos $3$ milisegundos. Ese retraso permite acumular átomos excitados, y así se construyó el primer **láser**, en 1960, a $694,3\ud{nm}$.`,
r`El [Ru(bpy)_{3}]^{2+} absorbe azul y guarda la energía un microsegundo. En ese rato puede dar o quitar un electrón a otra molécula. Es la base de la **fotocatálisis** con luz visible, que permite hacer reacciones difíciles con una simple lámpara azul.`]}]},
formulas:[
{n:'Momento de solo espín',f:r`\mu=\sqrt{n(n+2)}\;\mu_B`,d:r`$n$: electrones desapareados.`},
{n:'Curie con g = 2',f:r`\chi_MT=0,125\,n(n+2)`,d:r`En $\ud{cm^3\,K/mol}$.`},
{n:'De χ a momento',f:r`\mu=2,828\sqrt{\chi_MT}`,d:'En magnetones de Bohr.'},
{n:'Bandas de un d⁸',f:r`\tilde\nu_2+\tilde\nu_3=3\Delta+15B`,d:r`Con $\tilde\nu_1=\Delta$. Vale también para $d^3$, en otro orden.`}],
ejemplo:{t:'¿Qué hierro es?',p:[
r`Un complejo de Fe^{2+} tiene $\chi_M=0,0104\ud{cm^3/mol}$ a $298\ud{K}$. ¿Cuántos electrones desapareados tiene? ¿Es de alto o de bajo espín? ¿Qué $\Delta$ tiene si su banda está a $962\ud{nm}$?`,
{pasos:[
['Producto',r`$0,0104\cdot298=3,10\ud{cm^3\,K/mol}$.`],
['Momento',r`$2,828\sqrt{3,10}=4,98$.`],
['Electrones',r`$\sqrt{n(n+2)}=4,90$ para $n=4$. Es lo más cercano.`],
['Espín','Un d⁶ con cuatro desapareados: alto.'],
['Separación',r`$\frac{10^7}{962}=10\,400\ud{cm^{-1}}$.`]]}],
fin:[r`Es [Fe(H_{2}O)_{6}]^{2+}. Su banda cae en el infrarrojo, así que apenas tiene color: un verde muy pálido.`],
comprueba:[['2.828*sqrt(0.0104*298)',4.979,''],['1e7/962',10395,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué momento, en magnetones, corresponde a dos electrones desapareados?`,calc:'sqrt(2*4)',r:2.83,u:'',pista:r`$\sqrt{n(n+2)}$.`,sol:r`$\sqrt8=2,83$.`},
{nivel:'base',p:r`Un complejo absorbe a $520\ud{nm}$. ¿Cuál es su $\Delta$, en $\ud{cm^{-1}}$?`,calc:'1e7/520',r:19231,u:'',pista:r`$\frac{10^7}{\lambda}$.`,sol:r`$\frac{10^7}{520}=19\,231\ud{cm^{-1}}$. Absorbe verde y se ve púrpura.`},
{nivel:'intermedio',p:r`Una disolución $2,0\cdot10^{-4}\ud{M}$ de MnO_{4}^{−} ($\varepsilon=2400$) en $1\ud{cm}$, ¿qué absorbancia tiene?`,calc:'2400*2.0e-4*1',r:.48,u:'',pista:r`$A=\varepsilon\ell c$.`,sol:r`$2400\cdot2,0\cdot10^{-4}=0,48$.`},
{nivel:'intermedio',p:r`¿Cuánto vale $\chi_MT$ para el Cr^{3+} (tres desapareados)?`,calc:'0.125*3*5',r:1.875,u:'',pista:r`$0,125\,n(n+2)$.`,sol:r`$0,125\cdot15=1,875\ud{cm^3\,K/mol}$.`},
{nivel:'carrera',p:r`El [Ni(NH_{3})_{6}]^{2+} tiene bandas a $10\,750$, $17\,500$ y $28\,200\ud{cm^{-1}}$. ¿Cuánto vale $B$?`,calc:'(17500+28200-3*10750)/15',r:897,u:'',pista:r`$\tilde\nu_2+\tilde\nu_3-3\tilde\nu_1=15B$.`,sol:r`$\frac{45\,700-32\,250}{15}=897\ud{cm^{-1}}$. Menor que con agua: enlace algo más covalente.`},
{nivel:'carrera',p:r`¿Qué energía, en kJ/mol, tiene la línea del láser de rubí, a $694,3\ud{nm}$?`,calc:'119627/694.3',r:172.3,u:'',pista:r`$\frac{119\,627}{\lambda}$.`,sol:r`$\frac{119\,627}{694,3}=172,3\ud{kJ/mol}$.`}],
errores:[
['Decir que se ve el color que se absorbe','Se ve el complementario.'],
['Buscar saltos d-d en el permanganato','Mn(VII) es d⁰: el color es de transferencia de carga.'],
['Redondear el momento hacia arriba sin pensar','La contribución orbital puede sumar varias décimas.']],
test:[
['base','Una sustancia que absorbe el naranja y el rojo se ve…',['roja','azul verdosa','negra'],1,'El complementario.'],
['base','Un complejo sin electrones desapareados es…',['diamagnético','paramagnético','siempre incoloro'],0,'Puede tener color de todos modos.'],
['base','Al calentar el sulfato de cobre azul se vuelve blanco porque…',['se funde','se oxida el cobre','pierde el agua'],2,'Cambian los ligandos y Δ.'],
['intermedio','El Mn^{2+} apenas tiene color porque sus saltos…',['están prohibidos por espín y por simetría','caen en los rayos X','no existen'],0,'d⁵ de alto espín.'],
['intermedio','El color del MnO_{4}^{−} viene de…',['un salto d-d del manganeso','impurezas','un electrón que pasa del O al Mn'],2,'Transferencia de carga.'],
['intermedio','El Co^{2+} tetraédrico tiene más color que el octaédrico porque…',['pesa menos','no tiene centro de simetría','tiene más electrones'],1,'La regla de Laporte se relaja.'],
['carrera',r`Un producto $\chi_MT$ de $4,375$ indica…`,['un electrón desapareado','tres','cinco'],2,r`$0,125\cdot35$.`],
['carrera','Un valor de β menor que uno indica…',['enlace con parte covalente','que el metal es un gas','un complejo sin ligandos'],0,'La nube de electrones se expande.'],
['carrera','El primer láser usó rubí porque su Cr^{3+}…',['no absorbe luz visible','tarda milisegundos en emitir','es radiactivo'],1,'Permite acumular átomos excitados.']],
resumen:['Se ve el color complementario del absorbido.','Las reglas de selección explican intensidades de 0,01 a 50 000.','El momento magnético cuenta electrones desapareados.','Tanabe-Sugano da Δ y B a partir de las bandas.'],
fuentes:[['OpenStax · Química 2ed, 19.3 Propiedades espectroscópicas y magnéticas',OS+'19-3-propiedades-espectroscopicas-y-magneticas-de-los-compuestos-de-coordinacion'],['Wikipedia · Paramagnetismo',wiki('Paramagnetismo')],['Wikipedia · Teoría del campo de los ligantes',wiki('Teoría del campo de los ligantes')]]
})

ampliar('Q09.11',{
minutos:55,
pregunta:'¿Cómo puede un gramo de metal fabricar toneladas de plástico o de medicamento?',
clave:r`Porque no se gasta. Un **organometálico** tiene un enlace entre un metal y un carbono, y ese enlace se hace y se deshace con facilidad. La molécula de partida se engancha al metal, se transforma a su lado y se suelta. El metal queda libre y vuelve a empezar, miles o millones de veces. Seis premios Nobel tratan de esto.`,
objetivos:['Contar electrones y usar la regla de los 18.','Explicar la retrodonación del CO.','Seguir un ciclo catalítico por etapas.','Calcular número de ciclos y coste del catalizador.'],
requiere:['Q09.08','Q09.09','Q06.07'],
abre:['Q10.06','Q10.11','Q10.12'],
matematicas:[
{t:'TON y TOF',p:[
r`El **TON** (número de ciclos) es moles de producto entre moles de catalizador. El **TOF** es TON por hora. Si $0,010\ud{mol}$ dan $500\ud{mol}$ en $4\ud{h}$: TON $=50\,000$ y TOF $=12\,500\ud{h^{-1}}$. El primero dice cuánto dura; el segundo, lo deprisa que va.`]}],
niveles:{
base:[
{t:'Metal con carbono',p:[
r`Ya los has usado sin saberlo. El polietileno de las bolsas, el ácido acético del pegamento y muchos medicamentos se fabrican con ellos. La **vitamina B12** es uno natural: lleva un enlace cobalto-carbono.`,
{tabla:{cab:['Compuesto','Qué es','Para qué sirve'],filas:[['CH_{3}MgBr','Reactivo de Grignard','Unir carbonos en el laboratorio'],['Fe(C_{5}H_{5})_{2}','Ferroceno','Patrón electroquímico'],['Ni(CO)_{4}','Carbonilo de níquel','Purificar níquel'],['Al(C_{2}H_{5})_{3}','Trietilaluminio','Hacer polietileno; arde solo en el aire']]}},
r`Con un metal como el magnesio, el carbono queda cargado en negativo y ataca a carbonos positivos. Victor Grignard lo descubrió en 1900. Es lo contrario de lo que suele pasar en química orgánica, y por eso resulta tan útil ([[Q10.09]]).`]},
{t:'El bocadillo de hierro',p:[
r`El **ferroceno** apareció por accidente en 1951: un polvo naranja, muy estable. Nadie entendía cómo estaba hecho. La respuesta fue un hierro entre dos anillos planos de cinco carbonos, como el relleno de un bocadillo. No está unido a un carbono, sino a los diez a la vez. Aguanta $400$ °C. Su estructura abrió todo un campo y valió el Nobel de 1973 a Fischer y Wilkinson.`]}],
intermedio:[
{t:'La regla de los 18',p:[
r`Un metal de transición tiene nueve orbitales de valencia: uno $s$, tres $p$ y cinco $d$. Se llenan con $18$ electrones, igual que el carbono se llena con ocho. Se cuentan los del metal **neutro**, los que pone cada ligando y la carga:`,
{tabla:{cab:['Ligando','Electrones (modelo neutro)'],filas:[['CO, PR_{3}, NH_{3}, H_{2}','2'],['H, Cl, CH_{3}','1'],['Eteno, C_{2}H_{4}','2'],['C_{5}H_{5}','5'],['Benceno','6']]}},
{lista:['Cr(CO)_{6}: 6 + 12 = 18.','Fe(CO)_{5}: 8 + 10 = 18.','Ni(CO)_{4}: 10 + 8 = 18.','Ferroceno: 8 + 5 + 5 = 18.','Mn(CO)_{5}: 7 + 10 = 17. Le falta uno, y se une a otro: Mn_{2}(CO)_{10}.']},
r`Los cuadrados planos $d^8$ se quedan en $16$, a gusto ([[Q09.09]]). Y ahí está el truco de la catálisis: pasar de $18$ a $16$ deja un sitio libre.`]},
{t:'Dar y devolver',p:[
r`El CO es una base pésima y se une muy bien a metales con muchos electrones. Da un par con su carbono (**donación** $\sigma$) y recibe electrones del metal en su orbital $\pi^*$ vacío (**retrodonación**). Las dos cosas se refuerzan. Como $\pi^*$ es antienlazante, el enlace C–O se debilita y vibra más despacio:`,
{tabla:{cab:['Especie','ν(CO) (cm⁻¹)'],filas:[['CO libre','2143'],['Ni(CO)_{4}','2060'],['[Co(CO)_{4}]^{−}','1890'],['[Fe(CO)_{4}]^{2−}','1790']]}},
r`Cuanta más carga negativa, más devuelve el metal. El infrarrojo es un chivato perfecto de cuántos electrones tiene.`]}],
carrera:[
{t:'Los cinco pasos',p:[
r`Casi todos los ciclos se montan con las mismas piezas:`,
{tabla:{cab:['Paso','Qué ocurre','N. oxid.','Electrones'],filas:[['Salida o entrada de ligando','Abre o cierra un hueco','0','∓2'],['Adición oxidante','A–B se rompe sobre el metal','+2','+2'],['Inserción migratoria','Un ligando pasa a otro vecino','0','−2'],['Eliminación reductora','A y B se unen y se van','−2','−2'],['Eliminación β','El metal arranca un H vecino','0','+2']]}},
r`La eliminación $\beta$ es el enemigo de las cadenas largas: el metal corta la cadena y deja un doble enlace. Se evita si no hay H en la posición $\beta$ o si no queda hueco.`]},
{t:'Hidrogenar con Wilkinson',p:[
{pasos:[
['Hueco',r`RhCl(PPh_{3})_{3}, de $16$ electrones, pierde una fosfina.`],
['Adición oxidante',r`El H_{2} se parte: Rh(I) pasa a Rh(III).`],
['Llega el alqueno','Se coloca junto a los hidruros.'],
['Inserción',r`Un H pasa al alqueno. Es el paso lento.`],
['Eliminación reductora','El segundo H cierra el alcano, que se va.']]},
r`Con fosfinas **quirales** entrega el hidrógeno por una sola cara. Así se hace desde los años setenta la L-DOPA contra el párkinson, y por eso Knowles, Noyori y Sharpless recibieron el Nobel de 2001. Una molécula de catalizador quiral produce miles de moléculas con la mano correcta.`]},
{t:'Cuatro procesos que mueven el mundo',p:[
{lista:['**Ácido acético** (Monsanto, y después Cativa con iridio): CH_{3}OH + CO → CH_{3}COOH. Selectividad del 99 %. Más de diez millones de toneladas al año.','**Hidroformilación**: alqueno + CO + H_{2} → aldehído. De ahí salen plastificantes y detergentes.','**Acoplamientos con paladio** (Heck, Negishi y Suzuki, Nobel de 2010): unen dos trozos de molécula por sus carbonos. Están en uno de cada cuatro pasos de la síntesis de fármacos.','**Metátesis** (Chauvin, Grubbs y Schrock, 2005): dos alquenos intercambian sus mitades, como dos parejas de baile.']},
r`El de Suzuki: adición oxidante de Ar–Br al Pd(0), cambio del bromuro por el grupo del boro, y eliminación reductora. El boro sobrante es poco tóxico y se lava con agua.`]},
{t:'Homogénea o heterogénea',p:[
r`Un catalizador **disuelto** trabaja con todos sus átomos, a baja temperatura y con gran selectividad. Su problema es recuperarlo: el rodio cuesta más que el oro, y en un medicamento no puede quedar más de unas partes por millón de paladio. Uno **sólido** se filtra y listo, pero cada sitio es distinto y selecciona peor. Soluciones intermedias: anclar el complejo a una sílice, o dejarlo en agua mientras el producto se queda en el aceite. Así se hacen ochocientas mil toneladas de butanal al año.`]}]},
formulas:[
{n:'Cuenta de electrones',f:r`N=G+\sum e_{lig}-q`,d:r`$G$: grupo del metal. $q$: carga del complejo.`},
{n:'Enlaces metal-metal',f:r`m=\frac{18n-N}{2}`,d:r`$n$ metales con $N$ electrones en total.`},
{n:'Ciclos y frecuencia',f:r`TON=\frac{n_{producto}}{n_{cat}}\qquad TOF=\frac{TON}{t}`,d:'El TON mide la vida; el TOF, la velocidad.'}],
ejemplo:{t:'¿Cuánto cuesta el rodio de un kilo de producto?',p:[
r`Se hidrogenan $200\ud{kg}$ de un intermedio ($250\ud{g/mol}$) con un complejo de rodio ($102,9\ud{g/mol}$) y TON de $20\,000$, en $8\ud{h}$. ¿Cuánto rodio se usa y cuál es el TOF? A $150$ euros el gramo, ¿cuánto supone por kilo?`,
{pasos:[
['Producto',r`$\frac{200\,000}{250}=800\ud{mol}$.`],
['Catalizador',r`$\frac{800}{20\,000}=0,040\ud{mol}$, que son $4,12\ud{g}$ de Rh.`],
['TOF',r`$\frac{20\,000}{8}=2500\ud{h^{-1}}$.`],
['Coste',r`$4,12\cdot150=617$ euros: $3,09$ por kilo.`]]}],
fin:[r`Con un TON de $200$ serían $309$ euros por kilo. Por eso se trabaja tanto en la vida del catalizador. Muchas veces, el ligando quiral cuesta más que el metal.`],
comprueba:[['200[kg]/250[g/mol]/20000*102.9[g/mol]',4.116,'g'],['4.116*150/200',3.087,'']]},
ejercicios:[
{nivel:'base',p:r`Con $0,0020\ud{mol}$ de catalizador se obtienen $6,0\ud{mol}$. ¿Cuál es el TON?`,calc:'6.0/0.0020',r:3000,u:'',pista:'Producto entre catalizador.',sol:r`$\frac{6,0}{0,0020}=3000$.`},
{nivel:'base',p:r`¿Cuántos electrones tiene el Cr(C_{6}H_{6})_{2}?`,calc:'6+2*6',r:18,u:'',pista:'El cromo está en el grupo 6.',sol:r`$6+6+6=18$.`},
{nivel:'intermedio',p:r`¿Cuántos CO lleva el carbonilo neutro de un solo átomo de rutenio (grupo 8)?`,calc:'(18-8)/2',r:5,u:'',pista:'Faltan diez electrones.',sol:r`$\frac{18-8}{2}=5$: Ru(CO)_{5}.`},
{nivel:'intermedio',p:r`¿Y cuántos electrones tiene [RhCl(PPh_{3})_{3}]?`,calc:'9+1+3*2',r:16,u:'',pista:'Rodio, grupo 9.',sol:r`$9+1+6=16$.`},
{nivel:'carrera',p:r`¿Cuántos enlaces metal-metal tiene el Fe_{3}(CO)_{12}?`,calc:'(18*3-(3*8+24))/2',r:3,u:'',pista:r`$\frac{18n-N}{2}$.`,sol:r`$N=24+24=48$; $\frac{54-48}{2}=3$: un triángulo.`},
{nivel:'carrera',p:r`Si el enlace C–O es un muelle, ¿qué fracción de su constante de fuerza conserva el CO al pasar de $2143$ a $1790\ud{cm^{-1}}$?`,calc:'(1790/2143)^2',r:.698,u:'',pista:r`$k\propto\tilde\nu^2$.`,sol:r`$\left(\frac{1790}{2143}\right)^2=0,698$: pierde un $30\ud{\%}$.`}],
errores:[
['Mezclar los dos modos de contar electrones','Con ligandos neutros se usa el metal neutro. Con iones, el metal con su carga. El total sale igual.'],
['Creer que todos cumplen la regla de los 18','Falla con d⁸ planos, con los primeros grupos y con ligandos muy grandes.'],
['Confundir TON y TOF','Uno es vida; el otro, velocidad.']],
test:[
['base','Un organometálico tiene…',['un metal disuelto en aceite','un enlace metal-carbono','carbono en la red del acero'],1,'Es la definición.'],
['base','En el ferroceno, el hierro está…',['entre dos anillos de carbono','dentro de un anillo','unido a un solo carbono'],0,'Unido a los diez.'],
['base','Un buen catalizador tiene un TON…',['igual a uno','negativo','muy alto'],2,'Cada molécula trabaja muchas veces.'],
['intermedio','El Mn(CO)_{5} forma parejas porque tiene…',['19 electrones','18 electrones','17 electrones'],2,'Con el enlace Mn–Mn llega a 18.'],
['intermedio','Si el metal devuelve más electrones al CO, la vibración C–O…',['baja de frecuencia','sube de frecuencia','desaparece'],0,'Se llena un orbital antienlazante.'],
['intermedio','En un Grignard, el carbono unido al magnesio se comporta como…',['un ácido fuerte','carga negativa','carga positiva'],1,'Ataca a carbonos positivos.'],
['carrera','En una adición oxidante, el número de oxidación del metal…',['sube dos','baja dos','no cambia'],0,'A–B se parte sobre él.'],
['carrera','El acoplamiento de Suzuki une…',['dos metales','un aminoácido y un azúcar','dos grupos por sus carbonos'],2,'Un haluro y un compuesto de boro.'],
['carrera','La principal pega de un catalizador homogéneo es…',['que selecciona mal','recuperarlo','que solo trabaja su superficie'],1,'Está disuelto con el producto.']],
resumen:['Los organometálicos tienen enlaces metal-carbono.','Muchos cumplen la regla de los 18 electrones; los de 16 dejan hueco.','El CO da y recibe electrones, y el infrarrojo lo cuenta.','Los ciclos combinan adición, inserción y eliminación.'],
fuentes:[['Wikipedia · Química organometálica',wiki('Química organometálica')],['Wikipedia · Regla de los 18 electrones',wiki('Regla de los 18 electrones')],['Wikipedia · Ferroceno',wiki('Ferroceno')],['Wikipedia · Catalizador de Wilkinson',wiki('Catalizador de Wilkinson')]]
})

ampliar('Q09.12',{
minutos:50,
pregunta:'¿Qué hacen unos gramos de metal dentro de tu cuerpo?',
clave:r`Casi un tercio de las proteínas necesita un metal. El hierro lleva el oxígeno; el cinc corta y pega moléculas; el cobre mueve electrones; el molibdeno, en las bacterias, rompe el N_{2}. Los aminoácidos solos no saben hacer esas cosas. La vida eligió unos pocos metales abundantes y **afinó** cada uno con la proteína que lo rodea.`,
objetivos:['Relacionar cada metal con su función.','Explicar cómo la hemoglobina coge y suelta el oxígeno.','Describir el papel del cinc y el hierro en enzimas.','Entender fármacos y venenos metálicos.'],
requiere:['Q09.07','Q09.09','Q09.04'],
abre:['Q12.04','Q12.05','Q12.09'],
matematicas:[
{t:'Una razón que decide',p:[
r`Si un ligando se une con constante $K$, la fracción ocupada es $\frac{K[L]}{1+K[L]}$. Con $K[L]=1$, la mitad; con $10$, el $91\ud{\%}$; con $100$, el $99$. Si compiten dos ligandos, $\frac{[MA]}{[MB]}=\frac{K_A[A]}{K_B[B]}$: gana el que tenga mayor el producto, no siempre el más afín.`]}],
niveles:{
base:[
{t:'La lista de la compra',p:[
{tabla:{cab:['Metal','Cuánto tienes (70 kg)','Para qué'],filas:[['Calcio','1,2 kg','Huesos, contracción, señales'],['Potasio y sodio','140 g y 100 g','Impulsos nerviosos'],['Magnesio','25 g','Acompaña al ATP; clorofila en las plantas'],['Hierro','4 g','Transporte de oxígeno, energía'],['Cinc','2 g','Más de trescientas enzimas'],['Cobre','0,1 g','Mover electrones'],['Cobalto','1 mg','Vitamina B12']]}},
r`Los del principio trabajan como iones sueltos. Los de abajo van agarrados a una proteína. Tanto la falta como el exceso enferman: sin hierro hay anemia; con demasiado, se dañan el hígado y el corazón.`]},
{t:'Hemoglobina',p:[
r`Cada glóbulo rojo lleva unos $270$ millones de hemoglobinas, y cada una, cuatro átomos de hierro sujetos en el centro de un anillo plano, el **hemo**. El hierro es Fe^{2+} y se une al O_{2} en los pulmones, donde abunda, y lo suelta en los tejidos, donde escasea. El rojo de la sangre es el color de ese complejo.`,
r`Lo difícil no es cogerlo. Lo difícil es **no oxidarse**: un hierro suelto se convertiría en herrumbre. La proteína envuelve el hemo y evita que dos hierros se junten con un oxígeno en medio.`]}],
intermedio:[
{t:'Cinc: un ácido de Lewis a medida',p:[
r`El Zn^{2+} no cambia de estado de oxidación, es pequeño y cambia de ligandos deprisa. En la **anhidrasa carbónica** lo sujetan tres histidinas y una molécula de agua. El pKa de esa agua baja de $14$ a $7$: a pH del cuerpo ya es OH^{−}, listo para atacar al CO_{2}.`,
{f:r`CO_2+H_2O\rightleftharpoons HCO_3^-+H^+`},
r`Hace un millón de moléculas por segundo. Sin ella, la sangre no tendría tiempo de soltar el CO_{2} a su paso por el pulmón. Los medicamentos que la bloquean se usan en el glaucoma y el mal de altura.`]},
{t:'Hierro que quema con precisión',p:[
r`Los **citocromos P450** del hígado meten un átomo de oxígeno en un enlace C–H, algo muy difícil a $37$ °C. Forman un Fe(IV)=O tan agresivo que arranca un hidrógeno a casi cualquier molécula. Así se eliminan la mayoría de los medicamentos. El zumo de pomelo bloquea uno de ellos, el 3A4, y algunos fármacos se acumulan de forma peligrosa.`]},
{t:'Dos ligandos pelean por el hierro',p:[
r`El CO se une al hemo libre unas $20\,000$ veces mejor que el O_{2}. En la mioglobina, solo unas $250$. Una histidina cercana forma un enlace de hidrógeno con el O_{2}, que está cargado en negativo al unirse, y con el CO casi no. Ese detalle nos permite vivir, porque el propio cuerpo produce algo de CO.`]}],
carrera:[
{t:'Romper el N₂ sin fábrica',p:[
r`La **nitrogenasa** hace a temperatura ambiente lo que Haber y Bosch a $450$ °C:`,
{f:r`N_2+8H^++8e^-+16\,ATP\to2NH_3+H_2+16\,ADP+16\,P_i`},
r`Su centro tiene siete hierros, un molibdeno, nueve azufres y un **carbono** en medio, que tardó veinte años en identificarse. Antes de unir el N_{2} acumula cuatro electrones como hidruros, y al soltarlos en forma de H_{2} queda un centro muy reductor. El O_{2} la destruye. Las leguminosas la protegen con una hemoglobina propia, que tiñe de rosa los nódulos de sus raíces.`]},
{t:'Agua en oxígeno',p:[
r`Todo el O_{2} del aire lo ha hecho un agregado de cuatro manganesos y un calcio, Mn_{4}CaO_{5}. Con cada fotón pierde un electrón y avanza un escalón, de S_{0} a S_{4}. Al cuarto junta dos oxígenos y suelta O_{2}. Pierre Joliot lo vio en 1969: con destellos de luz, el oxígeno sale cada cuatro. Copiarlo con materiales baratos es el sueño de los electrolizadores ([[Q08.06]] y [[B03.07]]).`]},
{t:'Ajustar un potencial',p:[
r`Las cadenas de electrones necesitan escalones de voltaje ([[Q12.09]]). Con el mismo Fe^{3+}/Fe^{2+}, la célula recorre de $-0,45$ a $+0,40\ud{V}$:`,
{lista:['Ligandos blandos (un azufre de metionina) estabilizan el Fe^{2+}: sube E.','Un ligando con carga negativa (cisteína) estabiliza el Fe^{3+}: baja.','Un entorno sin agua penaliza la carga.']},
r`Las proteínas azules de cobre lo llevan al extremo. Obligan al cobre a una forma a medio camino entre la que gusta al Cu^{+} (tetraedro) y la del Cu^{2+} (cuadrado). Como no tiene que moverse, el electrón salta deprisa: es la **energía de reorganización** de Marcus.`]},
{t:'Medicamentos y venenos',p:[
{lista:['**Cisplatino**: en la sangre, con mucho cloruro, no cambia. Dentro de la célula hay veinte veces menos, suelta los Cl^{−} y une dos guaninas vecinas. El ADN se dobla y la célula se suicida.','**Gadolinio**: siete electrones desapareados. Aclara las imágenes de resonancia. Se da atado a un quelato, porque libre es tóxico.','**Litio**: estabiliza el ánimo en el trastorno bipolar, con un margen estrecho entre dosis útil y tóxica.','**Plomo**: ocupa el lugar del cinc y del calcio, y detiene la síntesis del hemo.','**Mercurio**: se une al azufre; como CH_{3}Hg^{+} cruza al cerebro.','**Quelatos**: EDTA para el plomo, deferoxamina para el exceso de hierro.']},
r`Las bacterias también pelean por los metales. El Fe^{3+} libre es escasísimo, y lo buscan con **sideróforos** como la enterobactina, de constante $10^{49}$, la mayor conocida para un producto natural. Nuestro cuerpo responde escondiendo el hierro cuando hay infección.`]}]},
formulas:[
{n:'Fracción ocupada',f:r`\theta=\frac{K[L]}{1+K[L]}`,d:'Para un sitio independiente, como la mioglobina.'},
{n:'Competencia',f:r`\frac{[MA]}{[MB]}=\frac{K_A[A]}{K_B[B]}`,d:'Con CO y O_{2}, o con un fármaco y el ligando natural.'},
{n:'Capacidad de la sangre',f:r`V_{O_2}=1,34\,c_{Hb}`,d:r`En mL de O_{2} por dL, con $c$ en g/dL.`}],
ejemplo:{t:'El hierro de tus glóbulos rojos',p:[
r`Una persona tiene $5,0\ud{L}$ de sangre con $150\ud{g/L}$ de hemoglobina ($64\,500\ud{g/mol}$, cuatro hierros). ¿Cuánto hierro ($55,85$) lleva? ¿Cuánto O_{2} a $37$ °C y $1,013\ud{bar}$ cabe? ¿Cuánto hierro pierde al donar $0,45\ud{L}$?`,
{pasos:[
['Hemoglobina',r`$750\ud{g}$, o $0,01163\ud{mol}$.`],
['Hierro',r`$0,01163\cdot4=0,0465\ud{mol}$: $2,60\ud{g}$.`],
['Oxígeno',r`Uno por hierro: $0,0465\cdot\frac{8,314\cdot310}{1,013\cdot10^{5}}=1,18\ud{L}$.`],
['Donación',r`$2,60\cdot\frac{0,45}{5,0}=0,23\ud{g}$.`]]}],
fin:[r`De la dieta se absorben $1$ o $2\ud{mg}$ al día, así que reponerlos lleva unos meses. De ahí el tiempo mínimo entre donaciones. Sin hemoglobina, esos cinco litros solo disolverían $15\ud{mL}$ de O_{2}.`],
comprueba:[['750[g]/64500[g/mol]*4*55.85[g/mol]',2.598,'g'],['750[g]/64500[g/mol]*4*8.314[J/mol/K]*310[K]/1.013[bar]',1.183,'L']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos mL de O_{2} lleva cada dL de sangre con $15\ud{g}$ de hemoglobina, a $1,34\ud{mL/g}$?`,calc:'15*1.34',r:20.1,u:'',pista:'Multiplica.',sol:r`$15\cdot1,34=20,1\ud{mL}$.`},
{nivel:'base',p:r`¿Qué porcentaje de la masa de la hemoglobina es hierro?`,calc:'100*4*55.85/64500',r:.346,u:'',pista:'Cuatro átomos.',sol:r`$\frac{223,4}{64\,500}=0,346\ud{\%}$.`},
{nivel:'intermedio',p:r`¿Cuántas moléculas de CO_{2} transforma una anhidrasa ($10^{6}\ud{s^{-1}}$) en el segundo que la sangre pasa por el pulmón si trabaja al $75\ud{\%}$? Da millones.`,calc:'1e6*0.75/1e6',r:.75,u:'',pista:'Ritmo por tiempo.',sol:r`$0,75$ millones.`},
{nivel:'intermedio',p:r`La mioglobina se llena a la mitad con $0,37\ud{kPa}$ de O_{2}. ¿Qué porcentaje está ocupado a $4,0\ud{kPa}$?`,calc:'100*4.0/(4.0+0.37)',r:91.5,u:'',pista:r`$\frac{p}{p+p_{50}}$.`,sol:r`$\frac{4,0}{4,37}=91,5\ud{\%}$.`},
{nivel:'carrera',p:r`La enterobactina tiene $K=10^{49}$ con el Fe^{3+}. ¿Cuántos kJ/mol libera, en valor absoluto, a $298\ud{K}$?`,calc:'8.314*298*49*ln(10)/1000',r:280,u:'',pista:r`$RT\ln K$.`,sol:r`$5,705\cdot49=280\ud{kJ/mol}$: como media docena de enlaces de coordinación.`},
{nivel:'carrera',p:r`¿Cuántos ATP gasta la nitrogenasa para fijar $1,0\ud{g}$ de N_{2} ($28,01$)? Da moles.`,calc:'16/28.01',r:.571,u:'',pista:'Dieciséis por N_{2}.',sol:r`$0,0357\cdot16=0,571\ud{mol}$.`}],
errores:[
['Decir que el hierro de la sangre se oxida al coger oxígeno','Se oxigena: suelta el O_{2} y vuelve a ser Fe^{2+}. Si se oxida del todo ya no sirve (metahemoglobina).'],
['Pensar que más mineral siempre es mejor','Casi todos son tóxicos en exceso.'],
['Creer que la función depende solo del metal','El mismo hemo transporta, oxida o mueve electrones según la proteína.']],
test:[
['base','El hierro de la hemoglobina se une a…',['la glucosa','el O_{2}','el nitrógeno del aire'],1,'Y lo suelta en los tejidos.'],
['base','La vitamina B12 lleva…',['cobalto','hierro','cobre'],0,'Con un enlace Co–C.'],
['base','Sin hierro suficiente aparece…',['el bocio','el escorbuto','la anemia'],2,'Falta hemoglobina.'],
['intermedio','En la anhidrasa carbónica, el cinc…',['se oxida a Zn^{3+}','transporta electrones','hace más ácida al agua'],2,'La convierte en OH^{−} a pH 7.'],
['intermedio','El pomelo es mala compañía de algunos fármacos porque…',['bloquea la enzima que los elimina','los precipita en el estómago','es radiactivo'],0,'Un citocromo P450.'],
['intermedio','La proteína reduce la ventaja del CO sobre el O_{2}…',['oxidando el CO','con un enlace de hidrógeno al O_{2}','calentando el hemo'],1,'Lo da una histidina.'],
['carrera','En el centro de la nitrogenasa hay…',['un anillo de hemo con cobalto','hierro, molibdeno, azufre y un carbono','solo cinc'],1,'Siete Fe y un Mo.'],
['carrera','El cisplatino se activa dentro de la célula porque allí…',['hay poco cloruro','hay más oxígeno','el pH es 2'],0,'Pierde los Cl⁻ y queda libre para unirse.'],
['carrera','Los centros azules de cobre son rápidos porque…',['el cobre está disuelto','llevan carga cero','su forma apenas cambia al pasar el electrón'],2,'Poca energía de reorganización.']],
resumen:['Un tercio de las proteínas necesita un metal.','La proteína ajusta la reactividad, el potencial y la selectividad.','El cinc trabaja como ácido de Lewis; hierro y cobre mueven electrones y oxígeno.','Un metal puede ser nutriente, veneno o medicamento según dosis y ligandos.'],
fuentes:[['Wikipedia · Química bioinorgánica',wiki('Química bioinorgánica')],['Wikipedia · Hemoglobina',wiki('Hemoglobina')],['Wikipedia · Nitrogenasa',wiki('Nitrogenasa')],['Wikipedia · Anhidrasa carbónica',wiki('Anhidrasa carbónica')]]
})
