// Bloque Q04 · Estados de agregación y disoluciones
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))
// Presión de vapor del agua en kPa entre 0 y 150 °C, por Clausius-Clapeyron a partir del punto de ebullición.
const pvAgua=t=>101.325*Math.exp(-40700/8.314*(1/(t+273.15)-1/373.15))
// Factor de compresibilidad de Van der Waals en variables reducidas: volumen v y temperatura t.
const zVdW=t=>v=>3*v/(3*v-1)*1-9/(8*v*t)

ampliar('Q04.01',{
minutos:45,
pregunta:'¿Por qué el agua de la olla no pasa de 100 °C por mucho que subas el fuego?',
clave:r`Porque mientras hierve, el calor se gasta en **separar moléculas**, no en moverlas más deprisa. El estado de una sustancia sale de un pulso entre las fuerzas que juntan las partículas y la agitación térmica. En sólidos y líquidos ganan las fuerzas. En los gases, la agitación.`,
objetivos:['Comparar orden, distancia y movimiento en los tres estados.','Leer una curva de calentamiento.','Calcular el calor de un proceso con cambios de estado.','Interpretar la entropía de vaporización.'],
requiere:['Q03.10'],
abre:['Q04.02','Q04.04','Q04.05','Q04.06'],
matematicas:[
{t:'Calor por tramos',p:[
r`Si la temperatura cambia, $q=mc\,\Delta T$. Si cambia el estado, $q=mL$, sin $\Delta T$. Un calentamiento largo se parte en tramos y se suman. Un kelvin de diferencia equivale a un grado Celsius de diferencia, así que en $\Delta T$ da igual la escala.`]}],
niveles:{
base:[
{t:'Tres estados, tres repartos',p:[
{tabla:{cab:['','Sólido','Líquido','Gas'],filas:[['Orden','De largo alcance, si es cristal','Solo entre vecinos','Ninguno'],['Distancia entre moléculas de agua','0,28 nm','0,31 nm','3,4 nm'],['Movimiento','Vibran en su sitio','Vibran y se deslizan','Vuelan y chocan'],['Forma y volumen','Propios','Volumen propio, forma del recipiente','Los del recipiente'],['¿Se comprime?','Casi nada','Casi nada','Mucho']]}},
r`Sólidos y líquidos son estados **condensados**: las partículas se tocan. Al hervir, el agua ocupa unas $1600$ veces más. En un gas a presión ambiente, las moléculas llenan cerca de una milésima parte del espacio. El resto está vacío.`,
r`Hay más estados. El **plasma** es un gas con iones y electrones libres: el Sol, un rayo, un fluorescente. Los **cristales líquidos** de las pantallas fluyen como un líquido y mantienen las moléculas orientadas.`]},
{t:'La curva de calentamiento',p:[
{figura:grafica({x:[0,320],y:[-20,130],ejeX:'calor aportado (kJ)',ejeY:'temperatura (°C)',titulo:'Curva de calentamiento de 100 g de agua',series:[{puntos:[[0,-10],[2.09,0],[35.5,0],[77.3,100],[303,100],[307,120]]}],marcas:[{x:3,y:0,texto:'fusión'},{x:190,y:100,texto:'ebullición'}]}),pie:'100 g de hielo a −10 °C con calor constante. En los tramos llanos cambia el estado y no la temperatura.'},
r`Fundir un gramo de hielo gasta $334\ud{J}$. Calentar ese gramo de $0$ a $100$ °C, $418$. Evaporarlo, $2257$. Por eso una quemadura con vapor es peor que con agua a la misma temperatura: al condensarse sobre la piel, el vapor devuelve todo ese calor.`]}],
intermedio:[
{t:'Los nombres y las cuentas',p:[
{tabla:{cab:['Paso','Nombre','Calor'],filas:[['Sólido a líquido','Fusión','Absorbe'],['Líquido a gas','Vaporización','Absorbe'],['Sólido a gas','Sublimación','Absorbe'],['Gas a líquido','Condensación','Desprende'],['Líquido a sólido','Solidificación','Desprende'],['Gas a sólido','Sublimación inversa','Desprende']]}},
r`La sublimación es la suma de las otras dos: $\Delta H_{sub}=\Delta H_{fus}+\Delta H_{vap}$, a la misma temperatura. Es la ley de Hess ([[Q06.01]]). El hielo seco, CO_{2} sólido, sublima a $-78$ °C y no moja.`,
r`Fundir rompe parte de la estructura. Vaporizar separa del todo las moléculas. Por eso $\Delta H_{vap}$ suele ser varias veces mayor que $\Delta H_{fus}$: en el agua, $40,7$ frente a $6,0\ud{kJ/mol}$.`]},
{t:'Evaporar no es hervir',p:[
r`Un charco se seca a $15$ °C. Las moléculas más rápidas de la superficie escapan, y el líquido que queda se enfría. Hervir es otra cosa: se forman burbujas **dentro** del líquido, y solo ocurre cuando la presión de vapor iguala a la de fuera ([[Q04.04]]).`,
r`En La Paz, a $3600\ud{m}$, el agua hierve a unos $88$ °C, y las legumbres tardan más. En una olla a presión, a dos atmósferas, hierve a $120$ °C. Lo que cuece es la temperatura, no el burbujeo.`]}],
carrera:[
{t:'La entropía de vaporización',p:[
r`En el punto de ebullición, líquido y vapor están en equilibrio y $\Delta G=0$ ([[Q06.02]]). Entonces:`,
{f:r`\Delta S_{vap}=\frac{\Delta H_{vap}}{T_{eb}}`},
r`En muchos líquidos sale lo mismo, unos $85$ a $88\ud{J/(mol\,K)}$. Es la **regla de Trouton**. Tiene sentido: lo que aumenta el desorden es pasar a un volumen de gas, parecido para todos.`,
{tabla:{cab:['Líquido','Ebullición (K)','Entalpía (kJ/mol)','Entropía J/(mol K)'],filas:[['Benceno','353','30,7','87'],['Cloroformo','334','29,4','88'],['Agua','373','40,7','109'],['Etanol','351','38,6','110'],['Ácido acético','391','23,7','61']]}},
r`Las excepciones enseñan. El agua y el etanol se pasan, porque el líquido estaba más ordenado de lo normal por los enlaces de hidrógeno. El ácido acético se queda corto: en el vapor sus moléculas siguen unidas de dos en dos.`]},
{t:'La estructura de un líquido',p:[
r`Un líquido no está desordenado del todo. La **función de distribución radial**, $g(r)$, compara la densidad a una distancia $r$ de una molécula con la densidad media. En un gas diluido vale uno casi desde el contacto. En un cristal son picos agudos hasta el infinito. En un líquido hay dos o tres ondas que se apagan. Se mide con rayos X o neutrones. El número de primeros vecinos es`,
{f:r`N_1=4\pi\rho\int_0^{r_{\text{mín}}}g(r)\,r^2\,\dd r`},
r`El argón líquido tiene unos doce, como el sólido. El agua, entre cuatro y cinco: conserva a corta distancia el tetraedro del hielo.`,
r`Lindemann propuso en 1910 que un sólido funde cuando sus átomos vibran con una amplitud de alrededor del $10\ud{\%}$ de la distancia entre vecinos. Es una regla aproximada, y acierta bastante con los metales. La causa de la fusión es que las energías de Gibbs de los dos estados se cruzan ([[Q04.06]]).`]},
{t:'Estados que tardan en llegar',p:[
r`Un agua muy pura se puede enfriar a $-38$ °C sin congelarse. Para que nazca un cristal, un grupo de moléculas tiene que crecer hasta un tamaño crítico, y los pequeños se deshacen porque la superficie cuesta energía ([[Q13.04]]). Una mota de polvo ayuda. Las nubes tienen gotas líquidas bajo cero, y los aviones que las cruzan se cubren de hielo de golpe.`]}]},
formulas:[
{n:'Calentar sin cambiar de estado',f:r`q=m\,c\,\Delta T`,d:'c distinta en cada estado: 2,09, 4,18 y 2,01 J/(g K) en hielo, agua y vapor.'},
{n:'Cambio de estado',f:r`q=n\,\Delta H_{\text{cambio}}`,d:'A temperatura constante si la presión es constante.'},
{n:'Regla de Trouton',f:r`\Delta S_{vap}=\frac{\Delta H_{vap}}{T_{eb}}\approx85\ud{J/(mol\,K)}`,d:'Falla con enlaces de hidrógeno y con moléculas asociadas en el vapor.'},
{n:'Sublimación',f:r`\Delta H_{sub}=\Delta H_{fus}+\Delta H_{vap}`,d:'A la misma temperatura.'}],
ejemplo:{t:'De hielo a vapor',p:[
r`¿Cuánto calor hace falta para convertir $100\ud{g}$ de hielo a $-10$ °C en vapor a $100$ °C?`,
{pasos:[
['Calentar el hielo',r`$100\cdot2,09\cdot10=2090\ud{J}$.`],
['Fundirlo',r`$100\cdot334=33\,400\ud{J}$.`],
['Calentar el agua',r`$100\cdot4,18\cdot100=41\,800\ud{J}$.`],
['Vaporizarla',r`$100\cdot2257=225\,700\ud{J}$.`]]}],
fin:[r`En total, $303\ud{kJ}$, y tres cuartas partes se van en vaporizar. Con un hornillo de $1500\ud{W}$ y sin pérdidas, tres minutos y veinte segundos.`],
comprueba:[['100[g]*(2.09[J/g/K]*10[K]+334[J/g]+4.18[J/g/K]*100[K]+2257[J/g])',303,'kJ'],['303[kJ]/1500[W]',202,'s']]},
ejercicios:[
{nivel:'base',p:r`¿Cuánto calor, en kJ, absorben $250\ud{g}$ de hielo a $0$ °C al fundirse?`,calc:'250[g]*334[J/g]',r:83.5,u:'kJ',pista:r`$q=mL$.`,sol:r`$250\cdot334=83\,500\ud{J}=83,5\ud{kJ}$.`},
{nivel:'base',p:r`¿Y cuánto calor hace falta para calentar $1,5\ud{kg}$ de agua de $20$ a $100$ °C, en kJ?`,calc:'1500[g]*4.18[J/g/K]*80[K]',r:501.6,u:'kJ',pista:r`$q=mc\,\Delta T$.`,sol:r`$1500\cdot4,18\cdot80=501\,600\ud{J}=501,6\ud{kJ}$.`},
{nivel:'intermedio',p:r`Se echan $50\ud{g}$ de hielo a $0$ °C en $200\ud{g}$ de agua a $25$ °C. ¿A qué temperatura final, en grados Celsius, llega la mezcla?`,calc:'(200*4.18*25-50*334)/(250*4.18)',r:4.02,u:'',pista:'Lo que cede el agua caliente funde el hielo y calienta el agua que sale de él.',sol:r`$200\cdot4,18\,(25-T)=50\cdot334+50\cdot4,18\,T$. Sale $T=\frac{20\,900-16\,700}{1045}=4,02$ grados.`},
{nivel:'intermedio',p:r`Para el yodo, $\Delta H_{fus}=15,5$ y $\Delta H_{vap}=41,6\ud{kJ/mol}$. ¿Cuánto calor cuesta sublimar $10\ud{g}$? Masa molar de I_{2}: $253,8$.`,calc:'10[g]/253.8[g/mol]*(15.5[kJ/mol]+41.6[kJ/mol])',r:2.25,u:'kJ',pista:'Suma las dos entalpías.',sol:r`$\frac{10}{253,8}\cdot57,1=2,25\ud{kJ}$.`},
{nivel:'carrera',p:r`Estima con la regla de Trouton ($85\ud{J/(mol\,K)}$) la entalpía de vaporización del hexano, que hierve a $342\ud{K}$.`,calc:'85[J/mol/K]*342[K]',r:29.1,u:'kJ/mol',pista:r`$\Delta H=T\,\Delta S$.`,sol:r`$85\cdot342=29\,070\ud{J/mol}=29,1\ud{kJ/mol}$. Lo medido es $28,9$.`},
{nivel:'carrera',p:r`¿Qué distancia media hay entre moléculas de un gas a $298\ud{K}$ y $1\ud{bar}$, en nm? Toma la raíz cúbica del volumen por molécula.`,calc:'(1.381e-23[J/K]*298[K]/1[bar])^(1/3)',r:3.45,u:'nm',pista:r`$\frac VN=\frac{k_BT}{p}$.`,sol:r`$\frac{4,12\cdot10^{-21}}{10^5}=4,12\cdot10^{-26}\ud{m^3}$, y su raíz cúbica es $3,45\ud{nm}$: diez veces el tamaño de una molécula.`}],
errores:[
['Creer que en el sólido las partículas están quietas','Vibran. A temperatura ambiente, con amplitudes de varios picómetros.'],
['Pensar que las burbujas del agua que hierve son aire','Son vapor de agua. El aire disuelto sale antes, al calentar.'],
['Usar la misma fórmula en todos los tramos',r`En un cambio de estado $\Delta T=0$, y $mc\,\Delta T$ daría cero.`]],
test:[
['base','¿Qué estado tiene volumen propio pero no forma propia?',['El sólido','El gas','El líquido'],2,'Se adapta al recipiente.'],
['base','Durante la fusión de un sólido puro, la temperatura…',['no cambia','sube despacio pero sin parar','baja'],0,'El calor se gasta en deshacer la estructura.'],
['base','¿Qué paso absorbe calor?',['Condensación','Sublimación','Solidificación'],1,'Hay que separar moléculas.'],
['intermedio',r`¿Por qué es mayor $\Delta H_{vap}$ que $\Delta H_{fus}$?`,['Porque al vaporizar las moléculas se separan del todo','Porque la ebullición ocurre a más temperatura y nada más','Porque el gas pesa menos'],0,'Al fundir solo se pierde una parte de las atracciones.'],
['intermedio','En lo alto de una montaña, el agua hierve…',['a más temperatura','a la misma temperatura, pero más deprisa','a menos temperatura'],2,'La presión de fuera es menor.'],
['intermedio','¿Por qué quema más el vapor que el agua a 100 °C?',['Porque está más caliente','Porque cede calor al condensarse','Porque se mueve más rápido y entra en la piel'],1,'2257 J por gramo.'],
['carrera','¿Qué indica una entropía de vaporización muy por debajo de 85 J/(mol K)?',['Que las moléculas siguen unidas en el vapor','Que el líquido es muy ordenado','Que la medida se hizo en el vacío'],0,'Es lo que pasa con el ácido acético.'],
['carrera',r`En un líquido, la función $g(r)$…`,['vale siempre uno','tiene picos agudos hasta el infinito','tiene unas pocas ondas que se apagan'],2,'Orden de corto alcance.'],
['carrera','¿Por qué puede haber agua líquida a −20 °C?',['Porque su punto de fusión real es menor','Porque no se ha formado un núcleo de cristal','Porque el hielo es más denso que el líquido'],1,'Es agua subenfriada, un estado metaestable.']],
resumen:['El estado depende de la lucha entre atracciones y agitación térmica.','En un cambio de estado se absorbe o se cede calor sin variar la temperatura.','Vaporizar cuesta más que fundir.','La entropía de vaporización es parecida en muchos líquidos; las excepciones delatan asociaciones.'],
fuentes:[['OpenStax · Química 2ed, 10.3 Transiciones de fase',OS+'10-3-transiciones-de-fase'],['OpenStax · Química 2ed, 1.2 Fases y clasificación de la materia',OS+'1-2-fases-y-clasificacion-de-la-materia'],['Wikipedia · Estado de agregación de la materia',wiki('Estado de agregación de la materia')]]
})

