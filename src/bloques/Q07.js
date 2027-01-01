// Bloque Q07 · Equilibrio, ácidos y bases
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))

ampliar('Q07.01',{
minutos:50,
pregunta:'Si una reacción se puede dar la vuelta, ¿dónde se para?',
clave:r`En realidad no se para. La ida y la vuelta siguen, pero llega un momento en que van al **mismo ritmo** y las cantidades dejan de cambiar. En ese punto, un cociente entre productos y reactivos vale siempre lo mismo a una temperatura dada: la **constante de equilibrio**. Da igual cómo se empiece.`,
objetivos:['Describir el equilibrio como algo dinámico.','Escribir la constante de cualquier reacción.','Relacionar Kc y Kp y combinar constantes.','Calcular una composición de equilibrio.'],
requiere:['Q05.05','Q06.04'],
abre:['Q07.02','Q07.03','Q07.06','Q13.08'],
matematicas:[
{t:'Ecuación de segundo grado',p:[
r`$ax^2+bx+c=0$ tiene $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$. De las dos soluciones solo una tiene sentido químico: la que no deja ninguna cantidad negativa. La otra se descarta sin remordimientos.`]},
{t:'Despreciar una x',p:[
r`Si $\frac{x^2}{0,50-x}=10^{-6}$, $x$ será muy pequeña y $0,50-x\approx0,50$. Sale $x=7,1\cdot10^{-4}$, un $0,14\ud{\%}$ de $0,50$. La trampa es legítima si después se comprueba que es menor del $5\ud{\%}$.`]}],
niveles:{
base:[
{t:'Dos puertas y el mismo tráfico',p:[
r`En una tienda entran diez personas por minuto y salen otras diez. Dentro siempre hay las mismas, pero no son las mismas personas. Un equilibrio químico es igual: el N_{2}O_{4}, incoloro, se parte en dos NO_{2} marrones, y los NO_{2} vuelven a juntarse. El color deja de cambiar cuando los dos procesos se igualan.`,
{f:r`N_2O_4\rightleftharpoons2NO_2`},
r`Se demostró con átomos marcados: al meter un poco de yodo radiactivo en un equilibrio ya parado, la radiactividad aparece en el otro lado. Algo se mueve.`,
r`Dos condiciones hacen falta para verlo: que no entre ni salga materia y que la temperatura no cambie. Un vaso de agua abierto nunca llega al equilibrio con su vapor, porque el vapor se escapa. Con una tapa, sí: a partir de cierto momento el nivel deja de bajar, aunque las moléculas siguen saliendo y entrando.`]},
{t:'La constante',p:[
r`Para $aA+bB\rightleftharpoons cC+dD$:`,
{f:r`K_c=\frac{[C]^c[D]^d}{[A]^a[B]^b}`},
r`Productos arriba, reactivos abajo, cada uno elevado a su coeficiente. Los sólidos y los líquidos puros no se ponen, porque su actividad es $1$ ([[Q06.03]]). El agua, si es el disolvente, tampoco.`,
{tabla:{cab:['K','Qué hay en el equilibrio'],filas:[['Mucho mayor que 1, como 10¹⁰','Casi todo productos'],['Cerca de 1','Mezcla de todo'],['Mucho menor que 1, como 10⁻¹⁰','Casi todo reactivos']]}},
r`$K$ no dice nada de la rapidez. El hidrógeno con el oxígeno tiene $K\approx10^{41}$ y aguanta sin reaccionar. Tampoco importa el punto de partida: con reactivos puros, con productos puros o con una mezcla se acaba cumpliendo el mismo cociente, aunque las cantidades finales sean distintas en cada caso. Lo que sí cambia todo es la temperatura: cada valor de $K$ vale para una sola, y conviene apuntarla siempre.`]}],
intermedio:[
{t:'Con presiones',p:[
r`En gases es cómodo usar presiones en bar. Como $p=cRT$:`,
{f:r`K_p=K_c(RT)^{\Delta n}`},
r`$\Delta n$ es la diferencia de moles de gas. Con $R=0,08314\ud{bar\,L/(mol\,K)}$. Si hay los mismos moles a los dos lados, las dos constantes coinciden.`]},
{t:'Hacer cuentas con constantes',p:[
{tabla:{cab:['Si la reacción…','La constante…'],filas:[['se invierte',r`pasa a $\frac1K$`],['se multiplica por n',r`se eleva: $K^n$`],['es suma de dos',r`es el producto: $K_1K_2$`]]}},
r`Compárese con la entalpía, que se suma ([[Q06.01]]). La diferencia viene de que $K$ es la exponencial de una energía. Por eso una constante sin su ecuación escrita al lado no significa nada: $K=100$ para una puede ser $10$ para la misma con los coeficientes a la mitad.`]},
{t:'La tabla de tres filas',p:[
r`Se ponen $1,00\ud{mol/L}$ de H_{2} y otro de I_{2} a $430$ °C, donde $K_c=54$ para H_{2} + I_{2} ⇌ $2$ HI:`,
{tabla:{cab:['','H_{2}','I_{2}','HI'],filas:[['Inicial','1,00','1,00','0'],['Cambio','−x','−x','+2x'],['Equilibrio','1,00 − x','1,00 − x','2x']]}},
r`$\frac{(2x)^2}{(1,00-x)^2}=54$. Se saca la raíz: $\frac{2x}{1,00-x}=7,35$, y $x=0,786$. Quedan $0,214\ud{M}$ de cada reactivo y $1,57\ud{M}$ de HI.`,
r`De los $2,00$ moles iniciales de reactivos se ha transformado un $78,6\ud{\%}$. El resultado se comprueba metiéndolo en la constante: $\frac{1,57^2}{0,214^2}=53,8$. Bien.`]}],
carrera:[
{t:'De la cinética al equilibrio',p:[
r`Para un paso elemental, $k_d[A][B]=k_i[C][D]$ y $K=\frac{k_d}{k_i}$. Si hay varios pasos, en el equilibrio **cada uno** está equilibrado con su inverso: es el principio de **balance detallado**, consecuencia de que las leyes microscópicas no distinguen el pasado del futuro. Entonces $K$ es el producto de los cocientes de todos los pasos, sea cual sea el mecanismo. Un catalizador multiplica $k_d$ y $k_i$ por lo mismo.`]},
{t:'El avance como única incógnita',p:[
r`Con gases conviene usar el **avance** $\xi$ y la presión total $P$. Para N_{2}O_{4} ⇌ $2$ NO_{2} con un mol inicial y grado de disociación $\alpha$ hay $1-\alpha$ y $2\alpha$ moles, en total $1+\alpha$:`,
{f:r`K_p=\frac{4\alpha^2}{1-\alpha^2}\,P\;\Rightarrow\;\alpha=\sqrt{\frac{K_p}{K_p+4P}}`},
{figura:grafica({x:[0,10],y:[0,1],ejeX:'presión total (bar)',ejeY:'grado de disociación',titulo:'Disociación del N₂O₄',series:[{f:P=>Math.sqrt(.148/(.148+4*P)),nombre:'25 °C, Kp = 0,148'},{f:P=>Math.sqrt(5.9/(5.9+4*P)),nombre:'80 °C, Kp ≈ 5,9'}],marcas:[{x:1,y:Math.sqrt(.148/4.148),texto:'19 %'}]}),pie:'Comprimir junta las moléculas; calentar las separa.'},
r`Midiendo la densidad del gas se obtiene $\alpha$ sin abrir el recipiente, porque la masa molar media es $\frac{92,0}{1+\alpha}$.`]},
{t:'La constante de verdad no tiene unidades',p:[
r`La constante **termodinámica** se define con actividades: $K=\prod a_i^{\nu_i}$. Al sustituirlas por concentraciones divididas entre $1\ud{M}$ o presiones entre $1\ud{bar}$, el número es el mismo que sin unidades. En gases a cientos de bares se usan fugacidades. En disoluciones salinas, coeficientes de actividad: la «constante» con concentraciones cambia con la sal que haya, y por eso las tablas serias indican la fuerza iónica.`]},
{t:'Muchas reacciones a la vez',p:[
r`En los humos de una caldera hay decenas de equilibrios simultáneos. Plantear una ecuación por reacción es inviable. Se hace al revés: se busca, con los átomos de cada elemento fijos, la composición que **minimiza la energía de Gibbs** total. No hay que saber qué reacciones ocurren, solo qué sustancias pueden existir. Es lo que hacen los programas de combustión y de geoquímica.`]}]},
formulas:[
{n:'Constante de equilibrio',f:r`K=\prod_i a_i^{\nu_i}`,d:r`$\nu$ positivo en productos y negativo en reactivos.`},
{n:'Presiones y concentraciones',f:r`K_p=K_c(RT)^{\Delta n}`,d:r`$R=0,08314\ud{bar\,L/(mol\,K)}$.`},
{n:'Relación con la cinética',f:r`K=\frac{k_{directa}}{k_{inversa}}`,d:'En un paso elemental.'},
{n:'Disociación A ⇌ 2B',f:r`K_p=\frac{4\alpha^2}{1-\alpha^2}P`,d:r`$\alpha$: fracción disociada. $P$: presión total.`}],
ejemplo:{t:'Un producto que se rompe',p:[
r`En un recipiente de $2,00\ud{L}$ a $250$ °C se meten $0,400\ud{mol}$ de PCl_{5}. Para PCl_{5} ⇌ PCl_{3} + Cl_{2}, $K_c=0,0415$. ¿Cuánto Cl_{2} hay en el equilibrio y qué parte se ha disociado?`,
{pasos:[
['Concentración inicial',r`$\frac{0,400}{2,00}=0,200\ud{M}$.`],
['Ecuación',r`$\frac{x^2}{0,200-x}=0,0415$, o sea, $x^2+0,0415x-0,00830=0$.`],
['Resolver',r`$x=\frac{-0,0415+\sqrt{0,00172+0,0332}}{2}=0,0727\ud{M}$.`],
['Interpretar',r`$0,145\ud{mol}$ de Cl_{2} y un $36,3\ud{\%}$ disociado.`]]}],
fin:[r`Aquí no se podía despreciar $x$: es la tercera parte del total. Comprobación: $\frac{0,0727^2}{0,1273}=0,0415$.`],
comprueba:[['(-0.0415+sqrt(0.0415^2+4*0.0415*0.200))/2',.0727,''],['100*(-0.0415+sqrt(0.0415^2+4*0.0415*0.200))/2/0.200',36.3,'']]},
ejercicios:[
{nivel:'base',p:r`En un equilibrio A + B ⇌ $2$ C hay $0,20$, $0,50$ y $1,0\ud{M}$. ¿Cuánto vale $K_c$?`,calc:'1.0^2/(0.20*0.50)',r:10,u:'',pista:'C va al cuadrado.',sol:r`$\frac{1,0}{0,10}=10$.`},
{nivel:'base',p:r`Si una reacción tiene $K=0,040$, ¿cuánto vale la de la inversa?`,calc:'1/0.040',r:25,u:'',pista:'Dale la vuelta.',sol:r`$\frac{1}{0,040}=25$.`},
{nivel:'intermedio',p:r`Para N_{2} + $3$ H_{2} ⇌ $2$ NH_{3} a $500\ud{K}$, $K_p=0,1$ (en bar). ¿Cuánto vale $K_c$?`,calc:'0.1*(0.08314*500)^2',r:172.8,u:'',pista:r`$\Delta n=-2$.`,sol:r`$K_c=K_p(RT)^2=0,1\cdot41,57^2=172,8$.`},
{nivel:'intermedio',p:r`En un litro se meten $0,50\ud{mol}$ de A. Para A ⇌ B, $K=4,0$. ¿Cuánto B hay al final, en moles?`,calc:'0.50*4.0/5.0',r:.4,u:'',pista:r`$\frac{x}{0,50-x}=4$.`,sol:r`$x=2,0-4x$, y $x=0,4\ud{mol}$.`},
{nivel:'carrera',p:r`A $25$ °C, $K_p=0,148$ para N_{2}O_{4} ⇌ $2$ NO_{2}. ¿Qué porcentaje se disocia a $0,10\ud{bar}$?`,calc:'100*sqrt(0.148/(0.148+4*0.10))',r:52,u:'',pista:r`$\alpha=\sqrt{\frac{K_p}{K_p+4P}}$.`,sol:r`$\sqrt{\frac{0,148}{0,548}}=0,52$: $52\ud{\%}$.`},
{nivel:'carrera',p:r`Una muestra de N_{2}O_{4} en equilibrio tiene una masa molar media de $77,3\ud{g/mol}$. ¿Qué porcentaje está disociado? ($92,0$ sin disociar.)`,calc:'100*(92.0/77.3-1)',r:19,u:'',tol:.01,pista:r`$\bar M=\frac{92,0}{1+\alpha}$.`,sol:r`$\alpha=\frac{92,0}{77,3}-1=0,19$: $19\ud{\%}$.`}],
errores:[
['Creer que en el equilibrio hay lo mismo de todo','Lo que se iguala son las velocidades, no las cantidades.'],
['Meter en K un sólido o el disolvente','Su actividad es uno.'],
['Usar concentraciones iniciales en la constante','Solo valen las del equilibrio.']],
test:[
['base','En el equilibrio, la reacción directa…',['se ha detenido','va al mismo ritmo que la inversa','va más deprisa'],1,'Es dinámico.'],
['base','Una constante de 10¹² indica que en el equilibrio predominan…',['los productos','los reactivos','los dos por igual'],0,'El numerador es enorme.'],
['base','¿Qué no aparece en la constante de CaCO_{3} ⇌ CaO + CO_{2}?',['El CO_{2}','Nada, aparecen los tres','Los dos sólidos'],2,'Queda solo la presión del gas.'],
['intermedio',r`Si se duplican los coeficientes, $K$ pasa a…`,[r`$2K$`,r`$K/2$`,r`$K^2$`],2,'Todos los exponentes se duplican.'],
['intermedio',r`$K_p$ y $K_c$ son iguales cuando…`,['no cambia el número de moles de gas','la temperatura es de 0 °C','la reacción es muy rápida'],0,r`$(RT)^0=1$.`],
['intermedio','Despreciar x frente a la concentración inicial vale si…',['K es muy grande','x sale menor de un 5 %','hay más productos que reactivos'],1,'Y hay que comprobarlo al final.'],
['carrera','El balance detallado dice que en el equilibrio…',['solo cuenta el paso lento','cada paso se equilibra con su inverso','todas las constantes valen uno'],1,'Vale para cualquier mecanismo.'],
['carrera','Al subir la presión, el N_{2}O_{4} se disocia…',['menos','más','igual'],0,'Aumenta la parte que va sin romper.'],
['carrera','¿Cómo se calcula un equilibrio con decenas de sustancias?',['Eligiendo la reacción más rápida','Con una ecuación de segundo grado por reacción','Minimizando la energía de Gibbs total'],2,'Con los elementos conservados.']],
resumen:['En el equilibrio, ida y vuelta van al mismo ritmo.','K es productos entre reactivos, elevados a sus coeficientes.','Al invertir, sumar o multiplicar reacciones, K se invierte, se multiplica o se eleva.','La tabla inicial, cambio y equilibrio resuelve casi todos los problemas.'],
fuentes:[['OpenStax · Química 2ed, 13.2 Constantes de equilibrio',OS+'13-2-constantes-de-equilibrio'],['OpenStax · Química 2ed, 13.4 Cálculos de equilibrio',OS+'13-4-calculos-de-equilibrio'],['Wikipedia · Constante de equilibrio',wiki('Constante de equilibrio')]]
})

