// Bloque F01 · Magnitudes y medida
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-1/pages/'
const NIST='https://itl.nist.gov/div898/handbook/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t
const SI=['Centro Español de Metrología · El Sistema Internacional de Unidades, 9.ª edición (PDF)','https://www.cem.es/sites/default/files/documentos/2022-08/30362_elsistemainternacionaldeunidades_web_0.pdf']
const GUM=['BIPM · JCGM 100:2008, Guía para expresar la incertidumbre de medida (inglés)','https://www.bipm.org/en/doi/10.59161/jcgm100-2008e']

ampliar('F01.01',{
minutos:45,
pregunta:'¿Se puede medir la belleza? ¿Y la temperatura? ¿Qué las diferencia?',
clave:r`Una **magnitud física** es algo que se puede medir, es decir, comparar con una unidad. Su valor siempre es un número por una unidad: $5\ud{m}$. El Sistema Internacional construye todas las unidades a partir de siete, y las demás salen de multiplicarlas y dividirlas.`,
objetivos:['Distinguir una magnitud, su valor y su unidad.','Nombrar las siete unidades básicas del SI y usar los prefijos.','Expresar una unidad derivada en unidades básicas.','Escribir los valores y sus unidades según las normas.'],
requiere:[],
abre:['F01.02','F01.03','F01.10'],
matematicas:[
{t:'Potencias de diez',p:[
r`Los prefijos son potencias de diez. $10^3$ es 1000 y $10^{-3}$ es una milésima, $1/1000$. Al multiplicar potencias se suman los exponentes, $10^3\cdot10^2=10^5$, y al dividir se restan, $10^3/10^5=10^{-2}$.`]},
{nivel:'intermedio',t:'Operar con unidades como si fueran letras',p:[
r`Las unidades se multiplican, se dividen y se simplifican igual que las letras en álgebra. Por ejemplo, $\frac{6\ud{m}}{2\ud{m/s}}=3\,\frac{\mathrm{m\cdot s}}{\mathrm m}=3\ud{s}$. Si al final no queda la unidad que esperabas, la cuenta está mal planteada.`]}],
niveles:{
base:[
{t:'Medir es comparar',p:[
'La belleza de un cuadro no es una magnitud física, porque no hay un patrón con el que todo el mundo obtenga el mismo resultado. La longitud del marco sí lo es. Se coge una regla y se cuenta cuántas veces cabe la unidad.',
r`Un valor tiene dos partes que no se pueden separar: $L=1,20\ud{m}$. Decir «mide 1,20» no significa nada. Si cambias de unidad cambia el número, pero la longitud es la misma: $1,20\ud{m}=120\ud{cm}$. Cuanto más pequeña es la unidad, más grande es el número.`,
'Durante siglos cada ciudad tuvo su vara y su libra. Comerciar exigía tablas de equivalencias y abría la puerta a los fraudes. El sistema métrico nació en Francia a finales del siglo XVIII para tener unidades iguales «para todos los tiempos y para todos los pueblos».']},
{t:'Las siete unidades básicas',p:[
{tabla:{cab:['Magnitud','Unidad','Símbolo','Para hacerse una idea'],filas:[
['Longitud','metro','m','Un paso largo'],['Masa','kilogramo','kg','Un litro de agua'],['Tiempo','segundo','s','Un latido en reposo dura algo menos'],
['Corriente eléctrica','amperio','A','Un cargador rápido de móvil da unos pocos'],['Temperatura','kelvin','K',r`El agua se congela a $273,15\ud{K}$`],
['Cantidad de sustancia','mol','mol','18 gramos de agua'],['Intensidad luminosa','candela','cd','La luz de una vela, más o menos']]}},
'La masa tiene una rareza histórica: su unidad básica, el kilogramo, ya lleva prefijo. El gramo es la milésima parte.',
{tabla:{cab:['Prefijo','Símbolo','Factor','Ejemplo'],filas:[
['giga','G',r`$10^9$`,'central de 1 GW'],['mega','M',r`$10^6$`,'radio FM, 100 MHz'],['kilo','k',r`$10^3$`,'1 km'],['centi','c',r`$10^{-2}$`,'1 cm'],
['mili','m',r`$10^{-3}$`,'1 mm'],['micro','μ',r`$10^{-6}$`,'una bacteria, 1 μm'],['nano','n',r`$10^{-9}$`,'una molécula de azúcar, 1 nm']]}},
'Las mayúsculas importan. 1 mW es la potencia de un puntero láser y 1 MW, la de una locomotora.']}],
intermedio:[
{t:'Unidades derivadas',p:[
'Las demás unidades son productos de potencias de las básicas. Algunas tienen nombre propio para no escribir tanto:',
{tabla:{cab:['Magnitud','Unidad','En otras unidades','En unidades básicas'],filas:[
['Fuerza','newton, N',r`$\mathrm{kg\cdot m/s^2}$`,r`$\mathrm{kg\,m\,s^{-2}}$`],['Presión','pascal, Pa',r`$\mathrm{N/m^2}$`,r`$\mathrm{kg\,m^{-1}\,s^{-2}}$`],
['Energía','julio, J',r`$\mathrm{N\cdot m}$`,r`$\mathrm{kg\,m^2\,s^{-2}}$`],['Potencia','vatio, W',r`$\mathrm{J/s}$`,r`$\mathrm{kg\,m^2\,s^{-3}}$`],['Tensión eléctrica','voltio, V',r`$\mathrm{W/A}$`,r`$\mathrm{kg\,m^2\,s^{-3}\,A^{-1}}$`]]}},
r`El sistema es **coherente**: si metes todos los datos en unidades SI sin prefijos, el resultado sale en la unidad SI que toca, sin factores raros. Por eso conviene pasar todo a metros, kilogramos y segundos antes de sustituir.`,
r`Una misma unidad puede servir para magnitudes distintas. El momento de una fuerza se mide en $\mathrm{N\cdot m}$ y la energía también, pero al primero nunca se le llama julio. La unidad no basta para saber de qué se habla.`]},
{t:'Cómo se escriben',p:[
{lista:['El número y la unidad se separan con un espacio: 25 kg, 20 °C, 15 %. La excepción son los ángulos: 30°.','Los símbolos no llevan punto ni plural: 5 kg, no «5 kgs.».',
'Los símbolos van en letra redonda y las magnitudes, en cursiva. En $m=3\\ud{m}$ la primera es una masa y la segunda, metros.','Los símbolos que vienen de una persona llevan mayúscula (N, Pa, K). El nombre completo, minúscula: newton, pascal, kelvin.',
'El kelvin no lleva grado: 300 K, no «300 °K».']},
r`Una división con varias unidades necesita paréntesis o exponentes: $\mathrm{W/(m^2\,K)}$ o $\mathrm{W\,m^{-2}\,K^{-1}}$. Escribir W/m²/K es ambiguo.`,
r`Algunas unidades ajenas al SI están admitidas junto a él, como el minuto, la hora, el litro, la tonelada o el electronvoltio. Hay que convertirlas antes de usarlas en una fórmula.`]}],
carrera:[
{t:'Radianes, estereorradianes y otras cantidades sin dimensión',p:[
r`Un ángulo en radianes es el cociente entre arco y radio, $\theta=s/r$. Es una longitud entre una longitud, así que no tiene dimensión y $1\ud{rad}=1$. Por eso el radián aparece y desaparece en las cuentas: en $v=\omega R$ se multiplica rad/s por metros y salen m/s.`,
r`El **ángulo sólido** hace lo mismo en tres dimensiones: $\Omega=A/r^2$, donde $A$ es el área que se abarca sobre una esfera de radio $r$. Se mide en estereorradianes. La esfera entera abarca $4\pi\ud{sr}$. Un detector pequeño de área $A$, colocado de frente a una distancia $r$ de una fuente que emite por igual en todas direcciones, recoge la fracción`,
{f:r`\frac{\Omega}{4\pi}\approx\frac{A}{4\pi r^2}\qquad(A\ll r^2)`},
r`Hay que vigilar los hercios. $1\ud{Hz}=1\ud{s^{-1}}$ y $1\ud{rad/s}$ también es $1\ud{s^{-1}}$ en unidades básicas, pero una frecuencia de 50 Hz equivale a $\omega=2\pi\cdot50=314\ud{rad/s}$. Las dimensiones no avisan de ese $2\pi$.`]},
{t:'Hay más de un sistema posible',p:[
r`Que haya siete unidades básicas es una elección práctica, no una ley de la naturaleza. El sistema **CGS** parte del centímetro, el gramo y el segundo. Su unidad de fuerza es la dina, $1\ud{dyn}=10^{-5}\ud{N}$, y la de energía, el ergio, $1\ud{erg}=10^{-7}\ud{J}$. Sigue vivo en astrofísica.`,
r`En la versión gaussiana del CGS la carga eléctrica no tiene unidad básica propia: se define para que la ley de Coulomb sea $F=q_1q_2/r^2$. Las propias ecuaciones del electromagnetismo cambian de forma. Antes de copiar una fórmula de un libro hay que mirar en qué sistema está escrita.`,
r`En física de partículas se va más lejos y se toma $c=\hbar=1$. Entonces longitud y tiempo comparten unidad, y masa y energía también. Para volver al SI se insertan las potencias de $c$ y $\hbar$ que cuadren las dimensiones. Esa técnica se explica en [[F01.03]].`,
r`También conviene separar las magnitudes **extensivas**, que se suman al juntar dos sistemas (masa, volumen, energía), de las **intensivas**, que no (temperatura, presión, densidad). El cociente de dos extensivas es intensivo: $\varrho=m/V$.`]}]},
formulas:[
{n:'Valor de una magnitud',f:r`Q=\{Q\}\,[Q]`,d:r`$\{Q\}$ es el número y $[Q]$, la unidad. El producto no cambia al cambiar de unidad.`},
{n:'Densidad',f:r`\varrho=\frac mV`,d:r`En $\mathrm{kg/m^3}$. $1\ud{g/cm^3}=1000\ud{kg/m^3}$.`},
{n:'Newton en unidades básicas',f:r`1\ud{N}=1\ud{kg\,m\,s^{-2}}`,d:r`Sale de $F=ma$. Las demás unidades mecánicas se obtienen de esta.`},
{n:'Ángulo sólido',f:r`\Omega=\frac{A}{r^2}`,d:r`En estereorradianes. $A$ es el área sobre una esfera de radio $r$ con centro en el vértice.`}],
ejemplo:{t:'¿De qué está hecho este cilindro?',p:[
r`Un cilindro metálico amarillento mide $2,00\ud{cm}$ de diámetro y $5,00\ud{cm}$ de altura. En la balanza marca $134,0\ud{g}$. Averigua si es oro ($19\,300\ud{kg/m^3}$), latón (entre 8400 y $8700\ud{kg/m^3}$) o aluminio ($2700\ud{kg/m^3}$).`,
{pasos:[
['Datos en unidades SI',r`Radio, $1,00\ud{cm}=0,0100\ud{m}$. Altura, $0,0500\ud{m}$. Masa, $0,1340\ud{kg}$.`],
['Volumen',r`$V=\pi R^2h=\pi\cdot(0,0100)^2\cdot0,0500=1,571\cdot10^{-5}\ud{m^3}$, que son $15,71\ud{cm^3}$.`],
['Densidad',r`$\varrho=\dfrac{0,1340}{1,571\cdot10^{-5}}=8530\ud{kg/m^3}$.`],
['Comparación','Cae dentro del intervalo del latón. El oro pesaría más del doble.']]}],
fin:[r`Comprobación en otras unidades: $134,0/15,71=8,53\ud{g/cm^3}$. Es lo mismo. La densidad es intensiva, así que serviría igual un trozo del cilindro.`],
comprueba:[['pi*(1[cm])^2*5[cm]',15.71,'cm^3'],['134[g]/(pi*(1[cm])^2*5[cm])',8530,'kg/m^3']]},
ejercicios:[
{nivel:'base',p:'Una piedra de 540 g hace subir el agua de una probeta 200 cm³. ¿Cuál es su densidad?',calc:'540[g]/(200[cm^3])',r:2.7,u:'g/cm^3',pista:'El agua que sube ocupa lo mismo que la piedra.',sol:r`$\varrho=540/200=2,7\ud{g/cm^3}$, típica del granito.`},
{nivel:'base',p:'Un gotero debe pasar 1,5 L de suero en 8 horas. ¿Cuántos mililitros caen por minuto?',calc:'1.5[L]/(8[h])',r:3.13,u:'mL/min',pista:'Pasa los litros a mililitros y las horas a minutos.',sol:r`$1500\ud{mL}$ entre $480\ud{min}$ son $3,13\ud{mL/min}$.`},
{nivel:'intermedio',p:'¿Qué fuerza hace falta para dar a un coche de 1,2 toneladas una aceleración de 2,5 m/s²? Da la respuesta en kilonewtons.',calc:'1.2[t]*2.5[m/s^2]',r:3,u:'kN',pista:'Una tonelada son 1000 kg.',sol:r`$F=1200\cdot2,5=3000\ud{N}=3\ud{kN}$.`},
{nivel:'intermedio',p:'Una persona de 60 kg está de pie sobre un solo zapato, que apoya 150 cm². ¿Qué presión ejerce, en kilopascales?',calc:'60[kg]*g/(150[cm^2])',r:39.2,u:'kPa',pista:r`$150\ud{cm^2}=0,0150\ud{m^2}$.`,sol:r`Peso, $60\cdot9,81=589\ud{N}$. $P=589/0,0150=39\,240\ud{Pa}=39,2\ud{kPa}$.`},
{nivel:'carrera',p:r`Una tabla antigua en CGS da la viscosidad del agua a 25 °C como $0,0089\ud{g/(cm\,s)}$. ¿Cuánto es en mPa·s?`,calc:'0.0089[g/cm/s]',r:0.89,u:'mPa*s',pista:r`$1\ud{Pa\,s}=1\ud{kg/(m\,s)}$. Cambia gramos y centímetros.`,sol:r`$1\ud{g/(cm\,s)}=10^{-3}\ud{kg}/(10^{-2}\ud{m\,s})=0,1\ud{Pa\,s}$. $0,0089\cdot0,1=8,9\cdot10^{-4}\ud{Pa\,s}=0,89\ud{mPa\,s}$.`},
{nivel:'carrera',p:'Un detector de 50 cm² está de frente a una fuente radiactiva puntual, a 40 cm. La fuente emite por igual en todas direcciones. ¿Qué porcentaje de lo emitido le llega?',calc:'50[cm^2]/(4*pi*(40[cm])^2)',r:0.249,u:'%',pista:'Compara el área del detector con la de una esfera de 40 cm de radio.',sol:r`$\Omega=50/40^2=0,0313\ud{sr}$. La fracción es $0,0313/4\pi=0,00249$, es decir, $0,249\ud{\%}$.`}],
errores:[
['Dejar el número sin unidad','Un resultado de «12» no se puede comprobar ni usar. En 1999 la sonda Mars Climate Orbiter se perdió porque un programa daba el impulso en libras-fuerza segundo (lbf·s) y otro lo leía en newtons segundo (N·s).'],
['Confundir masa y peso',r`El kilogramo mide masa. El peso es una fuerza y va en newtons: 1 kg pesa $9,81\ud{N}$ en la Tierra.`],
['Creer que la misma unidad implica la misma magnitud',r`$\mathrm{N\cdot m}$ vale para el momento de una fuerza y para la energía. Son cosas distintas.`]],
test:[
['base','¿Cuál de estas es una unidad básica del SI?',['El newton','El kilogramo','El litro'],1,'El newton es derivada y el litro no pertenece al SI, aunque se admite su uso.'],
['base','¿Cuántos metros son 1 nm?',[r`$10^{-9}\ud{m}$`,r`$10^{-6}\ud{m}$`,r`$10^{9}\ud{m}$`],0,'Nano es una milmillonésima.'],
['base','Mides una mesa en centímetros en lugar de en metros. ¿Qué cambia?',['La longitud de la mesa','Nada en absoluto','El número que obtienes'],2,'El número es cien veces mayor y la unidad, cien veces menor. La longitud es la misma.'],
['intermedio','¿A qué equivale un pascal en unidades básicas?',[r`$\mathrm{kg\,m^2\,s^{-2}}$`,r`$\mathrm{kg\,m\,s^{-2}}$`,r`$\mathrm{kg\,m^{-1}\,s^{-2}}$`],2,r`$\mathrm{N/m^2}=\mathrm{kg\,m\,s^{-2}/m^2}$.`],
['intermedio','¿Cuál está bien escrito?',['25 Kgs.','25 kg','25kg.'],1,'Espacio, minúscula, sin plural y sin punto.'],
['intermedio','¿Qué significa que el SI sea coherente?',['Que las unidades derivadas salen sin factores numéricos','Que todos los países lo usan por ley','Que sus unidades no cambian nunca'],0,r`$1\ud{N}$ es exactamente $1\ud{kg}$ por $1\ud{m/s^2}$, sin ningún factor añadido.`],
['carrera','¿Cuánto vale el ángulo sólido de media esfera?',[r`$4\pi\ud{sr}$`,r`$\pi\ud{sr}$`,r`$2\pi\ud{sr}$`],2,r`La esfera completa son $4\pi$.`],
['carrera','¿Cuál de estas magnitudes es intensiva?',['La temperatura','La energía interna','El volumen'],0,'Al juntar dos vasos de agua a 20 °C no se obtiene agua a 40 °C.'],
['carrera',r`Una señal tiene 50 Hz. ¿Cuál es su frecuencia angular?`,[r`$50\ud{rad/s}$`,r`$314\ud{rad/s}$`,r`$8\ud{rad/s}$`],1,r`$\omega=2\pi f$.`]],
resumen:['Un valor es un número por una unidad, y no se pueden separar.','El SI tiene siete unidades básicas. Las demás son productos de sus potencias.',r`Con todos los datos en SI y sin prefijos, el resultado sale en SI.`,'El número de unidades básicas es un convenio. Hay otros sistemas, como el CGS.'],
fuentes:[['OpenStax · Física universitaria, 1.2 Unidades y estándares',OS+'1-2-unidades-y-estandares'],SI,['Wikipedia · Sistema Internacional de Unidades',wiki('Sistema_Internacional_de_Unidades')],['Wikipedia · Mars Climate Orbiter',wiki('Mars_Climate_Orbiter')]]
})