ampliar('Q04.02',{
minutos:55,
pregunta:'¿Cuánto pesa el aire de tu habitación?',
clave:r`Unos cincuenta kilos si mide $40\ud{m^3}$. Se calcula sin báscula, porque todos los gases a presión baja cumplen la misma ecuación, $pV=nRT$. No importa qué gas sea, solo **cuántas moléculas** hay. Y en una mezcla cada gas se comporta como si estuviera solo.`,
objetivos:['Usar la ecuación de los gases ideales con unidades correctas.','Obtener densidades y masas molares.','Calcular presiones parciales en una mezcla.','Relacionar velocidad molecular, masa y temperatura.'],
requiere:['Q04.01'],
abre:['Q04.03','Q05.04','Q07.01'],
matematicas:[
{t:'Proporciones directas e inversas',p:[
r`Si $pV$ es constante, al duplicar la presión el volumen se reduce a la mitad: proporción inversa. Si $\frac VT$ es constante, duplicar $T$ duplica $V$: directa. La temperatura va siempre en **kelvin**. De $20$ a $40$ °C no se duplica: pasa de $293$ a $313\ud{K}$.`]},
{nivel:'carrera',t:'Media cuadrática',p:[
r`La raíz de la media de los cuadrados pesa más los valores altos. De $1$, $2$ y $6$, la media es $3$ y la cuadrática, $\sqrt{\frac{1+4+36}{3}}=3,7$. Interesa porque la energía cinética depende de $v^2$.`]}],
niveles:{
base:[
{t:'De tres leyes a una',p:[
{tabla:{cab:['Ley','Qué se mantiene','Relación'],filas:[['Boyle (1662)','Cantidad y temperatura',r`$p_1V_1=p_2V_2$`],['Charles y Gay-Lussac','Cantidad y presión',r`$\frac{V_1}{T_1}=\frac{V_2}{T_2}$`],['Avogadro (1811)','Presión y temperatura',r`$\frac{V_1}{n_1}=\frac{V_2}{n_2}$`]]}},
'Las tres caben en la **ecuación de los gases ideales**:',
{f:r`pV=nRT,\qquad R=8,314\ud{J/(mol\,K)}=0,08206\ud{atm\,L/(mol\,K)}`},
r`Para resolver un problema conviene escribir primero qué se conoce de las cuatro variables y qué falta. Si el gas cambia de condiciones sin que entren ni salgan moléculas, basta con igualar $\frac{pV}{T}$ antes y después, y $R$ no hace falta.`,
r`Con pascales y metros cúbicos se usa $8,314$. Con atmósferas y litros, $0,08206$. Un mol a $0$ °C y $1\ud{bar}$ ocupa $22,7\ud{L}$. A $1\ud{atm}$, $22,4$. A $25$ °C y $1\ud{bar}$, $24,8$: como un balón de playa grande.`]},
{t:'Densidad y masa molar',p:[
r`Como $n=\frac mM$, la densidad es $\rho=\frac{pM}{RT}$. A la misma presión y temperatura, pesa más el gas de mayor masa molar. El helio ($4$) sube en el aire ($29$). El CO_{2} ($44$) se acumula en las bodegas donde fermenta el vino, y eso es peligroso.`,
r`El aire caliente es menos denso porque tiene menos moléculas por litro. Así vuela un globo.`]}],
intermedio:[
{t:'Mezclas: la ley de Dalton',p:[
r`En un gas ideal las moléculas no se notan entre sí. Cada componente ejerce la presión que tendría solo, su **presión parcial**:`,
{f:r`p_i=x_i\,p,\qquad x_i=\frac{n_i}{n_{total}},\qquad p=\sum p_i`},
{tabla:{cab:['Gas del aire seco','Fracción molar','Presión parcial a 1 atm (kPa)'],filas:[['N_{2}','0,781','79,1'],['O_{2}','0,209','21,2'],['Ar','0,0093','0,94'],['CO_{2}','0,0004','0,04']]}},
r`En la cima del Everest hay el mismo $21\ud{\%}$ de oxígeno, pero la presión total es un tercio. Lo que notan los pulmones es la presión **parcial**: $7\ud{kPa}$.`,
r`Si se recoge un gas sobre agua, lleva vapor de agua. A $25$ °C hay que restar $3,17\ud{kPa}$ a la presión total.`]},
{t:'Volúmenes que reaccionan',p:[
r`A igual presión y temperatura, los volúmenes de gas son proporcionales a los moles. Dos litros de H_{2} reaccionan con uno de O_{2} y dan dos litros de vapor de agua. Gay-Lussac lo observó en 1808, y Avogadro lo explicó: volúmenes iguales tienen el mismo número de moléculas.`,
r`También explica una rareza del tiempo: el aire **húmedo** pesa menos que el seco. A igual presión y temperatura, cada molécula de agua ($18$) ocupa el lugar de una de nitrógeno o de oxígeno ($28$ y $32$). Por eso el aire húmedo tiende a subir y a formar nubes.`]}],
carrera:[
{t:'La teoría cinética',p:[
r`La presión es el resultado de los choques de las moléculas con la pared. Suponiendo que son puntos, que no se atraen y que rebotan sin perder energía, sale $pV=\frac13Nm\overline{v^2}$ ([[F08.01]]). El tercio aparece porque las moléculas se reparten entre las tres direcciones del espacio y solo una es perpendicular a la pared. Comparado con $pV=Nk_BT$:`,
{f:r`\tfrac12m\overline{v^2}=\tfrac32k_BT,\qquad v_{rms}=\sqrt{\frac{3RT}{M}}`},
r`La temperatura mide la energía cinética media por molécula, igual para todos los gases. Las ligeras van más deprisa: a $298\ud{K}$, el H_{2} va a $1920\ud{m/s}$ y el O_{2}, a $482$. No todas van igual: siguen la distribución de Maxwell-Boltzmann ([[F08.02]]).`]},
{t:'Efusión, difusión y choques',p:[
r`Por un agujero diminuto escapan más las moléculas rápidas. La **ley de Graham** compara dos gases:`,
{f:r`\frac{v_1}{v_2}=\sqrt{\frac{M_2}{M_1}}`},
r`Con ella se enriqueció el uranio: el ^{235}UF_{6} escapa solo $1,0043$ veces más deprisa que el ^{238}UF_{6}, y había que repetirlo más de mil veces.`,
r`Si las moléculas van a cientos de metros por segundo, ¿por qué tarda en llegar un perfume? Porque chocan sin parar. El **recorrido libre medio**,`,
{f:r`\lambda=\frac{k_BT}{\sqrt2\,\pi d^2p}`},
r`es de unos $70\ud{nm}$ en el aire. Son siete mil millones de choques por segundo, y cada molécula avanza dando tumbos. La distancia crece con la raíz cuadrada del tiempo. Lo que de verdad reparte el olor son las corrientes de aire.`]},
{t:'Cuándo deja de valer',p:[
r`El modelo falla cuando las moléculas están cerca (presión alta) o van despacio (cerca de condensarse). A $1\ud{bar}$ y temperatura ambiente, el error del nitrógeno es del $0,03\ud{\%}$; el del CO_{2}, del $0,5\ud{\%}$. En una botella de buceo a $200\ud{bar}$ ya es de unos pocos por ciento ([[Q04.03]]).`,
r`La fórmula barométrica es otra aplicación. Con temperatura constante, la presión cae con la altura como $p=p_0e^{-Mgh/RT}$. En el aire se reduce a la mitad cada $5,8\ud{km}$, más o menos.`]}]},
formulas:[
{n:'Gases ideales',f:r`pV=nRT`,d:r`$T$ en kelvin. $R=8,314\ud{J/(mol\,K)}$.`},
{n:'Densidad de un gas',f:r`\rho=\frac{pM}{RT}`,d:'Sirve para medir masas molares.'},
{n:'Presión parcial',f:r`p_i=x_i\,p`,d:'La fracción molar es también la fracción en volumen.'},
{n:'Velocidad cuadrática media',f:r`v_{rms}=\sqrt{\frac{3RT}{M}}`,d:r`$M$ en kg/mol.`},
{n:'Ley de Graham',f:r`\frac{v_1}{v_2}=\sqrt{\frac{M_2}{M_1}}`,d:'Compara velocidades de efusión a igual temperatura y presión.'}],
ejemplo:{t:'¿Qué gas hay en la botella?',p:[
r`Un matraz de $0,500\ud{L}$ contiene $0,897\ud{g}$ de un gas puro a $1,00\ud{bar}$ y $25$ °C. ¿Cuál es su masa molar? ¿Qué puede ser?`,
{pasos:[
['Pasar a unidades del SI',r`$V=5,00\cdot10^{-4}\ud{m^3}$, $p=10^5\ud{Pa}$, $T=298,15\ud{K}$.`],
['Moles',r`$n=\frac{10^5\cdot5,00\cdot10^{-4}}{8,314\cdot298,15}=0,02017\ud{mol}$.`],
['Masa molar',r`$M=\frac{0,897}{0,02017}=44,5\ud{g/mol}$.`]]}],
fin:[r`Encaja con el CO_{2} ($44,0$), el N_{2}O ($44,0$) o el propano ($44,1$). La masa molar sola no decide: si apaga una cerilla es CO_{2}, y si arde, propano.`],
comprueba:[['1[bar]*0.5[L]/(8.314[J/mol/K]*298.15[K])',.02017,'mol'],['0.897[g]/0.02017[mol]',44.5,'g/mol']]},
ejercicios:[
{nivel:'base',p:r`Una jeringuilla tapada tiene $20\ud{mL}$ de aire a $1,0\ud{atm}$. Si se comprime hasta $8\ud{mL}$ sin que cambie la temperatura, ¿qué presión hay, en atm?`,calc:'1.0[atm]*20[mL]/8[mL]',r:2.5,u:'atm',pista:'Ley de Boyle.',sol:r`$\frac{1,0\cdot20}{8}=2,5\ud{atm}$.`},
{nivel:'base',p:r`Un neumático tiene $3,2\ud{bar}$ de presión absoluta a $15$ °C. Tras un viaje está a $45$ °C. ¿Qué presión tiene, en bar, si el volumen no cambia?`,calc:'3.2[bar]*318.15/288.15',r:3.53,u:'bar',pista:'Pasa a kelvin.',sol:r`$3,2\cdot\frac{318,15}{288,15}=3,53\ud{bar}$.`},
{nivel:'intermedio',p:r`¿Cuántos kilos de aire ($M=28,97\ud{g/mol}$) hay en una habitación de $40\ud{m^3}$ a $1,013\ud{bar}$ y $20$ °C?`,calc:'1.013[bar]*40[m^3]*28.97[g/mol]/(8.314[J/mol/K]*293.15[K])',r:48.2,u:'kg',pista:r`$m=\frac{pVM}{RT}$.`,sol:r`$n=\frac{1,013\cdot10^5\cdot40}{8,314\cdot293,15}=1663\ud{mol}$, y $m=48,2\ud{kg}$.`},
{nivel:'intermedio',p:r`Una botella de buceo lleva $2,0\ud{mol}$ de He, $1,0$ de O_{2} y $5,0$ de N_{2} a $180\ud{bar}$. ¿Cuál es la presión parcial del oxígeno?`,calc:'1/(2+1+5)*180[bar]',r:22.5,u:'bar',pista:'Fracción molar por presión total.',sol:r`$\frac18\cdot180=22,5\ud{bar}$.`},
{nivel:'carrera',p:r`¿A qué velocidad cuadrática media van las moléculas de N_{2} ($28,01\ud{g/mol}$) a $298\ud{K}$?`,calc:'sqrt(3*8.314[J/mol/K]*298[K]/28.01[g/mol])',r:515,u:'m/s',pista:r`$M=0,02801\ud{kg/mol}$.`,sol:r`$\sqrt{\frac{3\cdot8,314\cdot298}{0,02801}}=515\ud{m/s}$, más que el sonido en el aire.`},
{nivel:'carrera',p:r`Calcula el recorrido libre medio en el N_{2} a $298\ud{K}$ y $1\ud{bar}$, con $d=0,37\ud{nm}$.`,calc:'1.381e-23[J/K]*298[K]/(sqrt(2)*pi*(0.37[nm])^2*1[bar])',r:67.7,u:'nm',pista:r`$\lambda=\frac{k_BT}{\sqrt2\,\pi d^2p}$.`,sol:r`$\frac{4,115\cdot10^{-21}}{\sqrt2\,\pi\cdot1,369\cdot10^{-19}\cdot10^5}=6,77\cdot10^{-8}\ud{m}=67,7\ud{nm}$. Casi doscientas veces el tamaño de la molécula.`}],
errores:[
['Usar grados Celsius en la ecuación','Con 0 °C saldría volumen cero. Siempre en kelvin.'],
['Mezclar unidades de R con otras de presión o volumen','Con 8,314, pascales y metros cúbicos.'],
['Creer que en altura hay menor porcentaje de oxígeno','El porcentaje es el mismo. Baja la presión parcial.']],
test:[
['base','Si se duplica la temperatura absoluta a presión constante, el volumen…',['se duplica','se reduce a la mitad','no cambia'],0,'Ley de Charles.'],
['base','A igual presión y temperatura, un litro de H_{2} y uno de O_{2} tienen…',['la misma masa','el mismo número de moléculas','la misma densidad'],1,'Hipótesis de Avogadro.'],
['base','¿Qué gas baja al suelo en una bodega?',['El helio','El vapor de agua','El dióxido de carbono'],2,'44 frente a 29 g/mol del aire.'],
['intermedio','La presión parcial de un gas depende…',['de su masa molar y su color','de su fracción molar y la presión total','solo de la temperatura de ebullición'],1,r`$p_i=x_ip$.`],
['intermedio','Al recoger H_{2} sobre agua hay que…',['restar la presión de vapor del agua','sumar la presión de vapor del agua','no corregir nada, porque el agua es líquida'],0,'El gas recogido está húmedo.'],
['intermedio',r`¿Qué se puede obtener midiendo la densidad de un gas a $p$ y $T$ conocidas?`,['Su punto de fusión','Su estructura de Lewis','Su masa molar'],2,r`$M=\frac{\rho RT}{p}$.`],
['carrera','A la misma temperatura, las moléculas de H_{2} y de O_{2} tienen igual…',['velocidad media','energía cinética media','cantidad de movimiento media'],1,r`$\frac32k_BT$.`],
['carrera','¿Cuántas veces más rápido escapa el He que el CH_{4} por un poro?',['4 veces','16 veces','2 veces'],2,r`$\sqrt{16/4}$.`],
['carrera','¿Cuándo falla el modelo de gas ideal?',['A presión alta y temperatura baja','A presión baja y temperatura alta','Cuando el gas es monoatómico'],0,'Las moléculas se notan entre sí.']],
resumen:[r`$pV=nRT$ vale para cualquier gas a presión moderada.`,'La densidad de un gas da su masa molar.','En una mezcla cada gas ejerce su presión parcial, proporcional a su fracción molar.','La temperatura absoluta mide la energía cinética media de las moléculas.'],
fuentes:[['OpenStax · Química 2ed, 9.2 La ley de los gases ideales',OS+'9-2-relaciones-entre-presion-volumen-cantidad-y-temperatura-la-ley-de-los-gases-ideales'],['OpenStax · Química 2ed, 9.3 Mezclas y reacciones',OS+'9-3-estequiometria-de-sustancias-gaseosas-mezclas-y-reacciones'],['OpenStax · Química 2ed, 9.5 La teoría cinético-molecular',OS+'9-5-la-teoria-cinetico-molecular'],['Wikipedia · Ley de Graham',wiki('Ley de Graham')]]
})

ampliar('Q04.03',{
minutos:55,
pregunta:'¿Por qué se enfría la boquilla de un aerosol y cómo se licúa el aire?',
clave:r`Porque las moléculas de un gas real se atraen. Al expandirse se alejan, y vencer esa atracción gasta energía cinética: el gas se enfría. El modelo ideal ignora la atracción y también el **tamaño** de las moléculas. La ecuación de Van der Waals añade las dos cosas con dos constantes.`,
objetivos:['Interpretar el factor de compresibilidad.','Usar la ecuación de Van der Waals.','Explicar el punto crítico.','Relacionar las constantes con el virial y con el efecto Joule-Thomson.'],
requiere:['Q03.10','Q04.02'],
abre:['Q04.06','Q06.03'],
matematicas:[
{t:'Una razón que debería valer uno',p:[
r`$Z=\frac{pV_m}{RT}$, con $V_m=\frac Vn$ el volumen de un mol. En un gas ideal es siempre $1$. Si $Z=0,8$, el gas ocupa un $20\ud{\%}$ menos de lo que dice el modelo.`]},
{nivel:'carrera',t:'Punto de inflexión horizontal',p:[
r`En la isoterma crítica hay un punto donde la curva es plana y cambia de curvatura a la vez: la primera y la segunda derivada valen cero. Esas dos condiciones, con la ecuación, dan tres incógnitas: $V_c$, $T_c$ y $p_c$.`]}],
niveles:{
base:[
{t:'Dos fallos del modelo ideal',p:[
{lista:['**Las moléculas ocupan sitio.** El volumen libre es menor que el del recipiente. Eso hace que la presión sea mayor de lo previsto.','**Las moléculas se atraen.** La que va a chocar con la pared nota el tirón de las demás y golpea más flojo. Eso hace que la presión sea menor.']},
r`A presiones medias suele ganar la atracción, $Z<1$. A presiones muy altas, las moléculas están casi en contacto y gana el tamaño, $Z>1$. El hidrógeno y el helio se atraen tan poco que a temperatura ambiente siempre tienen $Z>1$.`,
{figura:grafica({x:[0,1000],y:[0,2.4],ejeX:'presión (bar)',ejeY:'Z',titulo:'Factor de compresibilidad del dióxido de carbono, el nitrógeno y el hidrógeno',series:[[304.2,73.8,'CO_{2}'],[126.2,33.9,'N_{2}'],[33.2,12.97,'H_{2}']].map(([Tc,pc,nombre])=>({nombre,puntos:Array.from({length:900},(_,k)=>{const v=.36*Math.exp(k/130),t=310/Tc,p=8*t/(3*v-1)-3/(v*v);return [p*pc,p*v*3/(8*t)]}).filter(q=>q[0]>0&&q[0]<1300)})),marcas:[]}),pie:'Curvas de Van der Waals a 310 K. El gas ideal sería una línea horizontal en Z = 1.'}]},
{t:'La ecuación de Van der Waals',p:[
{f:r`\left(p+\frac{an^2}{V^2}\right)(V-nb)=nRT`},
r`La constante $a$ mide la atracción y $b$, el volumen que ocupan las moléculas de un mol. Van der Waals la presentó en su tesis en 1873, cuando muchos todavía dudaban de que hubiera moléculas.`,
{tabla:{cab:['Gas','a (bar L²/mol²)','b (L/mol)','Temperatura crítica (K)'],filas:[['He','0,0346','0,0238','5,2'],['N_{2}','1,37','0,0387','126,2'],['CO_{2}','3,66','0,0429','304,1'],['NH_{3}','4,23','0,0371','405,4'],['H_{2}O','5,54','0,0305','647,1']]}},
r`Las que se atraen mucho, como el agua, tienen $a$ grande.`]}],
intermedio:[
{t:'Licuar un gas y el punto crítico',p:[
r`Al comprimir un gas frío, llega un momento en que empieza a condensarse y la presión deja de subir. Cuanto más caliente está, más hay que apretar. Por encima de su **temperatura crítica** no se licúa a ninguna presión: la agitación siempre gana.`,
r`Por eso el butano de una bombona es líquido a temperatura ambiente (crítica, $152$ °C) y el oxígeno de un hospital se guarda como gas comprimido o muy frío (crítica, $-119$ °C).`,
r`Más allá del punto crítico, líquido y gas no se distinguen. Un **fluido supercrítico** disuelve como un líquido y penetra como un gas. Con CO_{2} a más de $31$ °C y $74\ud{bar}$ se quita la cafeína al café. Al soltar la presión, el CO_{2} se va y no deja residuo.`]},
{t:'Enfriar expandiendo',p:[
r`Si un gas pasa por un estrechamiento de presión alta a baja sin intercambiar calor, conserva la entalpía. Es el efecto **Joule-Thomson**. Si dominan las atracciones, se enfría. El aire a temperatura ambiente baja unos $0,2$ grados por cada bar.`,
r`La máquina de Linde aprovecha el aire ya frío para enfriar el que entra, y así, vuelta a vuelta, llega a licuarlo a $-194$ °C. El hidrógeno y el helio se **calientan** al expandirse a temperatura ambiente. Hay que enfriarlos antes por debajo de su temperatura de inversión.`]}],
carrera:[
{t:'Constantes críticas',p:[
r`Con $\left(\frac{\partial p}{\partial V}\right)_T=0$ y $\left(\frac{\partial^2p}{\partial V^2}\right)_T=0$ en la ecuación de Van der Waals:`,
{f:r`V_c=3b,\qquad T_c=\frac{8a}{27Rb},\qquad p_c=\frac{a}{27b^2}`},
r`Se predice $Z_c=\frac{p_cV_c}{RT_c}=\frac38=0,375$ para todos. Los gases reales dan entre $0,23$ y $0,31$. La ecuación describe la forma, y con las cifras falla cerca del punto crítico.`,
r`Si se mide todo en unidades críticas, $p_r=\frac{p}{p_c}$, etcétera, la ecuación ya no contiene $a$ ni $b$. Dos gases distintos con iguales $p_r$ y $T_r$ tienen casi el mismo $Z$. Es la ley de los **estados correspondientes**, muy usada en ingeniería. Falla con las moléculas muy polares o alargadas.`]},
{t:'El desarrollo del virial',p:[
r`Es una serie en potencias de la densidad, con base teórica firme:`,
{f:r`Z=1+\frac{B(T)}{V_m}+\frac{C(T)}{V_m^2}+\dots`},
r`$B$ depende solo de la interacción entre parejas de moléculas, y se calcula a partir de su energía $E(r)$ ([[Q03.10]]):`,
{f:r`B(T)=-2\pi N_A\int_0^\infty\left(e^{-E(r)/k_BT}-1\right)r^2\,\dd r`},
r`Medir $B$ a varias temperaturas informa del potencial entre dos moléculas. En Van der Waals, $B=b-\frac{a}{RT}$. Se anula a la **temperatura de Boyle**, $T_B=\frac{a}{Rb}$, donde tamaño y atracción se compensan y el gas parece ideal hasta presiones altas. La del nitrógeno es de $327\ud{K}$. La temperatura de inversión de Joule-Thomson a presión baja es el doble, $\frac{2a}{Rb}$. En ambos casos la ecuación sobrestima: para el nitrógeno da $426$ y $852\ud{K}$, y lo medido es $327$ y $621$.`]},
{t:'Las ondas de la isoterma',p:[
r`Por debajo de $T_c$, la ecuación da una curva con un máximo y un mínimo. En medio, al aumentar el volumen subiría la presión, algo imposible en un sistema estable. Maxwell propuso sustituir la onda por una recta horizontal que deja áreas iguales por encima y por debajo. Sale de exigir que líquido y gas tengan el mismo potencial químico ([[Q06.03]]). Las partes que sobran no son inventos: corresponden a líquido sobrecalentado y a vapor sobresaturado, que existen durante un tiempo.`,
r`Los ingenieros usan ecuaciones cúbicas posteriores, como la de Redlich-Kwong (1949) y la de Peng-Robinson (1976). Conservan la idea y ajustan mejor el líquido.`]}]},
formulas:[
{n:'Factor de compresibilidad',f:r`Z=\frac{pV_m}{RT}`,d:'Vale 1 en un gas ideal. Menor que 1 si domina la atracción.'},
{n:'Van der Waals',f:r`p=\frac{RT}{V_m-b}-\frac{a}{V_m^2}`,d:r`Para un mol. $a$: atracción. $b$: tamaño.`},
{n:'Constantes críticas',f:r`T_c=\frac{8a}{27Rb},\qquad p_c=\frac{a}{27b^2},\qquad V_c=3b`,d:'Por encima de la temperatura crítica no hay líquido.'},
{n:'Virial',f:r`Z=1+\frac{B}{V_m}+\dots,\qquad B=b-\frac{a}{RT}`,d:r`La segunda igualdad es la de Van der Waals.`}],
ejemplo:{t:'CO_{2} en un recipiente pequeño',p:[
r`Se mete un mol de CO_{2} en $0,500\ud{L}$ a $310\ud{K}$. Compara la presión ideal con la de Van der Waals, con $a=3,66\ud{bar\,L^2/mol^2}$ y $b=0,0429\ud{L/mol}$.`,
{pasos:[
['Ideal',r`$\frac{0,08314\cdot310}{0,500}=51,5\ud{bar}$.`],
['Corregir el volumen',r`$\frac{0,08314\cdot310}{0,500-0,0429}=56,4\ud{bar}$.`],
['Restar la atracción',r`$\frac{3,66}{0,500^2}=14,6\ud{bar}$.`],
['Presión',r`$56,4-14,6=41,7\ud{bar}$.`]]}],
fin:[r`$Z=\frac{41,7}{51,5}=0,81$. La atracción pesa tres veces más que el tamaño, y el modelo ideal se equivoca en un quinto.`],
comprueba:[['0.08314*310/0.5',51.5,''],['0.08314*310/(0.5-0.0429)-3.66/0.5^2',41.7,''],['41.74/51.55',.81,'']]},
ejercicios:[
{nivel:'base',p:r`A cierta presión, un mol de gas ocupa $0,22\ud{L}$. El modelo ideal predice $0,25$. ¿Cuánto vale $Z$?`,calc:'0.22/0.25',r:.88,u:'',pista:'Volumen real entre ideal.',sol:r`$\frac{0,22}{0,25}=0,88$: dominan las atracciones.`},
{nivel:'base',p:r`Un mol de nitrógeno tiene $b=0,0387\ud{L/mol}$. ¿Qué porcentaje del volumen ocupan las moléculas a $25$ °C y $1\ud{bar}$, donde el volumen molar es de $24,8\ud{L}$?`,calc:'100*0.0387/24.8',r:.156,u:'',pista:'Divide.',sol:r`$\frac{0,0387}{24,8}=0,156\ud{\%}$. Por eso a presión normal el modelo ideal va bien.`},
{nivel:'intermedio',p:r`Calcula con Van der Waals la presión, en bar, de $1\ud{mol}$ de N_{2} en $0,200\ud{L}$ a $300\ud{K}$. Usa $R=0,08314\ud{bar\,L/(mol\,K)}$.`,calc:'0.08314*300/(0.2-0.0387)-1.37/0.2^2',r:120.4,u:'',pista:r`$a=1,37$ y $b=0,0387$.`,sol:r`$\frac{24,94}{0,1613}-\frac{1,37}{0,0400}=154,6-34,3=120,4\ud{bar}$. La ideal es $124,7$.`},
{nivel:'intermedio',p:r`¿Qué temperatura crítica, en K, predice Van der Waals para el NH_{3} ($a=4,23$, $b=0,0371$)?`,calc:'8*4.23/(27*0.08314*0.0371)',r:406,u:'',pista:r`$T_c=\frac{8a}{27Rb}$, con $R=0,08314$.`,sol:r`$\frac{33,84}{0,08328}=406\ud{K}$. Coincide porque las constantes se ajustan con los datos críticos.`},
{nivel:'carrera',p:r`Calcula el segundo coeficiente del virial del CO_{2} a $300\ud{K}$ según Van der Waals, en L/mol.`,calc:'0.0429-3.66/(0.08314*300)',r:-.1038,u:'',pista:r`$B=b-\frac{a}{RT}$.`,sol:r`$0,0429-\frac{3,66}{24,94}=-0,1038\ud{L/mol}$. El valor medido es $-0,122$.`},
{nivel:'carrera',p:r`¿A qué temperatura de Boyle, en K, llega el helio con estas constantes ($a=0,0346$, $b=0,0238$)?`,calc:'0.0346/(0.08314*0.0238)',r:17.5,u:'',pista:r`$T_B=\frac{a}{Rb}$.`,sol:r`$\frac{0,0346}{0,001979}=17,5\ud{K}$. A temperatura ambiente está muy por encima, y por eso $Z>1$.`}],
errores:[
['Pensar que con presión suficiente se licúa cualquier gas','Solo por debajo de su temperatura crítica.'],
[r`Creer que $b$ es el volumen de las moléculas`,'Es unas cuatro veces mayor: dos esferas no pueden acercar sus centros a menos de un diámetro.'],
['Decir que todo gas se enfría al expandirse por una válvula','El hidrógeno y el helio se calientan a temperatura ambiente.']],
test:[
['base',r`Si $Z<1$, domina…`,['el volumen propio de las moléculas','la atracción entre moléculas','la masa del gas'],1,'El gas ocupa menos de lo previsto.'],
['base',r`¿Qué representa $a$ en la ecuación de Van der Waals?`,['La atracción','El volumen del recipiente','La temperatura crítica dividida entre dos'],0,'El agua tiene un valor alto.'],
['base','¿Cuándo se parece más un gas al ideal?',['A presión alta y frío','Cuando está a punto de condensarse','A presión baja y caliente'],2,'Moléculas lejanas y rápidas.'],
['intermedio','Por encima de la temperatura crítica…',['el gas se licúa a baja presión','la sustancia se descompone sin remedio','no hay líquido, por mucha presión que se aplique'],2,'Queda un fluido supercrítico.'],
['intermedio','¿Por qué se descafeína el café con CO_{2} supercrítico?',['Porque disuelve la cafeína y luego se va sin dejar residuo','Porque reacciona con la cafeína y la destruye','Porque enfría los granos'],0,'Basta con bajar la presión.'],
['intermedio','¿Qué pasa al expandir helio a temperatura ambiente por un estrechamiento?',['Se licúa de golpe en la salida','Se calienta un poco','Se enfría mucho'],1,'Está por encima de su temperatura de inversión.'],
['carrera','¿Qué se anula a la temperatura de Boyle?',[r`El segundo coeficiente $B$`,'La presión del gas',r`La constante $a$`],0,'Atracción y tamaño se compensan.'],
['carrera',r`¿Qué valor de $Z_c$ predice Van der Waals?`,['1, como en un gas ideal','0,375, igual para todos','Uno distinto para cada gas'],1,'Los reales están entre 0,23 y 0,31.'],
['carrera','La construcción de Maxwell sustituye la onda de la isoterma por…',['una hipérbola de gas ideal con la misma temperatura','dos rectas verticales','una recta horizontal que deja áreas iguales'],2,'Es la presión de equilibrio.']],
resumen:['Los gases reales se apartan del ideal por el tamaño y la atracción de sus moléculas.',r`$Z$ mide la desviación: menor que uno si domina la atracción.`,'Por encima de la temperatura crítica no existe el líquido.','El coeficiente del virial conecta lo que se mide con el potencial entre moléculas.'],
fuentes:[['OpenStax · Química 2ed, 9.6 Comportamiento no ideal de los gases',OS+'9-6-comportamiento-no-ideal-de-los-gases'],['Wikipedia · Ecuación de Van der Waals',wiki('Ecuación de Van der Waals')],['Wikipedia · Factor de compresibilidad',wiki('Factor de compresibilidad')]]
})

