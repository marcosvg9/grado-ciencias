// Bloque F07 · Termodinámica
// Convenio de signos en todo el bloque: W es el trabajo que hace el sistema, y ΔU = Q − W.
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-2/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t

// Capacidad molar de un sólido según Debye, con temperatura característica th en kelvin. La integral
// ∫x⁴eˣ/(eˣ−1)² se suma por puntos medios.
const debye=th=>Array.from({length:101},(_,i)=>{
  const T=Math.max(i*5,1),b=Math.min(th/T,60),n=400;let s=0
  for(let k=0;k<n;k++){const x=(k+.5)*b/n,e=Math.exp(x);s+=x**4*e/(e-1)**2*b/n}
  return [i*5,i?9*8.314*(T/th)**3*s:0]
})

// Puntos de una curva entre dos volúmenes, para dibujar ciclos.
const tramo=(a,b,f,n=60)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n).map(v=>[v,f(v)])
// Isoterma de Van der Waals del CO₂: volumen molar en L/mol, temperatura en K y presión en MPa.
const vdw=(v,T)=>{const p=(8.314*T/((v-.0427)*1e-3)-.364/(v*v*1e-6))/1e6;return p>=0&&p<=14?p:NaN}
// Logaritmo decimal de la presión de vapor del agua en kPa, con t en °C (ecuación de Wagner simplificada).
const pvap=t=>{const T=t+273.15,x=1-T/647.096;return Math.log10(22064*Math.exp(647.096/T*(-7.85951783*x+1.84408259*x**1.5-11.7866497*x**3+22.6807411*x**3.5-15.9618719*x**4+1.80122502*x**7.5)))}

ampliar('F07.01',{
minutos:45,
pregunta:'¿Por qué el metal parece más frío que la madera si los dos llevan toda la noche en la misma habitación?',
clave:r`Porque la mano no mide la temperatura, sino lo deprisa que pierde calor. Los dos están a la misma temperatura: es lo que acaban compartiendo los cuerpos que se dejan en contacto el tiempo suficiente. Un termómetro funciona gracias a eso.`,
objetivos:['Definir la temperatura a partir del equilibrio térmico.','Pasar entre grados Celsius, Fahrenheit y kelvin.','Explicar cómo funcionan distintos termómetros.','Entender la escala absoluta y su definición actual.'],
requiere:['F01.02'],
abre:['F07.02','F07.03','F07.04'],
matematicas:[
{t:'Cambiar de escala',p:[
r`Dos escalas de temperatura se relacionan con una recta, $y=ax+b$, porque pueden tener el cero en distinto sitio y grados de distinto tamaño. Para una **diferencia** de temperaturas, el término $b$ desaparece: $\Delta y=a\,\Delta x$. Por eso $10$ grados Celsius de diferencia son $10$ kelvin, aunque $10\ud{^\circ C}$ sean $283,15\ud{K}$.`]},
{nivel:'carrera',t:'Clases de equivalencia',p:[
r`Una relación es de equivalencia si es reflexiva, simétrica y transitiva. Entonces reparte los objetos en grupos separados, y a cada grupo se le puede poner una etiqueta. «Estar en equilibrio térmico con» es una de esas relaciones, y la etiqueta es la temperatura.`]}],
niveles:{
base:[
{t:'Caliente y frío no bastan',p:[
'Mete una mano en agua fría y la otra en agua caliente. Después, las dos en agua templada. Una te dirá que está caliente y la otra, que está fría. El tacto compara, no mide.',
'Si dejas una cuchara en un café, al cabo de un rato la cuchara y el café están igual. Han llegado al **equilibrio térmico**: aunque sigan en contacto, ya no cambian. Decimos entonces que tienen la misma **temperatura**. El calor pasa siempre del cuerpo con más temperatura al que tiene menos.',
'Un termómetro hace lo mismo que la cuchara. Se pone en contacto con algo, espera a igualarse y muestra una propiedad suya que cambia con la temperatura, como la longitud de una columna de alcohol. Por eso hay que esperar un poco antes de leerlo.']},
{t:'Tres escalas',p:[
r`La escala **Celsius** pone el $0$ donde se funde el hielo y el $100$ donde hierve el agua, a la presión de una atmósfera. La **Fahrenheit**, que se usa en Estados Unidos, pone ahí $32$ y $212$. La escala **Kelvin** empieza en el **cero absoluto**, la temperatura más baja posible.`,
{f:r`T(\mathrm K)=t(^\circ\mathrm C)+273,15\qquad\qquad t(^\circ\mathrm F)=1,8\,t(^\circ\mathrm C)+32`},
{tabla:{cab:['Situación','°C','K'],filas:[['Cero absoluto','−273,15','0'],['Nitrógeno líquido que hierve','−196','77'],['Hielo que se funde','0','273'],['Cuerpo humano','37','310'],['Agua que hierve a una atmósfera','100','373'],['Filamento de una bombilla','unos 2500','unos 2800'],['Superficie del Sol','unos 5500','unos 5800']]}},
'La unidad es el kelvin, sin la palabra grado ni el símbolo °. En las fórmulas de la termodinámica se usa siempre el kelvin.']}],
intermedio:[
{t:'El principio cero',p:[
{nota:'**Principio cero.** Si un cuerpo A está en equilibrio térmico con C, y B también lo está con C, entonces A y B están en equilibrio entre sí.'},
'Parece evidente, pero no se deduce de nada anterior. Es lo que permite usar un termómetro: si C es el termómetro y marca lo mismo en A y en B, no hace falta juntar A y B para saber que no intercambiarán calor. El nombre es raro porque se formuló cuando los otros principios ya estaban numerados y se vio que iba delante.']},
{t:'Clases de termómetros',p:[
{tabla:{cab:['Termómetro','Propiedad que cambia','Intervalo típico'],filas:[['De líquido','Volumen del alcohol','−110 a 80 °C'],['De resistencia, Pt100','Resistencia del platino','−200 a 850 °C'],['Termopar tipo K','Tensión entre dos metales','−200 a 1250 °C'],['Termistor','Resistencia de un semiconductor','−50 a 150 °C'],['De infrarrojos','Radiación que emite el cuerpo','−50 a 3000 °C']]}},
r`En un sensor Pt100 la resistencia es $100\ud{\Omega}$ a $0\ud{^\circ C}$ y aumenta casi en línea recta: $R=R_0(1+\alpha t)$, con $\alpha=3,85\cdot10^{-3}$ por grado. Si marca $119,25\ud{\Omega}$, la temperatura es de $50\ud{^\circ C}$.`,
'Todo termómetro altera lo que mide. Uno frío y grande en un vaso pequeño lo enfría. Por eso los sensores buenos son diminutos. También hay que vigilar que estén a la temperatura del aire y no a la que les da el sol: la temperatura de los partes del tiempo se toma siempre a la sombra y con ventilación.']},
{t:'El termómetro de gas',p:[
r`Se encierra un gas en un volumen fijo y se mide su presión. Al enfriarlo, la presión baja en línea recta. Con gases distintos salen rectas distintas, pero **todas apuntan a la misma temperatura** cuando se prolongan hasta presión cero: $-273,15\ud{^\circ C}$.`,
{figura:grafica({x:[-300,100],y:[0,1.6],ejeX:'temperatura (°C)',ejeY:'presión (atm)',titulo:'Presión de tres gases a volumen constante según su temperatura',series:[{puntos:[[-180,.41],[100,1.64*.99]],nombre:'medidas con tres cantidades de gas',color:'var(--c1)'},{puntos:[[-180,.273],[100,1.093]],color:'var(--c1)'},{puntos:[[-180,.137],[100,.546]],color:'var(--c1)'},{puntos:[[-273.15,0],[-180,.41]],nombre:'prolongación',raya:true,color:'var(--c2)'},{puntos:[[-273.15,0],[-180,.273]],raya:true,color:'var(--c2)'},{puntos:[[-273.15,0],[-180,.137]],raya:true,color:'var(--c2)'}],marcas:[{x:-273.15,y:0,texto:''}]}),pie:'Las tres rectas se encuentran en el cero absoluto. Los gases reales se licúan antes de llegar.'}]}],
carrera:[
{t:'La temperatura como función de estado',p:[
r`El principio cero dice que el equilibrio térmico es una relación transitiva. Eso basta para demostrar que existe una función de las variables de cada sistema, $\theta(p,V,\dots)$, que toma el mismo valor en todos los que están en equilibrio entre sí. Las curvas donde $\theta$ es constante son las **isotermas**. Cualquier función creciente de $\theta$ serviría igual, así que esto define la temperatura, pero no una escala.`,
r`La escala se elige. Una escala empírica depende de la sustancia: un termómetro de alcohol y uno de mercurio, ajustados en $0$ y $100$, no coinciden exactamente en $50$. El segundo principio permite definir una escala que no depende de ninguna sustancia ([[F07.08]]), y que es la misma que da un gas muy diluido:`,
{f:r`T=T_0\lim_{p_0\to0}\frac{p}{p_0}`}]},
{t:'La definición actual del kelvin',p:[
r`Hasta $2019$ el kelvin se definía dando el valor $273,16\ud{K}$ al **punto triple** del agua, donde conviven hielo, líquido y vapor. Desde entonces se fija el valor de la constante de Boltzmann,`,
{f:r`k=1,380\,649\cdot10^{-23}\ud{J/K}`},
r`sin incertidumbre. Un kelvin es el cambio de temperatura que cambia la energía $kT$ en esa cantidad de julios. La definición ya no depende de una sustancia ni de un aparato. El punto triple sigue valiendo $273,16\ud{K}$, pero ahora es un valor medido.`,
r`En la práctica los laboratorios usan la escala internacional ITS-90, con puntos fijos como el triple del agua o la solidificación del oro, a $1337,33\ud{K}$, y termómetros de platino entre ellos.`]},
{t:'Qué mide en realidad',p:[
r`En un gas, la temperatura es proporcional a la energía cinética media de sus moléculas, $\langle E_c\rangle=\tfrac32kT$ ([[F08.01]]). La definición general es otra: dice cuánto cambia la entropía al añadir energía, $\frac1T=\frac{\partial S}{\partial U}$ ([[F08.03]]). En los dos casos hay que hablar de muchas partículas y de un estado de equilibrio. Una sola molécula no tiene temperatura.`,
r`Con la definición general se admiten sistemas con temperatura **negativa** en kelvin. Ocurre si la energía tiene un máximo, como en un conjunto de espines dentro de un campo magnético, y se logra que haya más en el nivel alto que en el bajo. No están más fríos que el cero absoluto: ceden calor a cualquier cuerpo de temperatura positiva, así que están más calientes que todos.`]}]},
formulas:[
{n:'De Celsius a kelvin',f:r`T=t+273,15`,d:'El tamaño del grado es el mismo. Una diferencia vale igual en las dos.'},
{n:'De Celsius a Fahrenheit',f:r`t_F=1,8\,t_C+32`,d:r`Una diferencia de $1\ud{^\circ C}$ son $1,8\ud{^\circ F}$.`},
{n:'Termómetro de gas a volumen constante',f:r`\frac{T}{T_0}=\frac{p}{p_0}`,d:'Exacto en el límite de un gas muy diluido. En kelvin y con presión absoluta.'},
{n:'Sensor de platino',f:r`R=R_0(1+\alpha t)`,d:r`$t$ en grados Celsius. Aproximación lineal, con $\alpha=3,85\cdot10^{-3}\ud{^\circ C^{-1}}$.`}],
ejemplo:{t:'Un termómetro de gas',p:[
r`Un bulbo con gas marca $90,0\ud{kPa}$ dentro de hielo que se funde y $122,9\ud{kPa}$ en un horno tibio. ¿A qué temperatura está el horno? ¿Qué presión marcaría en nitrógeno líquido, a $77,3\ud{K}$?`,
{pasos:[
['Referencia',r`$T_0=273,15\ud{K}$ y $p_0=90,0\ud{kPa}$.`],
['Horno',r`$T=273,15\cdot\frac{122,9}{90,0}=373,0\ud{K}$.`],
['En Celsius',r`$373,0-273,15=99,9\ud{^\circ C}$, casi agua hirviendo.`],
['Nitrógeno líquido',r`$p=90,0\cdot\frac{77,3}{273,15}=25,5\ud{kPa}$.`]]}],
fin:['Si se hubieran usado grados Celsius en la proporción, habría que dividir entre cero. Las proporciones solo tienen sentido en una escala que empieza en el cero absoluto.'],
comprueba:[['273.15[K]*122.9/90',373,'K'],['90[kPa]*77.3/273.15',25.47,'kPa'],['(119.25/100-1)/3.85e-3',50,''],['1.8*37+32',98.6,''],['1.380649e-23[J/K]*300[K]',4.142e-21,'J']]},
ejercicios:[
{nivel:'base',p:'En una ciudad de Estados Unidos hay 86 °F. ¿Cuántos grados Celsius son? Escribe solo el número.',calc:'(86-32)/1.8',r:30,u:'',pista:'Resta 32 y divide entre 1,8.',sol:r`$\frac{86-32}{1,8}=30$, unos $30\ud{^\circ C}$.`},
{nivel:'base',p:'El nitrógeno hierve a −195,8 °C. ¿Cuántos kelvin son?',calc:'(273.15-195.8)*1[K]',r:77.35,u:'K',pista:'Suma 273,15.',sol:r`$-195,8+273,15=77,35\ud{K}$.`},
{nivel:'intermedio',p:'Un sensor Pt100 marca 138,5 Ω. ¿A qué temperatura está, en grados Celsius? Escribe solo el número.',calc:'(138.5/100-1)/3.85e-3',r:100,u:'',pista:'Despeja la temperatura en la fórmula lineal.',sol:r`$\frac{1,385-1}{3,85\cdot10^{-3}}=100$, es decir, $100\ud{^\circ C}$.`},
{nivel:'intermedio',p:'¿A qué temperatura marcan lo mismo un termómetro Celsius y uno Fahrenheit? Escribe el número con su signo.',calc:'32/(1-1.8)',r:-40,u:'',pista:r`Iguala $t=1,8t+32$.`,sol:r`$-0,8t=32$, luego $t=-40$.`},
{nivel:'carrera',p:'Un termómetro de gas marca 60,0 kPa en el punto triple del agua, 273,16 K, y 87,5 kPa en un baño. ¿Qué temperatura tiene el baño?',calc:'273.16[K]*87.5/60',r:398.4,u:'K',pista:'Las presiones son proporcionales a las temperaturas.',sol:r`$273,16\cdot\frac{87,5}{60,0}=398,4\ud{K}$. Para ser exactos, habría que repetir la medida con menos gas y extrapolar.`},
{nivel:'carrera',p:'¿A qué temperatura vale kT un electronvoltio?',calc:'1[eV]/(1.380649e-23[J/K])',r:11605,u:'K',pista:r`$1\ud{eV}=1,602\cdot10^{-19}\ud{J}$.`,sol:r`$\frac{1,602\cdot10^{-19}}{1,381\cdot10^{-23}}=11\,605\ud{K}$. A temperatura ambiente, $kT$ es una cuarentava parte de un electronvoltio.`}],
errores:[
['Decir que 20 °C es el doble de caliente que 10 °C','El cero de la escala Celsius es arbitrario. En kelvin, son 293 y 283: solo un 3,5 % más.'],
['Sumar 273,15 a una diferencia de temperatura','Una subida de 5 °C es una subida de 5 K.'],
['Confundir temperatura y calor','Una chispa de una bengala está a mil grados y apenas quema, porque tiene muy poca energía.']],
test:[
['base','¿Qué comparten dos cuerpos en equilibrio térmico?',['La energía','La temperatura','El calor'],1,'Es la propiedad que decide si pasa calor entre ellos.'],
['base','¿Cuánto es una diferencia de 10 °C, en kelvin?',['10','283','18'],0,'El grado tiene el mismo tamaño.'],
['base','¿Por qué hay que esperar para leer un termómetro?',['Porque el alcohol se evapora','Porque la escala se mueve sola','Tiene que igualarse con el cuerpo'],2,'Muestra su propia temperatura.'],
['intermedio','¿Para qué sirve el principio cero?',['Para usar termómetros','Para calcular el trabajo de una máquina','Para saber cuánta energía tiene un cuerpo'],0,'Dos cuerpos que marcan lo mismo están en equilibrio entre sí.'],
['intermedio','¿Qué tienen en común los termómetros de gas distintos?',['Que marcan la misma presión','Su recta apunta al cero absoluto','Que usan siempre helio a baja presión'],1,'Todas las rectas cortan el eje en −273,15 °C.'],
['intermedio','¿Qué mide directamente un sensor Pt100?',['Una longitud','Un volumen','Una resistencia'],2,'De ella se deduce la temperatura.'],
['carrera','¿Cómo se define el kelvin desde 2019?',['Con el punto triple del agua','Con el cero y el cien de Celsius','Fijando la constante de Boltzmann'],2,'Ya no depende de una sustancia.'],
['carrera','Un sistema tiene temperatura absoluta negativa. ¿Qué hace con otro normal?',['Le cede calor','Le quita calor','No intercambia nada con él'],0,'Está más caliente que cualquiera de temperatura positiva.'],
['carrera','¿Qué propiedad del equilibrio térmico permite definir la temperatura?',['Que tarda en alcanzarse','Es transitivo','Que conserva la energía total'],1,'Así los sistemas se reparten en clases, y cada una recibe una etiqueta.']],
resumen:['Dos cuerpos en equilibrio térmico tienen la misma temperatura.','El calor pasa del cuerpo de mayor temperatura al de menor.','En las fórmulas se usan kelvin, que empiezan en el cero absoluto.','El kelvin se define fijando la constante de Boltzmann.'],
fuentes:[['OpenStax · Física universitaria, 1.1 Temperatura y equilibrio térmico',OS+'1-1-temperatura-y-equilibrio-termico'],['OpenStax · Física universitaria, 1.2 Termómetros y escalas de temperatura',OS+'1-2-termometros-y-escalas-de-temperatura'],['Wikipedia · Punto triple',wiki('Punto_triple')]]
})