ampliar('F01.02',{
minutos:50,
pregunta:'¿Cuántas veces latirá tu corazón a lo largo de tu vida?',
clave:r`Cambiar de unidad es **multiplicar por 1** escrito de otra forma, como $\frac{1\ud{km}}{1000\ud{m}}$. Con la notación científica y los órdenes de magnitud puedes estimar casi cualquier cosa y detectar un resultado absurdo antes de darlo por bueno.`,
objetivos:['Cambiar de unidades con factores de conversión, también en áreas, volúmenes y cocientes.','Escribir y operar números en notación científica.','Hallar el orden de magnitud de una cantidad.','Hacer una estimación de Fermi y valorar lo buena que es.'],
requiere:['F01.01'],
abre:['F01.03','F01.04','F02.02'],
matematicas:[
{t:'Notación científica',p:[
r`Un número se escribe como un factor entre 1 y 10 por una potencia de diez: $384\,000=3,84\cdot10^5$ y $0,00056=5,6\cdot10^{-4}$. El exponente cuenta los lugares que se mueve la coma. Es positivo para números grandes y negativo para los pequeños.`,
r`Al multiplicar se operan los factores por un lado y las potencias por otro: $(3\cdot10^5)\cdot(2\cdot10^{-2})=6\cdot10^3$. Para sumar hay que igualar antes los exponentes: $3\cdot10^4+2\cdot10^3=3,2\cdot10^4$.`]},
{nivel:'carrera',t:'Logaritmo decimal',p:[
r`$\log x$ es el exponente al que hay que elevar 10 para obtener $x$. Así, $\log1000=3$ y $\log0,01=-2$. Convierte productos en sumas, $\log(ab)=\log a+\log b$, y por eso sirve para comparar cantidades muy distintas.`]}],
niveles:{
base:[
{t:'Multiplicar por uno',p:[
r`Como $1\ud{km}=1000\ud{m}$, la fracción $\frac{1000\ud{m}}{1\ud{km}}$ vale 1. Multiplicar por ella no altera la cantidad, solo la unidad:`,
{f:r`2,5\ud{km}\cdot\frac{1000\ud{m}}{1\ud{km}}=2500\ud{m}`},
'La unidad que quieres quitar va en el lado contrario de la fracción, para que se tache. Si no se tacha, has puesto el factor del revés.',
'Los factores se encadenan. De kilómetros por hora a metros por segundo hacen falta dos:',
{f:r`90\,\frac{\mathrm{km}}{\mathrm h}\cdot\frac{1000\ud{m}}{1\ud{km}}\cdot\frac{1\ud{h}}{3600\ud{s}}=25\ud{m/s}`}]},
{t:'Órdenes de magnitud',p:[
r`El **orden de magnitud** es la potencia de diez más próxima. Una persona mide del orden de $10^0\ud{m}$; una ciudad, $10^4\ud{m}$; la Tierra, $10^7\ud{m}$ de diámetro. Decir que dos cosas difieren en tres órdenes de magnitud es decir que una es unas mil veces mayor.`,
{tabla:{cab:['Objeto','Tamaño en metros'],filas:[['Protón',r`$10^{-15}$`],['Átomo',r`$10^{-10}$`],['Bacteria',r`$10^{-6}$`],['Grano de arena',r`$10^{-3}$`],['Persona',r`$10^{0}$`],['Everest',r`$10^{4}$`],['Diámetro del Sol',r`$10^{9}$`],['Distancia al Sol',r`$10^{11}$`],['La Vía Láctea',r`$10^{21}$`]]}},
r`Entre un átomo y una persona hay diez órdenes de magnitud. Entre una persona y la distancia al Sol, once.`]}],
intermedio:[
{t:'Áreas, volúmenes y cocientes',p:[
r`Aquí falla mucha gente. Si $1\ud{m}=100\ud{cm}$, entonces $1\ud{m^2}=(100\ud{cm})^2=10\,000\ud{cm^2}$ y $1\ud{m^3}=10^6\ud{cm^3}$. El exponente de la unidad también afecta al factor.`,
{lista:[r`$1\ud{L}=1\ud{dm^3}=10^{-3}\ud{m^3}$, y $1\ud{mL}=1\ud{cm^3}$.`,r`$1\ud{g/cm^3}=\frac{10^{-3}\ud{kg}}{10^{-6}\ud{m^3}}=1000\ud{kg/m^3}$.`,r`Un litro de lluvia por metro cuadrado es una capa de $10^{-3}\ud{m^3}/\mathrm{m^2}=1\ud{mm}$. Por eso la lluvia se da en milímetros.`]},
r`Con las temperaturas hay que distinguir dos casos. Para un **valor**, $T/\mathrm K=t/\mathrm{^\circ C}+273,15$. Para una **diferencia**, un grado Celsius y un kelvin son iguales y no se suma nada: subir de 20 a 25 °C es subir 5 K.`]},
{t:'Hallar el orden de magnitud sin dudas',p:[
r`Con el número en notación científica, $a\cdot10^n$, se mira si $a$ queda más cerca de 1 o de 10. La frontera no es 5. En una escala de potencias, el punto medio entre 1 y 10 es $\sqrt{10}\approx3,16$. Por tanto:`,
{lista:[r`Si $a<3,16$, el orden es $10^n$. Por ejemplo, $2,5\cdot10^2$ es del orden de $10^2$.`,r`Si $a>3,16$, el orden es $10^{n+1}$. Por ejemplo, $8\cdot10^2$ es del orden de $10^3$.`]},
'Antes de usar la calculadora conviene hacer la cuenta con números redondos. Si luego la pantalla enseña algo mil veces mayor, seguramente has cambiado mal un prefijo.']}],
carrera:[
{t:'Estimaciones de Fermi',p:[
'Enrico Fermi pedía a sus alumnos calcular cuántos afinadores de piano hay en Chicago sin consultar nada. La idea es partir una pregunta imposible en factores que sí puedes acotar.',
{lista:['Escribe el resultado como un producto de pocos factores.','Acota cada uno por arriba y por abajo.',r`Si no tienes ni idea, usa la **media geométrica** de las cotas, $\sqrt{x_{\min}\,x_{\max}}$. Entre 1 y 100, la estimación es 10 y no 50.`,'Redondea sin miedo a una cifra. El objetivo es acertar la potencia de diez.']},
r`¿Por qué funciona? Los errores de unos factores tienden a compensar los de otros. Si cada uno de $n$ factores independientes tiene una incertidumbre típica de un factor $f$, el producto la tiene de $f^{\sqrt n}$ y no de $f^n$. Con cuatro factores conocidos «dentro de un factor 2», el resultado queda dentro de un factor $2^2=4$.`]},
{t:'Escalas logarítmicas',p:[
r`Cuando una cantidad recorre muchos órdenes de magnitud se representa su logaritmo. Un paso en la escala significa multiplicar, no sumar.`,
{tabla:{cab:['Escala','Definición','Un paso de +1 significa'],filas:[['pH',r`$-\log a_{\mathrm H^+}$`,'10 veces menos actividad de iones hidrógeno'],['Magnitud de momento (sismos)',r`$\tfrac23\log\frac{M_0}{\mathrm{N\,m}}-6,07$`,r`$10^{1,5}\approx32$ veces más momento sísmico`],['Decibelio',r`$10\log\frac{I}{I_0}$`,r`$10^{0,1}\approx1,26$ veces más intensidad`]]}},
r`Fíjate en que dentro del logaritmo siempre hay un cociente sin unidades. $\log(5\ud{m})$ no tiene sentido; $\log(5\ud{m}/1\ud{m})$, sí.`]},
{t:'Una molécula medida con una cucharilla',p:[
r`Hacia 1770 Benjamin Franklin vertió una cucharilla de aceite en un estanque y vio cómo calmaba el agua en una superficie de medio acre, unos dos mil metros cuadrados, y dejaba de extenderse. Más de un siglo después, Rayleigh y Agnes Pockels entendieron que la capa tenía el grosor de una sola molécula.`,
r`Si se reparte un volumen $V$ en un área $A$, el grosor es $d=V/A$. Una cuenta de primaria da el tamaño de una molécula, unos pocos nanómetros. Es el ejercicio 6.`]}]},
formulas:[
{n:'Factor de conversión',f:r`x\,[u_1]\cdot\frac{k\,[u_2]}{1\,[u_1]}=kx\,[u_2]`,d:r`Vale cuando $1\,[u_1]=k\,[u_2]$. La fracción es igual a 1.`},
{n:'Potencias de unidades',f:r`1\ud{m^n}=\left(10^2\ud{cm}\right)^n=10^{2n}\ud{cm^n}`,d:'El factor se eleva al mismo exponente que la unidad.'},
{n:'Orden de magnitud',f:r`a\cdot10^n\sim\begin{cases}10^n&a<\sqrt{10}\\10^{n+1}&a>\sqrt{10}\end{cases}`,d:r`Con $1\le a<10$.`},
{n:'Estimación entre dos cotas',f:r`x\approx\sqrt{x_{\min}\,x_{\max}}`,d:'Media geométrica. Útil cuando solo se conocen límites muy separados.'}],
ejemplo:{t:'Los latidos de una vida',p:[
'Estima cuántas veces late un corazón humano en 80 años y cuánta sangre bombea.',
{pasos:[
['Factores',r`Unos 70 latidos por minuto, 80 años y unos $70\ud{mL}$ de sangre por latido.`],
['Tiempo en minutos',r`$80\cdot365\cdot24\cdot60\approx4,2\cdot10^7\ud{min}$.`],
['Latidos',r`$70\cdot4,2\cdot10^7\approx2,9\cdot10^9$. Unos tres mil millones.`],
['Volumen',r`$2,9\cdot10^9\cdot70\cdot10^{-6}\ud{m^3}\approx2\cdot10^5\ud{m^3}$. Son unas 80 piscinas olímpicas de $2500\ud{m^3}$.`],
['Fiabilidad','El pulso cambia con la actividad y la edad, pero no por diez. El orden de magnitud es seguro. La segunda cifra, no.']]}],
fin:['Con la calculadora salen 2 945 376 000 latidos. Escribir todas esas cifras sería engañoso: el dato de 70 latidos por minuto no da para tanto.'],
comprueba:[['80*365.25[d]',4.2e7,'min'],['70/1[min]*80*365.25[d]',2.945e9,''],['70/1[min]*80*365.25[d]*70[mL]',206000,'m^3']]},
ejercicios:[
{nivel:'base',p:'Un ciclista baja un puerto a 72 km/h. ¿Cuántos metros recorre cada segundo?',calc:'72[km/h]',r:20,u:'m/s',pista:'Multiplica por 1000 m/km y divide entre 3600 s/h.',sol:r`$72\cdot1000/3600=20\ud{m/s}$.`},
{nivel:'base',p:'Un pelo tiene un grosor de 0,000 045 m. ¿Cuántos micrómetros son?',calc:'0.000045[m]',r:45,u:'μm',pista:r`$1\ud{\mu m}=10^{-6}\ud{m}$.`,sol:r`$4,5\cdot10^{-5}\ud{m}=45\cdot10^{-6}\ud{m}=45\ud{\mu m}$.`},
{nivel:'intermedio',p:'La densidad media de la Tierra es 5,51 g/cm³. ¿Cuánto es en kg/m³?',calc:'5.51[g/cm^3]',r:5510,u:'kg/m^3',pista:r`$1\ud{m^3}=10^6\ud{cm^3}$.`,sol:r`$5,51\cdot10^{-3}\ud{kg}/10^{-6}\ud{m^3}=5510\ud{kg/m^3}$.`},
{nivel:'intermedio',p:'Una bomba de riego da 2 m³ por hora. ¿Cuántos litros por minuto son?',calc:'2[m^3/h]',r:33.3,u:'L/min',pista:'Un metro cúbico son 1000 litros.',sol:r`$2000\ud{L}$ entre $60\ud{min}$: $33,3\ud{L/min}$.`},
{nivel:'carrera',p:r`Un átomo mide unos $0,1\ud{nm}$ y el Sol, $1,39\cdot10^9\ud{m}$ de diámetro. ¿Cuántos órdenes de magnitud los separan? Da el logaritmo decimal del cociente con un decimal.`,calc:'ln(1.39e9[m]/(0.1[nm]))/ln(10)',r:19.1,u:'',pista:r`Divide los dos tamaños en metros y toma $\log$.`,sol:r`$1,39\cdot10^9/10^{-10}=1,39\cdot10^{19}$. $\log(1,39\cdot10^{19})=19+0,14=19,1$.`},
{nivel:'carrera',p:r`Franklin extendió unos $5\ud{mL}$ de aceite sobre unos $2000\ud{m^2}$ de estanque. ¿Qué grosor tenía la capa, en nanómetros?`,calc:'5[mL]/(2000[m^2])',r:2.5,u:'nm',pista:r`El volumen es área por grosor. $1\ud{mL}=10^{-6}\ud{m^3}$.`,sol:r`$d=5\cdot10^{-6}/2000=2,5\cdot10^{-9}\ud{m}=2,5\ud{nm}$. Es la longitud de una molécula de aceite.`}],
errores:[
['Usar el factor lineal con áreas y volúmenes',r`$1\ud{m^2}$ no son $100\ud{cm^2}$, sino $10\,000$. El factor se eleva al cuadrado o al cubo.`],
['Sumar 273 a una diferencia de temperaturas','Un aumento de 10 °C es un aumento de 10 K. El 273,15 solo se suma al convertir una lectura del termómetro.'],
['Dar todas las cifras de una estimación','Si los datos son aproximados, el resultado también. Una o dos cifras bastan.']],
test:[
['base',r`¿Cómo se escribe $0,0032$ en notación científica?`,[r`$3,2\cdot10^{-3}$`,r`$32\cdot10^{-4}$`,r`$3,2\cdot10^{3}$`],0,'El factor debe estar entre 1 y 10. La coma se mueve tres lugares a la derecha.'],
['base','Quieres pasar minutos a horas. ¿Por qué fracción multiplicas?',[r`$\frac{60\ud{min}}{1\ud{h}}$`,r`$\frac{1\ud{h}}{100\ud{min}}$`,r`$\frac{1\ud{h}}{60\ud{min}}$`],2,'Los minutos deben quedar abajo para tacharse.'],
['base','Una cosa es dos órdenes de magnitud mayor que otra. ¿Cuántas veces mayor es, más o menos?',['2','100','20'],1,r`$10^2$.`],
['intermedio',r`¿Cuántos $\mathrm{mm^3}$ hay en $1\ud{cm^3}$?`,['10','1000','100'],1,r`$(10\ud{mm})^3=1000\ud{mm^3}$.`],
['intermedio',r`¿Cuál es el orden de magnitud de $4\cdot10^5$?`,[r`$10^4$`,r`$10^5$`,r`$10^6$`],2,r`4 es mayor que $\sqrt{10}\approx3,16$.`],
['intermedio','Han caído 30 mm de lluvia. ¿Cuántos litros por metro cuadrado son?',['30','3','300'],0,'Un litro por metro cuadrado es una capa de un milímetro.'],
['carrera','Solo sabes que un valor está entre 10 y 1000. ¿Cuál es la mejor estimación de su orden?',['500','100','10'],1,r`La media geométrica: $\sqrt{10\cdot1000}=100$.`],
['carrera','Un sismo tiene magnitud 7 y otro, 5. ¿Cuántas veces mayor es el momento sísmico del primero?',['2','100','1000'],2,r`Cada unidad multiplica por $10^{1,5}$. Dos unidades, por $10^3$.`],
['carrera',r`¿Por qué no se puede calcular $\log(3\ud{s})$?`,['Porque el argumento tiene que ser un número sin unidades','Porque el segundo no es una unidad decimal','Porque el resultado es menor que 1'],0,'Se divide antes entre una cantidad de referencia con la misma unidad.']],
resumen:['Cambiar de unidad es multiplicar por una fracción que vale 1.','En áreas y volúmenes el factor se eleva al exponente de la unidad.',r`La frontera entre dos órdenes de magnitud es $\sqrt{10}\approx3,16$.`,'Una estimación de Fermi parte el problema en factores que se pueden acotar.'],
fuentes:[['OpenStax · Física universitaria, 1.3 Conversión de unidades',OS+'1-3-conversion-de-unidades'],['OpenStax · Física universitaria, 1.5 Estimaciones y cálculos de Fermi',OS+'1-5-estimaciones-y-calculos-de-fermi'],['Wikipedia · Orden de magnitud',wiki('Orden_de_magnitud')]]
})