ampliar('Q04.04',{
minutos:50,
pregunta:'¿Por qué un insecto camina sobre el agua, la miel tarda en caer y la colonia se evapora enseguida?',
clave:r`Son tres caras de lo mismo: cuánto se atraen las moléculas de un líquido. La **tensión superficial** mide lo que cuesta crear superficie; la **viscosidad**, lo que cuesta que unas capas resbalen sobre otras, y la **presión de vapor**, cuántas moléculas consiguen escapar.`,
objetivos:['Relacionar las tres propiedades con las fuerzas intermoleculares.','Predecir si un líquido moja una superficie.','Usar la ecuación de Clausius-Clapeyron.','Calcular la presión dentro de una gota.'],
requiere:['Q03.10','Q04.01'],
abre:['Q04.06','Q04.09','Q04.10','Q04.11'],
matematicas:[
{t:'Rectas a partir de exponenciales',p:[
r`Si $p=Ce^{-B/T}$, al tomar logaritmos queda $\ln p=\ln C-\frac BT$. Representando $\ln p$ frente a $\frac1T$ sale una recta de pendiente $-B$. Con dos puntos basta para hallarla: $\ln\frac{p_2}{p_1}=-B\left(\frac{1}{T_2}-\frac{1}{T_1}\right)$.`]}],
niveles:{
base:[
{t:'La superficie y la viscosidad',p:[
r`En el interior del líquido, una molécula está rodeada y los tirones se compensan. En la superficie le faltan vecinas por arriba. Tener superficie cuesta energía, y el líquido la reduce al mínimo: por eso las gotas son redondas. Esa energía por unidad de área es la **tensión superficial**, $\gamma$.`,
{tabla:{cab:['Líquido a 20 °C','Tensión superficial (mN/m)','Viscosidad (mPa s)','Presión de vapor (kPa)'],filas:[['Agua','72,8','1,00','2,34'],['Etanol','22,3','1,20','5,9'],['Hexano','18,4','0,31','16'],['Mercurio','486','1,55','0,00016'],['Glicerina','63','1400','casi 0']]}},
r`La **viscosidad**, $\eta$, crece con las atracciones y con la forma: las moléculas largas se enredan. La glicerina forma tres enlaces de hidrógeno por molécula y fluye con dificultad. Al calentar, todos los líquidos se vuelven más fluidos, como la miel y el aceite del motor.`]},
{t:'Presión de vapor',p:[
r`En una botella cerrada, unas moléculas escapan del líquido y otras vuelven. Cuando se igualan los dos ritmos, la presión del vapor ya no cambia: es la **presión de vapor**. No depende de cuánto líquido haya, solo de cuál es y de la temperatura.`,
{figura:grafica({x:[0,120],y:[0,200],ejeX:'temperatura (°C)',ejeY:'presión de vapor (kPa)',titulo:'Presión de vapor del agua según la temperatura',series:[{f:pvAgua,nombre:'agua'},{puntos:[[0,101.3],[120,101.3]],nombre:'presión al nivel del mar',raya:true},{puntos:[[0,65],[120,65]],nombre:'La Paz, 3600 m',raya:true}],marcas:[{x:100,y:101.3,texto:''},{x:88,y:pvAgua(88),texto:''}]}),pie:'El agua hierve cuando su curva corta la presión de fuera: a 100 °C junto al mar y a 88 °C en La Paz.'},
'Un líquido con presión de vapor alta es **volátil**. La colonia lleva etanol y huele porque se evapora. La humedad relativa del aire es la presión parcial del vapor de agua dividida entre la de equilibrio a esa temperatura.']}],
intermedio:[
{t:'Mojar o no mojar',p:[
r`Compiten dos atracciones: entre las moléculas del líquido (cohesión) y entre el líquido y el sólido (adhesión). El **ángulo de contacto** $\theta$ dice quién gana. En un vidrio limpio, el agua se extiende: $\theta\approx0$. En una sartén antiadherente se junta en gotas: $\theta\approx110°$. El mercurio en vidrio tiene $140°$.`,
r`Dentro de un tubo fino, el agua sube por la pared y arrastra a la columna. La altura equilibra la tensión con el peso (ley de Jurin):`,
{f:r`h=\frac{2\gamma\cos\theta}{\rho gr}`},
r`En un tubo de $0,1\ud{mm}$ de radio sube $15\ud{cm}$. Con $\cos\theta<0$, como en el mercurio, baja. La deducción mecánica está en [[F06.04]].`]},
{t:'La ecuación de Clausius-Clapeyron',p:[
{f:r`\ln\frac{p_2}{p_1}=-\frac{\Delta H_{vap}}{R}\left(\frac1{T_2}-\frac1{T_1}\right)`},
r`La presión de vapor crece casi como una exponencial. En el agua se duplica cada diez o quince grados. Con dos medidas se obtiene $\Delta H_{vap}$. Con una y la entalpía, la temperatura de ebullición a cualquier presión.`,
r`Sirve también para destilar al vacío. Una sustancia que se estropea a $200$ °C puede hervir a $90$ °C si se baja la presión lo suficiente.`]}],
carrera:[
{t:'De dónde sale',p:[
r`A lo largo de la curva de equilibrio, líquido y vapor tienen el mismo potencial químico ([[Q06.03]]). Al variar $p$ y $T$ los dos deben cambiar igual, y eso da la **ecuación de Clapeyron**, que es exacta:`,
{f:r`\frac{\dd p}{\dd T}=\frac{\Delta S}{\Delta V}=\frac{\Delta H}{T\,\Delta V}`},
r`Si se desprecia el volumen del líquido y el vapor es ideal, $\Delta V\approx\frac{RT}{p}$, y sale $\frac{\dd\ln p}{\dd T}=\frac{\Delta H_{vap}}{RT^2}$. Al integrar con $\Delta H$ constante se llega a la fórmula anterior. En realidad $\Delta H_{vap}$ baja con la temperatura y se anula en el punto crítico. Para trabajar con precisión se usa la ecuación empírica de Antoine, $\log p=A-\frac{B}{C+T}$.`]},
{t:'Superficies curvas',p:[
r`Dentro de una gota de radio $r$ la presión es mayor que fuera. Es la ecuación de Young-Laplace, y de ella sale que una gota pequeña se evapora con más facilidad, la **ecuación de Kelvin**:`,
{f:r`\Delta p=\frac{2\gamma}{r},\qquad \ln\frac{p}{p^\circ}=\frac{2\gamma V_m}{rRT}`},
r`Con $r=1\ud{\mu m}$ la presión de vapor sube un $0,1\ud{\%}$. Con $10\ud{nm}$, un $11\ud{\%}$. Por eso una nube no se forma sola en aire limpio: las gotas recién nacidas se evaporarían. Necesitan partículas de polvo o sal donde empezar. En los poros pasa al revés: la superficie es cóncava, y el vapor se condensa antes de llegar a la saturación.`]},
{t:'Viscosidad y activación',p:[
r`Para fluir, una molécula tiene que apartar a sus vecinas y pasar una pequeña barrera. En muchos líquidos la viscosidad sigue una ley tipo Arrhenius ([[Q06.05]]), $\eta=\eta_0e^{E/RT}$, con $E$ de alrededor de un tercio a un cuarto de $\Delta H_{vap}$. En el agua es de unos $16\ud{kJ/mol}$ cerca de $25$ °C.`,
r`En un gas ocurre lo contrario: la viscosidad **aumenta** al calentar. Allí no hay barreras. El rozamiento se debe a moléculas que pasan de una capa a otra llevando su velocidad, y en caliente pasan más. Que un fluido se vuelva más o menos viscoso con la temperatura revela qué mecanismo domina.`,
r`La viscosidad gobierna además lo deprisa que se mueven las moléculas grandes en el seno del líquido. La relación de Stokes-Einstein, $D=\frac{k_BT}{6\pi\eta r}$, permite medir el tamaño de una proteína viendo cómo difunde.`]}]},
formulas:[
{n:'Clausius-Clapeyron',f:r`\ln\frac{p_2}{p_1}=-\frac{\Delta H_{vap}}{R}\left(\frac1{T_2}-\frac1{T_1}\right)`,d:'Presión de vapor a dos temperaturas, en kelvin.'},
{n:'Ascenso capilar',f:r`h=\frac{2\gamma\cos\theta}{\rho gr}`,d:'Mayor cuanto más fino es el tubo.'},
{n:'Presión en una gota',f:r`\Delta p=\frac{2\gamma}{r}`,d:r`En una pompa de jabón es $\frac{4\gamma}{r}$, porque tiene dos caras.`},
{n:'Kelvin',f:r`\ln\frac{p}{p^\circ}=\frac{2\gamma V_m}{rRT}`,d:'Presión de vapor de una gota pequeña.'}],
ejemplo:{t:'¿A qué temperatura hierve el agua en el Teide?',p:[
r`En la cima del Teide, a $3715\ud{m}$, la presión ronda los $64,5\ud{kPa}$. Calcula la temperatura de ebullición con $\Delta H_{vap}=40,7\ud{kJ/mol}$.`,
{pasos:[
['Punto conocido',r`$101,3\ud{kPa}$ a $373,15\ud{K}$.`],
['Logaritmo',r`$\ln\frac{64,5}{101,3}=-0,4514$.`],
['Despejar',r`$\frac1{T_2}=\frac{1}{373,15}+\frac{0,4514\cdot8,314}{40\,700}=2,772\cdot10^{-3}\ud{K^{-1}}$.`],
['Resultado',r`$T_2=360,7\ud{K}$, unos $87,6$ °C.`]]}],
fin:[r`Trece grados menos. La pasta tarda bastante más, porque la cocción se frena al bajar la temperatura ([[Q06.05]]).`],
comprueba:[['ln(64.5/101.3)',-.4514,''],['1/(1/373.15[K]-ln(64.5/101.3)*8.314[J/mol/K]/40.7[kJ/mol])',360.7,'K']]},
ejercicios:[
{nivel:'base',p:r`A $20$ °C el agua tiene una presión de vapor de $2,34\ud{kPa}$. Si el aire contiene vapor a $1,40\ud{kPa}$, ¿qué humedad relativa hay, en %?`,calc:'100*1.40[kPa]/2.34[kPa]',r:59.8,u:'',pista:'Presión parcial entre la de equilibrio.',sol:r`$\frac{1,40}{2,34}=59,8\ud{\%}$.`},
{nivel:'base',p:r`Extender una película de agua de una sola cara en $0,50\ud{m^2}$ más de superficie, ¿cuánta energía cuesta, en mJ? $\gamma=72,8\ud{mN/m}$.`,calc:'72.8[mN/m]*0.5[m^2]',r:36.4,u:'mJ',pista:'Tensión por área.',sol:r`$72,8\cdot0,50=36,4\ud{mJ}$.`},
{nivel:'intermedio',p:r`¿Cuánto sube el agua ($\gamma=72,8\ud{mN/m}$, $\theta=0$) por un vaso de una planta de $20\ud{\mu m}$ de radio, en cm? $g=9,81\ud{m/s^2}$ y $\rho=998\ud{kg/m^3}$.`,calc:'2*72.8[mN/m]/(998[kg/m^3]*9.81[m/s^2]*20[μm])',r:74.4,u:'cm',pista:'Ley de Jurin.',sol:r`$\frac{2\cdot0,0728}{998\cdot9,81\cdot2\cdot10^{-5}}=0,744\ud{m}=74,4\ud{cm}$. Un árbol alto necesita algo más: el tirón de la evaporación en las hojas ([[B11.10]]).`},
{nivel:'intermedio',p:r`El éter dietílico tiene una presión de vapor de $24,7\ud{kPa}$ a $273,15\ud{K}$ y $71,7$ a $298,15\ud{K}$. ¿Cuál es su entalpía de vaporización?`,calc:'8.314[J/mol/K]*ln(71.7/24.7)/(1/273.15[K]-1/298.15[K])',r:28.9,u:'kJ/mol',pista:'Despeja en Clausius-Clapeyron.',sol:r`$\frac{8,314\cdot1,0657}{3,070\cdot10^{-4}}=28\,860\ud{J/mol}=28,9\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`¿Cuánto mayor es la presión dentro de una gota de agua de $0,5\ud{\mu m}$ de radio, en bar?`,calc:'2*72.8[mN/m]/0.5[μm]',r:2.91,u:'bar',pista:r`$\frac{2\gamma}{r}$.`,sol:r`$\frac{0,1456}{5\cdot10^{-7}}=2,91\cdot10^5\ud{Pa}=2,91\ud{bar}$.`},
{nivel:'carrera',p:r`¿Cuántas veces es mayor la presión de vapor de una gota de agua de $5\ud{nm}$ de radio que la de una superficie plana, a $293\ud{K}$? $V_m=18,0\ud{cm^3/mol}$.`,calc:'exp(2*72.8[mN/m]*18[cm^3/mol]/(5[nm]*8.314[J/mol/K]*293[K]))',r:1.24,u:'',pista:'Ecuación de Kelvin.',sol:r`El exponente es $\frac{2\cdot0,0728\cdot1,80\cdot10^{-5}}{5\cdot10^{-9}\cdot2436}=0,215$, y $e^{0,215}=1,24$.`}],
errores:[
['Creer que más líquido da más presión de vapor','Depende de la sustancia y la temperatura. La cantidad solo cambia el tiempo que tarda en alcanzarse.'],
['Confundir viscoso con denso','El aceite es más viscoso que el agua y flota en ella. El mercurio es muy denso y fluye con facilidad.'],
['Usar grados Celsius en Clausius-Clapeyron',r`Los $\frac1T$ van en kelvin.`]],
test:[
['base','¿Por qué son redondas las gotas pequeñas?',['Porque la esfera tiene la menor superficie','Porque el aire las redondea al caer','Porque el agua es polar y gira'],0,'Menos superficie, menos energía.'],
['base','¿Qué líquido será más viscoso?',['Hexano, sin enlaces de hidrógeno','Glicerina, con tres grupos OH','Éter dietílico, que es muy volátil'],1,'Tres enlaces de hidrógeno por molécula.'],
['base','Un líquido hierve cuando su presión de vapor…',['llega a cero','supera la tensión superficial','iguala la presión de fuera'],2,'Entonces pueden formarse burbujas.'],
['intermedio',r`¿Qué indica un ángulo de contacto de $140°$?`,['Que el líquido moja muy bien el sólido','Que el líquido no moja','Que el líquido es volátil'],1,'La cohesión gana a la adhesión.'],
['intermedio',r`¿Qué se obtiene de la pendiente de $\ln p$ frente a $\frac1T$?`,[r`$-\frac{\Delta H_{vap}}{R}$`,'La viscosidad del líquido a temperatura ambiente','La masa molar'],0,'Es la forma recta de Clausius-Clapeyron.'],
['intermedio','¿Para qué sirve destilar al vacío?',['Para que el líquido pese menos y suba mejor','Para aumentar la viscosidad','Para que hierva a menos temperatura'],2,'Así no se descomponen sustancias delicadas.'],
['carrera','¿Por qué hacen falta partículas para formar nubes?',['Porque el agua pura no puede condensarse','Porque las gotas muy pequeñas se evaporan con facilidad','Porque las partículas enfrían el aire que las rodea'],1,'Es el efecto Kelvin.'],
['carrera','Al calentar un gas, su viscosidad…',['disminuye, como en los líquidos','no cambia nunca','aumenta'],2,'Hay más intercambio de moléculas entre capas.'],
['carrera','¿Qué aproximación hay en Clausius-Clapeyron y no en Clapeyron?',['Que el vapor es ideal y el líquido no ocupa','Que hay equilibrio entre las dos fases','Que la temperatura se mide en kelvin'],0,r`Y que $\Delta H_{vap}$ no cambia.`]],
resumen:['Atracciones fuertes dan tensión superficial y viscosidad altas, y presión de vapor baja.','Un líquido hierve cuando su presión de vapor iguala a la exterior.','Clausius-Clapeyron relaciona presión de vapor y temperatura.','Las superficies muy curvas cambian la presión y la evaporación.'],
fuentes:[['OpenStax · Química 2ed, 10.2 Propiedades de los líquidos',OS+'10-2-propiedades-de-los-liquidos'],['OpenStax · Química 2ed, 10.3 Transiciones de fase',OS+'10-3-transiciones-de-fase'],['Wikipedia · Ecuación de Clausius-Clapeyron',wiki('Ecuación de Clausius-Clapeyron')]]
})

ampliar('Q04.05',{
minutos:55,
pregunta:'¿Por qué el grafito escribe y el diamante corta, si los dos son carbono puro?',
clave:r`Por cómo están colocados los átomos. En el diamante cada carbono se une a cuatro vecinos en una red continua. En el grafito forma láminas que resbalan. En un sólido **cristalino** el mismo motivo se repite en las tres direcciones. En uno **amorfo**, como el vidrio, no hay repetición.`,
objetivos:['Clasificar un sólido por el tipo de enlace.','Contar los átomos de una celda y calcular su densidad.','Comparar empaquetamientos.','Interpretar una difracción de rayos X con la ley de Bragg.'],
requiere:['Q02.03','Q03.02','Q03.09'],
abre:['Q13.01','Q13.02'],
matematicas:[
{t:'Repartir átomos entre celdas',p:[
r`Un átomo en un vértice pertenece a ocho cubos: cuenta $\frac18$. En una arista, $\frac14$. En una cara, $\frac12$. Dentro, $1$.`]},
{t:'Diagonales del cubo',p:[
r`En un cubo de lado $a$, la diagonal de una cara mide $a\sqrt2$ y la del cubo, $a\sqrt3$. Los átomos se tocan a lo largo de una de ellas, y de ahí sale el radio.`]}],
niveles:{
base:[
{t:'Cuatro clases de cristales',p:[
{tabla:{cab:['Tipo','Qué hay en los nudos','Qué los une','Propiedades','Ejemplo'],filas:[['Iónico','Iones','Atracción eléctrica','Duro, frágil, funde alto','NaCl'],['Metálico','Cationes','Electrones compartidos por todos','Conduce, se deforma','Cobre'],['Covalente','Átomos','Enlaces covalentes','Muy duro, funde muy alto','Diamante, cuarzo'],['Molecular','Moléculas','Fuerzas intermoleculares','Blando, funde bajo','Hielo, azúcar, yodo']]}},
r`Mirar el punto de fusión y la conductividad casi basta para clasificar un sólido desconocido.`,
r`En el **grafito** cada carbono tiene tres vecinos en una lámina ($142\ud{pm}$) y las láminas están lejos ($335\ud{pm}$). Dentro de la lámina los electrones $\pi$ se mueven y conducen. Al escribir, las láminas se separan y quedan en el papel. Un mismo elemento con formas distintas tiene **alótropos**.`]},
{t:'La celda unidad',p:[
r`Es la caja más pequeña que, repetida, construye el cristal. Hay tres cúbicas:`,
{tabla:{cab:['Celda','Átomos por celda','Vecinos','Espacio ocupado','Ejemplos'],filas:[['Cúbica simple',r`$8\cdot\frac18=1$`,'6','52 %','Polonio'],['Centrada en el cuerpo',r`$1+1=2$`,'8','68 %','Hierro, sodio, wolframio'],['Centrada en las caras',r`$1+6\cdot\frac12=4$`,'12','74 %','Cobre, aluminio, oro']]}},
{figura:esquema({alto:200,titulo:'Celdas cúbicas simple, centrada en el cuerpo y centrada en las caras',piezas:[60,235,410].flatMap((x,t)=>{const V=(a,b,c)=>[x+a*80+c*35,150-b*80-c*30],E=[[0,0,0,1,0,0],[0,1,0,1,1,0],[0,0,0,0,1,0],[1,0,0,1,1,0],[0,0,1,1,0,1],[0,1,1,1,1,1],[0,0,1,0,1,1],[1,0,1,1,1,1],[0,0,0,0,0,1],[1,0,0,1,0,1],[0,1,0,0,1,1],[1,1,0,1,1,1]].map(([a,b,c,d,e,f])=>['linea',...V(a,b,c),...V(d,e,f)]),P=[];for(const a of[0,1])for(const b of[0,1])for(const c of[0,1])P.push(['circulo',...V(a,b,c),7,{color:'var(--c1)',relleno:'var(--c1)'}]);const C=t===1?[[.5,.5,.5]]:t===2?[[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]]:[];return [...E,...P,...C.map(q=>['circulo',...V(...q),7,{color:'var(--c2)',relleno:'var(--c2)'}]),['texto',x+57,190,['simple','cuerpo','caras'][t]]]})}),pie:'En azul, los átomos de los vértices. En naranja, los del centro del cuerpo o de las caras. En el cristal real los vecinos se tocan.'}]}],
intermedio:[
{t:'Densidad a partir de la celda',p:[
{f:r`\rho=\frac{Z\,M}{N_A\,a^3}`},
r`$Z$ es el número de unidades fórmula por celda y $a$, el lado. Con el cobre: $a=361,5\ud{pm}$, $Z=4$ y $M=63,55$ dan $8,93\ud{g/cm^3}$. Se mide $8,96$. Es una de las formas de haber determinado el número de Avogadro con gran precisión, con esferas de silicio casi perfectas.`]},
{t:'Empaquetar esferas',p:[
r`Una capa de bolas se coloca en hexágonos. La segunda va en los huecos. La tercera puede ir sobre la primera (secuencia ABAB, hexagonal compacta: magnesio, cinc) o en los huecos libres (ABCABC, que es la cúbica centrada en las caras). Las dos ocupan el $74\ud{\%}$, el máximo posible. Kepler lo conjeturó en 1611, y la demostración completa se publicó en 2017.`,
r`Entre las esferas quedan huecos **octaédricos** (uno por átomo) y **tetraédricos** (dos por átomo). Muchos compuestos iónicos son un empaquetamiento de aniones con cationes en los huecos. En el NaCl, el Na^{+} llena todos los octaédricos. En la blenda, el Zn^{2+} ocupa la mitad de los tetraédricos. Cabe uno u otro según la relación de radios: por debajo de $0,41$, tetraédrico; de $0,41$ a $0,73$, octaédrico; por encima, ocho vecinos.`]}],
carrera:[
{t:'Ver los átomos con rayos X',p:[
r`Los planos de átomos actúan como espejos débiles. Las ondas reflejadas por planos vecinos, a distancia $d$, se refuerzan si la diferencia de camino es un número entero de longitudes de onda. Es la **ley de Bragg**:`,
{f:r`n\lambda=2d\,\sen\theta,\qquad d_{hkl}=\frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cúbica)}`},
r`Los índices de Miller $(hkl)$ nombran la familia de planos. No todas las reflexiones aparecen. En una red centrada en el cuerpo solo salen las de $h+k+l$ par. En la centrada en las caras, las de los tres índices pares o los tres impares. Con la lista de ángulos se distingue el tipo de celda. Con las **intensidades** se reconstruye la densidad electrónica dentro de ella ([[F14.02]]). Así se resolvieron la sal en 1913, la penicilina en 1945 y miles de proteínas.`]},
{t:'Defectos',p:[
r`Un cristal perfecto no existe por encima del cero absoluto. Crear una vacante cuesta energía, pero aumenta el desorden. La fracción de equilibrio es`,
{f:r`\frac nN=e^{-E_v/k_BT}`},
r`Con $E_v=1,0\ud{eV}$ hay una por cada $6\cdot10^{16}$ sitios a $300\ud{K}$ y una por cada $5000$ cerca de $1360\ud{K}$. En los sólidos iónicos las vacantes van por parejas para no perder la neutralidad (Schottky), o un ion pequeño se va a un hueco (Frenkel, típico de la AgBr de las películas fotográficas). Los defectos dan color a las gemas, permiten la difusión y, en forma de **dislocaciones**, dejan que los metales se deformen ([[Q13.03]]).`]},
{t:'Sólidos sin orden',p:[
r`Si un líquido se enfría deprisa o sus moléculas se enredan, no le da tiempo a cristalizar. Su viscosidad sube hasta valores enormes y se convierte en **vidrio**. No tiene punto de fusión, sino una temperatura de transición vítrea que depende algo de la velocidad de enfriamiento. En difracción da un par de anillos anchos, como un líquido, en vez de picos.`,
r`Es falso que el vidrio de las catedrales haya fluido con los siglos. A temperatura ambiente tardaría muchísimo más que la edad del universo. Las hojas antiguas son más gruesas por un lado porque se fabricaban así ([[Q13.02]]).`,
r`Entre los dos extremos hay sólidos policristalinos, formados por granos con distinta orientación, como casi todos los metales, y **cuasicristales**, ordenados pero sin repetición. Shechtman los descubrió en 1982 y recibió el Nobel en 2011.`]}]},
formulas:[
{n:'Densidad de un cristal',f:r`\rho=\frac{Z\,M}{N_A\,a^3}`,d:r`$a$ en cm si se quiere la densidad en g/cm³.`},
{n:'Radio en la celda',f:r`r=\frac{a\sqrt2}{4}\ \text{(caras)},\qquad r=\frac{a\sqrt3}{4}\ \text{(cuerpo)}`,d:'Los átomos se tocan en la diagonal de la cara o del cubo.'},
{n:'Ley de Bragg',f:r`n\lambda=2d\,\sen\theta`,d:r`$\theta$ se mide desde el plano. En el aparato se lee $2\theta$.`},
{n:'Vacantes en equilibrio',f:r`\frac nN=e^{-E_v/k_BT}`,d:'Fracción de sitios vacíos.'}],
ejemplo:{t:'¿Qué celda tiene el hierro?',p:[
r`El hierro a temperatura ambiente tiene una celda cúbica de $a=286,6\ud{pm}$ y densidad $7,87\ud{g/cm^3}$. ¿Cuántos átomos hay por celda? ¿Cuál es su radio? $M=55,85$.`,
{pasos:[
['Volumen de la celda',r`$(2,866\cdot10^{-8}\ud{cm})^3=2,354\cdot10^{-23}\ud{cm^3}$.`],
['Átomos',r`$Z=\frac{7,87\cdot6,022\cdot10^{23}\cdot2,354\cdot10^{-23}}{55,85}=2,00$.`],
['Tipo','Dos átomos: centrada en el cuerpo.'],
['Radio',r`$r=\frac{286,6\sqrt3}{4}=124,1\ud{pm}$.`]]}],
fin:[r`A $912$ °C pasa a centrada en las caras, con huecos mayores donde cabe más carbono. Todo el tratamiento térmico del acero depende de ese cambio ([[Q13.03]]).`],
comprueba:[['7.87[g/cm^3]*6.022e23[1/mol]*(286.6[pm])^3/55.85[g/mol]',2,''],['286.6[pm]*sqrt(3)/4',124.1,'pm']]},
ejercicios:[
{nivel:'base',p:'Una celda de CsCl tiene un Cl^{−} en cada vértice y un Cs^{+} en el centro. ¿Cuántos iones contiene en total?',calc:'8/8+1',r:2,u:'',pista:'Cada vértice cuenta un octavo.',sol:r`$8\cdot\frac18+1=2$: un CsCl por celda.`},
{nivel:'base',p:'En la celda del NaCl hay Cl^{−} en vértices y caras. ¿Cuántos cloruros son?',calc:'8/8+6/2',r:4,u:'',pista:'Ocho vértices y seis caras.',sol:r`$1+3=4$, y otros cuatro sodios.`},
{nivel:'intermedio',p:r`El aluminio es cúbico centrado en las caras, con $a=405,0\ud{pm}$ y $M=26,98$. Calcula su densidad en $\mathrm{g/cm^3}$.`,calc:'4*26.98[g/mol]/(6.022e23[1/mol]*(405[pm])^3)',r:2.7,u:'g/cm^3',pista:r`$Z=4$.`,sol:r`$\frac{4\cdot26,98}{6,022\cdot10^{23}\cdot6,643\cdot10^{-23}}=2,70\ud{g/cm^3}$.`},
{nivel:'intermedio',p:r`¿Cuál es el radio metálico del oro, con celda centrada en las caras de $a=407,8\ud{pm}$?`,calc:'407.8[pm]*sqrt(2)/4',r:144.2,u:'pm',pista:'Se tocan en la diagonal de la cara.',sol:r`$\frac{407,8\sqrt2}{4}=144,2\ud{pm}$.`},
{nivel:'carrera',p:r`¿A qué ángulo $\theta$ aparece la reflexión $(111)$ del cobre ($a=361,5\ud{pm}$) con rayos X de $154,06\ud{pm}$?`,calc:'asen(154.06/(2*361.5/sqrt(3)))/1[°]',r:21.7,u:'',pista:r`$d_{111}=\frac{a}{\sqrt3}=208,7\ud{pm}$.`,sol:r`$\sen\theta=\frac{154,06}{417,4}=0,3691$, y $\theta=21,7°$. En el aparato se ve a $2\theta=43,3°$.`},
{nivel:'carrera',p:r`Con $E_v=1,28\ud{eV}$, ¿cuántas vacantes por millón de sitios hay en el cobre a $1300\ud{K}$? $k_B=8,617\cdot10^{-5}\ud{eV/K}$.`,calc:'1e6*exp(-1.28/(8.617e-5*1300))',r:10.9,u:'',pista:r`$e^{-E_v/k_BT}$.`,sol:r`$\frac{1,28}{0,1120}=11,43$, y $e^{-11,43}=1,09\cdot10^{-5}$: $10,9$ por millón.`}],
errores:[
['Contar enteros los átomos de los vértices','Cada vértice se comparte entre ocho celdas.'],
['Pensar que todos los sólidos son cristales','El vidrio, muchos plásticos y la mantequilla no lo son, o no del todo.'],
['Creer que el vidrio es un líquido que fluye despacio','Es un sólido amorfo. A temperatura ambiente no fluye.']],
test:[
['base','¿Qué tipo de sólido es el diamante?',['Covalente en red','Molecular','Metálico'],0,'Cada átomo está unido a cuatro.'],
['base','Un sólido blando que funde a 80 °C y no conduce será…',['iónico','molecular','metálico'],1,'Solo hay que vencer fuerzas entre moléculas.'],
['base','¿Qué le falta a un sólido amorfo?',['Átomos','Enlaces entre sus partículas','Orden que se repita a larga distancia'],2,'El vidrio es el ejemplo típico.'],
['intermedio','¿Qué celda aprovecha mejor el espacio?',['La cúbica simple','La cúbica centrada en las caras','La cúbica centrada en el cuerpo'],1,'74 %.'],
['intermedio','¿Dónde están los Na^{+} en la red del NaCl?',['En los huecos octaédricos','En los huecos tetraédricos','En los vértices, mezclados al azar con los cloruros'],0,'Cada uno tiene seis vecinos.'],
['intermedio','¿Cuántos vecinos tiene un átomo en un empaquetamiento compacto?',['Seis','Ocho','Doce'],2,'Seis en su capa y tres en cada una de las de al lado.'],
['carrera','En una red centrada en el cuerpo falta la reflexión (100) porque…',['los planos intermedios la anulan','el aparato no llega a ese ángulo tan pequeño','los rayos X no atraviesan el metal'],0,r`$h+k+l$ es impar.`],
['carrera','¿Qué es un defecto de Schottky?',['Un átomo extraño en la red','Un ion pequeño en un hueco','Una pareja de vacantes de catión y anión'],2,'Mantiene la neutralidad.'],
['carrera','¿Por qué hay vacantes en equilibrio?',['Porque los cristales se fabrican mal','Porque aumentan la entropía','Porque los átomos se evaporan al hacer vacío'],1,'Compensa su coste de energía.']],
resumen:['Los sólidos se clasifican por lo que une sus partículas.','La celda unidad, con su lado y su contenido, da la densidad.','El empaquetamiento más denso ocupa el 74 % del espacio.','La difracción de rayos X revela la posición de los átomos.'],
fuentes:[['OpenStax · Química 2ed, 10.5 El estado sólido de la materia',OS+'10-5-el-estado-solido-de-la-materia'],['OpenStax · Química 2ed, 10.6 Estructuras de red en los sólidos cristalinos',OS+'10-6-estructuras-de-red-en-los-solidos-cristalinos'],['Wikipedia · Ley de Bragg',wiki('Ley de Bragg')]]
})

ampliar('Q04.06',{
minutos:50,
pregunta:'¿Por qué no existe el hielo seco líquido en el supermercado?',
clave:r`Porque el CO_{2} líquido solo es estable por encima de $5,2\ud{bar}$. A presión normal pasa de sólido a gas. Un **diagrama de fases** es el mapa que dice qué estado gana a cada presión y temperatura. Las líneas son las condiciones en que dos conviven.`,
objetivos:['Leer el diagrama de fases de una sustancia pura.','Situar el punto triple y el crítico.','Aplicar la regla de las fases.','Calcular la pendiente de una línea con la ecuación de Clapeyron.'],
requiere:['Q04.01','Q04.04'],
abre:['Q04.09','Q04.10','Q13.03'],
matematicas:[
{t:'Contar ecuaciones e incógnitas',p:[
r`Si hay $v$ variables y $e$ ecuaciones que las relacionan, quedan libres $v-e$. Con dos variables y una ecuación queda una: se está en una línea. Con dos ecuaciones, ninguna: un punto.`]}],
niveles:{
base:[
{t:'El mapa',p:[
{figura:esquema({alto:290,titulo:'Diagrama de fases del dióxido de carbono',piezas:[['flecha',60,250,530,250,'',{color:'var(--tinta)'}],['flecha',60,250,60,20,'',{color:'var(--tinta)'}],['trazo','M80 245Q180 225 230 180',{color:'var(--c1)',grosor:3}],['trazo','M230 180L265 30',{color:'var(--c1)',grosor:3}],['trazo','M230 180Q350 150 430 75',{color:'var(--c1)',grosor:3}],['circulo',230,180,6,{color:'var(--c2)',relleno:'var(--c2)'}],['circulo',430,75,6,{color:'var(--c2)',relleno:'var(--c2)'}],['linea',60,220,500,220,{raya:true}],['texto',140,110,'sólido'],['texto',320,95,'líquido'],['texto',450,150,'gas'],['texto',470,45,'supercrítico'],['texto',240,200,'punto triple: −56,6 °C, 5,2 bar',{ancla:'start'}],['texto',420,95,'punto crítico',{ancla:'start'}],['texto',420,112,'31 °C, 74 bar',{ancla:'start'}],['texto',505,238,'1 bar',{ancla:'end'}],['texto',300,276,'temperatura'],['texto',70,20,'presión',{ancla:'start'}]]}),pie:'Esquema sin escala del CO_{2}. La línea de puntos es la presión atmosférica: pasa por debajo del punto triple y no toca el líquido.'},
{lista:['**Dentro de una zona** hay un solo estado estable.','**Sobre una línea** conviven dos. Al cruzarla se cambia de estado.','**En el punto triple** conviven los tres.','**En el punto crítico** termina la línea entre líquido y gas.']}]},
{t:'El agua, un caso especial',p:[
{tabla:{cab:['Sustancia','Punto triple','Punto crítico'],filas:[['Agua','0,01 °C y 0,0061 bar','374 °C y 221 bar'],['Dióxido de carbono','−56,6 °C y 5,2 bar','31,0 °C y 73,8 bar'],['Nitrógeno','−210,0 °C y 0,125 bar','−147 °C y 34 bar']]}},
r`En casi todas las sustancias, al comprimir un líquido se congela. En el agua pasa lo contrario: la línea entre hielo y líquido se inclina hacia la **izquierda**, porque el líquido es más denso que el hielo. Al apretar hielo cerca de $0$ °C, se funde.`,
r`Por debajo de $0,0061\ud{bar}$ el hielo sublima sin pasar por el líquido. Así se **liofiliza** el café soluble: se congela y se hace vacío. En Marte la presión ronda ese valor, y por eso el agua líquida apenas aguanta en su superficie.`]}],
intermedio:[
{t:'La pendiente de las líneas',p:[
r`La ecuación de Clapeyron da la inclinación de cualquiera de las líneas:`,
{f:r`\frac{\dd p}{\dd T}=\frac{\Delta H}{T\,\Delta V}`},
r`Al fundir hielo, $\Delta H>0$ y $\Delta V<0$: pendiente negativa. Con números, unos $-135\ud{bar}$ por grado. Hacen falta $135$ atmósferas para bajar un grado el punto de fusión.`,
r`Se dice a veces que un patinador se desliza porque su peso funde el hielo. Con la cuchilla llega a unos cientos de bar como mucho: bajaría la fusión unos pocos grados. No explica que se patine a $-20$ °C. Lo que hay es una capa superficial de moléculas poco sujetas, que existe sin presión, y el calor del rozamiento.`]},
{t:'La regla de las fases',p:[
r`Gibbs dedujo cuántas variables se pueden elegir a la vez sin que desaparezca ninguna fase:`,
{f:r`L=C-F+2`},
r`$C$ es el número de componentes independientes, $F$ el de fases y $L$ los **grados de libertad**. Con agua pura: en una zona, $L=1-1+2=2$ (se eligen $p$ y $T$). En una línea, $L=1$: si se fija la temperatura, la presión queda decidida. En el punto triple, $L=0$: no se puede tocar nada. Por eso el punto triple del agua sirvió para definir el kelvin hasta 2019.`]}],
carrera:[
{t:'Por qué gana una fase',p:[
r`A $p$ y $T$ dadas, es estable la fase de menor energía de Gibbs por mol, $\mu$ ([[Q06.03]]). Al calentar, $\mu$ baja con pendiente $-S_m$, y al comprimir sube con pendiente $V_m$:`,
{f:r`\left(\frac{\partial\mu}{\partial T}\right)_p=-S_m,\qquad\left(\frac{\partial\mu}{\partial p}\right)_T=V_m`},
r`El gas tiene la mayor entropía, así que gana al calentar. La fase más densa gana al comprimir. Las líneas son los cruces, y Clapeyron es la condición de que los cruces se mantengan.`,
r`Ehrenfest clasificó los cambios según qué derivada da un salto. En los de **primer orden**, como la fusión, saltan la entropía y el volumen, y hay calor latente. En los continuos, como el del punto crítico, la imanación del hierro a $1043\ud{K}$ o la superfluidez del helio, no hay calor latente, pero el calor específico diverge o salta. Cerca del punto crítico las gotas y burbujas alcanzan el tamaño de la luz visible y el fluido se vuelve lechoso: es la opalescencia crítica.`]},
{t:'Más de una fase sólida',p:[
r`El agua tiene unas veinte formas cristalinas conocidas. El hielo corriente es el $\mathrm{I_h}$. A presiones altas, el hielo VI y el VII funden por encima de $80$ °C. El carbono, el hierro o el azufre también tienen varias. El **diamante** es inestable a presión normal: el grafito está $2,9\ud{kJ/mol}$ más abajo. No se transforma porque la barrera es enorme. Estable y duradero no son lo mismo.`,
r`En la industria farmacéutica esto vale mucho dinero. Un mismo fármaco puede cristalizar en varios **polimorfos** con solubilidad distinta. En 1998 hubo que retirar las cápsulas de ritonavir, un medicamento contra el VIH, porque apareció una forma nueva, más estable y mucho menos soluble.`]},
{t:'Dos componentes',p:[
r`Con dos sustancias hay otra variable, la composición. Se suele fijar la presión y dibujar temperatura frente a composición. Si los sólidos no se mezclan, aparece un **eutéctico**: la proporción que funde a menos temperatura que cualquiera de las dos puras. Estaño y plomo funden a $232$ y $327$ °C, y la mezcla con un $62\ud{\%}$ de estaño, a $183$: es la soldadura clásica. El agua con sal llega a $-21$ °C con un $23\ud{\%}$ de NaCl. Por debajo, echar sal a la carretera no sirve.`,
r`Dentro de una zona de dos fases, la cantidad de cada una se halla con la **regla de la palanca**: son inversamente proporcionales a su distancia a la composición global ([[Q04.10]]).`]}]},
formulas:[
{n:'Ecuación de Clapeyron',f:r`\frac{\dd p}{\dd T}=\frac{\Delta H}{T\,\Delta V}`,d:'Pendiente de cualquier línea entre dos fases.'},
{n:'Regla de las fases',f:r`L=C-F+2`,d:r`Si la presión está fijada, $L=C-F+1$.`},
{n:'Condición de equilibrio',f:r`\mu_\alpha(T,p)=\mu_\beta(T,p)`,d:'Se cumple sobre la línea que separa las dos fases.'}],
ejemplo:{t:'El hielo bajo presión',p:[
r`¿A qué temperatura funde el hielo a $1000\ud{bar}$? Datos: $\Delta H_{fus}=6010\ud{J/mol}$, volúmenes molares de $19,65$ (hielo) y $18,02\ud{cm^3/mol}$ (agua).`,
{pasos:[
['Cambio de volumen',r`$18,02-19,65=-1,63\ud{cm^3/mol}=-1,63\cdot10^{-6}\ud{m^3/mol}$.`],
['Pendiente',r`$\frac{6010}{273,15\cdot(-1,63\cdot10^{-6})}=-1,35\cdot10^7\ud{Pa/K}=-135\ud{bar/K}$.`],
['Variación de temperatura',r`$\frac{999}{-135}=-7,4\ud{K}$.`]]}],
fin:[r`Unos $-7,4$ °C, suponiendo la pendiente constante. Lo medido es cerca de $-9$, porque al subir la presión la línea se va inclinando. En el fondo de un glaciar de $2\ud{km}$ hay unos $180\ud{bar}$, y el hielo puede fundirse a $-1,3$ °C. Esa agua lo ayuda a deslizarse.`],
comprueba:[['6010[J/mol]/(273.15[K]*(18.02[cm^3/mol]-19.65[cm^3/mol]))',-135,'bar/K'],['999/(-135)',-7.4,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántas fases conviven en el punto triple?',calc:'1+2-0',r:3,u:'',pista:r`$L=0$ con un componente.`,sol:r`$F=C+2-L=1+2-0=3$.`},
{nivel:'base',p:'¿Cuántos grados de libertad tiene el agua líquida en equilibrio con su vapor?',calc:'1-2+2',r:1,u:'',pista:'Un componente y dos fases.',sol:r`$1-2+2=1$: al fijar la temperatura, la presión queda determinada.`},
{nivel:'intermedio',p:'Una disolución de sal en agua está en equilibrio con hielo y vapor. ¿Cuántos grados de libertad hay?',calc:'2-3+2',r:1,u:'',pista:'Dos componentes y tres fases.',sol:r`$2-3+2=1$: elegida la concentración, quedan fijas la temperatura y la presión.`},
{nivel:'intermedio',p:r`Para vaporizar agua a $373,15\ud{K}$ hacen falta $40\,660\ud{J/mol}$ y el volumen aumenta $30,1\ud{L/mol}$. ¿Cuánto sube la presión de vapor por kelvin, en kPa/K?`,calc:'40660[J/mol]/(373.15[K]*30.1[L/mol])',r:3.62,u:'kPa/K',pista:'Ecuación de Clapeyron.',sol:r`$\frac{40\,660}{373,15\cdot0,0301}=3620\ud{Pa/K}=3,62\ud{kPa/K}$.`},
{nivel:'carrera',p:r`El grafito está $2900\ud{J/mol}$ por debajo del diamante. Los volúmenes molares son $5,30$ y $3,42\ud{cm^3/mol}$. ¿A qué presión, en kbar, se igualan a $298\ud{K}$?`,calc:'2900[J/mol]/(5.30[cm^3/mol]-3.42[cm^3/mol])',r:15.4,u:'kbar',pista:r`$\Delta\mu$ cambia en $\Delta V\,p$.`,sol:r`$p=\frac{2900}{1,88\cdot10^{-6}}=1,54\cdot10^9\ud{Pa}=15,4\ud{kbar}$. Para que la conversión sea rápida se trabaja a más de $50\ud{kbar}$ y $1400$ °C, con un metal como disolvente.`},
{nivel:'carrera',p:r`Una aleación con $40\ud{\%}$ de estaño, a cierta temperatura, se separa en sólido con $19\ud{\%}$ y líquido con $62\ud{\%}$. ¿Qué porcentaje de la masa es líquido?`,calc:'100*(40-19)/(62-19)',r:48.8,u:'',pista:'Regla de la palanca: brazo contrario entre distancia total.',sol:r`$\frac{40-19}{62-19}=48,8\ud{\%}$.`}],
errores:[
['Creer que a cada temperatura corresponde un estado','Hace falta también la presión.'],
['Pensar que el diamante es el carbono más estable','A presión normal lo es el grafito. El diamante aguanta porque la transformación es lentísima.'],
['Decir que se patina porque el peso funde el hielo','El efecto es demasiado pequeño a temperaturas bajas.']],
test:[
['base','En el punto triple conviven…',['tres sustancias distintas','sólido, líquido y gas','dos líquidos y un gas'],1,'A una sola presión y temperatura.'],
['base','A 1 bar, el hielo seco…',['sublima','se funde','hierve sin llegar nunca a gas'],0,'Su punto triple está a 5,2 bar.'],
['base','¿Qué termina en el punto crítico?',['La existencia del sólido','La línea entre sólido y líquido','La línea entre líquido y gas'],2,'Más allá no se distinguen.'],
['intermedio','¿Por qué la línea de fusión del agua tiene pendiente negativa?',['Porque el hielo es menos denso que el líquido','Porque el agua es polar','Porque su calor de fusión es negativo a presión alta'],0,r`$\Delta V<0$ al fundir.`],
['intermedio','¿Qué es liofilizar?',['Calentar a presión para esterilizar','Congelar y sublimar el agua al vacío','Mezclar con un gas supercrítico'],1,'Por debajo del punto triple.'],
['intermedio','En una zona de una sola fase de una sustancia pura, los grados de libertad son…',['cero','uno','dos'],2,'Presión y temperatura.'],
['carrera','En un cambio de primer orden…',['solo cambia el color','no hay calor latente','hay un salto en entropía y volumen'],2,'Fusión y ebullición lo son.'],
['carrera','¿Qué es un eutéctico?',['Un sólido que no funde','La composición que funde a menor temperatura','El punto donde se cruzan la fase líquida y la supercrítica'],1,'Como la soldadura de estaño y plomo.'],
['carrera','¿Por qué fue un problema el polimorfismo del ritonavir?',['Porque la forma nueva se disolvía peor','Porque la forma nueva era explosiva','Porque la molécula cambió de fórmula'],0,'El cuerpo lo absorbía mucho menos.']],
resumen:['Un diagrama de fases indica el estado estable a cada presión y temperatura.','Sobre las líneas conviven dos fases y en el punto triple, tres.','La pendiente la da la ecuación de Clapeyron.','Gana la fase con menor potencial químico.'],
fuentes:[['OpenStax · Química 2ed, 10.4 Diagramas de fase',OS+'10-4-diagramas-de-fase'],['Wikipedia · Diagrama de fase',wiki('Diagrama de fase')],['Wikipedia · Regla de las fases de Gibbs',wiki('Regla de las fases de Gibbs')]]
})

ampliar('Q04.07',{
minutos:45,
pregunta:'¿Cómo se prepara un litro de suero salino y por qué no basta con «echar un poco de sal»?',
clave:r`La **concentración** dice cuánto soluto hay por cantidad de disolución o de disolvente. Hay varias formas de expresarla, y cada una sirve para algo: la **molaridad** para reaccionar, la **molalidad** cuando cambia la temperatura, la fracción molar para los vapores y las partes por millón para las trazas.`,
objetivos:['Calcular concentraciones en las unidades corrientes.','Pasar de unas a otras con la densidad.','Preparar una disolución por pesada y por dilución.','Explicar por qué los volúmenes no se suman.'],
requiere:['Q04.01','Q05.01'],
abre:['Q04.08','Q04.09','Q05.04','Q11.02'],
matematicas:[
{t:'Una base de cálculo',p:[
r`Para convertir unidades de concentración no hace falta memorizar fórmulas. Se imagina una cantidad cómoda, $1\ud{L}$ o $100\ud{g}$ de disolución, y se calcula cuánto hay de cada cosa. La densidad es el puente entre masa y volumen.`]},
{t:'Millonésimas',p:[
r`Una parte por millón es a la unidad lo que un milímetro a un kilómetro. Un porcentaje se convierte en ppm multiplicando por $10^4$: $0,002\ud{\%}=20\ud{ppm}$.`]}],
niveles:{
base:[
{t:'Las unidades',p:[
r`El **soluto** es lo que se disuelve y el **disolvente**, lo que lo disuelve. En los dos casos la disolución es la suma.`,
{tabla:{cab:['Nombre','Definición','Unidad','Se usa en'],filas:[['Porcentaje en masa','masa de soluto / masa de disolución × 100','%','Etiquetas, industria'],['Concentración en masa','masa de soluto / volumen de disolución','g/L','Análisis clínicos, aguas'],['Molaridad, c','moles de soluto / litros de **disolución**','mol/L o M','Laboratorio'],['Molalidad, b','moles de soluto / kilos de **disolvente**','mol/kg','Propiedades coligativas'],['Fracción molar, x','moles de soluto / moles totales','sin unidad','Vapores, termodinámica'],['Partes por millón','masa de soluto / masa de disolución × 10⁶','ppm (mg/kg)','Contaminantes']]}},
r`En agua diluida, $1\ud{ppm}$ equivale casi a $1\ud{mg/L}$, porque un litro pesa un kilo. Con otro disolvente no.`]},
{t:'Preparar una disolución',p:[
{pasos:[
['Calcular',r`Suero fisiológico: $0,90\ud{\%}$ de NaCl. Para un litro, $9,0\ud{g}$, que son $\frac{9,0}{58,44}=0,154\ud{mol}$.`],
['Pesar','En una balanza, sobre un vaso limpio.'],
['Disolver aparte','Con menos agua de la final.'],
['Enrasar','Se pasa a un matraz aforado de un litro, se enjuaga el vaso y se añade agua hasta la marca.'],
['Mezclar','Tapado, invirtiéndolo varias veces.']]},
r`Se completa **hasta** un litro. No se añade un litro. Para **diluir** se parte de otra más concentrada. Los moles no cambian: $c_1V_1=c_2V_2$.`,
{nota:'Con ácidos concentrados se echa el ácido sobre el agua, despacio. Al revés, el calor puede hacer hervir el agua y salpicar.'}]}],
intermedio:[
{t:'Pasar de una a otra',p:[
r`El ácido clorhídrico comercial dice: $37\ud{\%}$ en masa y $1,19\ud{g/mL}$. ¿Cuál es su molaridad? Se toma un litro: pesa $1190\ud{g}$, de los que $440$ son de HCl. Entre $36,46$, da $12,1\ud{mol/L}$.`,
{f:r`c=\frac{1000\,\rho\,w}{M}`},
r`con $\rho$ en g/mL y $w$ en tanto por uno. Para la molalidad se usa la masa de agua, $1190-440=750\ud{g}$, y salen $16,1\ud{mol/kg}$. Molaridad y molalidad solo coinciden en agua muy diluida.`]},
{t:'Iones, no fórmulas',p:[
r`Una disolución $0,10\ud{M}$ de CaCl_{2} tiene $0,10\ud{M}$ de Ca^{2+} y $0,20\ud{M}$ de Cl^{−}. La sal como tal ya no existe. Se escribe $[\mathrm{Cl^-}]=0,20\ud{M}$, y los corchetes indican la concentración real de una especie.`,
r`Un ácido débil, en cambio, está casi todo sin disociar. En un ácido acético $0,10\ud{M}$ hay solo $0,0013\ud{M}$ de H^{+} ([[Q07.06]]). La concentración **analítica** cuenta todo lo que se echó; la de equilibrio, lo que hay de cada especie.`]}],
carrera:[
{t:'Los volúmenes no se suman',p:[
r`Mezclar $50\ud{mL}$ de agua y $50$ de etanol da unos $96$, no $100$. Las moléculas se encajan mejor juntas. Para describirlo se usa el **volumen molar parcial**: lo que aumenta el volumen de una gran cantidad de mezcla al añadir un mol de un componente.`,
{f:r`\bar V_i=\left(\frac{\partial V}{\partial n_i}\right)_{T,p,n_j},\qquad V=n_1\bar V_1+n_2\bar V_2`},
r`El del etanol puro es $58,4\ud{cm^3/mol}$. En agua muy diluida baja a unos $55$. El del sulfato de magnesio en agua muy diluida es **negativo**, $-1,4$: el ion Mg^{2+} aprieta tanto a las moléculas de agua que el conjunto encoge al añadir sal.`,
r`Las variaciones de los dos componentes están ligadas por la ecuación de Gibbs-Duhem, $n_1\dd\bar V_1+n_2\dd\bar V_2=0$. Si uno sube, el otro baja. Lo mismo vale para el potencial químico ([[Q06.03]]), y ahí es donde se le saca partido.`]},
{t:'Temperatura y exactitud',p:[
r`La molaridad depende de la temperatura, porque el líquido se dilata. El agua ocupa un $0,18\ud{\%}$ más a $20$ que a $4$ °C. Un matraz marcado a $20$ °C y usado a $30$ da un error del $0,26\ud{\%}$. La molalidad y la fracción molar no cambian, porque solo cuentan materia. En trabajos de gran exactitud se pesa todo, también las diluciones, porque una balanza corriente de laboratorio da cinco o seis cifras y un matraz, tres o cuatro.`,
r`La concentración que «notan» las reacciones no es ni siquiera la molaridad. En una disolución $0,1\ud{M}$ de NaCl cada ion está rodeado de una nube de signo contrario y se comporta como si hubiera un $22\ud{\%}$ menos. Esa concentración efectiva es la **actividad**.`]},
{t:'Medir sin separar',p:[
r`¿Cuánta agua tiene un cuerpo humano? Se beben unos gramos de agua con deuterio, se espera a que se reparta y se mide cuánto se ha diluido en la saliva. Con $n_1=c_2V_2$ se despeja el volumen: unos $42\ud{L}$ en una persona de $70\ud{kg}$. Con radiactividad o con isótopos estables, el método de **dilución isotópica** da de las medidas más exactas de la química analítica ([[Q11.07]]).`]}]},
formulas:[
{n:'Molaridad',f:r`c=\frac{n}{V}`,d:r`$V$ es el volumen de la disolución, en litros.`},
{n:'Molalidad',f:r`b=\frac{n}{m_{\text{disolvente}}}`,d:'En mol/kg. No cambia con la temperatura.'},
{n:'Dilución',f:r`c_1V_1=c_2V_2`,d:'Los moles de soluto son los mismos.'},
{n:'De porcentaje a molaridad',f:r`c=\frac{1000\,\rho\,w}{M}`,d:r`$\rho$ en g/mL, $w$ en tanto por uno, $M$ en g/mol.`}],
ejemplo:{t:'Preparar ácido sulfúrico diluido',p:[
r`Se quieren $250\ud{mL}$ de H_{2}SO_{4} $1,00\ud{M}$ a partir del comercial: $96\ud{\%}$ en masa, $1,84\ud{g/mL}$, $M=98,08$. ¿Qué volumen se toma?`,
{pasos:[
['Molaridad del comercial',r`$\frac{1000\cdot1,84\cdot0,96}{98,08}=18,0\ud{M}$.`],
['Igualar moles',r`$18,0\,V_1=1,00\cdot250$.`],
['Volumen',r`$V_1=13,9\ud{mL}$.`]]}],
fin:[r`Se vierten despacio sobre unos $150\ud{mL}$ de agua, con gafas y guantes, se deja enfriar y se enrasa a $250$. Si se enrasa en caliente, al enfriarse faltará volumen y saldrá más concentrado.`],
comprueba:[['1.84[g/mL]*0.96/98.08[g/mol]',18.01,'M'],['1.00[M]*250[mL]/18.01[M]',13.88,'mL']]},
ejercicios:[
{nivel:'base',p:r`Se disuelven $4,0\ud{g}$ de NaOH ($40,0\ud{g/mol}$) hasta $500\ud{mL}$. ¿Qué molaridad resulta?`,calc:'4.0[g]/40.0[g/mol]/500[mL]',r:.2,u:'M',pista:'Moles entre litros.',sol:r`$\frac{0,10}{0,500}=0,2\ud{M}$.`},
{nivel:'base',p:r`¿Qué volumen de una disolución $2,0\ud{M}$ hace falta para preparar $100\ud{mL}$ a $0,050\ud{M}$?`,calc:'0.050[M]*100[mL]/2.0[M]',r:2.5,u:'mL',pista:r`$c_1V_1=c_2V_2$.`,sol:r`$\frac{0,050\cdot100}{2,0}=2,5\ud{mL}$.`},
{nivel:'intermedio',p:r`El amoniaco comercial tiene un $25\ud{\%}$ en masa y $0,91\ud{g/mL}$. ¿Cuál es su molaridad? $M=17,03$.`,calc:'0.91[g/mL]*0.25/17.03[g/mol]',r:13.4,u:'M',pista:'Toma un litro.',sol:r`$\frac{1000\cdot0,91\cdot0,25}{17,03}=13,4\ud{M}$.`},
{nivel:'intermedio',p:r`Un agua contiene $0,45\ud{mg}$ de nitrato por cada $10\ud{mL}$. ¿Cuántas ppm son?`,calc:'0.45[mg]/10[mL]/1[g/mL]*1e6',r:45,u:'',pista:'Pasa a mg por litro.',sol:r`$\frac{0,45}{0,010}=45\ud{mg/L}\approx45\ud{ppm}$. El límite para el agua de consumo es de $50\ud{mg/L}$.`},
{nivel:'carrera',p:r`¿Qué molalidad tiene una disolución de sacarosa ($342,3\ud{g/mol}$) al $30,0\ud{\%}$ en masa?`,calc:'30[g]/342.3[g/mol]/70[g]',r:1.25,u:'mol/kg',pista:r`En $100\ud{g}$ hay $70\ud{g}$ de agua.`,sol:r`$\frac{0,08764}{0,0700}=1,25\ud{mol/kg}$.`},
{nivel:'carrera',p:r`Una mezcla tiene $n_1=1,00\ud{mol}$ de agua y $n_2=1,00\ud{mol}$ de etanol, con volúmenes parciales de $16,9$ y $57,4\ud{cm^3/mol}$. Los puros son $18,0$ y $58,4$. ¿Cuánto encoge al mezclar, en $\mathrm{cm^3}$?`,calc:'(18.0+58.4)-(16.9+57.4)',r:2.1,u:'',pista:r`Compara $\sum n_iV_i$ antes y después.`,sol:r`$76,4-74,3=2,1\ud{cm^3}$, un $2,7\ud{\%}$.`}],
errores:[
['Añadir un litro de agua al soluto','El volumen final no sería un litro. Se enrasa hasta la marca.'],
['Confundir molaridad y molalidad','La primera divide entre litros de disolución; la segunda, entre kilos de disolvente.'],
['Sumar volúmenes de líquidos distintos','Solo se suman las masas. Los volúmenes, por aproximación, si las disoluciones son diluidas.']],
test:[
['base','¿Qué mide la molaridad?',['Moles de soluto por litro de disolución','Gramos de soluto por litro de disolvente','Moles de soluto por kilo de disolución'],0,'Es la unidad corriente en el laboratorio.'],
['base','Al diluir una disolución…',['disminuyen los moles de soluto','aumenta la concentración','los moles de soluto no cambian'],2,'Solo aumenta el volumen.'],
['base','¿Qué se hace antes de enrasar?',['Calentar la disolución hasta que hierva','Disolver con menos agua de la final','Añadir el doble de soluto'],1,'Después se completa hasta la marca.'],
['intermedio','En Na_{2}SO_{4} 0,1 M, la concentración de Na^{+} es…',['0,05 M','0,1 M','0,2 M'],2,'Dos sodios por fórmula.'],
['intermedio','¿Qué dato hace falta para pasar de porcentaje en masa a molaridad?',['La densidad y la masa molar','El punto de ebullición','Solo la masa molar del disolvente'],0,'La densidad une masa y volumen.'],
['intermedio','¿Cuándo coinciden molaridad y molalidad?',['Siempre que el soluto sea iónico','En agua muy diluida','En cualquier disolvente a 0 °C'],1,'Un litro de disolución contiene casi un kilo de agua.'],
['carrera','¿Qué concentración no depende de la temperatura?',['La molalidad','La molaridad','Los gramos por litro'],0,'Solo contiene masas y moles.'],
['carrera','Un volumen molar parcial negativo indica que…',['la medida está mal, porque es imposible','el soluto no se ha disuelto','la disolución encoge al añadir soluto'],2,'Le ocurre al sulfato de magnesio en agua.'],
['carrera','¿Qué mide la actividad?',['La velocidad de disolución','La concentración efectiva','El número de iones por fórmula y su tamaño'],1,'En disoluciones reales suele ser menor que la concentración.']],
resumen:['Cada unidad de concentración compara el soluto con algo distinto.','Con la densidad y una base de cálculo se pasa de una a otra.','En una dilución los moles no cambian.','Las masas se suman; los volúmenes, no.'],
fuentes:[['OpenStax · Química 2ed, 3.3 Molaridad',OS+'3-3-molaridad'],['OpenStax · Química 2ed, 3.4 Otras unidades para las concentraciones',OS+'3-4-otras-unidades-para-las-concentraciones-de-las-soluciones'],['Wikipedia · Concentración',wiki('Concentración')]]
})

ampliar('Q04.08',{
minutos:50,
pregunta:'¿Por qué el refresco caliente pierde el gas y en el té caliente cabe más azúcar?',
clave:r`Porque disolverse es un equilibrio, y el calor lo mueve en sentidos distintos. A casi todos los sólidos los ayuda, porque separar su cristal cuesta energía. A los gases los expulsa, porque al disolverse desprenden calor. La regla general es que lo **semejante disuelve a lo semejante**.`,
objetivos:['Predecir qué se disuelve en qué.','Leer una curva de solubilidad.','Usar la ley de Henry.','Analizar la disolución con entalpía y entropía.'],
requiere:['Q03.10','Q04.07'],
abre:['Q05.07','Q07.10'],
matematicas:[
{t:'Balance de tres pasos',p:[
r`La energía de un proceso no depende del camino. Se puede imaginar que primero se separa el soluto (cuesta), después se hace sitio en el disolvente (cuesta) y al final se juntan (devuelve). La suma decide si el vaso se calienta o se enfría.`]}],
niveles:{
base:[
{t:'Semejante con semejante',p:[
{tabla:{cab:['','Disolvente polar (agua)','Disolvente apolar (hexano)'],filas:[['Iónico (NaCl)','Se disuelve a menudo','No'],['Polar (azúcar, etanol)','Se disuelve','Poco'],['Apolar (grasa, yodo)','Casi nada','Se disuelve']]}},
r`En el agua, los iones se rodean de moléculas que les presentan el lado de signo contrario. Esa **hidratación** compensa la energía de la red. El azúcar forma enlaces de hidrógeno. La grasa no ofrece nada a cambio de los enlaces de hidrógeno que el agua tendría que romper, y se queda fuera.`,
r`Una molécula con una parte de cada clase depende del equilibrio entre ellas. El etanol, con dos carbonos, se mezcla con el agua en cualquier proporción. El 1-octanol, con ocho, apenas ($0,5\ud{g/L}$).`]},
{t:'Hasta cuánto cabe',p:[
r`La **solubilidad** es la concentración de la disolución saturada: la que está en equilibrio con soluto sin disolver. Siguen disolviéndose y cristalizando partículas, al mismo ritmo.`,
{figura:grafica({x:[0,100],y:[0,250],ejeX:'temperatura (°C)',ejeY:'g por 100 g de agua',titulo:'Solubilidad de varias sales en agua según la temperatura',series:[{puntos:[[0,13.3],[10,20.9],[20,31.6],[30,45.8],[40,63.9],[50,85.5],[60,110],[80,169],[100,246]],nombre:'KNO_{3}'},{puntos:[[0,35.7],[20,36],[40,36.6],[60,37.3],[80,38.4],[100,39.8]],nombre:'NaCl'},{puntos:[[0,28],[20,34.2],[40,40.1],[60,45.8],[80,51.3],[100,56.3]],nombre:'KCl'}]}),pie:'El nitrato de potasio es ideal para purificar por recristalización: se disuelve en caliente y cristaliza al enfriar.'},
r`Si se enfría despacio una disolución saturada, a veces no cristaliza y queda **sobresaturada**. Las bolsas de calor instantáneo llevan acetato de sodio así: al doblar una chapita empieza la cristalización y suben a $54$ °C.`]}],
intermedio:[
{t:'Gases: la ley de Henry',p:[
r`La cantidad de gas disuelto es proporcional a su presión parcial sobre el líquido:`,
{f:r`c=k_H\,p`},
{tabla:{cab:['Gas en agua a 25 °C',r`$k_H$ en mol/(L bar)`],filas:[['He',r`$3,8\cdot10^{-4}$`],['N_{2}',r`$6,4\cdot10^{-4}$`],['O_{2}',r`$1,3\cdot10^{-3}$`],['CO_{2}',r`$3,3\cdot10^{-2}$`]]}},
r`Una botella de refresco se llena con CO_{2} a unos $4\ud{bar}$. Al abrirla, la presión parcial cae a la del aire y el gas sobra. En los buceadores ocurre lo mismo con el nitrógeno de la sangre: si suben deprisa, se forman burbujas en los tejidos.`,
r`En agua caliente cabe menos oxígeno: $14,6\ud{mg/L}$ a $0$ °C y $7,6$ a $30$. El agua templada que vierte una central puede asfixiar a los peces.`]},
{t:'¿Calor o frío al disolver?',p:[
{f:r`\Delta H_{dis}=U_{red}+\Delta H_{hid}`},
r`En el NaCl, $787-783=+4\ud{kJ/mol}$: apenas se nota. El CaCl_{2} desprende $81$ y calienta el agua. El NH_{4}NO_{3} absorbe $26$ y se usa en las bolsas de frío. Que una sal se disuelva absorbiendo calor demuestra que la energía no lo decide todo: el desorden también cuenta.`,
r`El principio de Le Châtelier ([[Q07.02]]) predice el efecto de la temperatura. Si disolver absorbe calor, calentar ayuda.`]}],
carrera:[
{t:'La solubilidad ideal',p:[
r`Si soluto y disolvente se parecieran tanto que mezclarlos no costara nada, disolver un sólido sería como fundirlo. Igualando potenciales químicos se llega a`,
{f:r`\ln x=-\frac{\Delta H_{fus}}{R}\left(\frac1T-\frac1{T_{fus}}\right)`},
r`El disolvente no aparece. Para el naftaleno ($\Delta H_{fus}=19,1\ud{kJ/mol}$, funde a $353\ud{K}$) da $x=0,30$ a $298\ud{K}$. En benceno se mide $0,296$. En etanol, $0,03$: allí la mezcla no es ideal. La fórmula enseña también que, a igualdad de lo demás, los sólidos de punto de fusión alto se disuelven peor. En farmacia es un quebradero de cabeza habitual.`]},
{t:'Medir la semejanza',p:[
r`Hildebrand propuso comparar la energía de cohesión por unidad de volumen, $\delta=\sqrt{\frac{\Delta H_{vap}-RT}{V_m}}$. Dos líquidos con $\delta$ parecidos se mezclan bien. Hansen separó $\delta$ en tres partes: dispersión, polar y enlace de hidrógeno. La industria de pinturas elige así los disolventes.`,
r`Para saber cómo se reparte un compuesto en un ser vivo se usa su coeficiente entre 1-octanol y agua, $\log P$. Con $P=1000$, $\log P=3$: prefiere la grasa mil a uno. El DDT, con $6,9$, se acumula en los tejidos a lo largo de la cadena alimentaria ([[Q13.10]]).`]},
{t:'El efecto hidrofóbico',p:[
r`Pasar metano de un disolvente apolar al agua libera un poco de calor a $25$ °C, y sin embargo es muy desfavorable: $\Delta G=+12\ud{kJ/mol}$. Lo que se opone es la **entropía**. Alrededor de una molécula apolar pequeña, el agua mantiene sus enlaces de hidrógeno a costa de orientarse, y pierde libertad. Juntar dos moléculas apolares reduce la superficie expuesta y libera agua. El aceite se junta más por lo que gana el agua que por lo que se atraen sus moléculas. El plegamiento de las proteínas se apoya en esto ([[Q12.03]]).`,
r`Las sales modifican el efecto. Unas, como los sulfatos, expulsan a las proteínas de la disolución (*salting out*). Otras, como los tiocianatos, las disuelven. El orden se conoce desde Hofmeister, en 1888, y su explicación completa sigue en discusión.`]}]},
formulas:[
{n:'Ley de Henry',f:r`c=k_H\,p`,d:'Atención a la definición de la constante: hay tablas con la inversa.'},
{n:'Entalpía de disolución de una sal',f:r`\Delta H_{dis}=U_{red}+\Delta H_{hid}`,d:'La de hidratación es negativa.'},
{n:'Solubilidad ideal',f:r`\ln x=-\frac{\Delta H_{fus}}{R}\left(\frac1T-\frac1{T_{fus}}\right)`,d:'No depende del disolvente.'},
{n:'Coeficiente de reparto',f:r`P=\frac{c_{\text{octanol}}}{c_{\text{agua}}}`,d:r`Se suele dar $\log P$.`}],
ejemplo:{t:'Purificar nitrato de potasio',p:[
r`Se disuelven $80\ud{g}$ de KNO_{3} con $4\ud{g}$ de NaCl en $100\ud{g}$ de agua a $60$ °C. Al enfriar a $10$ °C, ¿cuánto KNO_{3} cristaliza? ¿Y NaCl? Solubilidades a $10$ °C: $20,9$ y $35,8\ud{g}$ por $100\ud{g}$.`,
{pasos:[
['A 60 °C','Caben 110 g de nitrato y 37 de sal: todo se disuelve.'],
['Nitrato a 10 °C',r`Quedan $20,9$ disueltos. Cristalizan $80-20,9=59,1\ud{g}$.`],
['Sal a 10 °C',r`Hay $4$ y caben $35,8$: no cristaliza nada.`],
['Rendimiento',r`$\frac{59,1}{80}=74\ud{\%}$.`]]}],
fin:['Se filtra en frío y se lava con un poco de agua helada. Queda nitrato casi puro. Es la recristalización, el método más usado para purificar sólidos. El cálculo supone que una sal no afecta a la solubilidad de la otra.'],
comprueba:[['80[g]-20.9[g]',59.1,'g'],['59.1/80*100',73.9,'']]},
ejercicios:[
{nivel:'base',p:r`A $40$ °C se disuelven $63,9\ud{g}$ de KNO_{3} por cada $100\ud{g}$ de agua. ¿Cuántos gramos caben en $250\ud{g}$ de agua?`,calc:'63.9*250/100',r:159.8,u:'',pista:'Proporción.',sol:r`$63,9\cdot2,5=159,8\ud{g}$.`},
{nivel:'base',p:r`¿Qué concentración de CO_{2}, en mol/L, tiene un refresco a $25$ °C con $4,0\ud{bar}$ de CO_{2}? $k_H=0,033\ud{mol/(L\,bar)}$.`,calc:'0.033[mol/L/bar]*4.0[bar]',r:.132,u:'mol/L',pista:'Ley de Henry.',sol:r`$0,033\cdot4,0=0,132\ud{mol/L}$, casi $6\ud{g}$ por litro.`},
{nivel:'intermedio',p:r`¿Cuántos mg de O_{2} por litro hay en agua a $25$ °C en contacto con aire ($p_{\mathrm{O_2}}=0,212\ud{bar}$)? $k_H=1,3\cdot10^{-3}\ud{mol/(L\,bar)}$.`,calc:'1.3e-3[mol/L/bar]*0.212[bar]*32.0[g/mol]',r:8.8,u:'mg/L',pista:r`Multiplica por $32\ud{g/mol}$.`,sol:r`$1,3\cdot10^{-3}\cdot0,212\cdot32,0=8,8\cdot10^{-3}\ud{g/L}=8,8\ud{mg/L}$.`},
{nivel:'intermedio',p:r`Al disolver $20\ud{g}$ de NH_{4}NO_{3} ($80,04\ud{g/mol}$, $+25,7\ud{kJ/mol}$) en $100\ud{g}$ de agua, ¿cuántos grados baja la temperatura? Toma $4,18\ud{J/(g\,K)}$ para los $120\ud{g}$.`,calc:'20[g]/80.04[g/mol]*25.7[kJ/mol]/(120[g]*4.18[J/g/K])',r:12.8,u:'K',pista:'El calor absorbido sale de la propia disolución.',sol:r`$q=0,2499\cdot25\,700=6422\ud{J}$, y $\Delta T=\frac{6422}{501,6}=12,8\ud{K}$.`},
{nivel:'carrera',p:r`Calcula la solubilidad ideal, en fracción molar, del naftaleno a $298\ud{K}$. $\Delta H_{fus}=19,1\ud{kJ/mol}$ y $T_{fus}=353\ud{K}$.`,calc:'exp(-19100/8.314*(1/298-1/353))',r:.301,u:'',pista:'Sustituye con las temperaturas en kelvin.',sol:r`$-2297\cdot5,228\cdot10^{-4}=-1,201$, y $x=e^{-1,201}=0,301$.`},
{nivel:'carrera',p:r`Un fármaco tiene $\log P=2,0$. Se agitan $100\ud{mL}$ de su disolución acuosa con $10\ud{mL}$ de octanol. ¿Qué porcentaje pasa al octanol?`,calc:'100*(100*10)/(100*10+100)',r:90.9,u:'',pista:r`Fracción $=\frac{PV_o}{PV_o+V_a}$.`,sol:r`$\frac{100\cdot10}{100\cdot10+100}=90,9\ud{\%}$. Dos extracciones con $5\ud{mL}$ sacarían el $97\ud{\%}$.`}],
errores:[
['Confundir solubilidad con rapidez','Remover y moler aceleran la disolución. No cambian cuánto cabe.'],
['Decir que todo se disuelve mejor en caliente','Los gases, no. Y algunas sales, como el sulfato de cerio, tampoco.'],
['Pensar que el aceite y el agua se repelen','Sus moléculas se atraen. El agua se atrae mucho más a sí misma.']],
test:[
['base','¿En qué se disolverá mejor una grasa?',['En agua fría','En agua con sal','En hexano'],2,'Los dos son apolares.'],
['base','Una disolución saturada…',['está en equilibrio con soluto sin disolver','es siempre muy concentrada','ya no contiene disolvente'],0,'El yeso satura el agua con solo 2 g por litro.'],
['base','Al calentar agua, la cantidad de oxígeno que cabe…',['aumenta','disminuye','no depende de la temperatura'],1,'Disolver gases desprende calor.'],
['intermedio','Si se duplica la presión parcial de un gas, su concentración disuelta…',['no cambia','se reduce a la mitad','se duplica'],2,'Ley de Henry.'],
['intermedio','¿Por qué se calienta el agua al disolver CaCl_{2}?',['Porque la hidratación libera más de lo que cuesta la red','Porque la sal arde lentamente en el agua','Porque los iones chocan con el vaso'],0,'−81 kJ/mol.'],
['intermedio','¿Qué se busca en un disolvente para recristalizar?',['Que disuelva igual en frío que en caliente','Que disuelva mucho en caliente y poco en frío','Que reaccione con las impurezas'],1,'Así, al enfriar, sale el producto.'],
['carrera','En la solubilidad ideal de un sólido influye…',['su punto y su entalpía de fusión','la polaridad del disolvente','el tamaño del recipiente y la agitación'],0,'El disolvente no aparece en la fórmula.'],
['carrera','A 25 °C, el efecto hidrofóbico se debe sobre todo a…',['la repulsión entre agua y aceite','la fuerte atracción entre las cadenas','la entropía del agua'],2,'El agua pierde libertad junto a lo apolar.'],
['carrera',r`Un compuesto con $\log P=6$…`,['se elimina con facilidad por la orina','tiende a acumularse en la grasa','es una sal muy soluble'],1,'Prefiere el octanol un millón a uno.']],
resumen:['Se mezclan bien las sustancias con fuerzas intermoleculares parecidas.','La disolución saturada está en equilibrio con el soluto sin disolver.','El gas disuelto es proporcional a su presión parcial.','La entalpía y la entropía deciden juntas; en el agua, la entropía explica el efecto hidrofóbico.'],
fuentes:[['OpenStax · Química 2ed, 11.1 El proceso de disolución',OS+'11-1-el-proceso-de-disolucion'],['OpenStax · Química 2ed, 11.3 Solubilidad',OS+'11-3-solubilidad'],['Wikipedia · Ley de Henry',wiki('Ley de Henry')]]
})

ampliar('Q04.09',{
minutos:55,
pregunta:'¿Por qué se echa sal en la carretera helada y por qué no se puede beber agua de mar?',
clave:r`Porque un soluto hace que el agua «valga menos»: escapa peor hacia el vapor, hacia el hielo y a través de una membrana. Por eso baja su punto de congelación, sube el de ebullición y aparece la **presión osmótica**. Estos efectos dependen de **cuántas** partículas hay, no de cuáles.`,
objetivos:['Calcular el descenso crioscópico y el ascenso ebulloscópico.','Aplicar el factor de Van ’t Hoff.','Explicar la ósmosis y calcular la presión osmótica.','Medir masas molares con estas propiedades.'],
requiere:['Q04.04','Q04.06','Q04.07'],
abre:['Q04.10','B03.03'],
matematicas:[
{t:'Aproximar un logaritmo',p:[
r`Si $x$ es pequeño, $\ln(1-x)\approx-x$. Con $x=0,01$, el logaritmo vale $-0,01005$: el error es de medio por ciento. En eso se basan todas las fórmulas de esta ficha, y por eso solo valen en disoluciones diluidas.`]}],
niveles:{
base:[
{t:'Contar partículas',p:[
r`Un soluto que no se evapora ocupa parte de la superficie y diluye el agua. Escapan menos moléculas y la presión de vapor baja (ley de Raoult). Las consecuencias son cuatro, y se llaman **propiedades coligativas**:`,
{tabla:{cab:['Propiedad','Fórmula','Ejemplo'],filas:[['Baja la presión de vapor',r`$\Delta p=x_{s}\,p^\circ$`,'El agua salada se seca más despacio'],['Sube la ebullición',r`$\Delta T_b=iK_bb$`,'Almíbar'],['Baja la congelación',r`$\Delta T_f=iK_fb$`,'Anticongelante'],['Presión osmótica',r`$\Pi=icRT$`,'Células, riñón']]}},
r`$b$ es la molalidad. El **factor de Van ’t Hoff**, $i$, es el número de partículas por fórmula: $1$ para el azúcar, $2$ para NaCl, $3$ para CaCl_{2}. Un mol de sal baja el doble que un mol de azúcar.`,
{tabla:{cab:['Disolvente','Kf (K kg/mol)','Kb (K kg/mol)'],filas:[['Agua','1,86','0,512'],['Benceno','5,12','2,53'],['Ciclohexano','20,2','2,79'],['Alcanfor','≈40','5,95']]}}]},
{t:'Ósmosis',p:[
r`Una membrana **semipermeable** deja pasar el agua y no el soluto. El agua va hacia donde está más diluida ella misma, es decir, hacia el lado con más soluto. La presión que hay que aplicar para detenerla es la presión osmótica.`,
r`Un glóbulo rojo en agua pura se hincha y revienta. En agua muy salada se arruga. En suero al $0,9\ud{\%}$, **isotónico**, queda igual. El agua de mar tiene unas cuatro veces más sales que la sangre: beberla obliga al riñón a gastar más agua de la que se bebe.`,
r`En la cocina se ve a diario. La sal saca agua de las rodajas de berenjena, el azúcar conserva la mermelada porque seca a los microbios y las lentejas se hinchan en remojo.`]}],
intermedio:[
{t:'Cuentas con iones reales',p:[
r`Los iones no son independientes del todo: los de signo contrario se acompañan. El $i$ medido es algo menor que el ideal y se acerca a él al diluir.`,
{tabla:{cab:['Sal','i ideal','i a 0,1 mol/kg','i a 0,001 mol/kg'],filas:[['NaCl','2','1,87','1,97'],['MgSO_{4}','2','1,21','1,82'],['K_{2}SO_{4}','3','2,32','2,84']]}},
r`Las cargas dobles se atraen mucho más, y el MgSO_{4} se aparta más. Para un electrolito débil con grado de disociación $\alpha$ y $\nu$ iones, $i=1+\alpha(\nu-1)$.`,
r`La sal en la carretera funciona hasta unos $-10$ °C en la práctica. Por debajo se usa CaCl_{2}, que da tres iones y además desprende calor.`]},
{t:'Ósmosis inversa',p:[
r`Si se aprieta el agua salada con más presión que la osmótica, el flujo se invierte y sale agua dulce. La del mar tiene unos $27\ud{bar}$. Las desaladoras trabajan entre $55$ y $80$, para que el caudal sea útil. España produce así buena parte del agua de Canarias y del sureste. El gasto ronda los $3\ud{kWh}$ por metro cúbico, y el mínimo teórico es algo menos de $1$.`]}],
carrera:[
{t:'Un solo origen',p:[
r`El soluto baja el potencial químico del disolvente en $RT\ln x_A$ ([[Q06.03]]). El del hielo puro y el del vapor no cambian. Los cruces se desplazan. Para la congelación:`,
{f:r`\ln x_A=-\frac{\Delta H_{fus}}{R}\left(\frac1T-\frac1{T_f}\right)\ \Rightarrow\ \Delta T_f\approx\frac{RT_f^2}{\Delta H_{fus}}\,x_B=K_fb,\qquad K_f=\frac{RT_f^2M_A}{\Delta H_{fus}}`},
r`$K_f$ depende solo del disolvente. Un disolvente con entalpía de fusión pequeña y temperatura alta, como el alcanfor, da descensos enormes. De la misma expresión, cambiando fusión por vaporización, sale $K_b$. La congelación se desplaza más que la ebullición porque la línea del sólido corta con menos ángulo a la del líquido.`,
r`En la ósmosis lo que se compensa es la presión: $\int_p^{p+\Pi}V_m\,\dd p=-RT\ln x_A$. En diluido, $\Pi V=n_BRT$, que calca la ecuación de los gases. La coincidencia de forma no significa que el soluto empuje como un gas: lo que se mueve es el agua.`]},
{t:'Pesar moléculas grandes',p:[
r`Para una proteína de $50\,000\ud{g/mol}$ a $10\ud{g/L}$, la congelación baja $0,0004$ grados: no se puede medir. La presión osmótica es de $5\ud{mbar}$, cinco centímetros de agua: se mide sin problema. Como las moléculas grandes no se comportan de forma ideal, se usa un desarrollo como el del virial:`,
{f:r`\frac{\Pi}{\gamma}=RT\left(\frac1M+B\gamma+\dots\right)`},
r`$\gamma$ es la concentración en masa. Se representa $\frac{\Pi}{\gamma}$ frente a $\gamma$, y el corte con el eje da $\frac{RT}{M}$. La pendiente informa de cómo se tratan las cadenas con el disolvente. En una mezcla de tamaños se obtiene la media en **número** ([[Q10.12]]).`]},
{t:'Seres vivos',p:[
r`Los peces del Ártico nadan a $-1,9$ °C, y su sangre debería congelarse a $-0,7$. Se protegen con proteínas anticongelantes, que se pegan a los cristales diminutos y no los dejan crecer. No es una propiedad coligativa: actúan con cientos de veces menos moléculas de las que haría falta.`,
r`Las células guardan los monómeros como polímeros en parte por ósmosis. Cien mil moléculas de glucosa sueltas en una célula hepática atraerían mucha agua. Unidas en glucógeno cuentan como unas pocas ([[Q12.08]]).`]}]},
formulas:[
{n:'Descenso crioscópico',f:r`\Delta T_f=i\,K_f\,b`,d:r`Agua: $K_f=1,86\ud{K\,kg/mol}$.`},
{n:'Ascenso ebulloscópico',f:r`\Delta T_b=i\,K_b\,b`,d:r`Agua: $K_b=0,512\ud{K\,kg/mol}$.`},
{n:'Presión osmótica',f:r`\Pi=i\,c\,R\,T`,d:'Con c en mol/m³ sale en pascales.'},
{n:'Factor de Van ’t Hoff',f:r`i=1+\alpha(\nu-1)`,d:r`$\nu$ iones por fórmula y grado de disociación $\alpha$.`}],
ejemplo:{t:'Identificar un compuesto por su congelación',p:[
r`Se disuelven $1,20\ud{g}$ de un sólido orgánico en $50,0\ud{g}$ de ciclohexano ($K_f=20,2$). El punto de congelación baja $3,79$ grados. ¿Cuál es su masa molar?`,
{pasos:[
['Molalidad',r`$b=\frac{3,79}{20,2}=0,1876\ud{mol/kg}$.`],
['Moles',r`$0,1876\cdot0,0500=9,38\cdot10^{-3}\ud{mol}$.`],
['Masa molar',r`$\frac{1,20}{9,38\cdot10^{-3}}=128\ud{g/mol}$.`]]}],
fin:[r`Coincide con el naftaleno, C_{10}H_{8} ($128,2$). Si el sólido se asociara de dos en dos en el disolvente, saldría el doble de lo real.`],
comprueba:[['3.79[K]/20.2[K*kg/mol]',.1876,'mol/kg'],['1.20[g]/(0.1876[mol/kg]*50.0[g])',127.9,'g/mol']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos grados baja la congelación del agua con $1,5\ud{mol/kg}$ de etilenglicol, que no se disocia?`,calc:'1.86[K*kg/mol]*1.5[mol/kg]',r:2.79,u:'K',pista:r`$i=1$.`,sol:r`$1,86\cdot1,5=2,79\ud{K}$.`},
{nivel:'base',p:r`Se echan $10\ud{g}$ de NaCl en un litro de agua para cocer pasta. Con $i=2$, ¿cuántos grados sube la ebullición?`,calc:'2*0.512[K*kg/mol]*10[g]/58.44[g/mol]/1[kg]',r:.175,u:'K',pista:r`$b=\frac{10}{58,44}\ud{mol/kg}$.`,sol:r`$2\cdot0,512\cdot0,171=0,175\ud{K}$. La sal es para el sabor.`},
{nivel:'intermedio',p:r`¿Qué presión osmótica, en bar, tiene el suero fisiológico ($0,154\ud{M}$ de NaCl) a $310\ud{K}$? Toma $i=1,85$.`,calc:'1.85*0.154[M]*8.314[J/mol/K]*310[K]',r:7.34,u:'bar',pista:r`$154\ud{mol/m^3}$.`,sol:r`$1,85\cdot154\cdot8,314\cdot310=7,34\cdot10^5\ud{Pa}=7,34\ud{bar}$, la misma que la sangre.`},
{nivel:'intermedio',p:r`Un ácido débil HA $0,100\ud{mol/kg}$ baja la congelación del agua $0,193\ud{K}$. ¿Qué porcentaje está disociado?`,calc:'100*(0.193/(1.86*0.100)-1)',r:3.76,u:'',pista:r`$i=1+\alpha$.`,sol:r`$i=\frac{0,193}{0,186}=1,0376$, y $\alpha=3,76\ud{\%}$.`},
{nivel:'carrera',p:r`Calcula $K_f$ del agua a partir de $\Delta H_{fus}=6010\ud{J/mol}$, $T_f=273,15\ud{K}$ y $M=18,015\ud{g/mol}$.`,calc:'8.314[J/mol/K]*(273.15[K])^2*18.015[g/mol]/6010[J/mol]',r:1.86,u:'K*kg/mol',pista:r`$K_f=\frac{RT_f^2M}{\Delta H_{fus}}$.`,sol:r`$\frac{8,314\cdot74\,611\cdot0,018015}{6010}=1,86\ud{K\,kg/mol}$. Sale del propio disolvente.`},
{nivel:'carrera',p:r`Al extrapolar a dilución infinita, una proteína tiene $\frac{\Pi}{\gamma}=37,5\ud{J/kg}$ a $298\ud{K}$. ¿Cuál es su masa molar, en kg/mol?`,calc:'8.314[J/mol/K]*298[K]/37.5[J/kg]',r:66.1,u:'kg/mol',pista:r`$M=\frac{RT}{\Pi/\gamma}$.`,sol:r`$\frac{2478}{37,5}=66,1\ud{kg/mol}$: la albúmina de la sangre.`}],
errores:[
['Olvidar el factor i con las sales','Un mol de CaCl_{2} aporta tres moles de partículas.'],
['Usar la molaridad en la crioscopia','Se usa la molalidad, que no depende de la temperatura.'],
['Decir que el soluto «tira» del agua','El agua difunde desde donde su potencial químico es mayor.']],
test:[
['base','Las propiedades coligativas dependen…',['del número de partículas disueltas','del color y del olor del soluto','de la masa molar del soluto y nada más'],0,'No importa cuáles sean.'],
['base','A igual molalidad, ¿qué baja más la congelación?',['Azúcar','CaCl_{2}','NaCl'],1,'Tres partículas por fórmula.'],
['base','En la ósmosis, el agua va…',['hacia el lado más diluido','hacia donde haga más calor','hacia el lado con más soluto'],2,'Donde ella está menos concentrada.'],
['intermedio',r`¿Por qué $i$ del MgSO_{4} $0,1\ud{mol/kg}$ es solo 1,2?`,['Porque no se disuelve del todo en agua','Porque los iones se asocian','Porque el magnesio pesa poco'],1,'Con cargas dobles la atracción es fuerte.'],
['intermedio','¿Qué hace falta para desalar por ósmosis inversa?',['Más presión que la osmótica','Hervir el agua salada','Una membrana que deje pasar la sal y retenga el agua'],0,'Unos 27 bar como mínimo para el agua de mar.'],
['intermedio','Un glóbulo rojo en agua destilada…',['se arruga','no cambia','se hincha hasta romperse'],2,'El agua entra.'],
['carrera',r`$K_f$ depende…`,['del soluto y de su carga','solo del disolvente','de la concentración de la disolución'],1,r`$\frac{RT_f^2M}{\Delta H_{fus}}$.`],
['carrera','¿Por qué se usa la presión osmótica para polímeros?',['Porque los polímeros no se disuelven','Porque da la composición de cada cadena','Porque es medible aunque haya pocos moles'],2,'El descenso de la congelación sería inapreciable.'],
['carrera','Las proteínas anticongelantes de los peces…',['se pegan a los cristales y frenan su crecimiento','bajan la congelación por su gran número','calientan la sangre del pez'],0,'No es un efecto coligativo.']],
resumen:['Un soluto rebaja el potencial químico del disolvente.','De ahí salen los cambios de ebullición y congelación y la presión osmótica.','Cuenta el número de partículas, corregido con el factor de Van ’t Hoff.','La presión osmótica permite pesar moléculas grandes.'],
fuentes:[['OpenStax · Química 2ed, 11.4 Propiedades coligativas',OS+'11-4-propiedades-coligativas'],['Wikipedia · Propiedad coligativa',wiki('Propiedad coligativa')],['Wikipedia · Presión osmótica',wiki('Presión osmótica')],['Wikipedia · Ósmosis inversa',wiki('Ósmosis inversa')]]
})