ampliar('F07.02',{
minutos:50,
pregunta:'¿Por qué se dejan huecos entre los tramos de un puente?',
clave:r`Porque casi todos los materiales ocupan más al calentarse. En los sólidos el cambio es pequeño, pero imposible de frenar por la fuerza. En los gases es enorme y sigue una ley muy simple, la misma para todos: $pV=nRT$.`,
objetivos:['Calcular dilataciones lineales y de volumen.','Estimar las tensiones que aparecen si no se deja dilatar una pieza.','Usar la ecuación de los gases ideales.','Aplicar la ley de Dalton a mezclas.'],
requiere:['F07.01','F06.01'],
abre:['F07.05','F07.06','F08.01'],
matematicas:[
{t:'Tanto por uno',p:[
r`Un coeficiente de $12\cdot10^{-6}$ por grado quiere decir que cada metro crece $12$ micras por cada grado. Para hallar el alargamiento se multiplican tres cosas: longitud, coeficiente y cambio de temperatura.`]},
{nivel:'carrera',t:'Despreciar los cuadrados',p:[
r`$(1+x)^3=1+3x+3x^2+x^3$. Si $x=0,001$, $3x$ vale $0,003$ y $3x^2$, tres millonésimas. Quedarse con $1+3x$ es una aproximación excelente. De ahí sale que el volumen se dilata el triple que la longitud.`]}],
niveles:{
base:[
{t:'Los sólidos crecen un poco',p:[
r`Una barra de longitud $L$ que se calienta $\Delta T$ grados se alarga`,
{f:r`\Delta L=\alpha\,L\,\Delta T`},
{tabla:{cab:['Material',r`α (millonésimas por grado)`,'Crece cada 10 m con 30 °C más'],filas:[['Aluminio','25','7,5 mm'],['Cobre','17','5,1 mm'],['Acero y hormigón','12','3,6 mm'],['Vidrio corriente','9','2,7 mm'],['Pyrex','3','0,9 mm'],['Invar','0,9','0,3 mm']]}},
'Los agujeros también se agrandan, como si estuvieran llenos del mismo material. Por eso calentar la tapa metálica de un tarro ayuda a abrirlo. El hormigón armado es posible gracias a una casualidad: el acero y el hormigón se dilatan casi lo mismo. Si no, se separarían con el primer verano.']},
{t:'Los gases crecen mucho',p:[
r`Al hinchar una rueda en invierno y salir a la carretera en verano, la presión sube. Un globo metido en el congelador se encoge. Tres reglas sencillas lo resumen:`,
{lista:['A **temperatura** fija, a mitad de volumen, el doble de presión (Boyle).','A **presión** fija, el volumen es proporcional a la temperatura absoluta (Charles).','A **volumen** fijo, la presión es proporcional a la temperatura absoluta (Gay-Lussac).']},
r`Juntas dicen que $\frac{pV}{T}$ no cambia mientras no entre ni salga gas. La temperatura tiene que ir siempre en kelvin y la presión tiene que ser la absoluta.`]}],
intermedio:[
{t:'La ecuación de los gases ideales',p:[
{f:r`p\,V=n\,R\,T\qquad\qquad R=8,314\ud{J/(mol\,K)}`},
r`$n$ es la cantidad de sustancia en moles, la masa entre la masa molar. Un mol de cualquier gas, a $0\ud{^\circ C}$ y una atmósfera, ocupa $22,4$ litros. Lo notable es que $R$ es la misma para todos: al gas ideal solo le importa **cuántas** moléculas hay, no cuáles.`,
r`Con la densidad se escribe $p=\frac{\varrho RT}{M}$. Vale muy bien si las moléculas están lejos unas de otras, con presiones de pocas atmósferas y lejos del punto de licuación ([[F07.11]]).`,
{figura:grafica({x:[5,60],y:[0,500],ejeX:'volumen (L)',ejeY:'presión (kPa)',titulo:'Isotermas de un mol de gas ideal a tres temperaturas',series:[{f:v=>8.314*600/v,nombre:'600 K'},{f:v=>8.314*450/v,nombre:'450 K'},{f:v=>8.314*300/v,nombre:'300 K'}]}),pie:'Cada curva es una isoterma: todos sus puntos tienen la misma temperatura.'}]},
{t:'Los líquidos y el agua',p:[
r`En volumen, $\Delta V=\beta V\Delta T$. En un sólido, $\beta=3\alpha$. Los líquidos se dilatan bastante más. Un depósito de $60$ litros de gasolina, con $\beta\approx950\cdot10^{-6}$, gana más de un litro si sube $20$ grados. Por eso no conviene llenarlo hasta el borde.`,
r`El agua es una excepción: entre $0$ y $4\ud{^\circ C}$ se **encoge** al calentarse. Su mayor densidad está a $4\ud{^\circ C}$. En invierno, el agua a esa temperatura se queda en el fondo de los lagos, y el hielo, menos denso, flota y protege lo que hay debajo. Muchos peces sobreviven gracias a ello.`]},
{t:'Mezclas',p:[
r`En una mezcla de gases ideales, cada uno se comporta como si estuviera solo. La presión total es la suma de las **presiones parciales**, $p_i=x_ip$, con $x_i$ la fracción de moles. Es la **ley de Dalton**. En el aire a nivel del mar, el oxígeno, un $21\ud{\%}$, aporta unos $21\ud{kPa}$. En lo alto del Everest quedan unos $7$. No falta porcentaje de oxígeno, falta presión.`]}],
carrera:[
{t:'Los coeficientes, con derivadas',p:[
{f:r`\beta=\frac1V\left(\frac{\partial V}{\partial T}\right)_p\qquad\qquad\kappa_T=-\frac1V\left(\frac{\partial V}{\partial p}\right)_T`},
r`El subíndice dice qué se mantiene fijo. Para un gas ideal, $\beta=\frac1T$ y $\kappa_T=\frac1p$. Como la ecuación de estado liga las tres variables, sus derivadas cumplen $\left(\frac{\partial p}{\partial T}\right)_V\left(\frac{\partial T}{\partial V}\right)_p\left(\frac{\partial V}{\partial p}\right)_T=-1$, y de ahí`,
{f:r`\left(\frac{\partial p}{\partial T}\right)_V=\frac{\beta}{\kappa_T}`},
r`Para el agua a $25\ud{^\circ C}$, con $\beta=2,6\cdot10^{-4}\ud{K^{-1}}$ y $\kappa_T=4,5\cdot10^{-10}\ud{Pa^{-1}}$, sale $0,58\ud{MPa/K}$. Un recipiente lleno de agua y cerrado puede reventar con unos pocos grados.`]},
{t:'Tensiones térmicas',p:[
r`Si a una barra no se le permite crecer, aparece una tensión igual a la que haría falta para comprimirla lo que habría crecido: $\sigma=E\,\alpha\,\Delta T$, con $E$ el módulo de Young. No depende de la longitud. En el acero, con $E=200\ud{GPa}$, son $2,4\ud{MPa}$ por cada grado. Con $40$ grados, un raíl aprieta con casi cien megapascales. Las vías modernas se sueldan sin juntas y se tensan al colocarlas, de modo que ni en verano ni en invierno se superen los límites.`,
r`Un vaso de vidrio grueso se rompe con agua hirviendo porque la cara interior se dilata antes que la exterior. El Pyrex aguanta porque su coeficiente es tres veces menor.`]},
{t:'Por qué se dilatan',p:[
r`Los átomos de un sólido vibran en un pozo de energía. Si el pozo fuera una parábola, la distancia media no cambiaría con la amplitud. Pero el pozo real es **asimétrico**: cuesta más acercar dos átomos que alejarlos. Al vibrar más, pasan más tiempo lejos que cerca. Con $U(x)=ax^2-bx^3$ sale un desplazamiento medio $\langle x\rangle=\frac{3b}{4a^2}kT$, proporcional a la temperatura. La dilatación mide lo que un sólido se aparta del oscilador ideal, y por eso los materiales con enlaces muy fuertes se dilatan poco.`]}]},
formulas:[
{n:'Dilatación lineal',f:r`\Delta L=\alpha L\,\Delta T`,d:r`En volumen, $\Delta V=\beta V\Delta T$, con $\beta=3\alpha$ en un sólido.`},
{n:'Gas ideal',f:r`pV=nRT`,d:r`Presión absoluta y temperatura en kelvin. $n=\frac mM$.`},
{n:'Cambio de estado',f:r`\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}`,d:'Misma cantidad de gas.'},
{n:'Ley de Dalton',f:r`p_i=x_i\,p`,d:'Presión parcial de cada gas en una mezcla ideal.'},
{n:'Tensión térmica',f:r`\sigma=E\alpha\,\Delta T`,d:'Barra con los extremos fijos.'}],
ejemplo:{t:'Un neumático en verano',p:[
r`Un neumático de $30$ litros se hincha a $2,2\ud{bar}$ por encima de la atmosférica, que es $1,0\ud{bar}$, a $15\ud{^\circ C}$. Tras un viaje está a $50\ud{^\circ C}$. ¿Qué marca el manómetro si el volumen no cambia? ¿Qué masa de aire tiene? $M=0,029\ud{kg/mol}$.`,
{pasos:[
['Presión absoluta al principio',r`$2,2+1,0=3,2\ud{bar}$.`],
['Temperaturas',r`$288,15$ y $323,15\ud{K}$.`],
['A volumen constante',r`$p_2=3,2\cdot\frac{323,15}{288,15}=3,59\ud{bar}$ absolutos.`],
['En el manómetro',r`$3,59-1,0=2,59\ud{bar}$, casi $0,4$ más.`],
['Cantidad de aire',r`$n=\frac{3,2\cdot10^5\cdot0,030}{8,314\cdot288,15}=4,01\ud{mol}$, unos $116$ gramos.`]]}],
fin:['Por eso la presión se mide en frío. Si se quita aire en caliente para dejar la cifra del fabricante, al enfriarse quedará baja.'],
comprueba:[['3.2[bar]*323.15/288.15-1[bar]',2.589,'bar'],['3.2[bar]*30[L]/(8.314[J/mol/K]*288.15[K])*0.029[kg/mol]',116.2,'g'],['8.314[J/mol/K]*1[mol]*273.15[K]/(101325[Pa])',22.4,'L'],['200[GPa]*12e-6*40',96,'MPa'],['2.6e-4/(4.5e-10)*1[Pa]',0.578,'MPa']]},
ejercicios:[
{nivel:'base',p:'Un puente de acero mide 200 m. ¿Cuántos centímetros crece si se calienta 40 grados? α = 12·10⁻⁶ por grado.',calc:'12e-6*200[m]*40',r:9.6,u:'cm',pista:'Multiplica los tres factores.',sol:r`$12\cdot10^{-6}\cdot200\cdot40=0,096\ud{m}=9,6\ud{cm}$.`},
{nivel:'base',p:'Un gas ocupa 6 L a 100 kPa. ¿Qué volumen ocupa a 300 kPa y la misma temperatura?',calc:'6[L]*100[kPa]/(300[kPa])',r:2,u:'L',pista:'Triple de presión.',sol:r`$\frac{6\cdot100}{300}=2\ud{L}$.`},
{nivel:'intermedio',p:'¿Cuántos moles de aire hay en una habitación de 50 m³ a 100 kPa y 293 K?',calc:'100[kPa]*50[m^3]/(8.314[J/mol/K]*293[K])',r:2053,u:'mol',pista:r`$n=\frac{pV}{RT}$.`,sol:r`$\frac{10^5\cdot50}{8,314\cdot293}=2053\ud{mol}$, unos $60\ud{kg}$ de aire.`},
{nivel:'intermedio',p:'Un frasco de vidrio de 1000 cm³ está lleno de alcohol hasta el borde. Se calienta 20 grados. ¿Cuántos centímetros cúbicos rebosan? β = 1100·10⁻⁶ para el alcohol y 27·10⁻⁶ para el vidrio.',calc:'1000[cm^3]*(1100e-6-27e-6)*20',r:21.5,u:'cm^3',pista:'El frasco también crece.',sol:r`$1000\cdot1073\cdot10^{-6}\cdot20=21,5\ud{cm^3}$.`},
{nivel:'carrera',p:r`Una barra de aluminio con los extremos fijos se calienta 30 K. $E=70\ud{GPa}$ y $\alpha=25\cdot10^{-6}\ud{K^{-1}}$. ¿Qué tensión soporta, en megapascales?`,calc:'70[GPa]*25e-6*30',r:52.5,u:'MPa',pista:r`$\sigma=E\alpha\Delta T$.`,sol:r`$70\cdot10^9\cdot25\cdot10^{-6}\cdot30=52,5\ud{MPa}$.`},
{nivel:'carrera',p:'Un péndulo de reloj de acero, con α = 12·10⁻⁶ por grado, va en hora a 20 °C. ¿Cuántos segundos atrasa al día a 30 °C?',calc:'0.5*12e-6*10*86400[s]',r:5.18,u:'s',pista:'El periodo va con la raíz de la longitud: el cambio relativo es la mitad.',sol:r`$\tfrac12\cdot12\cdot10^{-6}\cdot10\cdot86\,400=5,18\ud{s}$.`}],
errores:[
['Usar grados Celsius en la ecuación de los gases','De 10 a 20 °C el volumen no se duplica. Crece un 3,5 %.'],
['Usar la presión del manómetro','Hay que sumarle la atmosférica.'],
['Creer que los agujeros se cierran al calentar la pieza','Se agrandan en la misma proporción que todo lo demás.']],
test:[
['base','Se calienta una arandela. ¿Qué le ocurre al agujero?',['Se agranda','Se cierra un poco','Se queda igual'],0,'Todas las distancias crecen en la misma proporción.'],
['base','Un gas se comprime a la mitad de volumen sin cambiar su temperatura. ¿Y la presión?',['Se reduce a la mitad','No cambia','Se duplica'],2,'Es la ley de Boyle.'],
['base','¿Por qué funciona el hormigón armado?',['El acero pesa más que el hormigón','Se dilatan casi igual','El hormigón no se dilata nunca'],1,'Si no, se despegarían.'],
['intermedio','Un gas pasa de 27 °C a 327 °C a presión constante. ¿Qué hace su volumen?',['Se multiplica por 12','Se duplica','No cambia'],1,'De 300 a 600 kelvin.'],
['intermedio','¿A qué temperatura es más densa el agua líquida?',['A 0 °C','A 100 °C','A unos 4 °C'],2,'Por eso los lagos se hielan desde arriba.'],
['intermedio','¿Por qué cuesta respirar en el Everest?',['Hay menos presión de oxígeno','El porcentaje de oxígeno es mucho menor','El aire pesa más que a nivel del mar'],0,'La proporción es la misma, un 21 %.'],
['carrera',r`¿Cuánto vale $\beta$ en un gas ideal?`,[r`$\frac1p$`,r`$\frac1T$`,r`$nR$`],1,'A presión constante, V es proporcional a T.'],
['carrera','Una barra fija por los extremos es el doble de larga. ¿Cómo cambia su tensión térmica?',['Se duplica','Se reduce a la mitad','No cambia'],2,'Solo depende del material y del cambio de temperatura.'],
['carrera','¿Por qué se dilata un sólido?',['El pozo de energía es asimétrico','Los átomos aumentan de tamaño al calentarse','Aparecen huecos entre los granos del material'],0,'Cuesta menos separarlos que juntarlos.']],
resumen:[r`Un sólido se alarga $\alpha L\Delta T$, y su volumen crece el triple de esa proporción.`,r`En un gas ideal, $pV=nRT$, con presión absoluta y kelvin.`,'En una mezcla, cada gas aporta su presión parcial.','Impedir la dilatación crea tensiones muy grandes.'],
fuentes:[['OpenStax · Física universitaria, 1.3 Dilatación térmica',OS+'1-3-dilatacion-termica'],['OpenStax · Física universitaria, 2.1 Modelo molecular de un gas ideal',OS+'2-1-modelo-molecular-de-un-gas-ideal'],['Wikipedia · Ley de los gases ideales',wiki('Ley_de_los_gases_ideales')]]
})