ampliar('F01.03',{
minutos:60,
pregunta:'¿Cómo se pudo calcular la energía de una bomba atómica con solo mirar unas fotografías?',
clave:r`Los dos lados de una ecuación deben tener las mismas **dimensiones**. Esa exigencia tan simple descarta fórmulas mal copiadas, permite adivinar leyes sin resolver ninguna ecuación y explica cómo se pasa de una maqueta al tamaño real.`,
objetivos:['Hallar las dimensiones de una magnitud y comprobar si una ecuación es homogénea.','Deducir la forma de una ley con el método de los exponentes.','Aplicar el teorema pi para construir números adimensionales.','Usar la semejanza para pasar de un modelo a escala al objeto real.'],
requiere:['F01.01','F01.02'],
abre:['F01.09','F01.10','F06.07'],
matematicas:[
{t:'Leyes de los exponentes',p:[
r`$x^a\cdot x^b=x^{a+b}$, $\frac{x^a}{x^b}=x^{a-b}$, $(x^a)^b=x^{ab}$ y $\sqrt x=x^{1/2}$. Con dimensiones se usan igual: $\frac{L}{T^2}=L\,T^{-2}$ y $\sqrt{L^2T^{-2}}=L\,T^{-1}$.`]},
{nivel:'intermedio',t:'Sistemas de ecuaciones lineales',p:[
r`Igualar exponentes da una ecuación por cada dimensión. Si $L^{a+b}T^{-2b}=L^0T^1$, entonces $a+b=0$ y $-2b=1$. De la segunda, $b=-\tfrac12$, y de la primera, $a=\tfrac12$.`]}],
niveles:{
base:[
{t:'Dimensión no es lo mismo que unidad',p:[
r`Una velocidad se puede medir en km/h, en m/s o en nudos. En todos los casos es una longitud dividida entre un tiempo. Esa es su **dimensión**, y se escribe entre corchetes: $[v]=L\,T^{-1}$.`,
{tabla:{cab:['Magnitud','Cómo se obtiene','Dimensión'],filas:[['Superficie','longitud × longitud',r`$L^2$`],['Velocidad','longitud / tiempo',r`$L\,T^{-1}$`],['Aceleración','velocidad / tiempo',r`$L\,T^{-2}$`],['Fuerza','masa × aceleración',r`$M\,L\,T^{-2}$`],['Energía','fuerza × longitud',r`$M\,L^2\,T^{-2}$`],['Densidad','masa / volumen',r`$M\,L^{-3}$`]]}},
'Los números puros, los ángulos en radianes y los cocientes de magnitudes iguales no tienen dimensión. Se dice que su dimensión es 1.']},
{t:'No se suman peras con metros',p:[
r`Solo se pueden sumar, restar o igualar cosas de la misma dimensión. A esto se le llama **homogeneidad**. Si alguien escribe $x=v\,t^2$, se ve enseguida que falla: a la izquierda hay $L$ y a la derecha, $L\,T^{-1}\cdot T^2=L\,T$.`,
r`En cambio, $x=v_0t+\tfrac12at^2$ pasa la prueba, porque los dos sumandos son longitudes. Es la forma más rápida de cazar un error en un examen.`,
r`La prueba tiene un límite. $x=v_0t+3at^2$ también es homogénea y es falsa. El análisis dimensional no ve los números. Descarta lo imposible, pero no demuestra que algo sea cierto.`]}],
intermedio:[
{t:'Deducir una ley sin resolverla: el péndulo',p:[
r`¿De qué puede depender el periodo $T_p$ de un péndulo? Tal vez de la masa $m$, de la longitud $\ell$ y de la gravedad $g$. Se supone un producto de potencias, $T_p=C\,m^a\,\ell^b\,g^c$, con $C$ un número. Las dimensiones deben cuadrar:`,
{f:r`T=M^a\,L^b\,(L\,T^{-2})^c=M^a\,L^{b+c}\,T^{-2c}`},
{lista:[r`Masa: $a=0$. **La masa no influye.**`,r`Longitud: $b+c=0$.`,r`Tiempo: $-2c=1$, luego $c=-\tfrac12$ y $b=\tfrac12$.`]},
{f:r`T_p=C\sqrt{\frac{\ell}{g}}`},
r`Sin ninguna ecuación del movimiento sabemos ya que para doblar el periodo hay que cuadruplicar la longitud. Falta el número: un solo experimento, o la teoría, da $C=2\pi$ para oscilaciones pequeñas.`]},
{t:'Las funciones exigen números puros',p:[
r`El argumento de un seno, una exponencial o un logaritmo no puede tener dimensión. En $e^{-t/\tau}$, $\tau$ tiene que ser un tiempo. En $\sen(kx)$, $k$ es el inverso de una longitud. La razón es que $e^x=1+x+\tfrac{x^2}2+\dots$ suma potencias distintas, y eso solo es posible con números.`,
r`Una derivada $\frac{\dd y}{\dd x}$ tiene las dimensiones de $y/x$, y una integral $\int y\,\dd x$, las de $y\cdot x$. Así se deducen las unidades de una constante. En $F=kx$, $[k]=M\,L\,T^{-2}/L=M\,T^{-2}$, es decir, N/m.`]}],
carrera:[
{t:'El teorema pi',p:[
r`El periodo de un péndulo que oscila mucho depende también de la amplitud $\theta_0$, que no tiene dimensión. El método de los exponentes no puede decir nada de ella. El **teorema de Vaschy y Buckingham** ordena la situación:`,
{nota:r`Si un fenómeno depende de $n$ magnitudes en las que intervienen $k$ dimensiones independientes, la ley se puede escribir como una relación entre $n-k$ números adimensionales $\Pi_1,\Pi_2\dots$`},
r`Con más precisión, $k$ es el rango de la matriz de exponentes. En el péndulo hay cinco magnitudes ($T_p$, $m$, $\ell$, $g$ y $\theta_0$) y tres dimensiones, así que quedan dos números: $\Pi_1=T_p\sqrt{g/\ell}$ y $\Pi_2=\theta_0$. Por tanto,`,
{f:r`T_p\sqrt{\frac g\ell}=\Phi(\theta_0)\qquad\Rightarrow\qquad T_p=\sqrt{\frac\ell g}\;\Phi(\theta_0)`},
r`La función $\Phi$ hay que medirla o calcularla, pero basta una sola curva para todos los péndulos del mundo. En lugar de variar cuatro cosas, se varía una.`]},
{t:'Semejanza y maquetas',p:[
r`Dos sistemas de distinto tamaño se comportan igual si coinciden sus números adimensionales. En los fluidos mandan dos:`,
{f:r`\mathrm{Re}=\frac{vL}{\nu}\qquad\qquad\mathrm{Fr}=\frac{v}{\sqrt{gL}}`},
r`El **número de Reynolds** compara la inercia con la viscosidad ($\nu$ es la viscosidad cinemática). El de **Froude**, la inercia con la gravedad, y gobierna las olas que levanta un barco. Para ensayar un casco a escala se iguala Froude: la velocidad de la maqueta se reduce con la raíz de la escala.`,
r`Casi nunca se pueden igualar los dos a la vez. Con una maqueta 25 veces menor en agua, Froude pide ir 5 veces más despacio y Reynolds, 25 veces más deprisa. Los canales de ensayo igualan Froude y corrigen el rozamiento con cálculos aparte.`]},
{t:'Cuándo falla',p:[
r`El método depende de haber elegido bien las variables. Si se olvida una, puede salir un resultado falso o ninguno. Si se incluye una de más, aparece un número adimensional sobrante. Tampoco distingue magnitudes con la misma dimensión, como trabajo y momento de una fuerza. Y no garantiza que $\Phi$ sea sencilla ni que el factor numérico sea próximo a 1, aunque a menudo lo es.`]}]},
formulas:[
{n:'Homogeneidad',f:r`[A]=[B]=[C]\quad\text{si}\quad A=B+C`,d:'Condición necesaria para que una ecuación sea correcta, pero no suficiente.'},
{n:'Teorema pi',f:r`f(q_1,\dots,q_n)=0\;\Longleftrightarrow\;\Phi(\Pi_1,\dots,\Pi_{n-k})=0`,d:r`$k$ es el rango de la matriz de dimensiones, normalmente el número de dimensiones que intervienen.`},
{n:'Número de Reynolds',f:r`\mathrm{Re}=\frac{vL}{\nu}`,d:r`$v$ es la velocidad, $L$ un tamaño característico y $\nu$ la viscosidad cinemática, en $\mathrm{m^2/s}$. No tiene unidades.`},
{n:'Semejanza de Froude',f:r`\frac{v_m}{v_r}=\sqrt{\frac{L_m}{L_r}}`,d:r`Relaciona la velocidad de la maqueta, $v_m$, con la real, $v_r$, cuando manda la gravedad.`}],
ejemplo:{t:'La energía de la primera bomba atómica',p:[
r`En 1950 se publicaron fotos de la prueba Trinity, de 1945. La energía era secreta. En una de ellas, tomada $25\ud{ms}$ después de la explosión, la bola de fuego tenía unos $140\ud{m}$ de radio. El británico G. I. Taylor estimó la energía a partir de ahí.`,
{pasos:[
['Variables',r`El radio $R$ depende de la energía $E$, del tiempo $t$ y de la densidad del aire $\varrho$. La presión del aire de fuera es despreciable al principio.`],
['Dimensiones',r`$[E]=M\,L^2T^{-2}$, $[\varrho]=M\,L^{-3}$. En el cociente se va la masa: $[E/\varrho]=L^5T^{-2}$.`],
['Forma de la ley',r`Con $t^2$ se va el tiempo: $\left[\frac{E\,t^2}{\varrho}\right]=L^5$. Por tanto, $R=C\left(\frac{E\,t^2}{\varrho}\right)^{1/5}$.`],
['Despejar la energía',r`Con $C\approx1$, que es lo que da la teoría completa para el aire, $E\approx\frac{\varrho R^5}{t^2}$.`],
['Números',r`$E\approx\frac{1,2\cdot140^5}{(0,025)^2}=1,03\cdot10^{14}\ud{J}$. Un kilotón de TNT son $4,184\cdot10^{12}\ud{J}$, luego $E\approx25\ud{kt}$.`]]}],
fin:[r`Los estudios posteriores dan entre 20 y 25 kilotones. La ley también predice que $R$ crece como $t^{2/5}$, y las fotos lo confirman. Ojo: como $R$ va a la quinta, un error del 5 % en el radio da un 25 % en la energía.`],
comprueba:[['1.2[kg/m^3]*(140[m])^5/(25[ms])^2',1.03e14,'J'],['1.2[kg/m^3]*(140[m])^5/(25[ms])^2/(4.184e12[J])',24.7,'']]},
ejercicios:[
{nivel:'base',p:r`Un péndulo cumple $T_p=2\pi\sqrt{\ell/g}$. ¿Cuál es el periodo si $\ell=1\ud{m}$? Comprueba de paso que sale en segundos.`,calc:'2*pi*sqrt(1[m]/g)',r:2.01,u:'s',pista:r`Dentro de la raíz queda $\mathrm{m/(m/s^2)=s^2}$.`,sol:r`$T_p=2\pi\sqrt{1/9,81}=2,01\ud{s}$.`},
{nivel:'base',p:r`Un muelle cumple $F=kx$. Con 6 N se estira 4 cm. ¿Cuánto vale $k$ y en qué unidad?`,calc:'6[N]/(4[cm])',r:150,u:'N/m',pista:r`$k=F/x$. Pasa los centímetros a metros.`,sol:r`$k=6/0,04=150\ud{N/m}$.`},
{nivel:'intermedio',p:r`La velocidad de una onda en una cuerda solo puede depender de la tensión $F$ y de la masa por unidad de longitud $\mu$. Deduce la fórmula y calcula $v$ con $F=80\ud{N}$ y $\mu=5\ud{g/m}$. El factor numérico es 1.`,calc:'sqrt(80[N]/(5[g/m]))',r:126.5,u:'m/s',pista:r`$[F/\mu]=L^2T^{-2}$.`,sol:r`$v=\sqrt{F/\mu}=\sqrt{80/0,005}=126,5\ud{m/s}$.`},
{nivel:'intermedio',p:r`La potencia de un aerogenerador depende de la densidad del aire, del radio de las palas y de la velocidad del viento. ¿Por cuánto se multiplica si el viento se duplica?`,calc:'2^3',r:8,u:'',pista:r`Escribe $P=C\varrho^aR^bv^c$, con $[P]=M\,L^2T^{-3}$.`,sol:r`Masa: $a=1$. Tiempo: $-c=-3$, así que $c=3$. Longitud: $-3+b+3=2$, luego $b=2$. $P=C\varrho R^2v^3$, y con el doble de viento se multiplica por $2^3=8$.`},
{nivel:'carrera',p:r`Por una tubería de 2 cm de diámetro va agua a 0,5 m/s. La viscosidad cinemática es $1,0\cdot10^{-6}\ud{m^2/s}$. ¿Cuánto vale el número de Reynolds?`,calc:'0.5[m/s]*2[cm]/(1e-6[m^2/s])',r:10000,u:'',pista:r`$\mathrm{Re}=vD/\nu$, con el diámetro en metros.`,sol:r`$0,5\cdot0,02/10^{-6}=10\,000$. En tuberías, por encima de unos 4000 el flujo suele ser turbulento.`},
{nivel:'carrera',p:'Un barco de 100 m navegará a 10 m/s. Se ensaya una maqueta de 4 m. ¿A qué velocidad hay que remolcarla para que las olas sean semejantes?',calc:'10[m/s]*sqrt(4[m]/(100[m]))',r:2,u:'m/s',pista:r`Iguala el número de Froude, $v/\sqrt{gL}$.`,sol:r`$v_m=10\sqrt{4/100}=10\cdot0,2=2\ud{m/s}$.`}],
errores:[
['Creer que una ecuación homogénea es correcta',r`$E=mv^2$ cuadra en dimensiones y no es la energía cinética. Falta el $\tfrac12$.`],
['Confundir dimensión y unidad','Kilómetros y milímetros son unidades distintas de la misma dimensión. Si no las unificas, la ecuación es homogénea y el número está mal.'],
['Meter una cantidad con unidades en una función',r`$\sen(3\ud{s})$ no significa nada. Debe haber un factor que quite los segundos, como en $\sen(\omega t)$.`]],
test:[
['base','¿Qué dimensión tiene una aceleración?',[r`$L\,T^{-1}$`,r`$L^2\,T^{-1}$`,r`$L\,T^{-2}$`],2,'Es una velocidad dividida entre un tiempo.'],
['base',r`¿Cuál de estas ecuaciones es imposible, si $x$ es una longitud, $v$ una velocidad y $a$ una aceleración?`,[r`$x=v^2/a$`,r`$x=a\,t$`,r`$x=v\,t$`],1,r`$a\,t$ es una velocidad.`],
['base','Una ecuación tiene las mismas dimensiones a los dos lados. ¿Qué se puede afirmar?',['Que puede ser correcta','Que es correcta','Que le falta un número'],0,'La homogeneidad es necesaria, pero no comprueba los factores numéricos.'],
['intermedio',r`En $N=N_0\,e^{-\lambda t}$, ¿qué dimensión tiene $\lambda$?`,[r`$T$`,r`$T^{-1}$`,'Ninguna'],1,r`$\lambda t$ debe ser un número.`],
['intermedio',r`Según $T_p=C\sqrt{\ell/g}$, ¿qué le pasa al periodo de un péndulo en la Luna, donde $g$ es seis veces menor?`,['Se multiplica por 6','Se divide entre 6',r`Se multiplica por $\sqrt6$`],2,r`$T_p\propto g^{-1/2}$.`],
['intermedio',r`En la ley $F=6\pi\eta rv$, ¿qué dimensión tiene la viscosidad $\eta$?`,[r`$M\,L^{-1}T^{-1}$`,r`$M\,L\,T^{-2}$`,r`$L^2\,T^{-1}$`],0,r`$\frac{MLT^{-2}}{L\cdot LT^{-1}}$.`],
['carrera','Un problema tiene 6 magnitudes y 3 dimensiones independientes. ¿Cuántos números adimensionales lo describen?',['2','9','3'],2,r`$n-k=6-3$.`],
['carrera',r`Una bola de fuego sigue $R\propto t^{2/5}$. ¿Qué tiempo necesita para pasar de 100 a 200 m, si llegó a 100 m en $t_1$?`,[r`$2\,t_1$`,r`$5,7\,t_1$`,r`$32\,t_1$`],1,r`$t\propto R^{5/2}$ y $2^{2,5}=5,66$.`],
['carrera','¿Por qué no se puede ensayar una maqueta de barco en agua igualando Reynolds y Froude a la vez?',['Piden velocidades incompatibles','Tienen unidades distintas','Solo valen para gases'],0,r`Froude pide $v\propto\sqrt L$ y Reynolds, con el mismo fluido, $v\propto1/L$.`]],
resumen:['Las dimensiones de los dos lados de una ecuación tienen que coincidir.','Con el método de los exponentes se obtiene la forma de una ley, salvo un número.',r`El teorema pi reduce un problema de $n$ magnitudes a $n-k$ números adimensionales.`,'Dos sistemas con los mismos números adimensionales se comportan igual a escala.'],
fuentes:[['OpenStax · Física universitaria, 1.4 Análisis dimensional',OS+'1-4-analisis-dimensional'],['Wikipedia · Análisis dimensional',wiki('An%C3%A1lisis_dimensional')],['Wikipedia · Teorema π de Vaschy-Buckingham',wiki('Teorema_%CF%80_de_Vaschy-Buckingham')]]
})

ampliar('F01.04',{
minutos:45,
pregunta:'Una báscula marca siempre lo mismo, pero dos kilos de más. ¿Es una buena báscula?',
clave:r`**Precisión** es que las medidas se parezcan entre sí. **Exactitud**, que se acerquen al valor verdadero. Se puede tener una sin la otra. Las cifras que escribes en un resultado dicen cuánto te fías de él, así que no se ponen ni de más ni de menos.`,
objetivos:['Diferenciar exactitud y precisión, y error sistemático y aleatorio.','Contar las cifras significativas de un número.','Redondear el resultado de una operación con las cifras que corresponden.','Reconocer las cuentas en las que se pierde precisión.'],
requiere:['F01.02'],
abre:['F01.05','F01.06'],
matematicas:[
{t:'Redondear',p:[
r`Se mira la primera cifra que se va a quitar. Si es menor que 5, se deja la anterior como está: $3,142\to3,14$. Si es 5 o más, se suma uno: $3,146\to3,15$. Se redondea **una sola vez**, desde el número completo. Hacerlo por etapas da errores: $2,449\to2,45\to2,5$ es incorrecto, porque $2,449$ está más cerca de $2,4$.`]},
{nivel:'intermedio',t:'Tanto por ciento de error',p:[
r`El error relativo es el error dividido entre el valor de referencia. Un error de $2\ud{mm}$ en $1\ud{m}$ es $0,002/1=0,002=0,2\ud{\%}$. El mismo error en $1\ud{cm}$ es un $20\ud{\%}$.`]}],
niveles:{
base:[
{t:'La diana',p:[
{figura:esquema({alto:200,titulo:'Tres dianas: disparos juntos y centrados, juntos y desviados, y dispersos alrededor del centro',piezas:[
...[[95,'precisa y exacta',[[0,0],[7,5],[-6,4],[2,-8],[-5,-5]]],[280,'precisa, no exacta',[[34,-26],[41,-20],[29,-20],[36,-33],[28,-30]]],[465,'exacta, no precisa',[[-38,18],[30,34],[22,-40],[-30,-28],[8,4]]]].flatMap(([x,t,p])=>[
['circulo',x,85,66,{}],['circulo',x,85,42,{}],['circulo',x,85,18,{}],...p.map(([a,b])=>['circulo',x+a,85+b,4.5,{relleno:'var(--c2)',color:'var(--c2)'}]),['texto',x,182,t]])]}),pie:'El centro es el valor verdadero. En la tercera diana, la media de los disparos cae cerca del centro aunque cada uno falle.'},
'La báscula de la pregunta es precisa y nada exacta. Su defecto tiene una ventaja: siempre es el mismo. Si sabes que suma dos kilos, los restas.',
{lista:['Un **error sistemático** empuja siempre hacia el mismo lado: una regla que empieza en 2 mm, un reloj que atrasa. Repetir la medida no lo quita.','Un **error aleatorio** cambia de una vez a otra: tu tiempo de reacción con el cronómetro. Al repetir y promediar, se reduce.']}]},
{t:'Cifras significativas',p:[
'Son las cifras que aportan información sobre el valor. Se cuentan así:',
{tabla:{cab:['Regla','Ejemplo','Cifras'],filas:[['Las distintas de cero cuentan siempre','3,47','3'],['Los ceros en medio cuentan','30,07','4'],['Los ceros de la izquierda no cuentan','0,0052','2'],['Los ceros finales tras la coma cuentan','2,50','3'],['Los ceros finales de un entero son dudosos','1500','2, 3 o 4']]}},
r`La notación científica quita la duda del último caso: $1,5\cdot10^3$ tiene dos cifras y $1,500\cdot10^3$, cuatro.`,
r`Por eso $2,5\ud{m}$ y $2,50\ud{m}$ no dicen lo mismo. El primero promete los decímetros. El segundo, los centímetros.`]}],
intermedio:[
{t:'Operar sin inventar cifras',p:[
{lista:['**Productos y cocientes**: el resultado lleva tantas cifras significativas como el dato que menos tiene.','**Sumas y restas**: el resultado llega hasta la posición decimal del dato que antes se corta.','Los números exactos no limitan nada: el 2 de «dos vueltas», los 60 segundos de un minuto.']},
r`Un rectángulo de $12,3\ud{cm}$ por $4,6\ud{cm}$ da $56,58\ud{cm^2}$ en la calculadora. Con dos cifras, $57\ud{cm^2}$. ¿Por qué? El $4,6$ podría ser $4,55$ o $4,65$, y el área iría de 56,0 a 57,2. La segunda cifra ya es dudosa.`,
r`En una suma manda la posición: $1250\ud{m}+3,2\ud{m}$, con el primero medido hasta el metro, da $1253\ud{m}$.`,
'Estas reglas son un apaño rápido. Cuando el resultado importa, se calcula la incertidumbre como en [[F01.05]] y ella decide las cifras. En los pasos intermedios guarda siempre una o dos cifras de más y redondea solo al final.']},
{t:'Error absoluto y relativo',p:[
r`Si $x$ es lo medido y $x_{\text{ref}}$ el valor de referencia:`,
{f:r`e=x-x_{\text{ref}}\qquad\qquad e_r=\frac{x-x_{\text{ref}}}{x_{\text{ref}}}`},
'El relativo permite comparar medidas distintas. Equivocarse en un metro al medir una habitación es grave. En la distancia de Madrid a Barcelona es una hazaña.',
r`La **resolución** del instrumento es el cambio más pequeño que muestra. Una balanza que marca $0,01\ud{g}$ tiene esa resolución, pero puede estar mal calibrada y fallar en $1\ud{g}$. Muchas cifras en la pantalla no garantizan exactitud.`]}],
carrera:[
{t:'Restas peligrosas',p:[
r`Al restar dos números casi iguales desaparecen las primeras cifras y quedan las dudosas. Con $a=152,38$ y $b=151,13$, ambos con cinco cifras, la diferencia es $1,25$, con tres. El error absoluto apenas cambia, pero el relativo se dispara. Se llama **cancelación**.`,
r`Los ordenadores también la sufren, porque guardan unas 16 cifras. La fórmula clásica de la ecuación $x^2-bx+c=0$, con $b$ mucho mayor que $c$, calcula la raíz pequeña restando dos números casi idénticos. La salida es reescribirla:`,
{f:r`x=\frac{b-\sqrt{b^2-4c}}{2}=\frac{2c}{b+\sqrt{b^2-4c}}`},
r`Las dos expresiones son iguales en teoría. En la segunda no hay ninguna resta y se conservan las cifras. La lección vale para el laboratorio: es mejor medir directamente una diferencia pequeña que restar dos cantidades grandes.`]},
{t:'Descubrir un error sistemático',p:[
'Los errores aleatorios se ven en la dispersión. Los sistemáticos no dejan rastro en los datos y son los que arruinan los experimentos. Para buscarlos:',
{lista:['**Calibrar** con un patrón conocido antes y después de medir.','**Medir por dos métodos** independientes. Si no coinciden dentro de sus incertidumbres, uno esconde algo.','**Invertir** el montaje: pesar en los dos platos de la balanza, medir con la corriente en los dos sentidos. La media anula muchos sesgos.','**Cambiar lo que no debería influir**, como el operario, la hora o el orden, y ver si influye.','**Ocultar el resultado** durante el análisis, para no parar justo cuando sale lo esperado.']},
r`Millikan publicó en 1913 la carga del electrón con un valor algo bajo, en buena parte porque usó una viscosidad del aire incorrecta. Era una medida muy precisa con un sesgo cercano al $0,6\ud{\%}$. Las medidas siguientes fueron acercándose poco a poco al valor actual, quizá porque nadie quería alejarse demasiado del maestro.`]},
{t:'Discrepancia y significación',p:[
r`Decir que un resultado «sale mal» exige comparar la diferencia con la incertidumbre $u$. Se calcula $z=|x-x_{\text{ref}}|/u$. Con $z$ menor que 2 la diferencia cabe dentro de lo esperable. Con $z$ mayor que 3 conviene buscar un error sistemático o una incertidumbre mal estimada.`]}]},
formulas:[
{n:'Error absoluto',f:r`e=x-x_{\text{ref}}`,d:'Con la misma unidad que la medida. El signo indica si te pasas o te quedas corto.'},
{n:'Error relativo',f:r`e_r=\frac{x-x_{\text{ref}}}{x_{\text{ref}}}`,d:'Sin unidades. Se suele dar en tanto por ciento.'},
{n:'Desacuerdo en unidades de incertidumbre',f:r`z=\frac{|x-x_{\text{ref}}|}{u}`,d:r`$u$ es la incertidumbre típica de la diferencia. Más de 3 es una discrepancia seria.`}],
ejemplo:{t:'Dos equipos miden la gravedad',p:[
r`El valor de referencia del laboratorio es $9,80\ud{m/s^2}$. El equipo A obtiene 9,74, 9,86, 9,79 y 9,85. El equipo B, 9,62, 9,63, 9,62 y 9,61. ¿Quién ha medido mejor?`,
{pasos:[
['Medias',r`A: $39,24/4=9,81\ud{m/s^2}$. B: $38,48/4=9,62\ud{m/s^2}$.`],
['Error de la media',r`A: $9,81-9,80=+0,01$, un $0,1\ud{\%}$. B: $9,62-9,80=-0,18$, un $-1,8\ud{\%}$.`],
['Dispersión',r`A va de 9,74 a 9,86, un recorrido de $0,12$. B, de 9,61 a 9,63, solo $0,02$.`],
['Diagnóstico','A es más exacto y menos preciso. B es muy preciso y tiene un error sistemático, porque todas sus medidas quedan por debajo.'],
['Qué hacer','A mejora repitiendo más veces. B no gana nada con repetir. Debe revisar el montaje: la longitud del péndulo, por ejemplo.']]}],
fin:['Sin el valor de referencia, el equipo B parecería el mejor. Por eso la dispersión no basta para juzgar una medida.'],
comprueba:[['(9.74+9.86+9.79+9.85)/4',9.81,''],['(9.62+9.63+9.62+9.61)/4',9.62,''],['(9.62-9.80)/9.80',-1.84,'%']]},
ejercicios:[
{nivel:'base',p:r`Mides la aceleración de la gravedad y obtienes $9,6\ud{m/s^2}$. El valor de referencia es 9,81. ¿Qué error relativo has cometido, en valor absoluto?`,calc:'(9.81-9.6)/9.81',r:2.14,u:'%',pista:'Divide la diferencia entre el valor de referencia.',sol:r`$0,21/9,81=0,0214=2,14\ud{\%}$.`},
{nivel:'base',p:r`Una habitación mide $5,25\ud{m}$ por $3,8\ud{m}$. ¿Cuál es su superficie, con las cifras significativas que corresponden?`,calc:'5.25[m]*3.8[m]',r:20,u:'m^2',pista:'El dato con menos cifras tiene dos.',sol:r`$5,25\cdot3,8=19,95$. Con dos cifras, $20\ud{m^2}$. Mejor aún, $2,0\cdot10^1\ud{m^2}$, que deja claro que el cero cuenta.`},
{nivel:'intermedio',p:r`Mezclas $12,11\ud{g}$ de sal, $18,0\ud{g}$ de azúcar y $1,013\ud{g}$ de bicarbonato. ¿Cuál es la masa total, bien redondeada?`,calc:'12.11[g]+18.0[g]+1.013[g]',r:31.1,u:'g',pista:'En una suma manda la posición decimal, no el número de cifras.',sol:r`La suma es $31,123$. El azúcar solo se conoce hasta la décima, así que son $31,1\ud{g}$.`},
{nivel:'intermedio',p:'Un reloj atrasa 2 minutos al día. ¿Qué error relativo comete al medir el tiempo, en tanto por ciento?',calc:'2[min]/(1[d])',r:0.139,u:'%',pista:'Un día tiene 1440 minutos.',sol:r`$2/1440=0,00139=0,139\ud{\%}$. Es un error sistemático y se puede corregir.`},
{nivel:'carrera',p:r`Una botella con gas pesa $152,38\ud{g}$ y vacía, $151,13\ud{g}$. Cada pesada puede fallar en $0,01\ud{g}$. En el peor caso, ¿qué error relativo tiene la masa del gas?`,calc:'(0.01[g]+0.01[g])/(152.38[g]-151.13[g])',r:1.6,u:'%',pista:'En el peor caso los dos errores se suman.',sol:r`La masa es $1,25\ud{g}$ y el error, hasta $0,02\ud{g}$. $0,02/1,25=0,016=1,6\ud{\%}$. Cada pesada tenía un error relativo de solo $0,007\ud{\%}$.`},
{nivel:'carrera',p:r`Un experimento da $g=9,72\ud{m/s^2}$ con una incertidumbre típica de $0,03\ud{m/s^2}$. La referencia es 9,81. ¿A cuántas incertidumbres está?`,calc:'(9.81-9.72)/0.03',r:3,u:'',pista:'Divide la diferencia entre la incertidumbre.',sol:r`$z=0,09/0,03=3$. Es una discrepancia seria. Hay que buscar un error sistemático.`}],
errores:[
['Copiar todas las cifras de la calculadora','Nueve decimales no hacen mejor una medida hecha con una regla. Transmiten una seguridad falsa.'],
['Creer que repetir lo arregla todo','Repetir reduce el error aleatorio. El sistemático sigue intacto por muchas veces que midas.'],
['Redondear en cada paso','Los errores de redondeo se acumulan. Guarda cifras de más y redondea al final.']],
test:[
['base','¿Cuántas cifras significativas tiene 0,00420?',['2','5','3'],2,'Los ceros de la izquierda no cuentan. El último sí.'],
['base','Un termómetro marca siempre 1,5 °C de menos. ¿Qué tipo de error tiene?',['Sistemático','Aleatorio','Ninguno, si es estable'],0,'Va siempre en el mismo sentido. Se corrige sumando 1,5 °C.'],
['base','Unas medidas salen muy juntas y lejos del valor verdadero. ¿Cómo son?',['Exactas y poco precisas','Precisas y poco exactas','Ni exactas ni precisas'],1,'La precisión habla de la dispersión y la exactitud, de la cercanía al valor verdadero.'],
['intermedio',r`¿Cómo se expresa $3,2\ud{cm}\cdot2,15\ud{cm}$?`,[r`$6,9\ud{cm^2}$`,r`$6,88\ud{cm^2}$`,r`$7\ud{cm^2}$`],0,'El dato con menos cifras tiene dos.'],
['intermedio',r`¿Cómo se expresa $20,1\ud{s}+3,456\ud{s}$?`,[r`$23,556\ud{s}$`,r`$24\ud{s}$`,r`$23,6\ud{s}$`],2,'El primer dato se corta en las décimas.'],
['intermedio','¿Qué indica que una balanza tenga una resolución de 0,01 g?',['Que su error es menor de 0,01 g','Que distingue cambios de 0,01 g','Que está calibrada con un patrón de 0,01 g'],1,'La resolución no dice nada de la calibración.'],
['carrera','¿Qué ocurre al restar dos medidas casi iguales?',['Baja el error absoluto','Aumenta el número de cifras','Crece mucho el error relativo'],2,'El error absoluto se mantiene o aumenta, y el valor es ahora muy pequeño.'],
['carrera','¿Cuál de estas acciones ayuda a descubrir un error sistemático?',['Repetir la medida cien veces','Medir con otro método independiente','Quitar los datos más alejados'],1,'Otro método tendrá, con suerte, otros sesgos.'],
['carrera',r`Un resultado difiere del esperado en $1,2$ incertidumbres. ¿Qué se concluye?`,['Que es compatible con el valor esperado','Que hay un error sistemático','Que se ha descubierto algo nuevo'],0,'Diferencias así aparecen a menudo por azar.']],
resumen:['Precisión es poca dispersión. Exactitud, cercanía al valor verdadero.','Repetir reduce los errores aleatorios, no los sistemáticos.','En un producto mandan las cifras significativas. En una suma, la posición decimal.','Restar dos números casi iguales destruye la precisión relativa.'],
fuentes:[['OpenStax · Física universitaria, 1.6 Cifras significativas',OS+'1-6-cifras-significativas'],['Wikipedia · Cifras significativas',wiki('Cifras_significativas')],['Wikipedia · Precisión y exactitud',wiki('Precisi%C3%B3n_y_exactitud')]]
})