ampliar('Q04.10',{
minutos:55,
pregunta:'¿Por qué no se puede sacar alcohol puro destilando vino, por muchas veces que se repita?',
clave:r`Porque al llegar al $95,6\ud{\%}$ el vapor tiene la misma composición que el líquido. Destilar funciona cuando el vapor es más rico en el componente **volátil**. Si las dos composiciones coinciden, la mezcla es un **azeótropo** y hierve como si fuera una sola sustancia.`,
objetivos:['Calcular presiones de vapor con la ley de Raoult.','Leer diagramas de composición y temperatura.','Explicar la destilación fraccionada y contar platos.','Relacionar las desviaciones con las fuerzas entre moléculas.'],
requiere:['Q04.04','Q04.06','Q04.09'],
abre:['Q06.03','Q13.07'],
matematicas:[
{t:'Fracciones que suman uno',p:[
r`En una mezcla de dos, $x_A+x_B=1$. Se usa $x$ para el líquido e $y$ para el vapor. Si se conoce una, se conocen las dos.`]},
{nivel:'intermedio',t:'Regla de la palanca',p:[
r`Una mezcla de composición $z$ que se separa en líquido ($x$) y vapor ($y$) cumple $n_L(z-x)=n_V(y-z)$. Es el equilibrio de un balancín con el apoyo en $z$: hay más cantidad de la fase que está más cerca.`]}],
niveles:{
base:[
{t:'La ley de Raoult',p:[
r`En una mezcla de dos líquidos parecidos, cada uno contribuye a la presión de vapor en proporción a su fracción molar:`,
{f:r`p_A=x_Ap_A^\circ,\qquad p=x_Ap_A^\circ+x_Bp_B^\circ`},
r`Benceno y tolueno lo cumplen casi a la perfección. A $90$ °C, sus presiones de vapor son de $136$ y $54\ud{kPa}$. Con mitad y mitad en el líquido, la presión es de $95\ud{kPa}$, y en el vapor hay $\frac{68}{95}=72\ud{\%}$ de benceno. El vapor se enriquece en el que hierve antes.`,
r`Al condensar ese vapor se tiene un líquido con el $72\ud{\%}$. Si se vuelve a hervir, el vapor llega al $86\ud{\%}$. Repetirlo es la **destilación fraccionada**.`]},
{t:'Del alambique a la columna',p:[
{lista:['**Destilación sencilla**: un matraz, un refrigerante y un recipiente. Basta si los puntos de ebullición se llevan más de 50 u 80 grados, o si solo se quiere quitar una sal.','**Destilación fraccionada**: entre el matraz y el refrigerante hay una columna rellena. Dentro, el vapor sube, se condensa y se vuelve a evaporar muchas veces.','**Al vacío**: para lo que se estropea al calentarlo.','**Por arrastre de vapor**: para aceites esenciales, que no se mezclan con el agua.']},
r`Una refinería separa así el petróleo: arriba salen los gases y la gasolina; en medio, el queroseno y el gasóleo, y abajo, el asfalto ([[Q13.08]]).`]}],
intermedio:[
{t:'El diagrama de temperatura y composición',p:[
{figura:(()=>{
  // Benceno (A) y tolueno (B) a 1 atm con la ecuación de Antoine (mmHg y °C) y la ley de Raoult.
  const pa=t=>10**(6.90565-1211.033/(t+220.79)),pb=t=>10**(6.95464-1344.8/(t+219.482)),T=Array.from({length:61},(_,k)=>80.1+k*30.5/60)
  const x=T.map(t=>(760-pb(t))/(pa(t)-pb(t))),L=T.map((t,k)=>[x[k],t]),V=T.map((t,k)=>[x[k]*pa(t)/760,t])
  return grafica({x:[0,1],y:[78,113],ejeX:'fracción molar de benceno',ejeY:'temperatura (°C)',titulo:'Diagrama de temperatura y composición de la mezcla benceno y tolueno',series:[{puntos:V,nombre:'vapor'},{puntos:L,nombre:'líquido'},{puntos:[[.5,92.1],[.714,92.1],[.714,86.3],[.862,86.3],[.862,82.9]],nombre:'dos etapas',raya:true}]})
})(),pie:'A 1 atm. Entre las dos curvas conviven líquido y vapor. Cada escalón es una vaporización y una condensación completas.'},
r`Un líquido con la mitad de benceno empieza a hervir a $92$ °C. El vapor que sale está en el otro extremo de la línea horizontal: $71\ud{\%}$. Cada escalón es un **plato teórico**.`,
r`La facilidad de separación se mide con la **volatilidad relativa**, $\alpha=\frac{p_A^\circ}{p_B^\circ}$. En benceno y tolueno es $2,5$. Con $\alpha=1,05$, como en algunos isótopos, hacen falta cientos de platos.`]},
{t:'Mezclas que no son ideales',p:[
{tabla:{cab:['Desviación','Qué ocurre','Al mezclar','Ejemplo'],filas:[['Positiva','A y B se atraen menos entre sí que cada uno consigo mismo','Se enfría y se dilata','Etanol y agua, acetona y CS_{2}'],['Negativa','A y B se atraen más','Se calienta y encoge','Cloroformo y acetona, HNO_{3} y agua']]}},
r`Si la desviación positiva es fuerte, la presión pasa por un máximo y la temperatura de ebullición, por un mínimo. Allí está el azeótropo: $95,6\ud{\%}$ de etanol en masa y $78,2$ °C, por debajo de los $78,4$ del etanol puro. Con desviación negativa el azeótropo es de máxima, como el ácido nítrico del $68\ud{\%}$, que hierve a $121$ °C.`,
r`Para romperlo se cambia de método: tamices moleculares que atrapan el agua, membranas, otra presión o un tercer componente.`]}],
carrera:[
{t:'Coeficientes de actividad',p:[
r`La desviación se mete en un factor: $p_A=\gamma_Ax_Ap_A^\circ$. En el modelo de **disolución regular**, mezclar cuesta una entalpía $\Delta H=\Omega x_Ax_B$ por mol y la entropía es la ideal. Entonces $\ln\gamma_A=\frac{\Omega}{RT}x_B^2$, y la energía de Gibbs de la mezcla es`,
{f:r`\frac{\Delta G_{mez}}{RT}=x_A\ln x_A+x_B\ln x_B+\frac{\Omega}{RT}x_Ax_B`},
r`Los logaritmos son negativos y siempre ayudan a mezclar. Con $\Omega>2RT$ la curva tiene dos mínimos, y el líquido se separa en **dos fases**. Al calentar, el término de la entropía gana y, por encima de una temperatura crítica, se mezclan en cualquier proporción. El hexano y el nitrobenceno lo hacen a unos $20$ °C.`,
r`En una mezcla muy diluida, el soluto cumple la **ley de Henry** y el disolvente, la de Raoult. No es casualidad: la ecuación de Gibbs-Duhem obliga a que si uno cumple la suya, el otro cumpla la otra.`]},
{t:'Diseñar una columna',p:[
r`Con reflujo total (todo lo condensado vuelve a la columna), el número mínimo de platos lo da la ecuación de Fenske:`,
{f:r`N_{\text{mín}}=\frac{\ln\left(\frac{x_D}{1-x_D}\cdot\frac{1-x_B}{x_B}\right)}{\ln\alpha}`},
r`$x_D$ es la pureza por arriba y $x_B$, lo que queda abajo. Pero con reflujo total no sale producto. Al bajar el reflujo hacen falta más platos, y por debajo de cierto valor, infinitos. Un ingeniero elige un punto intermedio: menos reflujo ahorra vapor, y más platos cuestan acero. El método gráfico de McCabe y Thiele lo resuelve dibujando escalones ([[Q13.07]]).`,
r`La destilación gasta cerca de la mitad de la energía de la industria química en algunos países, porque hay que hervir el producto varias veces. Sustituirla por membranas es un objetivo de muchos laboratorios.`]},
{t:'Dos líquidos que no se mezclan',p:[
r`Si no se mezclan, cada uno ejerce su presión de vapor **completa**, haya la cantidad que haya. La suma llega a $1\ud{atm}$ antes que cualquiera por separado. Por eso el arrastre con vapor extrae la esencia de lavanda, que hierve por encima de $200$ °C, a menos de $100$. La relación de masas en lo que destila es $\frac{m_A}{m_B}=\frac{p_A^\circ M_A}{p_B^\circ M_B}$.`]}]},
formulas:[
{n:'Ley de Raoult',f:r`p=x_Ap_A^\circ+x_Bp_B^\circ`,d:'Mezcla ideal de líquidos parecidos.'},
{n:'Composición del vapor',f:r`y_A=\frac{\alpha x_A}{1+(\alpha-1)x_A}`,d:r`$\alpha=\frac{p_A^\circ}{p_B^\circ}$ es la volatilidad relativa.`},
{n:'Ecuación de Fenske',f:r`N_{\text{mín}}=\frac{1}{\ln\alpha}\ln\left(\frac{x_D}{1-x_D}\cdot\frac{1-x_B}{x_B}\right)`,d:'Platos mínimos, incluida la caldera, con reflujo total.'},
{n:'Coeficiente de actividad',f:r`p_A=\gamma_A\,x_A\,p_A^\circ`,d:r`$\gamma>1$: desviación positiva.`}],
ejemplo:{t:'Una mezcla de benceno y tolueno',p:[
r`A $90$ °C, $p^\circ=136$ (benceno) y $54\ud{kPa}$ (tolueno). ¿Qué composición tiene el líquido que hierve a esa temperatura a $101,3\ud{kPa}$? ¿Y su vapor?`,
{pasos:[
['Ecuación',r`$136x+54(1-x)=101,3$.`],
['Líquido',r`$x=\frac{101,3-54}{136-54}=0,577$.`],
['Vapor',r`$y=\frac{0,577\cdot136}{101,3}=0,775$.`]]}],
fin:[r`Con un líquido del $57,7\ud{\%}$ de benceno se obtiene un vapor del $77,5\ud{\%}$. Con la fórmula de $\alpha=2,52$ sale lo mismo: $\frac{2,52\cdot0,577}{1+1,52\cdot0,577}=0,775$.`],
comprueba:[['(101.3-54)/(136-54)',.577,''],['0.577*136/101.3',.775,'']]},
ejercicios:[
{nivel:'base',p:r`Una mezcla ideal tiene $x_A=0,30$, con $p_A^\circ=40\ud{kPa}$ y $p_B^\circ=20\ud{kPa}$. ¿Cuál es su presión de vapor?`,calc:'0.3*40[kPa]+0.7*20[kPa]',r:26,u:'kPa',pista:'Ley de Raoult.',sol:r`$0,30\cdot40+0,70\cdot20=26\ud{kPa}$.`},
{nivel:'base',p:'¿Qué fracción molar de A hay en el vapor de esa mezcla?',calc:'0.3*40/26',r:.462,u:'',pista:'Presión parcial entre total.',sol:r`$\frac{12}{26}=0,462$, más que el $0,30$ del líquido.`},
{nivel:'intermedio',p:r`Con $\alpha=2,5$, ¿qué composición tiene el vapor de un líquido con $x=0,80$?`,calc:'2.5*0.8/(1+1.5*0.8)',r:.909,u:'',pista:r`$y=\frac{\alpha x}{1+(\alpha-1)x}$.`,sol:r`$\frac{2,0}{2,2}=0,909$.`},
{nivel:'intermedio',p:r`Una mezcla con $z=0,50$ se separa en líquido con $x=0,40$ y vapor con $y=0,62$. ¿Qué porcentaje de los moles está en el vapor?`,calc:'100*(0.5-0.4)/(0.62-0.4)',r:45.5,u:'',pista:'Regla de la palanca.',sol:r`$\frac{0,50-0,40}{0,62-0,40}=45,5\ud{\%}$.`},
{nivel:'carrera',p:r`¿Cuántos platos mínimos hacen falta para obtener benceno del $99\ud{\%}$ dejando abajo un $1\ud{\%}$, con $\alpha=2,5$?`,calc:'ln(99*99)/ln(2.5)',r:10.03,u:'',pista:'Ecuación de Fenske.',sol:r`$\frac{\ln(99\cdot99)}{\ln2,5}=\frac{9,190}{0,9163}=10,03$. Unos diez, uno de ellos la caldera.`},
{nivel:'carrera',p:r`En una disolución regular con $\Omega=3,0\ud{kJ/mol}$, ¿por debajo de qué temperatura, en K, se separan dos fases?`,calc:'3000[J/mol]/(2*8.314[J/mol/K])',r:180.4,u:'K',pista:r`$\Omega=2RT_c$.`,sol:r`$\frac{3000}{2\cdot8,314}=180,4\ud{K}$.`}],
errores:[
['Suponer que líquido y vapor tienen la misma composición','Solo pasa en los azeótropos. Si pasara siempre, destilar no serviría.'],
['Tomar un azeótropo por un compuesto','Su composición cambia con la presión. La de un compuesto, no.'],
['Aplicar Raoult a cualquier mezcla','Etanol y agua se apartan mucho. Hace falta el coeficiente de actividad.']],
test:[
['base','En una mezcla de dos líquidos, el vapor es más rico…',['en el menos volátil','en el más volátil','en el más denso'],1,'El que tiene mayor presión de vapor.'],
['base','¿Qué ley da la presión de una mezcla ideal?',['La de Raoult','La de Boyle','La de Avogadro'],0,'Cada componente según su fracción molar.'],
['base','¿Para qué sirve la columna de fraccionamiento?',['Para enfriar el producto final','Para medir la temperatura del vapor','Para repetir evaporaciones y condensaciones'],2,'Cada una enriquece el vapor.'],
['intermedio','En un azeótropo…',['el vapor y el líquido tienen igual composición','los dos líquidos no se mezclan','la mezcla no hierve nunca'],0,'Destilar ya no separa.'],
['intermedio','Al mezclar cloroformo y acetona se desprende calor. La desviación es…',['positiva, porque se dilatan','nula, porque son dos líquidos orgánicos','negativa'],2,'Se atraen por un enlace de hidrógeno.'],
['intermedio',r`Si $\alpha$ se acerca a $1$…`,['basta una destilación sencilla','hacen falta muchos más platos','los líquidos reaccionan'],1,'Sus presiones de vapor son casi iguales.'],
['carrera','¿Cuándo se separa en dos fases una disolución regular?',[r`Cuando $\Omega>2RT$`,r`Siempre que $\Omega$ sea negativa`,r`Cuando $x_A=0$`],0,'La curva de Gibbs tiene dos mínimos.'],
['carrera','Con reflujo total, el número de platos es…',['infinito','igual al de componentes de la mezcla','mínimo'],2,'Pero no se obtiene producto.'],
['carrera','¿Por qué el arrastre de vapor destila aceites por debajo de 100 °C?',['Porque el vapor los descompone','Porque se suman las presiones de vapor completas','Porque baja la presión atmosférica del laboratorio'],1,'Los dos líquidos no se mezclan.']],
resumen:['En una mezcla ideal cada componente aporta su fracción molar por su presión de vapor.','El vapor es más rico en el volátil, y repetirlo separa la mezcla.','Las desviaciones de Raoult pueden dar azeótropos.','El número de platos depende de la volatilidad relativa y de la pureza que se pide.'],
fuentes:[['OpenStax · Química 2ed, 11.4 Propiedades coligativas',OS+'11-4-propiedades-coligativas'],['Wikipedia · Ley de Raoult',wiki('Ley de Raoult')],['Wikipedia · Azeótropo',wiki('Azeótropo')],['Wikipedia · Destilación fraccionada',wiki('Destilación fraccionada')]]
})