ampliar('Q07.02',{
minutos:45,
pregunta:'¿Qué hace una reacción en equilibrio cuando se la molesta?',
clave:r`Reacciona en el sentido que **compensa en parte** el cambio. Si se añade un reactivo, gasta algo de él. Si se comprime, va hacia donde hay menos gas. Si se calienta, hacia donde absorbe calor. No hace falta memorizarlo: basta comparar el **cociente** $Q$ de ese momento con la constante $K$.`,
objetivos:['Usar Q para saber hacia dónde avanza una reacción.','Predecir el efecto de concentración, presión y temperatura.','Reconocer los cambios que no hacen nada.','Conocer casos en que la regla rápida engaña.'],
requiere:['Q07.01'],
abre:['Q07.03','Q07.08','Q07.10','Q13.08'],
matematicas:[
{t:'Comparar dos fracciones',p:[
r`Una fracción crece si aumenta el numerador o disminuye el denominador. Si $Q=\frac{[C]}{[A][B]}$ y el volumen se reduce a la mitad, todas las concentraciones se duplican: $Q$ pasa a $\frac{2}{2\cdot2}=\frac12$ de lo que era.`]}],
niveles:{
base:[
{t:'Mirar dónde estamos',p:[
r`$Q$ se escribe igual que $K$, pero con lo que hay **ahora**:`,
{tabla:{cab:['Comparación','Falta o sobra','La reacción va'],filas:[['Q < K','Faltan productos','Hacia la derecha'],['Q = K','Nada','No cambia'],['Q > K','Sobran productos','Hacia la izquierda']]}},
r`Es como un termostato: $K$ es la temperatura elegida y $Q$, la que marca el salón. La diferencia dice si la caldera se enciende.`]},
{t:'Tres formas de molestar',p:[
r`**Concentración.** Al respirar deprisa por nervios se expulsa mucho CO_{2}. El equilibrio CO_{2} + H_{2}O ⇌ H^{+} + HCO_{3}^{−} se va a la izquierda, bajan los H^{+} de la sangre y se marea uno. Respirar dentro de una bolsa devuelve CO_{2}, aunque hoy no se recomienda porque puede faltar oxígeno.`,
r`**Presión.** Al abrir un refresco baja la presión de CO_{2} y el gas disuelto sale. En reacciones con gases, comprimir favorece el lado con **menos moles de gas**.`,
r`**Temperatura.** Se trata el calor como una sustancia más. En una reacción exotérmica está entre los productos: calentar la empuja hacia atrás. El N_{2}O_{4} incoloro absorbe calor al partirse, así que un tubo cerrado se pone más marrón en agua caliente y casi transparente en hielo.`]}],
intermedio:[
{t:'Lo que cambia K y lo que no',p:[
{tabla:{cab:['Cambio','¿Cambia Q?','¿Cambia K?','Resultado'],filas:[['Añadir reactivo','Baja','No','Más productos'],['Quitar producto','Baja','No','Más productos'],['Comprimir','Depende de los moles de gas','No','Hacia menos gas'],['Calentar','No','Sí','Según el signo de ΔH'],['Catalizador','No','No','Solo se llega antes'],['Gas inerte a volumen fijo','No','No','Nada'],['Más cantidad de un sólido puro','No','No','Nada']]}},
r`Solo la **temperatura** mueve la constante. Lo demás mueve el sistema, que vuelve a la misma $K$ con otra composición.`]},
{t:'Compensa en parte, no del todo',p:[
r`En el equilibrio del HI de la ficha anterior hay $0,214$, $0,214$ y $1,57\ud{M}$. Se añaden $0,500\ud{M}$ de H_{2}: $Q=\frac{1,57^2}{0,714\cdot0,214}=16$, menor que $54$. Avanza hasta que $\frac{(1,572+2x)^2}{(0,714-x)(0,214-x)}=54$, con $x=0,110$. Queda $0,604\ud{M}$ de H_{2}: más que los $0,214$ de antes, menos que los $0,714$ del momento. Ha gastado una parte.`,
{figura:grafica({x:[0,20],y:[0,2],ejeX:'tiempo (min)',ejeY:'concentración (mol/L)',titulo:'Respuesta al añadir hidrógeno',series:[{puntos:[[0,.214],[6,.214],[6,.714],...Array.from({length:28},(_,i)=>[6+(i+1)*.5,.604+.11*Math.exp(-(i+1)*.35)])],nombre:'H₂'},{puntos:[[0,.214],[6,.214],...Array.from({length:28},(_,i)=>[6+(i+1)*.5,.104+.11*Math.exp(-(i+1)*.35)])],nombre:'I₂'},{puntos:[[0,1.572],[6,1.572],...Array.from({length:28},(_,i)=>[6+(i+1)*.5,1.792-.22*Math.exp(-(i+1)*.35)])],nombre:'HI'}]}),pie:'A los 6 minutos se añade H₂. El salto es instantáneo; la vuelta al equilibrio, gradual.'}]},
{t:'El truco de la industria',p:[
r`Si se va retirando el producto, $Q$ nunca alcanza a $K$ y una reacción mediocre acaba dando casi todo. En la síntesis de un éster se destila el agua. En la del amoniaco se enfría la mezcla, el NH_{3} se licua y los gases vuelven al reactor ([[Q13.08]]). En la célula, cada producto es el reactivo de la enzima siguiente.`]}],
carrera:[
{t:'La demostración',p:[
r`La fuerza que mueve la reacción es $\Delta G=RT\ln\frac QK$ ([[Q07.03]]). Si $Q<K$ es negativa. Todo el principio de Le Châtelier sale de ahí. Para la temperatura, $\frac{\dd\ln K}{\dd T}=\frac{\Delta H^\circ}{RT^2}$. Para la presión, con $K$ expresada en fracciones molares, $K_x=K_pP^{-\Delta n}$: si $\Delta n<0$, comprimir aumenta $K_x$.`]},
{t:'Casos en que la frase engaña',p:[
{lista:[
r`**Añadir N_{2} puede gastar NH_{3}.** Si la mezcla tiene más de la mitad de N_{2} y se añade más a presión constante, el volumen crece y el H_{2} se diluye al cubo. $Q$ sube en vez de bajar, y la reacción retrocede. La cuenta: el signo de $1-2x_{N_2}$ decide.`,
r`**Gas inerte a presión constante.** El recipiente se dilata y equivale a una descompresión: va hacia más moles de gas. En la deshidrogenación del etilbenceno se añade vapor de agua por eso.`,
r`**Disolver una sal que enfría.** No siempre es más soluble en caliente: lo que cuenta es el calor de disolución cerca de la **saturación**, no el del primer gramo.`]},
r`Moraleja: la frase «se opone al cambio» orienta, pero manda $Q$ frente a $K$.`]},
{t:'Presión en líquidos y sólidos',p:[
r`También la presión mueve equilibrios sin gases, si cambia el volumen: $\left(\frac{\partial\ln K}{\partial p}\right)_T=-\frac{\Delta V^\circ}{RT}$. El efecto es pequeño. Con $\Delta V=-10\ud{cm^3/mol}$ hacen falta $1000\ud{bar}$ para multiplicar $K$ por $1,5$. En el fondo del océano se nota: el CaCO_{3} es más soluble a $5000\ud{m}$, y por debajo de cierta profundidad no hay conchas en el sedimento.`]},
{t:'Oxígeno en la sangre',p:[
r`Hb + $4$ O_{2} ⇌ Hb(O_{2})_{4}. En el pulmón hay mucho O_{2} y se carga; en el músculo, poco, y se suelta. Además el músculo produce CO_{2} y H^{+}, que se unen a la hemoglobina y desplazan el O_{2}: es el **efecto Bohr**. Un equilibrio que responde justo donde hace falta. En la montaña, el cuerpo fabrica más hemoglobina en unas semanas, es decir, aumenta un reactivo.`]}]},
formulas:[
{n:'Cociente de reacción',f:r`Q=\frac{[C]^c[D]^d}{[A]^a[B]^b}`,d:'Con las concentraciones del momento.'},
{n:'Sentido de avance',f:r`\Delta G=RT\ln\frac QK`,d:r`$Q<K$: hacia los productos.`},
{n:'Efecto de la presión en gases',f:r`K_x=K_p\,P^{-\Delta n}`,d:r`$\Delta n$: moles de gas de productos menos reactivos. $P$ en bar.`}],
ejemplo:{t:'¿Se formará más amoniaco?',p:[
r`A $500$ °C, $K_p=1,5\cdot10^{-5}$ para N_{2} + $3$ H_{2} ⇌ $2$ NH_{3} (bar). En un reactor hay $50$, $150$ y $30\ud{bar}$ de N_{2}, H_{2} y NH_{3}. ¿Hacia dónde va? ¿Y si se comprime a la mitad del volumen?`,
{pasos:[
['Q',r`$\frac{30^2}{50\cdot150^3}=5,33\cdot10^{-6}$.`],
['Comparar',r`$Q<K$: se formará más amoniaco.`],
['Al comprimir',r`Las presiones se duplican. $Q$ se multiplica por $\frac{2^2}{2\cdot2^3}=\frac14$.`],
['Nuevo Q',r`$1,33\cdot10^{-6}$: todavía más lejos de $K$.`]]}],
fin:[r`Comprimir ayuda porque hay cuatro moles de gas a la izquierda y dos a la derecha. El límite lo pone el acero del reactor y el coste de los compresores.`],
comprueba:[['30^2/(50*150^3)',5.333e-6,''],['60^2/(100*300^3)',1.333e-6,'']]},
ejercicios:[
{nivel:'base',p:r`Para A ⇌ $2$ B, $K_c=0,50$. Ahora hay $0,20\ud{M}$ de A y $0,40$ de B. ¿Cuánto vale $Q$?`,calc:'0.40^2/0.20',r:.8,u:'',pista:'B al cuadrado.',sol:r`$\frac{0,16}{0,20}=0,8$. Es mayor que $K$: va hacia A.`},
{nivel:'base',p:r`En $2SO_2+O_2\rightleftharpoons2SO_3$, el volumen se reduce a la mitad. ¿Por cuánto se multiplica $Q_c$ en ese instante?`,calc:'2^2/(2^2*2)',r:.5,u:'',pista:'Todas las concentraciones se duplican.',sol:r`$\frac{4}{8}=0,5$: se formará más SO_{3}.`},
{nivel:'intermedio',p:r`Para A + B ⇌ C con $K=10$, hay $0,10\ud{M}$ de A y $0,20$ de C. ¿Qué $[B]$ hay en el equilibrio, en mol/L?`,calc:'0.20/(10*0.10)',r:.2,u:'',pista:'Despeja.',sol:r`$\frac{0,20}{10\cdot0,10}=0,2\ud{mol/L}$.`},
{nivel:'intermedio',p:r`La caliza está en equilibrio con $0,40\ud{bar}$ de CO_{2} a cierta temperatura en $10\ud{L}$. Se amplía a $20\ud{L}$ y queda sólido. ¿Qué presión habrá al final?`,calc:'0.40[bar]',r:.4,u:'bar',pista:r`$K_p=p_{CO_2}$.`,sol:r`La misma, $0,4\ud{bar}$: se descompone más caliza hasta recuperarla.`},
{nivel:'carrera',p:r`Una reacción con $\Delta n=-2$ tiene $K_p=0,010$. ¿Cuánto vale $K_x$ a $50\ud{bar}$?`,calc:'0.010*50^2',r:25,u:'',pista:r`$K_x=K_pP^{-\Delta n}$.`,sol:r`$0,010\cdot2500=25$.`},
{nivel:'carrera',p:r`Con $\Delta V^\circ=-20\ud{cm^3/mol}$ a $298\ud{K}$, ¿por cuánto se multiplica $K$ al pasar de $1$ a $1001\ud{bar}$?`,calc:'exp(20e-6*1000e5/(8.314*298))',r:2.24,u:'',pista:r`$\ln\frac{K_2}{K_1}=-\frac{\Delta V\Delta p}{RT}$.`,sol:r`$\frac{2000}{2478}=0,807$, y $e^{0,807}=2,24$.`}],
errores:[
['Decir que al añadir reactivo aumenta K','K no cambia: se vuelve a ella con otras cantidades.'],
['Creer que el sistema anula por completo el cambio','Lo compensa solo en parte.'],
['Pensar que un gas inerte siempre desplaza el equilibrio','A volumen fijo no altera ninguna presión parcial.']],
test:[
['base','Si Q < K, la reacción…',['avanza hacia los productos','retrocede','está en equilibrio'],0,'Faltan productos.'],
['base','Al calentar un equilibrio exotérmico…',['se forman más productos','no pasa nada','se forman más reactivos'],2,'El calor está en el lado de los productos.'],
['base','Un catalizador en un equilibrio…',['aumenta el producto final','hace que se llegue antes','lo desplaza a la izquierda'],1,'Acelera ida y vuelta por igual.'],
['intermedio','¿Qué cambia el valor de K?',['La presión en gases ideales','La concentración','La temperatura'],2,'Es lo único.'],
['intermedio','Añadir argón a volumen constante…',['no desplaza el equilibrio','favorece el lado con más gas','favorece el lado con menos gas'],0,'Las presiones parciales no cambian.'],
['intermedio','Retirar el producto según se forma…',['reduce la constante','permite convertir casi todo el reactivo','frena la reacción directa'],1,'Q nunca alcanza a K.'],
['carrera','Añadir N_{2} a presión constante puede hacer retroceder la síntesis de NH_{3} porque…',['se diluye el H_{2}, que va al cubo','el N_{2} es un veneno del hierro','baja la temperatura'],0,'Q puede aumentar.'],
['carrera','Una presión enorme favorece, en disolución, el lado con…',['más moles','menor volumen','más carga'],1,r`Depende de $\Delta V^\circ$.`],
['carrera','Por el efecto Bohr, un músculo activo hace que la hemoglobina…',['cargue más oxígeno','se rompa en dos','suelte más oxígeno'],2,'Los H^{+} desplazan el equilibrio.']],
resumen:['Comparar Q con K dice hacia dónde va la reacción.','El sistema compensa el cambio solo en parte.','Solo la temperatura cambia K.','Retirar productos arrastra la reacción.'],
fuentes:[['OpenStax · Química 2ed, 13.3 Equilibrios cambiantes: el principio de Le Châtelier',OS+'13-3-equilibrios-cambiantes-el-principio-de-le-chatelier'],['Wikipedia · Principio de Le Châtelier',wiki('Principio de Le Châtelier')],['Wikipedia · Cociente de reacción',wiki('Cociente de reacción')]]
})