ampliar('F01.05',{
minutos:65,
pregunta:'Si mides un lado de una baldosa con un 1 % de duda, ¿cuánta duda tiene su superficie?',
clave:r`Toda medida se da con su **incertidumbre**: $x\pm u$. Cuando un resultado se calcula a partir de varias medidas, sus incertidumbres pasan a él. Si son independientes no se suman sin más, sino en cuadratura, como los catetos de un triángulo.`,
objetivos:['Escribir un resultado con su incertidumbre y redondearlo bien.','Propagar incertidumbres en sumas, productos y potencias.','Aplicar la fórmula general con derivadas parciales.','Tratar datos correlacionados y saber cuándo falla la aproximación lineal.'],
requiere:['F01.04'],
abre:['F01.06','F01.07','F17.01'],
matematicas:[
{t:'Suma en cuadratura',p:[
r`Es la operación de Pitágoras: $\sqrt{3^2+4^2}=5$. Da menos que la suma, $3+4=7$. Si un número es mucho mayor que el otro, manda él: $\sqrt{10^2+2^2}=10,2$. Por eso las incertidumbres pequeñas casi no se notan junto a una grande.`]},
{nivel:'intermedio',t:'Derivada parcial',p:[
r`Es la derivada respecto a una variable dejando las demás quietas. Si $A=ab$, entonces $\frac{\partial A}{\partial a}=b$ y $\frac{\partial A}{\partial b}=a$. Indica cuánto cambia $A$ por cada unidad que cambia una sola de ellas.`]},
{nivel:'carrera',t:'Covarianza',p:[
r`Mide si dos cantidades se desvían juntas. $u(x,y)=\rho\,u(x)\,u(y)$, donde $\rho$ es el coeficiente de correlación, entre $-1$ y $1$. Con $\rho=0$ no están correlacionadas. Con $\rho=1$, cuando una sube la otra sube en la misma proporción.`]}],
niveles:{
base:[
{t:'Qué significa el ±',p:[
r`«La mesa mide $1,204\pm0,002\ud{m}$» quiere decir que el valor está probablemente entre $1,202$ y $1,206\ud{m}$. No es un fallo ni un descuido. Es información, y sin ella nadie sabe para qué sirve tu medida.`,
r`¿De dónde sale? De la resolución del aparato, de la dispersión al repetir y de lo que sepas de la calibración. Con una regla de milímetros puedes tomar para empezar medio milímetro.`,
{lista:['La incertidumbre se da con **una o dos cifras** significativas.','El valor se corta en la misma posición decimal que la incertidumbre.']},
r`$9,8137\pm0,0528$ se escribe $9,81\pm0,05$. Otra forma compacta es $9,81(5)$, donde el 5 afecta a la última cifra.`]},
{t:'El peor caso',p:[
'Hay una manera prudente y sencilla de pasar la duda a un cálculo: suponer que todos los errores van en contra.',
{lista:['Al **sumar o restar**, se suman las incertidumbres absolutas.','Al **multiplicar o dividir**, se suman las relativas, en tanto por ciento.','Al **elevar a** $n$, la relativa se multiplica por $n$.']},
r`La baldosa cuadrada de la pregunta tiene un lado con un $1\ud{\%}$ de duda. Su superficie es $L^2$, así que tiene un $2\ud{\%}$. El volumen de un cubo tendría un $3\ud{\%}$.`]}],
intermedio:[
{t:'Medidas independientes: cuadratura',p:[
'El peor caso es demasiado pesimista. Si dos medidas no tienen nada que ver, es raro que fallen a la vez y hacia el mismo lado. Las incertidumbres se combinan en cuadratura:',
{f:r`u(x\pm y)=\sqrt{u_x^2+u_y^2}\qquad\qquad\left(\frac{u(xy)}{xy}\right)^2=\left(\frac{u_x}{x}\right)^2+\left(\frac{u_y}{y}\right)^2`},
r`Para una potencia, $\frac{u(x^n)}{x^n}=|n|\frac{u_x}{x}$. Aquí **no** hay cuadratura, porque $x\cdot x$ no son dos medidas independientes, sino la misma dos veces.`]},
{t:'La fórmula general',p:[
r`Si $y=f(x_1,x_2,\dots)$ y las medidas son independientes, cada una aporta su incertidumbre multiplicada por la sensibilidad de $f$ a esa variable:`,
{f:r`u_y=\sqrt{\left(\frac{\partial f}{\partial x_1}u_1\right)^2+\left(\frac{\partial f}{\partial x_2}u_2\right)^2+\dots}`},
r`De ahí salen todas las reglas anteriores. Cuando $f$ es un producto de potencias, $y=C\,x_1^{a}\,x_2^{b}$, la versión relativa es muy cómoda:`,
{f:r`\frac{u_y}{y}=\sqrt{\left(a\frac{u_1}{x_1}\right)^2+\left(b\frac{u_2}{x_2}\right)^2}`},
'Mirar los sumandos por separado dice dónde merece la pena mejorar. Si uno aporta el 90 % del total, comprar un aparato mejor para los demás es tirar el dinero.']}],
carrera:[
{t:'Dos maneras de evaluar la incertidumbre',p:[
r`La guía internacional, conocida como **GUM**, distingue el modo de obtenerla y no su naturaleza. La evaluación de **tipo A** usa la estadística de medidas repetidas ([[F01.06]]). La de **tipo B** usa cualquier otra información: certificados, manuales, experiencia.`,
r`En el tipo B se traduce lo que se sabe a una distribución de probabilidad y se toma su desviación típica. Un aparato digital que redondea a pasos de $\delta$ puede esconder cualquier valor en un intervalo de anchura $\delta$ con igual probabilidad. Es una distribución rectangular, y`,
{f:r`u=\sqrt{\frac1\delta\int_{-\delta/2}^{\delta/2}x^2\,\dd x}=\frac{\delta}{\sqrt{12}}\approx0,29\,\delta`},
r`Con todas las componentes expresadas como desviaciones típicas se obtiene la **incertidumbre típica combinada**, $u_c$. A veces se da la **expandida**, $U=k\,u_c$. Con $k=2$ el intervalo contiene el valor cerca del $95\ud{\%}$ de las veces si la distribución es normal. Hay que decir siempre qué $k$ se ha usado.`]},
{t:'Correlación',p:[
'Si dos medidas comparten un error, como al usar la misma regla mal calibrada, ya no son independientes y hay que añadir el término cruzado:',
{f:r`u_y^2=\sum_i\left(\frac{\partial f}{\partial x_i}\right)^2u_i^2+2\sum_{i<j}\frac{\partial f}{\partial x_i}\frac{\partial f}{\partial x_j}\,\rho_{ij}\,u_iu_j`},
r`El signo importa. En una suma, la correlación positiva empeora el resultado. En una resta lo mejora: si las dos lecturas llevan el mismo error, al restar se va. Medir por diferencia con el mismo aparato aprovecha justo eso.`]},
{t:'Cuándo no vale la aproximación lineal',p:[
r`La fórmula general viene de quedarse con el primer término del desarrollo de Taylor de $f$. Falla si la función se curva mucho dentro del intervalo $x\pm u$. Un caso claro es $y=x^2$ con $x=0\pm u$: la derivada es cero y la fórmula daría una incertidumbre nula, lo que es absurdo.`,
r`La alternativa es el **método de Montecarlo**. Se generan miles de valores al azar para cada dato según su distribución, se calcula $y$ con cada juego y se mide la dispersión de los resultados. No necesita derivadas y da la distribución completa, aunque no sea simétrica.`]}]},
formulas:[
{n:'Suma o resta independientes',f:r`u(x\pm y)=\sqrt{u_x^2+u_y^2}`,d:'Con incertidumbres absolutas y en la misma unidad.'},
{n:'Producto de potencias',f:r`\frac{u_y}{y}=\sqrt{\left(a\frac{u_1}{x_1}\right)^2+\left(b\frac{u_2}{x_2}\right)^2}`,d:r`Para $y=C\,x_1^a\,x_2^b$ con datos independientes. Un cociente tiene exponente negativo y el signo desaparece al elevar al cuadrado.`},
{n:'Fórmula general',f:r`u_y^2=\sum_i\left(\frac{\partial f}{\partial x_i}\right)^2u_i^2`,d:'Datos independientes e incertidumbres pequeñas frente a la curvatura de la función.'},
{n:'Resolución digital',f:r`u=\frac{\delta}{\sqrt{12}}`,d:r`$\delta$ es el paso de la última cifra. Supone una distribución rectangular.`}],
ejemplo:{t:'La densidad del cilindro, con su duda',p:[
r`Vuelve el cilindro de [[F01.01]], ahora con incertidumbres típicas: $m=134,0\pm0,1\ud{g}$, $d=2,000\pm0,005\ud{cm}$ y $h=5,00\pm0,01\ud{cm}$. ¿Es latón?`,
{pasos:[
['Fórmula',r`$\varrho=\dfrac{4m}{\pi d^2h}$. Es un producto de potencias, con exponentes $1$, $-2$ y $-1$.`],
['Incertidumbres relativas',r`Masa, $0,1/134=0,07\ud{\%}$. Diámetro, $0,005/2=0,25\ud{\%}$. Altura, $0,01/5=0,20\ud{\%}$.`],
['Combinarlas',r`$\sqrt{0,07^2+(2\cdot0,25)^2+0,20^2}=0,54\ud{\%}$. El diámetro cuenta doble por estar al cuadrado.`],
['Resultado',r`$\varrho=8,531\ud{g/cm^3}$ y $u=0,0054\cdot8,531=0,046\ud{g/cm^3}$. Se escribe $\varrho=8,53\pm0,05\ud{g/cm^3}$.`],
['Conclusión',r`El intervalo del latón, de 8,4 a 8,7, lo contiene de sobra. El cobre puro, con $8,96$, queda a nueve incertidumbres y se descarta.`]]}],
fin:[r`¿Qué mejorarías? El diámetro aporta $0,50^2/0,54^2\approx85\ud{\%}$ de la varianza. Con un micrómetro que diera $\pm0,001\ud{cm}$, la incertidumbre total bajaría a $0,24\ud{\%}$. Cambiar de balanza no serviría de nada.`],
comprueba:[['hypot(0.1/134,hypot(2*0.005/2,0.01/5))',0.544,'%'],['4*134[g]/(pi*(2[cm])^2*5[cm])',8.531,'g/cm^3'],['4*134[g]/(pi*(2[cm])^2*5[cm])*hypot(0.1/134,hypot(2*0.005/2,0.01/5))',0.0464,'g/cm^3'],['hypot(0.1/134,hypot(2*0.001/2,0.01/5))',0.236,'%']]},
ejercicios:[
{nivel:'base',p:r`Una medida es $25,0\pm0,2\ud{cm}$. ¿Cuál es su incertidumbre relativa?`,calc:'0.2[cm]/(25[cm])',r:0.8,u:'%',pista:'Divide la incertidumbre entre el valor.',sol:r`$0,2/25=0,008=0,8\ud{\%}$.`},
{nivel:'base',p:r`Unes dos tablas de $35,2\pm0,1\ud{cm}$ y $12,4\pm0,1\ud{cm}$. En el peor caso, ¿qué incertidumbre tiene la longitud total?`,calc:'0.1[cm]+0.1[cm]',r:0.2,u:'cm',pista:'En el peor caso, las incertidumbres absolutas se suman.',sol:r`$0,1+0,1=0,2\ud{cm}$. El total es $47,6\pm0,2\ud{cm}$.`},
{nivel:'intermedio',p:r`Calculas una resistencia con $R=V/I$. La tensión tiene una incertidumbre del $3\ud{\%}$ y la intensidad, del $4\ud{\%}$, independientes. ¿Cuál es la de $R$?`,calc:'hypot(3[%],4[%])',r:5,u:'%',pista:'En un cociente se combinan las relativas en cuadratura.',sol:r`$\sqrt{3^2+4^2}=5\ud{\%}$.`},
{nivel:'intermedio',p:r`Con un péndulo de $\ell=1,000\pm0,002\ud{m}$ mides un periodo de $2,006\pm0,005\ud{s}$. ¿Qué incertidumbre tiene $g=4\pi^2\ell/T^2$?`,calc:'L=1[m]; T=2.006[s]; 4*pi^2*L/T^2*hypot(0.002[m]/L,2*0.005[s]/T)',r:0.0527,u:'m/s^2',pista:r`La relativa del periodo cuenta doble. Calcula antes $g$.`,sol:r`$g=9,811\ud{m/s^2}$. Relativas: $0,2\ud{\%}$ y $2\cdot0,249=0,499\ud{\%}$. En cuadratura, $0,537\ud{\%}$. $u=0,00537\cdot9,811=0,0527\ud{m/s^2}$. El resultado es $9,81\pm0,05\ud{m/s^2}$.`},
{nivel:'carrera',p:'Un cronómetro digital muestra centésimas de segundo y redondea a la más próxima. ¿Qué incertidumbre típica aporta la resolución, en milisegundos?',calc:'0.01[s]/sqrt(12)',r:2.89,u:'ms',pista:r`Distribución rectangular de anchura $\delta=10\ud{ms}$.`,sol:r`$u=10/\sqrt{12}=2,89\ud{ms}$. Al cronometrar a mano, el tiempo de reacción la hace irrelevante.`},
{nivel:'carrera',p:r`Sumas dos longitudes con incertidumbres típicas de $0,3$ y $0,4\ud{mm}$ y correlación $\rho=0,5$. ¿Qué incertidumbre tiene la suma?`,calc:'sqrt((0.3[mm])^2+(0.4[mm])^2+2*0.5*0.3[mm]*0.4[mm])',r:0.608,u:'mm',pista:r`Añade el término $2\rho\,u_xu_y$.`,sol:r`$\sqrt{0,09+0,16+2\cdot0,5\cdot0,12}=\sqrt{0,37}=0,608\ud{mm}$. Sin correlación serían $0,5\ud{mm}$. En la resta quedarían $\sqrt{0,13}=0,36\ud{mm}$.`}],
errores:[
['Restar las incertidumbres al restar medidas','Restar valores no quita dudas. En la suma y en la resta se combinan igual.'],
['Tratar una potencia como un producto de medidas independientes',r`Para $x^2$ la relativa se multiplica por 2, no por $\sqrt2$.`],
['Dar demasiadas cifras en la incertidumbre',r`$\pm0,0528734$ no tiene sentido. La propia incertidumbre se conoce con poca precisión. Una o dos cifras bastan.`]],
test:[
['base',r`¿Cómo se escribe bien $24,3278\pm0,214$?`,[r`$24,3278\pm0,2$`,r`$24,3\pm0,2$`,r`$24\pm0,214$`],1,'El valor se corta donde se corta la incertidumbre.'],
['base','El lado de un cubo tiene un 2 % de incertidumbre. ¿Cuánta tiene el volumen?',['2 %','8 %','6 %'],2,'La relativa se multiplica por el exponente, 3.'],
['base','¿Qué indica una incertidumbre?',['El intervalo donde es probable que esté el valor','El fallo que ha cometido quien mide','La diferencia con el valor verdadero'],0,'El valor verdadero no se conoce. Si se conociera, no haría falta medir.'],
['intermedio',r`Dos incertidumbres independientes de 6 y 8 unidades se combinan en una suma. ¿Cuánto da?`,['14','2','10'],2,r`$\sqrt{36+64}=10$.`],
['intermedio',r`En $y=x_1^3\,x_2$, las relativas de $x_1$ y $x_2$ son ambas del 1 %. ¿Cuál domina?`,['Las dos por igual',r`La de $x_1$`,r`La de $x_2$`],1,r`Entra multiplicada por 3 y, en la varianza, por 9.`],
['intermedio',r`¿Qué representa $\frac{\partial f}{\partial x}$ en la propagación?`,[r`La sensibilidad del resultado a $x$`,r`La incertidumbre de $x$`,r`El error sistemático de $x$`],0,'Dice cuánto cambia el resultado por cada unidad que cambia el dato.'],
['carrera','Se restan dos lecturas hechas con el mismo aparato mal calibrado. ¿Qué efecto tiene la correlación positiva?',['Aumenta la incertidumbre','Reduce la incertidumbre','No cambia nada'],1,'El término cruzado entra con signo negativo. El error común se cancela.'],
['carrera','¿Qué es una evaluación de tipo B?',['La que tiene un sesgo sin corregir','La que se obtiene repitiendo la medida','La basada en otra información, como un certificado'],2,'La clasificación se refiere al método para evaluarla.'],
['carrera',r`¿En qué caso falla la fórmula lineal de propagación?`,[r`$y=x^2$ cerca de $x=0$`,r`$y=3x$ en cualquier punto`,r`$y=x_1+x_2$ con datos independientes`],0,'La derivada se anula y la fórmula predice incertidumbre cero.']],
resumen:['Una medida sin incertidumbre está incompleta.','Las incertidumbres independientes se combinan en cuadratura.','En productos y potencias se trabaja con las relativas, multiplicadas por el exponente.','Con datos correlacionados hay que añadir el término cruzado.'],
fuentes:[GUM,['NIST · Propagación del error (inglés)',NIST+'mpc/section5/mpc55.htm'],['Wikipedia · Propagación de errores',wiki('Propagaci%C3%B3n_de_errores')]]
})