ampliar('Q04.11',{
minutos:50,
pregunta:'¿Por qué el jabón quita la grasa y la mayonesa a veces se corta?',
clave:r`Por lo que ocurre en la **superficie** entre dos sustancias que no se mezclan. El jabón tiene un extremo que prefiere el agua y otro que prefiere la grasa, y se coloca justo en medio. La mayonesa es un **coloide**: gotas de aceite diminutas en agua, que se mantienen separadas mientras algo las proteja.`,
objetivos:['Distinguir disolución, coloide y suspensión.','Explicar cómo actúa un tensioactivo.','Relacionar la estabilidad de un coloide con la carga y la sal.','Calcular tamaños, superficies y velocidades de sedimentación.'],
requiere:['Q04.04','Q04.08'],
abre:['Q06.09','Q13.04'],
matematicas:[
{t:'Superficie y volumen',p:[
r`Una esfera de radio $r$ tiene una superficie por unidad de volumen de $\frac3r$. Al dividir el radio entre mil, la superficie total se multiplica por mil. Un mililitro de aceite en una gota tiene $4,8\ud{cm^2}$; en gotas de $1\ud{\mu m}$ de radio, $3\ud{m^2}$.`]}],
niveles:{
base:[
{t:'Entre la disolución y el barro',p:[
{tabla:{cab:['','Disolución','Coloide','Suspensión'],filas:[['Tamaño','menos de 1 nm','de 1 a 1000 nm','más de 1000 nm'],['¿Se posa?','No','Muy despacio o nunca','Sí'],['¿Se ve un rayo de luz?','No','Sí (efecto Tyndall)','Sí'],['Ejemplo','Agua con sal','Leche','Agua con arena']]}},
r`El haz de un faro en la niebla se ve porque las gotas dispersan la luz. En un coloide hay una **fase dispersa** repartida en un **medio**:`,
{tabla:{cab:['Dispersa en…','Gas','Líquido','Sólido'],filas:[['Gas','no hay','aerosol: niebla','aerosol: humo'],['Líquido','espuma: nata montada','emulsión: leche, mayonesa','sol: pintura'],['Sólido','espuma sólida: piedra pómez','gel: gelatina','sol sólido: vidrio de color']]}}]},
{t:'El jabón',p:[
r`Un **tensioactivo** tiene una cabeza polar o cargada y una cola larga apolar. En la superficie del agua se coloca con la cola hacia fuera, y la tensión superficial baja de $72$ a unos $30\ud{mN/m}$. El agua se extiende mejor y penetra en los tejidos.`,
{figura:esquema({alto:220,titulo:'Una micela de jabón rodea una gota de grasa',piezas:[['circulo',280,108,38,{color:'var(--c3)',relleno:'var(--c3)'}],...Array.from({length:14},(_,k)=>k*2*Math.PI/14).flatMap(a=>{const p=R=>[+(280+R*Math.cos(a)).toFixed(1),+(108+R*Math.sin(a)).toFixed(1)];return [['linea',...p(28),...p(70),{color:'var(--tinta)'}],['circulo',...p(77),7,{color:'var(--c1)',relleno:'var(--c1)'}]]}),['texto',280,205,'agua por fuera'],['texto',110,60,'cabeza polar'],['linea',160,60,205,82],['texto',455,175,'cola apolar'],['linea',410,170,322,140]]}),pie:'Las colas se clavan en la grasa y las cabezas miran al agua. La gota se desprende y el agua la arrastra.'},
r`Por encima de cierta concentración, la **concentración micelar crítica**, las moléculas sobrantes se agrupan en **micelas**: bolas con las colas dentro. En su interior cabe la grasa.`]}],
intermedio:[
{t:'Tipos y usos',p:[
{tabla:{cab:['Tipo','Cabeza','Ejemplo','Uso'],filas:[['Aniónico','Negativa','Jabón, laurilsulfato de sodio','Detergentes, champú'],['Catiónico','Positiva','Sales de amonio cuaternario','Suavizante, desinfectante'],['No iónico','Sin carga','Polioxietileno','Lavavajillas, alimentos'],['Zwitteriónico','Las dos','Lecitina de la yema','Mayonesa, membranas']]}},
r`En agua dura, el Ca^{2+} precipita con el jabón y forma cercos. Los detergentes sintéticos llevan un grupo sulfato o sulfonato, cuyas sales de calcio sí se disuelven.`,
r`Una **emulsión** no es estable del todo: con el tiempo las gotas se juntan. El emulsionante lo retrasa. La mayonesa se corta si se añade el aceite demasiado deprisa, porque la lecitina no llega a cubrir tanta superficie nueva.`]},
{t:'Por qué no se juntan las partículas',p:[
r`Muchas partículas tienen carga: la arcilla y las gotas de grasa de la leche, negativa. Alrededor se forma una nube de iones contrarios, la **doble capa**. Dos partículas iguales se repelen cuando sus nubes se tocan. La agitación y las fuerzas de Van der Waals intentan juntarlas.`,
r`Añadir sal encoge la nube y las partículas se agregan. Por eso se forman los deltas: el río trae arcilla en suspensión y, al llegar al mar, la sal la hace caer. En las potabilizadoras se añade sulfato de aluminio con el mismo fin. La leche se corta con limón porque el ácido neutraliza la carga de la caseína.`]}],
carrera:[
{t:'La teoría DLVO',p:[
r`Deriaguin, Landau, Verwey y Overbeek sumaron en los años cuarenta las dos energías: la repulsión de las dobles capas, que decae como $e^{-\kappa D}$, y la atracción de Van der Waals, que entre dos esferas de radio $R$ muy próximas vale $-\frac{AR}{12D}$. El alcance de la repulsión es la **longitud de Debye**:`,
{f:r`\kappa^{-1}=\sqrt{\frac{\varepsilon k_BT}{2N_Ae^2I}}\approx\frac{0,304\ud{nm}}{\sqrt I}`},
r`en agua a $25$ °C, con $I$ la fuerza iónica en mol/L. En NaCl $10^{-3}\ud{M}$ son $9,6\ud{nm}$, y en agua de mar, $0,4$. Si la barrera de energía supera unas $15$ veces $k_BT$, el coloide dura meses. Con mucha sal desaparece. La concentración de sal necesaria cae con la sexta potencia de la carga del ion contrario: es la regla de Schulze y Hardy. El Al^{3+} es unas $700$ veces más eficaz que el Na^{+}.`,
r`Otra forma de estabilizar es recubrir las partículas con polímeros. Al acercarse, las cadenas se aprietan, pierden entropía y se repelen. Es la protección **estérica**. No depende de la sal, y la llevan las nanopartículas lipídicas de las vacunas de ARN mensajero.`]},
{t:'Contar moléculas en una superficie',p:[
r`La ecuación de Gibbs relaciona la bajada de la tensión con el exceso de tensioactivo en la superficie, $\Gamma$:`,
{f:r`\Gamma=-\frac{1}{RT}\frac{\dd\gamma}{\dd\ln c}`},
r`Vale para uno no iónico. Uno iónico sin sal añadida lleva un $2$ delante de $RT$. De la pendiente sale el área por molécula, $\frac{1}{N_A\Gamma}$, de medio nanómetro cuadrado más o menos. Al llegar a la concentración micelar crítica la curva se aplana: lo que se añade va a micelas.`,
r`La forma del agregado depende del **parámetro de empaquetamiento**, $\frac{v}{a\,l}$, con $v$ el volumen de la cola, $l$ su longitud y $a$ el área de la cabeza. Por debajo de $\frac13$, esferas. Hasta $\frac12$, cilindros. Entre $\frac12$ y $1$, **bicapas**. Los lípidos con dos colas están ahí, y por eso forman las membranas de las células ([[B03.03]]).`]},
{t:'Flotar y caer',p:[
r`Una partícula se posa a velocidad constante cuando el rozamiento iguala al peso aparente (ley de Stokes):`,
{f:r`v=\frac{2(\rho_p-\rho)gr^2}{9\eta}`},
r`Va con el cuadrado del radio. Una gota de grasa de la leche recién ordeñada, de $2\ud{\mu m}$ de radio, sube unos $3\ud{mm}$ por hora. Homogeneizar la leche es romper las gotas hasta $0,3\ud{\mu m}$: suben casi cincuenta veces más despacio y no se forma nata. Por debajo de unos $100\ud{nm}$, el movimiento browniano gana a la gravedad y la partícula no se posa nunca.`]}]},
formulas:[
{n:'Superficie por volumen',f:r`\frac SV=\frac3r`,d:'De una esfera. Crece al hacer las partículas más pequeñas.'},
{n:'Longitud de Debye en agua',f:r`\kappa^{-1}\approx\frac{0,304\ud{nm}}{\sqrt I}`,d:r`$I=\frac12\sum c_iz_i^2$ en mol/L, a $25$ °C.`},
{n:'Adsorción de Gibbs',f:r`\Gamma=-\frac{1}{RT}\frac{\dd\gamma}{\dd\ln c}`,d:'Moles de tensioactivo por unidad de superficie.'},
{n:'Velocidad de Stokes',f:r`v=\frac{2(\rho_p-\rho)gr^2}{9\eta}`,d:'Negativa si la partícula es menos densa: sube.'}],
ejemplo:{t:'¿Cuánta yema necesita una mayonesa?',p:[
r`Se quieren emulsionar $200\ud{mL}$ de aceite en gotas de $5\ud{\mu m}$ de radio. Cada molécula de lecitina ($M\approx770\ud{g/mol}$) cubre $0,70\ud{nm^2}$. ¿Qué masa hace falta para cubrirlas con una capa?`,
{pasos:[
['Superficie total',r`$S=\frac{3V}{r}=\frac{3\cdot2,00\cdot10^{-4}}{5\cdot10^{-6}}=120\ud{m^2}$.`],
['Moléculas',r`$\frac{120}{0,70\cdot10^{-18}}=1,71\cdot10^{20}$.`],
['Masa',r`$\frac{1,71\cdot10^{20}}{6,022\cdot10^{23}}\cdot770=0,219\ud{g}$.`]]}],
fin:[r`Una yema tiene cerca de $1,5\ud{g}$ de lecitina: sobra para varias veces esa cantidad. Cuando se corta no falta yema, sino tiempo para que llegue a cada gota. Se arregla empezando con otra yema y añadiendo la mezcla cortada poco a poco.`],
comprueba:[['3*200[mL]/5[μm]',120,'m^2'],['120[m^2]/0.70[nm^2]/6.022e23[1/mol]*770[g/mol]',.219,'g']]},
ejercicios:[
{nivel:'base',p:r`¿Qué superficie total, en $\mathrm{m^2}$, tiene $1,0\ud{cm^3}$ de aceite en gotas de $0,50\ud{\mu m}$ de radio?`,calc:'3*1.0[cm^3]/0.5[μm]',r:6,u:'m^2',pista:r`$\frac{3V}{r}$.`,sol:r`$\frac{3\cdot10^{-6}}{5\cdot10^{-7}}=6\ud{m^2}$.`},
{nivel:'base',p:r`La concentración micelar crítica del laurilsulfato de sodio ($288,4\ud{g/mol}$) es de $8,2\ud{mmol/L}$. ¿Cuántos gramos por litro son?`,calc:'8.2e-3[mol/L]*288.4[g/mol]',r:2.36,u:'g/L',pista:'Multiplica por la masa molar.',sol:r`$0,0082\cdot288,4=2,36\ud{g/L}$.`},
{nivel:'intermedio',p:r`¿Qué longitud de Debye, en nm, hay en una disolución $0,010\ud{M}$ de NaCl?`,calc:'0.304/sqrt(0.010)',r:3.04,u:'',pista:r`$I=0,010$.`,sol:r`$\frac{0,304}{0,1}=3,04\ud{nm}$.`},
{nivel:'intermedio',p:r`¿Y en una disolución $0,010\ud{M}$ de CaCl_{2}, en nm? Calcula antes la fuerza iónica.`,calc:'0.304/sqrt(0.5*(0.010*4+0.020*1))',r:1.76,u:'',pista:r`$I=\frac12(0,010\cdot2^2+0,020\cdot1^2)$.`,sol:r`$I=0,030\ud{M}$ y $\frac{0,304}{\sqrt{0,030}}=1,76\ud{nm}$. El calcio encoge más la nube.`},
{nivel:'carrera',p:r`¿A qué velocidad, en mm/h, sube una gota de grasa de $2,0\ud{\mu m}$ de radio y $915\ud{kg/m^3}$ en leche ($1035\ud{kg/m^3}$, $1,3\ud{mPa\,s}$)?`,calc:'2*(1035[kg/m^3]-915[kg/m^3])*9.81[m/s^2]*(2[μm])^2/(9*1.3e-3[Pa*s])',r:2.9,u:'mm/h',pista:'Ley de Stokes.',sol:r`$\frac{2\cdot120\cdot9,81\cdot4\cdot10^{-12}}{9\cdot0,0013}=8,05\cdot10^{-7}\ud{m/s}=2,9\ud{mm/h}$.`},
{nivel:'carrera',p:r`La tensión de un tensioactivo no iónico baja $6,1\ud{mN/m}$ cada vez que $\ln c$ aumenta una unidad, a $298\ud{K}$. ¿Qué área ocupa cada molécula, en $\mathrm{nm^2}$?`,calc:'1.381e-23[J/K]*298[K]/6.1[mN/m]',r:.675,u:'nm^2',pista:r`$\frac{1}{N_A\Gamma}=\frac{k_BT}{|\dd\gamma/\dd\ln c|}$.`,sol:r`$\frac{4,115\cdot10^{-21}}{6,1\cdot10^{-3}}=6,75\cdot10^{-19}\ud{m^2}=0,675\ud{nm^2}$.`}],
errores:[
['Creer que un coloide es una disolución','Sus partículas son mucho mayores que las moléculas corrientes y dispersan la luz.'],
['Pensar que más jabón siempre limpia más','Pasada la concentración micelar crítica, la tensión superficial ya no baja. Solo aumenta el número de micelas.'],
['Decir que el jabón disuelve la grasa','La rodea y la mantiene en gotas. No la disuelve molécula a molécula.']],
test:[
['base','¿Cómo se distingue un coloide de una disolución?',['Por el color','Por el sabor y por el olor','Haciendo pasar un rayo de luz'],2,'Efecto Tyndall.'],
['base','La cola de una molécula de jabón es…',['apolar','iónica','polar'],0,'Una cadena larga de carbonos.'],
['base','¿Qué es la mayonesa?',['Una espuma de aire en aceite','Una emulsión de aceite en agua','Una disolución de aceite en vinagre'],1,'La estabiliza la lecitina de la yema.'],
['intermedio','¿Por qué se posa la arcilla al llegar un río al mar?',['Porque la sal encoge la nube de iones y las partículas se juntan','Porque el agua del mar es más densa','Porque la arcilla se disuelve en la sal'],0,'Al crecer, caen.'],
['intermedio','En agua dura, el jabón…',['limpia mejor','forma más micelas de lo habitual','precipita con el calcio'],2,'Son los cercos de la bañera.'],
['intermedio','A partir de la concentración micelar crítica, la tensión superficial…',['sube hasta la del agua','casi no cambia','se anula'],1,'Lo que se añade forma micelas.'],
['carrera','¿Qué ion precipita mejor un coloide negativo?',['Na^{+}','Al^{3+}','Cl^{−}, por ser del mismo signo'],1,'Regla de Schulze y Hardy.'],
['carrera','Un parámetro de empaquetamiento de 0,9 favorece…',['las bicapas','las micelas esféricas','los cristales de gran tamaño'],0,'Es el caso de los fosfolípidos.'],
['carrera','Si se reduce a la mitad el radio de una gota, su velocidad de subida…',['se reduce a la mitad','no cambia, porque la densidad es la misma','se divide entre cuatro'],2,'Va con el cuadrado del radio.']],
resumen:['Un coloide tiene partículas de 1 a 1000 nm que dispersan la luz y no se posan.','Los tensioactivos se colocan en las superficies y forman micelas.','La carga y la nube de iones estabilizan muchos coloides; la sal los corta.','A menor tamaño, más superficie y sedimentación más lenta.'],
fuentes:[['OpenStax · Química 2ed, 11.5 Coloides',OS+'11-5-coloides'],['Wikipedia · Coloide',wiki('Coloide')],['Wikipedia · Tensoactivo',wiki('Tensoactivo')],['Wikipedia · Micela',wiki('Micela')]]
})
