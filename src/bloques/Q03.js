// Bloque Q03 · Enlace químico
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))
// Potencial de Morse en eV, con la distancia en pm. Origen de energías en los átomos separados.
const morse=(D,a,r0)=>x=>D*((1-Math.exp(-a*(x-r0)))**2-1)

ampliar('Q03.01',{
minutos:50,
pregunta:'¿Por qué dos átomos de hidrógeno se quedan juntos y dos de helio no?',
clave:r`Porque juntos tienen **menos energía** que separados. Al acercarse, los electrones de cada átomo notan también el otro núcleo. Si eso gana a las repulsiones, aparece un mínimo de energía a cierta distancia, y ahí se forma el enlace. En el helio las repulsiones ganan casi siempre.`,
objetivos:['Leer una curva de energía frente a la distancia.','Distinguir los tres modelos de enlace.','Estimar la entalpía de una reacción con energías de enlace.','Relacionar la curva con la vibración de la molécula.'],
requiere:['Q01.05','Q02.05'],
abre:['Q03.02','Q03.03','Q03.09'],
matematicas:[
{t:'Mínimo de una curva',p:[
r`En el punto más bajo de una curva la pendiente es cero. La fuerza entre dos átomos es la pendiente cambiada de signo, $F=-\frac{\dd E}{\dd r}$. A la izquierda del mínimo la curva baja y los átomos se repelen. A la derecha sube y se atraen.`]},
{nivel:'carrera',t:'Una curva parecida a una parábola',p:[
r`Cerca de su mínimo, casi cualquier curva suave se parece a $E\approx E_0+\frac12k(r-r_e)^2$. La constante $k$ es la segunda derivada en ese punto. Es la energía de un muelle.`]}],
niveles:{
base:[
{t:'La curva que lo explica',p:[
{figura:grafica({x:[0,350],y:[-6,6],ejeX:'distancia entre núcleos (pm)',ejeY:'energía (eV)',titulo:'Energía de dos átomos de hidrógeno según la distancia',series:[{f:morse(4.75,.0194,74.1)}],marcas:[{x:74.1,y:-4.75}]}),pie:'El mínimo está a 74 pm y −4,75 eV. El cero son los dos átomos separados. El fondo del valle es la longitud de enlace.'},
r`Dos átomos lejanos no se notan: energía cero. Al acercarse, cada núcleo atrae también a los electrones del otro, y la energía baja. Si se juntan demasiado, los núcleos y las capas llenas se repelen con fuerza y la energía se dispara.`,
{lista:[r`La **longitud de enlace** es la distancia del mínimo: $74\ud{pm}$ en el H_{2}.`,r`La **energía de enlace** es lo que cuesta subir del valle a los átomos separados: $436\ud{kJ/mol}$.`]},
'Romper un enlace siempre cuesta energía y formarlo siempre la libera. Es el error más repetido de la química: la gasolina no «guarda energía en sus enlaces». La energía sale de que los enlaces del CO_{2} y del agua son más fuertes que los que se rompen.']},
{t:'Tres modelos',p:[
{tabla:{cab:['Modelo','Quién se une','Qué hacen los electrones','Ejemplo'],filas:[['Iónico','Metal y no metal','Pasan de uno a otro, y los iones se atraen','NaCl'],['Covalente','No metales','Se comparten entre dos núcleos','H_{2}O, diamante'],['Metálico','Metales','Se mueven por todo el sólido','Cobre']]}},
r`Son modelos extremos. La diferencia de electronegatividad orienta: por encima de $1,7$, más o menos, se suele hablar de iónico, y con valores pequeños, de covalente o metálico. Muchos enlaces reales quedan en medio ([[Q02.05]]).`,
'La regla del octeto resume el resultado en los elementos ligeros: los átomos tienden a rodearse de ocho electrones, como un gas noble. Es útil y tiene muchas excepciones.']}],
intermedio:[
{t:'Energías de enlace y reacciones',p:[
{tabla:{cab:['Enlace','kJ/mol','Enlace','kJ/mol'],filas:[['H–H','436','C–C','345'],['O=O','498','C=C','611'],['N≡N','946','C–H','415'],['Cl–Cl','243','O–H','464'],['H–Cl','432','C≡C','837']]}},
r`Son medias de muchas moléculas, así que dan estimaciones. En una reacción entre gases se rompen unos enlaces y se forman otros:`,
{f:r`\Delta H\approx\sum E_{\text{rotos}}-\sum E_{\text{formados}}`},
r`Para H_{2} + Cl_{2} dando $2$ HCl: $436+243-2\cdot432=-185\ud{kJ/mol}$. El signo menos indica que se desprende calor. El valor medido es de $-184,6$.`]},
{t:'Más pares, más corto y más fuerte',p:[
r`Entre dos carbonos, el enlace sencillo mide $154\ud{pm}$; el doble, $134$, y el triple, $120$. Las energías suben de $345$ a $611$ y a $837\ud{kJ/mol}$. El doble no llega a valer dos sencillos, porque el segundo par se solapa de lado ([[Q03.06]]). Por eso los dobles enlaces C=C reaccionan: cambiar uno por dos sencillos compensa.`,
r`En el nitrógeno pasa lo contrario. El triple vale $946$ y el sencillo N–N, solo $160$. Por eso el N_{2} es tan poco reactivo y los compuestos con muchos nitrógenos seguidos son explosivos: tienen mucho que ganar formando N_{2}.`]}],
carrera:[
{t:'El potencial de Morse',p:[
r`Una fórmula sencilla reproduce bien la curva:`,
{f:r`E(r)=D_e\left[1-e^{-a(r-r_e)}\right]^2-D_e`},
r`$D_e$ es la profundidad del valle, $r_e$ la distancia de equilibrio y $a$ mide lo estrecho que es. La segunda derivada en el mínimo da la constante del muelle, $k=2D_ea^2$, y de ahí sale la frecuencia de vibración que se ve en el infrarrojo ([[Q11.05]]):`,
{f:r`\omega=\sqrt{\frac{k}{\mu}},\qquad \mu=\frac{m_1m_2}{m_1+m_2}`},
r`La mecánica cuántica no deja a la molécula quieta en el fondo ([[F13.06]]). Le queda una energía de punto cero de $\frac12\hbar\omega$, que en el H_{2} es de $0,27\ud{eV}$. Lo que cuesta romperla de verdad es $D_0=D_e-\frac12\hbar\omega\approx4,48\ud{eV}$. El deuterio vibra más despacio, su punto cero es menor y su enlace cuesta un poco más de romper, aunque la curva sea la misma.`]},
{t:'De dónde sale la bajada de energía',p:[
r`Se suele decir que los electrones «se ponen entre los núcleos». Es solo parte de la historia. El teorema del virial impone que, en el equilibrio, la energía total cambie en $\Delta E=-\Delta T=\frac12\Delta V$. Al formarse el enlace, la energía cinética total sube y la potencial baja el doble.`,
r`Los análisis detallados, empezados por Hellmann y Ruedenberg, encuentran dos pasos. Primero el electrón se reparte entre dos centros, y al disponer de más sitio su energía cinética baja. Después el orbital se contrae hacia los núcleos y la potencial baja a costa de la cinética. El motor es la **interferencia** entre las funciones de onda de los dos átomos.`,
r`Con dos helios hay cuatro electrones. Dos van al orbital que une y los otros dos, por el principio de Pauli, a uno que separa más de lo que une el primero ([[Q03.07]]). Queda un valle de apenas $0,0009\ud{eV}$ debido a las fuerzas de dispersión ([[Q03.10]]), y solo se ve a temperaturas de milésimas de kelvin.`]}]},
formulas:[
{n:'Entalpía a partir de enlaces',f:r`\Delta H\approx\sum E_{\text{rotos}}-\sum E_{\text{formados}}`,d:'Solo entre gases y con error de unos pocos por ciento, porque las energías son medias.'},
{n:'Potencial de Morse',f:r`E(r)=D_e\left[1-e^{-a(r-r_e)}\right]^2-D_e`,d:'Curva de energía de una molécula de dos átomos.'},
{n:'Constante del muelle',f:r`k=2D_ea^2`,d:'Curvatura en el fondo del valle, en N/m.'},
{n:'Energía de disociación',f:r`D_0=D_e-\tfrac12\hbar\omega`,d:'Se mide desde el nivel de punto cero.'}],
ejemplo:{t:'¿Cuánto calor da quemar metano?',p:[
r`Estima la entalpía de CH_{4} + $2$ O_{2} dando CO_{2} + $2$ H_{2}O, todo en fase gas. Para el C=O del CO_{2} toma $799\ud{kJ/mol}$.`,
{pasos:[
['Enlaces que se rompen',r`Cuatro C–H y dos O=O: $4\cdot415+2\cdot498=2656\ud{kJ/mol}$.`],
['Enlaces que se forman',r`Dos C=O y cuatro O–H: $2\cdot799+4\cdot464=3454\ud{kJ/mol}$.`],
['Balance',r`$2656-3454=-798\ud{kJ/mol}$.`]]}],
fin:[r`El valor medido, con agua en forma de vapor, es de $-802\ud{kJ/mol}$. Romper las moléculas costó $2656$; lo que da calor es la fuerza de los enlaces nuevos.`],
comprueba:[['4*415[kJ/mol]+2*498[kJ/mol]',2656,'kJ/mol'],['2*799[kJ/mol]+4*464[kJ/mol]',3454,'kJ/mol'],['2656-3454',-798,'']]},
ejercicios:[
{nivel:'base',p:r`La energía del enlace H–H es de $436\ud{kJ/mol}$. ¿Cuánta energía, en eV, cuesta romper una sola molécula?`,calc:'436[kJ/mol]/6.022e23[1/mol]',r:4.52,u:'eV',pista:'Divide entre el número de Avogadro y pasa a eV.',sol:r`$\frac{436\,000}{6,022\cdot10^{23}}=7,24\cdot10^{-19}\ud{J}$, que son $4,52\ud{eV}$.`},
{nivel:'base',p:'¿Cuánta energía hace falta, en kJ, para romper en átomos 5 mol de N_{2}? El enlace vale 946 kJ/mol.',calc:'5[mol]*946[kJ/mol]',r:4730,u:'kJ',pista:'Multiplica.',sol:r`$5\cdot946=4730\ud{kJ}$, lo que gasta un radiador de $1\ud{kW}$ en una hora y veinte minutos.`},
{nivel:'intermedio',p:'Estima la entalpía de C_{2}H_{4} + H_{2} dando C_{2}H_{6}, en kJ/mol.',calc:'(611+436)-(345+2*415)',r:-128,u:'',pista:'Se rompen un C=C y un H–H. Se forman un C–C y dos C–H.',sol:r`$611+436-345-2\cdot415=-128\ud{kJ/mol}$. Lo medido es $-137$.`},
{nivel:'intermedio',p:r`El amoniaco se forma según N_{2} + $3$ H_{2} dando $2$ NH_{3}, con $\Delta H=-92\ud{kJ/mol}$. ¿Qué energía media tiene el enlace N–H, en kJ/mol?`,calc:'(946[kJ/mol]+3*436[kJ/mol]+92[kJ/mol])/6',r:391,u:'kJ/mol',pista:'Se forman seis enlaces N–H.',sol:r`$6E=946+1308+92=2346$, así que $E=391\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`Para el H_{2}, $D_e=4,75\ud{eV}$ y $a=19,4\ud{nm^{-1}}$. ¿Cuál es la constante del muelle, en N/m?`,calc:'2*4.75[eV]*(19.4[1/nm])^2',r:573,u:'N/m',pista:r`$k=2D_ea^2$, con todo en unidades del SI.`,sol:r`$k=2\cdot7,61\cdot10^{-19}\cdot(1,94\cdot10^{10})^2=573\ud{N/m}$. Es la rigidez de un muelle de maleta: medio kilo largo lo alarga un centímetro.`},
{nivel:'carrera',p:r`Con $k=575\ud{N/m}$ y masa reducida $0,504\ud{u}$, ¿cuál es la energía de punto cero del H_{2}, en eV?`,calc:'0.5*1.0546e-34[J*s]*sqrt(575[N/m]/0.504[u])',r:.273,u:'eV',pista:r`$\omega=\sqrt{k/\mu}$ y la energía es $\frac12\hbar\omega$.`,sol:r`$\omega=8,29\cdot10^{14}\ud{rad/s}$ y $\frac12\hbar\omega=4,37\cdot10^{-20}\ud{J}=0,273\ud{eV}$.`}],
errores:[
['Decir que romper un enlace libera energía','Romper cuesta siempre. Se libera al formar otros más fuertes.'],
['Tomar el octeto por la causa del enlace','La causa es que la energía baja. El octeto es una regla que suele acertar.'],
['Creer que un doble enlace vale dos sencillos','En el carbono vale menos. En el nitrógeno, más.']],
test:[
['base','¿Qué indica el mínimo de la curva de energía?',['La distancia a la que los átomos dejan de notarse','La longitud y la energía del enlace','La temperatura de fusión'],1,'La posición es la longitud y la profundidad, la energía.'],
['base','¿Qué ocurre con la energía al formarse un enlace?',['Se absorbe del entorno, siempre','No cambia','Se libera'],2,'Los átomos unidos tienen menos energía.'],
['base','¿Qué tipo de enlace hay en el cobre?',['Metálico','Iónico, entre cationes y aniones','Covalente sencillo'],0,'Los electrones de valencia recorren el sólido.'],
['intermedio','¿Cuál es el más corto?',['C–C','C=C','C≡C'],2,'120 pm.'],
['intermedio','¿Por qué el N_{2} reacciona poco?',['Porque es un gas noble','Porque su triple enlace es muy fuerte','Porque pesa poco y se escapa'],1,'946 kJ/mol.'],
['intermedio',r`Si $\sum E_{\text{formados}}>\sum E_{\text{rotos}}$, la reacción…`,['desprende calor','absorbe calor del entorno','es imposible'],0,r`$\Delta H<0$.`],
['carrera',r`¿Qué cambia al sustituir H_{2} por D_{2}?`,['La curva de energía potencial y la distancia','La carga de los núcleos','La energía de punto cero'],2,'La curva depende de las cargas, no de las masas.'],
['carrera','Según el teorema del virial, al formarse el enlace la energía cinética total…',['baja a la mitad y la potencial no cambia','sube, y la potencial baja el doble','no cambia'],1,r`$\Delta T=-\Delta E$.`],
['carrera',r`En el potencial de Morse, si se duplica $a$ con la misma $D_e$, $k$…`,['se multiplica por cuatro','se duplica','se reduce a la mitad'],0,r`$k=2D_ea^2$.`]],
resumen:['Hay enlace si juntos los átomos tienen menos energía que separados.','El mínimo de la curva da la longitud y la energía del enlace.','Romper cuesta y formar libera. El balance da el calor de la reacción.','Iónico, covalente y metálico son modelos extremos.'],
fuentes:[['OpenStax · Química 2ed, 7.2 Enlace covalente',OS+'7-2-enlace-covalente'],['OpenStax · Química 2ed, 7.5 Fuerza de los enlaces iónicos y covalentes',OS+'7-5-fuerza-de-los-enlaces-ionicos-y-covalentes'],['Wikipedia · Enlace (química)',wiki('Enlace (química)')]]
})

ampliar('Q03.02',{
minutos:50,
pregunta:'Si arrancar un electrón al sodio cuesta energía, ¿por qué la sal se forma con tanto calor?',
clave:r`Porque lo que compensa no es dar un electrón, sino **juntar los iones**. Quitar un electrón al sodio cuesta más de lo que el cloro devuelve al recibirlo. Pero cada ion acaba rodeado de seis de signo contrario, y esa atracción libera $787\ud{kJ/mol}$. Es la **energía de red**.`,
objetivos:['Predecir la fórmula de un compuesto iónico.','Relacionar dureza, fusión y conductividad con la estructura.','Comparar energías de red por carga y radio.','Calcular una energía de red con el ciclo de Born-Haber y con la ecuación de Born-Landé.'],
requiere:['Q02.03','Q02.04','Q03.01'],
abre:['Q04.05','Q04.08'],
matematicas:[
{t:'Energía entre dos cargas',p:[
r`Dos iones de cargas $z_1e$ y $z_2e$ separados una distancia $r$ tienen una energía $E=\frac{1}{4\pi\varepsilon_0}\frac{z_1z_2e^2}{r}$. Conviene recordar un número: con cargas unidad, $E=\frac{1389}{r}\ud{kJ/mol}$ si $r$ va en Å (décimas de nanómetro), o $\frac{138\,900}{r}$ si va en pm. Signos contrarios dan energía negativa.`]},
{nivel:'carrera',t:'Una suma que tarda en converger',p:[
r`En una fila infinita de cargas alternas, la energía de una de ellas es proporcional a $2\left(1-\frac12+\frac13-\frac14+\dots\right)=2\ln2=1,386$. Los términos van perdiendo peso, pero despacio. En tres dimensiones hay que sumar por capas neutras para que el resultado tenga sentido.`]}],
niveles:{
base:[
{t:'Iones que se rodean',p:[
r`El sodio, $[\mathrm{Ne}]\,3s^1$, pierde un electrón. El cloro, $[\mathrm{Ne}]\,3s^2\,3p^5$, gana uno. Los dos quedan con la configuración de un gas noble. La atracción eléctrica actúa en todas las direcciones, así que no se forman parejas: cada Na^{+} se rodea de seis Cl^{−}, y cada Cl^{−}, de seis Na^{+}.`,
{figura:esquema({alto:230,titulo:'Una capa del cristal de cloruro de sodio',piezas:[0,1,2,3,4].flatMap(i=>[0,1,2].map(j=>[i,j])).flatMap(([i,j])=>(i+j)%2?[['circulo',110+i*76,45+j*70,24,{color:'var(--c2)',relleno:'var(--c2)'}],['texto',110+i*76,50+j*70,'+']]:[['circulo',110+i*76,45+j*70,38,{color:'var(--c1)'}],['texto',110+i*76,50+j*70,'−']])}),pie:'Los iones pequeños son Na^{+} y los grandes, Cl^{−}. Encima y debajo de esta capa hay otras, con los signos cambiados.'},
r`Por eso NaCl no es una molécula. La fórmula solo indica la **proporción**: un sodio por cada cloro. Se obtiene igualando cargas: Mg^{2+} con Cl^{−} da MgCl_{2}, y Al^{3+} con O^{2−}, Al_{2}O_{3}.`]},
{t:'Lo que se nota por fuera',p:[
{tabla:{cab:['Propiedad','Motivo'],filas:[['Funde a temperatura alta (NaCl, 801 °C)','Hay que vencer atracciones con muchos vecinos'],['Es duro y se rompe al golpearlo','Al deslizar una capa, quedan enfrentadas cargas iguales y se repelen'],['No conduce en sólido','Los iones no se pueden mover'],['Conduce fundido o disuelto','Los iones ya se mueven'],['Suele disolverse en agua','El agua rodea a los iones y compensa la separación']]}}]}],
intermedio:[
{t:'La energía de red',p:[
r`Es la energía necesaria para separar un mol de sólido en iones gaseosos muy alejados. En algunos libros aparece con signo negativo, como la que se libera al formarlo. El valor es el mismo.`,
{tabla:{cab:['Compuesto','Cargas','Distancia (pm)','Energía de red (kJ/mol)','Fusión (°C)'],filas:[['NaF','1 y 1','231','923','993'],['NaCl','1 y 1','282','787','801'],['NaI','1 y 1','323','704','661'],['MgO','2 y 2','211','3791','2852']]}},
r`Manda el producto de las cargas. Después, la distancia. El MgO, con carga $2$ por $2$, tiene cuatro veces más que el NaF, y funde a casi $3000$ °C: recubre por dentro los hornos de acero.`]},
{t:'El ciclo de Born-Haber',p:[
r`La energía de red no se mide directamente. Se calcula con la ley de Hess ([[Q06.01]]): hay dos caminos del sodio y el cloro a la sal, y suman lo mismo.`,
{tabla:{cab:['Paso','kJ/mol'],filas:[['Sublimar el sodio','+108'],['Romper medio mol de Cl_{2}','+122'],['Ionizar el sodio','+496'],['Dar el electrón al cloro','−349'],['Juntar los iones','−U'],['**Total: formar NaCl desde sus elementos**','**−411**']]}},
r`$108+122+496-349-U=-411$, y $U=788\ud{kJ/mol}$. Los cuatro primeros pasos suman $+377$: sin la red, la sal no existiría.`,
r`El ciclo también explica por qué no hay NaCl_{2}. El segundo electrón del sodio está en una capa interna y arrancarlo cuesta $4562\ud{kJ/mol}$. Ninguna red lo compensa.`]}],
carrera:[
{t:'La ecuación de Born-Landé',p:[
r`En el cristal, cada ion nota a todos los demás. En el NaCl hay seis contrarios a distancia $r_0$, doce iguales a $r_0\sqrt2$, ocho contrarios a $r_0\sqrt3$… La suma da la **constante de Madelung**, que depende solo de la geometría:`,
{f:r`A=\frac{6}{\sqrt1}-\frac{12}{\sqrt2}+\frac{8}{\sqrt3}-\frac{6}{\sqrt4}+\dots=1,7476`},
{tabla:{cab:['Estructura','Coordinación','A'],filas:[['NaCl','6 y 6','1,7476'],['CsCl','8 y 8','1,7627'],['Blenda (ZnS)','4 y 4','1,6381'],['Fluorita (CaF_{2})','8 y 4','2,5194']]}},
r`Falta la repulsión al tocarse las nubes, que Born representó por $\frac{B}{r^n}$, con $n$ entre $5$ y $12$. Al imponer que la energía sea mínima en $r_0$ desaparece $B$:`,
{f:r`U=\frac{N_AA|z_+z_-|e^2}{4\pi\varepsilon_0r_0}\left(1-\frac1n\right)`},
r`Con $r_0=282\ud{pm}$ y $n=8$ salen $753\ud{kJ/mol}$, a un $4\ud{\%}$ del ciclo. Lo que falta es sobre todo dispersión. Si no se conoce la estructura, la ecuación de Kapustinskii da una estimación con solo los radios y el número de iones de la fórmula, $\nu$:`,
{f:r`U\approx\frac{1,079\cdot10^5\,\nu|z_+z_-|}{r_++r_-}\ud{kJ/mol},\ \text{radios en pm}`}]},
{t:'Cuando el modelo falla',p:[
r`Para el AgI, la ecuación predice unos $780\ud{kJ/mol}$ y el ciclo da $890$. La diferencia delata una parte covalente. Las reglas de Fajans dicen cuándo esperarla: catión pequeño y muy cargado, anión grande, o catión sin configuración de gas noble, como la Ag^{+}. El catión deforma la nube del anión y tira de ella hacia sí.`,
r`Por eso el AlF_{3} es un sólido que no llega a fundir hasta unos $1290$ °C y el AlCl_{3} sublima a unos $180$ °C, y como gas es una molécula, Al_{2}Cl_{6}. Un enlace no es iónico al cien por cien nunca. El modelo sirve mientras sus números se parezcan a los medidos.`]}]},
formulas:[
{n:'Atracción entre iones',f:r`E\propto\frac{z_+z_-}{r_++r_-}`,d:'Primero mira las cargas y después los radios.'},
{n:'Ciclo de Born-Haber (haluro 1:1)',f:r`U=\Delta H_{sub}+\tfrac12D+I+\Delta H_{ge}-\Delta H_f`,d:r`$\Delta H_{ge}$ es la entalpía de ganancia de electrón, negativa en los halógenos.`},
{n:'Born-Landé',f:r`U=\frac{N_AA|z_+z_-|e^2}{4\pi\varepsilon_0r_0}\left(1-\frac1n\right)`,d:r`$A$ depende de la estructura y $n$, de la compresibilidad.`},
{n:'Kapustinskii',f:r`U\approx\frac{1,079\cdot10^5\,\nu|z_+z_-|}{r_++r_-}`,d:r`En kJ/mol, con radios en pm. $\nu$ es el número de iones de la fórmula: $2$ en NaCl, $3$ en CaF_{2}.`}],
ejemplo:{t:'La red del óxido de magnesio',p:[
r`Calcula la energía de red del MgO por el ciclo. Datos en kJ/mol: sublimación $148$; ionizaciones $738$ y $1451$; medio enlace O=O $249$; ganancia de dos electrones por el oxígeno $+603$; formación $-602$.`,
{pasos:[
['Hasta los iones',r`$148+738+1451+249+603=3189$.`],
['Cerrar el ciclo',r`$3189-U=-602$.`],
['Despejar',r`$U=3791\ud{kJ/mol}$.`]]}],
fin:[r`El segundo electrón entra en un O^{−} que ya es negativo, y eso cuesta energía. Aun así el óxido se forma con mucho calor. Comprobación por Kapustinskii: $\frac{1,079\cdot10^5\cdot2\cdot4}{72+140}=4070$, del mismo orden.`],
comprueba:[['148+738+1451+249+603',3189,''],['3189+602',3791,''],['1.079e5*2*4/(72+140)',4072,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos iones Cl^{−} hacen falta por cada Al^{3+} para que el compuesto sea neutro?',calc:'3/1',r:3,u:'',pista:'Iguala cargas.',sol:r`$3\cdot(-1)+3=0$: tres, AlCl_{3}.`},
{nivel:'base',p:'¿Cuántos iones hay en total en una unidad fórmula de Fe_{2}(SO_{4})_{3}?',calc:'2+3',r:5,u:'',pista:'El sulfato es un solo ion.',sol:r`Dos Fe^{3+} y tres SO_{4}^{2−}: $2+3=5$.`},
{nivel:'intermedio',p:r`Calcula la energía de red del KCl en kJ/mol. Sublimación $89$; medio enlace Cl–Cl $122$; ionización $419$; ganancia de electrón $-349$; formación $-437$.`,calc:'89[kJ/mol]+122[kJ/mol]+419[kJ/mol]-349[kJ/mol]+437[kJ/mol]',r:718,u:'kJ/mol',pista:r`$U$ es la suma de los cuatro primeros menos la formación.`,sol:r`$89+122+419-349+437=718\ud{kJ/mol}$. Menor que la del NaCl, porque el K^{+} es mayor.`},
{nivel:'intermedio',p:r`Suponiendo que solo cuentan cargas y distancias, ¿cuántas veces mayor que la del NaF ($231\ud{pm}$) es la energía de red del CaO ($240\ud{pm}$)?`,calc:'4*231/240',r:3.85,u:'',pista:r`$\frac{z_+z_-}{r}$ en cada caso.`,sol:r`$\frac{4/240}{1/231}=3,85$. La relación real es $\frac{3414}{923}=3,70$.`},
{nivel:'carrera',p:r`Calcula con Born-Landé la energía de red del NaCl, con $A=1,7476$, $r_0=282\ud{pm}$ y $n=8$.`,calc:'6.022e23[1/mol]*1.7476*8.988e9[N*m^2/C^2]*(1.602e-19[C])^2/282[pm]*(1-1/8)',r:753,u:'kJ/mol',pista:r`$\frac{N_Ae^2}{4\pi\varepsilon_0}=1,389\cdot10^{-4}\ud{J\,m/mol}$.`,sol:r`$\frac{1,7476\cdot138\,900}{282}\cdot\frac78=753\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`Estima con Kapustinskii la energía de red del CaF_{2} en kJ/mol. Radios: $100$ y $133\ud{pm}$.`,calc:'1.079e5*3*2/(100+133)',r:2779,u:'',pista:r`$\nu=3$ y $|z_+z_-|=2$.`,sol:r`$\frac{1,079\cdot10^5\cdot3\cdot2}{233}=2779\ud{kJ/mol}$. El ciclo da unos $2630$.`}],
errores:[
['Hablar de «moléculas de NaCl»','En el sólido hay una red. La fórmula es la proporción más simple.'],
['Creer que el sodio «quiere» perder su electrón','Arrancárselo cuesta 496 kJ/mol. Lo que lo paga es la red.'],
['Comparar energías de red mirando solo los radios','Las cargas pesan mucho más: multiplican.']],
test:[
['base','¿Por qué la sal sólida no conduce?',['Porque no tiene cargas','Porque sus iones están fijos en la red','Porque los electrones van demasiado deprisa'],1,'Fundida sí conduce.'],
['base','¿Qué fórmula tiene el compuesto de Ca^{2+} y Br^{−}?',['CaBr_{2}','Ca_{2}Br','CaBr'],0,'Dos cargas negativas por cada calcio.'],
['base','¿Por qué un cristal iónico se rompe al golpearlo?',['Porque es blando y se deforma','Porque el golpe lo funde','Porque quedan enfrentados iones del mismo signo'],2,'Se repelen y el cristal se abre.'],
['intermedio','¿Cuál tiene más energía de red?',['MgO','NaF','KBr'],0,'Cargas dobles e iones pequeños.'],
['intermedio','¿Qué ley hay detrás del ciclo de Born-Haber?',['La de los gases ideales','La de Hess','La de acción de masas'],1,'La energía no depende del camino.'],
['intermedio','¿Por qué no existe el NaCl_{2}?',['Porque el cloro no puede ser −1','Porque no cabrían los iones en la red cristalina','Porque el segundo electrón del sodio cuesta demasiado'],2,'Es de una capa interna.'],
['carrera','¿De qué depende la constante de Madelung?',['De la carga y el tamaño de los iones','De la geometría de la red','De la temperatura de fusión'],1,'Es un número puro.'],
['carrera','Si el ciclo da mucho más que Born-Landé, lo más probable es que…',['haya bastante carácter covalente','el compuesto sea un gas','se haya usado un exponente demasiado pequeño a propósito'],0,'Pasa con los haluros de plata.'],
['carrera','¿Qué catión polariza más a un anión?',['Cs^{+}, grande y con carga 1','K^{+}, mediano y con carga 1','Al^{3+}, pequeño y con carga 3'],2,'Reglas de Fajans.']],
resumen:['Un compuesto iónico es una red de iones, sin moléculas.','La energía de red crece con el producto de las cargas y baja con la distancia.','El ciclo de Born-Haber la obtiene a partir de datos medidos.','Si el modelo de cargas se queda corto, hay enlace covalente.'],
fuentes:[['OpenStax · Química 2ed, 7.1 Enlace iónico',OS+'7-1-enlace-ionico'],['OpenStax · Química 2ed, 7.5 Fuerza de los enlaces iónicos y covalentes',OS+'7-5-fuerza-de-los-enlaces-ionicos-y-covalentes'],['Wikipedia · Constante de Madelung',wiki('Constante de Madelung')]]
})