ampliar('F01.06',{
minutos:65,
pregunta:'Si repites una medida cien veces, ¿el resultado es cien veces mejor?',
clave:r`Al repetir una medida los valores se reparten alrededor de una media. La **desviación típica** $s$ dice cuánto se dispersa cada medida. La incertidumbre de la media es menor, $s/\sqrt n$. Para reducirla a la mitad hacen falta cuatro veces más medidas.`,
objetivos:['Calcular la media y la desviación típica de una serie de medidas.','Distinguir la dispersión de los datos y la incertidumbre de la media.','Dar un intervalo de confianza con pocas medidas.','Combinar resultados de distinta calidad y tratar los datos sospechosos.'],
requiere:['F01.04','F01.05'],
abre:['F01.07','F17.09','B16.01'],
matematicas:[
{t:'El símbolo de suma',p:[
r`$\sum x_i$ significa «suma todos los valores». Si $x_1=2$, $x_2=5$ y $x_3=8$, $\sum x_i=15$. La media es $\bar x=\frac1n\sum x_i=15/3=5$.`]},
{nivel:'intermedio',t:'Por qué se elevan al cuadrado las desviaciones',p:[
r`Las desviaciones respecto a la media, $x_i-\bar x$, siempre suman cero: unas son positivas y otras negativas. Con 2, 5 y 8 son $-3$, $0$ y $3$. Al elevarlas al cuadrado dejan de cancelarse, $9+0+9=18$. Al final se hace la raíz para volver a la unidad original.`]},
{nivel:'carrera',t:'Esperanza y varianza de una suma',p:[
r`La esperanza $E[x]$ es la media a la larga y la varianza, $\sigma^2=E[(x-\mu)^2]$. Para variables independientes las varianzas se suman, $\mathrm{Var}(x+y)=\sigma_x^2+\sigma_y^2$, y un factor sale al cuadrado, $\mathrm{Var}(ax)=a^2\sigma_x^2$.`]}],
niveles:{
base:[
{t:'Repetir y promediar',p:[
'Cronometra diez veces la misma caída y saldrán diez números distintos. No es que lo hagas mal. Tu dedo no reacciona siempre igual. Unas veces te adelantas y otras te retrasas, y al promediar una cosa compensa la otra.',
r`La **media** es la suma dividida entre el número de medidas. Con $1,42$, $1,45$, $1,43$, $1,46$ y $1,44\ud{s}$ sale $\bar x=7,20/5=1,44\ud{s}$.`,
r`Para una idea rápida de la dispersión basta la mitad del recorrido: la mayor menos la menor, entre dos. Aquí, $(1,46-1,42)/2=0,02\ud{s}$. Es fácil, pero solo mira los dos extremos.`,
'Conviene repetir al menos tres veces. Con una no sabes nada de la dispersión, y con dos que no coinciden no sabes cuál es la rara.']},
{t:'La forma de campana',p:[
'Si repites cientos de veces y cuentas cuántas caen en cada tramo, suele aparecer una campana. Muchas medidas cerca del centro, pocas lejos, y más o menos las mismas a cada lado.',
{figura:grafica({x:[-4,4],y:[0,.45],ejeX:'desviación respecto a la media, en desviaciones típicas',ejeY:'frecuencia',titulo:'Campana normal con la zona entre menos una y más una desviación típica marcada',series:[{f:z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI),nombre:'distribución normal'},{puntos:Array.from({length:41},(_,i)=>{const z=-1+i/20;return [z,Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)]}),relleno:true,nombre:'68 % de las medidas'}]}),pie:'Dos de cada tres medidas caen a menos de una desviación típica de la media.'},
r`La campana se describe con dos números: dónde está el centro, que es la media, y cómo es de ancha, que es la **desviación típica**. En una campana, el $68\ud{\%}$ de los datos queda a menos de una desviación típica, el $95\ud{\%}$ a menos de dos y el $99,7\ud{\%}$ a menos de tres.`]}],
intermedio:[
{t:'La desviación típica',p:[
r`Se calcula con las desviaciones al cuadrado:`,
{f:r`s=\sqrt{\frac{\sum(x_i-\bar x)^2}{n-1}}`},
r`¿Por qué $n-1$ y no $n$? La media se ha sacado de los mismos datos y queda colocada en el sitio que hace mínimas las desviaciones. Dividir entre $n$ daría una dispersión algo pequeña. Dicho de otro modo, una vez fijada la media solo $n-1$ desviaciones son libres: la última se deduce de las demás.`,
r`$s$ es una propiedad del **método de medida**. Al hacer más medidas no baja, sino que se conoce mejor.`]},
{t:'La incertidumbre de la media',p:[
r`Si repites el experimento entero, la media también cambia, pero mucho menos que cada medida. Su desviación típica es`,
{f:r`u(\bar x)=\frac{s}{\sqrt n}`},
r`Esto responde a la pregunta inicial. Con 100 medidas, la incertidumbre de la media es 10 veces menor que la de una sola, no 100. Y pasar de 100 a 400 medidas solo la reduce a la mitad. Llega un momento en que sale mejor cambiar de aparato.`,
r`Hay además un suelo. Los errores sistemáticos no bajan al repetir. Si el cronómetro atrasa un $1\ud{\%}$, un millón de medidas darán un valor muy bien definido y un $1\ud{\%}$ equivocado.`]}],
carrera:[
{t:'De dónde sale la raíz de n',p:[
r`Con medidas independientes de varianza $\sigma^2$, la varianza de la suma es $n\sigma^2$. La media es la suma por $\frac1n$, y ese factor sale al cuadrado:`,
{f:r`\mathrm{Var}(\bar x)=\frac{1}{n^2}\,n\,\sigma^2=\frac{\sigma^2}{n}`},
r`No se ha supuesto ninguna forma para la distribución. Solo independencia y varianza finita. El **teorema central del límite** añade que, cuando $n$ crece, la distribución de $\bar x$ tiende a una normal, aunque los datos no lo sean. Por eso la campana aparece por todas partes: muchos errores son la suma de numerosas causas pequeñas.`,
r`Si las medidas no son independientes la fórmula engaña. Cien lecturas seguidas en un milisegundo de un sensor lento son, en la práctica, la misma lectura repetida cien veces.`]},
{t:'Pocas medidas: la t de Student',p:[
r`Con $n$ pequeño, $s$ es una estimación pobre de $\sigma$. Con cinco datos, la propia $s$ tiene una incertidumbre relativa cercana a $1/\sqrt{2(n-1)}\approx35\ud{\%}$. Usar el factor 1,96 de la normal daría intervalos demasiado estrechos. William Gosset, que publicaba como «Student» por exigencia de la cervecera Guinness, halló la corrección:`,
{f:r`\bar x\pm t_{95,\,n-1}\,\frac{s}{\sqrt n}`},
{tabla:{cab:['Medidas','Grados de libertad',r`$t$ para el 95 %`],filas:[['3','2','4,303'],['4','3','3,182'],['5','4','2,776'],['10','9','2,262'],['30','29','2,045'],['∞','∞','1,960']]}},
r`El «95 %» se refiere al procedimiento. Si se repitiera todo el experimento muchas veces, el 95 % de los intervalos así construidos contendría el valor verdadero.`]},
{t:'Datos de distinta calidad y datos raros',p:[
r`Para combinar resultados independientes $x_i\pm u_i$ se da más peso a los mejores. El peso que hace mínima la incertidumbre es $w_i=1/u_i^2$:`,
{f:r`\bar x_w=\frac{\sum x_i/u_i^2}{\sum1/u_i^2}\qquad\qquad u(\bar x_w)=\frac{1}{\sqrt{\sum1/u_i^2}}`},
r`Antes hay que mirar si los resultados son compatibles entre sí. Promediar dos valores que se contradicen no arregla la contradicción.`,
r`¿Y un dato muy alejado? Primero se busca una causa: una lectura mal copiada, un golpe a la mesa. Si la hay, se descarta y se anota. Si no, se conserva o se dan los resultados con él y sin él. Quitar datos solo porque estropean el resultado es falsearlo. La **mediana** resiste mejor los valores extremos que la media.`]}]},
formulas:[
{n:'Media',f:r`\bar x=\frac1n\sum_{i=1}^n x_i`,d:'La mejor estimación si todas las medidas tienen la misma calidad y no hay sesgo.'},
{n:'Desviación típica de los datos',f:r`s=\sqrt{\frac{\sum(x_i-\bar x)^2}{n-1}}`,d:'Dispersión de una medida individual. En la unidad de los datos.'},
{n:'Incertidumbre de la media',f:r`u(\bar x)=\frac{s}{\sqrt n}`,d:'Medidas independientes. También se llama error estándar.'},
{n:'Media ponderada',f:r`\bar x_w=\frac{\sum w_ix_i}{\sum w_i},\quad w_i=\frac{1}{u_i^2}`,d:r`Resultados independientes y compatibles. Su incertidumbre es $1/\sqrt{\sum w_i}$.`}],
ejemplo:{t:'Cinco periodos de un péndulo',p:[
r`Se han medido $1,42$, $1,45$, $1,43$, $1,46$ y $1,44\ud{s}$. Da el resultado con su incertidumbre típica y con un intervalo del 95 %.`,
{pasos:[
['Media',r`$\bar x=7,20/5=1,440\ud{s}$.`],
['Desviaciones al cuadrado',r`Las desviaciones son $-0,02$, $0,01$, $-0,01$, $0,02$ y $0$. Sus cuadrados suman $0,0010\ud{s^2}$.`],
['Desviación típica',r`$s=\sqrt{0,0010/4}=0,0158\ud{s}$.`],
['Incertidumbre de la media',r`$u=0,0158/\sqrt5=0,0071\ud{s}$. El resultado es $1,440\pm0,007\ud{s}$.`],
['Intervalo del 95 %',r`Con 4 grados de libertad, $t=2,776$. $2,776\cdot0,0071=0,020\ud{s}$. El intervalo va de 1,42 a 1,46 s.`]]}],
fin:['Truco de laboratorio: es mejor cronometrar veinte oscilaciones seguidas y dividir entre veinte. El error del dedo se reparte entre todas y la incertidumbre del periodo baja veinte veces, no la raíz de veinte.'],
comprueba:[['(1.42+1.45+1.43+1.46+1.44)/5',1.44,''],['sqrt((2*(0.02[s])^2+2*(0.01[s])^2)/4)',0.0158,'s'],['sqrt((2*(0.02[s])^2+2*(0.01[s])^2)/4)/sqrt(5)',7.07,'ms'],['2.776*sqrt((2*(0.02[s])^2+2*(0.01[s])^2)/4)/sqrt(5)',0.0196,'s']]},
ejercicios:[
{nivel:'base',p:r`Mides cuatro veces una longitud: 12,4, 12,6, 12,5 y 12,9 cm. ¿Cuál es la media?`,calc:'(12.4[cm]+12.6[cm]+12.5[cm]+12.9[cm])/4',r:12.6,u:'cm',pista:'Suma y divide entre cuatro.',sol:r`$50,4/4=12,6\ud{cm}$.`},
{nivel:'base',p:'Con los datos del ejercicio anterior, ¿cuánto vale la mitad del recorrido?',calc:'(12.9[cm]-12.4[cm])/2',r:0.25,u:'cm',pista:'La mayor menos la menor, entre dos.',sol:r`$(12,9-12,4)/2=0,25\ud{cm}$.`},
{nivel:'intermedio',p:'Ocho medidas dan 2, 4, 4, 4, 5, 5, 7 y 9 mm. ¿Cuánto vale la desviación típica?',calc:'sqrt((9+1+1+1+0+0+4+16)/7)*1[mm]',r:2.14,u:'mm',pista:'La media es 5 mm. Divide entre 7.',sol:r`Los cuadrados de las desviaciones son 9, 1, 1, 1, 0, 0, 4 y 16, que suman 32. $s=\sqrt{32/7}=2,14\ud{mm}$. Entre 8 saldría 2, que se queda corto.`},
{nivel:'intermedio',p:r`Un cronometraje manual tiene $s=0,06\ud{s}$. Haces 36 medidas. ¿Qué incertidumbre tiene la media?`,calc:'0.06[s]/sqrt(36)',r:0.01,u:'s',pista:r`$s/\sqrt n$.`,sol:r`$0,06/6=0,01\ud{s}$.`},
{nivel:'carrera',p:r`Cuatro medidas dan $s=0,80\ud{mm}$. ¿Cuál es la semianchura del intervalo del 95 % para la media? Usa la tabla de la ficha.`,calc:'3.182*0.8[mm]/sqrt(4)',r:1.27,u:'mm',pista:'Con 4 medidas hay 3 grados de libertad.',sol:r`$t=3,182$. $3,182\cdot0,80/2=1,27\ud{mm}$. Con el 1,96 de la normal saldrían $0,78\ud{mm}$, demasiado optimista.`},
{nivel:'carrera',p:r`Dos equipos dan $9,78\pm0,04$ y $9,84\pm0,02\ud{m/s^2}$. ¿Qué incertidumbre tiene la media ponderada?`,calc:'1/sqrt(1/(0.04[m/s^2])^2+1/(0.02[m/s^2])^2)',r:0.0179,u:'m/s^2',pista:r`Los pesos son $1/0,04^2$ y $1/0,02^2$.`,sol:r`Los pesos son 625 y 2500, que suman 3125. $u=1/\sqrt{3125}=0,0179\ud{m/s^2}$. La media ponderada es $9,828$, mucho más cerca del segundo equipo.`}],
errores:[
[r`Confundir $s$ con $s/\sqrt n$`,r`$s$ describe una medida suelta y $s/\sqrt n$, la media. Para saber dónde caerá la próxima medida se usa $s$.`],
['Creer que con muchas medidas se llega a cualquier precisión',r`La mejora va con $\sqrt n$ y no toca los errores sistemáticos.`],
['Tirar los datos que molestan','Sin una causa comprobada, un dato raro forma parte del resultado. A veces es el descubrimiento.']],
test:[
['base','¿Para qué sirve promediar varias medidas?',['Para eliminar el error del aparato','Para reducir el error aleatorio','Para tener más decimales'],1,'El error sistemático del aparato no se va al promediar.'],
['base','En una campana normal, ¿qué parte de los datos queda a menos de una desviación típica de la media?',['Dos de cada tres','La mitad','Casi todos'],0,'El 68 %, más o menos.'],
['base','Dos series tienen la misma media. La primera tiene más desviación típica. ¿Qué significa?',['Que es más exacta','Que tiene más datos','Que está más dispersa'],2,'La desviación típica mide la dispersión.'],
['intermedio','¿Cuántas medidas hacen falta para reducir a la tercera parte la incertidumbre de la media?',['3 veces más','6 veces más','9 veces más'],2,r`$\sqrt9=3$.`],
['intermedio',r`Haces diez veces más medidas con el mismo método. ¿Qué le pasa a $s$?`,['Queda más o menos igual','Se divide entre 10',r`Se divide entre $\sqrt{10}$`],0,r`$s$ describe el método. Lo que baja es $s/\sqrt n$.`],
['intermedio',r`¿Por qué se divide entre $n-1$?`,['Porque se descarta el peor dato','Porque la media sale de los mismos datos','Porque la primera medida no cuenta'],1,r`Dividir entre $n$ subestimaría la dispersión.`],
['carrera',r`¿Qué hace falta para que $\sigma_{\bar x}=\sigma/\sqrt n$?`,['Que los datos sigan una normal',r`Que $n$ sea mayor que 30`,'Que las medidas sean independientes'],2,'Y que la varianza sea finita. La forma de la distribución da igual.'],
['carrera','Un resultado tiene la mitad de incertidumbre que otro. ¿Cuánto más pesa en la media ponderada?',['4 veces','2 veces',r`$\sqrt2$ veces`],0,r`El peso es $1/u^2$.`],
['carrera',r`¿Por qué se usa la $t$ de Student con pocos datos?`,['Porque los datos dejan de ser normales',r`Porque $s$ se conoce mal`,'Porque la media tiene un sesgo'],1,r`La incertidumbre de $s$ obliga a ensanchar el intervalo.`]],
resumen:[r`$s$ mide la dispersión de los datos y $s/\sqrt n$, la incertidumbre de la media.`,r`Reducir la incertidumbre a la mitad cuesta cuatro veces más medidas.`,r`Con pocas medidas, el intervalo se ensancha con la $t$ de Student.`,r`Al combinar resultados, cada uno pesa $1/u^2$.`],
fuentes:[['NIST · Límites de confianza para la media (inglés)',NIST+'eda/section3/eda352.htm'],['NIST · Evaluación de tipo A (inglés)',NIST+'mpc/section5/mpc53.htm'],['Wikipedia · Desviación típica',wiki('Desviaci%C3%B3n_t%C3%ADpica')],['Wikipedia · Error estándar',wiki('Error_est%C3%A1ndar')]]
})