ampliar('Q07.03',{
minutos:50,
pregunta:'¿Se puede saber dónde se parará una reacción mirando solo una tabla?',
clave:r`Sí. La energía de Gibbs estándar y la constante de equilibrio dicen lo mismo en dos idiomas: $\Delta G^\circ=-RT\ln K$. Con tablas de entalpías y entropías se calcula $K$ sin hacer la reacción, y midiendo $K$ a varias temperaturas se obtienen la entalpía y la entropía sin calorímetro.`,
objetivos:['Pasar de ΔG° a K y al revés.','Distinguir ΔG de ΔG°.','Usar la ecuación de Van ’t Hoff.','Aplicarlo a disociaciones y acoplamientos.'],
requiere:['Q06.02','Q06.03','Q07.02'],
abre:['Q08.05','Q12.07'],
matematicas:[
{t:'De logaritmo a exponencial',p:[
r`Si $\ln K=y$, entonces $K=e^y$. Con $y=5,0$, $K=148$. Con $y=-5,0$, $K=0,0067$. Cambiar el signo del exponente invierte el número.`]},
{t:'Cada diez, una cantidad fija',p:[
r`$RT\ln10$ a $25$ °C vale $5,708\ud{kJ/mol}$. Entonces $\Delta G^\circ=-5,708\log_{10}K$: cada cero de la constante cuesta casi seis kilojulios.`]}],
niveles:{
base:[
{t:'Un fondo de valle',p:[
r`Si se dibuja la energía de Gibbs de la mezcla según va avanzando la reacción, sale un valle. A la izquierda, solo reactivos. A la derecha, solo productos. El sistema rueda hasta el fondo, y ese fondo es el **equilibrio**.`,
{figura:grafica({x:[0,1],y:[-5,4],ejeX:'fracción convertida en B',ejeY:'G (kJ/mol)',titulo:'Energía de Gibbs de una mezcla A ⇌ B',series:[{f:x=>x<=.0005?0:x>=.9995?-2:-2*x+2.479*(x*Math.log(x)+(1-x)*Math.log(1-x)),nombre:'con mezcla'},{puntos:[[0,0],[1,-2]],nombre:'sin mezclar',raya:true}],marcas:[{x:.6914,y:-2.914,texto:'equilibrio'}]}),pie:'ΔG° = −2 kJ/mol a 25 °C. El mínimo está en un 69 % de B, donde K = 2,24.'},
r`¿Por qué no llega hasta el final, si los productos están más bajos? Porque mezclar también baja la energía ([[Q06.03]]). Un poco de reactivo sin gastar sale a cuenta.`,
r`La posición del fondo depende de lo separados que estén los dos extremos. Si los productos están muy por debajo, el valle se pega a la derecha y casi no queda reactivo. Si están muy por encima, se pega a la izquierda. Y da igual por qué lado se suelte la bola: acaba en el mismo sitio. Esa es la versión gráfica de una constante de equilibrio.`]},
{t:'La fórmula',p:[
{f:r`\Delta G^\circ=-RT\ln K`},
{tabla:{cab:['ΔG° (kJ/mol)','K a 25 °C','Qué hay al final'],filas:[['−50','6 · 10⁸','Productos'],['−10','56','Sobre todo productos'],['0','1','Mitad y mitad'],['+10','0,018','Sobre todo reactivos'],['+50','2 · 10⁻⁹','Reactivos']]}},
r`Entre $-20$ y $+20$ hay una mezcla en la que se nota todo. Fuera de ahí la reacción va prácticamente entera o no va. Fíjate en el signo: una $\Delta G^\circ$ **negativa** da una $K$ **mayor** que uno. Y en la escala: pasar de $-10$ a $-50$ multiplica por cinco la energía y por diez millones la constante.`]}],
intermedio:[
{t:'Con circulito y sin él',p:[
r`$\Delta G^\circ$ es un número fijo de tabla: todo a $1\ud{bar}$ o $1\ud{M}$. $\Delta G$ es lo que pasa en **este** vaso ahora mismo:`,
{f:r`\Delta G=\Delta G^\circ+RT\ln Q`},
r`En el equilibrio $\Delta G=0$ y $Q=K$; de ahí sale la fórmula anterior. Una reacción con $\Delta G^\circ=+10$ puede avanzar si hay muy pocos productos. En el músculo, romper ATP da $-30,5\ud{kJ/mol}$ en condiciones estándar y unos $-50$ con las concentraciones reales, porque la célula mantiene el producto muy bajo ([[Q12.07]]). Una pila hace lo mismo a la vista de todos: su voltaje es $\Delta G$ entre la carga, baja según se gasta y llega a cero cuando $Q=K$. Una pila agotada es una reacción que ha alcanzado el equilibrio ([[Q08.05]]).`]},
{t:'Cambiar la temperatura',p:[
r`Se junta $\Delta G^\circ=\Delta H^\circ-T\Delta S^\circ$ con lo anterior: $\ln K=-\frac{\Delta H^\circ}{RT}+\frac{\Delta S^\circ}{R}$. Entre dos temperaturas:`,
{f:r`\ln\frac{K_2}{K_1}=\frac{\Delta H^\circ}{R}\left(\frac1{T_1}-\frac1{T_2}\right)`},
r`Es la ecuación de **Van 't Hoff**. Si $\Delta H^\circ>0$, $K$ crece al calentar, como decía Le Châtelier. Dibujar $\ln K$ frente a $\frac1T$ da una recta de pendiente $-\frac{\Delta H^\circ}{R}$. Se parece a la de Arrhenius, pero aquí hay entalpía de reacción y no de activación. Una sube siempre al calentar; la otra puede subir o bajar. Con dos medidas basta, pero conviene hacer cinco o seis para ver si de verdad es una recta.`,
r`El amoniaco: $K_p=5,6\cdot10^{5}$ a $25$ °C. Con $\Delta H^\circ=-92\ud{kJ}$, a $450$ °C la cuenta da unos $2\cdot10^{-4}$, y lo medido es aún menor, unos $5\cdot10^{-5}$, porque la entalpía también cambia con la temperatura. En cualquier caso, diez órdenes de magnitud perdidos por tener que calentar para ir deprisa.`]}],
carrera:[
{t:'La demostración con potenciales',p:[
r`Al avanzar $\dd\xi$, $\dd G=\sum\nu_i\mu_i\,\dd\xi$. Se llama $\Delta_rG=\left(\frac{\partial G}{\partial\xi}\right)_{T,p}=\sum\nu_i\mu_i$: es la **pendiente** del valle, no la diferencia entre los extremos. Con $\mu_i=\mu_i^\circ+RT\ln a_i$:`,
{f:r`\Delta_rG=\sum\nu_i\mu_i^\circ+RT\ln\prod a_i^{\nu_i}=\Delta_rG^\circ+RT\ln Q`},
r`El mínimo existe siempre, porque el término de mezcla tiene pendiente infinita en los extremos: la primera molécula de producto siempre baja la energía. Estrictamente, ninguna reacción entre sustancias mezcladas es completa.`]},
{t:'Van ’t Hoff con curvatura',p:[
r`La forma exacta es $\frac{\dd\ln K}{\dd T}=\frac{\Delta H^\circ}{RT^2}$. Si $\Delta C_p$ es constante y no nulo:`,
{f:r`\ln\frac{K_2}{K_1}=\frac{\Delta H_1^\circ}{R}\Big(\frac1{T_1}-\frac1{T_2}\Big)+\frac{\Delta C_p}{R}\Big(\ln\frac{T_2}{T_1}+\frac{T_1}{T_2}-1\Big)`},
r`En las proteínas $\Delta C_p$ de desplegado es muy grande, porque quedan al aire partes que repelen el agua. La curva de estabilidad es una parábola y muchas proteínas se deshacen también por **frío** ([[Q12.03]]). Hay además una trampa estadística: al sacar $\Delta H$ y $\Delta S$ de los mismos puntos, sus errores van ligados y aparece una falsa «compensación» entre ellos.`]},
{t:'Medirlo directamente',p:[
r`En la **calorimetría de valoración isotérmica** (ITC) se inyecta una molécula sobre otra y se mide el calor de cada gota. El calor por mol da $\Delta H$; la forma de la curva, $K$; y restando sale $\Delta S$. En un solo experimento se sabe si un fármaco se une por enlaces fuertes o porque libera agua.`]},
{t:'Presión de descomposición',p:[
r`Para CaCO_{3} ⇌ CaO + CO_{2}, $K_p=p_{CO_2}$. Con $\Delta H^\circ=179,2$ y $\Delta S^\circ=0,1602\ud{kJ/(mol\,K)}$:`,
{tabla:{cab:['T (°C)','ΔG° (kJ/mol)','p de CO_{2} (bar)'],filas:[['25','131','9 · 10⁻²⁴'],['600','39,3','0,0045'],['800','7,3','0,44'],['845','0','1'],['1000','−24,7','10']]}},
r`En aire, con $0,0004\ud{bar}$ de CO_{2}, la piedra es estable hasta unos $500$ °C. Las estatuas de mármol aguantan un verano, pero no un incendio. El mismo cálculo sirve para saber a qué humedad pierde el agua un hidrato, o a qué temperatura suelta el hidrógeno un hidruro metálico que se usa como depósito.`]}]},
formulas:[
{n:'Gibbs y constante',f:r`\Delta G^\circ=-RT\ln K`,d:r`Con $K$ en actividades.`},
{n:'En cualquier momento',f:r`\Delta G=\Delta G^\circ+RT\ln Q=RT\ln\frac QK`,d:'Cero en el equilibrio.'},
{n:'Van ’t Hoff',f:r`\ln\frac{K_2}{K_1}=\frac{\Delta H^\circ}{R}\left(\frac1{T_1}-\frac1{T_2}\right)`,d:r`Con $\Delta H^\circ$ constante.`}],
ejemplo:{t:'Reformar gas natural',p:[
r`Para CH_{4} + H_{2}O(g) ⇌ CO + $3$ H_{2}, $\Delta H^\circ=206,1\ud{kJ}$ y $\Delta S^\circ=214,7\ud{J/K}$. Calcula $K$ a $25$ y a $850$ °C.`,
{pasos:[
['ΔG° a 25 °C',r`$206,1-298,15\cdot0,2147=142,1\ud{kJ}$.`],
['K',r`$e^{-142\,100/2479}=e^{-57,3}=1,3\cdot10^{-25}$.`],
['ΔG° a 850 °C',r`$206,1-1123,15\cdot0,2147=-35,0\ud{kJ}$.`],
['K',r`$e^{35\,000/9338}=e^{3,75}=43$.`]]}],
fin:[r`De imposible a favorable. Por eso el hidrógeno industrial se fabrica en hornos a unos $850$ °C. Con la entalpía corregida por temperatura, $K$ sale todavía mayor.`],
comprueba:[['206.1-298.15*0.2147',142.1,''],['exp(-(206.1-1123.15*0.2147)*1000/(8.314*1123.15))',42.6,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuánto vale $\Delta G^\circ$ a $298\ud{K}$ si $K=1000$?`,calc:'-8.314[J/mol/K]*298[K]*ln(1000)',r:-17.11,u:'kJ/mol',pista:r`$-RT\ln K$.`,sol:r`$-2,478\cdot6,908=-17,11\ud{kJ/mol}$.`},
{nivel:'base',p:r`¿Qué $K$ corresponde a $\Delta G^\circ=-10,0\ud{kJ/mol}$ a $298\ud{K}$?`,calc:'exp(10000/(8.314*298))',r:56.6,u:'',pista:r`$K=e^{-\Delta G^\circ/RT}$.`,sol:r`$e^{4,036}=56,6$.`},
{nivel:'intermedio',p:r`Con $\Delta G^\circ=5,0\ud{kJ/mol}$ y $Q=0,010$ a $298\ud{K}$, ¿cuánto vale $\Delta G$?`,calc:'5.0[kJ/mol]+8.314[J/mol/K]*298[K]*ln(0.010)',r:-6.41,u:'kJ/mol',pista:r`Suma $RT\ln Q$.`,sol:r`$5,0-11,41=-6,41\ud{kJ/mol}$: avanza aunque $\Delta G^\circ$ sea positiva.`},
{nivel:'intermedio',p:r`$K$ pasa de $0,10$ a $300\ud{K}$ a $0,40$ a $320\ud{K}$. ¿Cuánto vale $\Delta H^\circ$?`,calc:'8.314[J/mol/K]*ln(4)/(1/300[K]-1/320[K])',r:55.3,u:'kJ/mol',pista:'Van ’t Hoff.',sol:r`$\frac{8,314\cdot1,386}{2,083\cdot10^{-4}}=55,3\ud{kJ/mol}$.`},
{nivel:'carrera',p:r`El producto de solubilidad del AgCl es $1,8\cdot10^{-10}$ a $298\ud{K}$ y $\Delta H^\circ=65,7\ud{kJ/mol}$. ¿Cuánto vale a $373\ud{K}$, dividido entre $10^{-8}$?`,calc:'1.8e-10*exp(65700/8.314*(1/298-1/373))/1e-8',r:3.72,u:'',pista:'Es una constante como otra cualquiera.',sol:r`$\ln\frac{K_2}{K_1}=5,33$, y $1,8\cdot10^{-10}\cdot207=3,72\cdot10^{-8}$: $3,72$.`},
{nivel:'carrera',p:r`Un fármaco se une con $K=2,0\cdot10^{8}$ a $298\ud{K}$ y la calorimetría da $\Delta H=-30,0\ud{kJ/mol}$. ¿Cuánto vale $T\Delta S$?`,calc:'-30.0[kJ/mol]+8.314[J/mol/K]*298[K]*ln(2.0e8)',r:17.4,u:'kJ/mol',pista:r`$T\Delta S=\Delta H-\Delta G$.`,sol:r`$\Delta G=-47,4$, y $-30,0+47,4=17,4\ud{kJ/mol}$: la entropía ayuda, seguramente por el agua que se libera.`}],
errores:[
['Usar ΔG° para decidir si una mezcla concreta avanza','Decide ΔG, que incluye las concentraciones.'],
['Creer que si ΔG° es positiva no se forma nada','Se forma poco: K es pequeña, no cero.'],
['Mezclar Kc con valores de tabla en bar','La tabla de gases corresponde a presiones de 1 bar.']],
test:[
['base','El equilibrio corresponde a…',['el máximo de G','el mínimo de G','G igual a cero'],1,'El fondo del valle.'],
['base',r`Si $\Delta G^\circ=0$, $K$ vale…`,['uno','cero','infinito'],0,r`$e^0=1$.`],
['base',r`$\Delta G^\circ$ muy negativa significa…`,['reacción muy rápida','reacción que absorbe calor','constante muy grande'],2,'Casi todo productos.'],
['intermedio','En el equilibrio se cumple…',[r`$\Delta G^\circ=0$`,r`$\Delta H=0$`,r`$\Delta G=0$`],2,r`Y $Q=K$.`],
['intermedio',r`Cerca de 25 °C, multiplicar $K$ por diez equivale a…`,['5,7 kJ/mol','57 kJ/mol','0,57 kJ/mol'],0,r`$RT\ln10$.`],
['intermedio','En una reacción endotérmica, al calentar K…',['baja','sube','no cambia si hay catalizador'],1,'Van ’t Hoff.'],
['carrera',r`$\Delta_rG$ es, en la curva de $G$ frente al avance, …`,['la diferencia entre los extremos','la altura del mínimo','la pendiente'],2,'Y se anula en el fondo.'],
['carrera','¿Por qué ninguna reacción en una mezcla es del todo completa?',['Por el término de mezcla','Porque falta tiempo','Porque los catalizadores se gastan'],0,'Su pendiente es infinita en los extremos.'],
['carrera','Un fármaco que se une sin apenas calor debe su afinidad a…',['un error del aparato','la entropía','la energía cinética'],1,r`$\Delta G=-T\Delta S$.`]],
resumen:['ΔG° y K son la misma información.','ΔG con las concentraciones reales decide el sentido.','Cada factor diez en K son 5,7 kJ/mol a 25 °C.','Van ’t Hoff da K a otra temperatura o la entalpía a partir de K.'],
fuentes:[['OpenStax · Química 2ed, 16.4 Energía libre',OS+'16-4-energia-libre'],['Wikipedia · Ecuación de Van ’t Hoff',wiki("Ecuación de Van 't Hoff")],['Wikipedia · Equilibrio químico',wiki('Equilibrio químico')]]
})

ampliar('Q07.04',{
minutos:50,
pregunta:'¿Qué tienen en común el limón, el jabón y un trifluoruro de boro?',
clave:r`Los tres son ácidos o bases, pero hacen falta definiciones cada vez más amplias. Para **Arrhenius**, un ácido suelta H^{+} en agua. Para **Brønsted y Lowry**, da un protón a otro, con agua o sin ella. Para **Lewis**, acepta un par de electrones. Cada una incluye a la anterior y se usa la más sencilla que sirva.`,
objetivos:['Reconocer ácidos y bases con las tres definiciones.','Identificar pares conjugados.','Ordenar la fuerza de los ácidos por su estructura.','Usar la idea de duro y blando.'],
requiere:['Q03.03','Q05.08'],
abre:['Q07.05','Q07.06','Q09.07','Q10.04'],
matematicas:[
{t:'Restar logaritmos',p:[
r`$K_a$ va de $10^{10}$ a $10^{-50}$. Se maneja mejor $pK_a=-\log_{10}K_a$. Si $K_a=10^{-5}$, $pK_a=5$. Una unidad menos significa un ácido **diez veces** más fuerte. La constante de una reacción entre dos es $10^{\Delta pK_a}$.`]}],
niveles:{
base:[
{t:'Arrhenius: en agua',p:[
r`Un ácido da H^{+} y una base da OH^{−}. El HCl se separa entero en agua; el NaOH, también. Explica el limón, el vinagre y la lejía. Pero el **amoniaco** es una base y no tiene OH. Y el HCl y el NH_{3} se neutralizan también como gases, formando un humo blanco de NH_{4}Cl, sin una gota de agua. Hacía falta otra definición.`]},
{t:'Brønsted-Lowry: pasarse un protón',p:[
r`En 1923, Johannes Brønsted y Thomas Lowry propusieron que un **ácido da** un H^{+} y una **base lo recibe**. Siempre van los dos juntos:`,
{f:r`\underset{\text{ácido}}{CH_3COOH}+\underset{\text{base}}{H_2O}\rightleftharpoons\underset{\text{base}}{CH_3COO^-}+\underset{\text{ácido}}{H_3O^+}`},
r`Al perder el protón, el ácido se convierte en su **base conjugada**. CH_{3}COOH y CH_{3}COO^{−} forman un par: se diferencian en un H^{+}. El agua hace de base aquí y de ácido con el amoniaco. Una sustancia así es **anfótera**.`,
{tabla:{cab:['Ácido','Base conjugada'],filas:[['HCl','Cl^{−}'],['H_{3}O^{+}','H_{2}O'],['H_{2}CO_{3}','HCO_{3}^{−}'],['NH_{4}^{+}','NH_{3}'],['H_{2}O','OH^{−}']]}},
r`Cuanto más fuerte es un ácido, más débil es su base conjugada: si suelta el protón con ganas, no lo quiere de vuelta.`]}],
intermedio:[
{t:'Lewis: electrones',p:[
r`Gilbert Lewis miró los electrones. Un **ácido** acepta un par y una **base** lo cede. El protón es solo un caso: recibe el par del agua. Pero también el BF_{3}, con un hueco en el boro, que acepta el par del NH_{3}: F_{3}B←NH_{3}. O el Fe^{3+}, que se rodea de seis aguas ([[Q09.07]]).`,
r`Muchas reacciones orgánicas son esto mismo: un **nucleófilo** (base de Lewis) ataca a un **electrófilo** (ácido de Lewis). El AlCl_{3} se usa como catalizador porque tira de electrones ([[Q10.07]]).`]},
{t:'Quién gana el protón',p:[
r`La reacción ácido-base va hacia el ácido y la base **más débiles**. Con los $pK_a$ se sabe cuánto: para ácido 1 + base 2, $K=10^{pK_{a}(2)-pK_{a}(1)}$. Acético ($4,76$) con amoniaco (NH_{4}^{+}: $9,25$): $K=10^{4,49}=31\,000$. Va casi entera.`]},
{t:'Por qué uno es más fuerte',p:[
r`Lo que manda es la **estabilidad de la base conjugada**:`,
{lista:[
'**Tamaño**: HI > HBr > HCl > HF. En un ion grande la carga está más repartida y el enlace H–X es más flojo.',
'**Electronegatividad**, en una misma fila: HF > H_{2}O > NH_{3} > CH_{4}.',
'**Resonancia**: el acetato reparte la carga entre dos oxígenos y el etóxido no. Por eso el acético (4,76) gana al etanol (16).',
'**Efecto inductivo**: tres cloros tiran de la carga. El tricloroacético tiene 0,7.',
'**Más oxígenos**: HClO_{4} > HClO_{3} > HClO_{2} > HClO.']}]}],
carrera:[
{t:'El efecto nivelador',p:[
r`En agua, HCl, HNO_{3} y HClO_{4} parecen iguales, porque todos se convierten en H_{3}O^{+}, el ácido más fuerte que puede existir allí. Es como pesar camiones en una báscula de baño. Para distinguirlos se usa un disolvente menos básico, como el ácido acético puro. Por el otro lado, ninguna base más fuerte que el OH^{−} sobrevive en agua: el NaH y el butil-litio la rompen. Por eso en síntesis se trabaja en éter o THF.`,
r`La ventana del agua va de $pK_a$ $0$ a $14$ (con el convenio de concentraciones). La del amoniaco líquido, desplazada hacia lo básico, deja usar NH_{2}^{−}.`]},
{t:'Superácidos',p:[
r`Se llama así a los más ácidos que el H_{2}SO_{4} puro. Se miden con la **función de Hammett**, $H_0=pK_{BH^+}-\log\frac{[BH^+]}{[B]}$, usando indicadores muy poco básicos. El sulfúrico tiene $-12$. La mezcla de HF y SbF_{5} pasa de $-20$ y protona hasta el metano. George Olah estudió así los carbocationes y recibió el Nobel de 1994. La clave no es que el protón salga, sino que el anión, grande y con la carga escondida, no lo quiera.`]},
{t:'Duros y blandos',p:[
r`Ralph Pearson agrupó los ácidos y bases de Lewis en 1963:`,
{tabla:{cab:['','Duros: pequeños, difíciles de deformar','Blandos: grandes, deformables'],filas:[['Ácidos','H^{+}, Na^{+}, Mg^{2+}, Al^{3+}, Fe^{3+}','Ag^{+}, Hg^{2+}, Cu^{+}, Pt^{2+}'],['Bases','F^{−}, OH^{−}, NH_{3}, CO_{3}^{2−}','I^{−}, S^{2−}, R_{3}P, CN^{−}']]}},
r`**Duro con duro y blando con blando.** Predice la geología: el aluminio aparece en óxidos y el mercurio en sulfuros. Explica venenos: el Hg^{2+} busca los azufres de las proteínas, y el antídoto es una molécula con grupos SH. En el fondo, duro-duro es atracción eléctrica, y blando-blando, solapamiento de orbitales.`]},
{t:'En fase gaseosa cambia el orden',p:[
r`Sin disolvente, el etanol es más ácido que el agua, al revés que en disolución. El agua rodea mejor a un OH^{−} pequeño que a un etóxido y lo estabiliza. Lo que se llama «acidez» en las tablas es en parte **solvatación**. Las **afinidades protónicas** en gas, medidas por espectrometría de masas ([[Q11.07]]), separan lo que es de la molécula de lo que pone el entorno.`]}]},
formulas:[
{n:'Fuerza de un ácido',f:r`pK_a=-\log_{10}K_a`,d:'Cuanto menor, más fuerte.'},
{n:'Reacción entre un ácido y una base',f:r`K=10^{pK_a(\text{ácido formado})-pK_a(\text{ácido inicial})}`,d:'Va hacia el ácido más débil.'},
{n:'Función de Hammett',f:r`H_0=pK_{BH^+}-\log_{10}\frac{[BH^+]}{[B]}`,d:'Extiende el pH a medios muy ácidos.'}],
ejemplo:{t:'¿Reacciona el bicarbonato con el vinagre?',p:[
r`El H_{2}CO_{3} tiene $pK_a=6,35$ y el acético, $4,76$. ¿Hacia dónde va CH_{3}COOH + HCO_{3}^{−} ⇌ CH_{3}COO^{−} + H_{2}CO_{3}? ¿Y con fenol ($9,95$) en lugar de acético?`,
{pasos:[
['Ácidos de los dos lados','Acético a la izquierda y carbónico a la derecha.'],
['Constante',r`$10^{6,35-4,76}=10^{1,59}=39$: hacia la derecha.`],
['Además',r`El H_{2}CO_{3} se va como CO_{2} gas y arrastra la reacción.`],
['Fenol',r`$10^{6,35-9,95}=10^{-3,60}=2,5\cdot10^{-4}$: no reacciona.`]]}],
fin:[r`En el laboratorio se usa para separar: el bicarbonato disuelve los ácidos carboxílicos y deja los fenoles sin tocar.`],
comprueba:[['exp(ln(10)*(6.35-4.76))',38.9,''],['exp(ln(10)*(6.35-9.95))',2.512e-4,'']]},
ejercicios:[
{nivel:'base',p:r`Un ácido tiene $K_a=1,0\cdot10^{-4}$. ¿Cuánto vale su $pK_a$?`,calc:'-ln(1.0e-4)/ln(10)',r:4,u:'',pista:'Es el exponente cambiado de signo.',sol:r`$-\log_{10}10^{-4}=4$.`},
{nivel:'base',p:r`¿Cuántas veces mayor es la $K_a$ de un ácido con $pK_a=3$ que la de otro con $5$?`,calc:'10^2',r:100,u:'',pista:'Dos unidades.',sol:r`$10^{5-3}=100$ veces.`},
{nivel:'intermedio',p:r`¿Qué constante tiene HF ($3,17$) + CN^{−} → F^{−} + HCN ($9,21$)? Da el resultado dividido entre $10^{6}$.`,calc:'exp(ln(10)*(9.21-3.17))/1e6',r:1.096,u:'',pista:'Resta el inicial al formado.',sol:r`$10^{6,04}=1,096\cdot10^{6}$: $1,096$. Va entera.`},
{nivel:'intermedio',p:r`El acetileno tiene $pK_a=25$ y el amoniaco, $38$. ¿Qué exponente de $10$ tiene la constante de C_{2}H_{2} + NH_{2}^{−}?`,calc:'38-25',r:13,u:'',pista:'El ácido formado es el NH_{3}.',sol:r`$38-25=13$: la amida lo desprotona por completo. El OH^{−} ($14$ o $15,7$) no podría.`},
{nivel:'carrera',p:r`Un indicador con $pK_{BH^+}=-8,0$ está protonado al $90\ud{\%}$ en cierto medio. ¿Cuánto vale $H_0$?`,calc:'-8.0-ln(9)/ln(10)',r:-8.95,u:'',pista:r`$\frac{[BH^+]}{[B]}=9$.`,sol:r`$-8,0-0,954=-8,95$.`},
{nivel:'carrera',p:r`¿Qué porcentaje de un ácido con $pK_a=2,0$ se disocia al ponerlo $0,010\ud{M}$ en agua?`,calc:'100*(-0.010+sqrt(0.010^2+4*0.010*0.010))/2/0.010',r:61.8,u:'',pista:r`$\frac{x^2}{0,010-x}=0,010$.`,sol:r`$x=0,00618$, un $61,8\ud{\%}$. Ni fuerte ni débil.`}],
errores:[
['Pensar que el ácido más fuerte es el más concentrado','Fuerza es qué parte se disocia; concentración, cuánto hay.'],
['Llamar par conjugado a dos especies que se diferencian en más de un protón','H_{2}CO_{3} y CO_{3}^{2−} no lo son.'],
['Creer que el BF_{3} no puede ser ácido porque no tiene hidrógeno','Lo es según Lewis: acepta un par.']],
test:[
['base','Según Brønsted, una base es una especie que…',['contiene OH','recibe un protón','cede un par de protones'],1,'El amoniaco lo es sin tener OH.'],
['base','La base conjugada del HNO_{3} es…',['NO_{3}^{−}','H_{2}NO_{3}^{+}','OH^{−}'],0,'Le falta un protón.'],
['base','El agua puede actuar como…',['solo ácido','solo base','ácido o base'],2,'Es anfótera.'],
['intermedio','¿Por qué el HI es más ácido que el HF?',['El yodo es más electronegativo','El ion es grande y el enlace, flojo','El HI pesa más y se hunde'],1,'Manda el tamaño al bajar en el grupo.'],
['intermedio','¿Cuál es un ácido de Lewis y no de Brønsted?',['HCl','NH_{4}^{+}','BF_{3}'],2,'Acepta un par y no tiene protones que dar.'],
['intermedio','Una reacción ácido-base va hacia…',['el ácido más débil','el ácido más fuerte','el ion más grande'],0,'Es el que retiene mejor el protón.'],
['carrera','En agua, HCl y HClO_{4} parecen igual de fuertes por…',['tener el mismo ion','el efecto nivelador','su misma masa molar'],1,'Los dos dan H_{3}O^{+} por completo.'],
['carrera','El Hg^{2+} se une sobre todo a…',['fluoruros','carbonatos','azufre'],2,'Blando con blando.'],
['carrera','En fase gas el etanol es más ácido que el agua porque…',['no hay disolvente que estabilice el OH^{−}','el etanol hierve antes','el agua se congela'],0,'La solvatación invierte el orden en disolución.']],
resumen:['Arrhenius, Brønsted y Lewis amplían la misma idea.','Todo ácido tiene su base conjugada, tanto más débil cuanto más fuerte es él.','La estabilidad del anión decide la acidez.','Duro busca duro y blando busca blando.'],
fuentes:[['OpenStax · Química 2ed, 14.1 Ácidos y bases de Brønsted-Lowry',OS+'14-1-acidos-y-bases-de-br%C3%B8nsted-lowry'],['OpenStax · Química 2ed, 15.2 Ácidos y bases de Lewis',OS+'15-2-acidos-y-bases-de-lewis'],['Wikipedia · Teoría ácido-base de Brønsted-Lowry',wiki('Teoría ácido-base de Brønsted-Lowry')],['Wikipedia · Superácido',wiki('Superácido')]]
})

ampliar('Q07.05',{
minutos:45,
pregunta:'¿Por qué el pH neutro es 7 y qué significa bajar una unidad?',
clave:r`Porque el agua pura, a $25$ °C, tiene un protón suelto por cada $550$ millones de moléculas: $10^{-7}\ud{mol/L}$. El **pH** es ese exponente sin el signo. Como es un logaritmo, bajar una unidad es multiplicar la acidez por **diez**. El siete no es mágico: a la temperatura del cuerpo, lo neutro es $6,8$.`,
objetivos:['Calcular pH y pOH de ácidos y bases fuertes.','Usar el producto iónico del agua.','Tratar disoluciones muy diluidas y mezclas.','Saber qué mide de verdad un pH-metro.'],
requiere:['Q07.01','Q07.04'],
abre:['Q07.06','Q08.09','Q11.03','Q13.10'],
matematicas:[
{t:'Logaritmo decimal',p:[
r`$\log_{10}x$ es el exponente al que hay que elevar $10$ para obtener $x$. $\log1000=3$ y $\log0,001=-3$. Para números intermedios: $\log2=0,301$ y $\log5=0,699$. Al multiplicar por diez se suma uno; al multiplicar por dos, $0,301$.`]},
{t:'Volver atrás',p:[
r`Si $pH=3,4$, $[H^+]=10^{-3,4}=4,0\cdot10^{-4}$. En la calculadora es la tecla $10^x$ con el signo menos puesto. Dos decimales de pH equivalen a dos cifras significativas de concentración.`]}],
niveles:{
base:[
{t:'Una escala para números diminutos',p:[
r`Søren Sørensen, en el laboratorio de la cervecera Carlsberg, se cansó en 1909 de escribir ceros:`,
{f:r`pH=-\log_{10}[H^+]`},
{tabla:{cab:['Sustancia','pH','[H^{+}] (mol/L)'],filas:[['Jugo gástrico','1,5','0,03'],['Zumo de limón','2,3','0,005'],['Café','5','10⁻⁵'],['Agua pura a 25 °C','7','10⁻⁷'],['Sangre','7,4','4 · 10⁻⁸'],['Agua de mar','8,1','8 · 10⁻⁹'],['Lejía doméstica','12','10⁻¹²']]}},
r`El limón es unas $500$ veces más ácido que el café. Y el mar, que ha bajado de $8,2$ a $8,1$ desde la época preindustrial, parece casi igual, pero es un $26\ud{\%}$ más de H^{+}.`]},
{t:'El agua se parte sola',p:[
{f:r`H_2O\rightleftharpoons H^++OH^-\qquad K_w=[H^+][OH^-]=1,0\cdot10^{-14}`},
r`Este producto se cumple **siempre** en agua a $25$ °C, haya lo que haya disuelto. Si sube el H^{+}, baja el OH^{−}. Es un balancín. Aunque se eche mucha sosa, siempre queda algún H^{+}, y aunque se eche mucho ácido, algún OH^{−}. En logaritmos: $pH+pOH=14$. Ácido significa $[H^+]>[OH^-]$; básico, al revés; neutro, iguales.`,
r`Para medir hay dos caminos. Los **indicadores** y las tiras de papel cambian de color y dan el pH con un error de media unidad. El **pH-metro** lo da con centésimas, si está calibrado. La lombarda sirve de indicador casero: su jugo es rojo con vinagre, morado en agua y verde con bicarbonato. Un tornasol solo distingue ácido de base; un papel universal mezcla varios colorantes y cubre toda la escala, pero con ella no se distingue un pH de $6,8$ de otro de $7,2$.`]}],
intermedio:[
{t:'Ácidos y bases fuertes',p:[
r`Se disocian por completo. HCl $0,020\ud{M}$ da $[H^+]=0,020$ y $pH=1,70$. NaOH $0,020\ud{M}$ da $pOH=1,70$ y $pH=12,30$. Con Ba(OH)_{2} $0,020\ud{M}$ hay **dos** OH^{−} por fórmula: $0,040\ud{M}$ y $pH=12,60$.`,
r`Al mezclar un ácido con una base primero se neutralizan los moles y después se calcula el pH de lo que sobra en el volumen total ([[Q05.08]]). Nunca se promedian los pH. $1\ud{L}$ de pH $2$ con $1\ud{L}$ de pH $4$ da $\frac{0,010+0,0001}{2}=0,00505\ud{M}$: pH $2,30$, no $3$.`]},
{t:'Muy diluido',p:[
r`¿HCl $10^{-8}\ud{M}$ tiene pH $8$? Un ácido no puede dar un pH básico. A esa concentración cuentan también los protones del agua. Se añade el balance de cargas, $[H^+]=[Cl^-]+[OH^-]$:`,
{f:r`h=c+\frac{K_w}{h}\;\Rightarrow\;h=\frac{c+\sqrt{c^2+4K_w}}{2}`},
r`Con $c=10^{-8}$, $h=1,05\cdot10^{-7}$ y $pH=6,98$. La corrección solo importa por debajo de $10^{-6}\ud{M}$.`]},
{t:'La temperatura mueve el siete',p:[
r`Partir el agua absorbe calor ($+55,8\ud{kJ/mol}$), así que $K_w$ crece al calentar:`,
{tabla:{cab:['T (°C)','K_{w}','pH neutro'],filas:[['0','1,1 · 10⁻¹⁵','7,47'],['25','1,0 · 10⁻¹⁴','7,00'],['37','2,4 · 10⁻¹⁴','6,81'],['100','5,5 · 10⁻¹³','6,13']]}},
r`El agua hirviendo tiene pH $6,1$ y **no** es ácida: tiene tantos OH^{−} como H^{+}. Que la sangre esté a $7,4$ la hace claramente básica a $37$ °C.`]}],
carrera:[
{t:'Dónde está el protón',p:[
r`Un H^{+} es un núcleo desnudo y no anda suelto. Se une al agua: H_{3}O^{+}, rodeado de tres moléculas más, H_{9}O_{4}^{+} (Eigen), o compartido entre dos, H_{5}O_{2}^{+} (Zundel). Las dos formas se intercambian en menos de un picosegundo. Escribir H^{+} es una abreviatura.`,
r`Conduce la electricidad unas cinco veces mejor de lo que correspondería a su tamaño, porque no viaja: **salta**. Una molécula recibe un protón por un lado y suelta otro por el contrario, como un cubo pasado de mano en mano. Es el mecanismo de **Grotthuss**, de 1806.`]},
{t:'pH es actividad',p:[
r`La definición oficial es $pH=-\log_{10}a_{H^+}$. Y tiene un problema: no se puede medir la actividad de **un solo** ion, porque nunca hay positivos sin negativos. Se resuelve con un convenio (Bates-Guggenheim) y unas disoluciones patrón. Con HCl $0,10\ud{M}$, $\gamma=0,80$ y el pH es $1,10$ en vez de $1,00$. En agua de mar se usan incluso escalas distintas, que se diferencian en más de $0,1$ unidades. Comparar datos sin mirar la escala ha dado disgustos en oceanografía, donde se persiguen cambios de dos milésimas al año.`,
r`Los pH **negativos** existen: el HCl concentrado, $12\ud{M}$, ronda $-1,1$ si se cuenta por concentración, y menos aún en actividad.`]},
{t:'Cómo funciona el pH-metro',p:[
r`Una membrana de vidrio de $0,1\ud{mm}$ intercambia H^{+} por las dos caras. Entre ellas aparece un voltaje de Nernst ([[Q08.05]]): $59,2\ud{mV}$ por unidad de pH a $25$ °C. Los errores típicos:`,
{lista:['No calibrar con dos patrones que encierren la medida, por ejemplo 4 y 7 para un zumo.','**Error alcalino**: por encima de pH 12, el vidrio confunde Na^{+} con H^{+} y marca de menos.','Guardarlo en agua destilada: se estropea la membrana. Va en KCl.','No compensar la temperatura: la pendiente cambia un 0,34 % por grado.']},
r`En agua casi pura no hay iones suficientes para cerrar el circuito, y la lectura baila sin fin.`]},
{t:'Agua y CO_{2}',p:[
r`El agua «pura» de laboratorio dejada al aire no marca $7$, sino $5,6$. Disuelve CO_{2}, que forma un poco de H_{2}CO_{3}. La lluvia limpia también tiene ese pH. Se llama lluvia ácida cuando baja de ahí por el SO_{2} y los óxidos de nitrógeno, hasta $4$ en los peores casos ([[Q13.09]]).`]}]},
formulas:[
{n:'pH',f:r`pH=-\log_{10}[H^+]`,d:'Con concentraciones en mol/L. En rigor, actividad.'},
{n:'Producto iónico',f:r`K_w=[H^+][OH^-]=1,0\cdot10^{-14}`,d:r`A $25$ °C. $pH+pOH=14,00$.`},
{n:'Ácido fuerte muy diluido',f:r`h=\frac{c+\sqrt{c^2+4K_w}}{2}`,d:r`Cambia algo solo si $c<10^{-6}\ud{M}$.`}],
ejemplo:{t:'Mezclar un ácido y una base',p:[
r`Se juntan $50,0\ud{mL}$ de HCl $0,100\ud{M}$ y $40,0\ud{mL}$ de NaOH $0,100\ud{M}$. ¿Qué pH queda? ¿Y si se añaden $10,1\ud{mL}$ más de NaOH?`,
{pasos:[
['Moles',r`$5,00\ud{mmol}$ de H^{+} y $4,00$ de OH^{−}. Sobran $1,00\ud{mmol}$ de H^{+}.`],
['pH',r`$\frac{1,00}{90,0}=0,0111\ud{M}$, y $pH=1,95$.`],
['Después',r`$5,01\ud{mmol}$ de OH^{−}: sobran $0,01$ en $100,1\ud{mL}$, $1,0\cdot10^{-4}\ud{M}$.`],
['pH',r`$pOH=4,00$ y $pH=10,00$.`]]}],
fin:[r`Diez mililitros lo llevan de $1,95$ a $10,00$. Neutralizar el $80\ud{\%}$ del ácido casi no se notaba. El salto es repentino, y de eso viven las valoraciones ([[Q07.09]]).`],
comprueba:[['-ln(1.00/90.0)/ln(10)',1.954,''],['14+ln(0.01/100.1)/ln(10)',10,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué pH tiene HNO_{3} $0,0050\ud{M}$?`,calc:'-ln(0.0050)/ln(10)',r:2.3,u:'',pista:'Es fuerte.',sol:r`$-\log_{10}0,0050=2,3$.`},
{nivel:'base',p:r`Una disolución tiene pH $11$. ¿Qué $[OH^-]$ hay, en mol/L?`,calc:'10^3*1e-6',r:.001,u:'',pista:r`$pOH=3$.`,sol:r`$10^{-3}=0,001\ud{mol/L}$.`},
{nivel:'intermedio',p:r`¿Qué pH tiene Ca(OH)_{2} $0,0100\ud{M}$ a $25$ °C?`,calc:'14+ln(0.0200)/ln(10)',r:12.3,u:'',pista:'Da dos OH^{−}.',sol:r`$[OH^-]=0,0200$, $pOH=1,70$ y $pH=12,3$.`},
{nivel:'intermedio',p:r`Se mezclan volúmenes iguales de dos ácidos fuertes de pH $1,00$ y $3,00$. ¿Qué pH resulta?`,calc:'-ln((0.1+0.001)/2)/ln(10)',r:1.3,u:'',pista:'Promedia concentraciones, no pH.',sol:r`$\frac{0,101}{2}=0,0505$, y $pH=1,3$.`},
{nivel:'carrera',p:r`¿Qué pH tiene NaOH $5,0\cdot10^{-8}\ud{M}$ a $25$ °C?`,calc:'14+ln((5.0e-8+sqrt((5.0e-8)^2+4e-14))/2)/ln(10)',r:7.11,u:'',pista:'Cuenta los OH^{−} del agua.',sol:r`$[OH^-]=1,28\cdot10^{-7}$, $pOH=6,89$ y $pH=7,11$.`},
{nivel:'carrera',p:r`Con $K_w=1,0\cdot10^{-14}$ a $298\ud{K}$ y $\Delta H=55,8\ud{kJ/mol}$, ¿qué pH neutro predice Van 't Hoff a $323\ud{K}$?`,calc:'7-55800/8.314*(1/298-1/323)/(2*ln(10))',r:6.62,u:'',pista:r`$pH=\frac12pK_w$.`,sol:r`$\ln\frac{K_2}{K_1}=1,743$: $pK_w=13,24$ y el neutro es $6,62$. El valor medido es $6,63$.`}],
errores:[
['Promediar pH','Se promedian moles de H^{+}, y después se toma el logaritmo.'],
['Pensar que pH 7 es siempre neutro','Solo a 25 °C.'],
['Creer que el pH va de 0 a 14 y no puede salirse','Es lo habitual en agua, no un límite.']],
test:[
['base','Pasar de pH 5 a pH 3 multiplica la acidez por…',['2','100','20'],1,'Dos ceros.'],
['base','En una disolución básica a 25 °C…',['no hay H^{+}','el pH es menor que 7','hay más OH^{−} que H^{+}'],2,'Siempre quedan algunos H^{+}.'],
['base','Si el pH es 9, el pOH es…',['5','9','−9'],0,'Suman 14.'],
['intermedio','El agua a 100 °C tiene pH 6,1 y es…',['ácida','neutra','básica'],1,'Hay los mismos H^{+} que OH^{−}.'],
['intermedio','HCl 10⁻⁹ M tiene un pH de…',['9','casi 7','5'],1,'Mandan los protones del agua.'],
['intermedio','Para el pH de una mezcla de ácido y base fuertes, primero…',['se restan los moles','se promedian los pH','se suman los volúmenes y se divide entre 14'],0,'Se neutralizan.'],
['carrera','El protón conduce tan bien porque…',['es la partícula más ligera y nada muy rápido','tiene dos cargas','salta de molécula en molécula'],2,'Mecanismo de Grotthuss.'],
['carrera','Un pH-metro responde a…',['la concentración exacta','los moles totales','la actividad de H^{+}'],2,'Con un convenio para un solo ion.'],
['carrera','La lluvia limpia tiene pH 5,6 por…',['el CO_{2} disuelto','el ozono','la sal marina'],0,'Forma ácido carbónico.']],
resumen:['El pH es el exponente de la concentración de H^{+} con el signo cambiado.','En agua a 25 °C, pH y pOH suman 14.','Primero se neutralizan moles y después se calcula el pH.','Neutro es igualdad de H^{+} y OH^{−}, y depende de la temperatura.'],
fuentes:[['OpenStax · Química 2ed, 14.2 pH y pOH',OS+'14-2-ph-y-poh'],['Wikipedia · PH',wiki('PH')],['Wikipedia · Autoionización del agua',wiki('Autoionización del agua')]]
})

ampliar('Q07.06',{
minutos:55,
pregunta:'¿Por qué se puede beber vinagre y no ácido clorhídrico de la misma concentración?',
clave:r`Porque el vinagre solo suelta una parte pequeña de sus protones: menos del $1\ud{\%}$ en un vinagre de mesa. Es un ácido **débil** y su reparto lo fija una constante, $K_a$. Con ella y la concentración se calcula el pH. Cuanto más se diluye un ácido débil, mayor es la parte que se separa.`,
objetivos:['Calcular el pH de ácidos y bases débiles.','Usar el grado de disociación.','Tratar ácidos con varios protones.','Dibujar e interpretar un diagrama de especies.'],
requiere:['Q07.05'],
abre:['Q07.07','Q07.08','Q12.01'],
matematicas:[
{t:'La raíz de un producto',p:[
r`Si $\frac{x^2}{c}=K$, $x=\sqrt{Kc}$. Para raíces de potencias de diez conviene un exponente par: $\sqrt{1,8\cdot10^{-6}}=1,34\cdot10^{-3}$.`]},
{t:'Repartir entre dos',p:[
r`Si $\frac{b}{a}=r$ y $a+b=1$, entonces $b=\frac{r}{1+r}$ y $a=\frac{1}{1+r}$. Con $r=4$, un $80\ud{\%}$ y un $20$.`]}],
niveles:{
base:[
{t:'Fuerte no es concentrado',p:[
r`Un ácido **fuerte** suelta todos sus protones. Uno **débil**, unos pocos, y el resto se queda entero:`,
{f:r`HA\rightleftharpoons H^++A^-\qquad K_a=\frac{[H^+][A^-]}{[HA]}`},
{tabla:{cab:['Ácido','K_{a}','pK_{a}','Dónde'],filas:[['Fluorhídrico, HF','6,8 · 10⁻⁴','3,17','Grabar vidrio'],['Láctico','1,4 · 10⁻⁴','3,86','Yogur'],['Acético','1,8 · 10⁻⁵','4,76','Vinagre'],['Carbónico (1.º)','4,5 · 10⁻⁷','6,35','Refrescos, sangre'],['Amonio, NH_{4}^{+}','5,6 · 10⁻¹⁰','9,25','Abonos']]}},
r`Débil no significa inofensivo: el HF atraviesa la piel y ataca el calcio de los huesos. Precisamente por ir casi todo sin carga penetra mejor. Las quemaduras apenas duelen al principio y necesitan un gel de calcio y atención médica inmediata.`]},
{t:'Cómo se nota la diferencia',p:[
r`Dos vasos con la misma concentración, uno de HCl y otro de acético, se distinguen sin pH-metro. Al meter una cinta de magnesio, el primero burbujea con furia y el segundo, despacio. Una bombilla conectada a través del líquido brilla con el HCl y apenas se enciende con el acético, porque hay cien veces menos iones. Pero si se espera, los dos vasos sueltan **el mismo volumen** de hidrógeno. El ácido débil tiene los protones guardados, no le faltan. La fuerza cambia la rapidez del ataque y el pH; la cantidad de producto depende solo de los moles de ácido que se pusieron al principio.`]},
{t:'El pH de un vinagre',p:[
r`Un vinagre lleva unos $0,80\ud{M}$ de ácido acético. Se separa una cantidad $x$, y $\frac{x^2}{0,80-x}=1,8\cdot10^{-5}$. Como $x$ es pequeña:`,
{f:r`x\approx\sqrt{1,8\cdot10^{-5}\cdot0,80}=3,8\cdot10^{-3}\;\Rightarrow\;pH=2,42`},
r`Se ha separado el $0,47\ud{\%}$. Un HCl igual de concentrado tendría pH $0,1$: doscientas veces más H^{+}. Pero para **neutralizarlos** hace falta la misma sosa, porque según se gastan los protones libres el ácido débil va soltando los demás.`]}],
intermedio:[
{t:'Grado de disociación',p:[
r`$\alpha=\frac xc$ cumple $K_a=\frac{c\alpha^2}{1-\alpha}$, la **ley de dilución** de Ostwald. Al diluir, $\alpha$ crece:`,
{tabla:{cab:['c de acético (M)','α','pH'],filas:[['1','0,42 %','2,37'],['0,1','1,3 %','2,87'],['0,01','4,2 %','3,38'],['0,0001','34 %','4,46']]}},
r`Diluir diez veces sube el pH solo **media** unidad, no una. La aproximación de la raíz falla en las últimas filas. Una regla: vale si $\frac{c}{K_a}>400$.`,
r`¿Por qué se separa más al diluir? Por Le Châtelier ([[Q07.02]]). A la derecha hay dos partículas y a la izquierda, una. Con más espacio, a los iones les cuesta más encontrarse para volver a unirse. En el límite de dilución infinita todo ácido débil estaría disociado, aunque para entonces el pH ya lo marca el agua.`]},
{t:'Bases débiles',p:[
r`Se hace igual, con OH^{−}. NH_{3} + H_{2}O ⇌ NH_{4}^{+} + OH^{−}, $K_b=1,8\cdot10^{-5}$. Para $0,10\ud{M}$: $[OH^-]=1,3\cdot10^{-3}$, $pOH=2,87$ y $pH=11,13$.`,
r`Entre un ácido y su base conjugada hay un vínculo exacto: $K_aK_b=K_w$, es decir, $pK_a+pK_b=14$. Basta una tabla, y sirve para comprobar el sentido de lo que se obtiene: cuanto más débil es un ácido, más fuerte es la base que deja. El amoniaco tiene $pK_b=4,75$ y el amonio, $pK_a=9,25$.`]},
{t:'Quién predomina',p:[
r`Del mismo equilibrio sale $\frac{[A^-]}{[HA]}=10^{pH-pK_a}$. Si el pH es igual al $pK_a$, mitad y mitad. Una unidad por encima, diez a uno. La aspirina ($pK_a=3,5$) va sin carga en el estómago y con carga en el intestino. Muchos anestésicos locales son bases con $pK_a$ cerca de $8$: en un tejido infectado, más ácido, casi todo queda con carga, no atraviesa la membrana del nervio y la anestesia **prende peor**.`]}],
carrera:[
{t:'Varios protones',p:[
r`El fosfórico tiene tres: $pK_a$ de $2,15$, $7,20$ y $12,35$. Cada uno cuesta más que el anterior, porque se arranca una carga positiva de algo ya negativo. El pH lo decide casi siempre el primero. La fracción de cada especie, con $h=[H^+]$:`,
{f:r`\alpha_1=\frac{K_1h}{h^2+K_1h+K_1K_2}\quad\text{(especie intermedia de un ácido con dos protones)}`},
{figura:grafica({x:[0,14],y:[0,1.05],ejeX:'pH',ejeY:'fracción',titulo:'Especies del ácido fosfórico',series:[0,1,2,3].map(i=>({f:p=>{const h=10**-p,k=[10**-2.15,10**-7.2,10**-12.35],t=[h**3,h*h*k[0],h*k[0]*k[1],k[0]*k[1]*k[2]];return t[i]/(t[0]+t[1]+t[2]+t[3])},nombre:['H₃PO₄','H₂PO₄⁻','HPO₄²⁻','PO₄³⁻'][i]})),marcas:[{x:7.4,y:.61,texto:'sangre'}]}),pie:'Las curvas se cruzan en cada pKₐ. En la sangre conviven H₂PO₄⁻ y HPO₄²⁻.'},
r`Si los $pK_a$ están separados más de tres unidades se tratan como ácidos independientes. En el cítrico ($3,13$, $4,76$ y $6,40$) no: hay que resolver el sistema entero. El sulfúrico es un caso mixto: el primer protón sale por completo y el segundo tiene $pK_a=1,99$. En H_{2}SO_{4} $0,010\ud{M}$ no hay $0,020\ud{M}$ de H^{+}, como se suele escribir, sino $0,0142$.`]},
{t:'El método exacto',p:[
r`Siempre se puede plantear lo mismo: constantes, **balance de masa** ($c=[HA]+[A^-]$) y **balance de cargas** ($[H^+]=[A^-]+[OH^-]$). Para un ácido débil sale una cúbica:`,
{f:r`h^3+K_ah^2-(K_w+K_ac)h-K_aK_w=0`},
r`Con ella se ve cuándo cae cada aproximación. Si el ácido es muy débil y está muy diluido ($K_ac<10^{-12}$), hay que contar el agua: $h=\sqrt{K_ac+K_w}$. Un ordenador la resuelve por bisección en milisegundos: el balance de cargas es una función que crece con $h$ y solo tiene un cero.`]},
{t:'Medir una constante',p:[
{lista:['**Valorando**: en la mitad del camino, pH = pK_{a} ([[Q07.09]]).','**Conductividad**: solo conducen los iones; el cociente con la conductividad a dilución infinita da α.','**Espectro**: si HA y A^{−} tienen distinto color, se mide la proporción a varios pH.']},
r`En las proteínas, el $pK_a$ de un grupo depende de su vecindario. Una lisina normal tiene $10,5$; metida en un hueco sin agua junto a otra carga positiva puede bajar a $6$, y con eso una enzima consigue una base justo donde la necesita ([[Q12.05]]).`]}]},
formulas:[
{n:'Ácido débil',f:r`[H^+]\approx\sqrt{K_ac}`,d:r`Si $\frac{c}{K_a}>400$ y no está muy diluido.`},
{n:'Exacta sin contar el agua',f:r`x=\frac{-K_a+\sqrt{K_a^2+4K_ac}}{2}`,d:'Vale casi siempre.'},
{n:'Par conjugado',f:r`K_aK_b=K_w`,d:r`$pK_a+pK_b=14,00$ a $25$ °C.`},
{n:'Reparto',f:r`\frac{[A^-]}{[HA]}=10^{pH-pK_a}`,d:'Fija qué forma domina.'}],
ejemplo:{t:'Un ácido no tan débil',p:[
r`Calcula el pH de HF $0,050\ud{M}$ ($K_a=6,8\cdot10^{-4}$) con la raíz y con la fórmula completa.`,
{pasos:[
['Aproximado',r`$\sqrt{6,8\cdot10^{-4}\cdot0,050}=5,83\cdot10^{-3}$: pH $2,23$.`],
['Comprobar',r`Es el $11,7\ud{\%}$ de $0,050$. Demasiado: no se puede despreciar.`],
['Completo',r`$x=\frac{-6,8\cdot10^{-4}+\sqrt{4,6\cdot10^{-7}+1,36\cdot10^{-4}}}{2}=5,50\cdot10^{-3}$.`],
['pH',r`$2,26$, con un $11,0\ud{\%}$ disociado.`]]}],
fin:[r`La diferencia en pH es pequeña, $0,03$, pero en concentración es un $6\ud{\%}$. En un cálculo de laboratorio importa.`],
comprueba:[['(-6.8e-4+sqrt((6.8e-4)^2+4*6.8e-4*0.050))/2',5.501e-3,''],['-ln(5.501e-3)/ln(10)',2.26,'']]},
ejercicios:[
{nivel:'base',p:r`Un ácido débil $0,20\ud{M}$ tiene $[H^+]=0,0020\ud{M}$. ¿Qué porcentaje está disociado?`,calc:'100*0.0020/0.20',r:1,u:'',pista:'Separado entre total.',sol:r`$\frac{0,0020}{0,20}=1\ud{\%}$.`},
{nivel:'base',p:r`El ion cianuro tiene $pK_b=4,79$. ¿Qué $pK_a$ tiene el HCN?`,calc:'14-4.79',r:9.21,u:'',pista:'Suman 14.',sol:r`$14,00-4,79=9,21$.`},
{nivel:'intermedio',p:r`¿Qué pH tiene ácido láctico $0,10\ud{M}$ ($K_a=1,4\cdot10^{-4}$)?`,calc:'-ln((-1.4e-4+sqrt((1.4e-4)^2+4*1.4e-4*0.10))/2)/ln(10)',r:2.44,u:'',pista:'Usa la fórmula completa.',sol:r`$x=3,67\cdot10^{-3}$ y $pH=2,44$.`},
{nivel:'intermedio',p:r`¿Qué porcentaje de aspirina ($pK_a=3,5$) está sin carga a pH $1,5$?`,calc:'100/(1+10^(-2))',r:99,u:'',pista:r`$\frac{[A^-]}{[HA]}=10^{-2}$.`,sol:r`$\frac{1}{1,01}=99\ud{\%}$.`},
{nivel:'carrera',p:r`A pH $7,40$, ¿qué porcentaje del fosfato está como HPO_{4}^{2−}? ($pK_2=7,20$; las otras formas se desprecian.)`,calc:'100*exp(0.20*ln(10))/(1+exp(0.20*ln(10)))',r:61.3,u:'',pista:r`$10^{0,20}$.`,sol:r`$\frac{1,585}{2,585}=61,3\ud{\%}$.`},
{nivel:'carrera',p:r`¿Qué pH tiene fenol $1,0\cdot10^{-4}\ud{M}$ ($K_a=1,1\cdot10^{-10}$), contando el agua?`,calc:'-ln(sqrt(1.1e-10*1.0e-4+1e-14))/ln(10)',r:6.84,u:'',pista:r`$h=\sqrt{K_ac+K_w}$.`,sol:r`$\sqrt{2,1\cdot10^{-14}}=1,45\cdot10^{-7}$: $pH=6,84$. Sin contarla saldría $6,98$.`}],
errores:[
['Confundir débil con diluido','El vinagre concentrado sigue siendo débil.'],
['Usar la raíz sin comprobar','Si pasa del 5 %, hay que resolver la ecuación completa.'],
['Sumar los protones de un ácido poliprótico','El segundo y el tercero apenas se sueltan.']],
test:[
['base','Un ácido débil en agua está…',['casi todo sin disociar','totalmente disociado','sin reaccionar en absoluto'],0,'Solo se separa una pequeña parte.'],
['base',r`Mayor $K_a$ significa ácido…`,['más diluido','más débil','más fuerte'],2,'Suelta más protones.'],
['base','Para neutralizar 1 mol de acético hace falta…',['menos NaOH que para 1 mol de HCl','el mismo NaOH que para 1 mol de HCl','nada, porque es débil'],1,'Acaba soltando todos.'],
['intermedio','Al diluir un ácido débil, la fracción disociada…',['disminuye','aumenta','no cambia'],1,'Ley de dilución de Ostwald.'],
['intermedio',r`A $pH=pK_a$ hay…`,['solo HA','diez veces más A^{−} que HA','la misma cantidad de HA y A^{−}'],2,r`$10^0=1$.`],
['intermedio','En un tejido infectado la anestesia local prende peor porque…',['queda más base con carga','el nervio está dormido','la sangre se la lleva toda'],0,'La forma con carga no cruza la membrana.'],
['carrera',r`¿Por qué $K_{a2}<K_{a1}$?`,['Porque hay menos agua','Se arranca un protón de un ion negativo','Porque el segundo protón pesa más'],1,'La atracción eléctrica lo retiene.'],
['carrera','El balance de cargas dice que…',['suman cero los pH','hay tantas moléculas como iones','las cargas positivas y negativas son iguales'],2,'La disolución es neutra.'],
['carrera','Una lisina enterrada en una proteína puede tener…',[r`un $pK_a$ mucho menor`,r`el mismo $pK_a$ siempre`,'carga negativa'],0,'El entorno sin agua no estabiliza la carga.']],
resumen:['Un ácido débil suelta solo una parte de sus protones.','La raíz de K por c da el pH si la disociación es pequeña.','El pH frente al pKₐ dice qué forma predomina.','Los protones sucesivos cuestan cada vez más.'],
fuentes:[['OpenStax · Química 2ed, 14.3 Fuerza relativa de los ácidos y las bases',OS+'14-3-fuerza-relativa-de-los-acidos-y-las-bases'],['OpenStax · Química 2ed, 14.5 Ácidos polipróticos',OS+'14-5-acidos-poliproticos'],['Wikipedia · Constante de disociación ácida',wiki('Constante de disociación ácida')]]
})

ampliar('Q07.07',{
minutos:45,
pregunta:'¿Por qué el agua con bicarbonato es básica si el bicarbonato es una sal?',
clave:r`Porque sus iones no son espectadores. El ion de un ácido débil quiere recuperar su protón y se lo quita al agua, dejando OH^{−}. A eso se le llama **hidrólisis**. Para saber si una sal es ácida, básica o neutra basta mirar de dónde vino cada ion: el del ácido o la base **débil** es el que manda.`,
objetivos:['Predecir si una sal es ácida, básica o neutra.','Calcular el pH de una sal.','Tratar sales anfóteras y de dos iones débiles.','Entender la acidez de los iones metálicos.'],
requiere:['Q07.06'],
abre:['Q07.09','Q09.07','Q13.10'],
matematicas:[
{t:'La media de dos logaritmos',p:[
r`$\sqrt{ab}$ en logaritmos es una media: $\log\sqrt{ab}=\frac{\log a+\log b}{2}$. Por eso $h=\sqrt{K_1K_2}$ se escribe $pH=\frac{pK_1+pK_2}{2}$.`]}],
niveles:{
base:[
{t:'Mirar a los padres',p:[
r`Toda sal viene de un ácido y una base. El ion que procede de un compañero **fuerte** no reacciona con el agua. El que viene de uno **débil**, sí.`,
{tabla:{cab:['Sal','Ácido','Base','Disolución'],filas:[['NaCl','HCl, fuerte','NaOH, fuerte','Neutra'],['CH_{3}COONa','Acético, débil','NaOH, fuerte','Básica'],['NH_{4}Cl','HCl, fuerte','NH_{3}, débil','Ácida'],['CH_{3}COONH_{4}','Acético, débil','NH_{3}, débil','Depende: casi neutra']]}},
r`Una regla corta: **gana el fuerte**. Si el ácido era fuerte y la base débil, la sal es ácida.`]},
{t:'Por qué ocurre',p:[
{f:r`CH_3COO^-+H_2O\rightleftharpoons CH_3COOH+OH^-`},
r`El acetato es la base conjugada de un ácido débil, así que es una base, aunque floja. El sodio solo mira. Reacciona una parte muy pequeña de los acetatos, pero basta para que haya más OH^{−} que en el agua pura. El cloruro es la base conjugada de un ácido fortísimo: no quiere el protón para nada.`,
r`Esto explica cosas de casa. El jabón es la sal de un ácido graso y por eso sus disoluciones son básicas y resecan la piel. El carbonato de sodio, la **sosa** de lavar, quita la grasa por lo mismo. Y el sulfato de amonio acidifica el suelo: con ese pH el aluminio de la tierra se disuelve, llega a los pétalos de las hortensias y las vuelve azules. En un suelo con cal salen rosas.`,
r`Conviene no confundir «sal neutra» con «sal sin peligro» ni «sal básica» con «tóxica». La palabra solo habla del pH que deja en el agua.`]}],
intermedio:[
{t:'La cuenta',p:[
r`Primero se separa la sal en sus iones, que en agua es un proceso completo. Después se busca cuál de los dos reacciona. Con ese ion se hace la tabla de siempre, sin olvidar que el otro sigue en el agua sin hacer nada. Es la de un ácido o una base débil, con la constante del conjugado: $K_b=\frac{K_w}{K_a}$. Para acetato de sodio $0,10\ud{M}$:`,
{f:r`K_b=\frac{10^{-14}}{1,8\cdot10^{-5}}=5,6\cdot10^{-10},\qquad[OH^-]=\sqrt{5,6\cdot10^{-10}\cdot0,10}=7,5\cdot10^{-6}`},
r`$pOH=5,13$ y $pH=8,87$. Solo reacciona uno de cada $13\,000$ iones. Cuanto más débil es el ácido, más básica es su sal: el NaCN $0,10\ud{M}$ llega a $11,1$. Si se acidifica, el cianuro se convierte en HCN, un gas mortal. Nunca se mezcla con ácidos.`]},
{t:'Sales que pueden hacer las dos cosas',p:[
r`El HCO_{3}^{−} puede **dar** un protón o **recibirlo**. Se comparan sus dos tendencias: como ácido, $pK_{a2}=10,33$; como base, $pK_b=14-6,35=7,65$. Gana la base, porque su constante es mayor. El pH apenas depende de la concentración:`,
{f:r`pH\approx\frac{pK_{a1}+pK_{a2}}{2}=\frac{6,35+10,33}{2}=8,34`},
r`Para el NaH_{2}PO_{4}: $\frac{2,15+7,20}{2}=4,68$, ácida. Para el Na_{2}HPO_{4}: $\frac{7,20+12,35}{2}=9,78$, básica. La misma fórmula da el pH al que un aminoácido no tiene carga neta ([[Q12.02]]).`]}],
carrera:[
{t:'Los metales también son ácidos',p:[
r`FeCl_{3} $0,10\ud{M}$ tiene pH $1,6$ aproximadamente, más ácido que el vinagre. El Fe^{3+} se rodea de seis aguas ([[Q09.07]]). Tan pequeño y con tanta carga, tira de los electrones del oxígeno, y un H se suelta:`,
{f:r`[Fe(H_2O)_6]^{3+}\rightleftharpoons[Fe(H_2O)_5OH]^{2+}+H^+\qquad pK_a\approx2,2`},
{tabla:{cab:['Ion','Carga / radio (e/pm)','pK_{a}'],filas:[['Na^{+}','0,010','14,2'],['Mg^{2+}','0,028','11,4'],['Zn^{2+}','0,027','9,0'],['Al^{3+}','0,056','5,0'],['Fe^{3+}','0,047','2,2']]}},
r`La relación entre carga y tamaño orienta, pero no lo explica todo: el Fe^{3+} gana al Al^{3+} porque además forma enlaces algo covalentes con el oxígeno. Al subir el pH, las especies se van uniendo por puentes OH hasta formar barro de hidróxido. Con sales de aluminio se hace a propósito en las **depuradoras** de agua potable: ese gel arrastra la suciedad ([[Q13.10]]).`]},
{t:'Las dos partes débiles',p:[
r`En NH_{4}CN reaccionan los dos iones y uno empuja al otro: $pH\approx7+\frac12(pK_a-pK_b)$, con $pK_a$ del ácido débil y $pK_b$ de la base débil. Para el cianuro de amonio, $7+\frac12(9,21-4,75)=9,23$. Para el acetato, $7+\frac12(4,76-4,75)=7,00$: neutro por casualidad. La concentración no aparece, pero el **grado** de hidrólisis es enorme comparado con el de una sal con un solo ion débil: un $48\ud{\%}$ en el primero y un $0,6$ en el segundo.`]},
{t:'Cuándo falla la media',p:[
r`La expresión completa para una sal anfótera de concentración $c$ es:`,
{f:r`h=\sqrt{\frac{K_1K_2c+K_1K_w}{K_1+c}}`},
r`Se reduce a $\sqrt{K_1K_2}$ si $K_2c\gg K_w$ y $c\gg K_1$. Para NaH_{2}PO_{4} $0,010\ud{M}$ la segunda condición no se cumple, porque $K_1=0,0071$. Sale $4,79$ en lugar de $4,68$. No es mucho, pero un pH-metro lo ve. La regla práctica es que la media acierta por encima de $0,1\ud{M}$ y se va desviando hacia $7$ al diluir, como cualquier otra disolución.`]},
{t:'Hidrólisis con otro sentido',p:[
r`La palabra también se usa para romper una molécula con agua: un éster en ácido y alcohol, el ATP en ADP y fosfato, el almidón en azúcares. Tienen en común que el agua es un reactivo. Lo demás es distinto: estas suelen ser lentas y necesitan catalizador, y la de los iones es instantánea.`]}]},
formulas:[
{n:'Anión de ácido débil',f:r`[OH^-]\approx\sqrt{\frac{K_w}{K_a}c}`,d:'La disolución es básica.'},
{n:'Catión de base débil',f:r`[H^+]\approx\sqrt{\frac{K_w}{K_b}c}`,d:'La disolución es ácida.'},
{n:'Sal anfótera',f:r`pH\approx\frac{pK_{a1}+pK_{a2}}{2}`,d:'Los dos pKₐ que rodean a esa especie.'},
{n:'Dos iones débiles',f:r`pH\approx7+\frac{pK_a-pK_b}{2}`,d:r`A $25$ °C y a partes iguales.`}],
ejemplo:{t:'El pH de una lejía recién hecha',p:[
r`Una lejía contiene hipoclorito de sodio, NaClO, $0,70\ud{M}$. El HClO tiene $K_a=3,0\cdot10^{-8}$. ¿Qué pH tendría por hidrólisis? ¿Qué parte del cloro está como HClO?`,
{pasos:[
['Constante básica',r`$\frac{10^{-14}}{3,0\cdot10^{-8}}=3,33\cdot10^{-7}$.`],
['OH^{−}',r`$\sqrt{3,33\cdot10^{-7}\cdot0,70}=4,83\cdot10^{-4}\ud{M}$.`],
['pH',r`$pOH=3,32$ y $pH=10,68$.`],
['HClO',r`$\frac{4,83\cdot10^{-4}}{0,70}=0,069\ud{\%}$.`]]}],
fin:[r`Los fabricantes añaden NaOH hasta pH $12$ para que dure más. El que desinfecta bien es el HClO, sin carga: por eso la lejía **diluida** en agua, con un pH más bajo, mata más microbios por gramo de cloro que concentrada. Con ácido fuerte se pasaría a Cl_{2}, un gas tóxico.`],
comprueba:[['14+ln(sqrt(1e-14/3.0e-8*0.70))/ln(10)',10.68,''],['100*sqrt(1e-14/3.0e-8*0.70)/0.70',.069,'']]},
ejercicios:[
{nivel:'base',p:r`El fluoruro es la base conjugada del HF ($K_a=6,8\cdot10^{-4}$). ¿Cuánto vale su $K_b$, multiplicada por $10^{11}$?`,calc:'1e-14/6.8e-4*1e11',r:1.47,u:'',pista:r`$K_w/K_a$.`,sol:r`$1,47\cdot10^{-11}$: $1,47$. Una base muy floja.`},
{nivel:'base',p:r`¿Qué pH tiene NH_{4}Cl $0,18\ud{M}$ si $[H^+]=1,0\cdot10^{-5}\ud{M}$?`,calc:'-ln(1.0e-5)/ln(10)',r:5,u:'',pista:'El dato ya es la concentración de protones.',sol:r`$pH=5$: ácida, como corresponde a la sal de una base débil.`},
{nivel:'intermedio',p:r`¿Qué pH tiene NaCN $0,10\ud{M}$ ($pK_a=9,21$)?`,calc:'14+ln(sqrt(1e-14*exp(9.21*ln(10))*0.10))/ln(10)',r:11.1,u:'',pista:r`$K_b=10^{-4,79}$.`,sol:r`$[OH^-]=1,27\cdot10^{-3}$, $pOH=2,90$ y $pH=11,1$.`},
{nivel:'intermedio',p:r`El hidrogenoftalato de potasio es anfótero, con $pK_a$ de $2,95$ y $5,41$. ¿Qué pH da?`,calc:'(2.95+5.41)/2',r:4.18,u:'',pista:'La media.',sol:r`$\frac{2,95+5,41}{2}=4,18$. El patrón comercial es $4,01$ por el efecto de la actividad.`},
{nivel:'carrera',p:r`¿Qué pH tiene AlCl_{3} $0,10\ud{M}$ con $K_a=1,0\cdot10^{-5}$ para el ion hidratado?`,calc:'-ln(sqrt(1.0e-5*0.10))/ln(10)',r:3,u:'',pista:'Es un ácido débil corriente.',sol:r`$\sqrt{10^{-6}}=10^{-3}$: $pH=3$.`},
{nivel:'carrera',p:r`Para NaH_{2}PO_{4} $0,0010\ud{M}$ ($K_1=7,1\cdot10^{-3}$, $K_2=6,3\cdot10^{-8}$), ¿qué pH da la fórmula completa?`,calc:'-ln(sqrt((7.1e-3*6.3e-8*0.0010+7.1e-3*1e-14)/(7.1e-3+0.0010)))/ln(10)',r:5.13,u:'',pista:'Aquí c es menor que la primera constante.',sol:r`$h=7,43\cdot10^{-6}$ y $pH=5,13$. La media simple diría $4,67$.`}],
errores:[
['Decir que toda sal es neutra','Solo si los dos iones vienen de compañeros fuertes.'],
['Creer que el Na^{+} hace básica la disolución','El responsable es el anión.'],
['Usar la constante del ácido para calcular la base',r`Hay que pasar por $K_w$.`]],
test:[
['base','El NH_{4}NO_{3} en agua da un medio…',['básico','neutro','ácido'],2,'El amonio viene de una base débil.'],
['base','¿Qué ion no reacciona con el agua?',['El cloruro','El carbonato','El acetato'],0,'Es el conjugado de un ácido fuerte.'],
['base','El jabón da disoluciones básicas porque es sal de…',['un ácido fuerte y una base débil','un ácido débil y una base fuerte','dos ácidos'],1,'Un ácido graso con sosa.'],
['intermedio','¿Qué sal es más básica a igual concentración?',['La del ácido más débil','La del ácido más fuerte','Las dos igual'],0,'Su base conjugada es más fuerte.'],
['intermedio','El pH de una disolución de NaHCO_{3} depende sobre todo de…',['su concentración','la cantidad de sodio disuelto','los dos pKₐ del carbónico'],2,'Es aproximadamente la media.'],
['intermedio','Mezclar cianuros con ácido es peligroso porque…',['se calienta','se libera HCN','explota el sodio'],1,'El cianuro recupera su protón.'],
['carrera','El Fe^{3+} acidifica el agua porque…',['contiene protones','tira de los electrones del agua que lo rodea','oxida el agua al instante'],1,'Debilita los enlaces O–H.'],
['carrera','El acetato de amonio es casi neutro porque…',[r`$pK_a$ y $pK_b$ coinciden`,'sus iones no se hidrolizan','ambos iones vienen de fuertes'],0,'Los dos reaccionan por igual.'],
['carrera','La media de los pKₐ falla cuando…',['la temperatura es de 25 °C','hay dos protones','la sal está muy diluida'],2,'Ya no se pueden despreciar K₁ ni el agua.']],
resumen:['El ion que viene de un compañero débil reacciona con el agua.','Anión de ácido débil, básica; catión de base débil, ácida.','En sales anfóteras, el pH es casi la media de los dos pKₐ.','Los cationes pequeños y muy cargados son ácidos.'],
fuentes:[['OpenStax · Química 2ed, 14.4 Hidrólisis de sales',OS+'14-4-hidrolisis-de-sales'],['Wikipedia · Hidrólisis',wiki('Hidrólisis')],['Wikipedia · Constante de disociación ácida',wiki('Constante de disociación ácida')]]
})

ampliar('Q07.08',{
minutos:50,
pregunta:'¿Cómo consigue la sangre no cambiar de pH aunque se corra una maratón?',
clave:r`Con una **disolución reguladora** o tampón: una mezcla de un ácido débil y su base conjugada. Si llegan protones, los recoge la base. Si llega OH^{−}, lo neutraliza el ácido. Lo que cambia es la proporción entre los dos, y como el pH depende del **logaritmo** de esa proporción, apenas se mueve.`,
objetivos:['Explicar cómo funciona un tampón.','Usar la ecuación de Henderson-Hasselbalch.','Preparar uno y calcular su capacidad.','Entender el tampón abierto de la sangre.'],
requiere:['Q07.06','Q07.02'],
abre:['Q07.09','Q11.03','Q12.01'],
matematicas:[
{t:'El logaritmo aplasta',p:[
r`Si una proporción pasa de $1$ a $1,5$, su logaritmo pasa de $0$ a $0,18$. De $1$ a $10$, a $1$. Grandes cambios en la proporción son pequeños en el logaritmo. Ese es todo el truco.`]}],
niveles:{
base:[
{t:'Una esponja de protones',p:[
r`Una gota de HCl concentrado en un litro de agua baja el pH de $7$ a $3,2$. En un litro de un tampón de acetato, ni se nota: de $4,76$ a $4,75$. Dentro hay mucho CH_{3}COOH y mucho CH_{3}COO^{−}:`,
{lista:['Llega H^{+}: CH_{3}COO^{−} + H^{+} → CH_{3}COOH.','Llega OH^{−}: CH_{3}COOH + OH^{−} → CH_{3}COO^{−} + H_{2}O.']},
r`Un ácido fuerte con su sal no sirve: el Cl^{−} no quiere el protón. Hace falta un par **débil**, y con cantidades parecidas de los dos.`,
r`Es como una cuenta corriente con dinero y crédito a la vez: aguanta ingresos y pagos sin que el saldo se vuelva loco. Un ácido débil solo tiene lo segundo, y su sal sola, lo primero. Juntos cubren los dos sentidos.`,
r`Hay tampones en todas partes. La saliva protege los dientes del ácido de los refrescos con bicarbonato y fosfato. El suelo con caliza resiste la lluvia ácida, y el de granito no: por eso los lagos de Escandinavia se acidificaron en los años setenta y los de la meseta caliza, no. Las lentillas, los colirios y los sueros llevan tampón para no irritar.`]},
{t:'Calcular el pH',p:[
{f:r`pH=pK_a+\log_{10}\frac{[A^-]}{[HA]}`},
r`Es la constante de acidez en logaritmos: la ecuación de **Henderson-Hasselbalch**. Con $0,20\ud{M}$ de acetato y $0,10$ de acético, $4,76+\log2=5,06$.`,
r`Se pueden usar **moles** en vez de concentraciones, porque el volumen es el mismo para los dos y se va. Eso significa también que diluir un tampón casi no cambia su pH, aunque sí su aguante. Con diez veces más base que ácido, el pH sube solo una unidad respecto al $pK_a$. Con diez veces menos, baja una. Fuera de ese margen uno de los dos escasea y la mezcla deja de proteger por ese lado.`]}],
intermedio:[
{t:'Prepararlo',p:[
{pasos:[
['Elegir el par',r`Con un $pK_a$ a menos de una unidad del pH buscado.`],
['Calcular la proporción',r`$10^{pH-pK_a}$.`],
['Elegir la concentración','Entre 10 y 100 mM en biología. Más aguanta más, pero molesta a las proteínas.'],
['Mezclar','Los dos componentes, o uno solo y añadir NaOH o HCl hasta llegar.'],
['Ajustar','Con el pH-metro, a la temperatura de uso.']]},
{tabla:{cab:['Tampón',r`$pK_a$ a 25 °C`,'Uso'],filas:[['Acetato','4,76','Tintes, enzimas ácidas'],['Fosfato','7,20','Biología general'],['Tris','8,07','ADN y proteínas'],['Borato','9,24','Electroforesis'],['Amonio','9,25','Valorar calcio']]}},
r`El Tris es muy sensible a la temperatura: baja $0,028$ por grado. Ajustado a $8,0$ en la mesa, en la nevera está a $8,6$.`]},
{t:'Aguantar un golpe',p:[
r`Un litro con $0,10\ud{mol}$ de cada componente recibe $0,020\ud{mol}$ de HCl. La base baja a $0,080$ y el ácido sube a $0,120$: $pH=4,76+\log\frac{0,080}{0,120}=4,58$. En agua pura habría bajado a $1,7$.`,
r`Si se echan $0,10\ud{mol}$, se acaba la base y el tampón muere. La **capacidad** no es infinita: depende de cuántos moles hay. Dos tampones con el mismo pH pueden aguantar cantidades muy distintas, igual que dos depósitos llenos a la mitad pueden tener muy distinto tamaño. Al diseñar un experimento se calcula primero cuánto ácido va a producir la reacción y se pone al menos diez veces más de tampón.`]}],
carrera:[
{t:'Capacidad tamponante',p:[
r`Se define como los moles de base por litro que suben el pH una unidad, en el límite: $\beta=\frac{\dd C_b}{\dd pH}$.`,
{f:r`\beta=2,303\left([H^+]+[OH^-]+\frac{C\,K_a[H^+]}{(K_a+[H^+])^2}\right)`},
{figura:grafica({x:[0,14],y:[0,.12],ejeX:'pH',ejeY:'β (mol/L por unidad de pH)',titulo:'Capacidad de un tampón de acetato 0,10 M',series:[{f:p=>{const h=10**-p,k=10**-4.76;return 2.303*(h+1e-14/h+.1*k*h/(k+h)**2)}}],marcas:[{x:4.76,y:.0576,texto:'pH = pKₐ'}]}),pie:'El máximo del par es 0,576 C. En los extremos regula el propio ácido o la propia base fuerte.'},
r`A una unidad del $pK_a$ queda el $33\ud{\%}$ de la capacidad máxima. A dos, el $4$. De ahí la regla del «más o menos uno».`]},
{t:'La sangre: un tampón con la puerta abierta',p:[
r`El par es H_{2}CO_{3} (en realidad, sobre todo CO_{2} disuelto) y HCO_{3}^{−}, con $pK_a'=6,1$ a $37$ °C:`,
{f:r`pH=6,1+\log_{10}\frac{[HCO_3^-]}{0,0307\,p_{CO_2}}`},
r`con el bicarbonato en mmol/L y la presión en mmHg. Lo normal: $\frac{24}{0,0307\cdot40}=19,5$, y $pH=7,39$. Con $pK_a=6,1$ parece un mal tampón para $7,4$. Lo salva que está **abierto**: el pulmón elimina el CO_{2} en segundos y el riñón repone bicarbonato en días.`,
{tabla:{cab:['Trastorno','Causa','Respuesta del cuerpo'],filas:[['Acidosis metabólica','Diabetes sin tratar, diarrea','Respirar más hondo'],['Alcalosis metabólica','Vómitos repetidos','Respirar menos'],['Acidosis respiratoria','Bronquitis crónica','El riñón guarda bicarbonato'],['Alcalosis respiratoria','Ansiedad, altura','El riñón lo elimina']]}},
r`Fuera de $6,8$ a $7,8$ no se sobrevive mucho tiempo. La hemoglobina, con sus histidinas, hace también buena parte del trabajo. En una carrera, el músculo vierte ácido láctico, el bicarbonato lo recoge, se forma CO_{2} y la respiración se acelera para echarlo: jadear es regular el pH.`]},
{t:'Lo que la fórmula no dice',p:[
{lista:[r`Usa concentraciones de lo **añadido**. Falla si el tampón es muy diluido o el $pK_a$ es menor de $3$: el propio H^{+} cuenta.`,r`La sal cambia los coeficientes de actividad. El fosfato salino que se compra diez veces concentrado marca unas décimas menos que una vez diluido.`,'Los tampones pueden participar: el fosfato precipita con calcio y el Tris reacciona con aldehídos.']},
r`Por eso Norman Good buscó en 1966 una familia de tampones inertes para biología, como HEPES y MOPS.`]}]},
formulas:[
{n:'Henderson-Hasselbalch',f:r`pH=pK_a+\log_{10}\frac{n_{A^-}}{n_{HA}}`,d:'Con moles o concentraciones.'},
{n:'Tras añadir un ácido fuerte',f:r`pH=pK_a+\log_{10}\frac{n_{A^-}-n_{H^+}}{n_{HA}+n_{H^+}}`,d:r`Mientras quede A^{−}.`},
{n:'Capacidad máxima',f:r`\beta_{max}=0,576\,C`,d:r`A $pH=pK_a$. $C$: suma de las dos formas.`},
{n:'Sangre',f:r`pH=6,1+\log_{10}\frac{[HCO_3^-]}{0,0307\,p_{CO_2}}`,d:'mmol/L y mmHg, a 37 °C.'}],
ejemplo:{t:'Un litro de tampón fosfato',p:[
r`Prepara $1,00\ud{L}$ de fosfato $50,0\ud{mM}$ a pH $7,40$ con NaH_{2}PO_{4} ($120,0\ud{g/mol}$) y Na_{2}HPO_{4} ($142,0$). Usa $pK_a=6,80$, el valor efectivo a esa salinidad.`,
{pasos:[
['Proporción',r`$10^{7,40-6,80}=3,98$ de base por cada uno de ácido.`],
['Base',r`$50,0\cdot\frac{3,98}{4,98}=40,0\ud{mmol}$, o sea, $5,67\ud{g}$.`],
['Ácido',r`$50,0-40,0=10,0\ud{mmol}$, $1,20\ud{g}$.`],
['Final','Disolver en unos 900 mL, medir, retocar y enrasar a 1 L.']]}],
fin:[r`Si se usara el $pK_a$ de tabla, $7,20$, el pH-metro marcaría unos $7,0$. Por eso existe el paso de ajustar.`],
comprueba:[['50.0[mmol]*exp(0.60*ln(10))/(1+exp(0.60*ln(10)))*142.0[g/mol]',5.67,'g'],['50.0[mmol]/(1+exp(0.60*ln(10)))*120.0[g/mol]',1.205,'g']]},
ejercicios:[
{nivel:'base',p:r`¿Qué pH tiene un tampón con $0,30\ud{mol}$ de NH_{3} y $0,30$ de NH_{4}^{+} ($pK_a=9,25$)?`,calc:'9.25+0*1',r:9.25,u:'',pista:'Partes iguales.',sol:r`$\log1=0$: $pH=9,25$.`},
{nivel:'base',p:r`Con $pK_a=4,76$ y diez veces más base que ácido, ¿qué pH hay?`,calc:'4.76+1',r:5.76,u:'',pista:r`$\log10=1$.`,sol:r`$4,76+1=5,76$.`},
{nivel:'intermedio',p:r`¿Qué proporción de Tris básico a ácido hace falta para pH $8,50$ ($pK_a=8,07$)?`,calc:'exp(ln(10)*0.43)',r:2.69,u:'',pista:r`$10^{pH-pK_a}$.`,sol:r`$10^{0,43}=2,69$.`},
{nivel:'intermedio',p:r`Un tampón con $0,050\ud{mol}$ de cada forma ($pK_a=7,20$) recibe $0,010\ud{mol}$ de NaOH. ¿Qué pH queda?`,calc:'7.20+ln(0.060/0.040)/ln(10)',r:7.38,u:'',pista:'Sube la base y baja el ácido.',sol:r`$7,20+\log\frac{0,060}{0,040}=7,38$.`},
{nivel:'carrera',p:r`Un paciente tiene $12\ud{mmol/L}$ de bicarbonato y $28\ud{mmHg}$ de CO_{2}. ¿Qué pH tiene su sangre?`,calc:'6.1+ln(12/(0.0307*28))/ln(10)',r:7.24,u:'',pista:'Aplica la fórmula de la sangre.',sol:r`$\log\frac{12}{0,860}=1,145$: $pH=7,24$. Acidosis metabólica, con la respiración compensando.`},
{nivel:'carrera',p:r`¿Qué concentración total de tampón, en mol/L, hace falta a $pH=pK_a$ para que $0,0020\ud{mol/L}$ de ácido lo muevan solo unas $0,05$ unidades?`,calc:'0.0020/0.05/0.576',r:.0694,u:'',pista:r`$\beta=\frac{0,0020}{0,05}$.`,sol:r`$\beta=0,040$, y $C=\frac{0,040}{0,576}=0,0694\ud{mol/L}$.`}],
errores:[
['Creer que un tampón tiene siempre pH 7','Lo fija el pKₐ del par: los hay ácidos y básicos.'],
['Mezclar HCl y NaCl y llamarlo tampón','Hace falta un par débil.'],
['Pensar que nunca cambia de pH','Cambia poco, hasta que se agota uno de los dos.']],
test:[
['base','Un tampón se hace con…',['un ácido fuerte y agua','dos sales neutras','un ácido débil y su base conjugada'],2,'Los dos en cantidades parecidas.'],
['base','Si llega H^{+} a un tampón de acetato, lo recoge…',['el acetato','el acético','el sodio'],0,'Es la base.'],
['base','Al diluir un tampón con agua, su pH…',['se vuelve siete','cambia muy poco','baja una unidad por cada diez veces'],1,'La proporción es la misma.'],
['intermedio','Para un tampón a pH 5, el mejor par tiene un pKₐ de…',['4,76','7,20','9,25'],0,'A menos de una unidad.'],
['intermedio','La capacidad de un tampón depende sobre todo de…',['el color','el tamaño del vaso','los moles de ácido y base que contiene'],2,'Cuantos más, más aguanta.'],
['intermedio','Un tampón Tris ajustado a 25 °C y llevado a la nevera…',['se agota','sube de pH','no cambia nada'],1,'Su pKₐ baja al calentar y sube al enfriar.'],
['carrera',r`La capacidad es máxima cuando…`,[r`$pH=pK_a$`,r`$pH=7$`,'solo queda base'],0,'Hay tanto ácido como base.'],
['carrera','El bicarbonato regula bien la sangre porque…',[r`su $pK_a$ es exactamente 7,4`,'es el único tampón del cuerpo','el pulmón elimina CO_{2}'],2,'Es un sistema abierto.'],
['carrera','En una acidosis metabólica el cuerpo…',['deja de respirar','respira más hondo','elimina bicarbonato'],1,'Baja el CO_{2} para compensar.']],
resumen:['Un tampón es un ácido débil con su base conjugada.','El pH es el pKₐ más el logaritmo de la proporción.','Aguanta mejor a menos de una unidad del pKₐ y con más moles.','La sangre se regula con un sistema abierto a pulmón y riñón.'],
fuentes:[['OpenStax · Química 2ed, 14.6 Tampones',OS+'14-6-tampones'],['Wikipedia · Tampón químico',wiki('Tampón químico')],['Wikipedia · Ecuación de Henderson-Hasselbalch',wiki('Ecuación de Henderson-Hasselbalch')]]
})

ampliar('Q07.09',{
minutos:55,
pregunta:'¿Cómo se sabe cuánto ácido hay sin haberlo pesado?',
clave:r`Gastándolo con una base de concentración conocida, gota a gota, hasta el punto en que las cantidades son **equivalentes**. Ahí el pH da un salto. El dibujo del pH frente al volumen, la **curva de valoración**, dice cuánto hay, qué fuerza tiene y cuántos protones suelta. Un indicador que cambie de color dentro del salto avisa a simple vista.`,
objetivos:['Calcular el pH en cada tramo de una curva.','Distinguir punto de equivalencia y punto final.','Elegir un indicador.','Obtener un pKₐ de una curva.'],
requiere:['Q05.08','Q07.07','Q07.08'],
abre:['Q11.03'],
matematicas:[
{t:'Buscar dónde es más empinada',p:[
r`La pendiente entre dos puntos es $\frac{\Delta pH}{\Delta V}$. En la equivalencia es máxima. Si se dibuja esa pendiente frente al volumen sale un pico, y su cima se lee mejor que el centro de un escalón. La segunda derivada pasa por cero justo ahí.`]}],
niveles:{
base:[
{t:'El montaje',p:[
r`En el matraz, un volumen exacto de la muestra. En la **bureta**, el reactivo de concentración conocida. Se añade agitando. Al principio el pH cambia poco. Cerca del final, una sola gota lo hace saltar varias unidades.`,
r`El **punto de equivalencia** es cuando los moles de base igualan a los de ácido: $c_aV_a=c_bV_b$ si va uno a uno. El **punto final** es cuando el indicador cambia. Un buen método los hace coincidir dentro de una gota, $0,05\ud{mL}$.`,
r`Con $25,00\ud{mL}$ de vinagre diluido se gastan $19,60\ud{mL}$ de NaOH $0,1000\ud{M}$: hay $\frac{19,60\cdot0,1000}{25,00}=0,0784\ud{M}$ de ácido. No ha hecho falta saber si era fuerte o débil. Se repite al menos tres veces, y si los volúmenes difieren en más de una décima se busca el fallo antes de seguir.`]},
{t:'Las dos formas típicas',p:[
{figura:grafica({x:[0,50],y:[0,14],ejeX:'NaOH 0,100 M añadido (mL)',ejeY:'pH',titulo:'Valoración de 25 mL de ácido 0,100 M',series:[{puntos:Array.from({length:251},(_,i)=>{const v=i*.2,d=(2.5-.1*v)/(25+v),h=d>=0?(d+Math.sqrt(d*d+4e-14))/2:1e-14/((-d+Math.sqrt(d*d+4e-14))/2);return [v,-Math.log10(h)]}),nombre:'HCl'},{puntos:Array.from({length:251},(_,i)=>{const v=i*.2,na=.1*v/(25+v),c=2.5/(25+v),k=1.8e-5;let a=0,b=14;for(let j=0;j<50;j++){const m=(a+b)/2,h=10**-m;h+na-1e-14/h-c*k/(k+h)>0?a=m:b=m}return [v,a]}),nombre:'acético'}],marcas:[{x:25,y:7},{x:25,y:8.72},{x:12.5,y:4.74,texto:'pH = pKₐ'}]}),pie:'Las dos se equivalen a los 25 mL. La del débil empieza más arriba, tiene una zona casi plana y salta menos.'},
{lista:['**Fuerte con fuerte**: equivalencia a pH 7. El salto va de 3 a 11.','**Débil con fuerte**: equivalencia por encima de 7, porque queda la sal, que es básica ([[Q07.07]]).','**Base débil con ácido fuerte**: por debajo de 7.']}]}],
intermedio:[
{t:'Cuatro cálculos para una curva',p:[
r`Para acético con NaOH, cada tramo es un problema que ya se conoce:`,
{tabla:{cab:['Tramo','Qué hay','Cómo se calcula','pH (figura)'],filas:[['Antes de empezar','Ácido débil',r`$\sqrt{K_ac}$`,'2,88'],['A mitad','Tampón a partes iguales',r`$pK_a$`,'4,74'],['Equivalencia','Solo la sal',r`$[OH^-]=\sqrt{\frac{K_w}{K_a}c}$`,'8,72'],['Pasados 5 mL','Sobra OH^{−}','El exceso entre el volumen total','12,22']]}},
r`El volumen crece: en la equivalencia hay $50\ud{mL}$ y la sal está a $0,050\ud{M}$, no a $0,100$. Es el olvido más frecuente.`]},
{t:'Indicadores',p:[
r`Un indicador es un ácido débil cuyas dos formas tienen **distinto color**. Se ve cambiar entre $pK_{In}-1$ y $pK_{In}+1$, porque el ojo necesita que una forma sea unas diez veces más abundante.`,
{tabla:{cab:['Indicador','Cambia entre','Colores','Sirve para'],filas:[['Naranja de metilo','3,1 y 4,4','Rojo a amarillo','Base débil con ácido fuerte'],['Rojo de metilo','4,4 y 6,2','Rojo a amarillo','Amoniaco'],['Azul de bromotimol','6,0 y 7,6','Amarillo a azul','Fuerte con fuerte'],['Fenolftaleína','8,2 y 10,0','Incoloro a rosa','Ácido débil con base fuerte']]}},
r`Con naranja de metilo, el acético parecería agotado mucho antes de tiempo. Se ponen solo dos o tres gotas: el indicador también gasta reactivo.`]}],
carrera:[
{t:'Una sola ecuación para toda la curva',p:[
r`En vez de cuatro fórmulas, el balance de cargas vale siempre. Para un ácido HA con NaOH:`,
{f:r`[Na^+]+h=\frac{K_w}{h}+\frac{c_aV_a}{V_a+V_b}\cdot\frac{K_a}{K_a+h}`},
r`Se puede despejar $V_b$ en función de $h$, sin resolver ninguna ecuación: se elige el pH y sale el volumen. Con esa función se ajustan los datos y se obtienen a la vez $c_a$ y $K_a$, usando todos los puntos y no solo el salto. Es lo que hace el laboratorio de esta ficha.`]},
{t:'Cuándo hay salto y cuándo no',p:[
r`El salto se puede ver si $K_ac>10^{-8}$. El ácido bórico ($pK_a=9,24$) no da ninguno a $0,1\ud{M}$. Hay dos salidas: añadir manitol, que forma un complejo y lo convierte en un ácido de $pK_a\approx4$, o usar un disolvente que no nivele. En ácido acético puro se valoran bases tan flojas como la cafeína con HClO_{4}.`,
r`Para ver dos saltos separados en un ácido con dos protones hace falta $\frac{K_1}{K_2}>10^{4}$. El fosfórico da dos, a pH $4,7$ y $9,8$; el tercero se pierde contra el OH^{−}. El oxálico, con $1,25$ y $4,27$, apenas insinúa el primero. En los dos casos el segundo volumen debe ser el **doble** del primero: si no lo es, hay una mezcla.`]},
{t:'Sosa que ha tomado aire',p:[
r`El NaOH absorbe CO_{2} y se convierte en Na_{2}CO_{3}. Por eso no se puede pesar y ya está: hay que **normalizarlo** contra un patrón sólido y estable, el ftalato ácido de potasio. Una mezcla de NaOH y Na_{2}CO_{3} se analiza con dos indicadores y HCl (método de Warder). Hasta la fenolftaleína se gastan $V_1$: todo el OH^{−} y la mitad del carbonato. Hasta el naranja de metilo, $V_2$ más: la otra mitad. Entonces el carbonato es $V_2$ y la sosa, $V_1-V_2$.`]},
{t:'Error de indicador y dibujo de Gran',p:[
r`Si el indicador cambia a pH $9,0$ y la equivalencia está a $8,72$, se añade un exceso ínfimo: $10^{-5}\ud{M}$ en $50\ud{mL}$, $0,005\ud{mL}$. Despreciable. En cambio, parar a pH $6$ con acético deja un $5\ud{\%}$ sin valorar.`,
r`Gunnar Gran encontró en 1952 cómo evitar el salto, que es donde el electrodo es más lento. Antes de la equivalencia, $V_b\cdot10^{-pH}$ frente a $V_b$ es una **recta** que corta el eje en $V_{eq}$ y tiene pendiente $-K_a$. Con unos pocos puntos lejanos basta. Se usa para medir la alcalinidad del agua de mar.`]}]},
formulas:[
{n:'Equivalencia',f:r`\frac{c_aV_a}{a}=\frac{c_bV_b}{b}`,d:'a y b: coeficientes en la ecuación ajustada.'},
{n:'Mitad del camino',f:r`pH=pK_a`,d:r`A $\frac{V_{eq}}{2}$, para un ácido débil.`},
{n:'Equivalencia de un ácido débil',f:r`[OH^-]=\sqrt{\frac{K_w}{K_a}\cdot\frac{c_aV_a}{V_a+V_{eq}}}`,d:'Con la dilución incluida.'},
{n:'Gran',f:r`V_b\,10^{-pH}=K_a(V_{eq}-V_b)`,d:'Recta antes de la equivalencia.'}],
ejemplo:{t:'Identificar un ácido desconocido',p:[
r`Se disuelven $0,500\ud{g}$ de un ácido sólido de un solo protón. Gasta $40,95\ud{mL}$ de NaOH $0,1000\ud{M}$. A los $20,48\ud{mL}$ el pH era $4,20$. ¿Cuál es?`,
{pasos:[
['Moles',r`$40,95\cdot0,1000=4,095\ud{mmol}$.`],
['Masa molar',r`$\frac{0,500}{4,095\cdot10^{-3}}=122,1\ud{g/mol}$.`],
['pKₐ',r`$20,48$ es la mitad del volumen total: $pK_a=4,20$.`],
['Comparar',r`Ácido benzoico: $122,12\ud{g/mol}$ y $pK_a=4,20$.`]]}],
fin:[r`Dos números de una sola curva y coinciden los dos. Con el punto de fusión, $122$ °C, quedaría confirmado.`],
comprueba:[['0.500[g]/(40.95[mL]*0.1000[M])',122.1,'g/mol'],['40.95[mL]/2',20.475,'mL']]},
ejercicios:[
{nivel:'base',p:r`$20,00\ud{mL}$ de HCl gastan $15,00\ud{mL}$ de NaOH $0,200\ud{M}$. ¿Qué concentración tiene el ácido?`,calc:'15.00[mL]*0.200[M]/20.00[mL]',r:.15,u:'M',pista:'Uno a uno.',sol:r`$\frac{3,00}{20,00}=0,15\ud{M}$.`},
{nivel:'base',p:r`¿Cuántos mililitros de NaOH $0,100\ud{M}$ neutralizan $10,0\ud{mL}$ de H_{2}SO_{4} $0,0500\ud{M}$?`,calc:'2*10.0[mL]*0.0500[M]/0.100[M]',r:10,u:'mL',pista:'Dos protones por fórmula.',sol:r`$2\cdot0,500=1,00\ud{mmol}$, que son $10\ud{mL}$.`},
{nivel:'intermedio',p:r`Se valoran $50,0\ud{mL}$ de NH_{3} $0,100\ud{M}$ ($K_b=1,8\cdot10^{-5}$) con HCl $0,100\ud{M}$. ¿Qué pH hay en la equivalencia?`,calc:'-ln(sqrt(1e-14/1.8e-5*0.0500))/ln(10)',r:5.28,u:'',pista:r`Queda NH_{4}^{+} $0,0500\ud{M}$.`,sol:r`$\sqrt{5,56\cdot10^{-10}\cdot0,0500}=5,27\cdot10^{-6}$: $pH=5,28$. Rojo de metilo.`},
{nivel:'intermedio',p:r`Se valoran $25,0\ud{mL}$ de HCl $0,100\ud{M}$ con NaOH $0,100\ud{M}$. ¿Qué pH hay al añadir $24,9\ud{mL}$?`,calc:'-ln(0.01/49.9)/ln(10)',r:3.7,u:'',pista:r`Sobran $0,010\ud{mmol}$ en $49,9\ud{mL}$.`,sol:r`$2,0\cdot10^{-4}\ud{M}$: $pH=3,7$. Con dos gotas más pasa de $10$.`},
{nivel:'carrera',p:r`En una mezcla de NaOH y Na_{2}CO_{3} se gastan $30,0\ud{mL}$ de HCl $0,100\ud{M}$ hasta la fenolftaleína y $8,0$ más hasta el naranja de metilo. ¿Cuántos mg de Na_{2}CO_{3} ($106,0$) hay?`,calc:'8.0[mL]*0.100[M]*106.0[g/mol]',r:84.8,u:'mg',pista:r`El carbonato corresponde a $V_2$.`,sol:r`$0,80\ud{mmol}\cdot106,0=84,8\ud{mg}$. De sosa hay $2,20\ud{mmol}$.`},
{nivel:'carrera',p:r`Antes de la equivalencia, con $V_b=8,0\ud{mL}$ el pH es $5,00$, y $V_{eq}=12,0\ud{mL}$. Según Gran, ¿cuánto vale $K_a$ por $10^{5}$?`,calc:'8.0*1e-5/(12.0-8.0)*1e5',r:2,u:'',pista:r`$K_a=\frac{V_b10^{-pH}}{V_{eq}-V_b}$.`,sol:r`$\frac{8,0\cdot10^{-5}}{4,0}=2,0\cdot10^{-5}$: $2$.`}],
errores:[
['Decir que en la equivalencia el pH es siempre 7','Solo con ácido y base fuertes.'],
['Olvidar el volumen añadido','La disolución se va diluyendo.'],
['Leer la bureta por encima del menisco o con una burbuja en la punta','Son los dos errores clásicos de laboratorio.']],
test:[
['base','En el punto de equivalencia…',['los moles de ácido y base son equivalentes','el pH es siempre 7','el indicador desaparece'],0,'Según la ecuación ajustada.'],
['base','La disolución de concentración conocida se pone en…',['el matraz','un embudo','la bureta'],2,'Permite medir el volumen gastado.'],
['base','Cerca de la equivalencia, una gota…',['no cambia nada','cambia mucho el pH','evapora el agua'],1,'Es el salto de la curva.'],
['intermedio','Al valorar acético con NaOH, en la equivalencia el pH es…',['menor de 7','7','mayor de 7'],2,'Queda acetato, que es una base.'],
['intermedio','¿Qué indicador conviene para un ácido débil con NaOH?',['Fenolftaleína','Naranja de metilo','Cualquiera'],0,'Cambia entre 8,2 y 10.'],
['intermedio',r`El $pK_a$ se lee en…`,['el volumen inicial','la mitad del volumen de equivalencia','el doble del volumen de equivalencia'],1,'Ahí hay tanto ácido como base conjugada.'],
['carrera','El ácido bórico no se valora directamente porque…',['es demasiado débil','es un sólido','reacciona con el vidrio de la bureta'],0,'No hay salto.'],
['carrera','Hay que normalizar la sosa porque…',['es muy cara','absorbe CO_{2} y agua del aire','se descompone con la luz'],1,'No se puede pesar con exactitud.'],
['carrera','La ventaja del método de Gran es que…',['no usa bureta','no hace falta agitar','usa puntos lejos del salto'],2,'Convierte la curva en una recta.']],
resumen:['La equivalencia se alcanza cuando los moles casan según la ecuación.','La curva se calcula por tramos: ácido, tampón, sal y exceso.','El indicador debe cambiar dentro del salto.','A mitad de camino, el pH es el pKₐ.'],
fuentes:[['OpenStax · Química 2ed, 14.7 Titulaciones ácido-base',OS+'14-7-titulaciones-acido-base'],['Wikipedia · Análisis volumétrico',wiki('Análisis volumétrico')],['Wikipedia · Indicador de pH',wiki('Indicador de pH')]]
})

ampliar('Q07.10',{
minutos:55,
pregunta:'¿Por qué el ácido del refresco disuelve los dientes si el esmalte no se disuelve en agua?',
clave:r`Todo sólido «insoluble» se disuelve un poco, hasta que el producto de sus iones llega a un tope, $K_{ps}$. Si otra reacción **se lleva** uno de esos iones, el sólido se sigue disolviendo para reponerlo. El ácido retira el fosfato y el OH^{−} del esmalte. Casi todos los problemas reales son así: varios equilibrios enganchados por un ion común.`,
objetivos:['Pasar de Kps a solubilidad y al revés.','Predecir si aparece un precipitado.','Calcular el efecto del ion común, del pH y de un complejo.','Separar iones por precipitación.'],
requiere:['Q07.06','Q05.07','Q04.08'],
abre:['Q09.07','Q11.02','Q13.10'],
matematicas:[
{t:'Raíz cúbica',p:[
r`Si $4s^3=4\cdot10^{-12}$, $s^3=10^{-12}$ y $s=10^{-4}$. En general, $s=\sqrt[3]{\frac{K}{4}}$, que en la calculadora es elevar a $\frac13$.`]},
{t:'Multiplicar constantes encadenadas',p:[
r`Si una reacción es la suma de otras dos, su constante es el producto ([[Q07.01]]). Un paso muy desfavorable, $10^{-10}$, se compensa con otro muy favorable, $10^{7}$: queda $10^{-3}$.`]}],
niveles:{
base:[
{t:'El producto de solubilidad',p:[
r`En una disolución saturada, el sólido y sus iones están en equilibrio. Como el sólido no cuenta:`,
{f:r`AgCl(s)\rightleftharpoons Ag^++Cl^-\qquad K_{ps}=[Ag^+][Cl^-]=1,8\cdot10^{-10}`},
r`Si se disuelven $s$ moles por litro, $K_{ps}=s^2$ y $s=1,3\cdot10^{-5}\ud{M}$: $1,9\ud{mg}$ en un litro. Con fórmulas distintas, la relación cambia:`,
{tabla:{cab:['Tipo','Ejemplo','K_{ps}','Solubilidad'],filas:[['1:1','BaSO_{4}','1,1 · 10⁻¹⁰',r`$s=\sqrt{K_{ps}}$`],['1:2','CaF_{2}','3,9 · 10⁻¹¹',r`$s=\sqrt[3]{K_{ps}/4}$`],['1:3','Fe(OH)_{3}','2,8 · 10⁻³⁹',r`$s=\sqrt[4]{K_{ps}/27}$ (sin contar el agua)`]]}},
r`Cuidado: solo se pueden comparar directamente las $K_{ps}$ de sales del **mismo tipo**. El CaF_{2} tiene una constante menor que el BaSO_{4} y se disuelve veinte veces más.`]},
{t:'¿Habrá precipitado?',p:[
r`Se calcula el cociente $Q$ con lo que hay al mezclar, contando la dilución. Si $Q>K_{ps}$, cae sólido. Al juntar volúmenes iguales de AgNO_{3} y NaCl $0,0010\ud{M}$: $Q=0,00050^2=2,5\cdot10^{-7}$, mil veces mayor que $K_{ps}$. Se enturbia al momento.`,
r`Las estalactitas crecen así. El agua de la cueva pierde CO_{2}, sube el carbonato, $Q$ supera a $K_{ps}$ y se deposita CaCO_{3}, alrededor de una décima de milímetro al año.`]}],
intermedio:[
{t:'El ion común',p:[
r`Si ya hay cloruro en el agua, cabe menos plata. En NaCl $0,10\ud{M}$, $s=\frac{1,8\cdot10^{-10}}{0,10}=1,8\cdot10^{-9}$: siete mil veces menos. Es Le Châtelier. Se usa para lavar precipitados sin perderlos: se enjuagan con un poco del propio ion, no con agua pura.`,
r`Los cálculos de riñón de oxalato de calcio también van de esto, y el consejo de beber mucha agua es bajar $Q$ por dilución.`]},
{t:'El pH',p:[
r`Si el anión es básico (OH^{−}, CO_{3}^{2−}, PO_{4}^{3−}, S^{2−}, F^{−}), el ácido lo retira y el sólido se disuelve. Si es la base de un ácido fuerte (Cl^{−}, SO_{4}^{2−} casi), no pasa nada.`,
r`El esmalte es hidroxiapatita, Ca_{5}(PO_{4})_{3}OH. Por debajo de pH $5,5$ en la boca empieza a perder calcio. La saliva lo repone en media hora, si se la deja: picar dulces todo el día no le da tiempo. El flúor cambia OH^{−} por F^{−}, que es menos básico, y el esmalte aguanta hasta pH $4,5$.`,
{f:r`Mg(OH)_2:\ [Mg^{2+}]=\frac{K_{ps}}{[OH^-]^2}`},
r`A pH $9$ caben $0,056\ud{M}$ de Mg^{2+}; a pH $11$, $5,6\cdot10^{-6}$. Dos unidades de pH, diez mil veces.`]},
{t:'Los complejos',p:[
r`El amoniaco agarra la plata: Ag^{+} + $2$ NH_{3} ⇌ Ag(NH_{3})_{2}^{+}, con $K_f=1,7\cdot10^{7}$. Sumando al del AgCl, $K=1,8\cdot10^{-10}\cdot1,7\cdot10^{7}=3,1\cdot10^{-3}$. En NH_{3} $1,0\ud{M}$ se disuelven $0,050\ud{M}$ de AgCl, y del AgI casi nada, porque su $K_{ps}$ es dos millones de veces menor. Así se distinguen en el laboratorio.`]}],
carrera:[
{t:'Separar por precipitación',p:[
r`Se añade poco a poco un reactivo que precipita a los dos. Cae primero el que antes alcanza su $K_{ps}$. Con Cl^{−} y CrO_{4}^{2−} a $0,010\ud{M}$ y plata: el AgCl empieza en $[Ag^+]=1,8\cdot10^{-8}$; el Ag_{2}CrO_{4} ($1,1\cdot10^{-12}$), en $1,0\cdot10^{-5}$. Cuando aparece el rojo del cromato quedan $1,8\cdot10^{-5}\ud{M}$ de cloruro, un $0,2\ud{\%}$. Es el **método de Mohr** para medir sal en agua o en queso ([[Q11.03]]).`,
r`Con sulfuros se controla además el pH. En ácido, casi todo el S^{2−} está como H_{2}S y solo caen los más insolubles: CuS, PbS, CdS. Al pasar a básico caen ZnS y MnS. Fue la base del análisis de metales durante un siglo.`]},
{t:'El método general',p:[
{pasos:[
['Escribir todas las reacciones','Disolución, acidez, complejos y agua.'],
['Escribir las constantes','Una ecuación por equilibrio.'],
['Balance de masas','Cuánto hay en total de cada elemento.'],
['Balance de cargas','Positivas igual a negativas.'],
['Contar','Tantas ecuaciones como incógnitas. Después, simplificar con criterio o darlo a un programa.']]},
r`Ejemplo: CaCO_{3} en agua pura. Con solo $K_{ps}=3,4\cdot10^{-9}$ saldría $5,8\cdot10^{-5}\ud{M}$. Pero el carbonato se hidroliza casi entero a HCO_{3}^{−}, y la solubilidad real es de $1,2\cdot10^{-4}$, con pH $9,9$. Si además está en contacto con el CO_{2} del aire, sube a $5\cdot10^{-4}$ y el pH baja a $8,3$: es el agua de un manantial en roca caliza, y no muy distinta del mar.`]},
{t:'Una gráfica con mínimo',p:[
r`El Al(OH)_{3} se disuelve en ácido como Al^{3+} y en base como Al(OH)_{4}^{−}. Es **anfótero**: su solubilidad tiene un mínimo cerca de pH $6$.`,
{figura:grafica({x:[3,11],y:[-8,1],ejeX:'pH',ejeY:'log₁₀ de la solubilidad (mol/L)',titulo:'Solubilidad de hidróxidos según el pH',series:[{f:p=>Math.log10(10**(10.5-3*p)+10**(p-12.5)),nombre:'Al(OH)₃'},{f:p=>Math.min(1,Math.log10(10**(12.5-2*p)+10**(2*p-29))),nombre:'Zn(OH)₂'}]}),pie:'Curvas simplificadas con dos especies cada una. Las depuradoras de agua dosifican el aluminio cerca de su mínimo.'},
r`La pendiente dice la carga: $-3$ para Al^{3+}, $-2$ para Zn^{2+}, $+1$ para Al(OH)_{4}^{−}. Leer pendientes en gráficas logarítmicas ahorra muchos cálculos.`]},
{t:'Por qué un cálculo puede fallar',p:[
{lista:['**Actividades**: en agua de mar, las constantes con concentraciones son mucho mayores que las de tabla.','**Sobresaturación**: el sólido puede tardar horas o años en aparecer si no hay dónde empezar. El mar está sobresaturado de CaCO_{3}.','**La forma del sólido**: el recién caído es más soluble que el envejecido, y los granos muy finos, más que los gruesos.','**Pares de iones**: CaSO_{4} se disuelve en parte como moléculas neutras.']}]}]},
formulas:[
{n:'Producto de solubilidad',f:r`K_{ps}=[M]^m[X]^x`,d:r`Para M_{m}X_{x}, en disolución saturada.`},
{n:'Solubilidad en agua pura',f:r`s=\sqrt[m+x]{\frac{K_{ps}}{m^mx^x}}`,d:'Si los iones no reaccionan con nada más.'},
{n:'Con ion común',f:r`s\approx\frac{K_{ps}}{c}`,d:r`Para una sal 1:1 y $c\gg s$.`},
{n:'Con complejo',f:r`K=K_{ps}K_f`,d:'Constantes de reacciones que se suman.'}],
ejemplo:{t:'Disolver cloruro de plata en amoniaco',p:[
r`¿Cuántos gramos de AgCl ($143,3\ud{g/mol}$) se disuelven en $1,00\ud{L}$ de NH_{3} $2,00\ud{M}$? $K_{ps}=1,8\cdot10^{-10}$ y $K_f=1,7\cdot10^{7}$.`,
{pasos:[
['Reacción total',r`AgCl + $2$ NH_{3} ⇌ Ag(NH_{3})_{2}^{+} + Cl^{−}, con $K=3,06\cdot10^{-3}$.`],
['Equilibrio',r`$\frac{s^2}{(2,00-2s)^2}=3,06\cdot10^{-3}$.`],
['Raíz',r`$\frac{s}{2,00-2s}=0,0553$, y $s=\frac{0,1106}{1,1106}=0,0996\ud{M}$.`],
['Masa',r`$0,0996\cdot143,3=14,3\ud{g}$.`]]}],
fin:[r`En agua pura se disolverían $1,9\ud{mg}$: siete mil veces menos. Con ácido el amoniaco pasa a NH_{4}^{+}, suelta la plata y el AgCl vuelve a caer.`],
comprueba:[['2.00*sqrt(1.8e-10*1.7e7)/(1+2*sqrt(1.8e-10*1.7e7))*143.3',14.3,''],['1000*sqrt(1.8e-10)*143.3',1.92,'']]},
ejercicios:[
{nivel:'base',p:r`Una sal 1:1 tiene $K_{ps}=4,0\cdot10^{-8}$. ¿Qué solubilidad tiene, en mmol/L?`,calc:'sqrt(4.0e-8)*1000',r:.2,u:'',pista:'Raíz cuadrada.',sol:r`$2,0\cdot10^{-4}\ud{M}=0,2\ud{mmol/L}$.`},
{nivel:'base',p:r`Si en una disolución $[Ca^{2+}]=0,0010$ y $[F^-]=0,0020\ud{M}$, ¿cuánto vale $Q$ para CaF_{2}, por $10^{9}$?`,calc:'0.0010*0.0020^2*1e9',r:4,u:'',pista:'El fluoruro va al cuadrado.',sol:r`$4,0\cdot10^{-9}$: $4$. Es mayor que $3,9\cdot10^{-11}$, y precipita.`},
{nivel:'intermedio',p:r`¿Cuántos mg por litro de CaF_{2} ($78,07$) se disuelven en agua pura ($K_{ps}=3,9\cdot10^{-11}$)?`,calc:'exp(ln(3.9e-11/4)/3)*78.07*1000',r:16.7,u:'',pista:r`$4s^3=K_{ps}$.`,sol:r`$s=2,14\cdot10^{-4}\ud{M}$, que son $16,7\ud{mg/L}$.`},
{nivel:'intermedio',p:r`¿A partir de qué pH precipita Mg(OH)_{2} ($5,6\cdot10^{-12}$) en agua con $0,050\ud{M}$ de Mg^{2+}?`,calc:'14+ln(sqrt(5.6e-12/0.050))/ln(10)',r:9.02,u:'',pista:r`$[OH^-]=\sqrt{\frac{K_{ps}}{[Mg^{2+}]}}$.`,sol:r`$1,06\cdot10^{-5}\ud{M}$: $pOH=4,98$ y $pH=9,02$. Así se obtiene magnesio del mar.`},
{nivel:'carrera',p:r`En agua dura con $[Ca^{2+}]=0,0025\ud{M}$ se añade carbonato hasta $0,0010\ud{M}$ libre. ¿Qué porcentaje de calcio queda disuelto ($K_{ps}=3,4\cdot10^{-9}$)?`,calc:'100*3.4e-9/0.0010/0.0025',r:.136,u:'',pista:r`$[Ca^{2+}]=\frac{K_{ps}}{[CO_3^{2-}]}$.`,sol:r`$3,4\cdot10^{-6}\ud{M}$, un $0,136\ud{\%}$: así ablanda el agua la sosa de lavar.`},
{nivel:'carrera',p:r`¿Qué solubilidad, en mmol/L, tiene el CaF_{2} a pH $2,0$? El HF tiene $K_a=6,8\cdot10^{-4}$.`,calc:'1000*exp(ln(3.9e-11/4*(1+0.010/6.8e-4)^2)/3)',r:1.34,u:'',pista:r`$[F^-]=\frac{2s}{1+h/K_a}$.`,sol:r`$4s^3=K_{ps}\cdot15,7^2$, y $s=1,34\ud{mmol/L}$, seis veces más que en agua pura.`}],
errores:[
['Comparar Kps de sales de distinto tipo','Hay que pasar a solubilidad.'],
['Olvidar la dilución al mezclar','Cada concentración baja al sumarse los volúmenes.'],
['Pensar que un precipitado elimina el ion por completo','Siempre queda lo que permite Kps.']],
test:[
['base','En una disolución saturada en contacto con sólido…',['el sólido y los iones están en equilibrio','ya no se disuelve ni una partícula','Q es menor que Kps'],0,'Se disuelve y precipita a la vez.'],
['base','Si Q es mayor que Kps…',['se disuelve más sólido','se forma precipitado','cambia Kps'],1,'Sobran iones.'],
['base','Añadir NaCl a AgCl saturado…',['disuelve más AgCl','no tiene efecto','hace precipitar AgCl'],2,'Efecto del ion común.'],
['intermedio','¿Qué sólido se disuelve mejor en ácido?',['AgCl','CaCO_{3}','AgBr'],1,'El ácido retira el carbonato.'],
['intermedio','El flúor protege los dientes porque…',['endurece la encía','sube el pH de la saliva hasta nueve','el F^{−} es menos básico que el OH^{−}'],2,'El ácido tiene menos que atacar.'],
['intermedio','El amoniaco disuelve el AgCl porque…',['forma un complejo con la plata','es un ácido','sube la temperatura'],0,'Retira Ag^{+}.'],
['carrera','En el método de Mohr, el rojo aparece cuando…',['empieza a caer AgCl','casi no queda cloruro','se acaba la plata'],1,'Entonces precipita el cromato.'],
['carrera','Un hidróxido anfótero tiene su mínimo de solubilidad…',['a pH 0','en base fuerte','a un pH intermedio'],2,'Se disuelve en ácido y en base.'],
['carrera','El CaCO_{3} es más soluble de lo que da la raíz de Kps porque…',['el carbonato se hidroliza','el calcio se evapora','la caliza es porosa'],0,'Otro equilibrio retira el ion.']],
resumen:['Kps limita el producto de los iones, no la cantidad de sólido.','Precipita si Q supera a Kps.','Un ion común reduce la solubilidad; el ácido y los complejos la aumentan.','Con equilibrios acoplados se usan balances de masa y de carga.'],
fuentes:[['OpenStax · Química 2ed, 15.1 Precipitación y disolución',OS+'15-1-precipitacion-y-disolucion'],['OpenStax · Química 2ed, 15.3 Equilibrios acoplados',OS+'15-3-equilibrios-acoplados'],['Wikipedia · Producto de solubilidad',wiki('Producto de solubilidad')],['Wikipedia · Efecto del ion común',wiki('Efecto del ion común')]]
})