ampliar('Q03.03',{
minutos:50,
pregunta:'¿Cómo se dibuja una molécula con puntos y rayas, y qué se aprende al hacerlo?',
clave:r`Una **estructura de Lewis** reparte los electrones de valencia en pares: una raya es un par compartido, y dos puntos, un par libre. El método es contar, unir y completar octetos. La **carga formal** ayuda a elegir entre varios dibujos posibles.`,
objetivos:['Contar los electrones de valencia de moléculas e iones.','Dibujar estructuras de Lewis con enlaces múltiples.','Calcular cargas formales y usarlas para elegir.','Reconocer las excepciones al octeto.'],
requiere:['Q02.02','Q03.01'],
abre:['Q03.04','Q03.06','Q03.08'],
matematicas:[
{t:'Contar y restar',p:[
r`Con $V$ electrones de valencia y $N$ necesarios para completar todas las capas ($8$ por átomo, $2$ por hidrógeno), el número de pares compartidos es $\frac{N-V}{2}$. En el agua: $N=8+2+2=12$, $V=6+1+1=8$, y salen $\frac{12-8}{2}=2$ enlaces.`]}],
niveles:{
base:[
{t:'Compartir para completar',p:[
r`Un átomo de cloro tiene siete electrones de valencia y le falta uno. Si dos cloros comparten un par, cada uno cuenta ocho a su alrededor. Ese par es el **enlace covalente**. Los pares que no se comparten se llaman libres o solitarios.`,
{tabla:{cab:['Átomo','Electrones de valencia','Enlaces habituales','Pares libres'],filas:[['H','1','1','0'],['C','4','4','0'],['N','5','3','1'],['O','6','2','2'],['F, Cl, Br, I','7','1','3']]}},
r`El número de enlaces habitual es lo que falta para llegar a ocho. Compartir dos pares da un enlace doble, como en O=O, y tres, uno triple, como en N≡N.`]},
{t:'El método, paso a paso',p:[
{pasos:[
['Contar','Suma los electrones de valencia de todos los átomos. Un ion negativo tiene de más y uno positivo, de menos.'],
['Unir','Pon en el centro el átomo menos electronegativo, nunca el hidrógeno, y únelo a los demás con rayas.'],
['Completar por fuera','Reparte pares libres en los átomos de fuera hasta ocho.'],
['Lo que sobre, al centro','Los electrones que queden van al átomo central.'],
['Si al centro le faltan','Convierte pares libres de los vecinos en enlaces dobles o triples.']]},
{figura:esquema({alto:130,titulo:'Estructura de Lewis del dióxido de carbono',piezas:[['texto',200,72,'O'],['texto',280,72,'C'],['texto',360,72,'O'],['linea',213,62,267,62,{color:'var(--c1)'}],['linea',213,72,267,72,{color:'var(--c1)'}],['linea',293,62,347,62,{color:'var(--c1)'}],['linea',293,72,347,72,{color:'var(--c1)'}],...[[188,48],[196,44],[180,76],[184,85],[372,48],[364,44],[380,76],[376,85]].map(([x,y])=>['circulo',x,y,2.5,{color:'var(--c2)',relleno:'var(--c2)'}])]}),pie:'CO_{2}: dieciséis electrones, ocho en enlaces y ocho en pares libres.'}]}],
intermedio:[
{t:'La carga formal',p:[
r`Se reparte cada enlace a medias y se compara con el átomo neutro:`,
{f:r`q_f=v-\left(n+\frac b2\right)`},
r`$v$ son los electrones de valencia, $n$ los que tiene en pares libres y $b$ los que comparte. La suma de las cargas formales es la carga de la molécula o del ion.`,
{lista:['Es mejor la estructura con cargas formales más cercanas a cero.','Si hay cargas negativas, mejor en el átomo más electronegativo.','Dos átomos vecinos no deberían llevar cargas del mismo signo.']},
r`En el N_{2}O hay dos buenas candidatas: N≡N–O, con cargas $0$, $+1$ y $-1$, y N=N=O, con $-1$, $+1$ y $0$. La primera deja la carga negativa en el oxígeno y pesa más. Las dos contribuyen ([[Q03.08]]).`]},
{t:'Excepciones',p:[
{tabla:{cab:['Caso','Ejemplo','Qué ocurre'],filas:[['Faltan electrones','BF_{3}, BeCl_{2} gaseoso','El boro se queda con seis. Acepta pares de otras moléculas'],['Número impar','NO, NO_{2}','Un electrón sin pareja: es un radical'],['Más de ocho','PCl_{5}, SF_{6}','Átomos centrales del tercer periodo en adelante']]}},
r`El BF_{3} y el NH_{3} se unen poniendo el nitrógeno los dos electrones. Es un enlace **dativo** o coordinado. Una vez formado no se distingue de otro. Es la base de los complejos ([[Q09.07]]).`]}],
carrera:[
{t:'¿Octeto expandido?',p:[
r`Durante décadas se explicó el SF_{6} diciendo que el azufre usa sus orbitales $3d$. Los cálculos lo desmienten: esos orbitales están demasiado altos en energía y casi no participan. La descripción actual es un enlace de tres centros y cuatro electrones, con mucha carga en los flúores. El tamaño del átomo central es lo que permite que quepan seis vecinos. Por eso existe el SF_{6} y no el OF_{6}.`,
r`En el sulfato se dibujan a menudo dos S=O para anular cargas formales. La densidad electrónica medida con rayos X se parece más a cuatro enlaces sencillos S–O muy polares, con carga $+2$ en el azufre y $-1$ en cada oxígeno. Los cuatro enlaces miden lo mismo, $149\ud{pm}$, más cortos que un sencillo corriente por la atracción entre esas cargas. Los dos dibujos siguen apareciendo en los libros.`]},
{t:'Carga formal, carga real y número de oxidación',p:[
r`Son tres formas de repartir los mismos electrones. La carga formal divide cada enlace a medias, como si no hubiera diferencia de electronegatividad. El número de oxidación se lo da entero al más electronegativo ([[Q08.01]]). La carga real está entre las dos.`,
{tabla:{cab:['Molécula CO','C','O'],filas:[['Carga formal','−1','+1'],['Número de oxidación','+2','−2'],['Carga calculada','ligeramente positiva','ligeramente negativa']]}},
r`El monóxido de carbono es el caso curioso. Su dipolo es minúsculo, $0,11\ud{D}$, y apunta con el extremo negativo hacia el **carbono**. Es el carbono, con su par libre, quien se une al hierro de la hemoglobina ([[Q12.04]]).`]},
{t:'El oxígeno desobedece',p:[
r`La estructura O=O tiene todos los electrones emparejados. Pero el oxígeno líquido queda colgado entre los polos de un imán: es paramagnético y tiene dos electrones sin pareja. Ningún dibujo de Lewis con octetos lo explica. Los orbitales moleculares lo predicen solos ([[Q03.07]]). Lewis es un sistema de contabilidad excelente. No es una teoría del enlace.`]}]},
formulas:[
{n:'Pares compartidos',f:r`\text{enlaces}=\frac{N-V}{2}`,d:r`$N$: electrones necesarios ($8$ por átomo, $2$ por H). $V$: los disponibles. Solo si se cumple el octeto.`},
{n:'Carga formal',f:r`q_f=v-n-\frac b2`,d:'Valencia menos los libres, menos la mitad de los compartidos.'},
{n:'Suma de cargas',f:r`\sum q_f=\text{carga total}`,d:'Sirve para comprobar el dibujo.'}],
ejemplo:{t:'El ion nitrato',p:[
r`Dibuja NO_{3}^{−} y calcula las cargas formales.`,
{pasos:[
['Contar',r`$5+3\cdot6+1=24$ electrones, doce pares.`],
['Enlaces por la fórmula',r`$N=4\cdot8=32$, y $\frac{32-24}{2}=4$ enlaces entre el nitrógeno y tres oxígenos. Uno es doble.`],
['Pares libres',r`$24-8=16$ electrones: dos pares en el oxígeno del doble enlace y tres en cada uno de los otros dos.`],
['Cargas formales',r`Nitrógeno: $5-0-4=+1$. Oxígeno del doble: $6-4-2=0$. Los otros: $6-6-1=-1$ cada uno.`]]}],
fin:[r`Suma: $1+0-1-1=-1$, la carga del ion. El doble enlace puede ir a cualquiera de los tres oxígenos, y los tres N–O medidos son iguales, de $124\ud{pm}$. Es la resonancia.`],
comprueba:[['5+3*6+1',24,''],['(4*8-24)/2',4,''],['(5-0-8/2)+(6-4-4/2)+2*(6-6-2/2)',-1,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos electrones de valencia hay en el amoniaco, NH_{3}?',calc:'5+3*1',r:8,u:'',pista:'Cinco del nitrógeno y uno de cada hidrógeno.',sol:r`$5+3=8$: tres enlaces y un par libre.`},
{nivel:'base',p:'¿Y en el ion amonio, NH_{4}^{+}?',calc:'5+4*1-1',r:8,u:'',pista:'Una carga positiva es un electrón menos.',sol:r`$5+4-1=8$: cuatro enlaces.`},
{nivel:'intermedio',p:'¿Cuántos enlaces (contando cada raya) tiene la estructura de Lewis del HCN?',calc:'((2+8+8)-(1+4+5))/2',r:4,u:'',pista:r`$\frac{N-V}{2}$.`,sol:r`$N=18$ y $V=10$: $4$ enlaces, H–C y C≡N.`},
{nivel:'intermedio',p:'En el ozono, O=O–O, ¿qué carga formal tiene el oxígeno central?',calc:'6-2-6/2',r:1,u:'',pista:'Tiene un par libre y tres enlaces.',sol:r`$6-2-\frac62=+1$. El oxígeno del enlace sencillo lleva $-1$.`},
{nivel:'carrera',p:'En el sulfato dibujado con cuatro enlaces sencillos, ¿qué carga formal tiene el azufre?',calc:'6-0-8/2',r:2,u:'',pista:'Sin pares libres y con ocho electrones compartidos.',sol:r`$6-4=+2$. Con los cuatro oxígenos a $-1$, la suma es $-2$.`},
{nivel:'carrera',p:'¿Cuántos electrones rodean al xenón en el XeF_{4}, contando los compartidos?',calc:'(8+4*7)-4*6',r:12,u:'',pista:'Cada flúor se queda con seis libres. El resto rodea al xenón.',sol:r`$36-24=12$: cuatro enlaces y dos pares libres. Es plana cuadrada ([[Q03.04]]).`}],
errores:[
['Olvidar la carga al contar','En un anión se suman electrones y en un catión se restan.'],
['Poner más de ocho electrones en el carbono, el nitrógeno o el oxígeno','En el segundo periodo no pasa nunca en moléculas estables.'],
['Tomar la carga formal por la real','Es un reparto a medias, por convenio. En el CO ni siquiera acierta con el tamaño.']],
test:[
['base','¿Qué representa una raya entre dos átomos?',['Un electrón suelto','La distancia entre los núcleos','Un par de electrones compartido'],2,'Dos electrones por raya.'],
['base','¿Cuántos enlaces suele formar el nitrógeno neutro?',['Tres','Cinco','Uno'],0,'Le faltan tres para el octeto.'],
['base','¿Qué átomo no puede ir nunca en el centro?',['El carbono','El hidrógeno','El azufre, porque es un no metal'],1,'Solo puede formar un enlace.'],
['intermedio','¿Qué estructura es preferible?',['La que tiene más enlaces dobles entre átomos iguales','La que reparte cargas grandes','La de cargas formales más cercanas a cero'],2,'Y las negativas, en el más electronegativo.'],
['intermedio','¿Cuál de estas moléculas es un radical?',['NO','N_{2}','NH_{3}'],0,'Tiene once electrones de valencia.'],
['intermedio','¿Qué tiene de especial el BF_{3}?',['Que el boro tiene diez electrones','Que el boro solo reúne seis','Que es iónico y conduce la corriente en sólido'],1,'Por eso acepta pares.'],
['carrera','¿Por qué existe SF_{6} y no OF_{6}?',['Porque alrededor del azufre caben seis átomos','Porque el oxígeno no reacciona con el flúor en ninguna condición','Porque el azufre es un metal'],0,'Es cuestión de tamaño más que de orbitales d.'],
['carrera','¿Qué átomo del CO se une a los metales?',['El oxígeno, que es más electronegativo','Ninguno, por ser neutro','El carbono, por su par libre'],2,'Forma los carbonilos metálicos.'],
['carrera','¿Qué hecho no explica la estructura O=O?',['Que el oxígeno sea diatómico','Que sea paramagnético','Que el enlace sea fuerte'],1,'Tiene dos electrones desapareados.']],
resumen:['Una estructura de Lewis reparte los electrones de valencia en pares.','Se cuenta, se une, se completa por fuera y se ajusta el centro.','La carga formal sirve para comprobar y para elegir.','Hay excepciones: seis electrones, número impar y más de ocho.'],
fuentes:[['OpenStax · Química 2ed, 7.3 Símbolos y estructuras de Lewis',OS+'7-3-simbolos-y-estructuras-de-lewis'],['OpenStax · Química 2ed, 7.4 Cargas formales y resonancia',OS+'7-4-cargas-formales-y-resonancia'],['Wikipedia · Estructura de Lewis',wiki('Estructura de Lewis')]]
})

ampliar('Q03.04',{
minutos:50,
pregunta:'¿Por qué el CO_{2} es recto y el agua está doblada, si las dos tienen tres átomos?',
clave:r`Porque los pares de electrones del átomo central se repelen y se colocan lo más lejos posible unos de otros. El carbono tiene dos grupos de electrones y los pone enfrentados. El oxígeno del agua tiene cuatro: dos enlaces y dos **pares libres**, que no se ven pero ocupan sitio.`,
objetivos:['Contar los dominios electrónicos de un átomo.','Predecir la geometría y los ángulos aproximados.','Explicar cómo los pares libres cierran los ángulos.','Conocer los límites del modelo.'],
requiere:['Q03.03'],
abre:['Q03.05','Q03.06','Q10.02'],
matematicas:[
{t:'El ángulo del tetraedro',p:[
r`Si se pone el centro de un cubo en el origen y se eligen cuatro vértices alternos, como $(1,1,1)$ y $(1,-1,-1)$, el ángulo entre dos de ellos sale del producto escalar ([[F01.08]]): $\cos\theta=\frac{1-1-1}{\sqrt3\sqrt3}=-\frac13$. Es decir, $\theta=109,47°$.`]},
{nivel:'intermedio',t:'Distancia entre dos vecinos',p:[
r`Con dos enlaces de longitud $d$ que forman un ángulo $\theta$, los extremos están a $2d\,\sen\frac\theta2$. Es la base de un triángulo isósceles.`]}],
niveles:{
base:[
{t:'La idea del modelo',p:[
r`Ata cuatro globos por la boca: se colocan solos en forma de tetraedro. Los pares de electrones hacen algo parecido. El modelo se llama de **repulsión de los pares de electrones de la capa de valencia**, RPECV (también TRePEV o, en inglés, VSEPR).`,
r`Se cuentan los **dominios** del átomo central: cada átomo unido y cada par libre cuentan uno. Un enlace doble o triple cuenta también uno.`,
{tabla:{cab:['Dominios','Se colocan en','Ángulo','Ejemplo'],filas:[['2','Línea recta','180°','CO_{2}'],['3','Triángulo plano','120°','BF_{3}'],['4','Tetraedro','109,5°','CH_{4}'],['5','Bipirámide triangular','90° y 120°','PCl_{5}'],['6','Octaedro','90°','SF_{6}']]}}]},
{t:'Los pares libres no se nombran, pero cuentan',p:[
r`Metano, amoniaco y agua tienen cuatro dominios. La forma de la molécula se describe solo con los átomos:`,
{figura:esquema({alto:190,titulo:'Metano, amoniaco y agua: cuatro dominios y tres formas',piezas:[['linea',95,85,95,35,{color:'var(--c1)'}],['linea',95,85,45,120,{color:'var(--c1)'}],['linea',95,85,85,140,{color:'var(--c1)'}],['linea',95,85,145,110,{color:'var(--c1)'}],['texto',95,30,'H'],['texto',37,130,'H'],['texto',85,155,'H'],['texto',155,118,'H'],['circulo',95,85,8,{color:'var(--tinta)',relleno:'var(--papel)'}],['texto',95,182,'tetraedro, 109,5°'],['circulo',280,52,20,{color:'var(--c2)',relleno:'var(--c2)'}],['linea',280,85,230,120,{color:'var(--c1)'}],['linea',280,85,270,140,{color:'var(--c1)'}],['linea',280,85,330,110,{color:'var(--c1)'}],['texto',222,130,'H'],['texto',270,155,'H'],['texto',340,118,'H'],['circulo',280,85,8,{color:'var(--tinta)',relleno:'var(--papel)'}],['texto',280,182,'pirámide, 107°'],['circulo',448,56,20,{color:'var(--c2)',relleno:'var(--c2)'}],['circulo',488,60,20,{color:'var(--c2)',relleno:'var(--c2)'}],['linea',465,90,420,125,{color:'var(--c1)'}],['linea',465,90,510,125,{color:'var(--c1)'}],['texto',411,136,'H'],['texto',519,136,'H'],['circulo',465,90,8,{color:'var(--tinta)',relleno:'var(--papel)'}],['texto',465,182,'angular, 104,5°']]}),pie:'Los globos rellenos son pares libres. Están sujetos a un solo núcleo, ocupan más y cierran los ángulos.'}]}],
intermedio:[
{t:'Todas las formas corrientes',p:[
{tabla:{cab:['Dominios','Pares libres','Forma','Ejemplo'],filas:[['3','0','Triangular plana','SO_{3}'],['3','1','Angular','SO_{2}, 119°'],['4','1','Pirámide triangular','NH_{3}'],['4','2','Angular','H_{2}O'],['5','1','Balancín','SF_{4}'],['5','2','En T','ClF_{3}'],['5','3','Lineal','XeF_{2}, I_{3}^{−}'],['6','1','Pirámide cuadrada','BrF_{5}'],['6','2','Plana cuadrada','XeF_{4}']]}},
r`Con cinco dominios los sitios no son iguales. Los tres del ecuador tienen solo dos vecinos a $90°$, y los dos axiales, tres. Los pares libres, que ocupan más, van al **ecuador**. Con seis dominios, el segundo par libre se pone enfrente del primero.`]},
{t:'Afinar los ángulos',p:[
r`El orden de las repulsiones es: libre con libre, libre con enlace, enlace con enlace. Hay otros dos efectos.`,
{lista:[r`Un enlace doble ocupa más que uno sencillo. En el H_{2}C=O, el ángulo H–C–H es de $116°$, menor que $120°$.`,r`Un vecino más electronegativo aleja el par del átomo central, y ese par estorba menos. El NF_{3} tiene $102°$ y el NH_{3}, $107°$.`]},
r`Si hay varios átomos centrales, se analiza cada uno por separado. En el etanol, los dos carbonos son tetraédricos y el oxígeno es angular.`]}],
carrera:[
{t:'Dónde falla',p:[
{tabla:{cab:['Molécula','Ángulo RPECV','Medido','Motivo'],filas:[['H_{2}S','algo menos de 109,5°','92,1°',r`El azufre casi no hibrida: usa orbitales $3p$, a 90°`],['PH_{3}','algo menos de 109,5°','93,5°','Lo mismo'],['Trisililamina, N(SiH_{3})_{3}','algo menos de 109,5°','120°, plana','Los sililos son grandes y retiran la carga del par libre'],['Li_{2}O gaseoso','104° o así','180°','Enlace casi iónico'],['Complejos de metales d','no aplicable','varios','Manda el campo de ligandos']]}},
r`En los elementos pesados el par libre queda en un orbital casi puro $s$, sin dirección. Los iones TeCl_{6}^{2−} y SeCl_{6}^{2−} tienen siete dominios y son octaedros regulares: el par no se nota.`]},
{t:'¿Qué hay detrás de la repulsión?',p:[
r`La repulsión eléctrica entre pares es pequeña. Lo que separa los dominios es sobre todo el principio de Pauli: dos electrones de igual espín no pueden estar en el mismo sitio. Alrededor de un octeto hay cuatro electrones con espín hacia arriba y cuatro hacia abajo. Cada cuarteto se reparte en un tetraedro. Los núcleos vecinos hacen coincidir los dos tetraedros, y de ahí salen los pares.`,
r`Otra forma de verlo es la regla de Walsh. Se calcula cómo cambia la energía de cada orbital molecular al doblar la molécula. En las AH_{2} con cuatro electrones de valencia, como BeH_{2}, gana la forma recta. Con cinco a ocho gana la doblada, porque un orbital que en la recta es $p$ puro mezcla con el $s$ y baja. RPECV y Walsh coinciden casi siempre.`]},
{t:'Las moléculas no se están quietas',p:[
r`El amoniaco se da la vuelta como un paraguas unas $2,4\cdot10^{10}$ veces por segundo, atravesando por efecto túnel ([[F13.05]]) una barrera de unos $24\ud{kJ/mol}$. En el PF_{5}, los flúores axiales y ecuatoriales se intercambian con facilidad por la **pseudorrotación de Berry**. La resonancia magnética del flúor, más lenta que ese movimiento, ve cinco flúores iguales aunque haya dos tipos de sitio.`]}]},
formulas:[
{n:'Dominios de un átomo',f:r`D=\text{átomos unidos}+\text{pares libres}`,d:'Un enlace múltiple cuenta como uno.'},
{n:'Pares libres del átomo central',f:r`L=\frac{v-q-\sum(\text{electrones que pide cada vecino})}{2}`,d:r`$v$: valencia. $q$: carga del ion. Un H o un halógeno piden uno, y un O, dos.`},
{n:'Ángulo del tetraedro',f:r`\theta=\arccos\left(-\tfrac13\right)=109,47°`,d:'Cuatro direcciones iguales en el espacio.'},
{n:'Distancia entre átomos vecinos',f:r`D_{XX}=2d\,\sen\frac{\theta}{2}`,d:r`$d$ es la longitud del enlace.`}],
ejemplo:{t:'La forma del ClF_{3}',p:[
'Predice la geometría y los ángulos del trifluoruro de cloro.',
{pasos:[
['Pares libres del cloro',r`Siete electrones, tres los pide el flúor: $\frac{7-3}{2}=2$ pares.`],
['Dominios',r`$3+2=5$: bipirámide triangular.`],
['Colocar los pares libres','En el ecuador, donde hay más sitio.'],
['Forma','Quedan un flúor en el ecuador y dos axiales: una T.']]}],
fin:[r`El ángulo ideal es de $90°$. Los pares libres empujan, y lo medido es $87,5°$. Las distancias también lo delatan: $170\ud{pm}$ los axiales y $160$ el del ecuador.`],
comprueba:[['(7-3)/2',2,''],['3+2',5,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos dominios tiene el carbono en el H_{2}C=O?',calc:'2+1',r:3,u:'',pista:'El doble enlace cuenta como uno.',sol:r`Dos hidrógenos y un oxígeno: $3$. Es triangular plana.`},
{nivel:'base',p:'¿Cuántos dominios tiene el oxígeno en el H_{3}O^{+}?',calc:'3+1',r:4,u:'',pista:'Tres hidrógenos y los pares libres que queden.',sol:r`$\frac{6-1-3}{2}=1$ par libre, y $3+1=4$ dominios: pirámide, como el amoniaco.`},
{nivel:'intermedio',p:'¿Cuántos pares libres tiene el xenón en el XeF_{2}?',calc:'(8-2)/2',r:3,u:'',pista:'Ocho electrones de valencia.',sol:r`$\frac{8-2}{2}=3$. Cinco dominios con tres pares en el ecuador: lineal.`},
{nivel:'intermedio',p:r`En el agua, el enlace O–H mide $95,8\ud{pm}$ y el ángulo es de $104,5°$. ¿Qué distancia hay entre los dos hidrógenos?`,calc:'2*95.8[pm]*sen(104.5[°]/2)',r:151.5,u:'pm',pista:r`$2d\,\sen\frac\theta2$.`,sol:r`$2\cdot95,8\cdot\sen52,25°=151,5\ud{pm}$.`},
{nivel:'carrera',p:r`En el metano, el enlace C–H mide $108,7\ud{pm}$. ¿Qué distancia hay entre dos hidrógenos? Usa $\cos\theta=-\frac13$.`,calc:'108.7[pm]*sqrt(8/3)',r:177.5,u:'pm',pista:r`$D^2=2d^2(1-\cos\theta)=\frac83d^2$.`,sol:r`$108,7\cdot\sqrt{\frac83}=177,5\ud{pm}$, menos que dos radios de Van der Waals del hidrógeno ($240$). Los vecinos están apretados.`},
{nivel:'carrera',p:'¿Cuántos pares libres tiene el yodo central en el IF_{4}^{−}?',calc:'(7+1-4)/2',r:2,u:'',pista:'La carga negativa añade un electrón.',sol:r`$\frac{7+1-4}{2}=2$. Seis dominios: plana cuadrada, como el XeF_{4}, con el que es isoelectrónico.`}],
errores:[
['Olvidar los pares libres','Con ellos el agua es angular. Sin ellos saldría recta.'],
['Contar dos dominios por un doble enlace','Los dos pares apuntan al mismo vecino: es un solo dominio.'],
['Dar el nombre de los dominios a la molécula','El amoniaco tiene cuatro dominios en tetraedro, pero su forma es una pirámide.']],
test:[
['base','¿Qué forma tiene el CH_{4}?',['Tetraédrica','Plana, con ángulos de 90°','Piramidal'],0,'Cuatro dominios sin pares libres.'],
['base','¿Por qué es angular el agua?',['Porque el hidrógeno pesa poco','Porque el oxígeno es muy electronegativo y dobla los enlaces','Porque el oxígeno tiene dos pares libres'],2,'Cuatro dominios.'],
['base','¿Qué forma tiene el BF_{3}?',['Pirámide triangular','Triangular plana','En T'],1,'Tres dominios y ningún par libre.'],
['intermedio','¿Dónde van los pares libres con cinco dominios?',['En los sitios axiales, que están más lejos entre sí','En el ecuador','Da lo mismo'],1,'Allí tienen menos vecinos a 90°.'],
['intermedio','¿Qué forma tiene el SF_{4}?',['Balancín','Tetraédrica','Plana cuadrada'],0,'Cinco dominios, uno libre.'],
['intermedio','¿Por qué tiene menor ángulo el NF_{3} que el NH_{3}?',['Porque el flúor es más grande y repele más a sus vecinos','Porque el NF_{3} no tiene pares libres','Porque los pares de enlace están más lejos del nitrógeno'],2,'El flúor tira de ellos.'],
['carrera','El H_{2}S tiene un ángulo de 92°. ¿Qué sugiere?',[r`Que el azufre enlaza con orbitales casi $p$`,'Que no tiene pares libres','Que es una molécula iónica'],0,'La mezcla con el 3s compensa poco.'],
['carrera','¿Qué separa sobre todo los dominios?',['La gravedad entre los núcleos','El principio de Pauli','El campo magnético de los espines'],1,'Los electrones de igual espín se evitan.'],
['carrera','¿Por qué la RMN ve cinco flúores iguales en el PF_{5}?',['Porque todos ocupan sitios equivalentes','Porque el flúor no da señal','Porque se intercambian más deprisa de lo que mide'],2,'Es la pseudorrotación de Berry.']],
resumen:['Los dominios electrónicos se colocan lo más lejos posible.','La forma de la molécula se describe sin los pares libres, pero depende de ellos.','Pares libres y dobles enlaces ocupan más y cierran los otros ángulos.','El modelo falla con elementos pesados, enlaces iónicos y metales de transición.'],
fuentes:[['OpenStax · Química 2ed, 7.6 Estructura molecular y polaridad',OS+'7-6-estructura-molecular-y-polaridad'],['Wikipedia · TRePEV',wiki('TRePEV')],['Wikipedia · Geometría molecular',wiki('Geometría molecular')]]
})

ampliar('Q03.05',{
minutos:45,
pregunta:'¿Por qué el microondas calienta la sopa y casi no calienta un plato seco?',
clave:r`Porque la molécula de agua tiene un lado algo positivo y otro algo negativo: es **polar**, y el campo eléctrico del horno la hace girar una y otra vez. Que una molécula lo sea depende de dos cosas: que sus enlaces sean polares y que, por la **forma**, no se cancelen entre sí. En el CO_{2} se cancelan, en el agua no.`,
objetivos:['Decidir si una molécula es polar.','Sumar momentos de enlace como vectores.','Calcular el porcentaje de carácter iónico.','Relacionar el momento dipolar con la constante dieléctrica.'],
requiere:['Q02.05','Q03.04'],
abre:['Q03.10','Q11.05'],
matematicas:[
{t:'Sumar dos flechas iguales',p:[
r`Dos vectores de módulo $m$ que forman un ángulo $\theta$ suman $2m\cos\frac\theta2$. Con $180°$, cero. Con $0°$, $2m$. Más detalles en [[F01.08]].`]},
{t:'El debye',p:[
r`El momento dipolar de dos cargas $+q$ y $-q$ separadas $d$ es $\mu=qd$. La unidad de costumbre es el debye: $1\ud{D}=3,336\cdot10^{-30}\ud{C\,m}$. Una carga $e$ separada $1$ Å da $4,80\ud{D}$.`]}],
niveles:{
base:[
{t:'Enlaces polares',p:[
r`Si los dos átomos tienen distinta electronegatividad, el par compartido pasa más tiempo cerca del más electronegativo. Ese extremo queda con una carga parcial $\delta^-$ y el otro, con $\delta^+$. El enlace es una flecha: tiene tamaño y dirección.`,
{tabla:{cab:['Enlace','Diferencia de electronegatividad','Tipo'],filas:[['Cl–Cl','0','Apolar'],['C–H','0,35','Casi apolar'],['O–H','1,24','Polar'],['H–F','1,78','Muy polar']]}}]},
{t:'La forma decide',p:[
{figura:esquema({alto:180,titulo:'Suma de los dipolos de enlace en el dióxido de carbono y en el agua',piezas:[['texto',60,75,'O'],['texto',140,75,'C'],['texto',220,75,'O'],['linea',73,70,127,70],['linea',153,70,207,70],['flecha',130,95,72,95,''],['flecha',150,95,208,95,''],['texto',140,130,'se cancelan: 0'],['texto',420,45,'O'],['texto',362,112,'H'],['texto',478,112,'H'],['linea',411,52,372,97],['linea',429,52,468,97],['flecha',390,100,414,72,''],['flecha',450,100,426,72,''],['flecha',420,150,420,100,'',{color:'var(--c2)'}],['texto',420,170,'suma: 1,85 D']]}),pie:'Las flechas van del extremo positivo al negativo. En el agua, la suma apunta al oxígeno.'},
{pasos:[['¿Hay enlaces polares?','Si no los hay, la molécula es apolar.'],['¿Qué forma tiene?','Se saca con los dominios ([[Q03.04]]).'],['¿Se cancelan?','Si todos los vecinos son iguales y la forma es simétrica (recta, triangular, tetraedro, octaedro), sí.']]},
'CCl_{4} es apolar y CHCl_{3} es polar: basta con cambiar un vecino. La polaridad se nota en el punto de ebullición, en qué se disuelve en qué y en cómo responde una sustancia a un campo eléctrico.',
'Un ejemplo de cocina: el agua y el vinagre se mezclan, porque sus moléculas son polares. El aceite, hecho de cadenas de carbono e hidrógeno casi apolares, se queda aparte. El jabón une los dos mundos, porque tiene un extremo de cada clase ([[Q04.11]]).']}],
intermedio:[
{t:'Sumar momentos de enlace',p:[
r`En el agua, cada O–H aporta $1,51\ud{D}$ y el ángulo es de $104,5°$:`,
{f:r`\mu=2\cdot1,51\cos52,25°=1,85\ud{D}`},
{tabla:{cab:['Molécula','Momento (D)','Molécula','Momento (D)'],filas:[['HF','1,83','H_{2}O','1,85'],['HCl','1,11','NH_{3}','1,47'],['HBr','0,83','NF_{3}','0,23'],['HI','0,45','CHCl_{3}','1,04']]}},
r`El NF_{3} sorprende. Sus enlaces son polares, pero apuntan hacia los flúores, y el par libre del nitrógeno apunta al otro lado. Se restan. En el NH_{3} se suman. El momento de una molécula incluye los pares libres.`]},
{t:'Porcentaje de carácter iónico',p:[
r`Si el HCl fuera H^{+} y Cl^{−} a $127\ud{pm}$, su momento sería $e\,d=6,10\ud{D}$. Se miden $1,11$. El carácter iónico es $\frac{1,11}{6,10}=18\ud{\%}$. El HF llega al $41\ud{\%}$ y el NaCl gaseoso, con $9,00\ud{D}$ a $236\ud{pm}$, al $79\ud{\%}$. Ninguno es ciento por ciento iónico.`,
r`Pauling propuso estimarlo con la electronegatividad: $1-e^{-\Delta\chi^2/4}$. Para el HCl ($\Delta\chi=0,96$) da $21\ud{\%}$. Es una curva ajustada a unos pocos haluros de hidrógeno, y conviene tomarla como orientación.`]}],
carrera:[
{t:'Un campo ordena las moléculas',p:[
r`Un campo $E$ tiende a orientar los dipolos, y la agitación térmica los desordena. En un gas, el promedio en la dirección del campo es la función de Langevin:`,
{f:r`\langle\mu_E\rangle=\mu\left(\coth x-\frac1x\right)\approx\frac{\mu^2E}{3k_BT},\qquad x=\frac{\mu E}{k_BT}`},
r`Con $\mu=1,85\ud{D}$, $E=10^6\ud{V/m}$ y temperatura ambiente, $x=0,0015$: la orientación media es de medio por mil. Aun así, con tantas moléculas se nota. Además, el campo deforma las nubes de cualquier molécula y crea un momento **inducido** $\alpha E$. La ecuación de Debye junta los dos efectos:`,
{f:r`\frac{\varepsilon_r-1}{\varepsilon_r+2}\frac{M}{\rho}=\frac{N_A}{3\varepsilon_0}\left(\alpha+\frac{\mu^2}{3k_BT}\right)`},
r`Midiendo $\varepsilon_r$ de un gas a varias temperaturas y dibujando el primer miembro frente a $\frac1T$, la pendiente da $\mu$ y el corte, $\alpha$. En una molécula apolar la recta es horizontal. Con líquidos polares no sirve: los dipolos vecinos se orientan unos a otros. La constante del agua, $78$, es mucho mayor de lo que daría sin enlaces de hidrógeno.`]},
{t:'Simetría y dipolo',p:[
r`La simetría da una respuesta exacta. El vector $\vec\mu$ no puede cambiar al aplicar una operación que deje igual la molécula. Con un centro de inversión, $\vec\mu=-\vec\mu$ y vale cero. Con un eje de giro, tiene que ir sobre él. Con dos ejes distintos, solo puede ser cero. Son polares las moléculas de los grupos $C_n$, $C_{nv}$ y $C_s$, además de las que no tienen ninguna simetría.`,
r`Una molécula apolar puede tener reparto desigual. El CO_{2} no tiene dipolo, pero sí **cuadrupolo**: positivo en el centro y negativo en las puntas. Dos moléculas se colocan en T por eso, y por eso es más soluble en agua que el oxígeno o el nitrógeno.`]},
{t:'Dipolos que vibran',p:[
r`Una molécula absorbe infrarrojo si su dipolo **cambia** al vibrar ([[Q11.05]]). El N_{2} y el O_{2} no lo consiguen nunca. En el CO_{2}, la tensión simétrica no lo cambia, pero la asimétrica y la flexión sí. Por eso los gases principales del aire son transparentes a la radiación que emite el suelo y el CO_{2}, con solo unas pocas partes por diez mil, no ([[Q13.09]]).`]}]},
formulas:[
{n:'Momento dipolar',f:r`\mu=q\,d`,d:r`$1\ud{D}=3,336\cdot10^{-30}\ud{C\,m}$.`},
{n:'Suma de dos enlaces iguales',f:r`\mu=2\mu_{\text{enlace}}\cos\frac\theta2`,d:r`$\theta$ es el ángulo entre los enlaces.`},
{n:'Carácter iónico',f:r`\%=100\,\frac{\mu_{\text{medido}}}{e\,d}`,d:'Compara con la separación completa de cargas.'},
{n:'Dipolo medio en un campo',f:r`\langle\mu_E\rangle\approx\frac{\mu^2E}{3k_BT}`,d:r`Para $\mu E\ll k_BT$.`}],
ejemplo:{t:'¿Cuánto de iónico tiene el HF?',p:[
r`El momento dipolar del HF es de $1,83\ud{D}$ y su enlace mide $91,7\ud{pm}$. Calcula la carga parcial del flúor y el carácter iónico.`,
{pasos:[
['Pasar a unidades del SI',r`$\mu=1,83\cdot3,336\cdot10^{-30}=6,10\cdot10^{-30}\ud{C\,m}$.`],
['Carga parcial',r`$q=\frac{\mu}{d}=\frac{6,10\cdot10^{-30}}{91,7\cdot10^{-12}}=6,66\cdot10^{-20}\ud{C}$.`],
['Comparar con la del electrón',r`$\frac{6,66\cdot10^{-20}}{1,602\cdot10^{-19}}=0,416$.`]]}],
fin:[r`El flúor tiene una carga de unas $-0,42e$: carácter iónico del $42\ud{\%}$. Es una estimación, porque supone las cargas concentradas en los núcleos.`],
comprueba:[['1.83*3.336e-30[C*m]/91.7[pm]',6.66e-20,'C'],['6.66e-20/1.602e-19',.416,'']]},
ejercicios:[
{nivel:'base',p:r`Dos cargas $+e$ y $-e$ están a $100\ud{pm}$. ¿Cuál es su momento dipolar, en debyes? ($1\ud{D}=3,336\cdot10^{-30}\ud{C\,m}$.)`,calc:'1.602e-19[C]*100[pm]/3.336e-30[C*m]',r:4.8,u:'',pista:r`$\mu=qd$.`,sol:r`$\frac{1,602\cdot10^{-29}}{3,336\cdot10^{-30}}=4,8\ud{D}$.`},
{nivel:'base',p:'¿Cuántas de estas moléculas son polares: CO_{2}, H_{2}O, CCl_{4}, NH_{3}, BF_{3}, HCl?',calc:'1+1+1',r:3,u:'',pista:'Descarta las simétricas con todos los vecinos iguales.',sol:r`Agua, amoniaco y HCl: $3$. En las otras los enlaces se cancelan.`},
{nivel:'intermedio',p:r`Cada enlace S–O del SO_{2} aporta $1,62\ud{D}$ y el ángulo es de $119,5°$. ¿Cuál es el momento de la molécula, en D?`,calc:'2*1.62*cos(119.5[°]/2)',r:1.63,u:'',pista:r`$2m\cos\frac\theta2$.`,sol:r`$2\cdot1,62\cdot\cos59,75°=1,63\ud{D}$. Como el ángulo es casi de $120°$, la suma vale casi lo mismo que un enlace.`},
{nivel:'intermedio',p:r`El HBr tiene $0,83\ud{D}$ y su enlace mide $141\ud{pm}$. ¿Qué porcentaje de carácter iónico tiene?`,calc:'100*0.83*3.336e-30[C*m]/(1.602e-19[C]*141[pm])',r:12.3,u:'',pista:r`Compara con $e\,d=6,77\ud{D}$.`,sol:r`$\frac{0,83}{6,77}=12,3\ud{\%}$.`},
{nivel:'carrera',p:r`¿Cuánto vale $x=\frac{\mu E}{k_BT}$ para el agua ($1,85\ud{D}$) en un campo de $3\cdot10^6\ud{V/m}$, el que hace saltar chispas en el aire, a $298\ud{K}$?`,calc:'1.85*3.336e-30[C*m]*3e6[V/m]/(1.381e-23[J/K]*298[K])',r:.0045,u:'',pista:r`$k_BT=4,11\cdot10^{-21}\ud{J}$.`,sol:r`$\frac{6,17\cdot10^{-30}\cdot3\cdot10^6}{4,11\cdot10^{-21}}=0,0045$. La agitación térmica gana de largo.`},
{nivel:'carrera',p:r`Según Pauling, ¿qué porcentaje iónico corresponde a $\Delta\chi=1,7$?`,calc:'100*(1-exp(-1.7^2/4))',r:51.4,u:'',pista:r`$1-e^{-\Delta\chi^2/4}$.`,sol:r`$1-e^{-0,7225}=0,514$, el $51,4\ud{\%}$. De ahí viene la frontera de $1,7$.`}],
errores:[
['Decir que una molécula con enlaces polares es polar','Hay que sumar vectores. El CCl_{4} tiene cuatro enlaces polares y momento cero.'],
['Olvidar los pares libres','En el NF_{3} compensan casi todo el momento de los enlaces.'],
['Explicar así el chorro de agua que se desvía junto a un globo frotado','Es una demostración famosa mal contada. El globo atrae cargas del propio chorro, que se carga por inducción. Girar las moléculas en un campo casi uniforme no da una fuerza apreciable.'],
['Creer que apolar significa sin fuerzas entre moléculas','Quedan las de dispersión, que pueden ser grandes ([[Q03.10]]).']],
test:[
['base','¿Cuál es apolar?',['El agua','El amoniaco','El CO_{2}'],2,'Es recta y sus dos enlaces se cancelan.'],
['base','En el enlace O–H, el oxígeno tiene…',['una carga parcial negativa','una carga positiva completa','carga cero, porque comparte'],0,'Es el más electronegativo.'],
['base','¿Qué dos cosas deciden si una molécula es polar?',['La masa y la temperatura','Los enlaces y la forma','El color y el estado'],1,'Enlaces polares que no se cancelen.'],
['intermedio','¿Por qué es tan pequeño el dipolo del NF_{3}?',['Porque el par libre apunta al lado contrario','Porque sus enlaces N–F no son polares en absoluto','Porque es una molécula plana'],0,'0,23 D frente a 1,47 del amoniaco.'],
['intermedio','¿Cuál de estas moléculas es polar?',['CCl_{4}, tetraédrica','SF_{6}, octaédrica','CHCl_{3}'],2,'Un vecino distinto rompe la simetría.'],
['intermedio','El carácter iónico del NaCl gaseoso es…',['del 100 %, como en el sólido ideal','de cerca del 80 %','nulo'],1,'9,00 D frente a 11,3.'],
['carrera','Una molécula con centro de inversión…',['no puede tener momento dipolar','tiene siempre momento máximo','solo es polar en estado líquido'],0,'El vector tendría que ser igual a su opuesto.'],
['carrera',r`Si al representar la polarización molar frente a $1/T$ sale una recta horizontal, la molécula…`,['es iónica','tiene un momento dipolar permanente enorme','no tiene momento permanente'],2,r`La pendiente es proporcional a $\mu^2$.`],
['carrera','¿Por qué el N_{2} no absorbe infrarrojo?',['Porque es demasiado ligero para vibrar','Porque su dipolo no cambia al vibrar','Porque no tiene electrones de valencia'],1,'Es simétrica siempre.']],
resumen:['Un enlace es polar si las electronegatividades son distintas.','La molécula es polar si los momentos no se cancelan. Decide la forma.','El momento medido, comparado con el iónico ideal, da el carácter iónico.','Con centro de inversión no hay dipolo.'],
fuentes:[['OpenStax · Química 2ed, 7.6 Estructura molecular y polaridad',OS+'7-6-estructura-molecular-y-polaridad'],['Wikipedia · Polaridad (química)',wiki('Polaridad (química)')],['Wikipedia · Dipolo eléctrico',wiki('Dipolo eléctrico')]]
})

ampliar('Q03.06',{
minutos:50,
pregunta:'Si el carbono tiene dos electrones sin pareja, ¿por qué forma cuatro enlaces iguales?',
clave:r`Porque al enlazarse no usa sus orbitales $2s$ y $2p$ tal como están en el átomo aislado. Los mezcla en cuatro **híbridos** $sp^3$ iguales, que apuntan a los vértices de un tetraedro. Cada uno se solapa con el orbital de un vecino y comparte un par.`,
objetivos:['Explicar el enlace como solapamiento de orbitales.',r`Asignar hibridación $sp$, $sp^2$ o $sp^3$ a un átomo.`,r`Contar enlaces $\sigma$ y $\pi$.`,'Relacionar la fracción de s con el ángulo, la longitud y la acidez.'],
requiere:['Q01.04','Q03.04'],
abre:['Q03.07','Q03.08','Q10.01','Q10.06'],
matematicas:[
{t:'Combinar dos funciones',p:[
r`Sumar y restar dos funciones da otras dos. Si $s$ es igual en todas las direcciones y $p$ es positiva a la derecha y negativa a la izquierda, $s+p$ se refuerza a la derecha y casi se anula a la izquierda. Es un orbital que apunta.`]},
{nivel:'carrera',t:'Funciones ortogonales',p:[
r`Dos orbitales son ortogonales si la integral de su producto vale cero. Se comporta como el producto escalar de dos vectores perpendiculares. Los $2s$ y $2p$ de un átomo lo son entre sí, y los híbridos deben serlo también.`]}],
niveles:{
base:[
{t:'Enlace por solapamiento',p:[
r`La teoría del **enlace de valencia** dice que dos átomos se unen cuando un orbital de uno se solapa con otro del vecino y dos electrones con espines opuestos ocupan esa zona común. Cuanto mayor es el solapamiento, más fuerte es el enlace.`,
{figura:esquema({alto:200,titulo:'Solapamiento frontal sigma y lateral pi',piezas:[['trazo','M70 80C100 45 150 50 165 80C150 110 100 115 70 80z',{color:'var(--c1)',relleno:'var(--c1)'}],['trazo','M145 80C160 50 210 45 240 80C210 115 160 110 145 80z',{color:'var(--c1)',relleno:'var(--c1)'}],['circulo',70,80,4,{color:'var(--tinta)',relleno:'var(--tinta)'}],['circulo',240,80,4,{color:'var(--tinta)',relleno:'var(--tinta)'}],['texto',155,175,'σ: de frente'],['trazo','M380 85C345 60 345 25 380 20C415 25 415 60 380 85C345 110 345 145 380 150C415 145 415 110 380 85z',{color:'var(--c2)',relleno:'var(--c2)'}],['trazo','M440 85C405 60 405 25 440 20C475 25 475 60 440 85C405 110 405 145 440 150C475 145 475 110 440 85z',{color:'var(--c2)',relleno:'var(--c2)'}],['circulo',380,85,4,{color:'var(--tinta)',relleno:'var(--tinta)'}],['circulo',440,85,4,{color:'var(--tinta)',relleno:'var(--tinta)'}],['texto',410,175,'π: de lado']]}),pie:'Los puntos negros son los núcleos. En el enlace π, la nube queda por encima y por debajo de la línea que los une.'},
{lista:[r`**Enlace $\sigma$** (sigma): solapamiento de frente, sobre la línea entre los núcleos. Es el primero que se forma y permite girar.`,r`**Enlace $\pi$** (pi): solapamiento de lado entre dos $p$ paralelos. Es más débil e impide el giro.`]},
r`Un enlace sencillo es un $\sigma$. Uno doble, un $\sigma$ y un $\pi$. Uno triple, un $\sigma$ y dos $\pi$.`]},
{t:'Los tres híbridos del carbono',p:[
{tabla:{cab:['Dominios','Híbridos','Orbitales p sin mezclar','Geometría','Ejemplo'],filas:[['4',r`cuatro $sp^3$`,'0','tetraedro, 109,5°','etano'],['3',r`tres $sp^2$`,'1','triángulo, 120°','eteno'],['2',r`dos $sp$`,'2','recta, 180°','etino']]}},
r`Para saber la hibridación basta contar **dominios** ([[Q03.04]]). En el eteno, cada carbono forma tres $\sigma$ con sus $sp^2$ y le queda un $p$ perpendicular al plano. Los dos $p$ se solapan de lado y forman el $\pi$. Por eso el eteno es plano.`]}],
intermedio:[
{t:'Por qué hay que hibridar',p:[
r`El carbono aislado es $2s^2\,2p^2$. Con sus dos electrones desapareados formaría CH_{2}, con un ángulo de $90°$. Subir un electrón de $2s$ a $2p$ cuesta unos $400\ud{kJ/mol}$, pero permite dos enlaces más, y cada uno devuelve unos $415$. Compensa.`,
r`Aun así, un $2s$ y tres $2p$ darían enlaces distintos. En el metano los cuatro son idénticos. Pauling los describió en 1931 con cuatro mezclas equivalentes. La hibridación **describe** una geometría que se conoce por experimento. No es un paso que el átomo dé, ni la causa de la forma.`]},
{t:'Giro y dobles enlaces',p:[
r`Girar un extremo del etano cuesta $12\ud{kJ/mol}$, poco frente a la agitación térmica acumulada. En el eteno, a $90°$ los dos $p$ dejan de solaparse y se pierde el $\pi$: la barrera es de unos $270\ud{kJ/mol}$. A temperatura ambiente no gira. De ahí que existan los isómeros *cis* y *trans* ([[Q10.03]]). La visión se basa en esto: un fotón gira un doble enlace del retinal ([[Q06.10]]).`,
r`También hibridan otros átomos. El nitrógeno del amoniaco es $sp^3$ con un par libre en uno de los híbridos, y el oxígeno del agua, lo mismo con dos.`]}],
carrera:[
{t:'Las funciones de los híbridos',p:[
r`Los dos híbridos $sp$ son la suma y la resta, con un factor que mantiene la probabilidad total en uno:`,
{f:r`h_{\pm}=\frac{1}{\sqrt2}\left(2s\pm2p_z\right)`},
r`Un híbrido general $sp^\lambda$ tiene una fracción de carácter $s$ igual a $\frac{1}{1+\lambda}$. Si dos híbridos equivalentes forman un ángulo $\theta$, que sean ortogonales obliga a la **relación de Coulson**:`,
{f:r`1+\lambda\cos\theta=0`},
r`Con $\lambda=3$ sale $\cos\theta=-\frac13$. Con $\lambda=2$, $120°$, y con $\lambda=1$, $180°$. Al revés, un ángulo medido da la mezcla. En el agua, $104,5°$ corresponde a $\lambda=4,0$: los enlaces O–H llevan un $20\ud{\%}$ de $s$. El resto queda en los pares libres.`]},
{t:'La fracción de s y la química',p:[
{tabla:{cab:['Molécula','Carbono','% de s','C–H (pm)','pKa'],filas:[['Etano',r`$sp^3$`,'25','109','≈50'],['Eteno',r`$sp^2$`,'33','108','≈44'],['Etino',r`$sp$`,'50','106','≈25']]}},
r`El $2s$ está más cerca del núcleo. Cuanta más fracción de $s$, más corto y fuerte es el enlace, y más electronegativo se comporta el carbono. El par que queda al quitar un H^{+} está mejor sujeto, y por eso el etino es mucho más ácido. En RMN, el acoplamiento entre el ^{13}C y su hidrógeno es de unos $500\ud{Hz}$ por la fracción de $s$: $125$, $160$ y $250\ud{Hz}$.`,
r`La **regla de Bent** lo completa: un átomo dirige más carácter $p$ hacia sus vecinos más electronegativos. En el CH_{2}F_{2}, el ángulo F–C–F es de $108,3°$ y el H–C–H, de $113,7°$.`]},
{t:'Localizado o deslocalizado',p:[
r`La espectroscopia de fotoelectrones del metano muestra dos energías de valencia, a $12,7$ y $23\ud{eV}$, y no una. ¿No eran iguales los cuatro enlaces? Lo son, pero esas energías pertenecen a los orbitales moleculares de toda la molécula: uno procede del $2s$ y tres, de los $2p$ ([[Q03.07]]). Los híbridos localizados son otra forma de escribir la misma función de onda total. Sirven para hablar de enlaces. Para arrancar un electrón hay que usar los otros.`,
r`La hibridación $sp^3d$ y $sp^3d^2$ de los libros antiguos ha caído en desuso, porque los orbitales $d$ apenas participan ([[Q03.03]]).`]}]},
formulas:[
{n:'Fracción de s',f:r`f_s=\frac{1}{1+\lambda}`,d:r`Para un híbrido $sp^\lambda$: $25\ud{\%}$, $33\ud{\%}$ y $50\ud{\%}$.`},
{n:'Relación de Coulson',f:r`1+\lambda\cos\theta=0`,d:'Entre dos híbridos equivalentes del mismo átomo.'},
{n:'Recuento de enlaces',f:r`\text{sencillo}=\sigma,\quad\text{doble}=\sigma+\pi,\quad\text{triple}=\sigma+2\pi`,d:r`Cada raya de Lewis es un par. La primera es $\sigma$.`}],
ejemplo:{t:'Los enlaces del propenonitrilo',p:[
r`El CH_{2}=CH–C≡N es la materia prima de las fibras acrílicas. Da la hibridación de cada carbono y cuenta los enlaces $\sigma$ y $\pi$.`,
{pasos:[
['Dominios',r`Primer carbono: $3$. Segundo: $3$. Tercero: $2$.`],
['Hibridación',r`$sp^2$, $sp^2$ y $sp$.`],
['Enlaces σ',r`Tres C–H, un C=C, un C–C y un C≡N: $6$.`],
['Enlaces π',r`Uno del doble y dos del triple: $3$.`]]}],
fin:[r`Comprobación por electrones: $3\cdot4+3\cdot1+5=20$. En enlaces hay $9$ pares y queda uno libre en el nitrógeno: $20$. Los tres carbonos y el nitrógeno están en un plano, con ángulos de $120°$ y $180°$.`],
comprueba:[['3+1+1+1',6,''],['1+2',3,''],['3*4+3*1+5-2*(6+3)',2,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántos enlaces $\sigma$ tiene el eteno, H_{2}C=CH_{2}?`,calc:'4+1',r:5,u:'',pista:'Cuatro C–H y el primero del doble.',sol:r`$4+1=5$, y además un $\pi$.`},
{nivel:'base',p:r`¿Y cuántos enlaces $\pi$ hay en el CO_{2}?`,calc:'1+1',r:2,u:'',pista:'Uno por cada doble enlace.',sol:r`Dos dobles: $2$ enlaces $\pi$, en planos perpendiculares. El carbono es $sp$.`},
{nivel:'intermedio',p:r`¿Cuántos carbonos $sp^2$ tiene la aspirina, CH_{3}COOC_{6}H_{4}COOH?`,calc:'6+1+1',r:8,u:'',pista:'Los seis del anillo y los dos unidos por doble enlace a oxígeno.',sol:r`$6+2=8$. Solo el CH_{3} es $sp^3$.`},
{nivel:'intermedio',p:r`Un C=C vale $611\ud{kJ/mol}$ y un C–C, $345$. Estima lo que aporta el enlace $\pi$.`,calc:'611[kJ/mol]-345[kJ/mol]',r:266,u:'kJ/mol',pista:'Resta.',sol:r`$611-345=266\ud{kJ/mol}$, muy cerca de la barrera de giro del eteno.`},
{nivel:'carrera',p:r`En el ciclopropano, el ángulo H–C–H es de $115°$. ¿Qué $\lambda$ tienen los híbridos que van a los hidrógenos?`,calc:'-1/cos(115[°])',r:2.37,u:'',pista:r`$\lambda=-\frac{1}{\cos\theta}$.`,sol:r`$-\frac{1}{\cos115°}=2,37$. Los C–H llevan más $s$, un $30\ud{\%}$, porque los C–C del anillo se quedan con más $p$.`},
{nivel:'carrera',p:'El acoplamiento C–H del cloroformo es de 209 Hz. ¿Qué porcentaje de s indica con la regla de los 500 Hz?',calc:'100*209/500',r:41.8,u:'',pista:r`$J\approx500f_s$.`,sol:r`$\frac{209}{500}=41,8\ud{\%}$. Los cloros se llevan el carácter $p$: regla de Bent.`}],
errores:[
['Creer que el átomo hibrida antes de enlazarse','La hibridación es una descripción matemática. No hay un átomo hibridado aislado.'],
[r`Contar un doble enlace como dos $\sigma$`,r`Entre dos átomos solo puede haber un $\sigma$. Los demás son $\pi$.`],
['Usar la hibridación para predecir la forma','Es al revés: con los dominios se saca la forma y de ella, la hibridación.']],
test:[
['base',r`¿Qué hibridación tiene un carbono con cuatro enlaces sencillos?`,[r`$sp$`,r`$sp^3$`,r`$sp^2$`],1,'Cuatro dominios.'],
['base','¿Qué enlaces forman un triple?',[r`Tres $\sigma$`,r`Dos $\sigma$ y un $\pi$`,r`Un $\sigma$ y dos $\pi$`],2,r`Solo cabe un $\sigma$.`],
['base','¿Por qué no gira libremente el eteno?',[r`Porque se rompería el $\pi$`,'Porque es demasiado pesado para girar','Porque los hidrógenos se atraen'],0,'Los dos p dejarían de solaparse.'],
['intermedio','¿Cuál es más fuerte?',[r`Un $\sigma$ entre dos carbonos`,r`Un $\pi$ entre dos carbonos`,'Son iguales'],0,'El solapamiento de frente es mejor.'],
['intermedio',r`¿Cuántos orbitales $p$ sin mezclar tiene un carbono $sp$?`,['Ninguno','Uno solo, perpendicular al plano','Dos'],2,r`Forman dos $\pi$.`],
['intermedio',r`¿Qué hibridación tiene el nitrógeno del amoniaco?`,[r`$sp^2$, porque tiene tres enlaces`,r`$sp^3$`,'Ninguna, por ser neutro'],1,'Tres enlaces y un par libre.'],
['carrera','¿Por qué es más ácido el etino que el etano?',['Porque tiene menos hidrógenos y pesa menos',r`Porque el par del anión está en un híbrido con más $s$`,'Porque es un gas'],1,'50 % de s: más cerca del núcleo.'],
['carrera','La espectroscopia del metano da dos energías de valencia. Eso indica…',['que hay dos tipos de enlace C–H','que la muestra era impura','que los orbitales de toda la molécula no son equivalentes'],2,r`Uno procede del $2s$ y tres de los $2p$.`],
['carrera',r`Si dos híbridos iguales forman $120°$, son…`,[r`$sp^2$`,r`$sp^3$`,r`$sp$`],0,r`$\lambda=-1/\cos120°=2$.`]],
resumen:['Un enlace covalente es un solapamiento de dos orbitales con dos electrones.',r`El $\sigma$ es de frente y el $\pi$, de lado.`,'Los dominios dan la hibridación: 4, 3 y 2 para sp³, sp² y sp.','Más carácter s da enlaces más cortos y carbonos más electronegativos.'],
fuentes:[['OpenStax · Química 2ed, 8.1 Teoría de enlace de valencia',OS+'8-1-teoria-de-enlace-de-valencia'],['OpenStax · Química 2ed, 8.2 Orbitales atómicos híbridos',OS+'8-2-orbitales-atomicos-hibridos'],['OpenStax · Química 2ed, 8.3 Enlaces múltiples',OS+'8-3-enlaces-multiples']]
})

ampliar('Q03.07',{
minutos:60,
pregunta:'¿Por qué el oxígeno líquido se pega a un imán?',
clave:r`Porque tiene dos electrones sin pareja, algo que ningún dibujo de Lewis muestra. La teoría de **orbitales moleculares** reparte los electrones en orbitales de toda la molécula, unos que unen y otros que separan. En el O_{2}, los dos últimos caen en dos orbitales de igual energía, uno en cada uno.`,
objetivos:['Construir el diagrama de orbitales de una molécula de dos átomos.','Calcular el orden de enlace.','Predecir si es paramagnética.','Explicar HOMO, LUMO y las moléculas con átomos distintos.'],
requiere:['Q01.05','Q03.06'],
abre:['Q03.08','Q03.09','Q06.10','Q06.11'],
matematicas:[
{t:'Sumar ondas',p:[
r`Un orbital es una onda. Si dos ondas llegan en fase, se refuerzan. Si llegan en contrafase, se anulan. Al sumar dos orbitales $1s$ hay más densidad entre los núcleos; al restarlos aparece un **nodo**, un plano donde vale cero.`]},
{nivel:'carrera',t:'Un determinante de dos por dos',p:[
r`Un sistema $\begin{cases}ax+by=0\\cx+dy=0\end{cases}$ tiene soluciones distintas de cero solo si $ad-bc=0$. De esa condición salen las energías permitidas.`]}],
niveles:{
base:[
{t:'Dos orbitales dan otros dos',p:[
r`Al acercarse dos átomos, dos orbitales $1s$ se combinan en dos orbitales de la molécula entera:`,
{lista:[r`El **enlazante**, $\sigma$, es la suma. Concentra electrones entre los núcleos y tiene menos energía que los de partida.`,r`El **antienlazante**, $\sigma^*$, es la resta. Tiene un nodo entre los núcleos y más energía.`]},
{figura:esquema({alto:210,titulo:'Diagrama de orbitales moleculares del hidrógeno',piezas:[['linea',70,110,150,110,{color:'var(--tinta)'}],['linea',410,110,490,110,{color:'var(--tinta)'}],['linea',240,50,320,50,{color:'var(--c2)'}],['linea',240,170,320,170,{color:'var(--c1)'}],['linea',150,110,240,50,{raya:true}],['linea',150,110,240,170,{raya:true}],['linea',410,110,320,50,{raya:true}],['linea',410,110,320,170,{raya:true}],['flecha',110,125,110,93,''],['flecha',450,125,450,93,''],['flecha',270,185,270,153,''],['flecha',292,155,292,187,'',{color:'var(--c2)'}],['texto',110,145,'1s'],['texto',450,145,'1s'],['texto',280,40,'σ* antienlazante'],['texto',280,205,'σ enlazante'],['texto',110,25,'átomo A'],['texto',450,25,'átomo B']]}),pie:'La energía crece hacia arriba. En el H_{2} los dos electrones caben abajo.'},
'Se llenan como en un átomo: de menor a mayor energía, dos por orbital y repartidos si hay varios iguales.']},
{t:'El orden de enlace',p:[
{f:r`OE=\frac{n_{\text{enlazantes}}-n_{\text{antienlazantes}}}{2}`},
r`En el H_{2}, $\frac{2-0}{2}=1$: enlace sencillo. En el He_{2} hay cuatro electrones, dos en cada orbital: $\frac{2-2}{2}=0$. No hay enlace. Es la respuesta a la pregunta de [[Q03.01]]. En el He_{2}^{+} sale $\frac12$, y ese ion existe.`,
'Más orden significa enlace más corto y más fuerte. A diferencia de Lewis, admite valores como uno y medio.']}],
intermedio:[
{t:'De B_{2} a F_{2}',p:[
r`Los $2p$ dan un $\sigma$ (los que se miran de frente) y dos $\pi$ (los paralelos), con sus antienlazantes. Hasta el nitrógeno, el orden de energía es $\sigma_{2s}$, $\sigma^*_{2s}$, $\pi_{2p}$, $\sigma_{2p}$, $\pi^*_{2p}$, $\sigma^*_{2p}$. En el oxígeno y el flúor, $\sigma_{2p}$ baja por debajo de $\pi_{2p}$.`,
{tabla:{cab:['Molécula','Electrones de valencia','Orden','Longitud (pm)','Energía (kJ/mol)','Magnetismo'],filas:[['B_{2}','6','1','159','290','para'],['C_{2}','8','2','124','600','dia'],['N_{2}','10','3','110','946','dia'],['O_{2}','12','2','121','498','para'],['F_{2}','14','1','141','159','dia']]}},
r`En el O_{2}, los dos últimos electrones van a los dos $\pi^*$, uno en cada uno y con el mismo espín. Tiene orden $2$ y es **paramagnético**: un imán lo atrae. Una sustancia con todos los electrones emparejados es diamagnética y se repele muy débilmente.`]},
{t:'Quitar y poner electrones',p:[
r`Quitar un electrón antienlazante refuerza el enlace. El O_{2}^{+} tiene orden $2,5$ y mide $112\ud{pm}$, menos que el O_{2}. Añadir uno lo debilita: el superóxido, O_{2}^{−}, tiene $1,5$ y $135\ud{pm}$, y el peróxido, O_{2}^{2−}, $1$ y $149$. En el N_{2} ocurre al contrario, porque el último electrón es enlazante.`]},
{t:'Átomos distintos',p:[
r`Si los átomos son diferentes, sus orbitales no tienen la misma energía. El enlazante se parece más al del átomo **más electronegativo** y el antienlazante, al otro. En el HF, el par del enlace está sobre todo en el flúor.`,
r`En el CO, isoelectrónico con el N_{2}, el orden es $3$. El orbital ocupado más alto (**HOMO**) está sobre todo en el carbono, y el vacío más bajo (**LUMO**), también. Por eso se une por el carbono a los metales.`]}],
carrera:[
{t:'Las energías de dos orbitales que se combinan',p:[
r`Se escribe $\psi=c_1\phi_1+c_2\phi_2$ y se busca la mínima energía ([[F13.11]]). Con $\alpha$ la energía de un electrón en cada átomo, $\beta$ (negativa) la de interacción y $S$ el solapamiento:`,
{f:r`\begin{vmatrix}\alpha-E&\beta-ES\\\beta-ES&\alpha-E\end{vmatrix}=0\ \Rightarrow\ E_\pm=\frac{\alpha\pm\beta}{1\pm S}`},
r`Por culpa del $1-S$ del denominador, el antienlazante sube **más** de lo que baja el enlazante. Dos electrones arriba deshacen con creces lo que hacen dos abajo: así se entiende que las capas llenas se repelan.`,
r`Con átomos distintos y sin solapamiento, si $\Delta$ es la diferencia entre $\alpha_1$ y $\alpha_2$:`,
{f:r`E_\pm=\bar\alpha\mp\sqrt{\left(\frac\Delta2\right)^2+\beta^2}`},
r`Si $\Delta\gg|\beta|$, el efecto se reduce a $\frac{\beta^2}{\Delta}$. Solo interaccionan bien los orbitales de energía parecida, con simetría compatible y buen solapamiento.`]},
{t:'Por qué se invierten σ y π',p:[
r`El $\sigma_{2s}$ y el $\sigma_{2p}$ tienen la misma simetría y se repelen en energía: el de abajo baja y el de arriba sube. En el boro, el carbono y el nitrógeno, $2s$ y $2p$ están cerca, la mezcla es fuerte y $\sigma_{2p}$ sube por encima de $\pi_{2p}$. En el oxígeno y el flúor están lejos. La prueba es el B_{2}: es paramagnético, y solo puede serlo si sus dos últimos electrones están en los dos $\pi$.`,
r`Las letras $g$ y $u$ indican si la función conserva el signo o lo cambia al invertirla por el centro. El estado fundamental del oxígeno es $^3\Sigma_g^-$, un triplete. Las moléculas orgánicas son singletes, y la conservación del espín frena su reacción directa con él. Gracias a eso, un bosque no arde solo.`]},
{t:'Moléculas mayores',p:[
r`Con $N$ orbitales atómicos salen $N$ moleculares. En el agua, la fotoemisión da cuatro energías de valencia: $12,6$, $14,8$, $18,5$ y $32\ud{eV}$. Un dibujo con dos pares libres iguales y dos enlaces iguales daría dos. El par más alto es un $p$ puro perpendicular a la molécula.`,
r`La distancia entre HOMO y LUMO decide el color, la dureza química y buena parte de la reactividad. La idea de Fukui, premio Nobel de 1981, es que una reacción empieza donde el HOMO de una molécula se solapa con el LUMO de la otra. Los métodos de cálculo están en [[Q06.11]].`]}]},
formulas:[
{n:'Orden de enlace',f:r`OE=\frac{n-n^*}{2}`,d:'Electrones enlazantes menos antienlazantes, entre dos.'},
{n:'Dos orbitales iguales',f:r`E_\pm=\frac{\alpha\pm\beta}{1\pm S}`,d:r`$\beta<0$, así que el signo más es el enlazante.`},
{n:'Dos orbitales distintos',f:r`E=\bar\alpha\pm\sqrt{\left(\tfrac\Delta2\right)^2+\beta^2}`,d:r`$\bar\alpha$ es la media y $\Delta$, la diferencia. Se desprecia $S$.`},
{n:'Momento magnético de espín',f:r`\mu=\sqrt{n(n+2)}\,\mu_B`,d:r`$n$ es el número de electrones desapareados.`}],
ejemplo:{t:'El óxido nítrico',p:[
r`El NO, mensajero que dilata las arterias, tiene once electrones de valencia. Calcula su orden de enlace y el del NO^{+}. ¿Cuál es más corto?`,
{pasos:[
['Llenar',r`$\sigma_{2s}^2\,\sigma_{2s}^{*2}\,\pi_{2p}^4\,\sigma_{2p}^2\,\pi_{2p}^{*1}$.`],
['Orden del NO',r`Enlazantes $2+4+2=8$; antienlazantes $2+1=3$. $\frac{8-3}{2}=2,5$.`],
['Orden del NO^{+}',r`Se va el electrón $\pi^*$: $\frac{8-2}{2}=3$.`]]}],
fin:[r`El NO^{+} es más corto: $106\ud{pm}$ frente a $115$. Como pierde un electrón antienlazante, el NO se ioniza con facilidad ($9,3\ud{eV}$, frente a $15,6$ del N_{2}).`],
comprueba:[['(8-3)/2',2.5,''],['(8-2)/2',3,'']]},
ejercicios:[
{nivel:'base',p:'¿Qué orden de enlace tiene el H_{2}^{+}, con un solo electrón?',calc:'(1-0)/2',r:.5,u:'',pista:'El electrón está en el enlazante.',sol:r`$\frac{1-0}{2}=0,5$. Existe y mide $106\ud{pm}$, más que los $74$ del H_{2}.`},
{nivel:'base',p:'¿Cuántos orbitales moleculares se forman con los 1s, 2s y 2p de dos átomos de nitrógeno?',calc:'2*(1+1+3)',r:10,u:'',pista:'Tantos como atómicos.',sol:r`Cinco por átomo: $2\cdot5=10$.`},
{nivel:'intermedio',p:'Calcula el orden de enlace del O_{2}^{−}.',calc:'(8-5)/2',r:1.5,u:'',pista:'Trece electrones de valencia, tres de ellos en π*.',sol:r`Enlazantes $8$; antienlazantes $2+3=5$. $\frac{8-5}{2}=1,5$.`},
{nivel:'intermedio',p:'¿Cuál es el momento magnético de espín del O_{2}, en magnetones de Bohr?',calc:'sqrt(2*(2+2))',r:2.83,u:'',pista:r`$n=2$.`,sol:r`$\sqrt{2\cdot4}=2,83$. Se mide $2,8$.`},
{nivel:'carrera',p:r`Dos orbitales de energías $-10$ y $-14\ud{eV}$ interaccionan con $\beta=-3\ud{eV}$. ¿Qué energía tiene el enlazante, en eV? Desprecia el solapamiento.`,calc:'-12-sqrt(2^2+3^2)',r:-15.6,u:'',pista:r`$\bar\alpha=-12$ y $\frac\Delta2=2$.`,sol:r`$-12-\sqrt{4+9}=-15,6\ud{eV}$. Baja $1,6$ respecto al más estable de los dos.`},
{nivel:'carrera',p:r`Con $\alpha=0$, $\beta=-4\ud{eV}$ y $S=0,25$, ¿cuánto sube el antienlazante, en eV?`,calc:'4/(1-0.25)',r:5.33,u:'',pista:r`$E_-=\frac{\alpha-\beta}{1-S}$.`,sol:r`$\frac{4}{0,75}=5,33\ud{eV}$, mientras que el enlazante baja $\frac{4}{1,25}=3,2$.`}],
errores:[
['Pensar que los electrones antienlazantes no cuentan','Restan. Dos antienlazantes anulan a dos enlazantes.'],
['Usar el mismo orden de energías para todas las moléculas',r`Hasta el N_{2}, $\pi_{2p}$ va antes que $\sigma_{2p}$. En O_{2} y F_{2}, al revés.`],
['Creer que ionizar siempre debilita el enlace','Depende de qué electrón se quite. En O_{2} y NO lo refuerza.']],
test:[
['base','¿Qué tiene un orbital antienlazante entre los núcleos?',['Un nodo','Más densidad electrónica que nunca','Un protón'],0,'Es la resta de los dos orbitales.'],
['base','¿Por qué no existe la molécula He_{2}?',['Porque el helio no tiene electrones','Porque el orden de enlace es cero','Porque el helio es demasiado pesado para enlazarse'],1,'Dos enlazantes y dos antienlazantes.'],
['base','¿Qué orden de enlace tiene el N_{2}?',['Uno','Dos','Tres'],2,'Ocho enlazantes y dos antienlazantes.'],
['intermedio','¿Por qué es paramagnético el O_{2}?',[r`Porque tiene un electrón en cada $\pi^*$`,'Porque tiene un número impar de electrones','Porque contiene hierro en trazas'],0,'La regla de Hund los deja sin pareja.'],
['intermedio','¿Cuál es más corto?',['O_{2}^{−}','O_{2}','O_{2}^{+}'],2,'Orden 2,5.'],
['intermedio','En el HF, el orbital enlazante se parece más…',['al 1s del hidrógeno','al orbital 2p del flúor','a la media exacta de los dos'],1,'El flúor es más electronegativo.'],
['carrera','¿Qué demuestra que el B_{2} sea paramagnético?',[r`Que $\pi_{2p}$ está por debajo de $\sigma_{2p}$`,'Que el boro es un metal ferromagnético','Que su orden de enlace es cero'],0,r`Dos electrones en dos $\pi$ iguales.`],
['carrera','¿Por qué el antienlazante sube más de lo que baja el enlazante?',['Por la masa de los núcleos',r`Por el solapamiento $S$`,'Por el campo magnético'],1,r`El denominador es $1-S$ arriba y $1+S$ abajo.`],
['carrera','¿Cuándo interaccionan mejor dos orbitales?',['Cuando uno está lleno y otro tiene otra simetría','Cuando sus energías son muy distintas','Cuando se parecen en energía y se solapan bien'],2,r`Con $\Delta$ grande, el efecto cae como $\beta^2/\Delta$.`]],
resumen:['Los orbitales atómicos se combinan en orbitales de toda la molécula.','El orden de enlace es la mitad de enlazantes menos antienlazantes.','Predice el paramagnetismo del oxígeno y la fuerza del N_{2}.','HOMO y LUMO gobiernan el color y la reactividad.'],
fuentes:[['OpenStax · Química 2ed, 8.4 Teoría de los orbitales moleculares',OS+'8-4-teoria-de-los-orbitales-moleculares'],['Wikipedia · Teoría de los orbitales moleculares',wiki('Teoría de los orbitales moleculares')],['Wikipedia · Orden de enlace',wiki('Orden de enlace')]]
})

ampliar('Q03.08',{
minutos:50,
pregunta:'¿Por qué los seis enlaces del benceno miden lo mismo si se dibujan tres sencillos y tres dobles?',
clave:r`Porque ningún dibujo es la molécula. Los electrones $\pi$ no están en tres enlaces concretos: se reparten por todo el anillo. La **resonancia** lo expresa combinando varias estructuras de Lewis. Esa **deslocalización** rebaja la energía y da estabilidad.`,
objetivos:['Escribir las estructuras resonantes de una molécula.','Calcular órdenes de enlace medios.','Medir la estabilización por resonancia con entalpías.','Aplicar el método de Hückel a sistemas sencillos.'],
requiere:['Q03.03','Q03.06','Q03.07'],
abre:['Q10.04','Q10.07'],
matematicas:[
{t:'Media de varios dibujos',p:[
r`Si un enlace es doble en una estructura y sencillo en otras dos iguales, su orden medio es $\frac{2+1+1}{3}=1,33$.`]},
{nivel:'carrera',t:'Los ángulos de un polígono',p:[
r`En un anillo de $N$ átomos iguales, las energías son la proyección vertical de los vértices de un polígono regular de $N$ lados apoyado en un vértice. Por eso aparece $\cos\frac{2\pi k}{N}$.`]}],
niveles:{
base:[
{t:'Un híbrido, no un vaivén',p:[
r`El ozono se puede dibujar O=O–O u O–O=O. Si uno de los dos fuera real, un enlace mediría unos $121\ud{pm}$ y el otro, $148$. Se miden los dos iguales, de $128$. La molécula es una sola cosa intermedia, el **híbrido de resonancia**.`,
{figura:esquema({alto:190,titulo:'Las dos estructuras de Kekulé del benceno y su híbrido',piezas:[...[[100,0],[280,1]].flatMap(([x,d])=>[0,1,2,3,4,5].flatMap(i=>{const p=(k,R)=>[x+R*Math.sin(k*Math.PI/3),85-R*Math.cos(k*Math.PI/3)].map(v=>Math.round(v)),a=p(i,60),b=p(i+1,60),s=[['linea',...a,...b,{color:'var(--tinta)'}]];if(i%2===d)s.push(['linea',...p(i+.12,49),...p(i+.88,49),{color:'var(--c1)'}]);return s})),['flecha',175,85,212,85,''],['flecha',205,85,168,85,''],...[0,1,2,3,4,5].map(i=>{const p=k=>[460+60*Math.sin(k*Math.PI/3),85-60*Math.cos(k*Math.PI/3)].map(v=>Math.round(v));return ['linea',...p(i),...p(i+1),{color:'var(--tinta)'}]}),['circulo',460,85,34,{color:'var(--c1)'}],['texto',370,92,'='],['texto',190,175,'estructuras resonantes'],['texto',460,175,'híbrido']]}),pie:'La flecha de doble punta no es una reacción. Une dibujos de la misma molécula.'},
r`Una mula no es un caballo a ratos y un burro a ratos. El híbrido tampoco salta de un dibujo a otro.`]},
{t:'Reglas para dibujarlas',p:[
{lista:['Los núcleos no se mueven. Solo cambian de sitio pares libres y enlaces π.','El número de electrones y la carga total son los mismos.','Ningún átomo del segundo periodo pasa de ocho electrones.','Pesan más las que cumplen el octeto, tienen más enlaces y separan menos cargas.']},
r`En el carbonato, CO_{3}^{2−}, hay tres estructuras equivalentes. Cada C–O tiene orden $\frac43$ y cada oxígeno, una carga de $-\frac23$. Los tres miden $129\ud{pm}$, entre los $143$ de un sencillo y los $120$ de un doble.`]}],
intermedio:[
{t:'Cuánta energía se gana',p:[
r`Añadir hidrógeno a un doble enlace desprende calor. El ciclohexeno, con uno, da $-120\ud{kJ/mol}$. Tres dobles aislados darían $-360$. El benceno da solo $-208$. Está $152\ud{kJ/mol}$ más abajo de lo que correspondería a tres dobles enlaces. Es su **energía de resonancia**.`,
{tabla:{cab:['Compuesto','Hidrogenación (kJ/mol)','Esperado sin resonancia','Diferencia'],filas:[['Ciclohexeno','−120','−120','0'],['1,3-ciclohexadieno','−232','−240','8'],['Benceno','−208','−360','152']]}},
r`El benceno da **menos** calor al hidrogenarse que el dieno, aunque tiene más dobles enlaces. Por eso el benceno prefiere sustituir hidrógenos y conservar el anillo ([[Q10.07]]).`]},
{t:'Consecuencias en química',p:[
{lista:[r`**Acidez.** El ácido acético (pKa $4,8$) es mucho más ácido que el etanol ($16$): la carga del acetato se reparte entre dos oxígenos.`,r`**Forma.** El enlace peptídico C–N tiene un $40\ud{\%}$ de carácter doble. No gira y mantiene seis átomos en un plano ([[Q12.02]]).`,r`**Color.** Cuanto más larga es la cadena conjugada, menos energía hace falta para excitarla. El caroteno, con once dobles seguidos, absorbe el azul y se ve naranja.`]},
r`Para que haya deslocalización, los orbitales $p$ tienen que estar en átomos seguidos y ser paralelos. Si un grupo se gira $90°$, se corta.`]}],
carrera:[
{t:'El método de Hückel',p:[
r`Hückel simplificó en 1931 los orbitales moleculares de los sistemas $\pi$. Solo mira un $p$ por átomo, con energía $\alpha$, y una interacción $\beta<0$ entre vecinos. El solapamiento se desprecia. Para una cadena de $N$ átomos y para un anillo:`,
{f:r`E_k=\alpha+2\beta\cos\frac{k\pi}{N+1}\ \text{(cadena)}`},
{f:r`E_k=\alpha+2\beta\cos\frac{2\pi k}{N}\ \text{(anillo)}`},
{tabla:{cab:['Sistema','Energías, en unidades de β sobre α','Energía π','Deslocalización'],filas:[['Eteno','±1','2β','0'],['Butadieno','±1,618 y ±0,618','4,472β','0,472β'],['Ciclobutadieno','2, 0, 0, −2','4β','0'],['Benceno','2, 1, 1, −1, −1, −2','8β','2β']]}},
r`Con $2\beta$ para el benceno y $152\ud{kJ/mol}$ medidos, $|\beta|\approx75\ud{kJ/mol}$.`]},
{t:'La regla de 4n + 2',p:[
r`En un anillo, el nivel más bajo es único y los demás van por parejas. Se llenan capas completas con $2$, $6$, $10$… electrones: $4n+2$. Un anillo plano y conjugado que los tenga es **aromático**. Con $4n$ quedan dos electrones sueltos en una pareja de orbitales, y la molécula se deforma o pierde el plano. El ciclobutadieno es un rectángulo muy reactivo, y el ciclooctatetraeno se dobla como una bañera.`,
r`La regla vale también para iones. El anión ciclopentadienilo, C_{5}H_{5}^{−}, tiene seis electrones $\pi$, y por eso el ciclopentadieno es tan ácido (pKa $16$) para ser un hidrocarburo. Une al hierro en el ferroceno ([[Q09.11]]).`]},
{t:'Dos lenguajes para una sola molécula',p:[
r`La teoría del enlace de valencia mezcla estructuras. La de orbitales moleculares reparte los electrones desde el principio. Si se llevan hasta el final, dan lo mismo. En el benceno, los cálculos de enlace de valencia encuentran que las dos estructuras de Kekulé llevan la mayor parte del peso, y las tres de Dewar, con un enlace largo, una parte menor.`,
r`¿De verdad la deslocalización π es la que hace regular el hexágono? Varios trabajos sostienen que lo impone el esqueleto $\sigma$, y que los $\pi$ por sí solos preferirían alternar enlaces cortos y largos. La estabilidad no se discute. Lo que se discute es qué parte de los electrones fija la forma.`]}]},
formulas:[
{n:'Orden de enlace medio',f:r`\overline{OE}=\frac{\sum OE_i}{\text{número de estructuras equivalentes}}`,d:'Solo si todas pesan igual.'},
{n:'Energía de resonancia',f:r`E_{res}=|\Delta H_{\text{esperada}}|-|\Delta H_{\text{medida}}|`,d:'Comparando hidrogenaciones con dobles enlaces aislados.'},
{n:'Hückel, cadena de N átomos',f:r`E_k=\alpha+2\beta\cos\frac{k\pi}{N+1}`,d:r`$k=1,\dots,N$.`},
{n:'Hückel, anillo de N átomos',f:r`E_k=\alpha+2\beta\cos\frac{2\pi k}{N}`,d:r`$k=0,\pm1,\pm2\dots$ Aromático con $4n+2$ electrones.`}],
ejemplo:{t:'El butadieno con Hückel',p:[
r`Calcula las energías $\pi$ del butadieno, CH_{2}=CH–CH=CH_{2}, y su energía de deslocalización con $\beta=-75\ud{kJ/mol}$.`,
{pasos:[
['Niveles',r`$2\cos36°=1,618$ y $2\cos72°=0,618$, y los mismos con signo menos.`],
['Llenar con cuatro electrones',r`$2\cdot1,618+2\cdot0,618=4,472$.`],
['Comparar con dos etenos',r`$4,472-4=0,472$.`],
['En kJ/mol',r`$0,472\cdot75=35\ud{kJ/mol}$.`]]}],
fin:[r`Las hidrogenaciones reales dan unos $15\ud{kJ/mol}$, menos de la mitad. El valor de $\beta$ sacado del benceno exagera en las cadenas. Hückel acierta en las tendencias y en el orden de los niveles.`],
comprueba:[['2*(2*cos(36[°])+2*cos(72[°]))',4.472,''],['0.472*75[kJ/mol]',35.4,'kJ/mol']]},
ejercicios:[
{nivel:'base',p:'¿Qué orden de enlace medio tiene cada N–O en el nitrato, NO_{3}^{−}?',calc:'(2+1+1)/3',r:1.33,u:'',pista:'Tres estructuras equivalentes con un doble enlace.',sol:r`$\frac{2+1+1}{3}=1,33$.`},
{nivel:'base',p:'¿Y cada O–O del ozono?',calc:'(2+1)/2',r:1.5,u:'',pista:'Dos estructuras.',sol:r`$\frac{2+1}{2}=1,5$.`},
{nivel:'intermedio',p:r`El naftaleno, con cinco dobles enlaces, desprende $334\ud{kJ/mol}$ al hidrogenarse por completo. Con $-120$ por doble enlace, ¿qué energía de resonancia tiene?`,calc:'5*120[kJ/mol]-334[kJ/mol]',r:266,u:'kJ/mol',pista:'Compara con lo esperado.',sol:r`$600-334=266\ud{kJ/mol}$, menos del doble que el benceno: por anillo está algo menos estabilizado.`},
{nivel:'intermedio',p:'¿Cuántos electrones π tiene el furano, C_{4}H_{4}O? El oxígeno aporta uno de sus pares libres.',calc:'2*2+2',r:6,u:'',pista:'Dos dobles enlaces y un par.',sol:r`$4+2=6$: cumple $4n+2$ con $n=1$ y es aromático.`},
{nivel:'carrera',p:r`Con Hückel, ¿qué energía separa el HOMO del LUMO en el hexatrieno, una cadena de seis carbonos? Exprésala en unidades de $|\beta|$.`,calc:'4*cos(3*180[°]/7)',r:.89,u:'',pista:r`HOMO con $k=3$ y LUMO con $k=4$.`,sol:r`$2\cos\frac{3\pi}{7}=0,445$. El LUMO está en $-0,445$, y la separación es $0,89$. En el eteno era $2$.`},
{nivel:'carrera',p:r`¿Qué energía de deslocalización, en unidades de $|\beta|$, tiene el anión ciclopentadienilo? Toma como referencia dos dobles enlaces y un par libre de energía $\alpha$.`,calc:'2*2+4*2*cos(72[°])-4',r:2.47,u:'',pista:r`Niveles: $2$ y dos de $2\cos72°=0,618$.`,sol:r`$2\cdot2+4\cdot0,618=6,47$. Menos $4$: $2,47$. Es más que en el benceno, aunque las referencias no son las mismas.`}],
errores:[
['Pensar que la molécula salta de una estructura a otra','Hay una sola estructura, intermedia, y no cambia con el tiempo.'],
['Mover átomos al dibujar formas resonantes','Si se mueve un núcleo, es otro compuesto: un isómero.'],
['Aplicar 4n + 2 a cualquier anillo','Tiene que ser plano y con un orbital p en cada átomo.']],
test:[
['base','En el ozono, los dos enlaces son…',['uno corto y otro largo, que se turnan','iguales','los dos dobles'],1,'128 pm los dos.'],
['base','¿Qué cambia entre dos estructuras resonantes?',['La posición de los núcleos','El número de electrones','La colocación de pares libres y enlaces π'],2,'Los átomos no se mueven.'],
['base','¿Qué efecto tiene la deslocalización en la energía?',['La rebaja','La aumenta mucho','Ninguno, es solo un dibujo'],0,'Por eso el benceno es tan estable.'],
['intermedio','¿Por qué es más ácido el acético que el etanol?',['Porque su molécula es más pesada','Porque la carga del anión se reparte entre dos oxígenos','Porque tiene más hidrógenos'],1,'El acetato tiene dos estructuras equivalentes.'],
['intermedio','¿Por qué no gira el enlace peptídico?',['Porque tiene carácter parcial de doble enlace','Porque los aminoácidos son demasiado grandes','Porque es iónico'],0,'El par del nitrógeno se comparte con el C=O.'],
['intermedio','¿Qué pasa con la luz absorbida al alargar una cadena conjugada?',['Deja de absorber','Pasa a longitudes de onda más cortas','Pasa a longitudes de onda más largas'],2,'HOMO y LUMO se acercan.'],
['carrera','¿Cuál es aromático?',['Ciclobutadieno, con 4 electrones π','Ciclooctatetraeno, con 8 electrones π','Anión ciclopentadienilo, con 6'],2,'4n + 2 con n = 1.'],
['carrera',r`En el método de Hückel, $\beta$ representa…`,['la interacción entre átomos vecinos','la repulsión entre dos electrones de un mismo orbital','la masa del electrón'],0,'Es negativa.'],
['carrera','¿Qué forma tiene el ciclobutadieno?',['Un cuadrado perfecto','Un rectángulo','Un tetraedro'],1,'Alterna dos enlaces cortos y dos largos.']],
resumen:['Una molécula con varias estructuras de Lewis es un híbrido de todas.','Los enlaces tienen órdenes intermedios y longitudes iguales.','La estabilización se mide comparando hidrogenaciones.',r`Un anillo plano con $4n+2$ electrones $\pi$ es aromático.`],
fuentes:[['OpenStax · Química 2ed, 7.4 Cargas formales y resonancia',OS+'7-4-cargas-formales-y-resonancia'],['OpenStax · Química 2ed, 8.3 Enlaces múltiples',OS+'8-3-enlaces-multiples'],['Wikipedia · Resonancia (química)',wiki('Resonancia (química)')],['Wikipedia · Método Hückel',wiki('Método Hückel')]]
})

ampliar('Q03.09',{
minutos:50,
pregunta:'¿Por qué se puede estirar el cobre en un hilo y no se puede hacer lo mismo con un cristal de sal?',
clave:r`Porque en un metal los electrones de valencia no pertenecen a ninguna pareja de átomos: forman una nube común que mantiene unidos a los cationes. Si una capa resbala, la nube sigue ahí. La **teoría de bandas** precisa la idea y explica también por qué unos sólidos conducen y otros no.`,
objetivos:['Explicar las propiedades de los metales con electrones compartidos por todos.','Describir cómo se forman las bandas.','Distinguir conductor, semiconductor y aislante.','Relacionar la banda prohibida con el color y la conductividad.'],
requiere:['Q02.06','Q03.07'],
abre:['Q13.03'],
matematicas:[
{t:'De energía a color',p:[
r`Un fotón de energía $E$ tiene $\lambda=\frac{hc}{E}$. Con $E$ en eV, $\lambda=\frac{1240}{E}\ud{nm}$. El visible va de $1,65$ a $3,1\ud{eV}$.`]},
{nivel:'intermedio',t:'Exponenciales y temperatura',p:[
r`La fracción de electrones que salta un escalón $E_g$ es del orden de $e^{-E_g/2k_BT}$. A $300\ud{K}$, $k_BT=0,0259\ud{eV}$. Duplicar el escalón eleva al cuadrado un número ya pequeñísimo.`]}],
niveles:{
base:[
{t:'La nube de electrones',p:[
'Un átomo de sodio tiene un electrón de valencia y en el metal le rodean ocho vecinos. Con un solo electrón no puede formar ocho enlaces de pareja. Lo que hace es ponerlo en común. El metal es una red de cationes sumergida en electrones que se mueven por todo el sólido.',
{tabla:{cab:['Propiedad','Explicación'],filas:[['Conduce la electricidad','Los electrones se desplazan al aplicar un voltaje'],['Conduce el calor','Los mismos electrones transportan energía'],['Se dobla y se estira','Las capas resbalan sin que se rompa el enlace'],['Brilla','Los electrones responden a la luz visible y la devuelven'],['Es denso','Los átomos se empaquetan con 8 o 12 vecinos']]}}]},
{t:'No todos los metales son iguales',p:[
{tabla:{cab:['Metal','Electrones de enlace por átomo','Sublimación (kJ/mol)','Fusión (°C)'],filas:[['Sodio','1','107','98'],['Magnesio','2','147','650'],['Aluminio','3','330','660'],['Hierro','varios (s y d)','416','1538'],['Wolframio','6','849','3422']]}},
r`Cuantos más electrones se ponen en común, más fuerte es el enlace. El sodio se corta con un cuchillo. El wolframio, con seis, aguantaba al rojo blanco en las bombillas. El mercurio es líquido porque sus electrones $6s$ están muy sujetos por efectos relativistas ([[Q02.09]]).`]}],
intermedio:[
{t:'De los orbitales a las bandas',p:[
r`Dos átomos dan dos orbitales. Cuatro, cuatro. Con los $10^{22}$ átomos de un trozo de metal salen $10^{22}$ niveles, tan juntos que forman una **banda** continua. La anchura depende de cuánto se solapan los vecinos.`,
{figura:esquema({alto:230,titulo:'Bandas de un metal, un semiconductor y un aislante',piezas:[['trazo','M60 110h110v80h-110z',{color:'var(--c1)',relleno:'var(--c1)'}],['trazo','M60 40h110v70h-110z',{color:'var(--c1)'}],['texto',115,215,'metal'],['trazo','M230 130h110v60h-110z',{color:'var(--c1)',relleno:'var(--c1)'}],['trazo','M230 40h110v65h-110z',{color:'var(--c1)'}],['texto',285,122,'1,1 eV'],['texto',285,215,'silicio'],['trazo','M400 150h110v40h-110z',{color:'var(--c1)',relleno:'var(--c1)'}],['trazo','M400 40h110v30h-110z',{color:'var(--c1)'}],['texto',455,115,'5,5 eV'],['texto',455,215,'diamante']]}),pie:'Relleno: niveles ocupados. En el metal hay niveles vacíos justo encima. En los otros hay que saltar la banda prohibida.'},
{lista:['**Metal**: la banda está a medio llenar o se solapa con otra vacía. Cualquier empujón mueve electrones.','**Aislante**: la banda de valencia está llena y la de conducción, muy arriba.','**Semiconductor**: el salto es pequeño y la agitación térmica sube algunos electrones.']}]},
{t:'La banda prohibida en la práctica',p:[
{tabla:{cab:['Sólido','Banda prohibida (eV)','Límite de absorción (nm)','Aspecto'],filas:[['Germanio','0,67','1850','Gris metálico'],['Silicio','1,12','1107','Gris metálico'],['CdS','2,42','512','Amarillo'],['GaN','3,4','365','Transparente'],['Diamante','5,5','225','Transparente']]}},
r`Un sólido absorbe los fotones con más energía que su banda prohibida. Si es mayor de $3,1\ud{eV}$, la luz visible pasa. Si es de $2,4$, absorbe el azul y se ve amarillo. Al revés, un electrón que baja emite luz de esa energía: es un LED ([[F14.07]]).`,
r`Al calentar un metal, conduce **peor**, porque la red vibra más y desvía a los electrones. Un semiconductor conduce **mejor**, porque sube más electrones a la banda vacía. Es la prueba de laboratorio para distinguirlos.`]}],
carrera:[
{t:'La cadena de átomos',p:[
r`Con el modelo de Hückel ([[Q03.08]]) para un anillo enorme, el índice $k$ pasa a ser continuo. Si $a$ es la distancia entre átomos:`,
{f:r`E(k)=\alpha+2\beta\cos(ka)`},
r`La banda va de $\alpha+2\beta$ a $\alpha-2\beta$: su anchura es $4|\beta|$. Abajo, todos los orbitales están en fase y no hay nodos. Arriba, cada átomo tiene el signo contrario al de sus vecinos. En la mitad, donde queda la frontera si hay un electrón por átomo, el enlace neto por átomo es máximo. Por eso los metales de transición del centro, con la banda $d$ a medias, son los de mayor punto de fusión.`]},
{t:'La cadena que se deforma sola',p:[
r`Una cadena con un electrón por átomo debería ser metálica. Pero si los átomos se acercan por parejas, se abre un hueco justo en la frontera entre lo lleno y lo vacío, y los niveles ocupados bajan. Es la **distorsión de Peierls**. El poliacetileno alterna enlaces cortos y largos y es un semiconductor de $1,5\ud{eV}$. Al doparlo con yodo su conductividad sube millones de veces. Heeger, MacDiarmid y Shirakawa recibieron por eso el Nobel de Química del año 2000 ([[Q10.12]]).`,
r`El ciclobutadieno rectangular es el mismo efecto en pequeño.`]},
{t:'Cuánto dura un electrón sin chocar',p:[
r`En el modelo de Drude, $\sigma=\frac{ne^2\tau}{m}$. En el cobre, $n=8,49\cdot10^{28}\ud{m^{-3}}$ y $\sigma=5,96\cdot10^7\ud{\Omega^{-1}\,m^{-1}}$, lo que da $\tau=2,5\cdot10^{-14}\ud{s}$. Los electrones de la frontera van a $1,6\cdot10^6\ud{m/s}$ y recorren $39\ud{nm}$ entre choques: más de cien átomos. No tropiezan con los cationes, sino con sus vibraciones y con los defectos. La explicación necesita la mecánica cuántica ([[F14.05]] y [[F14.06]]).`,
r`La teoría de bandas también falla. El NiO debería ser un metal, con su banda $d$ incompleta, y es un aislante verde. La repulsión entre dos electrones en el mismo níquel cuesta más de lo que se gana al moverse. Es un **aislante de Mott**.`]}]},
formulas:[
{n:'Límite de absorción',f:r`\lambda=\frac{hc}{E_g}=\frac{1240\ud{eV\,nm}}{E_g}`,d:'Un sólido absorbe las longitudes de onda menores.'},
{n:'Portadores en un semiconductor',f:r`n_i\propto T^{3/2}e^{-E_g/2k_BT}`,d:'Crece muy deprisa con la temperatura.'},
{n:'Banda de una cadena',f:r`E(k)=\alpha+2\beta\cos(ka)`,d:r`Anchura $4|\beta|$.`},
{n:'Conductividad de Drude',f:r`\sigma=\frac{ne^2\tau}{m}`,d:r`$n$: electrones por volumen. $\tau$: tiempo medio entre choques.`}],
ejemplo:{t:'¿Cuánto mejora el silicio al calentarlo?',p:[
r`Estima cuántas veces aumenta el número de portadores del silicio puro ($E_g=1,12\ud{eV}$) al pasar de $300$ a $350\ud{K}$.`,
{pasos:[
['Energía entre dos',r`$\frac{E_g}{2k_B}=\frac{0,56\ud{eV}}{8,617\cdot10^{-5}\ud{eV/K}}=6499\ud{K}$.`],
['Exponencial',r`$e^{6499\left(\frac{1}{300}-\frac{1}{350}\right)}=e^{3,095}=22,1$.`],
['Factor de temperatura',r`$\left(\frac{350}{300}\right)^{3/2}=1,26$.`],
['Producto',r`$22,1\cdot1,26=27,8$.`]]}],
fin:[r`Unas $28$ veces más con $50$ grados. En el cobre, la conductividad baja un $16\ud{\%}$ en el mismo intervalo.`],
comprueba:[['0.56/8.617e-5',6499,''],['exp(6499*(1/300-1/350))*(350/300)^1.5',27.8,'']]},
ejercicios:[
{nivel:'base',p:'¿Qué longitud de onda máxima, en nm, absorbe el GaAs, con una banda prohibida de 1,42 eV?',calc:'6.626e-34[J*s]*2.998e8[m/s]/1.42[eV]',r:873,u:'nm',pista:r`$\lambda=\frac{1240}{E}$.`,sol:r`$\frac{1240}{1,42}=873\ud{nm}$, infrarrojo cercano. Es lo que emite el mando de la tele.`},
{nivel:'base',p:'Un LED azul emite a 465 nm. ¿Qué banda prohibida tiene su material, en eV?',calc:'6.626e-34[J*s]*2.998e8[m/s]/465[nm]',r:2.67,u:'eV',pista:'La misma fórmula, despejada.',sol:r`$\frac{1240}{465}=2,67\ud{eV}$: una mezcla de GaN e InN.`},
{nivel:'intermedio',p:r`La densidad del cobre es de $8,96\ud{g/cm^3}$ y su masa atómica, $63,55$. ¿Cuántos electrones libres hay por metro cúbico, en unidades de $10^{28}$, si cada átomo cede uno?`,calc:'8.96[g/cm^3]/63.55[g/mol]*6.022e23[1/mol]/1e28[1/m^3]',r:8.49,u:'',pista:'Es el número de átomos por metro cúbico.',sol:r`$\frac{8,96\cdot10^6}{63,55}\cdot6,022\cdot10^{23}=8,49\cdot10^{28}\ud{m^{-3}}$.`},
{nivel:'intermedio',p:r`¿Cuántas veces menor es $e^{-E_g/2k_BT}$ en el silicio ($1,12\ud{eV}$) que en el germanio ($0,67\ud{eV}$) a $300\ud{K}$?`,calc:'exp((1.12-0.67)/(2*0.02585))',r:6036,u:'',pista:r`Divide las dos exponenciales. $k_BT=0,02585\ud{eV}$.`,tol:.01,sol:r`$e^{0,45/0,0517}=e^{8,705}\approx6036$. Por eso los transistores de germanio se estropeaban con el calor.`},
{nivel:'carrera',p:r`Una cadena de átomos tiene $\beta=-0,9\ud{eV}$. ¿Qué anchura tiene su banda, en eV?`,calc:'4*0.9',r:3.6,u:'',pista:r`$4|\beta|$.`,sol:r`$4\cdot0,9=3,6\ud{eV}$.`},
{nivel:'carrera',p:r`Calcula el tiempo entre choques de los electrones de la plata, en unidades de $10^{-14}\ud{s}$. Datos: $\sigma=6,30\cdot10^7\ud{\Omega^{-1}m^{-1}}$ y $n=5,86\cdot10^{28}\ud{m^{-3}}$.`,calc:'9.109e-31[kg]*6.30e7[1/Ω/m]/(5.86e28[1/m^3]*(1.602e-19[C])^2)/1e-14[s]',r:3.82,u:'',pista:r`$\tau=\frac{m\sigma}{ne^2}$.`,sol:r`$\tau=\frac{9,109\cdot10^{-31}\cdot6,30\cdot10^7}{5,86\cdot10^{28}\cdot2,566\cdot10^{-38}}=3,82\cdot10^{-14}\ud{s}$.`}],
errores:[
['Pensar que en un aislante los electrones no se mueven','Se mueven, pero por cada uno que va hay otro que vuelve. En una banda llena, el balance es cero.'],
['Creer que todo conduce mejor al calentarlo','Los semiconductores sí. Los metales, peor.'],
['Tomar la nube de electrones por una explicación completa','No dice por qué el magnesio, con dos electrones, conduce. Hace falta que sus bandas se solapen.']],
test:[
['base','¿Por qué se deforma un metal sin romperse?',['Porque sus átomos son blandos','Porque la nube de electrones sigue uniendo las capas','Porque sus enlaces apuntan en direcciones fijas'],1,'El enlace no tiene dirección.'],
['base','¿Qué transporta la corriente en un metal?',['Los electrones','Los cationes','Los protones de los núcleos'],0,'Los cationes no se desplazan.'],
['base','¿Qué metal tendrá el enlace más fuerte?',['Sodio','Magnesio','Wolframio'],2,'Aporta seis electrones.'],
['intermedio','¿Qué tiene un aislante?',['Ningún electrón de valencia','Una banda prohibida grande','Una banda a medio llenar'],1,'El diamante, 5,5 eV.'],
['intermedio','Al calentar silicio puro, su resistencia…',['aumenta como en el cobre','no cambia','disminuye'],2,'Hay más electrones en la banda de conducción.'],
['intermedio','¿Por qué es amarillo el CdS?',['Porque absorbe el azul y el violeta','Porque emite luz amarilla por sí mismo todo el tiempo','Porque contiene azufre sin reaccionar'],0,'Su banda prohibida es de 2,42 eV.'],
['carrera','¿Qué anchura tiene la banda de una cadena?',[r`$\alpha$`,r`$|\beta|/2$, la mitad de la interacción`,r`$4|\beta|$`],2,r`De $\alpha+2\beta$ a $\alpha-2\beta$.`],
['carrera','¿Qué es la distorsión de Peierls?',['La vibración de la red a alta temperatura','El emparejamiento de los átomos de una cadena, que abre un hueco','La desviación de electrones por un imán'],1,'Convierte una cadena metálica en semiconductora.'],
['carrera','¿Por qué es aislante el NiO?',['Por la repulsión entre electrones en el mismo átomo','Porque tiene todas las bandas llenas','Porque el níquel no tiene electrones d'],0,'Es un aislante de Mott.']],
resumen:['En un metal los electrones de valencia son de todo el sólido.','Muchos orbitales atómicos forman una banda de niveles continuos.','La banda prohibida separa conductores, semiconductores y aislantes.','Los metales conducen peor al calentarse y los semiconductores, mejor.'],
fuentes:[['OpenStax · Química 2ed, 8.4 Teoría de los orbitales moleculares',OS+'8-4-teoria-de-los-orbitales-moleculares'],['OpenStax · Química 2ed, 10.5 El estado sólido de la materia',OS+'10-5-el-estado-solido-de-la-materia'],['Wikipedia · Enlace metálico',wiki('Enlace metálico')],['Wikipedia · Teoría de bandas',wiki('Teoría de bandas')]]
})

ampliar('Q03.10',{
minutos:50,
pregunta:'¿Por qué hierve el agua a 100 °C si el H_{2}S, que pesa casi el doble, hierve a −60 °C?',
clave:r`Porque hervir no rompe enlaces dentro de la molécula: separa unas moléculas de otras. Lo que las sujeta son **fuerzas intermoleculares**, entre diez y cien veces más débiles que un enlace. En el agua actúa la más fuerte de las corrientes, el **enlace de hidrógeno**.`,
objetivos:['Identificar las fuerzas que actúan entre dos moléculas.','Ordenar sustancias por punto de ebullición.','Reconocer cuándo hay enlace de hidrógeno.','Usar el potencial de Lennard-Jones y la fórmula de London.'],
requiere:['Q03.05'],
abre:['Q04.01','Q04.04','Q04.08','B01.01'],
matematicas:[
{t:'Potencias grandes',p:[
r`Si una energía cae con $\frac{1}{r^6}$, al duplicar la distancia se divide entre $2^6=64$. Entre iones cae con $\frac1r$: solo entre $2$. Unas fuerzas llegan lejos y otras se notan casi al contacto.`]}],
niveles:{
base:[
{t:'Las fuerzas y su tamaño',p:[
{tabla:{cab:['Fuerza','Entre qué','Energía típica (kJ/mol)','Ejemplo'],filas:[['Dispersión (London)','Todas las moléculas','0,1 a 40','Argón, aceite'],['Dipolo-dipolo','Moléculas polares','1 a 5','Acetona, HCl'],['Enlace de hidrógeno','H unido a N, O o F con un par libre vecino','10 a 40','Agua, ADN'],['Ion-dipolo','Iones y moléculas polares','40 a 600','Sal disuelta'],['*Enlace covalente*','*Átomos*','*150 a 950*','*Para comparar*']]}},
r`La **dispersión** existe siempre. Los electrones se mueven y en cada instante hay algo más de carga a un lado. Ese dipolo pasajero induce otro en la molécula vecina, y se atraen. Cuantos más electrones y más superficie de contacto, más fuerte es. Por eso el flúor es un gas; el bromo, un líquido, y el yodo, un sólido.`]},
{t:'El enlace de hidrógeno',p:[
r`Cuando el hidrógeno está unido a N, O o F queda casi desnudo, con una carga positiva muy concentrada, y se acerca a un par libre de otra molécula. En el agua esa unión vale unos $20\ud{kJ/mol}$ y mide $180\ud{pm}$, frente a los $96$ del enlace O–H.`,
{figura:grafica({x:[1.8,5.2],y:[-180,120],ejeX:'periodo',ejeY:'ebullición (°C)',titulo:'Puntos de ebullición de los hidruros',series:[{puntos:[[2,100],[3,-60],[4,-41],[5,-2]],nombre:'grupo 16'},{puntos:[[2,20],[3,-85],[4,-67],[5,-35]],nombre:'grupo 17'},{puntos:[[2,-33],[3,-88],[4,-62],[5,-17]],nombre:'grupo 15'},{puntos:[[2,-161],[3,-112],[4,-88],[5,-52]],nombre:'grupo 14'}],marcas:[{x:2,y:100,texto:'H_{2}O'},{x:2,y:20,texto:'HF'},{x:2,y:-33,texto:'NH_{3}'},{x:2,y:-161,texto:'CH_{4}'}]}),pie:'En el grupo 14 sube con la masa, por la dispersión. En los otros, el primero se sale: hay enlaces de hidrógeno.'},
'Sin ellos, el agua herviría a unos −80 °C y no habría océanos.']}],
intermedio:[
{t:'Ordenar puntos de ebullición',p:[
{pasos:[['¿Hay iones?','Los sólidos iónicos van arriba del todo.'],['¿Hay enlaces de hidrógeno?','Suben mucho la ebullición de moléculas pequeñas.'],['Compara el tamaño','Con masas muy distintas, manda la dispersión.'],['Compara la forma','A igual masa, la molécula alargada se toca más.'],['Mira la polaridad','Decide entre moléculas de tamaño parecido.']]},
{tabla:{cab:['Sustancia','Masa molar','Fuerzas además de la dispersión','Ebullición (°C)'],filas:[['Propano','44','ninguna','−42'],['Dimetil éter','46','dipolos','−24'],['Etanol','46','enlace de hidrógeno','78'],['Pentano','72','ninguna','36'],['2,2-dimetilpropano','72','ninguna, casi esférica','9,5']]}},
r`El HI hierve más alto que el HCl, aunque es menos polar. La dispersión suele ganar a los dipolos: en el HCl supone más del $80\ud{\%}$ de la atracción.`]},
{t:'El hielo, una estructura abierta',p:[
r`En el hielo, cada agua forma cuatro enlaces de hidrógeno en tetraedro. Es una red con huecos. Al fundirse se rompe una parte y las moléculas se acercan. El agua líquida es un $9\ud{\%}$ más densa que el hielo, y por eso flota y los lagos se congelan desde arriba.`,
r`Vaporizar agua cuesta $40,7\ud{kJ/mol}$, una de las cifras más altas para una molécula tan pequeña. Así refrigera el sudor. El enlace de hidrógeno tiene además **dirección**: funciona mejor en línea recta. De esa puntería dependen la doble hélice del ADN y la forma de las proteínas ([[B01.09]]).`]}],
carrera:[
{t:'El potencial de Lennard-Jones',p:[
r`Junta la atracción de dispersión con una repulsión de contacto:`,
{f:r`E(r)=4\varepsilon\left[\left(\frac\sigma r\right)^{12}-\left(\frac\sigma r\right)^{6}\right]`},
r`$\varepsilon$ es la profundidad del pozo y $\sigma$, la distancia donde la energía vale cero. El mínimo está en $r_m=2^{1/6}\sigma=1,122\sigma$. Para el argón, $\varepsilon=0,996\ud{kJ/mol}$ y $\sigma=340\ud{pm}$. El exponente $6$ tiene base teórica. El $12$ se eligió por comodidad: es el cuadrado del otro. Millones de átomos se simulan hoy con esta fórmula ([[Q06.11]]).`]},
{t:'De dónde sale el exponente 6',p:[
r`Un dipolo crea un campo que cae con $\frac{1}{r^3}$. Ese campo induce en el vecino otro dipolo proporcional, y la energía va como el campo al cuadrado: $\frac{1}{r^6}$. London lo calculó en 1930 con perturbaciones de segundo orden:`,
{f:r`E=-\frac32\frac{I_1I_2}{I_1+I_2}\frac{\alpha_1'\alpha_2'}{r^6}`},
r`$I$ es la energía de ionización y $\alpha'$, el volumen de polarizabilidad. Con el argón ($\alpha'=1,64$ Å³, $I=15,8\ud{eV}$) a $380\ud{pm}$ salen $-1,0\ud{kJ/mol}$, muy cerca de lo medido.`,
r`Entre dipolos permanentes que giran en un gas, el promedio térmico cae igual, con $\frac{1}{r^6}$, y es inversamente proporcional a la temperatura. Es la interacción de Keesom:`,
{f:r`E=-\frac{2}{3k_BT}\left(\frac{\mu_1\mu_2}{4\pi\varepsilon_0}\right)^2\frac{1}{r^6}`},
r`La suma de Keesom, Debye (dipolo con inducido) y London son las **fuerzas de Van der Waals**. A más de unas decenas de nanómetros, la luz tarda en ir y volver y la dispersión cae más deprisa, con $\frac{1}{r^7}$.`]},
{t:'Débiles, pero muchas',p:[
r`Entre dos superficies planas, sumar por todos los átomos da una presión $\frac{A}{6\pi D^3}$, con $A$ del orden de $10^{-19}\ud{J}$. A $0,3\ud{nm}$ son $2\cdot10^8\ud{Pa}$. Una salamanquesa camina por el techo con eso: millones de pelos microscópicos que tocan de verdad la pared.`,
r`El enlace de hidrógeno no es solo eléctrico. En el agua, los cálculos atribuyen la mayor parte a la atracción entre cargas y una parte a la cesión de densidad del par libre al $\sigma^*$ del enlace O–H. Este se alarga y vibra a menor frecuencia, y por eso la banda O–H del alcohol líquido aparece ancha y desplazada en el infrarrojo ([[Q11.05]]). En el ion HF_{2}^{−}, el hidrógeno queda justo en medio, con $160\ud{kJ/mol}$: ya es un enlace de verdad.`]}]},
formulas:[
{n:'Lennard-Jones',f:r`E(r)=4\varepsilon\left[\left(\frac\sigma r\right)^{12}-\left(\frac\sigma r\right)^{6}\right]`,d:r`Mínimo de profundidad $\varepsilon$ en $r_m=2^{1/6}\sigma$.`},
{n:'Dispersión de London',f:r`E=-\frac32\frac{I_1I_2}{I_1+I_2}\frac{\alpha_1'\alpha_2'}{r^6}`,d:'Crece con la polarizabilidad, es decir, con el tamaño de la nube.'},
{n:'Dipolos que giran (Keesom)',f:r`E=-\frac{2}{3k_BT}\left(\frac{\mu_1\mu_2}{4\pi\varepsilon_0}\right)^2\frac{1}{r^6}`,d:'Se debilita al calentar.'},
{n:'Dos superficies planas',f:r`p=\frac{A}{6\pi D^3}`,d:r`$A$ es la constante de Hamaker, de unos $10^{-19}\ud{J}$.`}],
ejemplo:{t:'¿Cuántos enlaces de hidrógeno se rompen al hervir agua?',p:[
r`Cada molécula del hielo participa en cuatro enlaces de hidrógeno. Sublimar hielo cuesta $51\ud{kJ/mol}$ y fundirlo, $6,0$. Si toda la sublimación se debe a esos enlaces, ¿cuánto vale cada uno y qué fracción se rompe al fundir?`,
{pasos:[
['Enlaces por molécula',r`Cada enlace se comparte entre dos: $\frac42=2$.`],
['Energía de cada uno',r`$\frac{51}{2}=25,5\ud{kJ/mol}$.`],
['Fracción rota al fundir',r`$\frac{6,0}{51}=0,12$.`]]}],
fin:[r`Al fundir se rompe cerca del $12\ud{\%}$. El líquido conserva la mayoría, y por eso hervirlo cuesta tanto. El valor real por enlace es algo menor, de unos $20$ a $23$, porque también hay dispersión.`],
comprueba:[['51[kJ/mol]/2',25.5,'kJ/mol'],['6.0/51',.118,'']]},
ejercicios:[
{nivel:'base',p:r`La dispersión cae con $\frac{1}{r^6}$. Si la distancia se triplica, ¿entre cuánto se divide la energía?`,calc:'3^6',r:729,u:'',pista:'Tres elevado a seis.',sol:r`$3^6=729$.`},
{nivel:'base',p:r`Un enlace de hidrógeno vale $20\ud{kJ/mol}$ y el O–H, $464$. ¿Cuántas veces es más fuerte el segundo?`,calc:'464[kJ/mol]/20[kJ/mol]',r:23.2,u:'',pista:'Divide.',sol:r`$\frac{464}{20}=23,2$. Hervir el agua no la descompone.`},
{nivel:'intermedio',p:r`Una doble hélice corta tiene $4$ pares AT (dos enlaces de hidrógeno) y $6$ pares GC (tres). ¿Cuántos enlaces de hidrógeno unen las hebras?`,calc:'4*2+6*3',r:26,u:'',pista:'Suma los dos tipos.',sol:r`$4\cdot2+6\cdot3=26$.`},
{nivel:'intermedio',p:r`Para vaporizar $1\ud{L}$ de sudor hacen falta $40,7\ud{kJ/mol}$. ¿Cuánta energía es, en kJ? Toma $1000\ud{g}$ de agua.`,calc:'1000[g]/18.015[g/mol]*40.7[kJ/mol]',r:2259,u:'kJ',pista:r`$55,5\ud{mol}$.`,sol:r`$\frac{1000}{18,015}\cdot40,7=2259\ud{kJ}$, unas $540\ud{kcal}$: casi una hora de carrera.`},
{nivel:'carrera',p:r`¿A qué distancia está el mínimo de energía entre dos átomos de argón, con $\sigma=340\ud{pm}$?`,calc:'340[pm]*2^(1/6)',r:381.6,u:'pm',pista:r`$2^{1/6}\sigma$.`,sol:r`$1,1225\cdot340=381,6\ud{pm}$. En el cristal de argón los vecinos están a $376$.`},
{nivel:'carrera',p:r`Calcula con la fórmula de London la energía entre dos átomos de argón a $380\ud{pm}$, en kJ/mol y en valor absoluto. Datos: $\alpha'=1,64\cdot10^{-30}\ud{m^3}$ e $I=15,8\ud{eV}$.`,calc:'6.022e23[1/mol]*0.75*15.8[eV]*(1.64e-30[m^3])^2/(380[pm])^6',r:1.02,u:'kJ/mol',pista:r`Con átomos iguales, $\frac32\frac{I^2}{2I}=\frac34I$.`,sol:r`$\frac34\cdot15,8\cdot\frac{1,64^2}{3,80^6}=0,0106\ud{eV}$, que son $1,02\ud{kJ/mol}$.`}],
errores:[
['Decir que al hervir el agua se rompen sus enlaces O–H','Se separan moléculas enteras. El vapor sigue siendo H_{2}O.'],
['Llamar enlace de hidrógeno al O–H del agua','Es el que une el hidrógeno de una molécula con el oxígeno de **otra**, o con otra parte de una molécula grande.'],
['Olvidar la dispersión en moléculas polares','Existe siempre y a menudo es la mayor.']],
test:[
['base','¿Qué fuerza actúa entre todas las moléculas?',['La dispersión','El enlace de hidrógeno','La atracción ion-dipolo'],0,'Hasta entre átomos de gas noble.'],
['base','¿Cuál forma enlaces de hidrógeno consigo misma?',['CH_{4}','CHCl_{3}, que es polar','CH_{3}OH'],2,'Tiene un H unido a O.'],
['base','¿Por qué es sólido el yodo y gas el flúor?',['Porque el yodo forma iones','Porque la nube del yodo es mayor y se deforma más','Porque el flúor es más electronegativo y se repele a sí mismo'],1,'Más electrones, más dispersión.'],
['intermedio','¿Cuál hierve a mayor temperatura?',['Butano, con 58 g/mol y apolar','Propanona, con 58 g/mol y polar','1-propanol, con 60 g/mol'],2,'97 °C, por el enlace de hidrógeno.'],
['intermedio','¿Por qué flota el hielo?',['Porque su red de enlaces de hidrógeno tiene huecos','Porque atrapa aire al congelarse','Porque sus moléculas pesan menos'],0,'Es un 9 % menos denso.'],
['intermedio','El pentano hierve antes que el 2,2-dimetilpropano. ¿Verdadero?',['Sí, porque es más ligero','No, porque la forma alargada tiene más contacto','No, porque es más polar que su isómero'],1,'36 °C frente a 9,5 °C.'],
['carrera',r`En el potencial de Lennard-Jones, $\varepsilon$ es…`,['la distancia de contacto entre las dos moléculas','la profundidad del pozo','la carga'],1,r`Está en $r=2^{1/6}\sigma$.`],
['carrera','¿Qué interacción se debilita al calentar?',['La de London entre átomos de gas noble','La repulsión entre capas llenas','La de Keesom, entre dipolos que giran'],2,r`Es proporcional a $1/T$.`],
['carrera','¿Qué revela el infrarrojo de un O–H con enlace de hidrógeno?',['Una banda ancha a menor frecuencia','Que desaparece la banda O–H','Una banda más estrecha y a mayor frecuencia'],0,'El enlace O–H se debilita un poco.']],
resumen:['Las fuerzas intermoleculares deciden la fusión, la ebullición y la solubilidad.','La dispersión existe siempre y crece con el tamaño.','El enlace de hidrógeno necesita H unido a N, O o F y un par libre.',r`Las fuerzas de Van der Waals entre moléculas que giran caen con $\frac{1}{r^6}$.`],
fuentes:[['OpenStax · Química 2ed, 10.1 Fuerzas intermoleculares',OS+'10-1-fuerzas-intermoleculares'],['Wikipedia · Enlace de hidrógeno',wiki('Enlace de hidrógeno')],['Wikipedia · Potencial de Lennard-Jones',wiki('Potencial de Lennard-Jones')]]
})