ampliar('F01.07',{
minutos:65,
pregunta:'Tienes diez puntos que casi forman una recta. ¿Cuál es la mejor recta?',
clave:r`Una gráfica enseña de un vistazo lo que una tabla esconde. Si los datos siguen una recta $y=mx+n$, la **pendiente** suele ser la magnitud que buscas. El método de mínimos cuadrados elige la recta que hace más pequeña la suma de los cuadrados de las distancias verticales.`,
objetivos:['Dibujar una gráfica científica correcta y leer su pendiente con unidades.','Convertir una ley curva en una recta con un cambio de variable.','Calcular la recta de mínimos cuadrados y la incertidumbre de su pendiente.','Juzgar un ajuste por sus residuos y no solo por el coeficiente de correlación.'],
requiere:['F01.05','F01.06'],
abre:['F02.04','F17.10','B16.09'],
matematicas:[
{t:'La ecuación de una recta',p:[
r`En $y=mx+n$, $m$ es la pendiente: cuánto sube $y$ cuando $x$ aumenta 1. Se calcula con dos puntos, $m=\frac{y_2-y_1}{x_2-x_1}$. $n$ es la ordenada en el origen, el valor de $y$ cuando $x=0$. La recta que pasa por $(2,\,7)$ y $(6,\,19)$ tiene $m=12/4=3$ y $n=7-3\cdot2=1$.`]},
{nivel:'intermedio',t:'Buscar un mínimo',p:[
r`En el punto más bajo de una curva suave la derivada es cero. Si la función depende de dos variables, son cero las dos derivadas parciales, y se obtiene un sistema de dos ecuaciones.`]},
{nivel:'carrera',t:'Logaritmos para enderezar curvas',p:[
r`$\ln(ab)=\ln a+\ln b$ y $\ln(a^p)=p\ln a$. Así, $y=Ae^{-kx}$ pasa a $\ln y=\ln A-kx$, una recta en $x$. Y $y=Ax^p$ pasa a $\ln y=\ln A+p\ln x$, una recta en $\ln x$.`]}],
niveles:{
base:[
{t:'Una gráfica que se entienda',p:[
{lista:['En el eje horizontal va lo que tú controlas. En el vertical, lo que mides.','Cada eje lleva el nombre de la magnitud y su unidad: «t (s)».','Las escalas son regulares y aprovechan el papel. No hace falta que empiecen en cero.','Los datos son puntos sueltos. No se unen con segmentos, porque entre dos medidas no sabes qué ha pasado.','La línea de tendencia pasa entre los puntos, con más o menos los mismos a cada lado.']},
r`La **pendiente** se calcula con dos puntos de la recta, bien separados, y no con dos datos. Tiene unidades: las del eje vertical entre las del horizontal. En una gráfica de posición frente a tiempo sale en m/s, así que es una velocidad.`]},
{t:'Leer entre los puntos y más allá',p:[
'**Interpolar** es leer un valor entre dos medidas. Suele ser seguro. **Extrapolar** es prolongar la recta fuera de lo medido, y es arriesgado.',
'Un muelle se estira en proporción a la fuerza hasta que se deforma para siempre. Si has medido con pesas de hasta 500 g, la recta no te dice nada de lo que pasará con 20 kg.',
'También conviene mirar los puntos que se salen. Uno solo muy alejado puede ser un error de lectura. Varios que se apartan del mismo modo dicen que la ley no es una recta.']}],
intermedio:[
{t:'Mínimos cuadrados',p:[
r`El **residuo** de cada dato es lo que le falta a la recta para acertar: $e_i=y_i-(mx_i+n)$. Se buscan los $m$ y $n$ que hacen mínima la suma $S=\sum e_i^2$. Al anular las dos derivadas sale`,
{f:r`m=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}=\frac{S_{xy}}{S_{xx}}\qquad\qquad n=\bar y-m\,\bar x`},
r`La segunda ecuación dice que la recta siempre pasa por el punto medio de los datos, $(\bar x,\,\bar y)$.`,
r`El método supone que la incertidumbre importante está en $y$ y que es parecida en todos los puntos. Elevar al cuadrado hace que un dato muy desviado tire mucho de la recta. Por eso hay que mirar la gráfica antes de fiarse del número.`]},
{t:'Enderezar una curva',p:[
r`A ojo es fácil ver si unos puntos forman una recta y muy difícil saber si una curva es una parábola o una exponencial. Por eso se cambia de variable hasta que la teoría prediga una recta.`,
{tabla:{cab:['Ley','Se representa','Pendiente'],filas:[[r`$h=\tfrac12gt^2$`,r`$h$ frente a $t^2$`,r`$g/2$`],[r`$T=2\pi\sqrt{\ell/g}$`,r`$T^2$ frente a $\ell$`,r`$4\pi^2/g$`],[r`$PV=C$`,r`$P$ frente a $1/V$`,r`$C$`]]}},
r`En el caso del péndulo, si los puntos de $T^2$ frente a $\ell$ caen en una recta que pasa por el origen, la ley se cumple y la pendiente da $g$. Si la recta corta al eje fuera del origen, seguramente has medido mal la longitud del hilo, siempre por la misma cantidad. La gráfica descubre el error sistemático.`]}],
carrera:[
{t:'La incertidumbre de la pendiente',p:[
r`Los residuos dan una estimación de la dispersión en $y$. Con dos parámetros ajustados quedan $n_d-2$ grados de libertad, donde $n_d$ es el número de datos:`,
{f:r`s_y=\sqrt{\frac{\sum e_i^2}{n_d-2}}\qquad u(m)=\frac{s_y}{\sqrt{S_{xx}}}\qquad u(n)=s_y\sqrt{\frac{1}{n_d}+\frac{\bar x^2}{S_{xx}}}`},
r`La fórmula de $u(m)$ enseña a diseñar el experimento: cuanto más separados están los valores de $x$, mayor es $S_{xx}$ y mejor se conoce la pendiente.`,
r`$m$ y $n$ están correlacionadas. Si la recta gira un poco alrededor del punto medio, una sube y la otra baja. Al usar las dos en un cálculo posterior hay que incluir la covarianza, $u(m,n)=-\bar x\,u(m)^2$.`]},
{t:'Residuos, r y ji cuadrado',p:[
r`Un coeficiente de correlación $r=0,99$ no prueba que la ley sea una recta. Un trozo de parábola lo consigue sin esfuerzo. Lo que delata un modelo equivocado es la **gráfica de los residuos**. Si están repartidos sin orden alrededor de cero, bien. Si dibujan una U, falta un término cuadrático.`,
r`Cuando cada punto tiene su incertidumbre $u_i$ conocida, se minimiza $\chi^2=\sum(e_i/u_i)^2$, y los puntos mejores pesan más. Si el modelo es bueno y las incertidumbres están bien puestas, cada sumando vale alrededor de 1 y $\chi^2$ se aproxima al número de grados de libertad.`,
{lista:[r`$\chi^2$ mucho mayor: el modelo falla o las incertidumbres son demasiado pequeñas.`,r`$\chi^2$ mucho menor: las incertidumbres están exageradas.`]}]},
{t:'Logaritmos con cuidado',p:[
r`Tomar logaritmos endereza exponenciales y potencias, pero deforma las incertidumbres: $u(\ln y)=u_y/y$. Los puntos con $y$ pequeña quedan con barras enormes y deben pesar menos. Con todos los pesos iguales, la cola de una desintegración, que es la parte más ruidosa, estropea el ajuste. Hoy lo normal es ajustar la curva original con un programa y usar la gráfica logarítmica para mirarla.`]}]},
formulas:[
{n:'Pendiente entre dos puntos',f:r`m=\frac{y_2-y_1}{x_2-x_1}`,d:r`En unidades de $y$ entre unidades de $x$. Usa puntos de la recta alejados entre sí.`},
{n:'Recta de mínimos cuadrados',f:r`m=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\quad n=\bar y-m\bar x`,d:r`Con incertidumbres iguales en $y$ y despreciables en $x$.`},
{n:'Incertidumbre de la pendiente',f:r`u(m)=\sqrt{\frac{\sum e_i^2}{(n_d-2)\,S_{xx}}}`,d:r`$e_i$ son los residuos, $n_d$ el número de datos y $S_{xx}=\sum(x_i-\bar x)^2$.`}],
ejemplo:{t:'La constante de un muelle',p:[
r`Se cuelgan pesos de un muelle y se mide el alargamiento. Con 1, 2, 3, 4 y 5 N se obtienen 2,1, 3,9, 6,2, 7,8 y 10,0 cm. Halla la constante $k$ de la ley $F=k\,x$.`,
{pasos:[
['Qué se representa',r`Se controla la fuerza y se mide el alargamiento. Con $F$ en horizontal, la pendiente es $m=1/k$.`],
['Medias',r`$\bar F=3\ud{N}$ y $\bar x=30,0/5=6,00\ud{cm}$.`],
['Sumas',r`$S_{FF}=4+1+0+1+4=10\ud{N^2}$. $S_{Fx}=7,8+2,1+0+1,8+8,0=19,7\ud{N\,cm}$.`],
['Recta',r`$m=19,7/10=1,97\ud{cm/N}$ y $n=6,00-1,97\cdot3=0,09\ud{cm}$.`],
['Incertidumbre',r`Los residuos son $0,04$, $-0,13$, $0,20$, $-0,17$ y $0,06\ud{cm}$. La suma de sus cuadrados es $0,091$. $s_y=\sqrt{0,091/3}=0,174\ud{cm}$ y $u(m)=0,174/\sqrt{10}=0,055\ud{cm/N}$.`],
['Constante',r`$k=1/m=1/0,0197=50,8\ud{N/m}$. Su incertidumbre relativa es la de $m$, un $2,8\ud{\%}$. $k=50,8\pm1,4\ud{N/m}$.`]]},
{figura:grafica({x:[0,6],y:[0,12],ejeX:'F (N)',ejeY:'x (cm)',titulo:'Alargamiento de un muelle frente a la fuerza, con la recta de mínimos cuadrados',series:[{f:F=>1.97*F+.09,nombre:'recta ajustada'}],marcas:[[1,2.1],[2,3.9],[3,6.2],[4,7.8],[5,10]].map(([x,y])=>({x,y,color:'var(--c2)'}))}),pie:'Los residuos cambian de signo sin orden aparente. La recta describe bien los datos.'}],
fin:[r`Comprobación: la ordenada en el origen debería ser cero. Sale $0,09\ud{cm}$ con una incertidumbre de $0,18\ud{cm}$, así que es compatible.`],
comprueba:[['(-2[N]*-3.9[cm]-1[N]*-2.1[cm]+1[N]*1.8[cm]+2[N]*4[cm])/(10[N^2])',1.97,'cm/N'],['1/(1.97[cm/N])',50.8,'N/m'],['sqrt((0.04^2+0.13^2+0.2^2+0.17^2+0.06^2)/3)',0.174,''],['0.1742[cm]/sqrt(10[N^2])',0.0551,'cm/N'],['0.0551/1.97*50.8[N/m]',1.42,'N/m'],['0.1742[cm]*sqrt(1/5+9/10)',0.183,'cm']]},
ejercicios:[
{nivel:'base',p:'La recta de una gráfica de posición frente a tiempo pasa por (2 s, 7 m) y (6 s, 19 m). ¿Cuánto vale la pendiente?',calc:'(19[m]-7[m])/(6[s]-2[s])',r:3,u:'m/s',pista:'Lo que sube entre lo que avanza.',sol:r`$12\ud{m}/4\ud{s}=3\ud{m/s}$. Es la velocidad.`},
{nivel:'base',p:'Un muelle se alarga 2,0 cm por cada newton, y la relación es proporcional. ¿Qué fuerza lo alarga 15 cm?',calc:'15[cm]/(2[cm/N])',r:7.5,u:'N',pista:'Divide el alargamiento entre la pendiente.',sol:r`$15/2,0=7,5\ud{N}$, si el muelle sigue siendo elástico a ese alargamiento.`},
{nivel:'intermedio',p:r`Al representar $T^2$ frente a la longitud $\ell$ de un péndulo sale una recta de pendiente $4,05\ud{s^2/m}$. ¿Cuánto vale $g$?`,calc:'4*pi^2/(4.05[s^2/m])',r:9.75,u:'m/s^2',pista:r`$T^2=\frac{4\pi^2}{g}\,\ell$.`,sol:r`$g=4\pi^2/4,05=9,75\ud{m/s^2}$.`},
{nivel:'intermedio',p:r`Calcula la pendiente de la recta de mínimos cuadrados para los puntos $(0,\,1)$, $(1,\,3)$ y $(2,\,4)$.`,calc:'((0-1)*(1-8/3)+(2-1)*(4-8/3))/2',r:1.5,u:'',pista:r`$\bar x=1$ e $\bar y=8/3$.`,sol:r`$S_{xy}=(-1)(-1,667)+0+1\cdot1,333=3$ y $S_{xx}=2$. $m=3/2=1,5$.`},
{nivel:'carrera',p:r`La actividad de una muestra cumple $A=A_0e^{-\lambda t}$. En la gráfica de $\ln A$ frente a $t$ la pendiente es $-0,0866\ud{h^{-1}}$. ¿Cuál es el periodo de semidesintegración?`,calc:'ln(2)/0.0866[1/h]',r:8,u:'h',pista:r`$T_{1/2}=\ln2/\lambda$.`,sol:r`$\lambda=0,0866\ud{h^{-1}}$. $T_{1/2}=0,693/0,0866=8\ud{h}$.`},
{nivel:'carrera',p:r`Una magnitud sigue $y=Ax^p$. Cuando $x$ pasa de 2 a 8, $y$ pasa de 3 a 24. ¿Cuánto vale $p$?`,calc:'ln(24/3)/ln(8/2)',r:1.5,u:'',pista:r`Es la pendiente de $\ln y$ frente a $\ln x$.`,sol:r`$p=\frac{\ln8}{\ln4}=\frac{3\ln2}{2\ln2}=1,5$. Es el exponente de la tercera ley de Kepler.`}],
errores:[
['Unir los puntos con segmentos','La línea quebrada sigue el ruido. Lo que buscas es la tendencia.'],
['Calcular la pendiente con dos datos','Los datos llevan error. Usa dos puntos de la recta o, mejor, mínimos cuadrados con todos.'],
[r`Fiarse de un $r$ próximo a 1`,'Una curva suave también da valores muy altos. Hay que mirar los residuos.']],
test:[
['base','¿Qué unidades tiene la pendiente de una gráfica de masa (g) frente a volumen (cm³)?',['g/cm³','g·cm³','cm³/g'],0,'Las del eje vertical entre las del horizontal. Es la densidad.'],
['base','¿Qué es extrapolar?',['Leer un valor entre dos medidas','Quitar los puntos raros','Prolongar la recta fuera de lo medido'],2,'Es arriesgado, porque la ley puede cambiar.'],
['base','¿En qué eje se pone lo que tú controlas?',['En el vertical','En el horizontal','En el que tenga más datos'],1,'La variable independiente va en horizontal.'],
['intermedio','¿Qué hace mínimo el método de mínimos cuadrados?',['La suma de los residuos','El residuo más grande','La suma de los cuadrados de los residuos'],2,'La suma sin cuadrados se anula en muchas rectas malas.'],
['intermedio',r`Con $d=\tfrac12at^2$, ¿qué hay que representar para obtener una recta?`,[r`$d$ frente a $t^2$`,r`$d^2$ frente a $t$`,r`$d$ frente a $1/t$`],0,r`La pendiente es $a/2$.`],
['intermedio','¿Por qué punto pasa siempre la recta de mínimos cuadrados?',['Por el origen','Por la media de los datos','Por el primer dato'],1,r`$n=\bar y-m\bar x$.`],
['carrera','Los residuos de un ajuste lineal dibujan una U. ¿Qué indica?',['Que falta un término en el modelo','Que las incertidumbres son grandes','Que el ajuste es excelente'],0,'Un patrón en los residuos es señal de una curvatura que la recta no recoge.'],
['carrera',r`¿Cómo se mejora $u(m)$ sin cambiar el número de medidas?`,['Juntando los valores de $x$ en el centro','Restando la media a los datos','Separando los valores de $x$'],2,r`$u(m)=s_y/\sqrt{S_{xx}}$ baja al aumentar $S_{xx}$.`],
['carrera',r`Un ajuste con 10 grados de libertad da $\chi^2=60$. ¿Qué conviene pensar?`,['Que el ajuste es muy bueno','Que el modelo o las incertidumbres están mal','Que sobran datos'],1,r`Se esperaba un valor cercano a 10.`]],
resumen:['La pendiente lleva unidades y suele ser la magnitud buscada.','Un cambio de variable adecuado convierte muchas leyes en rectas.',r`Mínimos cuadrados: $m=S_{xy}/S_{xx}$, y la recta pasa por el punto medio.`,'Los residuos dicen si el modelo es bueno. El coeficiente de correlación, no.'],
fuentes:[['NIST · Regresión lineal por mínimos cuadrados (inglés)',NIST+'pmd/section1/pmd141.htm'],['Wikipedia · Mínimos cuadrados',wiki('M%C3%ADnimos_cuadrados')],['Wikipedia · Regresión lineal',wiki('Regresi%C3%B3n_lineal')]]
})

ampliar('F01.08',{
minutos:65,
pregunta:'Dos personas tiran de una caja con 10 newtons cada una. ¿Cuál es la fuerza total?',
clave:r`Depende de hacia dónde tire cada una: puede ser cualquier valor entre 0 y 20 N. Las magnitudes que necesitan dirección se representan con **vectores**. Se suman componente a componente y no sumando sus tamaños.`,
objetivos:['Distinguir magnitudes escalares y vectoriales.','Descomponer un vector y sumar varios.','Calcular e interpretar los productos escalar y vectorial.','Reconocer cómo cambian las componentes al girar los ejes.'],
requiere:['F01.01'],
abre:['F02.01','F03.02','F04.01','F11.01'],
matematicas:[
{t:'Seno, coseno y Pitágoras',p:[
r`En un triángulo rectángulo de hipotenusa $c$, el cateto pegado al ángulo $\theta$ mide $c\cos\theta$ y el de enfrente, $c\sen\theta$. Además, $c^2=a^2+b^2$. Con $c=10$ y $\theta=30^\circ$, los catetos miden 8,66 y 5.`]},
{nivel:'carrera',t:'Determinante de orden 3',p:[
r`El producto vectorial se recuerda desarrollando un determinante por la primera fila:`,
{f:r`\begin{vmatrix}\hat\imath&\hat\jmath&\hat k\\a_x&a_y&a_z\\b_x&b_y&b_z\end{vmatrix}=(a_yb_z-a_zb_y)\,\hat\imath-(a_xb_z-a_zb_x)\,\hat\jmath+(a_xb_y-a_yb_x)\,\hat k`}]}],
niveles:{
base:[
{t:'Con número o con flecha',p:[
r`Hay magnitudes que quedan completas con un número y su unidad: la masa, el tiempo, la temperatura. Son **escalares**. Otras necesitan además una dirección y un sentido: la velocidad, la fuerza, el desplazamiento. Son **vectoriales**.`,
r`Un vector se dibuja como una flecha. Su longitud es el **módulo** o tamaño. La recta en la que está es la dirección, y la punta marca el sentido. Se escribe $\vec F$, y su módulo, $F$ o $|\vec F|$.`,
'Ir a 100 km/h hacia Valencia o hacia Zaragoza es ir igual de rápido, pero no es la misma velocidad.']},
{t:'Sumar flechas',p:[
'Para sumar dos vectores se pone el segundo a continuación del primero. La suma va del principio del primero al final del segundo. También se puede hacer con un paralelogramo: los dos salen del mismo punto y la suma es la diagonal.',
{figura:esquema({alto:220,titulo:'Suma de dos vectores a y b poniendo uno a continuación del otro y con la regla del paralelogramo',piezas:[
['flecha',60,180,180,140,'**a**',{color:'var(--c1)',dx:-60,dy:36}],['flecha',180,140,230,50,'**b**',{color:'var(--c3)',dx:-10,dy:50}],['flecha',60,180,230,50,'**a** + **b**',{color:'var(--c2)',dx:-110,dy:40}],
['flecha',330,180,450,140,'**a**',{color:'var(--c1)',dx:-55,dy:34}],['flecha',330,180,380,90,'**b**',{color:'var(--c3)',dx:-40,dy:40}],['flecha',330,180,500,50,'**a** + **b**',{color:'var(--c2)',dx:0,dy:-14}],['linea',450,140,500,50,{raya:true}],['linea',380,90,500,50,{raya:true}]]}),pie:'Las dos construcciones dan el mismo vector suma.'},
{lista:['Si tiran en el mismo sentido, los módulos se suman: 20 N.','Si tiran en sentidos opuestos, se restan: 0 N.',r`Si forman 90°, se usa Pitágoras: $\sqrt{10^2+10^2}=14,1\ud{N}$.`]},
'Al multiplicar un vector por un número cambia su tamaño. Si el número es negativo, además se da la vuelta.']}],
intermedio:[
{t:'Componentes',p:[
r`Dibujar es lento y poco preciso. Es mejor descomponer cada vector sobre los ejes. Si $\theta$ se mide desde el eje $x$:`,
{f:r`a_x=a\cos\theta\qquad a_y=a\sen\theta\qquad\vec a=a_x\,\hat\imath+a_y\,\hat\jmath`},
r`La suma se hace por separado en cada eje, $\vec a+\vec b=(a_x+b_x)\,\hat\imath+(a_y+b_y)\,\hat\jmath$. Al final se recuperan el módulo, $\sqrt{a_x^2+a_y^2}$, y el ángulo, con $\tg\theta=a_y/a_x$. Hay que mirar el cuadrante: si $a_x$ es negativa, se suman 180° al ángulo de la calculadora.`,
r`Un **vector unitario** mide 1 y solo indica dirección. Se obtiene dividiendo entre el módulo: $\hat a=\vec a/a$. No tiene unidades.`]},
{t:'Producto escalar',p:[
r`Multiplica dos vectores y da un número:`,
{f:r`\vec a\cdot\vec b=ab\cos\theta=a_xb_x+a_yb_y+a_zb_z`},
r`Mide cuánto de un vector va en la dirección del otro. Es máximo si son paralelos, cero si son perpendiculares y negativo si se oponen. En el trabajo de una fuerza, $W=\vec F\cdot\Delta\vec r$, solo cuenta la parte de la fuerza que va a favor del movimiento.`,
r`Igualando las dos expresiones se obtiene el ángulo entre dos vectores sin dibujarlos: $\cos\theta=\frac{\vec a\cdot\vec b}{ab}$.`]}],
carrera:[
{t:'Producto vectorial',p:[
r`Da otro vector, perpendicular a los dos:`,
{f:r`\vec a\times\vec b=(a_yb_z-a_zb_y)\,\hat\imath+(a_zb_x-a_xb_z)\,\hat\jmath+(a_xb_y-a_yb_x)\,\hat k,\qquad|\vec a\times\vec b|=ab\sen\theta`},
r`Su módulo es el área del paralelogramo que forman. El sentido lo da la regla de la mano derecha: los dedos giran de $\vec a$ hacia $\vec b$ y el pulgar señala el resultado. El orden importa, $\vec b\times\vec a=-\vec a\times\vec b$, y el producto de dos vectores paralelos es cero.`,
r`Con él se escriben el momento de una fuerza, $\vec M=\vec r\times\vec F$, y la fuerza magnética, $\vec F=q\,\vec v\times\vec B$. El producto mixto $\vec a\cdot(\vec b\times\vec c)$ da el volumen del paralelepípedo.`]},
{t:'Qué es de verdad un vector',p:[
r`Una lista de números no es un vector. $(\text{masa},\,\text{temperatura},\,\text{edad})$ no lo es. En física, un vector es un objeto cuyas componentes cambian de una manera concreta al girar los ejes. Si se giran un ángulo $\alpha$ en sentido antihorario:`,
{f:r`\begin{pmatrix}a_x'\\a_y'\end{pmatrix}=\begin{pmatrix}\cos\alpha&\sen\alpha\\-\sen\alpha&\cos\alpha\end{pmatrix}\begin{pmatrix}a_x\\a_y\end{pmatrix}`},
r`Las componentes dependen de los ejes. El vector, no. El módulo y el producto escalar salen iguales en cualquier sistema: son **invariantes**. Por eso una ley escrita entre vectores, como $\vec F=m\vec a$, vale con cualquier orientación de los ejes.`,
r`En notación de índices, con suma implícita en el repetido, $a_i'=R_{ij}a_j$, y $\vec a\cdot\vec b=a_ib_i$. La invariancia sale de que $R$ es ortogonal, $R_{ij}R_{ik}=\delta_{jk}$.`]},
{t:'Vectores que no se comportan igual en un espejo',p:[
r`Al invertir los tres ejes, $\vec r\to-\vec r$, los vectores como la velocidad o la fuerza cambian de signo. Son **polares**. Un producto vectorial de dos de ellos no cambia, porque los dos signos se compensan. Es un vector **axial**, como el momento angular, la velocidad angular o el campo magnético.`,
r`Una ecuación no puede igualar uno polar con uno axial si la ley respeta la simetría de espejo. La gravedad y el electromagnetismo la respetan. En 1956 se comprobó que la interacción débil, no.`,
r`Más allá están los **tensores**, que relacionan un vector con otro en distinta dirección: $L_i=I_{ij}\,\omega_j$. El tensor de inercia aparece en [[F03.12]].`]}]},
formulas:[
{n:'Componentes',f:r`a_x=a\cos\theta,\quad a_y=a\sen\theta`,d:r`$\theta$ se mide desde el eje $x$ positivo, en sentido antihorario.`},
{n:'Módulo y dirección',f:r`a=\sqrt{a_x^2+a_y^2+a_z^2},\quad\tg\theta=\frac{a_y}{a_x}`,d:r`La fórmula del ángulo es para el plano. Comprueba el cuadrante.`},
{n:'Producto escalar',f:r`\vec a\cdot\vec b=ab\cos\theta=a_xb_x+a_yb_y+a_zb_z`,d:'Es un número. Su unidad es el producto de las dos.'},
{n:'Producto vectorial',f:r`|\vec a\times\vec b|=ab\sen\theta`,d:'Perpendicular a los dos vectores, con el sentido de la mano derecha.'}],
ejemplo:{t:'Tres cuerdas tiran de una anilla',p:[
r`Tres cuerdas tiran de una anilla en un plano: $60\ud{N}$ a $0^\circ$, $80\ud{N}$ a $120^\circ$ y $50\ud{N}$ a $240^\circ$. ¿Hacia dónde se irá la anilla? ¿Qué cuarta fuerza la dejaría quieta?`,
{pasos:[
['Componentes x',r`$60\cos0^\circ+80\cos120^\circ+50\cos240^\circ=60-40-25=-5\ud{N}$.`],
['Componentes y',r`$0+80\sen120^\circ+50\sen240^\circ=69,3-43,3=26,0\ud{N}$.`],
['Módulo',r`$R=\sqrt{(-5)^2+26,0^2}=26,5\ud{N}$.`],
['Ángulo',r`$\arctan(26,0/{-5})=-79,1^\circ$. Como $R_x<0$ y $R_y>0$, está en el segundo cuadrante: $180^\circ-79,1^\circ=100,9^\circ$.`],
['Fuerza que equilibra',r`La opuesta: $26,5\ud{N}$ a $280,9^\circ$. En componentes, $(5;\,-26,0)\ud{N}$.`]]}],
fin:[r`Comprobación con un dibujo: las cuerdas están separadas 120°. Si las tres tiraran igual, la suma sería cero. Gana la de 80 N, y por eso el resultado apunta cerca de $120^\circ$, desviado hacia la de 60 N.`],
comprueba:[['60[N]+80[N]*cos(120[°])+50[N]*cos(240[°])',-5,'N'],['80[N]*sen(120[°])+50[N]*sen(240[°])',25.98,'N'],['hypot(-5[N],25.98[N])',26.46,'N'],['atan2(25.98[N],-5[N])',100.9,'°']]},
ejercicios:[
{nivel:'base',p:'Caminas 3 km hacia el este y luego 4 km hacia el norte. ¿A qué distancia en línea recta estás del punto de partida?',calc:'hypot(3[km],4[km])',r:5,u:'km',pista:'Los dos desplazamientos forman un ángulo recto.',sol:r`$\sqrt{3^2+4^2}=5\ud{km}$, aunque has andado 7.`},
{nivel:'base',p:'Dos personas tiran de una cuerda en sentidos opuestos, con 120 N y 70 N. ¿Cuánto vale la fuerza total?',calc:'120[N]-70[N]',r:50,u:'N',pista:'Van en la misma dirección y en sentidos contrarios.',sol:r`$120-70=50\ud{N}$, hacia quien tira más fuerte.`},
{nivel:'intermedio',p:r`Tiras de un trineo con una cuerda que forma $37^\circ$ con el suelo, con una fuerza de 50 N. ¿Qué parte de la fuerza es horizontal?`,calc:'50[N]*cos(37[°])',r:39.9,u:'N',pista:'Es el cateto pegado al ángulo.',sol:r`$50\cos37^\circ=39,9\ud{N}$. La vertical, $30,1\ud{N}$, levanta un poco el trineo.`},
{nivel:'intermedio',p:r`¿Qué ángulo forman los vectores $(1,\,2,\,2)$ y $(2,\,-1,\,2)$?`,calc:'acos((2-2+4)/(3*3))',r:63.6,u:'°',pista:'Los dos miden 3.',sol:r`$\vec a\cdot\vec b=2-2+4=4$. $\cos\theta=4/9$ y $\theta=63,6^\circ$.`},
{nivel:'carrera',p:r`¿Qué área tiene el paralelogramo de lados $\vec a=(2,\,3,\,0)$ y $\vec b=(-1,\,4,\,0)$, en metros?`,calc:'2[m]*4[m]-3[m]*(-1[m])',r:11,u:'m^2',pista:r`Es el módulo de $\vec a\times\vec b$, que solo tiene componente $z$.`,sol:r`$a_xb_y-a_yb_x=2\cdot4-3\cdot(-1)=11\ud{m^2}$.`},
{nivel:'carrera',p:r`Aprietas una tuerca con una llave de 25 cm y una fuerza de 40 N, que forma $70^\circ$ con el mango. ¿Qué momento ejerces?`,calc:'25[cm]*40[N]*sen(70[°])',r:9.4,u:'N*m',pista:r`$M=rF\sen\theta$.`,sol:r`$0,25\cdot40\cdot\sen70^\circ=9,40\ud{N\,m}$. Con la fuerza perpendicular al mango serían $10\ud{N\,m}$, el máximo.`}],
errores:[
['Sumar los módulos','Dos fuerzas de 10 N solo suman 20 N si van en el mismo sentido.'],
['Usar siempre el coseno para la componente x','Depende de dónde se mida el ángulo. Si te lo dan desde la vertical, la componente horizontal lleva seno.'],
['Creer que una intensidad de corriente es un vector','Tiene sentido, pero dos corrientes que llegan a un nudo se suman como números. Es escalar. El vector es la densidad de corriente.']],
test:[
['base','¿Cuál de estas magnitudes es vectorial?',['La energía','La fuerza','La temperatura'],1,'Hay que decir hacia dónde empuja.'],
['base','Dos fuerzas miden 3 N y 5 N. ¿Cuál de estos valores no puede tener su suma?',['9 N','2 N','6 N'],0,r`La suma está entre $5-3=2$ y $5+3=8\ud{N}$.`],
['base',r`¿Cómo es el vector $-2\vec a$?`,[r`Igual de largo que $\vec a$ y opuesto`,r`La mitad de largo que $\vec a$`,r`El doble de largo que $\vec a$ y opuesto`],2,'El número cambia el tamaño y el signo, el sentido.'],
['intermedio',r`Un vector tiene $a_x=-3$ y $a_y=3$. ¿Qué ángulo forma con el eje $x$ positivo?`,[r`$-45^\circ$`,r`$45^\circ$`,r`$135^\circ$`],2,'Está en el segundo cuadrante. La calculadora daría −45°.'],
['intermedio',r`¿Cuánto vale $\vec a\cdot\vec b$ si son perpendiculares?`,['Cero',r`$ab$`,r`$-ab$`],0,r`$\cos90^\circ=0$.`],
['intermedio','¿Qué unidades tiene un vector unitario?',['Las del vector original','Ninguna','Metros'],1,'Se divide un vector entre su propio módulo.'],
['carrera',r`¿Cuánto vale $\hat\jmath\times\hat\imath$?`,[r`$\hat k$`,r`$-\hat k$`,'Cero'],1,r`$\hat\imath\times\hat\jmath=\hat k$, y al cambiar el orden cambia el signo.`],
['carrera','Giras los ejes de coordenadas. ¿Qué no cambia?',['Las componentes de un vector','El ángulo de un vector con el eje $x$','El producto escalar de dos vectores'],2,'Es un invariante, igual que los módulos.'],
['carrera','¿Cuál de estos vectores es axial?',['El momento angular','La fuerza','La velocidad'],0,r`$\vec L=\vec r\times\vec p$ no cambia al invertir los tres ejes.`]],
resumen:['Un vector tiene módulo, dirección y sentido.','Los vectores se suman por componentes.','El producto escalar mide la coincidencia de direcciones y el vectorial, el área que abarcan.','Las componentes dependen de los ejes. Los módulos y los productos escalares, no.'],
fuentes:[['OpenStax · Física universitaria, 2.1 Escalares y vectores',OS+'2-1-escalares-y-vectores'],['OpenStax · Física universitaria, 2.2 Sistemas de coordenadas y componentes de un vector',OS+'2-2-sistemas-de-coordenadas-y-componentes-de-un-vector'],['OpenStax · Física universitaria, 2.4 Productos de los vectores',OS+'2-4-productos-de-los-vectores'],['Wikipedia · Producto escalar',wiki('Producto_escalar')]]
})