ampliar('F07.03',{
minutos:50,
pregunta:'¿Por qué la arena de la playa quema y el agua sigue fría bajo el mismo sol?',
clave:r`Porque hace falta mucha más energía para calentar un kilo de agua que uno de arena. Esa es la **capacidad** de cada material para guardar calor. Y para fundir o hervir algo hace falta todavía más energía, sin que la temperatura cambie.`,
objetivos:['Distinguir calor, temperatura y energía interna.','Calcular el calor necesario para cambiar una temperatura o un estado.','Resolver balances de calor en mezclas.','Entender la capacidad calorífica como función de la temperatura.'],
requiere:['F07.01','F04.02'],
abre:['F07.04','F07.05','F07.11'],
matematicas:[
{t:'Un balance',p:[
r`En un recipiente aislado, el calor que ceden unos es el que reciben otros. Se escribe $\sum mc\,(T_f-T_i)=0$. Los términos de los cuerpos que se enfrían salen negativos. Al despejar, la temperatura final es una **media ponderada**, con pesos $mc$.`]},
{nivel:'carrera',t:'Sumar con una capacidad que cambia',p:[
r`Si $c$ depende de $T$, cada pequeño paso aporta $\dd Q=m\,c(T)\,\dd T$, y el total es la integral. Con $c=aT^3$ sale $Q=\frac{ma}{4}(T_2^4-T_1^4)$.`]}],
niveles:{
base:[
{t:'Calor es energía en camino',p:[
'El **calor** es la energía que pasa de un cuerpo a otro porque tienen distinta temperatura. No está dentro de los cuerpos. Lo que tienen dentro es **energía interna**. Decir que un radiador «tiene mucho calor» es como decir que una nube tiene mucha lluvia caída.',
r`Se mide en julios. La caloría, $4,184\ud{J}$, es lo que hace falta para calentar un grado un gramo de agua. Las «calorías» de los alimentos son en realidad kilocalorías. Una galleta de $50\ud{kcal}$ tiene energía para calentar un litro de agua $50$ grados.`]},
{t:'Calentar y cambiar de estado',p:[
{f:r`Q=m\,c\,\Delta T\qquad\qquad Q=m\,L`},
{tabla:{cab:['Sustancia',r`c (J/kg·K)`],filas:[['Agua','4186'],['Hielo','2090'],['Aire, a presión constante','1005'],['Aluminio','900'],['Arena y vidrio','unos 840'],['Hierro','452'],['Cobre','387']]}},
r`El agua tiene un **calor específico** muy grande. Por eso refrigera motores, calienta radiadores y suaviza el clima de la costa.`,
r`Mientras el hielo se funde, su temperatura no pasa de $0\ud{^\circ C}$, aunque lo pongas al fuego. La energía se gasta en separar las moléculas. Es el **calor latente**: $334\ud{kJ/kg}$ para fundir hielo y $2256\ud{kJ/kg}$ para evaporar agua. Evaporar un litro cuesta más de cinco veces lo que calentarlo de $0$ a $100$ grados. Al sudar, tu cuerpo aprovecha ese gasto para enfriarse.`]}],
intermedio:[
{t:'La curva de calentamiento',p:[
r`Se calienta un kilo de hielo desde $-20\ud{^\circ C}$ con una resistencia de $1\ud{kW}$:`,
{figura:grafica({x:[0,3100],y:[-20,130],ejeX:'energía suministrada (kJ)',ejeY:'temperatura (°C)',titulo:'Curva de calentamiento de un kilo de agua',series:[{puntos:[[0,-20],[41.8,0],[375.8,0],[794.4,100],[3050.4,100],[3095,122]]}]}),pie:'Las dos mesetas son la fusión y la ebullición. La segunda ocupa casi tres cuartas partes del total.'},
{tabla:{cab:['Tramo','Energía'],filas:[['Hielo, de −20 a 0 °C','41,8 kJ'],['Fusión','334 kJ'],['Agua, de 0 a 100 °C','418,6 kJ'],['Ebullición','2256 kJ']]}},
'La pendiente es menor en el agua que en el hielo, porque su calor específico es el doble.']},
{t:'Calorimetría',p:[
r`En un recipiente aislado se mezclan cuerpos a distinta temperatura. La suma de calores es cero. Si puede haber cambio de estado, hay que comprobarlo **antes** de despejar. Con hielo y agua, se compara el calor que puede ceder el agua al bajar a $0\ud{^\circ C}$ con el que pide el hielo para fundirse. Si no llega, el final es una mezcla a $0\ud{^\circ C}$, y la incógnita es cuánto hielo queda.`,
r`Las capacidades molares muestran una regularidad: el aluminio, el hierro, el cobre y el plomo tienen casi la misma por mol, unos $25\ud{J/(mol\,K)}$, es decir, $3R$. Es la **ley de Dulong y Petit**. Por kilo son muy distintas porque un kilo de plomo tiene muchos menos átomos que uno de aluminio.`]}],
carrera:[
{t:'Dos capacidades',p:[
r`El calor necesario depende del camino. A volumen constante, todo va a la energía interna. A presión constante, el cuerpo también hace trabajo al dilatarse. Por eso hay dos capacidades:`,
{f:r`C_V=\left(\frac{\partial U}{\partial T}\right)_V\qquad\qquad C_p=\left(\frac{\partial H}{\partial T}\right)_p`},
r`$H=U+pV$ es la **entalpía**, y el calor latente de un cambio a presión constante es la diferencia de entalpía entre las dos fases. En general,`,
{f:r`C_p-C_V=\frac{TV\beta^2}{\kappa_T}`},
r`En sólidos y líquidos la diferencia es pequeña. En el cobre a temperatura ambiente es un $3\ud{\%}$. En un gas ideal es $nR$, un $40\ud{\%}$ en el aire. El agua a $4\ud{^\circ C}$ tiene $\beta=0$ y las dos coinciden.`]},
{t:'La capacidad baja con el frío',p:[
r`Cerca del cero absoluto, la ley de Dulong y Petit falla: las capacidades tienden a cero. En $1907$, Einstein lo explicó suponiendo que las vibraciones solo pueden tomar energía en paquetes. Con frío no hay bastante para un paquete. Debye lo mejoró, y a baja temperatura`,
{f:r`C_V\approx\frac{12\pi^4}{5}\,nR\left(\frac{T}{\Theta_D}\right)^3`},
{figura:grafica({x:[0,500],y:[0,30],ejeX:'temperatura (K)',ejeY:'capacidad molar (J/mol·K)',titulo:'Capacidad molar del cobre y del diamante según el modelo de Debye',series:[{puntos:debye(343),nombre:'cobre, 343 K'},{puntos:debye(2230),nombre:'diamante, 2230 K'},{puntos:[[0,24.94],[500,24.94]],nombre:'3R',raya:true}]}),pie:'Modelo de Debye. En la leyenda, la temperatura de Debye de cada sólido. El diamante, de enlaces muy rígidos, está lejos de 3R a temperatura ambiente.'},
r`En los metales, los electrones añaden un término proporcional a $T$, que gana por debajo de unos pocos kelvin ([[F14.05]]).`]},
{t:'Un caso especial',p:[
r`Los cambios de fase corrientes, de **primer orden**, tienen calor latente. Hay otros, continuos, que no lo tienen. El hierro pierde su magnetismo a $1043\ud{K}$ sin absorber calor de golpe, pero su capacidad calorífica presenta un pico agudo. Al medir la capacidad según la temperatura, el calorímetro delata transiciones que no se ven. Es el fundamento de la calorimetría diferencial de barrido, muy usada con polímeros, fármacos y proteínas.`]}]},
formulas:[
{n:'Calor y temperatura',f:r`Q=mc\,\Delta T`,d:'Sin cambio de estado. En moles, $Q=nC_m\\Delta T$.'},
{n:'Calor latente',f:r`Q=mL`,d:r`A temperatura constante. Agua: fusión, $334\ud{kJ/kg}$. Ebullición, $2256\ud{kJ/kg}$.`},
{n:'Balance en un calorímetro',f:r`\sum_i m_ic_i(T_f-T_i)+\sum_j m_jL_j=0`,d:r`$L$ positivo si se funde o se evapora.`},
{n:'Ley de Dulong y Petit',f:r`C_m\approx3R=24,9\ud{J/(mol\,K)}`,d:'Sólidos sencillos lejos del cero absoluto.'},
{n:'Relación entre capacidades',f:r`C_p-C_V=\frac{TV\beta^2}{\kappa_T}`,d:r`En un gas ideal, $nR$.`}],
ejemplo:{t:'Hielo en un refresco',p:[
r`Se echan $60\ud{g}$ de hielo a $-10\ud{^\circ C}$ en $300\ud{g}$ de agua a $25\ud{^\circ C}$. ¿Se funde todo? ¿A qué temperatura queda? El vaso está aislado.`,
{pasos:[
['Calor que puede ceder el agua hasta 0 °C',r`$0,300\cdot4186\cdot25=31\,400\ud{J}$.`],
['Calentar el hielo hasta 0 °C',r`$0,060\cdot2090\cdot10=1254\ud{J}$.`],
['Fundirlo',r`$0,060\cdot334\,000=20\,040\ud{J}$. En total, $21\,300$, menos que $31\,400$: se funde todo.`],
['Lo que sobra',r`$31\,395-21\,294=10\,101\ud{J}$ para calentar $360\ud{g}$ de agua desde $0\ud{^\circ C}$.`],
['Temperatura final',r`$\frac{10\,101}{0,360\cdot4186}=6,7\ud{^\circ C}$.`]]}],
fin:['Casi todo el efecto viene de la fusión. La misma masa de agua a 0 °C habría dejado el refresco a unos 21 grados.'],
comprueba:[['0.3[kg]*4186[J/kg/K]*25[K]',31.4,'kJ'],['0.06[kg]*(2090[J/kg/K]*10[K]+334[kJ/kg])',21.29,'kJ'],['(31395[J]-21294[J])/(0.36[kg]*4186[J/kg/K])',6.7,'K'],['300*25/360',20.83,''],['3*8.314[J/mol/K]',24.94,'J/mol/K']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos kilojulios hacen falta para calentar 1,5 kg de agua de 20 a 100 °C?',calc:'1.5[kg]*4186[J/kg/K]*80[K]',r:502,u:'kJ',pista:r`$Q=mc\Delta T$.`,sol:r`$1,5\cdot4186\cdot80=502\,000\ud{J}=502\ud{kJ}$.`},
{nivel:'base',p:'Un hervidor de 2 kW calienta 1 kg de agua 80 grados. ¿Cuántos segundos tarda, sin pérdidas?',calc:'1[kg]*4186[J/kg/K]*80[K]/(2[kW])',r:167,u:'s',pista:'Energía entre potencia.',sol:r`$\frac{334\,880}{2000}=167\ud{s}$.`},
{nivel:'intermedio',p:'Se mete una pieza de 200 g a 90 °C en 400 g de agua a 20 °C, y quedan a 23,2 °C. ¿Qué calor específico tiene la pieza?',calc:'0.4[kg]*4186[J/kg/K]*3.2[K]/(0.2[kg]*66.8[K])',r:401,u:'J/kg/K',pista:'Lo que gana el agua lo pierde la pieza.',sol:r`$\frac{0,4\cdot4186\cdot3,2}{0,2\cdot66,8}=401\ud{J/(kg\,K)}$, cercano al del cobre.`},
{nivel:'intermedio',p:'Una persona suda y evapora 0,5 L de agua en una hora. ¿Qué potencia disipa? Calor de vaporización a 37 °C: 2430 kJ/kg.',calc:'0.5[kg]*2430[kJ/kg]/(1[h])',r:337.5,u:'W',pista:'Una hora son 3600 s.',sol:r`$\frac{0,5\cdot2,43\cdot10^6}{3600}=337,5\ud{W}$.`},
{nivel:'carrera',p:r`Halla $C_p-C_V$ para un mol de cobre a 300 K. $V=7,1\ud{cm^3}$, $\beta=5,0\cdot10^{-5}\ud{K^{-1}}$ y $\kappa_T=7,1\cdot10^{-12}\ud{Pa^{-1}}$. En J/K.`,calc:'300[K]*7.1[cm^3]*(5e-5)^2/(7.1e-12)*1[Pa]/(1[K^2])',r:0.75,u:'J/K',pista:r`$\frac{TV\beta^2}{\kappa_T}$.`,sol:r`$\frac{300\cdot7,1\cdot10^{-6}\cdot2,5\cdot10^{-9}}{7,1\cdot10^{-12}}=0,75\ud{J/K}$, un $3\ud{\%}$ de $C_p$.`},
{nivel:'carrera',p:r`Con la fórmula de Debye para bajas temperaturas, ¿qué capacidad tiene un mol de cobre a 10 K? $\Theta_D=343\ud{K}$. En J/K.`,calc:'12*pi^4/5*8.314[J/K]*(10/343)^3',r:0.0482,u:'J/K',pista:r`El factor $\frac{12\pi^4}{5}$ vale 233,8.`,sol:r`$233,8\cdot8,314\cdot(0,02915)^3=0,0482\ud{J/K}$, quinientas veces menos que a temperatura ambiente.`}],
errores:[
['Creer que al hervir el agua sigue calentándose','A presión fija se queda en 100 °C. Subir el fuego solo la evapora más deprisa.'],
['Olvidar un cambio de estado en un balance','Si sale una temperatura final por debajo de 0 °C con agua líquida, no se ha fundido todo el hielo.'],
['Decir que un cuerpo tiene calor','Tiene energía interna. El calor es la que pasa.']],
test:[
['base','¿Qué es el calor?',['Lo que marca el termómetro','Energía que pasa por diferencia de temperatura','Una sustancia que está dentro de los cuerpos calientes'],1,'Es energía en tránsito.'],
['base','¿Qué le ocurre a la temperatura del hielo mientras se funde?',['No cambia','Sube despacio','Baja un poco'],0,'La energía se emplea en separar las moléculas.'],
['base','¿Por qué el clima de la costa es más suave?',['Hay más viento que en el interior','El sol calienta menos cerca del mar','El agua guarda mucho calor'],2,'Tiene un calor específico muy grande.'],
['intermedio','Se mezclan masas iguales de agua a 20 y 80 °C. ¿Cuál es la temperatura final?',['50 °C','60 °C','40 °C'],0,'Pesos iguales, media corriente.'],
['intermedio','¿Qué quema más, un gramo de agua o uno de vapor, los dos a 100 °C?',['Lo mismo, porque están a igual temperatura','El agua, que tiene más densidad','El vapor'],2,'Cede además su calor latente al condensarse.'],
['intermedio','¿Qué tienen en común muchos metales según Dulong y Petit?',['El calor específico por kilo','La capacidad por mol','El calor de fusión por kilo'],1,'Cuenta el número de átomos.'],
['carrera',r`¿Por qué $C_p$ es mayor que $C_V$?`,['A presión constante hay más moléculas','A volumen constante se pierde más calor','El cuerpo hace trabajo al dilatarse'],2,'Parte del calor no se queda dentro.'],
['carrera','¿Cómo va la capacidad de un aislante cerca del cero absoluto?',['Constante',r`Con $T^3$`,r`Con $\frac1T$`],1,'Es el resultado de Debye.'],
['carrera','¿Qué distingue a una transición continua?',['No tiene calor latente','Solo ocurre en los gases','Su capacidad calorífica es cero'],0,'La capacidad presenta un pico.']],
resumen:['El calor es energía que pasa de un cuerpo a otro por su diferencia de temperatura.',r`Para calentar, $Q=mc\Delta T$. Para cambiar de estado, $Q=mL$.`,'En un recipiente aislado, los calores suman cero.','Las capacidades dependen de la temperatura y tienden a cero en el cero absoluto.'],
fuentes:[['OpenStax · Física universitaria, 1.4 Transferencia de calor, calor específico y calorimetría',OS+'1-4-transferencia-de-calor-calor-especifico-y-calorimetria'],['OpenStax · Física universitaria, 1.5 Cambios de fase',OS+'1-5-cambios-de-fase'],['Wikipedia · Calor específico',wiki('Calor_espec%C3%ADfico')]]
})

ampliar('F07.04',{
minutos:55,
pregunta:'¿Cómo mantiene un termo el café caliente durante horas?',
clave:r`Cierra los tres caminos del calor. El vacío entre sus dos paredes impide que el calor pase por **contacto** o arrastrado por un **fluido**. La superficie plateada refleja la **radiación**, que es el único camino que atraviesa el vacío. Es también como la Tierra recibe la energía del Sol.`,
objetivos:['Reconocer los tres mecanismos de transferencia de calor.','Calcular el calor que atraviesa una pared de varias capas.','Usar la ley de Stefan-Boltzmann y la de Wien.','Plantear la ecuación del calor y estimar tiempos de enfriamiento.'],
requiere:['F07.03'],
abre:['F08.09','B14.10'],
matematicas:[
{t:'Capas en serie',p:[
r`Si el mismo flujo atraviesa varias capas, las diferencias de temperatura se suman. Con $\Delta T_i=R_i\,\dot Q$, el total es $\Delta T=(R_1+R_2+\dots)\dot Q$. Es la misma cuenta que con resistencias eléctricas en serie.`]},
{nivel:'intermedio',t:'Una caída exponencial',p:[
r`Si una diferencia $\theta$ se pierde a un ritmo proporcional a ella misma, $\frac{\dd\theta}{\dd t}=-\frac\theta\tau$, entonces $\theta=\theta_0e^{-t/\tau}$. Cada $\tau$ se reduce al $37\ud{\%}$, y cada $0,69\,\tau$, a la mitad.`]}],
niveles:{
base:[
{t:'Tres caminos',p:[
{lista:['**Conducción.** El calor pasa de molécula en molécula por contacto, sin que la materia se mueva. El mango de una cuchara metálica acaba quemando. Los metales conducen muy bien, y el aire, el corcho y la lana, muy mal.','**Convección.** Un fluido se mueve y se lleva el calor. El aire caliente de un radiador sube, el frío baja a ocupar su sitio y se forma una corriente que calienta toda la habitación.','**Radiación.** Todo cuerpo emite ondas electromagnéticas. No necesitan un medio. Es el calor que notas en la cara al lado de una hoguera.']},
'Un jersey no calienta. Atrapa aire quieto, que conduce muy mal, e impide la convección. Una manta alrededor de un helado también evita que se derrita.']},
{t:'El tacto engaña',p:[
'Una mesa tiene patas de metal y tablero de madera, todo a 20 grados. El metal parece más frío porque se lleva el calor de tu mano unas mil veces mejor. En una sauna a 90 grados ocurre al revés: la madera se puede tocar y un clavo quema.',
'Un doble acristalamiento atrapa una lámina de aire o de argón entre dos vidrios. Si la separación es muy pequeña, aísla poco. Si es muy grande, el gas empieza a circular y transporta calor. El hueco habitual está entre 12 y 16 milímetros.']}],
intermedio:[
{t:'Conducción',p:[
r`Por una pared de área $A$ y grosor $e$, con un material de **conductividad** $k$, pasa una potencia`,
{f:r`\dot Q=\frac{k\,A\,\Delta T}{e}=\frac{\Delta T}{R}\qquad\qquad R=\frac{e}{kA}`},
{tabla:{cab:['Material','k (W/m·K)'],filas:[['Cobre','390'],['Aluminio','220'],['Acero','80'],['Vidrio y hormigón','0,84'],['Agua','0,6'],['Madera','0,08 a 0,16'],['Lana de vidrio y corcho','0,042'],['Aire quieto','0,023']]}},
r`Las capas en serie suman sus resistencias. En una pared aislada, casi toda la resistencia está en la capa de aislante, y doblar el grosor del ladrillo apenas ayuda. Los arquitectos usan la transmitancia, $U=\frac{1}{RA}$, en $\mathrm{W/(m^2\,K)}$. Incluye el aire pegado a las dos caras.`]},
{t:'Convección y enfriamiento',p:[
r`Se resume en $\dot Q=h\,A\,\Delta T$, con un coeficiente $h$ que depende de la forma y del movimiento del fluido: de $5$ a $10\ud{W/(m^2\,K)}$ en aire tranquilo, decenas con viento y miles en agua que hierve. De ahí sale la **ley de enfriamiento de Newton**: la diferencia con el ambiente cae de forma exponencial, con un tiempo $\tau=\frac{mc}{hA}$.`]},
{t:'Radiación',p:[
r`La potencia que emite una superficie de área $A$ a temperatura $T$ es`,
{f:r`P=\varepsilon\,\sigma\,A\,T^4\qquad\sigma=5,670\cdot10^{-8}\ud{W/(m^2\,K^4)}`},
r`La **emisividad** $\varepsilon$ va de casi $0$ en un metal pulido a casi $1$ en la piel, el hielo o una pintura mate, sea del color que sea en el infrarrojo. El cuerpo también absorbe del entorno, así que la pérdida neta es $\varepsilon\sigma A(T^4-T_0^4)$. El máximo de la emisión está en $\lambda=\frac{2,898\ud{mm\,K}}{T}$, la **ley de Wien**: $0,5\ud{\mu m}$ para el Sol y unas $10\ud{\mu m}$ para ti. Es lo que ven las cámaras térmicas.`]}],
carrera:[
{t:'La ecuación del calor',p:[
r`La **ley de Fourier** da el flujo en cada punto, $\vec q=-k\nabla T$. Junto con la conservación de la energía:`,
{f:r`\frac{\partial T}{\partial t}=\alpha\,\nabla^2T\qquad\qquad\alpha=\frac{k}{\varrho c}`},
r`$\alpha$ es la **difusividad**. Una perturbación tarda en recorrer una distancia $L$ un tiempo del orden de $\frac{L^2}{\alpha}$. Al duplicar el grosor de un asado, el tiempo se cuadruplica. La carne, casi toda agua, tiene $\alpha\approx1,4\cdot10^{-7}\ud{m^2/s}$: para $3\ud{cm}$ salen unas dos horas.`,
r`Si la superficie del suelo oscila con periodo $P$, la oscilación se amortigua hacia dentro como $e^{-z/d}$, con $d=\sqrt{\frac{\alpha P}{\pi}}$, y llega con retraso. El ciclo diario apenas entra $10\ud{cm}$. El anual, un par de metros. Por eso una bodega está a la misma temperatura todo el año.`]},
{t:'Cuándo se puede hablar de una sola temperatura',p:[
r`Al enfriar una pieza de tamaño $L$ compiten la conducción interna y la convección externa. Su cociente es el **número de Biot**, $\mathrm{Bi}=\frac{hL}{k}$. Si es menor que $0,1$, el interior tiene una temperatura casi uniforme y vale la ley de Newton. Una bola de acero de un centímetro al aire tiene $\mathrm{Bi}\approx0,001$. Una patata, mayor que $1$: por fuera está fría y por dentro quema.`,
r`En la convección, los resultados se expresan con el **número de Nusselt**, $\mathrm{Nu}=\frac{hL}{k_f}$, con la conductividad del fluido. Dice cuántas veces más calor pasa que si el fluido estuviera quieto. Los experimentos dan fórmulas del tipo $\mathrm{Nu}=C\,\mathrm{Re}^m\,\mathrm{Pr}^{1/3}$, donde $\mathrm{Pr}=\frac\nu\alpha$ compara cómo se difunden la velocidad y el calor.`]},
{t:'El balance de un planeta',p:[
r`La Tierra recibe del Sol $S=1361\ud{W/m^2}$ sobre su sección, $\pi R^2$, refleja un $30\ud{\%}$ y emite por toda su superficie, $4\pi R^2$. En equilibrio:`,
{f:r`T=\left[\frac{S(1-a)}{4\sigma}\right]^{1/4}=255\ud{K}`},
r`Son $-18\ud{^\circ C}$. La media real es de unos $15\ud{^\circ C}$. Los $33$ grados de diferencia se deben al **efecto invernadero**: el vapor de agua y el dióxido de carbono dejan pasar la luz visible y absorben el infrarrojo que emite el suelo. La atmósfera emite después hacia arriba y hacia abajo ([[B14.10]]).`]}]},
formulas:[
{n:'Conducción en una pared',f:r`\dot Q=\frac{kA\,\Delta T}{e}`,d:r`Régimen estacionario. Con varias capas, $R=\sum\frac{e_i}{k_iA}$.`},
{n:'Convección',f:r`\dot Q=hA\,\Delta T`,d:'$h$ se mide o se calcula para cada geometría.'},
{n:'Ley de Stefan-Boltzmann',f:r`P=\varepsilon\sigma AT^4`,d:r`En kelvin. Neta: $\varepsilon\sigma A(T^4-T_0^4)$.`},
{n:'Ley de Wien',f:r`\lambda_{\max}T=2,898\ud{mm\,K}`,d:'Longitud de onda donde un cuerpo negro emite más.'},
{n:'Ecuación del calor',f:r`\frac{\partial T}{\partial t}=\alpha\nabla^2T`,d:r`Tiempo típico, $t\sim\frac{L^2}{\alpha}$.`}],
ejemplo:{t:'Aislar una pared',p:[
r`Una pared de $20\ud{m^2}$ es de hormigón de $20\ud{cm}$. Dentro hay $20\ud{^\circ C}$ y fuera, $0\ud{^\circ C}$. El aire de las dos caras aporta $0,17\ud{m^2\,K/W}$ en total. ¿Cuánto calor se pierde? ¿Y si se añaden $6\ud{cm}$ de lana de vidrio?`,
{pasos:[
['Resistencia del hormigón por m²',r`$\frac{0,20}{0,84}=0,238\ud{m^2\,K/W}$.`],
['Total sin aislar',r`$0,238+0,17=0,408$. La transmitancia es $2,45\ud{W/(m^2\,K)}$.`],
['Pérdida',r`$2,45\cdot20\cdot20=980\ud{W}$.`],
['Lana de vidrio',r`$\frac{0,06}{0,042}=1,43\ud{m^2\,K/W}$. Total, $1,84$.`],
['Pérdida con aislante',r`$\frac{20\cdot20}{1,84}=218\ud{W}$, menos de la cuarta parte.`]]}],
fin:['Seis centímetros de lana aíslan lo mismo que más de un metro de hormigón. Al calcular una casa entera hay que añadir ventanas, techo, suelo y el aire que se renueva, que suele llevarse una parte grande.'],
comprueba:[['20[K]*20[m^2]/(0.2[m]/(0.84[W/m/K])+0.17[m^2*K/W])',980,'W'],['20[K]*20[m^2]/(0.2[m]/(0.84[W/m/K])+0.17[m^2*K/W]+0.06[m]/(0.042[W/m/K]))',217.8,'W'],['sqrt(sqrt(1361*0.7/(4*5.67e-8)))',254.6,''],['(3[cm])^2/(1.4e-7[m^2/s])/3600',1.79,'s'],['2.898[mm*K]/(5772[K])',0.502,'μm']]},
ejercicios:[
{nivel:'base',p:'¿Qué potencia atraviesa un vidrio de 2 m² y 4 mm de grosor si sus caras están a 14 y 13 °C? k = 0,84 W/(m·K).',calc:'0.84[W/m/K]*2[m^2]*1[K]/(4[mm])',r:420,u:'W',pista:r`$\frac{kA\Delta T}{e}$.`,sol:r`$\frac{0,84\cdot2\cdot1}{0,004}=420\ud{W}$. El aire pegado a las caras es lo que limita de verdad la pérdida de una ventana.`},
{nivel:'base',p:'Un cuerpo pasa de 300 a 600 K. ¿Por cuánto se multiplica la potencia que radia?',calc:'2^4',r:16,u:'',pista:'Cuarta potencia.',sol:r`$2^4=16$.`},
{nivel:'intermedio',p:r`Una persona con $1,8\ud{m^2}$ de piel a 306 K está desnuda en una habitación a 293 K. ¿Cuántos vatios pierde por radiación? $\varepsilon=0,97$.`,calc:'0.97*5.67e-8[W/m^2/K^4]*1.8[m^2]*((306[K])^4-(293[K])^4)',r:138.4,u:'W',pista:'Resta lo que recibe de las paredes.',sol:r`$0,97\cdot5,67\cdot10^{-8}\cdot1,8\cdot(8,768-7,370)\cdot10^9=138,4\ud{W}$, más de lo que produce en reposo.`},
{nivel:'intermedio',p:'Un café está a 80 °C en una habitación a 20 °C y su tiempo característico es de 30 min. ¿Cuántos minutos tarda en llegar a 50 °C?',calc:'30[min]*ln(60/30)',r:20.8,u:'min',pista:'La diferencia pasa de 60 a 30 grados.',sol:r`$30\ln2=20,8\ud{min}$.`},
{nivel:'carrera',p:r`¿Cuántos centímetros penetra la oscilación diaria de temperatura en un suelo con $\alpha=5\cdot10^{-7}\ud{m^2/s}$? Usa $d=\sqrt{\alpha P/\pi}$.`,calc:'sqrt(5e-7[m^2/s]*86400[s]/pi)',r:11.7,u:'cm',pista:r`$P=86\,400\ud{s}$.`,sol:r`$\sqrt{\frac{5\cdot10^{-7}\cdot86\,400}{\pi}}=0,117\ud{m}=11,7\ud{cm}$. La oscilación anual, $19$ veces más.`},
{nivel:'carrera',p:r`¿Qué temperatura de equilibrio tendría Marte, con $S=586\ud{W/m^2}$ y un albedo de 0,25?`,calc:'sqrt(sqrt(586*0.75/(4*5.67e-8)))*1[K]',r:209.8,u:'K',pista:'Raíz cuarta: dos raíces cuadradas seguidas.',sol:r`$\left(\frac{586\cdot0,75}{4\cdot5,67\cdot10^{-8}}\right)^{1/4}=209,8\ud{K}$, parecida a la media real, porque su atmósfera es muy tenue.`}],
errores:[
['Creer que el frío entra','Lo que ocurre es que el calor sale. Por una rendija entra aire frío, que es otra cosa.'],
['Usar grados Celsius en la ley de Stefan-Boltzmann','La cuarta potencia solo tiene sentido con kelvin.'],
['Pensar que la ropa da calor','Reduce el que pierdes. Envuelve igual de bien un cubito de hielo.']],
test:[
['base','¿Qué mecanismo permite que llegue la energía del Sol?',['La convección','La conducción','La radiación'],2,'No necesita un medio.'],
['base','¿Por qué abriga un jersey de lana?',['Atrapa aire quieto','La lana produce su propio calor','El color oscuro absorbe la luz'],0,'El aire quieto conduce muy mal.'],
['base','¿Por qué se colocan los radiadores abajo?',['Para que no quemen a nadie','El aire caliente sube','El calor pesa más que el aire'],1,'Así se forma una corriente en toda la habitación.'],
['intermedio','Una pared tiene una capa de ladrillo y otra de corcho. ¿Cómo se combinan?',['Se suman las conductividades','Se suman sus resistencias','Solo cuenta la capa más gruesa'],1,'El mismo flujo atraviesa las dos.'],
['intermedio','¿Dónde emite más un cuerpo a 300 K?',['En el infrarrojo','En el ultravioleta','En la luz visible'],0,'Cerca de las 10 micras.'],
['intermedio','¿Por qué es plateado el interior de un termo?',['Conduce mejor el calor','Es más fácil de limpiar','Emite y absorbe poca radiación'],2,'La emisividad de un metal pulido es muy baja.'],
['carrera','Un asado es el doble de grueso. ¿Cuánto más tarda en calentarse el centro?',['El doble','Ocho veces más','Cuatro veces más'],2,r`$t\sim\frac{L^2}{\alpha}$.`],
['carrera','¿Qué indica un número de Biot muy pequeño?',['Temperatura interior uniforme','Que el fluido exterior es turbulento','Que el sólido es un buen aislante'],0,'La conducción interna es mucho más rápida que la pérdida.'],
['carrera','¿Qué temperatura media tendría la Tierra sin efecto invernadero?',['Unos 0 °C','Unos −18 °C','Unos −100 °C'],1,'Son 255 kelvin.']],
resumen:['El calor pasa por conducción, convección y radiación.',r`Una pared deja pasar $\frac{kA\Delta T}{e}$, y las resistencias de sus capas se suman.`,r`Un cuerpo radia en proporción a $T^4$.`,r`El calor tarda en difundirse un tiempo proporcional a $L^2$.`],
fuentes:[['OpenStax · Física universitaria, 1.6 Mecanismos de transferencia de calor',OS+'1-6-mecanismos-de-transferencia-de-calor'],['Wikipedia · Ley de Stefan-Boltzmann',wiki('Ley_de_Stefan-Boltzmann')]]
})

ampliar('F07.05',{
minutos:50,
pregunta:'¿Por qué se calienta la bomba de la bicicleta al hinchar la rueda?',
clave:r`Porque haces trabajo sobre el aire al comprimirlo, y esa energía se queda dentro. La energía de un cuerpo puede aumentar de dos maneras: calentándolo o haciéndole trabajo. El **primer principio** es la cuenta completa: lo que cambia por dentro es lo que entra menos lo que sale.`,
objetivos:['Aplicar el primer principio con sus signos.','Calcular el trabajo como el área en un diagrama presión-volumen.','Distinguir funciones de estado y magnitudes que dependen del camino.','Usar la entalpía en procesos a presión constante y en flujos.'],
requiere:['F07.02','F07.03','F04.01'],
abre:['F07.06','F07.07','Q06.01'],
matematicas:[
{t:'Trabajo como área',p:[
r`Un pistón de área $A$ que avanza $\Delta x$ empujado por una presión $p$ hace un trabajo $pA\,\Delta x=p\,\Delta V$. En una gráfica de $p$ frente a $V$ es el **área** bajo la curva. Hacia la derecha, positiva. Hacia la izquierda, negativa. En un ciclo, la encerrada.`]},
{nivel:'carrera',t:'Diferenciales exactas',p:[
r`$\dd f=M\,\dd x+N\,\dd y$ es la diferencial de una función si $\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}$. Entonces la integral entre dos puntos no depende del camino. $p\,\dd V$ no cumple esa condición, y por eso se escribe $\delta W$ y no $\dd W$.`]}],
niveles:{
base:[
{t:'Dos maneras de dar energía',p:[
'Puedes calentarte las manos junto al fuego o frotándolas. En el primer caso reciben calor. En el segundo, trabajo. El resultado es el mismo: están más calientes. James Joule lo midió en la década de 1840 con unas palas movidas por pesas que caían dentro de un recipiente con agua. La misma energía mecánica daba siempre la misma subida de temperatura.',
{f:r`\Delta U=Q-W`},
r`$U$ es la **energía interna**, la de todas las moléculas. $Q$ es el calor que **entra** y $W$, el trabajo que **hace** el sistema hacia fuera. Si un gas recibe $500\ud{J}$ de calor y empuja un pistón con $200\ud{J}$ de trabajo, su energía interna sube $300\ud{J}$.`,
{nota:r`En química y en muchos libros se llama $W$ al trabajo que se hace **sobre** el sistema, y la fórmula es $\Delta U=Q+W$. Dicen lo mismo. Hay que mirar qué convenio usa cada texto.`}]},
{t:'No se puede sacar energía de la nada',p:[
'Una máquina que trabajase sin consumir nada se llama móvil perpetuo de primera especie. El primer principio lo prohíbe. Tras dar una vuelta completa, la máquina está como al principio, con la misma energía interna, así que el trabajo que ha dado tiene que ser igual al calor que ha recibido. Las oficinas de patentes suelen rechazarlos sin más estudio.',
'Tu cuerpo también cumple la cuenta. Entra la energía química de los alimentos y salen calor y trabajo. Si entra más de lo que sale, la diferencia se almacena, sobre todo como grasa.']}],
intermedio:[
{t:'El camino importa',p:[
r`El trabajo depende de cómo se haga el proceso. En un diagrama $p$-$V$, ir de un estado a otro por arriba encierra más área que ir por abajo.`,
{figura:grafica({x:[0,5],y:[0,4],ejeX:'volumen (L)',ejeY:'presión (bar)',titulo:'Dos caminos entre los mismos estados en un diagrama presión-volumen',series:[{puntos:[[1,3],[4,3],[4,1]],nombre:'primero se expande: 900 J'},{puntos:[[1,3],[1,1],[4,1]],nombre:'primero se enfría: 300 J'}],marcas:[{x:1,y:3},{x:4,y:1}]}),pie:'Los mismos estados inicial y final, distinto trabajo. La diferencia de energía interna es la misma, así que el calor también cambia.'},
r`La energía interna, la presión, el volumen y la temperatura son **funciones de estado**: tienen un valor en cada estado, sin que importe cómo se llegó. El calor y el trabajo no lo son. No tiene sentido decir que un gas «tiene» $300\ud{J}$ de trabajo.`]},
{t:'La energía interna de un gas ideal',p:[
r`Joule dejó que un gas se expandiera hacia un recipiente vacío y aislado. No hizo trabajo ni recibió calor, y su temperatura apenas cambió. De ahí se concluye que en un gas ideal **la energía interna solo depende de la temperatura**:`,
{f:r`\Delta U=n\,C_V\,\Delta T`},
r`Vale en cualquier proceso, aunque el volumen cambie. En un gas monoatómico, $C_V=\tfrac32R$. En uno diatómico a temperatura ambiente, como el aire, $\tfrac52R$.`]}],
carrera:[
{t:'Forma diferencial',p:[
{f:r`\dd U=\delta Q-\delta W\qquad\qquad\delta W=p\,\dd V`},
r`La segunda igualdad solo vale en procesos **cuasiestáticos**, tan lentos que el gas está siempre en equilibrio y tiene una presión definida. En una explosión, el trabajo es el que hace la presión exterior. En la expansión hacia el vacío es cero, aunque $\int p\,\dd V$ entre los dos estados no lo sea.`,
r`Hay otros trabajos posibles: $-\gamma\,\dd A$ al estirar una superficie, $-\mathcal E\,\dd q$ al cargar una batería o $-\mu_0\vec H\cdot\dd\vec{\mathcal M}$ al imanar un cuerpo. Todos son una fuerza generalizada por el cambio de su variable. Si pueden entrar partículas, se añade $\mu\,\dd N$.`]},
{t:'Entalpía',p:[
r`A presión constante, $Q=\Delta U+p\Delta V=\Delta(U+pV)=\Delta H$. La **entalpía** es la energía interna más la que hizo falta para hacer sitio al sistema. Como casi toda la química ocurre a presión atmosférica, los calores de reacción son diferencias de entalpía ([[Q06.01]]).`,
r`También aparece en un fluido que circula. Al entrar en un aparato, cada kilo trae su energía interna y además lo empujan desde atrás, con un trabajo $pv$. El balance en régimen estacionario es`,
{f:r`\dot Q-\dot W=\dot m\left[\Delta h+\tfrac12\Delta(c^2)+g\,\Delta z\right]`},
r`Con esta ecuación se calculan turbinas, compresores y toberas. En una **válvula**, sin calor ni trabajo, $h$ se conserva. Es el proceso de Joule-Thomson. En un gas ideal la temperatura no cambia. En uno real suele bajar, y así funcionan los frigoríficos y la licuación del aire.`]},
{t:'Existe la energía interna',p:[
r`El enunciado más cuidadoso no da por conocido el calor. Dice que el trabajo para llevar un sistema **aislado térmicamente** de un estado a otro es siempre el mismo, se haga como se haga. Eso define $U$. El calor es entonces lo que falta para cuadrar la cuenta cuando el sistema no está aislado: $Q=\Delta U+W$. Así, el calor se mide con trabajo, que es justo lo que hizo Joule.`]}]},
formulas:[
{n:'Primer principio',f:r`\Delta U=Q-W`,d:r`$Q$, calor que entra. $W$, trabajo que hace el sistema.`},
{n:'Trabajo de expansión',f:r`W=\int_{V_1}^{V_2}p\,\dd V`,d:r`Proceso cuasiestático. A presión constante, $p\,\Delta V$.`},
{n:'Energía interna de un gas ideal',f:r`\Delta U=nC_V\,\Delta T`,d:'En cualquier proceso.'},
{n:'Entalpía',f:r`H=U+pV\qquad Q_p=\Delta H`,d:'El calor a presión constante.'},
{n:'Balance de un flujo estacionario',f:r`\dot Q-\dot W=\dot m\,\Delta\left(h+\tfrac12c^2+gz\right)`,d:'Turbinas, compresores, toberas y válvulas.'}],
ejemplo:{t:'Hervir un litro de agua',p:[
r`Un kilo de agua a $100\ud{^\circ C}$ y $101,3\ud{kPa}$ se convierte en vapor. Pasa de ocupar $0,00104\ud{m^3}$ a $1,673\ud{m^3}$. $L=2256\ud{kJ/kg}$. ¿Qué parte del calor se queda en el agua y qué parte se gasta en empujar la atmósfera?`,
{pasos:[
['Calor',r`$Q=2256\ud{kJ}$.`],
['Trabajo',r`$W=p\,\Delta V=101,3\cdot(1,673-0,001)=169,4\ud{kJ}$.`],
['Energía interna',r`$\Delta U=2256-169=2087\ud{kJ}$.`],
['Reparto',r`El $7,5\ud{\%}$ se gasta en hacer sitio al vapor. El resto separa las moléculas.`],
['Entalpía',r`$\Delta H=\Delta U+p\Delta V=2256\ud{kJ}$. Coincide con el calor, como debe ser a presión constante.`]]}],
fin:['La temperatura no ha cambiado y la energía interna sí. La regla de que solo depende de la temperatura es para gases ideales, no para un cambio de estado.'],
comprueba:[['101.3[kPa]*(1.673[m^3]-0.00104[m^3])',169.4,'kJ'],['2256[kJ]-169.4[kJ]',2087,'kJ'],['169.4/2256',7.51,'%'],['3[bar]*3[L]',900,'J'],['1[bar]*3[L]',300,'J']]},
ejercicios:[
{nivel:'base',p:'Un gas recibe 800 J de calor y hace 300 J de trabajo. ¿Cuánto cambia su energía interna?',calc:'800[J]-300[J]',r:500,u:'J',pista:r`$\Delta U=Q-W$.`,sol:r`$800-300=500\ud{J}$.`},
{nivel:'base',p:'Al hinchar una rueda se hacen 120 J de trabajo sobre el aire, que cede 90 J de calor. ¿Cuánto cambia su energía interna?',calc:'-90[J]+120[J]',r:30,u:'J',pista:r`El calor sale: $Q=-90$. El trabajo lo recibe: $W=-120$.`,sol:r`$-90-(-120)=30\ud{J}$.`},
{nivel:'intermedio',p:'Un gas se expande de 2 a 5 L a una presión constante de 200 kPa. ¿Qué trabajo hace?',calc:'200[kPa]*3[L]',r:600,u:'J',pista:'Un kilopascal por un litro es un julio.',sol:r`$2\cdot10^5\cdot0,003=600\ud{J}$.`},
{nivel:'intermedio',p:'Dos moles de helio se calientan 50 K. ¿Cuánto aumenta su energía interna?',calc:'2[mol]*1.5*8.314[J/mol/K]*50[K]',r:1247,u:'J',pista:r`Monoatómico: $C_V=\tfrac32R$.`,sol:r`$2\cdot12,47\cdot50=1247\ud{J}$, sea cual sea el proceso.`},
{nivel:'carrera',p:'Por una turbina pasan 3 kg/s de vapor, cuya entalpía baja de 3200 a 2500 kJ/kg. ¿Qué potencia da, en megavatios, sin pérdidas de calor ni cambio de velocidad?',calc:'3[kg/s]*700[kJ/kg]',r:2.1,u:'MW',pista:r`$\dot W=-\dot m\Delta h$.`,sol:r`$3\cdot700=2100\ud{kW}=2,1\ud{MW}$.`},
{nivel:'carrera',p:'El aire entra casi parado en una tobera aislada a 400 K y sale a 350 K. ¿A qué velocidad sale? c_p = 1005 J/(kg·K).',calc:'sqrt(2*1005[J/kg/K]*50[K])',r:317,u:'m/s',pista:'La entalpía que pierde se convierte en energía cinética.',sol:r`$\sqrt{2\cdot1005\cdot50}=317\ud{m/s}$.`}],
errores:[
['Mezclar los dos convenios de signos','Elige uno y escríbelo al empezar. El calor que entra es positivo en los dos.'],
['Decir que un gas tiene calor o trabajo','Solo tiene energía interna. Los otros dos son maneras de cambiarla.'],
[r`Usar $p\,\Delta V$ con una presión que cambia`,'Hay que integrar, o sumar el área bajo la curva.']],
test:[
['base','Un gas aislado se comprime. ¿Qué hace su temperatura?',['Baja','No cambia','Sube'],2,'El trabajo que recibe se queda dentro.'],
['base','¿Qué prohíbe el primer principio?',['Crear energía de la nada','Que el calor pase de un cuerpo frío a otro caliente','Que una máquina tenga pérdidas'],0,'Eso lo prohíbe el segundo.'],
['base','Un gas recibe 100 J de calor y hace 100 J de trabajo. ¿Y su energía interna?',['Sube 200 J','No cambia','Baja 100 J'],1,'Entra lo mismo que sale.'],
['intermedio','¿Qué representa el área encerrada por un ciclo en un diagrama p-V?',['El cambio de energía interna','El trabajo neto','La temperatura máxima'],1,'La energía interna vuelve a su valor.'],
['intermedio','¿Cuál es una función de estado?',['La energía interna','El calor que ha recibido el gas','El trabajo que ha hecho el gas'],0,'Solo depende del estado.'],
['intermedio','Un gas ideal se expande y su temperatura no cambia. ¿Qué hace su energía interna?',['Aumenta con el volumen','Disminuye al expandirse','No cambia'],2,'Solo depende de la temperatura.'],
['carrera','Un gas se expande hacia el vacío en un recipiente aislado. ¿Qué trabajo hace?',['Ninguno',r`$\int p\,\dd V$ entre los dos volúmenes`,'El de una expansión a temperatura constante'],0,'No empuja nada.'],
['carrera','¿Qué se conserva al pasar un gas por una válvula aislada?',['La presión','La energía interna','La entalpía'],2,'Es el proceso de Joule-Thomson.'],
['carrera','¿Qué es el calor a presión constante?',['El cambio de energía interna','El cambio de entalpía','El trabajo con signo contrario'],1,r`$Q=\Delta U+p\Delta V$.`]],
resumen:[r`$\Delta U=Q-W$, con $W$ el trabajo que hace el sistema.`,'El trabajo es el área bajo la curva en un diagrama p-V, y depende del camino.','La energía interna de un gas ideal solo depende de la temperatura.','A presión constante, el calor es el cambio de entalpía.'],
fuentes:[['OpenStax · Física universitaria, 3.2 Trabajo, calor y energía interna',OS+'3-2-trabajo-calor-y-energia-interna'],['OpenStax · Física universitaria, 3.3 Primera ley de la termodinámica',OS+'3-3-primera-ley-de-la-termodinamica'],['Wikipedia · Primer principio de la termodinámica',wiki('Primer_principio_de_la_termodin%C3%A1mica')]]
})

ampliar('F07.06',{
minutos:55,
pregunta:'¿Por qué sale frío el aire de un neumático al abrir la válvula?',
clave:r`Se expande tan deprisa que no le da tiempo a recibir calor. Empuja el aire de fuera, hace trabajo, y lo paga con su propia energía interna. Según qué se mantenga fijo en un proceso, la presión, el volumen, la temperatura o el intercambio de calor, la cuenta sale distinta.`,
objetivos:['Reconocer los cuatro procesos básicos en un diagrama p-V.','Calcular calor, trabajo y energía interna en cada uno.','Usar las leyes de los procesos adiabáticos.','Aplicarlas a la atmósfera y a la velocidad del sonido.'],
requiere:['F07.05'],
abre:['F07.07','F07.08','F09.09'],
matematicas:[
{t:'Cambiar solo una cosa',p:[
r`En cada proceso hay una magnitud fija, y la ecuación $pV=nRT$ se simplifica. Conviene hacer siempre una tabla con $p$, $V$ y $T$ en cada estado antes de calcular energías.`]},
{nivel:'intermedio',t:'Logaritmos y potencias',p:[
r`La integral de $\frac1V$ es el logaritmo neperiano: $\int_{V_1}^{V_2}\frac{\dd V}{V}=\ln\frac{V_2}{V_1}$. Y para despejar $x$ en $x^{1,4}=5$ se eleva a $\frac1{1,4}$: $x=5^{0,714}=3,16$.`]}],
niveles:{
base:[
{t:'Cuatro maneras de cambiar',p:[
{tabla:{cab:['Proceso','Qué no cambia','Ejemplo'],filas:[['Isobárico','La presión','Un globo que se calienta al sol'],['Isocórico','El volumen','Un bote de aerosol al fuego'],['Isotérmico','La temperatura','Un pistón que se mueve muy despacio'],['Adiabático','No hay intercambio de calor','El aire que sube por una montaña']]}},
'Un proceso adiabático no necesita un aislante perfecto. Basta con que sea rápido, para que el calor no tenga tiempo de pasar, o muy grande, como una masa de aire.']},
{t:'Comprimir calienta, expandir enfría',p:[
'Un motor diésel no tiene bujías. Comprime el aire tan deprisa y tanto que pasa de 700 grados, y el gasóleo arde al entrar. Un encendedor de pistón hace lo mismo con un trocito de algodón.',
'Al revés, el aire que se expande se enfría. El aire húmedo que sube por una ladera encuentra menos presión, se expande, se enfría y su vapor se condensa. Así nacen las nubes. Es la razón de que haga más frío en la cima de una montaña, aunque esté más cerca del Sol.',
'La niebla que aparece al abrir una botella de refresco es una nube en miniatura.']}],
intermedio:[
{t:'La tabla de los procesos',p:[
{tabla:{cab:['Proceso','Trabajo','Calor',r`$\Delta U$`],filas:[['Isobárico',r`$p\,\Delta V$`,r`$nC_p\Delta T$`,r`$nC_V\Delta T$`],['Isocórico','0',r`$nC_V\Delta T$`,r`$nC_V\Delta T$`],['Isotérmico',r`$nRT\ln\frac{V_2}{V_1}$`,'igual al trabajo','0'],['Adiabático',r`$-nC_V\Delta T$`,'0',r`$nC_V\Delta T$`]]}},
r`Al comparar los dos primeros sale la **relación de Mayer**, $C_p=C_V+R$. A presión constante hace falta más calor, porque una parte se va en trabajo. El cociente $\gamma=\frac{C_p}{C_V}$ es $1,67$ en gases monoatómicos y $1,40$ en el aire.`]},
{t:'Las leyes adiabáticas',p:[
{f:r`pV^\gamma=\text{cte}\qquad TV^{\gamma-1}=\text{cte}`},
{figura:grafica({x:[1,6],y:[0,4],ejeX:'volumen (relativo)',ejeY:'presión (relativa)',titulo:'Una isoterma y una adiabática que pasan por el mismo punto',series:[{f:v=>4/v,nombre:'isoterma'},{f:v=>4*v**-1.4,nombre:'adiabática, γ = 1,4'}],marcas:[{x:1,y:4}]}),pie:'La adiabática baja más deprisa, porque el gas además se enfría.'},
r`Al comprimir aire a la décima parte de su volumen, su temperatura se multiplica por $10^{0,4}=2,51$. Si estaba a $300\ud{K}$, llega a $754$. La presión se multiplica por $10^{1,4}=25$, y no por $10$.`]}],
carrera:[
{t:'La deducción',p:[
r`Sin calor, $nC_V\,\dd T=-p\,\dd V$. Con $p=\frac{nRT}{V}$ y $R=C_V(\gamma-1)$ queda $\frac{\dd T}{T}=-(\gamma-1)\frac{\dd V}{V}$, que se integra directamente. Hace falta que el proceso sea cuasiestático. La expansión libre es adiabática y no la cumple: la temperatura no cambia.`,
r`Un caso más general es el proceso **politrópico**, $pV^k=\text{cte}$. Con $k=0$ es isobárico, con $k=1$ isotérmico, con $k=\gamma$ adiabático y con $k\to\infty$ isocórico. Los compresores reales trabajan entre $1$ y $\gamma$. El trabajo es`,
{f:r`W=\frac{p_1V_1-p_2V_2}{k-1}`},
r`Comprimir a temperatura constante cuesta menos que hacerlo sin intercambio de calor. Por eso los compresores potentes trabajan en varias etapas y refrigeran el gas entre una y otra.`]},
{t:'La atmósfera',p:[
r`Una burbuja de aire seco que sube sin intercambiar calor cumple $c_p\,\dd T=\frac{\dd p}{\varrho}=-g\,\dd z$. Entonces`,
{f:r`\Gamma=-\frac{\dd T}{\dd z}=\frac{g}{c_p}=9,8\ud{K/km}`},
r`Si el aire del entorno se enfría más deprisa que eso con la altura, la burbuja que sube queda más caliente que lo que la rodea, y sigue subiendo: la atmósfera es **inestable**. Si se enfría menos, vuelve atrás. Con vapor que se condensa, el calor latente reduce el valor a unos $5\ud{K/km}$. Por eso un viento que sube húmedo por una cordillera y baja seco por el otro lado llega más caliente: es el efecto **foehn**.`]},
{t:'El sonido es adiabático',p:[
r`Newton calculó la velocidad del sonido suponiendo compresiones isotérmicas, $c=\sqrt{\frac p\varrho}$, y obtuvo $290\ud{m/s}$, un $15\ud{\%}$ menos de lo medido. Laplace vio que son adiabáticas: en una longitud de onda, el calor no tiene tiempo de pasar de las zonas comprimidas a las dilatadas. El módulo de compresibilidad es $\gamma p$ y`,
{f:r`c=\sqrt{\frac{\gamma RT}{M}}`},
r`A $20\ud{^\circ C}$ da $343\ud{m/s}$. Al revés, medir la velocidad del sonido es una forma muy precisa de obtener $\gamma$, y de ahí saber cuántos átomos tiene una molécula.`]}]},
formulas:[
{n:'Trabajo isotérmico',f:r`W=nRT\ln\frac{V_2}{V_1}`,d:r`Gas ideal, cuasiestático. $Q=W$.`},
{n:'Relación de Mayer',f:r`C_p=C_V+R`,d:r`Capacidades molares de un gas ideal. $\gamma=\frac{C_p}{C_V}$.`},
{n:'Adiabática',f:r`pV^\gamma=\text{cte},\quad TV^{\gamma-1}=\text{cte}`,d:'Gas ideal, cuasiestática, con capacidades constantes.'},
{n:'Gradiente adiabático del aire seco',f:r`\Gamma=\frac{g}{c_p}=9,8\ud{K/km}`,d:'Lo que se enfría el aire al subir sin intercambiar calor.'},
{n:'Velocidad del sonido',f:r`c=\sqrt{\frac{\gamma RT}{M}}`,d:'Gas ideal.'}],
ejemplo:{t:'La misma expansión, de dos maneras',p:[
r`Un mol de aire a $300\ud{K}$ y $300\ud{kPa}$ se expande hasta el triple de volumen. Compara el trabajo y la temperatura final si es isotérmico y si es adiabático. $\gamma=1,4$.`,
{pasos:[
['Isotérmico, trabajo',r`$8,314\cdot300\cdot\ln3=2740\ud{J}$, que entran como calor.`],
['Isotérmico, estado final',r`$300\ud{K}$ y $100\ud{kPa}$.`],
['Adiabático, temperatura',r`$300\cdot3^{-0,4}=193\ud{K}$, unos $-80\ud{^\circ C}$.`],
['Adiabático, presión',r`$300\cdot3^{-1,4}=64,4\ud{kPa}$.`],
['Adiabático, trabajo',r`$-\tfrac52\cdot8,314\cdot(193,3-300)=2217\ud{J}$, a costa de la energía interna.`]]}],
fin:['El adiabático da menos trabajo porque la presión cae más deprisa. En el isotérmico, el calor del entorno mantiene la presión más alta.'],
comprueba:[['8.314[J/K]*300[K]*ln(3)',2740,'J'],['300[K]*exp(-0.4*ln(3))',193.3,'K'],['300[kPa]*exp(-1.4*ln(3))',64.4,'kPa'],['2.5*8.314[J/K]*(300[K]-193.32[K])',2217,'J'],['g/(1005[J/kg/K])*1000[m]',9.76,'K']]},
ejercicios:[
{nivel:'base',p:'Un gas en un bote cerrado y rígido recibe 250 J de calor. ¿Cuánto cambia su energía interna?',calc:'250[J]',r:250,u:'J',pista:'Sin cambio de volumen no hay trabajo.',sol:r`$W=0$, luego $\Delta U=Q=250\ud{J}$.`},
{nivel:'base',p:'El aire sube 1500 m por una montaña sin condensarse. ¿Cuántos kelvin se enfría, a 9,8 K por kilómetro?',calc:'9.8*1.5*1[K]',r:14.7,u:'K',pista:'Multiplica.',sol:r`$9,8\cdot1,5=14,7\ud{K}$.`},
{nivel:'intermedio',p:'Tres moles de nitrógeno se calientan 40 K a presión constante. ¿Cuánto calor hace falta?',calc:'3[mol]*3.5*8.314[J/mol/K]*40[K]',r:3492,u:'J',pista:r`Diatómico: $C_p=\tfrac72R$.`,sol:r`$3\cdot29,1\cdot40=3492\ud{J}$.`},
{nivel:'intermedio',p:'En un motor diésel el aire se comprime a 1/18 de su volumen desde 320 K. ¿A qué temperatura llega? γ = 1,4.',calc:'320[K]*exp(0.4*ln(18))',r:1017,u:'K',pista:r`$T_2=T_1\left(\frac{V_1}{V_2}\right)^{\gamma-1}$.`,sol:r`$320\cdot18^{0,4}=1017\ud{K}$, unos $740\ud{^\circ C}$. El gasóleo arde solo.`},
{nivel:'carrera',p:'¿A qué velocidad va el sonido en helio a 293 K? M = 0,0040 kg/mol y γ = 1,667.',calc:'sqrt(1.667*8.314[J/mol/K]*293[K]/(0.004[kg/mol]))',r:1008,u:'m/s',pista:'Es ligero y monoatómico.',sol:r`$\sqrt{\frac{1,667\cdot8,314\cdot293}{0,0040}}=1008\ud{m/s}$, el triple que en el aire. Por eso la voz suena aguda.`},
{nivel:'carrera',p:'Un compresor lleva aire de 100 a 800 kPa a 300 K constantes. ¿Qué trabajo mínimo gasta por kilo, en kilojulios, contando la entrada y la salida del gas? M = 0,029 kg/mol.',calc:'8.314[J/mol/K]*300[K]/(0.029[kg/mol])*ln(8)*1[kg]',r:178.8,u:'kJ',pista:r`$\int v\,\dd p=\frac{RT}{M}\ln\frac{p_2}{p_1}$.`,sol:r`$\frac{8,314\cdot300}{0,029}\ln8=178\,800\ud{J}=178,8\ud{kJ}$.`}],
errores:[
['Creer que adiabático es lo mismo que isotérmico','Sin calor, el trabajo cambia la energía interna y por tanto la temperatura.'],
[r`Usar $C_p$ para la energía interna en un proceso isobárico`,r`$\Delta U=nC_V\Delta T$ siempre. $C_p$ sirve para el calor a presión constante.`],
['Aplicar las leyes adiabáticas a una expansión hacia el vacío','No es cuasiestática. En un gas ideal la temperatura no cambia.']],
test:[
['base','¿Qué ocurre en un proceso adiabático?',['La temperatura no cambia','No se intercambia calor','La presión se mantiene fija'],1,'La temperatura sí puede cambiar.'],
['base','¿Por qué hace más frío en la cima de una montaña?',['Está más lejos del centro de la Tierra','El sol da con menos fuerza allí','El aire se enfría al subir'],2,'Se expande al encontrar menos presión.'],
['base','¿Cómo se enciende el gasóleo en un motor diésel?',['Por compresión','Con una chispa','Con una resistencia que siempre está encendida'],0,'El aire comprimido supera los 700 grados.'],
['intermedio',r`¿Por qué es mayor $C_p$ que $C_V$ en un gas?`,['Parte del calor se va en trabajo','El gas a presión constante tiene más moléculas','El gas se enfría al expandirse'],0,r`La diferencia es $R$ por mol.`],
['intermedio','¿Qué curva baja más deprisa en un diagrama p-V?',['La isoterma','La adiabática','Las dos por igual'],1,'El gas pierde presión por expandirse y por enfriarse.'],
['intermedio','En una expansión isotérmica de un gas ideal, ¿de dónde sale el trabajo?',['De su energía interna','De la presión inicial','Del calor que entra'],2,'La energía interna no cambia.'],
['carrera',r`¿Qué valor de $k$ da un proceso isotérmico en $pV^k=\text{cte}$?`,['1','0',r`$\gamma$`],0,'Con gas ideal, pV constante.'],
['carrera','¿Qué error cometió Newton al calcular la velocidad del sonido?',['Usó mal la densidad del aire','Olvidó la humedad del aire','La supuso isotérmica'],2,'Laplace lo corrigió con el factor γ.'],
['carrera','El aire del entorno se enfría 12 K por kilómetro. ¿Cómo es la atmósfera?',['Estable','Inestable','Ni una cosa ni otra'],1,'El aire que sube queda más caliente que el que lo rodea.']],
resumen:['En cada proceso hay algo fijo: presión, volumen, temperatura o ausencia de calor.',r`En un gas ideal, $C_p-C_V=R$.`,r`En un proceso adiabático, $pV^\gamma$ y $TV^{\gamma-1}$ no cambian.`,'El aire seco se enfría 9,8 grados por cada kilómetro que sube.'],
fuentes:[['OpenStax · Física universitaria, 3.4 Procesos termodinámicos',OS+'3-4-procesos-termodinamicos'],['OpenStax · Física universitaria, 3.6 Procesos adiabáticos para un gas ideal',OS+'3-6-procesos-adiabaticos-para-un-gas-ideal'],['Wikipedia · Proceso adiabático',wiki('Proceso_adiab%C3%A1tico')]]
})

ampliar('F07.07',{
minutos:50,
pregunta:'¿Por qué no se puede mover un barco con el calor del mar?',
clave:r`En el mar hay energía de sobra, y usarla no violaría la conservación de la energía. Lo impide otra ley. El calor solo se convierte en trabajo si parte de él pasa de algo caliente a algo frío. Sin una diferencia de temperatura, no hay motor. Es el **segundo principio**, y da una dirección al tiempo.`,
objetivos:['Enunciar el segundo principio de dos maneras.','Calcular el rendimiento de una máquina térmica.','Calcular la eficiencia de un frigorífico y de una bomba de calor.','Demostrar que los enunciados son equivalentes.'],
requiere:['F07.05','F07.06'],
abre:['F07.08','F07.09'],
matematicas:[
{t:'Rendimiento',p:[
r`El rendimiento compara lo que se obtiene con lo que se paga, $\eta=\frac{\text{útil}}{\text{gastado}}$. En un motor es menor que $1$. En una bomba de calor, el calor que da es mayor que el trabajo que gasta, y para no llamar rendimiento a un número mayor que $1$ se habla de **coeficiente de eficiencia**, COP.`]},
{nivel:'carrera',t:'Demostrar por contradicción',p:[
r`Para probar que A implica B, se supone que B es falso y se deduce que A también lo sería. Es el método habitual con el segundo principio: se imagina una máquina prohibida, se combina con una permitida y se llega a otra prohibida.`]}],
niveles:{
base:[
{t:'Lo que nunca ocurre',p:[
'Un café caliente se enfría en la mesa. Nunca se calienta solo mientras la habitación se enfría, aunque la energía cuadraría igual. Una pelota acaba parada y el suelo un poco más caliente. Nunca se ve a una pelota quieta enfriar el suelo y ponerse a botar. Un perfume sale del frasco y no vuelve.',
{nota:'**Segundo principio** (Clausius). El calor no pasa por sí solo de un cuerpo frío a uno caliente.'},
'«Por sí solo» es la clave. Un frigorífico lo consigue, pero hay que enchufarlo.']},
{t:'Motores',p:[
r`Una **máquina térmica** toma calor $Q_c$ de un foco caliente, convierte una parte en trabajo $W$ y entrega el resto, $Q_f$, a un foco frío. Trabaja en ciclos: cada vuelta termina como empezó.`,
{f:r`W=Q_c-Q_f\qquad\qquad\eta=\frac{W}{Q_c}=1-\frac{Q_f}{Q_c}`},
{figura:esquema({alto:260,titulo:'Esquema de una máquina térmica entre dos focos',piezas:[
['trazo','M170 15H390V55H170Z',{color:'var(--c2)',relleno:'var(--c2)',grosor:1.5}],['texto',280,41,'foco caliente',{ancla:'middle'}],
['trazo','M170 205H390V245H170Z',{color:'var(--c1)',relleno:'var(--c1)',grosor:1.5}],['texto',280,231,'foco frío',{ancla:'middle'}],
['circulo',280,130,34,{color:'var(--tinta)'}],['texto',280,135,'motor',{ancla:'middle'}],
['flecha',280,57,280,93,'',{color:'var(--c2)',grosor:4}],['texto',296,81,'Q_{c} = 100 J',{ancla:'start'}],['flecha',280,166,280,202,'',{color:'var(--c1)',grosor:4}],['texto',296,190,'Q_{f} = 65 J',{ancla:'start'}],
['flecha',316,130,400,130,'',{color:'var(--tinta)',grosor:4}],['texto',408,135,'W = 35 J',{ancla:'start'}]]}),pie:'De cada 100 julios de calor, este motor convierte 35 en trabajo. Los otros 65 se tiran.'},
'Un coche de gasolina aprovecha entre un 25 y un 35 % de la energía del combustible. El resto se va por el escape y el radiador. No es solo un defecto de fabricación: una parte de la pérdida es inevitable.']}],
intermedio:[
{t:'El enunciado de Kelvin y Planck',p:[
{nota:'Ninguna máquina que trabaje en ciclos puede tener como único efecto tomar calor de un solo foco y convertirlo todo en trabajo.'},
r`Dicho de otra manera, el rendimiento del $100\ud{\%}$ es imposible. La palabra «ciclos» importa. Una expansión isotérmica convierte todo el calor en trabajo, pero al terminar el gas está expandido y no puede seguir. Para volver al principio hay que comprimirlo y ceder calor.`,
{tabla:{cab:['Máquina','Rendimiento típico'],filas:[['Máquina de vapor antigua','5 a 10 %'],['Motor de gasolina','25 a 35 %'],['Motor diésel grande de barco','cerca del 50 %'],['Central nuclear','33 %'],['Central de ciclo combinado','60 %']]}}]},
{t:'Al revés: frío y calor',p:[
r`Si se da trabajo a la máquina y se recorre el ciclo al contrario, saca calor del foco frío y lo lleva al caliente, $Q_c=Q_f+W$. Según lo que se quiera, es un frigorífico o una **bomba de calor**:`,
{f:r`\mathrm{COP}_{\text{frío}}=\frac{Q_f}{W}\qquad\qquad\mathrm{COP}_{\text{calor}}=\frac{Q_c}{W}=\mathrm{COP}_{\text{frío}}+1`},
r`Una bomba de calor con COP de $4$ da cuatro kilovatios de calor por cada uno de electricidad. Un radiador eléctrico da uno. No crea energía: los otros tres los toma del aire de la calle, aunque haga frío. Un frigorífico con la puerta abierta calienta la cocina, porque expulsa por detrás más de lo que extrae.`]}],
carrera:[
{t:'Los dos enunciados son el mismo',p:[
r`Supón que hubiera un aparato que viola el de Clausius y pasa un calor $Q_f$ del foco frío al caliente sin gasto. Se combina con un motor corriente que toma $Q_c$ y entrega ese mismo $Q_f$ al foco frío. En conjunto, el foco frío queda igual, del caliente sale $Q_c-Q_f$ y todo se convierte en trabajo. Se viola el de Kelvin.`,
r`Al revés, un motor que violara el de Kelvin daría trabajo con el calor de un solo foco. Con ese trabajo se mueve un frigorífico, y el efecto total es pasar calor del foco frío al caliente sin nada más. Se viola el de Clausius. Cada uno implica el otro.`]},
{t:'Reversible e irreversible',p:[
r`Un proceso es **reversible** si se puede deshacer sin dejar rastro ni en el sistema ni en el entorno. Hace falta que sea cuasiestático y que no haya rozamiento, ni paso de calor entre cuerpos a distinta temperatura, ni mezclas, ni expansiones sin control. Ningún proceso real lo es del todo. Son el límite ideal, igual que una superficie sin rozamiento.`,
r`La combustión, la viscosidad, la corriente en una resistencia y la difusión son irreversibles. En todos se pierde una ocasión de obtener trabajo. El **trabajo perdido** se puede calcular con la entropía que se crea, $W_{\text{perdido}}=T_0\,S_{\text{creada}}$, donde $T_0$ es la temperatura del entorno ([[F07.09]]).`]},
{t:'Una ley de otra clase',p:[
r`Las leyes de la mecánica no distinguen el pasado del futuro. Si se graba el choque de dos moléculas y se pasa la película al revés, no se nota. ¿De dónde sale entonces la dirección? De que hay muchísimas moléculas. El segundo principio es **estadístico**: el comportamiento contrario no es imposible, sino tan improbable que no se vería ni en toda la edad del universo ([[F08.03]]).`,
r`Maxwell imaginó en $1867$ un ser diminuto que abre una puertecita solo a las moléculas rápidas, y separa así lo caliente de lo frío sin trabajo. Ese **demonio** parecía violar la ley. La solución, de Landauer y Bennett, es que tiene que guardar información sobre las moléculas, y que borrar un bit para poder seguir cuesta como mínimo $kT\ln2$. A temperatura ambiente son $2,9\cdot10^{-21}\ud{J}$. Se ha comprobado en experimentos con partículas microscópicas.`]}]},
formulas:[
{n:'Rendimiento de un motor',f:r`\eta=\frac{W}{Q_c}=1-\frac{Q_f}{Q_c}`,d:r`$Q_c$ y $Q_f$ en valor absoluto, por ciclo.`},
{n:'Eficiencia de un frigorífico',f:r`\mathrm{COP}=\frac{Q_f}{W}`,d:'Calor extraído del interior por cada julio de trabajo.'},
{n:'Eficiencia de una bomba de calor',f:r`\mathrm{COP}=\frac{Q_c}{W}`,d:r`Siempre mayor que $1$.`},
{n:'Límite de Landauer',f:r`W\ge kT\ln2`,d:'Trabajo mínimo para borrar un bit.'}],
ejemplo:{t:'¿Gas o bomba de calor?',p:[
r`Una casa necesita $10\ud{kW}$ de calor. Compara tres maneras de darlos: una caldera de gas con rendimiento $0,95$, un radiador eléctrico y una bomba de calor con COP de $3,5$. La electricidad viene de una central de gas con rendimiento $0,55$. ¿Cuánta potencia de gas se quema en cada caso?`,
{pasos:[
['Caldera',r`$\frac{10}{0,95}=10,5\ud{kW}$ de gas.`],
['Radiador',r`$10\ud{kW}$ eléctricos, que piden $\frac{10}{0,55}=18,2\ud{kW}$ de gas en la central.`],
['Bomba de calor, electricidad',r`$\frac{10}{3,5}=2,86\ud{kW}$.`],
['Bomba de calor, gas',r`$\frac{2,86}{0,55}=5,19\ud{kW}$ en la central.`],
['Del exterior',r`La bomba toma $10-2,86=7,14\ud{kW}$ del aire de la calle.`]]}],
fin:['La bomba de calor gasta la mitad de gas que la caldera, incluso con electricidad de una central de gas. No se han contado las pérdidas de la red, de un 5 a un 10 %, que no cambian la conclusión.'],
comprueba:[['10[kW]/0.95',10.53,'kW'],['10[kW]/0.55',18.18,'kW'],['10[kW]/3.5/0.55',5.195,'kW'],['10[kW]-10[kW]/3.5',7.143,'kW'],['1.380649e-23[J/K]*300[K]*ln(2)',2.871e-21,'J']]},
ejercicios:[
{nivel:'base',p:'Un motor toma 800 J de calor por ciclo y da 240 J de trabajo. ¿Cuál es su rendimiento, en %?',calc:'240/800',r:30,u:'%',pista:'Trabajo entre calor recibido.',sol:r`$\frac{240}{800}=0,30$, el $30\ud{\%}$.`},
{nivel:'base',p:'¿Cuánto calor expulsa ese motor en cada ciclo?',calc:'800[J]-240[J]',r:560,u:'J',pista:'Lo que no se convierte en trabajo.',sol:r`$800-240=560\ud{J}$.`},
{nivel:'intermedio',p:'Una central nuclear da 1000 MW eléctricos con un rendimiento del 33 %. ¿Cuántos megavatios de calor echa al río o a la atmósfera?',calc:'1000[MW]*(1/0.33-1)',r:2030,u:'MW',pista:r`$Q_f=W\left(\frac1\eta-1\right)$.`,sol:r`$Q_c=3030$, y $Q_f=3030-1000=2030\ud{MW}$. Por eso tiene torres de refrigeración.`},
{nivel:'intermedio',p:'Un congelador con COP de 2,5 convierte 1 kg de agua a 0 °C en hielo. ¿Cuántos kilojulios de electricidad gasta? L = 334 kJ/kg.',calc:'334[kJ]/2.5',r:133.6,u:'kJ',pista:'Calor extraído entre COP.',sol:r`$\frac{334}{2,5}=133,6\ud{kJ}$.`},
{nivel:'carrera',p:'Dos motores van en serie: el segundo usa el calor que tira el primero. Tienen rendimientos del 40 y del 33,3 %. ¿Cuál es el rendimiento del conjunto, en %?',calc:'1-(1-0.4)*(1-0.3333)',r:60,u:'%',pista:'Se multiplican las fracciones de calor que se tiran.',sol:r`$1-0,60\cdot0,667=0,60$, el $60\ud{\%}$. Es la idea de las centrales de ciclo combinado.`},
{nivel:'carrera',p:'¿Qué energía mínima, en nanojulios, cuesta borrar una memoria de 1 TB (8·10¹² bits) a 300 K?',calc:'8e12*1.380649e-23[J/K]*300[K]*ln(2)',r:23,u:'nJ',pista:r`$NkT\ln2$.`,sol:r`$8\cdot10^{12}\cdot2,871\cdot10^{-21}=2,30\cdot10^{-8}\ud{J}=23,0\ud{nJ}$. Los ordenadores actuales gastan muchísimo más.`}],
errores:[
['Creer que con mejor ingeniería se llegaría al 100 %','El límite no es técnico. Hace falta tirar calor a un foco frío.'],
['Decir que una bomba de calor crea energía','Traslada la que toma del exterior. El trabajo solo paga el transporte.'],
['Olvidar que el segundo principio habla de procesos por sí solos','El calor sí puede ir de frío a caliente, si se gasta trabajo.']],
test:[
['base','¿Qué impide el segundo principio?',['Que un cuerpo frío caliente por sí solo a otro más caliente','Que se conserve la energía','Que un motor eléctrico gire'],0,'Aunque la energía cuadre, no ocurre.'],
['base','Un motor recibe 100 J y da 30 J de trabajo. ¿Dónde están los otros 70?',['Se han destruido','Siguen guardados dentro del motor','Los ha cedido al foco frío'],2,'Cada ciclo termina como empezó.'],
['base','Dejas abierta la puerta del frigorífico en una cocina cerrada. ¿Qué ocurre?',['La cocina se enfría','La cocina se calienta','La temperatura no cambia'],1,'Expulsa el calor extraído y además el trabajo del compresor.'],
['intermedio','Un frigorífico tiene COP de 3. ¿Cuál es el de la misma máquina usada para calentar?',['4','2','3'],0,r`$Q_c=Q_f+W$.`],
['intermedio','Una expansión isotérmica convierte todo el calor en trabajo. ¿Por qué no viola el segundo principio?',['El gas no es ideal','No es un ciclo','El calor era muy pequeño'],1,'El gas acaba en otro estado.'],
['intermedio','¿Cuánto calor da un radiador eléctrico con 1 kW?',['0,35 kW','4 kW','1 kW'],2,'Todo el trabajo eléctrico acaba como calor.'],
['carrera','¿Cuál de estos procesos es reversible en el límite ideal?',['La mezcla de dos gases','Una compresión lenta y sin rozamiento','La caída de una pelota que no rebota'],1,'Los otros crean entropía siempre.'],
['carrera','¿Qué gasto ineludible tiene el demonio de Maxwell?',['Abrir la puerta','Mirar las moléculas','Borrar su memoria'],2,r`Al menos $kT\ln2$ por bit.`],
['carrera','¿De qué tipo es el segundo principio?',['Estadístico','Exacto para cada molécula','Válido solo para los gases'],0,'Con muchas partículas, lo contrario es inimaginablemente improbable.']],
resumen:['El calor no pasa solo de lo frío a lo caliente.','Un motor necesita dos focos, y siempre tira una parte del calor.',r`$\eta=1-\frac{Q_f}{Q_c}$ es menor que $1$.`,'Una bomba de calor traslada más energía de la que gasta.'],
fuentes:[['OpenStax · Física universitaria, 4.2 Máquinas térmicas',OS+'4-2-maquinas-termicas'],['OpenStax · Física universitaria, 4.3 Refrigeradores y bombas de calor',OS+'4-3-refrigeradores-y-bombas-de-calor'],['Wikipedia · Segundo principio de la termodinámica',wiki('Segundo_principio_de_la_termodin%C3%A1mica')]]
})

ampliar('F07.08',{
minutos:55,
pregunta:'¿Cuál es el mejor motor que se podría construir jamás?',
clave:r`Uno sin rozamientos y que nunca deje pasar calor entre cuerpos a distinta temperatura. Sadi Carnot lo imaginó en 1824. Su rendimiento depende solo de las dos temperaturas entre las que trabaja, $1-\frac{T_f}{T_c}$, y ningún otro motor entre ellas puede superarlo, use lo que use.`,
objetivos:['Describir las cuatro etapas del ciclo de Carnot.','Calcular el rendimiento máximo entre dos temperaturas.','Analizar los ciclos Otto, diésel y Rankine.','Definir la temperatura termodinámica.'],
requiere:['F07.07'],
abre:['F07.09','Q13.05'],
matematicas:[
{t:'Un cociente de temperaturas',p:[
r`En $1-\frac{T_f}{T_c}$ las temperaturas van en kelvin. Con $500$ y $300\ud{K}$ sale $0,40$. Para mejorar hay dos caminos: subir $T_c$ o bajar $T_f$. Bajar $T_f$ un grado mejora más que subir $T_c$ un grado, pero el foco frío suele ser el ambiente y no se elige.`]},
{nivel:'carrera',t:'Máximo de una función',p:[
r`La potencia de un motor en función de una temperatura intermedia $x$ tiene la forma $(a-x)\left(1-\frac bx\right)$. Al derivar e igualar a cero queda $x^2=ab$. El máximo está en la media geométrica, $x=\sqrt{ab}$.`]}],
niveles:{
base:[
{t:'El límite',p:[
r`Para aprovechar todo lo posible, el motor no debe desperdiciar ninguna diferencia de temperatura. Tiene que tomar calor del foco caliente estando casi a su misma temperatura, y cederlo al frío igual. Entre medias cambia de temperatura sin intercambiar calor, comprimiéndose o expandiéndose. El resultado es`,
{f:r`\eta_{\max}=1-\frac{T_f}{T_c}`},
{tabla:{cab:['Motor',r`$T_c$ (K)`,r`$T_f$ (K)`,'Límite','Real'],filas:[['Central nuclear','570','300','47 %','33 %'],['Central de carbón moderna','870','300','66 %','45 %'],['Ciclo combinado de gas','1800','300','83 %','60 %'],['Energía térmica del océano','298','278','7 %','3 %']]}},
'La última fila explica por qué cuesta tanto aprovechar el calor del mar. Hay una energía enorme entre el agua templada de arriba y la fría del fondo, pero la diferencia es pequeña y casi todo se tira.']},
{t:'El más eficiente no es el mejor',p:[
'Hay una pega. Para que el calor pase sin diferencia de temperatura haría falta un tiempo infinito. Un motor de Carnot perfecto tendría el mayor rendimiento y una potencia de cero. Los motores reales renuncian a una parte del rendimiento para ir deprisa.']}],
intermedio:[
{t:'Las cuatro etapas',p:[
{lista:[r`**Expansión isotérmica** a $T_c$. Entra $Q_c=nRT_c\ln\frac{V_2}{V_1}$.`,r`**Expansión adiabática**. El gas se enfría hasta $T_f$.`,r`**Compresión isotérmica** a $T_f$. Sale $Q_f=nRT_f\ln\frac{V_3}{V_4}$.`,r`**Compresión adiabática**. Vuelve a $T_c$.`]},
{figura:grafica({x:[0,9],y:[0,1100],ejeX:'volumen (L)',ejeY:'presión (kPa)',titulo:'Ciclo de Carnot de un gas ideal',series:[
{puntos:tramo(1,2,v=>1000/v),nombre:'entra calor, 500 K',color:'var(--c2)'},{puntos:tramo(2,2*(5/3)**2.5,v=>500*(2/v)**1.4),nombre:'adiabáticas',color:'var(--gris)'},{puntos:tramo((5/3)**2.5,2*(5/3)**2.5,v=>600/v),nombre:'sale calor, 300 K',color:'var(--c1)'},{puntos:tramo(1,(5/3)**2.5,v=>1000*(1/v)**1.4),color:'var(--gris)'}],marcas:[{x:1,y:1000},{x:2,y:500},{x:3.586,y:167.3},{x:7.172,y:83.7}]}),pie:'El área encerrada es el trabajo de cada vuelta. En este ejemplo el rendimiento es del 40 %.'},
r`Las adiabáticas dan $\frac{V_2}{V_1}=\frac{V_3}{V_4}$, y al dividir los calores los logaritmos se cancelan: $\frac{Q_f}{Q_c}=\frac{T_f}{T_c}$.`]},
{t:'Los ciclos reales',p:[
r`El motor de gasolina se aproxima con el **ciclo Otto**: dos adiabáticas y dos procesos a volumen constante. Su rendimiento depende solo de la relación de compresión $\rho=\frac{V_{\max}}{V_{\min}}$:`,
{f:r`\eta_{\text{Otto}}=1-\frac{1}{\rho^{\gamma-1}}`},
r`Con $\rho=10$ sale un $60\ud{\%}$. El motor real queda en la mitad, por el rozamiento, las pérdidas en las paredes y una combustión que no es instantánea. No se puede subir mucho $\rho$, porque la mezcla ardería sola antes de tiempo. En el **diésel** solo se comprime aire, $\rho$ llega a $20$ y el rendimiento mejora.`,
r`Las centrales usan el **ciclo Rankine**, con agua que hierve y se condensa. Tiene una ventaja: bombear un líquido cuesta cien veces menos trabajo que comprimir un gas.`]}],
carrera:[
{t:'El teorema de Carnot',p:[
{nota:'Ningún motor entre dos focos tiene mayor rendimiento que uno reversible, y todos los reversibles entre esos focos tienen el mismo.'},
r`Demostración: si un motor $X$ superara a uno reversible $R$, se haría funcionar $R$ al revés, movido por $X$. Con el mismo trabajo, $X$ tomaría menos calor del foco caliente del que $R$ devuelve. El efecto total sería pasar calor del frío al caliente sin gasto, contra Clausius. Si los dos son reversibles, el argumento vale en los dos sentidos y sus rendimientos son iguales.`,
r`Por tanto $\frac{Q_f}{Q_c}$ es una función universal de las dos temperaturas. Kelvin propuso usarla para **definir** la temperatura: $\frac{T_f}{T_c}=\frac{Q_f}{Q_c}$. Es la escala termodinámica, que no depende de ninguna sustancia y coincide con la del gas ideal.`]},
{t:'Máxima potencia',p:[
r`En un motor real el calor pasa a través de paredes, con un salto de temperatura. Si las etapas internas son reversibles y se busca la mayor potencia, no el mayor rendimiento, sale el resultado de Curzon y Ahlborn:`,
{f:r`\eta_{P\max}=1-\sqrt{\frac{T_f}{T_c}}`},
r`Para la central nuclear de la tabla da un $27\ud{\%}$, y para la de carbón, un $41\ud{\%}$. Está mucho más cerca de los valores reales que el límite de Carnot, aunque es un modelo sencillo y no una ley.`]},
{t:'Frío y calor ideales',p:[
r`Al recorrer el ciclo al revés, $\mathrm{COP}_{\text{frío}}=\frac{T_f}{T_c-T_f}$. Un frigorífico entre $-18$ y $25\ud{^\circ C}$ no puede pasar de $5,9$. Los reales están entre $2$ y $3$. Enfriar cuesta cada vez más cuanto más cerca se está del cero absoluto: para sacar un julio a $4\ud{K}$ hacen falta al menos $74$ a temperatura ambiente, y en la práctica cientos.`,
r`El **ciclo Stirling**, con dos isotermas y dos isocoras, alcanza también el rendimiento de Carnot si un regenerador guarda el calor de una isocora y lo devuelve en la otra. Se usa en enfriadores de satélites y en algunos generadores solares.`]}]},
formulas:[
{n:'Rendimiento de Carnot',f:r`\eta=1-\frac{T_f}{T_c}`,d:'Máximo posible entre dos focos. En kelvin.'},
{n:'Calores en un ciclo reversible',f:r`\frac{Q_f}{Q_c}=\frac{T_f}{T_c}`,d:'Define la temperatura termodinámica.'},
{n:'Ciclo Otto',f:r`\eta=1-\rho^{\,1-\gamma}`,d:r`$\rho$ es la relación de compresión.`},
{n:'Eficiencia máxima en frío y en calor',f:r`\frac{T_f}{T_c-T_f}\qquad\frac{T_c}{T_c-T_f}`,d:'Frigorífico y bomba de calor reversibles.'},
{n:'Máxima potencia',f:r`\eta=1-\sqrt{\frac{T_f}{T_c}}`,d:'Modelo de Curzon y Ahlborn.'}],
ejemplo:{t:'Un ciclo de Carnot completo',p:[
r`Un gas ideal parte de $1,0\ud{L}$ y $1000\ud{kPa}$ a $500\ud{K}$ y se expande a temperatura constante hasta $2,0\ud{L}$. El foco frío está a $300\ud{K}$. Halla los calores, el trabajo y el rendimiento. ¿Qué potencia da a $1200$ vueltas por minuto?`,
{pasos:[
['Calor que entra',r`$p_1V_1\ln2=1000\cdot0,693=693\ud{J}$.`],
['Calor que sale',r`$693\cdot\frac{300}{500}=416\ud{J}$.`],
['Trabajo',r`$693-416=277\ud{J}$ por vuelta.`],
['Rendimiento',r`$\frac{277}{693}=0,40=1-\frac{300}{500}$.`],
['Potencia',r`$1200$ vueltas por minuto son $20$ por segundo: $277\cdot20=5,5\ud{kW}$.`]]}],
fin:['A esa velocidad el ciclo ya no sería reversible, porque el calor no tendría tiempo de pasar por una pared sin salto de temperatura. La cifra es un límite que no se alcanza.'],
comprueba:[['1000[kPa]*1[L]*ln(2)',693.1,'J'],['1000[kPa]*1[L]*ln(2)*(1-300/500)',277.3,'J'],['1000[kPa]*1[L]*ln(2)*(1-300/500)*20[1/s]',5.545,'kW'],['1-exp(-0.4*ln(10))',60.2,'%'],['1-sqrt(300/570)',27.5,'%'],['296/4',74,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuál es el rendimiento máximo, en %, de un motor entre 600 K y 300 K?',calc:'1-300/600',r:50,u:'%',pista:'Divide las temperaturas.',sol:r`$1-\frac{300}{600}=0,50$, el $50\ud{\%}$.`},
{nivel:'base',p:'Un motor de Carnot entre 400 y 300 K recibe 2000 J. ¿Qué trabajo da?',calc:'2000[J]*(1-300/400)',r:500,u:'J',pista:'Calcula primero el rendimiento.',sol:r`$2000\cdot0,25=500\ud{J}$.`},
{nivel:'intermedio',p:'¿Qué rendimiento ideal tiene un ciclo Otto con relación de compresión 12 y γ = 1,4? En %.',calc:'1-exp(-0.4*ln(12))',r:63,u:'%',pista:r`$1-12^{-0,4}$.`,sol:r`$12^{-0,4}=0,370$, luego $\eta=0,63$, el $63\ud{\%}$.`},
{nivel:'intermedio',p:'¿Qué COP máximo tiene una bomba de calor que da calor a 308 K con aire exterior a 273 K?',calc:'308/(308-273)',r:8.8,u:'',pista:r`$\frac{T_c}{T_c-T_f}$.`,sol:r`$\frac{308}{35}=8,8$. Las reales dan entre $3$ y $4$ en esas condiciones.`},
{nivel:'carrera',p:'Un inventor dice que su motor toma 1000 J a 500 K, cede 550 J a 300 K y da 450 J. ¿Cuántos julios de trabajo daría como mucho un motor posible?',calc:'1000[J]*(1-300/500)',r:400,u:'J',pista:'Compáralo con Carnot.',sol:r`$1000\cdot0,40=400\ud{J}$. El motor del inventor cumple el primer principio, pero viola el segundo.`},
{nivel:'carrera',p:'Un frigorífico reversible mantiene 4,2 K en un laboratorio a 295 K. ¿Cuántos vatios gasta para extraer 1,5 W?',calc:'1.5[W]*(295-4.2)/4.2',r:103.9,u:'W',pista:r`$W=Q_f\frac{T_c-T_f}{T_f}$.`,sol:r`$1,5\cdot\frac{290,8}{4,2}=103,9\ud{W}$. Uno real necesita varios kilovatios.`}],
errores:[
['Usar grados Celsius en el rendimiento de Carnot','Entre 100 y 0 °C saldría un 100 %. En kelvin es un 27 %.'],
['Aplicar la fórmula de Carnot a cualquier motor','Da el límite. El rendimiento real se calcula con sus calores.'],
['Creer que un motor de Carnot es el más potente','Es el más eficiente, pero trabaja infinitamente despacio.']],
test:[
['base','¿De qué depende el rendimiento de un motor de Carnot?',['Del gas que utilice','Del tamaño de los cilindros','De las temperaturas de los focos'],2,'De nada más.'],
['base','¿Cómo se mejora el límite de una central térmica?',['Con vapor más caliente','Con una chimenea más alta','Con más cantidad de carbón por hora'],0,r`Aumenta $T_c$.`],
['base','¿Por qué no se construyen motores de Carnot?',['Está prohibido por el segundo principio','Irían infinitamente despacio','Porque necesitan un gas que todavía no se conoce'],1,'El calor tarda en pasar sin un salto de temperatura.'],
['intermedio','¿Qué procesos forman el ciclo de Carnot?',['Dos isotermas y dos adiabáticas','Dos isobaras y dos isocoras','Dos isocoras y dos adiabáticas'],0,'El último es el ciclo Otto.'],
['intermedio','¿Qué limita la compresión en un motor de gasolina?',['El peso del pistón','El tamaño del depósito de combustible','La mezcla ardería antes de tiempo'],2,'Es el picado o detonación.'],
['intermedio','¿Qué ventaja tiene el ciclo Rankine?',['No necesita foco frío','Bombear líquido cuesta poco','Alcanza siempre el rendimiento de Carnot'],1,'Comprimir un gas gastaría buena parte del trabajo.'],
['carrera','¿Qué ocurriría si un motor superase a uno reversible entre los mismos focos?',['Se violaría el segundo principio','Se violaría la conservación de la energía','Nada, es posible con un gas adecuado'],0,'Es la demostración del teorema de Carnot.'],
['carrera','¿Cómo se define la temperatura termodinámica?',['Con la dilatación del mercurio','Con la presión del vapor de agua','Con el cociente de calores de un ciclo reversible'],2,'No depende de la sustancia.'],
['carrera',r`En el modelo de máxima potencia, ¿qué rendimiento hay con $T_c=4T_f$?`,['75 %','50 %','25 %'],1,r`$1-\sqrt{\frac14}$.`]],
resumen:[r`El rendimiento máximo entre dos focos es $1-\frac{T_f}{T_c}$.`,'El ciclo de Carnot tiene dos isotermas y dos adiabáticas.','En el ciclo Otto solo cuenta la relación de compresión.','El cociente de calores de un ciclo reversible define la temperatura.'],
fuentes:[['OpenStax · Física universitaria, 4.5 El ciclo de Carnot',OS+'4-5-el-ciclo-de-carnot'],['Wikipedia · Ciclo de Carnot',wiki('Ciclo_de_Carnot')],['Wikipedia · Ciclo Otto',wiki('Ciclo_Otto')]]
})

ampliar('F07.09',{
minutos:60,
pregunta:'¿Por qué es fácil mezclar leche y café e imposible separarlos removiendo al revés?',
clave:r`Porque hay muchísimas más maneras de estar mezclados que separados. La **entropía** mide eso, y en un sistema aislado nunca disminuye. Se calcula con algo tan concreto como el calor dividido entre la temperatura, y dice qué procesos pueden ocurrir y cuáles no.`,
objetivos:['Calcular cambios de entropía en procesos sencillos.','Aplicar el principio de aumento de la entropía.','Relacionar la entropía con el número de microestados.','Calcular el trabajo perdido en un proceso irreversible.'],
requiere:['F07.08'],
abre:['F07.10','F08.03','Q06.02'],
matematicas:[
{t:'Dividir entre la temperatura',p:[
r`Un mismo calor vale más, en entropía, si la temperatura es baja. $1000\ud{J}$ a $500\ud{K}$ son $2\ud{J/K}$. A $250\ud{K}$ son $4$. Por eso, al pasar de caliente a frío, lo que gana el frío supera a lo que pierde el caliente.`]},
{nivel:'intermedio',t:'Si la temperatura cambia',p:[
r`Al calentar algo, cada pequeño calor $mc\,\dd T$ se divide entre la temperatura de ese momento. La suma es $\int_{T_1}^{T_2}\frac{mc\,\dd T}{T}=mc\ln\frac{T_2}{T_1}$. Para cambios pequeños, se parece a dividir entre la temperatura media.`]}],
niveles:{
base:[
{t:'Ordenado y desordenado',p:[
'Coloca cien monedas todas de cara y agita la caja. Saldrán más o menos la mitad de cada lado. No porque las monedas prefieran esa situación, sino porque hay una sola manera de tener cien caras y un número de treinta cifras de tener cincuenta. Al agitar, se va a lo que tiene más maneras de ocurrir.',
'Con las moléculas pasa lo mismo, y no son cien, sino cuatrillones. La leche en el café, el perfume en la habitación y el calor que se reparte son casos de lo mismo. La **entropía** es la medida de cuántas maneras hay de organizar las moléculas sin que se note por fuera.']},
{t:'La regla y su cálculo',p:[
{nota:'**Segundo principio.** La entropía total de un sistema aislado aumenta o se queda igual. No disminuye nunca.'},
r`Si un cuerpo recibe un calor $Q$ a una temperatura $T$ que no cambia, su entropía aumenta $\Delta S=\frac QT$, en julios por kelvin. Si lo cede, disminuye.`,
r`Pasan $1000\ud{J}$ de un cuerpo a $500\ud{K}$ a otro a $250\ud{K}$. El primero pierde $2\ud{J/K}$ y el segundo gana $4$. El total sube $2$: el proceso es posible. Al revés bajaría $2$: es imposible. El segundo principio se ha convertido en una resta.`,
'Una nevera hace hielo, y el agua pierde entropía. No es una excepción: el calor que sale por detrás aumenta la de la cocina en una cantidad mayor.']}],
intermedio:[
{t:'La entropía es una función de estado',p:[
{f:r`\Delta S=\int\frac{\delta Q_{\text{rev}}}{T}`},
r`Se calcula por un camino **reversible**, pero su valor solo depende del principio y del final. Si el proceso real es irreversible, se inventa otro reversible entre los mismos estados.`,
{tabla:{cab:['Proceso',r`$\Delta S$`],filas:[['Calentar, sin cambio de estado',r`$mc\ln\frac{T_2}{T_1}$`],['Cambio de estado',r`$\frac{mL}{T}$`],['Gas ideal, en general',r`$nC_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}$`],['Mezcla de dos gases distintos',r`$-nR\sum x_i\ln x_i$`]]}},
r`Fundir un kilo de hielo aumenta la entropía en $\frac{334\,000}{273,15}=1223\ud{J/K}$. Evaporarlo, en $\frac{2\,256\,000}{373,15}=6046$. En el vapor las moléculas tienen muchísimo más sitio.`]},
{t:'Expansión libre',p:[
r`Un gas ideal ocupa de golpe el doble de volumen, en un recipiente aislado. No hay calor, y parece que $\Delta S=0$. No es así. El proceso no es reversible, y hay que usar otro: una expansión isotérmica lenta entre los mismos estados. Da $\Delta S=nR\ln2$, positivo. Ese gas ha perdido la ocasión de hacer un trabajo $nRT\ln2$.`,
r`En un diagrama $T$-$S$, el área bajo la curva es el calor. El ciclo de Carnot es ahí un simple rectángulo.`]}],
carrera:[
{t:'La desigualdad de Clausius',p:[
r`En un ciclo cualquiera, sumando cada calor entre la temperatura del foco que lo da:`,
{f:r`\oint\frac{\delta Q}{T}\le0\qquad\Rightarrow\qquad\dd S\ge\frac{\delta Q}{T}`},
r`La igualdad vale si es reversible. En ese caso la integral cerrada es cero, así que $\frac{\delta Q}{T}$ es la diferencial de una función: la entropía. Dicho en lenguaje matemático, $\frac1T$ es un factor integrante de $\delta Q$. Con ella el primer principio queda`,
{f:r`\dd U=T\,\dd S-p\,\dd V`},
r`Solo contiene funciones de estado, de modo que vale entre dos estados de equilibrio próximos, aunque el proceso real haya sido irreversible.`]},
{t:'Entropía creada y trabajo perdido',p:[
r`Se escribe $\Delta S=\sum\frac{Q_i}{T_i}+S_{\text{creada}}$, con $S_{\text{creada}}\ge0$. Para sistemas en contacto con un ambiente a $T_0$, el trabajo que se deja de obtener es`,
{f:r`W_{\text{perdido}}=T_0\,S_{\text{creada}}`},
r`Es el **teorema de Gouy-Stodola**. Los ingenieros lo usan para ver en qué parte de una central se pierde más. Suele ser la caldera, donde el calor de una llama a $2000$ grados pasa a vapor a $600$, y no el condensador, que expulsa mucho calor pero de poco valor.`]},
{t:'Contar estados',p:[
r`Boltzmann relacionó la entropía con el número $\Omega$ de **microestados** compatibles con lo que se ve por fuera:`,
{f:r`S=k\ln\Omega`},
r`El logaritmo es necesario para que la entropía de dos sistemas sea la suma: los microestados se multiplican. Si $N$ moléculas pasan a tener el doble de volumen, cada una tiene el doble de sitios y $\Omega$ se multiplica por $2^N$. Entonces $\Delta S=kN\ln2=nR\ln2$, lo mismo que con el calor. La probabilidad de que las moléculas de un vaso vuelvan solas a una mitad es $2^{-N}$, con $N\sim10^{22}$.`,
r`Hay una sutileza. La fórmula de la mezcla daría un aumento también al quitar la pared entre dos partes del **mismo** gas, donde no ocurre nada. Es la **paradoja de Gibbs**. Se resuelve porque las moléculas iguales son indistinguibles, y permutarlas no da un estado nuevo ([[F08.03]]).`]}]},
formulas:[
{n:'Entropía',f:r`\Delta S=\int\frac{\delta Q_{\text{rev}}}{T}`,d:'Por un camino reversible entre los mismos estados.'},
{n:'Aumento de la entropía',f:r`\Delta S_{\text{total}}\ge0`,d:'Sistema aislado, o sistema más entorno.'},
{n:'Gas ideal',f:r`\Delta S=nC_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}`,d:'Entre dos estados cualesquiera, con capacidad constante.'},
{n:'Relación fundamental',f:r`\dd U=T\,\dd S-p\,\dd V`,d:'Sistema simple con cantidad de sustancia fija.'},
{n:'Boltzmann',f:r`S=k\ln\Omega`,d:r`$k=1,381\cdot10^{-23}\ud{J/K}$.`}],
ejemplo:{t:'Mezclar agua caliente y fría',p:[
r`Se mezclan un kilo de agua a $80\ud{^\circ C}$ y otro a $20\ud{^\circ C}$, en un recipiente aislado. ¿Cuánta entropía se crea? ¿Cuánto trabajo se habría podido obtener con un ambiente a $20\ud{^\circ C}$?`,
{pasos:[
['Temperatura final',r`$50\ud{^\circ C}=323,15\ud{K}$.`],
['Agua caliente',r`$4186\ln\frac{323,15}{353,15}=-371,6\ud{J/K}$.`],
['Agua fría',r`$4186\ln\frac{323,15}{293,15}=407,8\ud{J/K}$.`],
['Entropía creada',r`$407,8-371,6=36,2\ud{J/K}$, positiva.`],
['Trabajo perdido',r`$293,15\cdot36,2=10\,600\ud{J}=10,6\ud{kJ}$.`]]}],
fin:['Un motor diminuto entre las dos masas de agua habría dado ese trabajo, y el agua habría quedado algo más fría que 50 °C. Al mezclar, esa ocasión se pierde para siempre.'],
comprueba:[['4186[J/K]*ln(323.15/353.15)',-371.6,'J/K'],['4186[J/K]*ln(323.15/293.15)',407.9,'J/K'],['293.15[K]*4186[J/K]*ln(323.15^2/(353.15*293.15))',10.63,'kJ'],['334[kJ]/(273.15[K])',1223,'J/K'],['2256[kJ]/(373.15[K])',6046,'J/K']]},
ejercicios:[
{nivel:'base',p:'Un foco a 400 K cede 2000 J a otro a 300 K. ¿Cuánto aumenta la entropía total?',calc:'2000[J]/(300[K])-2000[J]/(400[K])',r:1.67,u:'J/K',pista:'Uno gana y otro pierde.',sol:r`$6,67-5,00=1,67\ud{J/K}$.`},
{nivel:'base',p:'¿Cuánto aumenta la entropía de 100 g de hielo al fundirse a 0 °C? L = 334 kJ/kg.',calc:'0.1[kg]*334[kJ/kg]/(273.15[K])',r:122.3,u:'J/K',pista:r`$\frac{mL}{T}$, en kelvin.`,sol:r`$\frac{33\,400}{273,15}=122,3\ud{J/K}$.`},
{nivel:'intermedio',p:'¿Cuánto cambia la entropía de 2 kg de agua al calentarse de 293 a 353 K? c = 4186 J/(kg·K).',calc:'2[kg]*4186[J/kg/K]*ln(353/293)',r:1560,u:'J/K',pista:'Con logaritmo, porque la temperatura cambia.',sol:r`$2\cdot4186\cdot\ln\frac{353}{293}=1560\ud{J/K}$.`},
{nivel:'intermedio',p:'Tres moles de un gas ideal ocupan de golpe cuatro veces más volumen en un recipiente aislado. ¿Cuánto aumenta su entropía?',calc:'3[mol]*8.314[J/mol/K]*ln(4)',r:34.6,u:'J/K',pista:'La temperatura no cambia.',sol:r`$3\cdot8,314\cdot\ln4=34,6\ud{J/K}$.`},
{nivel:'carrera',p:'Se mezclan 0,79 moles de nitrógeno y 0,21 de oxígeno a la misma presión y temperatura. ¿Cuánto aumenta la entropía?',calc:'-8.314[J/K]*(0.79*ln(0.79)+0.21*ln(0.21))',r:4.27,u:'J/K',pista:r`$-nR\sum x_i\ln x_i$.`,sol:r`$-8,314\cdot(-0,1862-0,3277)=4,27\ud{J/K}$. Es lo que hay que pagar, como mínimo, para separar el aire.`},
{nivel:'carrera',p:'Un bloque de 1 kg de cobre a 600 K, con c = 387 J/(kg·K), se echa en un lago a 290 K. ¿Cuánto aumenta la entropía total?',calc:'387[J/K]*(ln(290/600)+(600-290)/290)',r:132.3,u:'J/K',pista:'El lago recibe todo el calor sin cambiar su temperatura.',sol:r`Bloque: $387\ln\frac{290}{600}=-281,4$. Lago: $\frac{387\cdot310}{290}=413,7$. Total, $132,3\ud{J/K}$.`}],
errores:[
['Decir que la entropía nunca disminuye en ningún sistema','Disminuye en el agua que se congela. Lo que no baja es la total, con el entorno.'],
['Calcular ΔS con el calor de un proceso irreversible','En una expansión libre el calor es cero y la entropía aumenta. Hace falta un camino reversible.'],
['Llamar desorden a la entropía sin más','Es una imagen útil, pero engaña a veces. Lo que se cuenta es el número de microestados.']],
test:[
['base','¿Qué hace la entropía total en un proceso real?',['Disminuye','Aumenta','Vale cero'],1,'Solo se queda igual en el caso ideal reversible.'],
['base','El mismo calor entra en un cuerpo a 100 K y en otro a 400 K. ¿Cuál gana más entropía?',['El de 100 K','El de 400 K','Los dos ganan la misma cantidad'],0,'Se divide entre la temperatura.'],
['base','Al hacer hielo, el agua pierde entropía. ¿Por qué se permite?',['El hielo no cuenta','El frío no obedece al segundo principio','El entorno gana más'],2,'Cuenta el total.'],
['intermedio','¿Cuánto cambia la entropía de un gas en un ciclo completo?',['Aumenta siempre','Nada','Disminuye si el ciclo da trabajo'],1,'Es una función de estado.'],
['intermedio','¿Qué forma tiene el ciclo de Carnot en un diagrama T-S?',['Una elipse','Un triángulo','Un rectángulo'],2,'Dos isotermas y dos procesos de entropía constante.'],
['intermedio','Un gas aislado se expande hacia el vacío. ¿Qué hace su entropía?',['Aumenta','No cambia, porque no hay calor','Disminuye porque la presión baja'],0,'El proceso es irreversible.'],
['carrera','¿Por qué aparece un logaritmo en la fórmula de Boltzmann?',['Para que las entropías se sumen','Para que la entropía sea siempre pequeña','Porque el calor es logarítmico'],0,'Los microestados de dos sistemas se multiplican.'],
['carrera',r`¿Cuándo vale $\dd U=T\dd S-p\dd V$?`,['Solo en procesos reversibles','Solo en gases ideales','Entre estados de equilibrio próximos'],2,'Contiene solo funciones de estado.'],
['carrera','¿Dónde se destruye más trabajo útil en una central térmica?',['En el condensador, que tira mucho calor','En la caldera','En los cables de salida de la central'],1,'Allí hay un gran salto de temperatura.']],
resumen:[r`$\Delta S=\frac QT$ si la temperatura no cambia. En general, se suma por un camino reversible.`,'La entropía de un sistema aislado no disminuye.',r`Cada entropía creada cuesta un trabajo perdido, $T_0S_{\text{creada}}$.`,r`$S=k\ln\Omega$: cuenta microestados.`],
fuentes:[['OpenStax · Física universitaria, 4.6 Entropía',OS+'4-6-entropia'],['Wikipedia · Entropía',wiki('Entrop%C3%ADa')]]
})

ampliar('F07.10',{
minutos:60,
pregunta:'¿Por qué se funde el hielo si necesita absorber energía, y las cosas tienden a perderla?',
clave:r`Porque no manda solo la energía. A temperatura fija, un sistema busca el mínimo de $U-TS$: poca energía y mucha entropía a la vez. Al subir la temperatura, la entropía pesa más y gana el líquido. Esas combinaciones se llaman **potenciales termodinámicos**, y cada situación tiene el suyo.`,
objetivos:['Elegir el potencial adecuado a cada situación.','Usar la energía de Gibbs para predecir un cambio.','Deducir y aplicar las relaciones de Maxwell.','Obtener propiedades difíciles de medir a partir de otras fáciles.'],
requiere:['F07.09'],
abre:['F07.11','F08.05','Q06.02'],
matematicas:[
{t:'Un balance con temperatura',p:[
r`$\Delta G=\Delta H-T\Delta S$ es una recta en función de $T$. Corta el cero en $T=\frac{\Delta H}{\Delta S}$. A un lado de esa temperatura el cambio ocurre y al otro ocurre el contrario. Hay que vigilar las unidades: $\Delta H$ suele venir en kilojulios y $\Delta S$, en julios por kelvin.`]},
{nivel:'carrera',t:'Transformación de Legendre',p:[
r`Si $\dd U=T\dd S-p\dd V$, la función $F=U-TS$ cumple $\dd F=\dd U-T\dd S-S\dd T=-S\dd T-p\dd V$. Al restar el producto, la variable $S$ se cambia por $T$. No se pierde información. Se elige la que se puede controlar: hay termostatos, pero no «entropiostatos».`]}],
niveles:{
base:[
{t:'Dos tendencias que compiten',p:[
'Las cosas caen y se quedan abajo: tienden a tener poca energía. Los gases se esparcen: tienden a tener mucha entropía. A veces las dos tendencias van juntas, como en una combustión, que desprende calor y produce gases. Otras veces se oponen.',
r`Fundir hielo cuesta energía, así que por ese lado no debería ocurrir. Pero el agua líquida tiene mucha más entropía. ¿Quién gana? Depende de la temperatura. Por debajo de $0\ud{^\circ C}$ gana la energía y hay hielo. Por encima gana la entropía y hay agua. Justo a $0$ empatan y conviven.`]},
{t:'La energía de Gibbs',p:[
r`Para procesos a temperatura y presión fijas, que son casi todos los de una cocina, un laboratorio o un ser vivo, el resultado lo decide una sola cantidad:`,
{f:r`\Delta G=\Delta H-T\,\Delta S`},
{tabla:{cab:[r`$\Delta G$`,'Qué ocurre'],filas:[['Negativo','Puede ocurrir por sí solo'],['Cero','Equilibrio: las dos formas conviven'],['Positivo','No ocurre por sí solo. Ocurre el contrario']]}},
'«Puede ocurrir» no quiere decir que sea rápido. El diamante debería convertirse en grafito a temperatura ambiente, y no lo hace en miles de millones de años. La energía de Gibbs dice hacia dónde, no cuánto tarda.']}],
intermedio:[
{t:'Cuatro potenciales',p:[
{tabla:{cab:['Potencial','Definición','Se usa si se fijan'],filas:[['Energía interna, U',r`$U$`,'Entropía y volumen'],['Entalpía, H',r`$U+pV$`,'Entropía y presión'],['Energía libre de Helmholtz, F',r`$U-TS$`,'Temperatura y volumen'],['Energía libre de Gibbs, G',r`$U+pV-TS$`,'Temperatura y presión']]}},
r`En cada caso el equilibrio está en el **mínimo** del potencial. El descenso de $F$ es el mayor trabajo que se puede sacar a temperatura constante. El de $G$, el mayor trabajo **útil**, sin contar el de empujar la atmósfera, si además la presión no cambia. Es lo que da una pila ([[Q08.03]]).`]},
{t:'Un ejemplo con números',p:[
r`Para un mol de hielo que se funde, $\Delta H=6010\ud{J}$ y $\Delta S=22,0\ud{J/K}$, casi constantes.`,
{figura:grafica({x:[253,293],y:[-500,500],ejeX:'temperatura (K)',ejeY:'ΔG de la fusión (J/mol)',titulo:'Energía de Gibbs de la fusión del hielo según la temperatura',series:[{f:t=>6010*(1-t/273.15)}],marcas:[{x:273.15,y:0}]}),pie:'Por debajo de 273,15 K la fusión tiene ΔG positivo y no ocurre. Por encima, negativo.'},
r`A $263\ud{K}$, $\Delta G=+223\ud{J/mol}$. A $283$, $-217$. El cruce está en $\frac{6010}{22,0}=273\ud{K}$.`]}],
carrera:[
{t:'Diferenciales y derivadas',p:[
{f:r`\begin{aligned}\dd U&=T\dd S-p\dd V&\dd H&=T\dd S+V\dd p\\\dd F&=-S\dd T-p\dd V&\dd G&=-S\dd T+V\dd p\end{aligned}`},
r`De cada una se leen propiedades: $S=-\left(\frac{\partial G}{\partial T}\right)_p$ y $V=\left(\frac{\partial G}{\partial p}\right)_T$. Conocer un potencial en función de sus variables propias es conocerlo todo del sistema. Por eso la física estadística se dedica a calcular $F(T,V)$ ([[F08.05]]).`]},
{t:'Las relaciones de Maxwell',p:[
r`El orden de derivación no importa, $\frac{\partial^2G}{\partial T\partial p}=\frac{\partial^2G}{\partial p\,\partial T}$. Aplicado a los cuatro potenciales:`,
{f:r`\left(\frac{\partial S}{\partial V}\right)_T=\left(\frac{\partial p}{\partial T}\right)_V\qquad\left(\frac{\partial S}{\partial p}\right)_T=-\left(\frac{\partial V}{\partial T}\right)_p`},
{f:r`\left(\frac{\partial T}{\partial V}\right)_S=-\left(\frac{\partial p}{\partial S}\right)_V\qquad\left(\frac{\partial T}{\partial p}\right)_S=\left(\frac{\partial V}{\partial S}\right)_p`},
r`Las dos primeras son las más útiles. A la izquierda está la entropía, que no tiene aparato de medida. A la derecha, derivadas de la ecuación de estado, que se miden con un termómetro y un manómetro.`]},
{t:'Lo que se obtiene',p:[
r`**La energía interna.** De $\dd U=T\dd S-p\dd V$ y la primera relación,`,
{f:r`\left(\frac{\partial U}{\partial V}\right)_T=T\left(\frac{\partial p}{\partial T}\right)_V-p`},
r`En un gas ideal da cero: queda demostrado que su energía solo depende de la temperatura. En uno de Van der Waals da $\frac{a}{V_m^2}$, la atracción entre moléculas.`,
r`**Enfriar comprimiendo o tirando.** De la cuarta, $\left(\frac{\partial T}{\partial p}\right)_S=\frac{TV\beta}{C_p}$. El agua por debajo de $4\ud{^\circ C}$, con $\beta<0$, se enfría al comprimirla. Con otras variables, la misma cuenta explica que una goma se caliente al estirarla y que ciertas sales se enfríen al quitarles un campo magnético. Así se llega a milésimas de kelvin.`,
r`**La radiación.** En un gas de luz, $p=\frac u3$, con $u(T)$ la densidad de energía. La fórmula de arriba da $u=\tfrac13T\frac{\dd u}{\dd T}-\tfrac13u$, cuya solución es $u\propto T^4$. Es la ley de Stefan-Boltzmann, obtenida sin mecánica cuántica.`]},
{t:'Potencial químico',p:[
r`Si la cantidad de sustancia puede cambiar, se añade $\mu\,\dd n$. En una sustancia pura, $\mu=\frac Gn$. La materia pasa de donde $\mu$ es mayor a donde es menor, igual que el calor va de mayor a menor temperatura. Dos fases conviven si sus potenciales químicos son iguales, que es el punto de partida de [[F07.11]] y de casi toda la química física.`]}]},
formulas:[
{n:'Energía de Gibbs',f:r`G=H-TS`,d:'Mínima en el equilibrio a temperatura y presión fijas.'},
{n:'Energía libre de Helmholtz',f:r`F=U-TS`,d:'Mínima en el equilibrio a temperatura y volumen fijos.'},
{n:'Diferencial de Gibbs',f:r`\dd G=-S\,\dd T+V\,\dd p`,d:r`Con materia variable, se añade $\mu\,\dd n$.`},
{n:'Relación de Maxwell con el volumen',f:r`\left(\frac{\partial S}{\partial V}\right)_T=\left(\frac{\partial p}{\partial T}\right)_V`,d:r`Sale de $\dd F$.`},
{n:'Relación de Maxwell con la presión',f:r`\left(\frac{\partial S}{\partial p}\right)_T=-\left(\frac{\partial V}{\partial T}\right)_p`,d:r`Sale de $\dd G$.`}],
ejemplo:{t:'Agua comprimida de golpe',p:[
r`Se comprime agua a $25\ud{^\circ C}$ de $0$ a $100\ud{MPa}$ sin intercambio de calor. ¿Cuánto se calienta? $\beta=2,57\cdot10^{-4}\ud{K^{-1}}$, $c_p=4180\ud{J/(kg\,K)}$ y $\varrho=997\ud{kg/m^3}$.`,
{pasos:[
['Potencial adecuado',r`Se fija la entropía y cambia la presión: la entalpía. Su relación de Maxwell es $\left(\frac{\partial T}{\partial p}\right)_S=\left(\frac{\partial V}{\partial S}\right)_p$.`],
['En magnitudes medibles',r`$\left(\frac{\partial V}{\partial S}\right)_p=\frac{(\partial V/\partial T)_p}{(\partial S/\partial T)_p}=\frac{V\beta}{C_p/T}=\frac{T\beta}{\varrho c_p}$.`],
['Valor',r`$\frac{298\cdot2,57\cdot10^{-4}}{997\cdot4180}=1,84\cdot10^{-8}\ud{K/Pa}$.`],
['Calentamiento',r`$1,84\cdot10^{-8}\cdot10^8=1,8\ud{K}$.`]]}],
fin:['Es una estimación, porque el coeficiente de dilatación cambia con la presión. Un gas se calentaría cientos de grados. El agua del fondo del océano está algo más caliente de lo que estaría en la superficie por esta causa.'],
comprueba:[['298*2.57e-4/(997*4180)*1e8',1.838,''],['6010[J/mol]/(22[J/mol/K])',273.2,'K'],['6010[J]*(1-263/273.15)',223.3,'J'],['6010[J]*(1-283/273.15)',-216.7,'J']]},
ejercicios:[
{nivel:'base',p:'En un proceso, ΔH = −50 kJ y ΔS = −100 J/K. ¿Cuánto vale ΔG a 300 K, en kilojulios?',calc:'-50[kJ]+300[K]*100[J/K]',r:-20,u:'kJ',pista:'Pon las dos cantidades en las mismas unidades.',sol:r`$-50-300\cdot(-0,1)=-20\ud{kJ}$. Puede ocurrir.`},
{nivel:'base',p:'¿A qué temperatura deja de ser posible ese proceso?',calc:'50[kJ]/(100[J/K])',r:500,u:'K',pista:r`$\Delta G=0$.`,sol:r`$T=\frac{50\,000}{100}=500\ud{K}$. Por encima gana el término de la entropía.`},
{nivel:'intermedio',p:'El etanol hierve a 351,4 K con ΔH = 38,6 kJ/mol. ¿Cuánto aumenta la entropía por mol?',calc:'38.6[kJ/mol]/(351.4[K])',r:109.8,u:'J/mol/K',pista:r`En la ebullición, $\Delta G=0$.`,sol:r`$\frac{38\,600}{351,4}=109,8\ud{J/(mol\,K)}$.`},
{nivel:'intermedio',p:'Un mol de gas ideal pasa de 100 a 1000 kPa a 298 K constantes. ¿Cuánto aumenta su energía de Gibbs? En kilojulios.',calc:'8.314[J/K]*298[K]*ln(10)',r:5.7,u:'kJ',pista:r`$\Delta G=\int V\,\dd p$.`,sol:r`$nRT\ln\frac{p_2}{p_1}=8,314\cdot298\cdot2,303=5700\ud{J}=5,70\ud{kJ}$.`},
{nivel:'carrera',p:r`Un kilo de agua a 298 K se comprime 50 MPa a temperatura constante. ¿Cuánto cambia su entropía, con su signo? $\beta=2,57\cdot10^{-4}\ud{K^{-1}}$ y $V=1,003\ud{L}$.`,calc:'-1.003[L]*2.57e-4*50[MPa]/(1[K])',r:-12.9,u:'J/K',pista:r`$\left(\frac{\partial S}{\partial p}\right)_T=-V\beta$.`,sol:r`$-1,003\cdot10^{-3}\cdot2,57\cdot10^{-4}\cdot5\cdot10^7=-12,9\ud{J/K}$.`},
{nivel:'carrera',p:r`¿Cuánto vale $\left(\frac{\partial U}{\partial V}\right)_T$, en kilopascales, en un gas de Van der Waals con $a=0,364\ud{J\,m^3/mol^2}$ y volumen molar de 2 L?`,calc:'0.364[J*m^3]/(2[L])^2',r:91,u:'kPa',pista:r`$\frac{a}{V_m^2}$.`,sol:r`$\frac{0,364}{(0,002)^2}=91\,000\ud{Pa}=91,0\ud{kPa}$.`}],
errores:[
['Pensar que un proceso que absorbe energía no puede ocurrir solo','Si gana suficiente entropía, sí. El hielo se funde en tu mano.'],
['Sumar kilojulios y julios por kelvin','Pasa todo a julios antes de restar.'],
[r`Creer que $\Delta G<0$ significa rápido`,'Indica la dirección. La velocidad depende del camino.']],
test:[
['base','¿Qué indica una energía de Gibbs negativa en un proceso?',['Que es rápido','Que puede ocurrir por sí solo','Que absorbe calor'],1,'A temperatura y presión fijas.'],
['base','¿Por qué se funde el hielo por encima de 0 °C?',['Gana entropía','El líquido tiene menos energía','Porque el hielo pierde masa al calentarse'],0,'A esa temperatura el término TΔS supera a la energía.'],
['base','El diamante es menos estable que el grafito. ¿Por qué no se transforma?',['Es más duro','No es cierto que sea menos estable','El cambio es lentísimo'],2,'La termodinámica no dice cuánto se tarda.'],
['intermedio','¿Qué potencial conviene en un recipiente rígido con termostato?',['La entalpía','La energía de Helmholtz','La energía de Gibbs'],1,'Se fijan temperatura y volumen.'],
['intermedio','¿Qué da el descenso de G en una pila?',['El trabajo eléctrico máximo','El calor que se desprende','El tiempo que tardará en agotarse'],0,'Sin contar el de empujar la atmósfera.'],
['intermedio','Un proceso tiene ΔH y ΔS positivos. ¿Cuándo ocurre?',['Nunca','Siempre','A temperatura alta'],2,'El término TΔS tiene que superar a ΔH.'],
['carrera','¿De dónde salen las relaciones de Maxwell?',['Del orden de las derivadas segundas','De la conservación del calor','De la ecuación de los gases ideales'],0,'Son iguales porque los potenciales son funciones de estado.'],
['carrera',r`¿Qué vale $\left(\frac{\partial G}{\partial p}\right)_T$?`,[r`$-S$`,r`$V$`,r`$T$`],1,r`$\dd G=-S\dd T+V\dd p$.`],
['carrera','¿Qué comparten dos fases en equilibrio?',['La densidad','La entropía por mol','El potencial químico'],2,'Si no, pasaría materia de una a otra.']],
resumen:['Cada situación tiene un potencial que es mínimo en el equilibrio.',r`A temperatura y presión fijas ocurre lo que tiene $\Delta G<0$.`,'Las relaciones de Maxwell cambian entropías por presiones, volúmenes y temperaturas.','La materia va hacia donde el potencial químico es menor.'],
fuentes:[['Wikipedia · Relaciones de Maxwell',wiki('Relaciones_de_Maxwell')],['MIT OpenCourseWare · 8.044, Maxwell Relations','https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/resources/mit8_044s13_notes-max']]
})

ampliar('F07.11',{
minutos:60,
pregunta:'¿Por qué hierve el agua a menos temperatura en la montaña?',
clave:r`Hervir es pasar de una fase a otra, y la temperatura a la que ocurre depende de la presión. Con menos aire encima, el vapor necesita menos empuje para formar burbujas. Los gases reales, a diferencia del ideal, tienen moléculas que ocupan sitio y se atraen, y por eso pueden hacerse líquidos.`,
objetivos:['Leer un diagrama de fases.','Calcular cómo cambia el punto de ebullición con la presión.','Usar la ecuación de Van der Waals y localizar el punto crítico.','Enunciar el tercer principio y sus consecuencias.'],
requiere:['F07.02','F07.10'],
abre:['F08.10','Q04.03','F17.07'],
matematicas:[
{t:'Leer una pendiente',p:[
r`En un diagrama de fases, cada línea separa dos fases, y sobre ella conviven. Una pendiente positiva quiere decir que con más presión hace falta más temperatura para cruzarla. Los tres trazos se juntan en un solo punto.`]},
{nivel:'carrera',t:'Punto de inflexión horizontal',p:[
r`En la isoterma crítica, la curva tiene pendiente nula y además cambia de curvatura en ese punto: $\frac{\partial p}{\partial V}=0$ y $\frac{\partial^2p}{\partial V^2}=0$. Son dos ecuaciones que, junto con la de estado, dan los tres valores críticos.`]}],
niveles:{
base:[
{t:'La presión también decide',p:[
r`En una olla a presión el agua hierve a unos $120\ud{^\circ C}$ y la comida se hace en la mitad de tiempo. En la cima del Everest hierve a unos $70$ y cuesta cocer un huevo. En una jeringa con agua templada y el extremo tapado, basta con tirar del émbolo para que hierva a temperatura ambiente.`,
{figura:grafica({x:[-50,400],y:[-1,6],ejeX:'temperatura (°C)',ejeY:'presión, en potencias de diez de kPa',titulo:'Diagrama de fases del agua',series:[{puntos:Array.from({length:60},(_,i)=>-45+i*45/59).map(t=>[t,Math.log10(.6117*Math.exp(22.46*t/(272.62+t)))]),nombre:'hielo y vapor'},{puntos:Array.from({length:80},(_,i)=>i*373.95/79).map(t=>[t,pvap(t)]),nombre:'líquido y vapor'},{puntos:[[0.01,-.213],[-.8,4],[-9,5],[-20,5.3]],nombre:'hielo y líquido'}],marcas:[{x:.01,y:-.213},{x:373.95,y:4.344}]}),pie:'Los puntos marcan el triple y el crítico. A 100 °C, la línea del vapor pasa por 2, es decir, 100 kPa.'},
r`En el **punto triple** conviven hielo, agua y vapor. En el **punto crítico**, a $374\ud{^\circ C}$ y $22\ud{MPa}$, desaparece la diferencia entre líquido y gas.`]},
{t:'Rarezas del agua',p:[
'La línea entre el hielo y el agua se inclina hacia la izquierda. Al apretar el hielo se funde a menor temperatura, porque ocupa menos sitio como líquido. Es muy raro: casi todas las sustancias hacen lo contrario. El efecto es pequeño, y no basta para explicar por qué patinan los patines. Lo que ayuda es una capa casi líquida que siempre tiene la superficie del hielo y el calor del rozamiento.',
r`El dióxido de carbono no puede ser líquido a presión atmosférica: su punto triple está a $5$ atmósferas. Por eso el hielo seco pasa directamente a gas.`]}],
intermedio:[
{t:'La ecuación de Van der Waals',p:[
r`Un gas real se aparta del ideal por dos causas. Las moléculas ocupan un volumen, $b$ por mol, y se atraen, lo que reduce la presión en $\frac{a}{V_m^2}$:`,
{f:r`\left(p+\frac{a}{V_m^2}\right)(V_m-b)=RT`},
{tabla:{cab:['Gas',r`a (J·m³/mol²)`,r`b (cm³/mol)`],filas:[['Helio','0,0035','24'],['Nitrógeno','0,137','39'],['Dióxido de carbono','0,364','43'],['Agua','0,554','30']]}},
r`El helio, que apenas se atrae, se licúa a $4\ud{K}$. El agua, que se atrae mucho, a $373$. La desviación se mide con el **factor de compresibilidad**, $Z=\frac{pV_m}{RT}$, que vale $1$ en el gas ideal.`]},
{t:'Isotermas de un gas real',p:[
{figura:grafica({x:[.05,.5],y:[0,14],ejeX:'volumen molar (L/mol)',ejeY:'presión (MPa)',titulo:'Isotermas de Van der Waals del dióxido de carbono',series:[{f:v=>vdw(v,340),nombre:'340 K'},{f:v=>vdw(v,303.8),nombre:'303,8 K, crítica'},{f:v=>vdw(v,280),nombre:'280 K'}],marcas:[{x:.1281,y:7.39}]}),pie:'Por debajo de la temperatura crítica la curva hace una ese. En ese tramo el gas real se separa en líquido y vapor.'},
r`Por encima de la **temperatura crítica** no hay presión que licúe un gas. El nitrógeno, con $126\ud{K}$, no se puede licuar a temperatura ambiente, y las botellas llevan gas muy comprimido. El butano, con $425$, va líquido dentro de la bombona.`]}],
carrera:[
{t:'Clausius y Clapeyron',p:[
r`En la línea que separa dos fases, $\mu_1=\mu_2$. Al moverse por ella siguen siendo iguales: $-s_1\dd T+v_1\dd p=-s_2\dd T+v_2\dd p$. Con $\Delta s=\frac LT$:`,
{f:r`\frac{\dd p}{\dd T}=\frac{L}{T\,\Delta v}`},
r`Para la fusión del hielo, $\Delta v<0$ y la pendiente es negativa, $-13,5\ud{MPa/K}$. En la ebullición, si el vapor es ideal y el volumen del líquido es despreciable, se integra:`,
{f:r`\ln\frac{p_2}{p_1}=-\frac{L_m}{R}\left(\frac1{T_2}-\frac1{T_1}\right)`},
r`La presión de vapor crece casi de forma exponencial. Cerca de la temperatura ambiente, un $7\ud{\%}$ por cada grado, lo que hace que un aire más cálido pueda contener bastante más agua.`]},
{t:'El punto crítico',p:[
r`Con las dos condiciones de la isoterma crítica en Van der Waals salen $V_c=3b$, $T_c=\frac{8a}{27Rb}$ y $p_c=\frac{a}{27b^2}$. En unidades de esos valores la ecuación es la misma para todos los gases,`,
{f:r`\left(\tilde p+\frac{3}{\tilde v^2}\right)(3\tilde v-1)=8\tilde T`},
r`Es la **ley de los estados correspondientes**. Predice $Z_c=\frac38=0,375$. En los gases reales sencillos es $0,29$: iguales entre sí, aunque el número no sea ese. La ecuación acierta en la idea y no en el detalle.`,
r`En el tramo en forma de ese, la compresibilidad saldría negativa, lo que es imposible en un sistema estable. Se sustituye por una recta horizontal que deja áreas iguales a los dos lados. Es la **construcción de Maxwell**, y equivale a igualar los potenciales químicos.`]},
{t:'Enfriar con una válvula',p:[
r`Al pasar por una válvula, la entalpía se conserva y la temperatura cambia según`,
{f:r`\mu_{JT}=\left(\frac{\partial T}{\partial p}\right)_H=\frac{V(T\beta-1)}{C_p}`},
r`En el gas ideal, $T\beta=1$ y no cambia. En uno real se enfría si está por debajo de su **temperatura de inversión**. Con Van der Waals a baja presión es $\frac{2a}{Rb}$. El nitrógeno la tiene muy por encima de la temperatura ambiente y se licúa así. El helio, a unos $40\ud{K}$: hay que enfriarlo antes, o se calienta.`]},
{t:'El tercer principio',p:[
{nota:'**Tercer principio** (Nernst). La entropía de un sistema en equilibrio tiende a un valor constante, que no depende de la presión ni del volumen, cuando la temperatura tiende al cero absoluto. En un cristal perfecto se toma como cero.'},
r`Consecuencias: las capacidades caloríficas y el coeficiente de dilatación tienden a cero, y no se puede llegar al cero absoluto con un número finito de pasos. Además da sentido a las entropías **absolutas** de las tablas de química: se suman desde cero con $S=\int_0^T\frac{C_p}{T}\dd T$ y los cambios de fase. Boltzmann lo hace natural: un solo estado, $\Omega=1$, y $S=k\ln1=0$.`]}]},
formulas:[
{n:'Van der Waals',f:r`\left(p+\frac{a}{V_m^2}\right)(V_m-b)=RT`,d:r`$V_m$, volumen molar. $a$ mide la atracción y $b$, el tamaño.`},
{n:'Clausius-Clapeyron',f:r`\frac{\dd p}{\dd T}=\frac{L}{T\,\Delta v}`,d:'Pendiente de la línea entre dos fases.'},
{n:'Presión de vapor',f:r`\ln\frac{p_2}{p_1}=-\frac{L_m}{R}\left(\frac1{T_2}-\frac1{T_1}\right)`,d:r`Vapor ideal y calor latente constante. $L_m$ por mol.`},
{n:'Punto crítico de Van der Waals',f:r`T_c=\frac{8a}{27Rb},\quad p_c=\frac{a}{27b^2}`,d:r`$V_c=3b$.`},
{n:'Coeficiente de Joule-Thomson',f:r`\mu_{JT}=\frac{V(T\beta-1)}{C_p}`,d:'Positivo si el gas se enfría al bajar la presión.'}],
ejemplo:{t:'Cocinar a tres mil metros',p:[
r`A $3000\ud{m}$ de altura la presión es de $70\ud{kPa}$. ¿A qué temperatura hierve el agua? $L_m=40,65\ud{kJ/mol}$. ¿Y en una olla que mantiene $200\ud{kPa}$?`,
{pasos:[
['Referencia',r`$373,15\ud{K}$ a $101,3\ud{kPa}$.`],
['Término con la presión',r`$\frac{R}{L_m}\ln\frac{70}{101,3}=\frac{8,314}{40\,650}\cdot(-0,370)=-7,56\cdot10^{-5}\ud{K^{-1}}$.`],
['Temperatura',r`$\frac1T=\frac{1}{373,15}+7,56\cdot10^{-5}=2,7555\cdot10^{-3}$, luego $T=362,9\ud{K}$, unos $90\ud{^\circ C}$.`],
['En la olla',r`$\ln\frac{200}{101,3}=0,680$ y $\frac1T=2,6799\cdot10^{-3}-1,391\cdot10^{-4}$: $T=393,6\ud{K}$, unos $120\ud{^\circ C}$.`]]}],
fin:['Diez grados menos bastan para que unas lentejas tarden mucho más. La velocidad de las reacciones de la cocción depende mucho de la temperatura.'],
comprueba:[['1/(1/(373.15[K])-8.314[J/mol/K]/(40.65[kJ/mol])*ln(70/101.3))',362.9,'K'],['1/(1/(373.15[K])-8.314[J/mol/K]/(40.65[kJ/mol])*ln(200/101.3))',393.6,'K'],['334[kJ/kg]/(273.15[K]*(0.001-1/917)*1[m^3/kg])',-13.5,'MPa/K'],['8*0.364[J*m^3/mol^2]/(27*8.314[J/mol/K]*42.7e-6[m^3/mol])',303.8,'K'],['0.364[J*m^3/mol^2]/(27*(42.7e-6[m^3/mol])^2)',7.394,'MPa']]},
ejercicios:[
{nivel:'base',p:'Un mol de gas ocupa 0,45 L a 5 MPa y 300 K. ¿Cuánto vale su factor de compresibilidad?',calc:'5[MPa]*0.45[L]/(8.314[J]*300)',r:0.902,u:'',pista:r`$Z=\frac{pV_m}{RT}$.`,sol:r`$\frac{5\cdot10^6\cdot4,5\cdot10^{-4}}{8,314\cdot300}=0,902$. La atracción lo hace más compacto que un gas ideal.`},
{nivel:'base',p:'A 25 °C la presión de vapor del agua es 3,17 kPa. Con una humedad relativa del 60 %, ¿cuál es la presión del vapor en el aire, en kilopascales?',calc:'0.6*3.17[kPa]',r:1.9,u:'kPa',pista:'Multiplica por la humedad en tanto por uno.',sol:r`$0,60\cdot3,17=1,90\ud{kPa}$.`},
{nivel:'intermedio',p:'¿Qué presión da la ecuación de Van der Waals para un mol de CO₂ en 0,5 L a 300 K? a = 0,364 J·m³/mol² y b = 42,7 cm³/mol. En megapascales.',calc:'8.314[J]*300/(0.5[L]-42.7[cm^3])-0.364[J*m^3]/(0.5[L])^2',r:4,u:'MPa',pista:r`$p=\frac{RT}{V_m-b}-\frac{a}{V_m^2}$.`,sol:r`$5,454-1,456=4,00\ud{MPa}$. El gas ideal daría $4,99$.`},
{nivel:'intermedio',p:'¿Cuántos kilopascales sube la presión de vapor del agua por cada grado cerca de 100 °C? L = 2256 kJ/kg y Δv = 1,672 m³/kg.',calc:'2256[kJ/kg]/(373.15[K]*1.672[m^3/kg])*1[K]',r:3.62,u:'kPa',pista:r`$\frac{L}{T\Delta v}$.`,sol:r`$\frac{2\,256\,000}{373,15\cdot1,672}=3620\ud{Pa}=3,62\ud{kPa}$ por grado.`},
{nivel:'carrera',p:'¿Qué temperatura de inversión predice Van der Waals para el helio? a = 0,00346 J·m³/mol² y b = 23,8 cm³/mol.',calc:'2*0.00346[J*m^3/mol^2]/(8.314[J/mol/K]*23.8e-6[m^3/mol])',r:35,u:'K',pista:r`$\frac{2a}{Rb}$.`,sol:r`$\frac{0,00692}{8,314\cdot2,38\cdot10^{-5}}=35,0\ud{K}$, cerca del valor medido.`},
{nivel:'carrera',p:r`Un sólido tiene $C_p=aT^3$ con $a=4,8\cdot10^{-5}\ud{J/(mol\,K^4)}$ a baja temperatura. ¿Cuál es su entropía molar a 10 K, en mJ/(mol·K)?`,calc:'4.8e-5[J/mol/K]*1000/3',r:16,u:'mJ/mol/K',pista:r`$S=\int_0^T aT^2\,\dd T$.`,sol:r`$\frac{aT^3}{3}=\frac{4,8\cdot10^{-5}\cdot1000}{3}=0,016\ud{J/(mol\,K)}=16\ud{mJ/(mol\,K)}$.`}],
errores:[
['Creer que el agua hierve siempre a 100 °C','Solo a una atmósfera. Con cada 300 metros de altura baja más o menos un grado.'],
['Confundir gas y vapor','Se llama vapor a un gas por debajo de su temperatura crítica, que se puede licuar comprimiendo.'],
['Pensar que toda expansión enfría','En una válvula, el helio y el hidrógeno a temperatura ambiente se calientan.']],
test:[
['base','¿Por qué cocina más deprisa una olla a presión?',['Cierra mejor el sabor','El agua hierve a más temperatura','El vapor pesa más que el aire'],1,'Unos 120 grados.'],
['base','¿Qué ocurre en el punto triple?',['Conviven las tres fases','El agua alcanza su mayor densidad','El líquido y el gas no se distinguen'],0,'Lo último ocurre en el punto crítico.'],
['base','¿Por qué no se ve hielo seco derretido?',['Es demasiado frío','El dióxido de carbono no tiene fase líquida nunca','Pasa directamente a gas'],2,'Su punto triple está por encima de una atmósfera.'],
['intermedio',r`¿Qué representa $b$ en la ecuación de Van der Waals?`,['El tamaño de las moléculas','La atracción entre ellas','La energía cinética media'],0,'Es el volumen que no está disponible.'],
['intermedio','¿Por qué el nitrógeno va como gas y no líquido en una botella a temperatura ambiente?',['Pesa muy poco','Las botellas no aguantan la presión necesaria','Está por encima de su temperatura crítica'],2,'Ninguna presión lo licuaría.'],
['intermedio','¿Qué efecto tiene la presión en el punto de fusión del hielo?',['Lo sube','Lo baja','No influye'],1,'El agua líquida ocupa menos.'],
['carrera','¿Qué se iguala en la línea que separa dos fases?',['Las entropías molares','Los potenciales químicos','Los volúmenes molares'],1,'De ahí sale la ecuación de Clausius-Clapeyron.'],
['carrera','¿Qué dice la ley de los estados correspondientes?',['Que los gases se parecen en unidades críticas','Que todos los gases se licúan a la misma temperatura','Que todos los líquidos tienen igual densidad'],0,'La misma curva vale para muchos gases.'],
['carrera','¿Qué consecuencia tiene el tercer principio?',['La energía es cero en el cero absoluto','Todo se vuelve superconductor en el cero absoluto','No se alcanza el cero absoluto en pasos finitos'],2,'Cada paso enfría menos que el anterior.']],
resumen:['La temperatura de un cambio de fase depende de la presión.','Un gas real tiene moléculas con tamaño que se atraen.','Por encima de la temperatura crítica, un gas no se licúa.','La entropía tiende a un valor constante en el cero absoluto, que no se puede alcanzar.'],
fuentes:[['OpenStax · Física universitaria, 2.1 Modelo molecular de un gas ideal',OS+'2-1-modelo-molecular-de-un-gas-ideal'],['Wikipedia · Ecuación de Van der Waals',wiki('Ecuaci%C3%B3n_de_Van_der_Waals')],['Wikipedia · Relación de Clausius-Clapeyron',wiki('Relaci%C3%B3n_de_Clausius-Clapeyron')],['Wikipedia · Tercer principio de la termodinámica',wiki('Tercer_principio_de_la_termodin%C3%A1mica')]]
})