ampliar('F01.09',{
minutos:55,
pregunta:'La física de Newton es falsa a grandes velocidades. ¿Por qué se sigue enseñando?',
clave:r`Un **modelo** es una descripción simplificada. No hay que preguntar si es verdadero, sino dónde funciona y con qué error. La mecánica de Newton se equivoca en menos de una parte en un billón con un coche, y por eso basta para diseñarlo.`,
objetivos:['Distinguir hipótesis, ley, teoría y modelo.','Decidir qué se puede despreciar y justificarlo con números.','Estimar el error de una aproximación con el primer término que se deja fuera.','Explicar cómo una teoría nueva contiene a la anterior.'],
requiere:['F01.03','F01.05'],
abre:['F02.05','F05.01','F12.01'],
matematicas:[
{t:'Comparar para despreciar',p:[
r`«Despreciable» siempre es respecto a algo. Si $A+B$ se quiere conocer con un $1\ud{\%}$ y $B$ es mil veces menor que $A$, se puede quitar $B$. Si $B$ es diez veces menor, no.`]},
{nivel:'intermedio',t:'Aproximaciones para números pequeños',p:[
r`Si $x$ es mucho menor que 1:`,
{f:r`(1+x)^n\approx1+nx\qquad\sen x\approx x\qquad\cos x\approx1-\tfrac{x^2}{2}\qquad e^x\approx1+x`},
r`Con $x$ en radianes. Son los primeros términos del desarrollo de Taylor. El siguiente término da idea del error. Para $\sen x$ es $-x^3/6$, así que el error relativo es $x^2/6$.`]}],
niveles:{
base:[
{t:'Mapas, no territorios',p:[
'Un mapa del metro no respeta distancias ni curvas, y nadie lo considera falso. Sirve para saber dónde hacer transbordo. Un modelo físico es lo mismo: quita detalles para que se vea lo importante.',
{lista:['Un planeta se trata como un **punto** al calcular su órbita, y como una **esfera** al calcular su gravedad.','Un gas se trata como **bolitas** que chocan.','Un suelo se trata como **perfectamente liso** o con un rozamiento constante.']},
'La pregunta útil es qué has dejado fuera y si importa. Al estudiar un viaje de Madrid a Sevilla, un coche es un punto. Al estudiar si vuelca en una curva, no.']},
{t:'Hipótesis, ley y teoría',p:[
{tabla:{cab:['Palabra','Qué es','Ejemplo'],filas:[['Hipótesis','Una respuesta provisional que se puede poner a prueba','«El periodo no depende de la masa»'],['Ley','Una regularidad comprobada, casi siempre una fórmula',r`$F=kx$ en un muelle`],['Teoría','Un conjunto de ideas que explica muchas leyes a la vez','La teoría cinética de los gases'],['Modelo','Una representación simplificada de un caso concreto','El gas como bolitas sin tamaño']]}},
'En la calle, «teoría» significa suposición. En ciencia es lo contrario: lo más sólido que hay. Una teoría no asciende a ley cuando se confirma. Son cosas distintas: la ley dice qué pasa y la teoría, por qué.',
'Una idea científica debe **arriesgarse**. Tiene que decir algo que podría salir mal en un experimento. Una afirmación compatible con cualquier resultado no explica nada.']}],
intermedio:[
{t:'Todo modelo tiene un territorio',p:[
r`Cada ley lleva escrito, aunque no se diga, un rango de validez. Fuera de él deja de funcionar:`,
{tabla:{cab:['Ley o modelo','Funciona si','Falla cuando'],filas:[[r`$g=9,81\ud{m/s^2}$ constante`,'La altura es pequeña frente al radio de la Tierra','Se estudia un satélite'],[r`Ley de Hooke, $F=kx$`,'El muelle no se deforma de forma permanente','Se estira demasiado'],['Gas ideal','Hay poca presión y no hace mucho frío','El gas está a punto de licuarse'],['Mecánica de Newton','La velocidad es mucho menor que la de la luz y el objeto no es de tamaño atómico','Se estudia un electrón rápido o un átomo'],['Caída sin aire','La velocidad es mucho menor que la velocidad límite','Cae una pluma']]}},
r`Una medida que se aparta de la predicción no siempre refuta la teoría. A menudo indica que has salido del territorio del modelo.`]},
{t:'¿Cuánto me equivoco?',p:[
r`El error de una aproximación se estima con el primer término que se deja fuera. El péndulo es el ejemplo clásico. Para oscilaciones pequeñas $T_0=2\pi\sqrt{\ell/g}$. Si la amplitud es $\theta_0$, en radianes, el periodo es algo mayor:`,
{f:r`T=T_0\left(1+\frac{\theta_0^2}{16}+\dots\right)`},
r`Con $\theta_0=10^\circ=0,175\ud{rad}$, la corrección es de $0,19\ud{\%}$. Si tu cronómetro falla en un $1\ud{\%}$, no la verás. Con $\theta_0=60^\circ$ ronda el $7\ud{\%}$ y ya no se puede ignorar.`,
'La regla es sencilla: el modelo es lo bastante bueno si su error es bastante menor que la incertidumbre de tus medidas o que la precisión que necesitas.']}],
carrera:[
{t:'El parámetro pequeño',p:[
r`Detrás de cada aproximación hay un número adimensional que debe ser pequeño. Buscarlo es la mitad del trabajo de un físico:`,
{tabla:{cab:['Aproximación','Parámetro','Primera corrección relativa'],filas:[['Mecánica clásica',r`$\beta^2=v^2/c^2$`,r`$\tfrac34\beta^2$ en la energía cinética`],[r`$g$ constante`,r`$h/R_T$`,r`$-2h/R_T$`],['Péndulo pequeño',r`$\theta_0$`,r`$\theta_0^2/16$ en el periodo`],['Caída sin aire',r`$v/v_L$`,r`$(v/v_L)^2$ en la aceleración`],['Óptica de rayos',r`$\lambda/a$`,r`Difracción, con ángulos del orden de $\lambda/a$`]]}},
r`La mecánica de Newton no es «falsa». Es el límite de la relatividad cuando $\beta\to0$. A 120 km/h, $\beta^2\approx1,2\cdot10^{-14}$. Este es el **principio de correspondencia**: una teoría nueva debe reproducir a la anterior allí donde esta funcionaba.`]},
{t:'Fundamental y efectivo',p:[
r`Para calcular el sonido no hacen falta átomos. Basta el aire como un medio continuo con densidad y presión. Es una **teoría efectiva**: usa las variables adecuadas a su escala y resume todo lo que ocurre por debajo en unos pocos parámetros medidos, como la viscosidad.`,
r`El modelo de medio continuo vale mientras el tamaño $L$ del problema sea mucho mayor que el recorrido libre medio $\ell$ de las moléculas. El parámetro es el número de Knudsen, $\mathrm{Kn}=\ell/L$. En el aire de una habitación $\ell\approx70\ud{nm}$ y no hay problema. En la alta atmósfera $\ell$ se mide en metros o kilómetros, y hay que volver a las moléculas.`]},
{t:'Elegir entre modelos',p:[
r`Un polinomio de grado 9 pasa exactamente por diez puntos cualesquiera. No ha entendido nada: se ha aprendido el ruido y predice disparates entre un punto y otro. Es el **sobreajuste**.`,
{lista:['Un modelo se juzga por lo que predice en datos que **no** se usaron para ajustarlo.',r`Cada parámetro nuevo tiene que ganarse el sitio. Criterios como $\chi^2$ por grado de libertad o el de Akaike penalizan los parámetros de más.`,'A igualdad de aciertos se prefiere el modelo con menos supuestos. Es una regla de prudencia, no una ley de la naturaleza.']},
r`Un modelo útil también dice cuándo dejar de creerlo. Si alguien da una predicción sin su rango de validez, le falta la mitad del trabajo.`]}]},
formulas:[
{n:'Aproximación binómica',f:r`(1+x)^n\approx1+nx`,d:r`Para $|x|\ll1$. El error es del orden de $\tfrac{n(n-1)}{2}x^2$.`},
{n:'Ángulo pequeño',f:r`\sen\theta\approx\theta`,d:r`En radianes. El error relativo es $\theta^2/6$, un $0,5\ud{\%}$ a $10^\circ$.`},
{n:'Péndulo de amplitud moderada',f:r`T\approx2\pi\sqrt{\frac{\ell}{g}}\left(1+\frac{\theta_0^2}{16}\right)`,d:r`$\theta_0$ en radianes. Vale hasta unos $60^\circ$ con error menor que el $1\ud{\%}$.`},
{n:'Gravedad a una altura h',f:r`\frac{g(h)}{g_0}=\left(\frac{R_T}{R_T+h}\right)^2\approx1-\frac{2h}{R_T}`,d:r`$R_T=6371\ud{km}$. La aproximación pide $h\ll R_T$.`}],
ejemplo:{t:'¿Se puede ignorar el aire?',p:[
r`Dejas caer desde 2 m una bola de acero de 2 cm de diámetro y una pelota de ping-pong. La velocidad límite de la pelota es de unos $9\ud{m/s}$. ¿Vale el modelo de caída sin aire para las dos? Usa $\varrho_{\text{aire}}=1,2\ud{kg/m^3}$, $\varrho_{\text{acero}}=7800\ud{kg/m^3}$ y un coeficiente de arrastre $C=0,47$.`,
{pasos:[
['Parámetro pequeño',r`El arrastre crece con $v^2$ e iguala al peso a la velocidad límite. Por tanto, arrastre entre peso es $(v/v_L)^2$.`],
['Velocidad al llegar',r`Sin aire, $v=\sqrt{2gh}=\sqrt{2\cdot9,81\cdot2}=6,26\ud{m/s}$.`],
['Velocidad límite del acero',r`$v_L=\sqrt{\frac{8\,\varrho_{\text{ac}}\,R\,g}{3\,C\,\varrho_{\text{aire}}}}=\sqrt{\frac{8\cdot7800\cdot0,01\cdot9,81}{3\cdot0,47\cdot1,2}}=60\ud{m/s}$.`],
['Acero',r`$(6,26/60)^2=0,011$. Al final de la caída el aire quita un $1\ud{\%}$ de la aceleración. El modelo vale.`],
['Ping-pong',r`$(6,26/9)^2=0,48$. El arrastre llega a la mitad del peso. El modelo no vale.`]]}],
fin:[r`Fíjate en el orden. Primero se usa el modelo simple y luego se comprueba con sus propios resultados si estaba justificado. Con la pelota sale que no, y hay que usar la caída con aire de [[F02.05]].`],
comprueba:[['sqrt(2*g*2[m])',6.26,'m/s'],['sqrt(8*7800[kg/m^3]*1[cm]*g/(3*0.47*1.2[kg/m^3]))',60.1,'m/s'],['(6.264/60.15)^2',1.084,'%'],['(6.264/9)^2',0.484,''],['(10[°])^2/16',0.19,'%']]},
ejercicios:[
{nivel:'base',p:'Una vela de 20 cm se consume a un ritmo constante de 2,5 cm por hora. Según ese modelo, ¿cuánto dura encendida?',calc:'20[cm]/(2.5[cm/h])',r:8,u:'h',pista:'Divide la longitud entre el ritmo.',sol:r`$20/2,5=8\ud{h}$. El modelo supone que la vela tiene el mismo grosor en toda su altura y que no hay corrientes de aire.`},
{nivel:'base',p:'Un modelo predice 45,0 y la medida da 46,8. ¿Cuál es la diferencia relativa respecto a la predicción?',calc:'(46.8-45)/45',r:4,u:'%',pista:'Divide la diferencia entre la predicción.',sol:r`$1,8/45,0=0,04=4\ud{\%}$. Si la medida tenía una incertidumbre del $1\ud{\%}$, el modelo se queda corto.`},
{nivel:'intermedio',p:r`¿Qué error relativo se comete al sustituir $\sen\theta$ por $\theta$ para $\theta=15^\circ$?`,calc:'t=15[°]; (t-sen(t))/sen(t)',r:1.15,u:'%',pista:'Pasa el ángulo a radianes y compara con el seno.',sol:r`$15^\circ=0,2618\ud{rad}$ y $\sen15^\circ=0,2588$. $(0,2618-0,2588)/0,2588=1,15\ud{\%}$. La estimación $\theta^2/6$ da $1,14\ud{\%}$.`},
{nivel:'intermedio',p:'Un avión vuela a 10 km de altura. ¿En qué porcentaje es menor la gravedad allí que en el suelo? El radio terrestre es 6371 km.',calc:'1-(6371[km]/(6381[km]))^2',r:0.313,u:'%',pista:r`$g\propto1/r^2$, con $r$ desde el centro de la Tierra.`,sol:r`$1-(6371/6381)^2=0,00313=0,313\ud{\%}$. Con la aproximación, $2h/R_T=0,314\ud{\%}$.`},
{nivel:'carrera',p:r`Un péndulo oscila con una amplitud de $30^\circ$. ¿En qué porcentaje es mayor su periodo que el de oscilaciones pequeñas, a primer orden?`,calc:'(30[°])^2/16',r:1.71,u:'%',pista:r`$\theta_0^2/16$, con el ángulo en radianes.`,sol:r`$\theta_0=0,5236\ud{rad}$. $0,5236^2/16=0,0171=1,71\ud{\%}$. El valor exacto es $1,74\ud{\%}$.`},
{nivel:'carrera',p:r`Una partícula va a $0,2\,c$. ¿Qué corrección relativa a la energía cinética clásica da el primer término relativista?`,calc:'3/4*0.2^2',r:3,u:'%',pista:r`$\tfrac34\beta^2$.`,sol:r`$\tfrac34\cdot0,04=0,03=3\ud{\%}$. Sale de desarrollar $(\gamma-1)mc^2=\tfrac12mv^2\left(1+\tfrac34\beta^2+\dots\right)$.`}],
errores:[
['Decir que algo es «solo una teoría»','En ciencia, una teoría explica muchos hechos y ha superado muchas pruebas. La palabra para una suposición es hipótesis.'],
['Despreciar sin comparar','«El aire no influye» no es una explicación. Hay que dividir el arrastre entre el peso y ver cuánto sale.'],
['Creer que más parámetros es mejor','Con suficientes parámetros se ajusta cualquier cosa, también el ruido. Lo que cuenta es predecir.']],
test:[
['base','¿Qué es un modelo físico?',['Una copia exacta de la realidad','Una descripción simplificada y útil','Una maqueta a escala'],1,'Quita detalles para poder calcular. Su valor está en lo que predice.'],
['base','¿Qué diferencia hay entre una ley y una teoría?',['La ley describe y la teoría explica','La ley está probada y la teoría, no','Ninguna, son lo mismo'],0,'Una teoría confirmada no se convierte en ley.'],
['base','¿Cuál de estas afirmaciones se puede poner a prueba?',['Todo ocurre por algún motivo','Hay cosas que nunca sabremos','Las bolas caen igual de rápido en el vacío'],2,'Es la única que un experimento podría desmentir.'],
['intermedio','Una medida no coincide con la ley de los gases ideales a muy alta presión. ¿Qué es lo más probable?',['Que la medida esté mal','Que se haya salido del rango de validez','Que los gases no estén hechos de moléculas'],1,'El gas ideal supone que las moléculas no ocupan sitio.'],
['intermedio',r`Tu cronómetro tiene una incertidumbre del 2 %. ¿Importa una corrección del 0,1 %?`,['Sí, siempre hay que incluirla','Solo si es positiva','No, queda tapada por la incertidumbre'],2,'La corrección es veinte veces menor que lo que puedes distinguir.'],
['intermedio',r`¿A qué se aproxima $(1+x)^3$ si $x=0,01$?`,[r`$1,03$`,r`$1,01$`,r`$1,30$`],0,r`$1+3x=1,03$. El valor exacto es $1,0303$.`],
['carrera','¿Qué dice el principio de correspondencia?',['Que cada ley tiene una excepción','Que dos teorías rivales son equivalentes','Que la teoría nueva contiene a la vieja como límite'],2,r`La relatividad da la mecánica de Newton cuando $v\ll c$.`],
['carrera','Un modelo con muchos parámetros clava los datos y falla con datos nuevos. ¿Cómo se llama?',['Sobreajuste','Error sistemático','Cancelación'],0,'Ha ajustado el ruido en lugar de la regularidad.'],
['carrera','¿Cuándo deja de valer tratar el aire como un medio continuo?',['Cuando se mueve despacio',r`Cuando el recorrido libre medio se acerca al tamaño del problema`,'Cuando está a temperatura ambiente'],1,'El número de Knudsen deja de ser pequeño.']],
resumen:['Un modelo no es verdadero o falso. Es útil dentro de un rango.','El error de una aproximación se estima con el primer término que se desprecia.','Detrás de cada aproximación hay un número adimensional pequeño.','Un modelo se juzga por lo que predice en datos nuevos.'],
fuentes:[['OpenStax · Física universitaria, 1.1 El alcance y la escala de la Física',OS+'1-1-el-alcance-y-la-escala-de-la-fisica'],['Wikipedia · Modelo físico',wiki('Modelo_f%C3%ADsico')],['Wikipedia · Ley científica',wiki('Ley_cient%C3%ADfica')]]
})

ampliar('F01.10',{
minutos:60,
pregunta:'¿Cómo se define un kilogramo sin tener ninguna pesa?',
clave:r`Desde el 20 de mayo de 2019 las unidades no dependen de ningún objeto. Se ha fijado el valor exacto de siete **constantes**, como la velocidad de la luz o la constante de Planck, y las unidades se deducen de ellas. Cualquier laboratorio del mundo puede reproducirlas.`,
objetivos:['Explicar cómo se definen hoy el segundo, el metro y el kilogramo.','Distinguir constantes exactas y constantes medidas.','Usar las constantes fundamentales en cálculos con unidades.','Describir la balanza de Kibble y el sentido de las unidades de Planck.'],
requiere:['F01.01','F01.03','F01.05'],
abre:['F12.01','F13.01','Q01.01'],
matematicas:[
{t:'Despejar una unidad',p:[
r`Si se decide que $c=299\,792\,458\ud{m/s}$ exactamente, el metro queda fijado: $1\ud{m}=\frac{c}{299\,792\,458}\ud{s}$, es decir, lo que recorre la luz en $1/299\,792\,458$ segundos. Se ha despejado la unidad como si fuera una incógnita.`]},
{nivel:'carrera',t:'Combinar constantes por sus dimensiones',p:[
r`Con $[c]=L\,T^{-1}$, $[\hbar]=M\,L^2T^{-1}$ y $[G]=M^{-1}L^3T^{-2}$ hay un solo producto con dimensión de masa. $\hbar c/G$ tiene dimensiones $\frac{M\,L^3T^{-2}}{M^{-1}L^3T^{-2}}=M^2$. Su raíz es una masa.`]}],
niveles:{
base:[
{t:'De una barra de metal a la luz',p:[
r`El metro nació como la diezmillonésima parte de la distancia del polo al ecuador. Luego fue la longitud de una barra de platino e iridio guardada cerca de París. El kilogramo fue, hasta 2019, la masa de un cilindro del mismo metal.`,
'Un objeto patrón tiene tres problemas. Se puede perder o dañar. Solo está en un sitio. Y cambia: al comparar el kilogramo de París con sus copias se vio que, en un siglo, se habían separado unos 50 microgramos. Como el patrón pesaba un kilo por definición, no había forma de saber quién había cambiado.',
'La solución fue usar algo que es igual en todas partes y siempre: las constantes de la naturaleza.']},
{t:'Las definiciones de hoy',p:[
{lista:[r`**Segundo**: $9\,192\,631\,770$ oscilaciones de la radiación de una transición concreta del átomo de cesio 133. Un reloj atómico las cuenta.`,r`**Metro**: lo que recorre la luz en el vacío en $1/299\,792\,458$ de segundo.`,r`**Kilogramo**: se deduce de fijar la constante de Planck, $h=6,626\,070\,15\cdot10^{-34}\ud{J\,s}$.`]},
'¿Por qué números tan feos? Para que el metro y el kilogramo nuevos midieran lo mismo que los viejos. Si se hubiera elegido un número redondo, habría que cambiar todas las reglas y balanzas del planeta.',
'Para ti no cambia nada: un kilo de manzanas sigue siendo un kilo de manzanas.']}],
intermedio:[
{t:'Las siete constantes que definen el SI',p:[
{tabla:{cab:['Constante','Valor exacto','Unidad que fija'],filas:[
[r`Frecuencia del cesio, $\Delta\nu_{\mathrm{Cs}}$`,r`$9\,192\,631\,770\ud{Hz}$`,'segundo'],[r`Velocidad de la luz, $c$`,r`$299\,792\,458\ud{m/s}$`,'metro'],[r`Constante de Planck, $h$`,r`$6,626\,070\,15\cdot10^{-34}\ud{J\,s}$`,'kilogramo'],
[r`Carga elemental, $e$`,r`$1,602\,176\,634\cdot10^{-19}\ud{C}$`,'amperio'],[r`Constante de Boltzmann, $k$`,r`$1,380\,649\cdot10^{-23}\ud{J/K}$`,'kelvin'],[r`Constante de Avogadro, $N_A$`,r`$6,022\,140\,76\cdot10^{23}\ud{mol^{-1}}$`,'mol'],
[r`Eficacia luminosa, $K_{\mathrm{cd}}$`,r`$683\ud{lm/W}$`,'candela']]}},
r`Las unidades se encadenan. El segundo sale del cesio. El metro necesita el segundo. Y el kilogramo necesita los dos, porque $\mathrm{J\,s=kg\,m^2\,s^{-1}}$.`,
r`Al ser exactas, estas constantes no tienen incertidumbre. Tampoco la tiene la constante de los gases, $R=N_A\,k=8,314\,462\,618\dots\ud{J/(mol\,K)}$, que es su producto.`]},
{t:'Exactas y medidas',p:[
r`Las demás constantes se siguen midiendo. El comité CODATA revisa todos los experimentos y publica un juego de valores recomendados. Estos son de la edición de 2022:`,
{tabla:{cab:['Constante','Valor','Incertidumbre relativa'],filas:[
[r`Masa del electrón, $m_e$`,r`$9,109\,383\,7139(28)\cdot10^{-31}\ud{kg}$`,r`$3\cdot10^{-10}$`],[r`Masa del protón, $m_p$`,r`$1,672\,621\,925\,95(52)\cdot10^{-27}\ud{kg}$`,r`$3\cdot10^{-10}$`],
[r`Permitividad del vacío, $\varepsilon_0$`,r`$8,854\,187\,8188(14)\cdot10^{-12}\ud{F/m}$`,r`$1,6\cdot10^{-10}$`],[r`Constante de gravitación, $G$`,r`$6,674\,30(15)\cdot10^{-11}\ud{m^3\,kg^{-1}\,s^{-2}}$`,r`$2\cdot10^{-5}$`]]}},
r`Las cifras entre paréntesis son la incertidumbre de las últimas. $G$ destaca: se conoce cien mil veces peor que las otras. La gravedad entre objetos de laboratorio es debilísima y no se puede apantallar. Los distintos experimentos ni siquiera coinciden dentro de sus incertidumbres.`]}],
carrera:[
{t:'La balanza de Kibble',p:[
r`¿Cómo se pasa de $h$ a una masa? Con una balanza que compara potencia mecánica y eléctrica en dos pasos:`,
{lista:[r`**Pesada**: una bobina de longitud $\ell$ en un campo $B$, con una corriente $I$, sostiene la masa. $mg=B\ell\,I$.`,r`**Movimiento**: la misma bobina se mueve a velocidad $v$ sin corriente externa y se mide la tensión inducida. $U=B\ell\,v$.`]},
r`Al dividir desaparece $B\ell$, que es lo más difícil de medir:`,
{f:r`mg\,v=U\,I`},
r`La tensión y la resistencia se miden con dos fenómenos cuánticos: el efecto Josephson, $U=n\,f\,\frac{h}{2e}$, y el efecto Hall cuántico, $R=\frac{h}{i\,e^2}$, con $n$ e $i$ enteros. En el producto $UI=U\,U'/R$ se cancela $e$ y queda $h$ por frecuencias al cuadrado. Así, $m=\frac{UI}{gv}$ liga la masa con la constante de Planck.`,
r`El otro camino cuenta átomos en una esfera de silicio 28 casi perfecta. Que los dos métodos coincidieran en unas pocas partes en cien millones fue lo que permitió cambiar la definición.`]},
{t:'Lo que se dejó de fijar',p:[
r`Antes de 2019 la permeabilidad del vacío valía exactamente $\mu_0=4\pi\cdot10^{-7}\ud{N/A^2}$, porque así se definía el amperio. Hoy se fija $e$, y $\mu_0$ pasa a medirse, a través de la **constante de estructura fina**:`,
{f:r`\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}=\frac{\mu_0e^2c}{2h}\approx\frac{1}{137,036}`},
r`$\alpha$ no tiene dimensión. Vale lo mismo en cualquier sistema de unidades y mide la intensidad de la interacción electromagnética. No se puede fijar por convenio: hay que medirla. De igual modo, la masa molar del carbono 12 ya no es exactamente $12\ud{g/mol}$, aunque la diferencia es de unas partes en diez mil millones.`,
r`Preguntar si ha cambiado una constante con dimensiones, como $c$, tiene trampa, porque podrían haber cambiado las reglas. La pregunta con sentido se hace sobre números sin dimensión, como $\alpha$ o $m_p/m_e$. Los límites actuales indican que, si varían, es menos de una parte en $10^{16}$ al año.`]},
{t:'Las unidades de Planck',p:[
r`Con $c$, $\hbar$ y $G$ se forma una masa, una longitud y un tiempo sin recurrir a nada humano:`,
{f:r`m_P=\sqrt{\frac{\hbar c}{G}}\qquad\ell_P=\sqrt{\frac{\hbar G}{c^3}}\approx1,6\cdot10^{-35}\ud{m}\qquad t_P=\frac{\ell_P}{c}\approx5,4\cdot10^{-44}\ud{s}`},
r`Marcan la escala en la que se espera que la gravedad y la mecánica cuántica pesen lo mismo, y donde las teorías actuales dejan de bastar. No está demostrado que sean la longitud o el tiempo mínimos posibles, aunque se lea a menudo.`]}]},
formulas:[
{n:'Definición del metro',f:r`1\ud{m}=\frac{c}{299\,792\,458}\ud{s}`,d:r`Con $c$ exacta por definición.`},
{n:'Balanza de Kibble',f:r`m=\frac{U\,I}{g\,v}`,d:r`$U$ es la tensión inducida al mover la bobina a velocidad $v$, e $I$, la corriente que sostiene la masa.`},
{n:'Constante de los gases',f:r`R=N_A\,k`,d:r`Exacta desde 2019. $8,314\ud{J/(mol\,K)}$.`},
{n:'Estructura fina',f:r`\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}`,d:'No tiene dimensión. Su valor se mide.'}],
ejemplo:{t:'Contar los átomos de un kilogramo',p:[
r`Una esfera de silicio 28 tiene $93,7\ud{mm}$ de diámetro. El silicio cristaliza en cubos de lado $a=543,102\ud{pm}$ con 8 átomos cada uno, y su masa molar es $27,977\ud{g/mol}$. ¿Cuántos átomos hay y qué masa tiene la esfera?`,
{pasos:[
['Volumen',r`$V=\tfrac43\pi R^3=\tfrac43\pi\,(0,04685)^3=4,307\cdot10^{-4}\ud{m^3}$.`],
['Volumen de un cubo',r`$a^3=(5,43102\cdot10^{-10})^3=1,602\cdot10^{-28}\ud{m^3}$.`],
['Átomos',r`$N=8V/a^3=2,15\cdot10^{25}$.`],
['Cantidad de sustancia',r`$n=N/N_A=2,151\cdot10^{25}/6,022\cdot10^{23}=35,72\ud{mol}$.`],
['Masa',r`$m=35,72\cdot27,977=999\ud{g}$. Un kilogramo, con la precisión de los datos.`]]}],
fin:[r`En el experimento real el diámetro se mide con un error menor que un nanómetro y se corrigen la capa de óxido y los defectos del cristal. Antes de 2019 servía para medir $N_A$. Ahora que $N_A$ y $h$ son exactas, el mismo experimento sirve para medir masas.`],
comprueba:[['4/3*pi*(93.7[mm]/2)^3',430.7,'cm^3'],['8*4/3*pi*(93.7[mm]/2)^3/(543.102[pm])^3',2.151e25,''],['8*4/3*pi*(93.7[mm]/2)^3/(543.102[pm])^3/(6.02214076e23[1/mol])*27.977[g/mol]',999.3,'g']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos nanosegundos tarda la luz en recorrer 1 m en el vacío?',calc:'1[m]/(299792458[m/s])',r:3.34,u:'ns',pista:r`$t=d/c$.`,sol:r`$1/299\,792\,458=3,34\cdot10^{-9}\ud{s}=3,34\ud{ns}$.`},
{nivel:'base',p:'La Luna está a unos 384 400 km. ¿Cuántos segundos tarda en llegar la luz que refleja?',calc:'384400[km]/(299792458[m/s])',r:1.28,u:'s',pista:'Pasa la distancia a metros.',sol:r`$3,844\cdot10^8/2,998\cdot10^8=1,28\ud{s}$. La distancia a la Luna se mide justo así, con pulsos de láser.`},
{nivel:'intermedio',p:'¿Qué carga total tiene un mol de electrones, en valor absoluto?',calc:'6.02214076e23[1/mol]*1.602176634e-19[C]*1[mol]',r:96500,u:'C',pista:r`Multiplica $N_A$ por $e$.`,sol:r`$6,022\cdot10^{23}\cdot1,602\cdot10^{-19}=96\,485\ud{C}$, unos $96\,500\ud{C}$. Es la constante de Faraday, y ahora también es exacta.`},
{nivel:'intermedio',p:r`La energía térmica típica es $kT$. ¿Cuántos milielectronvoltios son a 300 K?`,calc:'1.380649e-23[J/K]*300[K]',r:25.9,u:'meV',pista:r`$1\ud{eV}=1,602\cdot10^{-19}\ud{J}$.`,sol:r`$kT=1,381\cdot10^{-23}\cdot300=4,14\cdot10^{-21}\ud{J}$. Entre $1,602\cdot10^{-19}$ son $0,0259\ud{eV}=25,9\ud{meV}$.`},
{nivel:'carrera',p:r`En una balanza de Kibble se miden $U=1,02\ud{V}$ con la bobina a $2,00\ud{mm/s}$, e $I=9,62\ud{mA}$ al sostener la masa. Con $g=9,81\ud{m/s^2}$, ¿qué masa hay en el plato?`,calc:'1.02[V]*9.62[mA]/(g*2[mm/s])',r:0.5,u:'kg',pista:r`$m=UI/(gv)$.`,sol:r`$UI=9,81\cdot10^{-3}\ud{W}$ y $gv=0,01962\ud{m^2/s^3}$. $m=0,5\ud{kg}$. En la práctica $g$ se mide en el mismo sitio con nueve cifras.`},
{nivel:'carrera',p:r`Calcula la masa de Planck, $\sqrt{\hbar c/G}$, en microgramos. Usa $\hbar=h/2\pi$.`,calc:'sqrt(6.62607015e-34[J*s]/(2*pi)*299792458[m/s]/(6.6743e-11[m^3/kg/s^2]))',r:21.8,u:'μg',pista:r`$\hbar=1,055\cdot10^{-34}\ud{J\,s}$.`,sol:r`$\hbar c/G=\frac{1,055\cdot10^{-34}\cdot2,998\cdot10^8}{6,674\cdot10^{-11}}=4,74\cdot10^{-16}\ud{kg^2}$. La raíz es $2,18\cdot10^{-8}\ud{kg}=21,8\ud{\mu g}$, como una mota de polvo visible. Es enorme para una partícula.`}],
errores:[
['Creer que se ha medido c con precisión infinita','Su valor es exacto porque define el metro. Lo que se mide ahora es la longitud.'],
['Pensar que todas las constantes son exactas',r`Solo lo son las siete que definen el SI y las que salen de combinarlas. $G$ se conoce con cuatro o cinco cifras.`],
['Confundir el mol con una masa',r`Es una cantidad de entidades, $6,022\,140\,76\cdot10^{23}$. La masa de un mol depende de la sustancia.`]],
test:[
['base','¿Qué problema tenía el kilogramo de platino e iridio?',['Pesaba demasiado para usarlo','Podía cambiar sin que se supiera','Nadie recordaba su valor'],1,'Se había separado unos 50 microgramos de sus copias.'],
['base','¿Con qué se define hoy el metro?',['Con la velocidad de la luz','Con una barra de platino','Con el tamaño de la Tierra'],0,'Es lo que recorre la luz en una fracción fija de segundo.'],
['base','¿Qué cuenta un reloj atómico de cesio?',['Átomos que se desintegran','Vueltas de los electrones','Oscilaciones de una radiación'],2,'Un segundo son 9 192 631 770 oscilaciones.'],
['intermedio','¿Qué constante fija el kilogramo?',['La de gravitación','La de Avogadro','La de Planck'],2,r`$h$ tiene unidades $\mathrm{kg\,m^2\,s^{-1}}$. Con el metro y el segundo ya definidos, queda el kilogramo.`],
['intermedio','¿Cuál de estas constantes tiene incertidumbre?',['La masa del electrón','La carga elemental','La constante de Boltzmann'],0,'Las otras dos son exactas por definición desde 2019.'],
['intermedio',r`¿Por qué se conoce tan mal $G$?`,['Porque cambia con el tiempo','Porque la gravedad entre objetos de laboratorio es muy débil','Porque depende de la latitud'],1,r`Lo que cambia con la latitud es $g$.`],
['carrera',r`¿Qué magnitud desaparece al combinar los dos modos de la balanza de Kibble?`,['El producto del campo por la longitud de la bobina','La gravedad local','La velocidad de la bobina'],0,r`$B\ell$ aparece en $mg=B\ell I$ y en $U=B\ell v$, y se va al dividir.`],
['carrera',r`¿Qué pasó con $\mu_0$ en 2019?`,['Se anuló por definición','Se fijó su valor exacto','Pasó a tener incertidumbre'],2,r`Al fijar $e$, $\mu_0$ depende de $\alpha$, que se mide.`],
['carrera','¿Por qué se buscan variaciones de constantes sin dimensión?',['Son más fáciles de medir','No dependen de las unidades elegidas','Son las únicas exactas'],1,'Un cambio en una constante con dimensiones no se distingue de un cambio en el patrón.']],
resumen:['El SI se define fijando el valor exacto de siete constantes.',r`El kilogramo sale de $h$, el metro de $c$ y el segundo, del cesio.`,r`$G$, las masas de las partículas y $\alpha$ se siguen midiendo.`,'Solo tiene sentido preguntar si cambian los números sin dimensión.'],
fuentes:[SI,['NIST · Constantes físicas fundamentales, valores CODATA de 2022 (inglés, PDF)','https://pml.nist.gov/cuu/pdf/wallet_2022.pdf'],['Wikipedia · Constante física',wiki('Constante_f%C3%ADsica')],['Wikipedia · Unidades de Planck',wiki('Unidades_de_Planck')]]
})
