// Bloque F15 · Física nuclear y de partículas
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-3/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t
const AME=['Evaluación de masas atómicas AME2020, Centro de Datos de Masas Atómicas del OIEA (en inglés)','https://www-nds.iaea.org/amdc']
const PDG=['Particle Data Group · Tabla de bosones gauge y de Higgs, 2025 (en inglés)','https://ccwww.kek.jp/pdg/2025/tables/rpp2025-sum-gauge-higgs-bosons.pdf']
const TONG=['David Tong, Universidad de Cambridge · Particle Physics (en inglés)','https://www.damtp.cam.ac.uk/user/tong/particle.html']

ampliar('F15.01',{
minutos:45,
pregunta:'¿Por qué un núcleo pesa menos que las piezas de las que está hecho?',
clave:r`Porque al juntarse sueltan energía, y la energía pesa. Si pudieras poner en una balanza dos protones y dos neutrones sueltos y, al otro lado, un núcleo de helio, el helio pesaría un $0,8\ud{\%}$ menos. Esa masa que falta, multiplicada por $c^2$, es lo que costaría volver a separarlos. De ella viven el Sol y las centrales nucleares.`,
objetivos:['Describir un núcleo con Z, N y A.','Estimar su tamaño y su densidad.','Calcular la energía de enlace a partir de las masas.','Leer la curva de energía de enlace por nucleón.'],
requiere:['F12.06','F13.05'],
abre:['F15.02','F15.04','F15.06','Q01.02'],
matematicas:[
{t:'Raíz cúbica y volumen',p:[
r`Si una bola tiene $8$ veces más volumen, su radio es solo $2$ veces mayor, porque $2^3=8$. En general, $R\propto V^{1/3}$.`]},
{nivel:'intermedio',t:'Una unidad que es un atajo',p:[
r`Una unidad de masa atómica equivale a $931,5\ud{MeV}$ de energía. Basta restar masas en $\ud{u}$ y multiplicar por $931,5$. En el núcleo también es cómodo $\hbar c=197,3\ud{MeV\,fm}$ y $\frac{e^2}{4\pi\varepsilon_0}=1,440\ud{MeV\,fm}$.`]}],
niveles:{
base:[
{t:'Casi nada de sitio, casi toda la masa',p:[
'El átomo tiene en el centro un núcleo, con **protones** de carga positiva y **neutrones** sin carga. Si el átomo fuera un estadio, el núcleo sería un guisante en el centro del campo. Y ahí está el 99,97 % de la masa.',
'El número de protones, **Z**, dice qué elemento es: 6, carbono; 26, hierro; 92, uranio. Los neutrones pueden variar. El carbono 12 tiene 6 y el carbono 14, 8: son **isótopos** del mismo elemento. El número que se escribe detrás es la suma, **A**.',
'La materia nuclear es tremendamente densa. Una cucharadita pesaría unos mil millones de toneladas. Existe: las estrellas de neutrones están hechas de algo parecido.']},
{t:'¿Qué lo mantiene unido?',p:[
'Los protones se repelen, y a esa distancia con una fuerza de decenas de kilos. Algo más fuerte los sujeta: la **fuerza nuclear fuerte**. Es cien veces más intensa que la eléctrica, pero solo alcanza a los vecinos. Si alejas dos protones un par de millonésimas de nanómetro, deja de notarse.',
'De esa pelea salen los núcleos que existen. Los pequeños tienen tantos neutrones como protones. Los grandes necesitan más neutrones, que pegan y no repelen. A partir del plomo ya no hay manera: todos acaban rompiéndose.']},
{t:'La energía está en la diferencia',p:[
{figura:(()=>{
  // Energía de enlace por nucleón de núcleos reales, calculada con las masas de AME2020.
  const d=[[2,1.112],[3,2.827],[4,7.074],[6,5.332],[7,5.606],[9,6.463],[12,7.68],[16,7.976],[20,8.032],[24,8.261],[28,8.448],[40,8.551],[56,8.79],[62,8.795],[90,8.71],[120,8.505],[141,8.326],[180,8.035],[208,7.867],[235,7.591],[238,7.57]]
  return grafica({x:[0,245],y:[0,10],ejeX:'número de nucleones, A',ejeY:'MeV por nucleón',titulo:'Energía de enlace por nucleón',series:[{puntos:d}],marcas:[{x:4,y:7.074,texto:'helio 4'},{x:56,y:8.79,texto:'hierro 56'},{x:208,y:7.867,texto:'plomo 208'}]})
})(),pie:'Cuanto más arriba, más atado. La cima está en el hierro y el níquel.'},
'La curva cuenta cómo sacar energía de un núcleo. Hay que **subir**. Desde la izquierda se sube uniendo núcleos pequeños: **fusión**. Desde la derecha se sube partiendo los grandes: **fisión**. Del hierro no se saca nada por ningún lado, y por eso las estrellas grandes se quedan sin combustible al llegar a él.']}],
intermedio:[
{t:'Tamaño y densidad',p:[
{f:r`R=r_0A^{1/3}\qquad r_0\approx1,2\ud{fm}`},
r`Un **femtómetro** es $10^{-15}\ud{m}$. El volumen crece como $A$, así que todos los núcleos tienen la misma densidad, unos $2,3\cdot10^{17}\ud{kg/m^3}$. Son como gotas de un líquido que no se deja comprimir. El radio se mide viendo cómo rebotan electrones rápidos: su onda se difracta en el borde.`]},
{t:'Energía de enlace',p:[
{f:r`B=\left[Z\,m_{\text{H}}+N\,m_n-M\right]c^2`},
r`Se usan masas de **átomos**: los electrones se cancelan, porque se cuenta un hidrógeno por cada protón. Ejemplos de masas:`,
{tabla:{cab:['Partícula o átomo','Masa (u)'],filas:[['Hidrógeno 1','1,007825'],['Neutrón','1,008665'],['Helio 4','4,002603'],['Hierro 56','55,934936'],['Uranio 235','235,043928']]}},
r`La energía por nucleón, $\frac BA$, ronda los $8\ud{MeV}$ desde el carbono en adelante. Que sea casi constante quiere decir que cada nucleón solo se une a sus vecinos. Si se uniera a todos, crecería como $A$. En química, los enlaces son de unos pocos eV: un millón de veces menos.`]},
{t:'El valle de la estabilidad',p:[
r`De unos $3300$ núcleos conocidos, solo unos $250$ son estables. Dibujados con $N$ frente a $Z$, forman una línea que empieza en $N=Z$ y se curva hasta $N\approx1,5Z$. Por encima de ella sobran neutrones y el núcleo se corrige con una desintegración beta ([[F15.03]]). Por debajo, sobran protones.`]}],
carrera:[
{t:'Cómo se mide la forma',p:[
r`La sección eficaz de un electrón es la de una carga puntual por el cuadrado del **factor de forma**, la transformada de Fourier de la densidad de carga:`,
{f:r`F(q)=\frac{1}{Ze}\int\rho(\vec r)\,e^{i\vec q\cdot\vec r/\hbar}\,\dd^3r\approx1-\frac{q^2\langle r^2\rangle}{6\hbar^2}`},
r`De los mínimos sale el radio, y del conjunto, una densidad plana por dentro y con una piel de unos $2,3\ud{fm}$: el perfil de **Woods y Saxon**, $\rho(r)=\frac{\rho_0}{1+e^{(r-R)/a}}$, con $a\approx0,54\ud{fm}$. Hofstadter lo midió en los años cincuenta. La densidad del interior es de $0,16$ nucleones por femtómetro cúbico.`,
r`El radio del **protón**, $0,84\ud{fm}$, dio un disgusto: medido con hidrógeno muónico en $2010$ salió un $4\ud{\%}$ menor que con electrones. Medidas posteriores más finas se acercan al valor pequeño.`]},
{t:'La fuerza entre nucleones',p:[
r`Lo que se sabe de ella viene del deuterio y de choques:`,
{lista:[r`**Alcance corto.** Yukawa lo explicó en $1935$ con el intercambio de una partícula con masa: $V\propto\frac{e^{-r/a}}{r}$, con $a=\frac{\hbar}{m_\pi c}=1,4\ud{fm}$. El pion se encontró en $1947$.`,r`**Corazón duro.** Por debajo de $0,5\ud{fm}$ repele. Por eso la materia nuclear no se hunde.`,r`**Depende del espín.** El deuterio solo está ligado con espines paralelos, y por $2,22\ud{MeV}$. Dos neutrones solos no llegan a ligarse.`,r`**Casi no mira la carga.** Protones y neutrones se ven igual. Se describe con una simetría, el **isospín**, en la que son dos estados de la misma partícula.`]},
r`En el fondo es un resto de la fuerza entre quarks, como las fuerzas de Van der Waals lo son de la eléctrica ([[F15.09]]).`]},
{t:'Espín, paridad y momentos',p:[
r`El núcleo tiene espín $I$ y paridad. Con $Z$ y $N$ pares, el estado fundamental es siempre $0^+$: los nucleones se emparejan, como los electrones de un superconductor. El momento magnético se mide en magnetones nucleares, $\mu_N=\frac{e\hbar}{2m_p}$, $1836$ veces menor que el de Bohr. El del protón es $2,79\,\mu_N$ y el del neutrón, $-1,91\,\mu_N$. Que no sean $1$ y $0$ fue la primera señal de que tienen algo dentro. La resonancia magnética de los hospitales mide la precesión del primero: $42,58\ud{MHz}$ por tesla.`]}]},
formulas:[
{n:'Radio nuclear',f:r`R=r_0A^{1/3}`,d:r`$r_0\approx1,2\ud{fm}$.`},
{n:'Energía de enlace',f:r`B=\left[Zm_{\text{H}}+Nm_n-M\right]c^2`,d:'Con masas de átomos neutros.'},
{n:'Equivalencia',f:r`1\ud{u}\cdot c^2=931,494\ud{MeV}`,d:'Para pasar de masa a energía.'},
{n:'Alcance de Yukawa',f:r`a=\frac{\hbar}{mc}`,d:r`$m$, masa de la partícula intercambiada.`}],
ejemplo:{t:'La masa que le falta al hierro',p:[
r`Calcula la energía de enlace por nucleón del hierro $56$, con $26$ protones y $30$ neutrones. Después, su radio.`,
{pasos:[
['Piezas',r`$26\cdot1,007825+30\cdot1,008665=56,463399\ud{u}$.`],
['Lo que falta',r`$56,463399-55,934936=0,528462\ud{u}$.`],
['Energía',r`$0,528462\cdot931,494=492,3\ud{MeV}$.`],
['Por nucleón',r`$\frac{492,3}{56}=8,79\ud{MeV}$.`],
['Radio',r`$1,2\cdot56^{1/3}=4,59\ud{fm}$.`]]}],
fin:['Falta casi un uno por ciento de la masa. Si se formara un kilo de hierro a partir de protones y neutrones sueltos, se soltarían 9 gramos de masa en energía: lo que consume una ciudad de un millón de habitantes en dos o tres meses.'],
comprueba:[['26*1.00782503[u]+30*1.00866492[u]-55.93493633[u]',0.528462,'u'],['0.528462*931.494/56',8.79,''],['1.2*exp(ln(56)/3)',4.591,'']]},
ejercicios:[
{nivel:'base',p:'El oro tiene 79 protones y A = 197. ¿Cuántos neutrones tiene?',calc:'197-79',r:118,u:'',pista:r`$N=A-Z$.`,sol:r`$197-79=118$.`},
{nivel:'base',p:'Un núcleo tiene 8 veces más nucleones que otro. ¿Cuántas veces mayor es su radio?',calc:'exp(ln(8)/3)',r:2,u:'',pista:'Raíz cúbica.',sol:r`$\sqrt[3]8=2$.`},
{nivel:'intermedio',p:'¿Cuál es la energía de enlace total del helio 4, en MeV?',calc:'(2*1.00782503+2*1.00866492-4.00260325)*931.494',r:28.3,u:'',pista:'Dos hidrógenos, dos neutrones y la masa del átomo.',sol:r`$4,032980-4,002603=0,030377\ud{u}$, y por $931,494$ son $28,3\ud{MeV}$.`},
{nivel:'intermedio',p:'¿Con qué fuerza se repelen dos protones a 2 fm?',calc:'8.98755e9[N*m^2/C^2]*(1.60218e-19[C])^2/(2e-15[m])^2',r:57.7,u:'N',pista:'Ley de Coulomb.',sol:r`$\frac{2,307\cdot10^{-28}}{4\cdot10^{-30}}=57,7\ud{N}$, el peso de casi seis kilos sobre una sola partícula.`},
{nivel:'carrera',p:'¿Qué masa tendría una partícula que transmitiera una fuerza con 1,41 fm de alcance, en MeV/c²?',calc:'197.327/1.41',r:140,u:'',pista:r`$mc^2=\frac{\hbar c}{a}$.`,sol:r`$\frac{197,3}{1,41}=140\ud{MeV}$: el pion cargado, de $139,6$.`},
{nivel:'carrera',p:'¿Cuánta energía cuesta arrancar un neutrón al carbono 13 (13,003355 u) para dejar carbono 12 (12 u), en MeV?',calc:'(12+1.00866492-13.00335484)*931.494',r:4.95,u:'',pista:'Energía de separación.',sol:r`$(13,008665-13,003355)\cdot931,494=4,95\ud{MeV}$. En el carbono $12$ cuesta $18,7$: los pares van muy atados.`}],
errores:[
['Creer que un núcleo pesa la suma de sus partes','Pesa menos. La diferencia es la energía de enlace.'],
['Pensar que más energía de enlace es tener más energía guardada','Es al revés: es la energía que ya se fue, y habría que devolverla.'],
['Confundir masa atómica y masa nuclear','Las tablas dan átomos, con sus electrones.'],
['Suponer que la fuerza nuclear actúa entre todos los nucleones','Solo entre vecinos.']],
test:[
['base','¿Qué distingue a dos isótopos de un elemento?',['El número de protones','El número de neutrones','El número de electrones'],1,'El elemento lo fija Z.'],
['base','¿Qué núcleos están más fuertemente atados?',['Los del hierro y el níquel','Los del uranio','Los del hidrógeno'],0,'Están en la cima de la curva.'],
['base','¿Por qué necesitan muchos neutrones los núcleos grandes?',['Porque pesan más','Porque así giran','Porque pegan sin repelerse'],2,'Compensan la repulsión de los protones.'],
['intermedio','¿Qué tienen en común un núcleo de carbono y uno de plomo?',['La densidad','El radio','La energía de enlace total'],0,r`$R\propto A^{1/3}$.`],
['intermedio','¿Qué indica que $\\frac BA$ sea casi constante?',['Que la fuerza es débil','Que la fuerza solo llega a los vecinos','Que no hay neutrones'],1,'Se dice que la fuerza se satura.'],
['intermedio','¿Por qué se usan masas atómicas en la fórmula de B?',['Porque pesan menos','Porque el núcleo no tiene masa','Porque los electrones se cancelan'],2,'Un hidrógeno por protón.'],
['carrera','¿Qué se mide con la difracción de electrones rápidos?',['La distribución de carga','La temperatura del núcleo','El espín del electrón'],0,'El factor de forma.'],
['carrera','¿Por qué tiene alcance finito la fuerza entre nucleones?',['Porque el núcleo es pequeño','Porque la frena la eléctrica','Porque la transmite una partícula con masa'],2,r`$a=\frac{\hbar}{mc}$.`],
['carrera','¿Qué espín tiene en reposo un núcleo con Z y N pares?',['Uno','Cero','Un medio'],1,'Los nucleones se emparejan.']],
resumen:['El núcleo tiene casi toda la masa del átomo en un volumen ínfimo.',r`$R=1,2A^{1/3}\ud{fm}$: todos tienen la misma densidad.`,'La masa que falta es la energía de enlace.','La curva por nucleón tiene su cima en el hierro: fusión a un lado y fisión al otro.'],
fuentes:[['OpenStax · Física universitaria, 10.1 Propiedades de los núcleos',OS+'10-1-propiedades-de-los-nucleos'],['OpenStax · Física universitaria, 10.2 Energía de enlace nuclear',OS+'10-2-energia-de-enlace-nuclear'],['Wikipedia · Núcleo atómico',wiki('N%C3%BAcleo_at%C3%B3mico')],AME]
})

ampliar('F15.02',{
minutos:45,
pregunta:'Si nadie sabe cuándo se romperá un átomo, ¿cómo se fecha una momia?',
clave:r`Un núcleo inestable no envejece: cada segundo tiene la misma probabilidad de desintegrarse, lleve un minuto o mil años. De uno solo no se puede decir nada. De billones, casi todo. En cada **periodo de semidesintegración** desaparece la mitad de los que quedan, siempre a la misma cadencia. Es un reloj que nada altera.`,
objetivos:['Explicar por qué la desintegración es exponencial.','Calcular la actividad de una muestra.','Fechar un objeto con carbono 14.','Resolver una cadena de dos desintegraciones.'],
requiere:['F15.01'],
abre:['F15.03','F15.07','F17.09','Q01.09'],
matematicas:[
{t:'Mitades de mitades',p:[
r`Tras un periodo queda $\frac12$; tras dos, $\frac14$; tras $n$, $\left(\frac12\right)^n$. En diez periodos queda una milésima parte: $2^{10}=1024$.`]},
{nivel:'intermedio',t:'Logaritmos para despejar el tiempo',p:[
r`Si $\frac{N}{N_0}=e^{-\lambda t}$, entonces $t=\frac1\lambda\ln\frac{N_0}{N}$. El logaritmo deshace la exponencial. $\ln2=0,693$.`]},
{nivel:'carrera',t:'Una ecuación con fuente',p:[
r`$\frac{\dd N}{\dd t}=P-\lambda N$ dice que se crean $P$ por segundo y se pierden en proporción a los que hay. Se llena hasta $N=\frac P\lambda$ con $N=\frac P\lambda(1-e^{-\lambda t})$, como un condensador que se carga.`]}],
niveles:{
base:[
{t:'Palomitas',p:[
'Pon palomitas al fuego. No sabes qué grano saltará ahora, pero sí que al principio suenan muchas y luego cada vez menos, porque quedan menos granos. Con los núcleos pasa lo mismo, con una diferencia: un grano se va calentando y un núcleo no. No tiene memoria. Uno que lleva mil millones de años sin romperse es igual que uno recién hecho.',
'El **periodo de semidesintegración** es lo que tarda en desaparecer la mitad.',
{tabla:{cab:['Isótopo','Periodo','Dónde se encuentra'],filas:[['Flúor 18','110 minutos','Pruebas PET de hospital'],['Radón 222','3,8 días','Sótanos en terreno de granito'],['Yodo 131','8 días','Tratamiento de tiroides'],['Cobalto 60','5,3 años','Esterilizar material médico'],['Carbono 14','5730 años','Todo lo vivo'],['Uranio 238','4470 millones de años','Rocas']]}}]},
{t:'El reloj de lo que estuvo vivo',p:[
'El aire tiene una pizca de **carbono 14**, que fabrican los rayos cósmicos sin parar. Las plantas lo toman, los animales se las comen, y todos llevamos la misma proporción mientras vivimos. Al morir se corta el suministro y empieza la cuenta atrás. Si a una tela le queda la mitad, tiene 5730 años. Si le queda un cuarto, 11 460.',
{figura:grafica({x:[0,30],y:[0,105],ejeX:'años desde la muerte (miles)',ejeY:'carbono 14 que queda (%)',titulo:'Carbono 14 que queda en un resto orgánico',series:[{f:t=>100*Math.exp(-Math.LN2*t/5.73)}],marcas:[{x:5.73,y:50,texto:'la mitad'},{x:11.46,y:25,texto:'un cuarto'},{x:17.19,y:12.5,texto:'un octavo'}]}),pie:'En cada periodo desaparece la mitad de lo que había.'},
'Sirve hasta unos 50 000 años; después queda demasiado poco. Para rocas se usan relojes más lentos. Con uranio y plomo se ha medido la edad de la Tierra: 4540 millones de años.']},
{t:'Estamos rodeados',p:[
'Tu cuerpo tiene unas 8000 desintegraciones por segundo, sobre todo del **potasio 40** y del carbono 14. El granito, el café y las paredes de tu casa también son un poco radiactivos. La unidad es el **becquerel**: una desintegración por segundo. Es diminuta, y por eso las cifras en becquereles asustan más de lo que dicen.']}],
intermedio:[
{t:'La ley',p:[
r`La probabilidad por unidad de tiempo es una constante $\lambda$. De $N$ núcleos se pierden $\lambda N$ por segundo:`,
{f:r`\frac{\dd N}{\dd t}=-\lambda N\;\Rightarrow\;N=N_0e^{-\lambda t}\qquad\qquad T_{1/2}=\frac{\ln2}{\lambda}`},
r`La **vida media** es $\tau=\frac1\lambda=1,443\,T_{1/2}$. Tras una vida media queda el $37\ud{\%}$, no la mitad. Ni la temperatura, ni la presión, ni estar en un compuesto cambian $\lambda$: las energías de la química son un millón de veces menores. Hay una excepción curiosa: en los núcleos que capturan un electrón del propio átomo, el enlace químico cambia el ritmo cerca del uno por ciento.`]},
{t:'Actividad',p:[
{f:r`A=\lambda N=\frac{\ln2}{T_{1/2}}\,\frac{m}{M}N_A`},
r`A igual cantidad de átomos, un periodo **corto** significa mucha actividad durante poco tiempo; uno largo, poca y durante mucho. Un gramo de radio $226$ tiene $3,7\cdot10^{10}\ud{Bq}$, que fue la antigua unidad, el **curio**. Un gramo de uranio $238$, $12\,400\ud{Bq}$.`]},
{t:'Fechar',p:[
r`Con carbono: $t=\frac{T_{1/2}}{\ln2}\ln\frac{A_0}{A}$. La proporción en el aire no ha sido siempre igual, y se corrige con anillos de árboles y sedimentos. Las bombas de los años sesenta la duplicaron, y sirven para datar dientes o descubrir vinos falsos.`,
r`Con rocas no se conoce la cantidad inicial. Se mide el hijo además del padre: $t=\frac1\lambda\ln\left(1+\frac{D}{N}\right)$, si al principio no había hijo.`]}],
carrera:[
{t:'Cadenas',p:[
r`El hijo $2$ nace del padre $1$ y a su vez se desintegra: $\dot N_2=\lambda_1N_1-\lambda_2N_2$. Si al principio solo hay padre,`,
{f:r`N_2(t)=\frac{\lambda_1N_0}{\lambda_2-\lambda_1}\left(e^{-\lambda_1t}-e^{-\lambda_2t}\right)`},
r`Con un padre de vida muy larga se llega al **equilibrio secular**: $\lambda_1N_1=\lambda_2N_2$. Todas las actividades se igualan. En un mineral de uranio sin alterar, sus $14$ descendientes tienen cada uno la misma actividad que el uranio. Con un padre solo algo más longevo hay equilibrio **transitorio**, y el hijo se puede sacar una y otra vez. Así funcionan los generadores de tecnecio $99m$ de los hospitales: molibdeno, con $66$ horas, que «se ordeña» cada mañana.`,
r`En las cadenas naturales, $A$ solo cambia de cuatro en cuatro. Hay cuatro familias: $4n$ (torio), $4n+2$ (uranio $238$), $4n+3$ (uranio $235$) y $4n+1$ (neptunio), ya casi extinguida.`]},
{t:'Estadística',p:[
r`El número de desintegraciones en un tiempo fijo sigue la distribución de **Poisson**, $P(n)=\frac{\mu^ne^{-\mu}}{n!}$, con desviación $\sqrt\mu$. Para el uno por ciento de error hay que contar $10\,000$. El tiempo entre dos sucesos sigue $\lambda e^{-\lambda t}$, cuyo valor más probable es **cero**: las cuentas parecen llegar a rachas ([[F17.09]]).`]},
{t:'¿Por qué exponencial?',p:[
r`En cuántica, un estado inestable tiene una anchura en energía $\Gamma=\frac\hbar\tau$. La amplitud de seguir ahí es la transformada de Fourier de su distribución de energías. Si es una **lorentziana**, sale $e^{-\Gamma t/\hbar}$ exacto. No puede serlo del todo, porque la energía tiene un mínimo. Eso obliga a desviaciones: a tiempos cortísimos, la pérdida empieza como $t^2$. Por eso medir muchas veces seguidas **frena** la desintegración, el efecto Zenón cuántico, visto con átomos. En núcleos, el régimen dura tan poco que nunca se ha notado.`,
r`El ritmo lo da la **regla de oro** de Fermi, $\lambda=\frac{2\pi}{\hbar}|M_{fi}|^2\rho(E_f)$ ([[F13.11]]): un elemento de matriz, que dice qué fuerza actúa, por el número de estados finales.`]}]},
formulas:[
{n:'Ley de desintegración',f:r`N=N_0e^{-\lambda t}`,d:'También vale para la actividad.'},
{n:'Periodo y constante',f:r`T_{1/2}=\frac{\ln2}{\lambda}`,d:r`Vida media: $\tau=\frac1\lambda$.`},
{n:'Actividad',f:r`A=\lambda N`,d:'En becquereles, desintegraciones por segundo.'},
{n:'Edad',f:r`t=\frac{T_{1/2}}{\ln2}\ln\frac{A_0}{A}`,d:'Con actividad inicial conocida.'},
{n:'Edad de una roca',f:r`t=\frac1\lambda\ln\left(1+\frac DN\right)`,d:r`$D$ hijos por $N$ padres que quedan.`},
{n:'Hijo de una cadena',f:r`N_2=\frac{\lambda_1N_0}{\lambda_2-\lambda_1}(e^{-\lambda_1t}-e^{-\lambda_2t})`,d:'Sin hijo al principio.'}],
ejemplo:{t:'Un trozo de madera',p:[
r`Una viga antigua da $8,2$ desintegraciones de carbono $14$ por minuto y gramo de carbono. La madera actual da $13,6$. ¿Qué edad tiene? Si se cuenta un gramo durante un día, ¿qué error tiene la edad?`,
{pasos:[
['Cociente',r`$\ln\frac{13,6}{8,2}=0,5059$.`],
['Edad',r`$\frac{5730}{0,6931}\cdot0,5059=8267\cdot0,5059=4183$ años.`],
['Cuentas en un día',r`$8,2\cdot1440=11\,808$.`],
['Error relativo',r`$\frac{1}{\sqrt{11\,808}}=0,92\ud{\%}$.`],
['Error en años',r`$8267\cdot0,0092=76$ años.`]]}],
fin:['Unos 4180 años, con 76 arriba o abajo solo por el azar de las cuentas. Hoy casi nadie espera a que se desintegren: se cuentan uno a uno los átomos de carbono 14 con un acelerador, y basta un miligramo.'],
comprueba:[['5730/ln(2)*ln(13.6/8.2)',4183,''],['1/sqrt(8.2*1440)',0.92,'%'],['5730/ln(2)/sqrt(8.2*1440)',76.1,'']]},
ejercicios:[
{nivel:'base',p:'Una muestra tiene 800 Bq y un periodo de 8 días. ¿Cuántos becquereles le quedan a los 24 días?',calc:'800/2^3',r:100,u:'',pista:'Son tres periodos.',sol:r`$\frac{800}{2^3}=100\ud{Bq}$.`},
{nivel:'base',p:'A un hueso le queda la cuarta parte de su carbono 14. ¿Cuántos años tiene?',calc:'2*5730',r:11460,u:'',pista:'Dos mitades.',sol:r`$2\cdot5730=11\,460$ años.`},
{nivel:'intermedio',p:'Un paciente recibe 400 MBq de flúor 18, con periodo de 110 min. ¿Cuántos MBq quedan a las 4 horas, sin contar lo que elimina?',calc:'400*exp(-ln(2)*240/110)',r:88.1,u:'',pista:r`$A_0e^{-\lambda t}$ con los tiempos en minutos.`,sol:r`$400\cdot e^{-1,512}=88,1\ud{MBq}$.`},
{nivel:'intermedio',p:'¿Qué actividad tiene 1 g de uranio 238, con periodo de 4,468·10⁹ años?',calc:'ln(2)/(4.468e9*3.15576e7[s])*6.02214e23/238.05',r:12430,u:'1/s',pista:r`$A=\lambda N$.`,sol:r`$\lambda=4,916\cdot10^{-18}\ud{s^{-1}}$ y $N=2,530\cdot10^{21}$: $12\,430\ud{Bq}$.`},
{nivel:'carrera',p:'En un circón hay 0,80 átomos de plomo 206 por cada uno de uranio 238. ¿Qué edad tiene, en miles de millones de años?',calc:'4.468/ln(2)*ln(1.8)',r:3.79,u:'',pista:r`$t=\frac1\lambda\ln(1+\frac DN)$.`,sol:r`$6,446\cdot\ln1,8=6,446\cdot0,5878=3,79$.`},
{nivel:'carrera',p:'Un generador tiene molibdeno 99 (65,9 h) y produce tecnecio 99m (6,01 h). ¿Cuántas horas después de ordeñarlo es máximo el tecnecio?',calc:'ln(65.9/6.01)/(ln(2)/6.01-ln(2)/65.9)',r:22.8,u:'',pista:r`El máximo está en $t=\frac{\ln(\lambda_2/\lambda_1)}{\lambda_2-\lambda_1}$.`,sol:r`$\frac{2,395}{0,11533-0,01052}=22,8$ horas. Por eso se ordeña una vez al día.`}],
errores:[
['Creer que en dos periodos desaparece todo','Queda un cuarto. Nunca llega a cero de golpe.'],
['Pensar que un núcleo viejo está a punto de romperse','No tiene memoria: su probabilidad es siempre la misma.'],
['Creer que lo que dura más es lo más peligroso','A igual cantidad, lo que dura mucho emite despacio.'],
['Confundir vida media y periodo de semidesintegración',r`$\tau=1,44\,T_{1/2}$. Tras una vida media queda el $37\ud{\%}$.`]],
test:[
['base','¿Qué parte queda tras tres periodos?',['Un tercio','Un octavo','Nada'],1,'La mitad de la mitad de la mitad.'],
['base','¿Por qué empieza a bajar el carbono 14 al morir?',['Porque se deja de reponer','Porque el cuerpo se enfría','Porque se evapora'],0,'Ya no se come ni se respira.'],
['base','¿Qué es un becquerel?',['Una dosis peligrosa','Un gramo de radio','Una desintegración por segundo'],2,'Es una unidad muy pequeña.'],
['intermedio','Dos muestras tienen los mismos átomos. ¿Cuál tiene más actividad?',['La de periodo más corto','La de periodo más largo','Las dos igual'],0,r`$A=\frac{\ln2}{T_{1/2}}N$.`],
['intermedio','¿Qué cambia si calientas una muestra a 1000 grados?',['Se desintegra más deprisa','Se para','Su ritmo no cambia'],2,'La energía térmica es ridícula para un núcleo.'],
['intermedio','¿Por qué se calibra el carbono 14 con anillos de árboles?',['Porque los árboles no tienen carbono','Porque la proporción en el aire ha variado','Porque el periodo cambia'],1,'Cada anillo guarda la de su año.'],
['carrera','En equilibrio secular, ¿qué se iguala?',['Las actividades','Los números de átomos','Las masas'],0,r`$\lambda_1N_1=\lambda_2N_2$.`],
['carrera','Cuentas 2500 desintegraciones. ¿Qué error relativo tienes?',['0,04 %','2 %','25 %'],1,r`$\frac{1}{\sqrt{2500}}$.`],
['carrera','¿Cuál es el intervalo más probable entre dos desintegraciones?',['La vida media','El periodo','Cero'],2,'La exponencial es máxima en el origen.']],
resumen:['Cada núcleo tiene siempre la misma probabilidad de desintegrarse.',r`$N=N_0e^{-\lambda t}$, con $T_{1/2}=\frac{\ln2}{\lambda}$.`,r`La actividad es $\lambda N$ y se mide en becquereles.`,'El carbono 14 fecha lo que vivió; el uranio, las rocas.','En una cadena con un padre longevo, las actividades se igualan.'],
fuentes:[['OpenStax · Física universitaria, 10.3 Decaimiento radioactivo',OS+'10-3-decaimiento-radioactivo'],['Wikipedia · Periodo de semidesintegración',wiki('Periodo_de_semidesintegraci%C3%B3n')],['Wikipedia · Radiactividad',wiki('Radiactividad')]]
})

ampliar('F15.03',{
minutos:50,
pregunta:'¿Qué sale exactamente de un núcleo cuando se desintegra?',
clave:r`Tres cosas distintas. **Alfa**: un núcleo de helio, pesado, que se para en una hoja de papel. **Beta**: un electrón, creado en ese momento al cambiar un neutrón en protón, junto con un neutrino casi invisible. **Gamma**: luz muy energética, del núcleo que se ordena por dentro. Cada una sigue leyes propias, y la beta descubrió una fuerza nueva.`,
objetivos:['Escribir y ajustar desintegraciones.','Calcular la energía que se libera.','Explicar por qué hizo falta el neutrino.','Relacionar la vida de un emisor alfa con el efecto túnel.'],
requiere:['F15.02','F13.05','F12.06'],
abre:['F15.05','F15.07','F15.09','F17.09'],
matematicas:[
{t:'Dos cuentas que cuadran',p:[
r`En toda desintegración se conservan la **suma de arriba**, $A$, y la de abajo, $Z$. Si el uranio $238$ ($Z=92$) suelta un helio $4$ ($Z=2$), queda $238-4=234$ y $92-2=90$: torio $234$.`]},
{nivel:'intermedio',t:'Reparto entre dos',p:[
r`Si algo en reposo se parte en dos, los momentos son iguales y opuestos. La energía $\frac{p^2}{2m}$ se reparte al revés que las masas: el ligero se lleva casi toda. La alfa, $\frac{M_{\text{hijo}}}{M_{\text{total}}}$.`]}],
niveles:{
base:[
{t:'Alfa, beta y gamma',p:[
{tabla:{cab:['','Qué es','La detiene','Al núcleo le pasa'],filas:[['Alfa','Dos protones y dos neutrones','Una hoja de papel',r`$Z-2$, $A-4$`],['Beta','Un electrón rápido','Unos milímetros de aluminio',r`$Z+1$, $A$ igual`],['Gamma','Un fotón de mucha energía','Varios centímetros de plomo','Nada: solo se ordena']]}},
'Los nombres son de Rutherford, que solo sabía distinguirlas por lo que atravesaban y por cómo las desviaba un imán. Alfa y beta cambian el elemento. Es lo que buscaban los alquimistas, y pasa solo en cualquier roca de granito.']},
{t:'El detector de humo y el sótano',p:[
'Muchos detectores de humo antiguos llevan una pizca de americio, un emisor **alfa**. Las partículas cargan el aire y pasa una corriente débil. Si entra humo, las frena, la corriente cae y suena la alarma.',
'El **radón** es un gas que sale del uranio del suelo y se acumula en sótanos mal ventilados. Es emisor alfa. Por fuera, una alfa no atraviesa la piel. Por dentro, en el pulmón, suelta toda su energía en unas pocas células. Es la segunda causa de cáncer de pulmón, tras el tabaco. Se arregla ventilando.']},
{t:'El ladrón invisible',p:[
'Al medir los electrones de la desintegración beta aparecía un misterio. Unos salían con mucha energía y otros con poca, cuando todos deberían llevar la misma. Parecía que se perdía energía por el camino. Hubo quien propuso que la energía no se conservaba.',
{figura:(()=>{
  // Espectro beta permitido, sin corrección de Coulomb, para una energía máxima de 1 MeV.
  const q=1,me=.511,f=T=>T<=0||T>=q?0:Math.sqrt(T*T+2*T*me)*(T+me)*(q-T)**2,m=Math.max(...Array.from({length:100},(_,i)=>f(i/100)))
  return grafica({x:[0,1.1],y:[0,1.1],ejeX:'energía del electrón (MeV)',ejeY:'cuántos salen (relativo)',titulo:'Energías de los electrones beta',series:[{puntos:Array.from({length:221},(_,i)=>[i/200,f(i/200)/m])}],marcas:[{x:1,y:0,texto:'energía disponible'}]})
})(),pie:'Casi ningún electrón se lleva toda la energía disponible.'},
'En 1930, Wolfgang Pauli escribió una carta a unos colegas que empezaba «Queridos señoras y señores radiactivos». Proponía «un remedio desesperado»: una partícula sin carga y casi sin masa que se llevaba el resto. Es el **neutrino**. Tardaron 26 años en cazar uno. Cada segundo atraviesan la uña de tu pulgar unos 60 000 millones que vienen del Sol.']}],
intermedio:[
{t:'Alfa',p:[
{f:r`{}^A_ZX\to{}^{A-4}_{Z-2}Y+{}^4_2\text{He}\qquad Q=(M_X-M_Y-M_{\text{He}})c^2`},
r`Solo ocurre si $Q>0$, en la práctica en núcleos pesados. La alfa sale con una energía **fija**, $K_\alpha=Q\frac{M_Y}{M_Y+M_\alpha}$. Es una huella dactilar del isótopo. ¿Por qué helio y no protones sueltos? Porque el helio está tan atado que al formarse paga el billete de salida.`]},
{t:'Beta: tres variantes',p:[
{lista:[r`**Beta menos**: $n\to p+e^-+\bar\nu_e$. Con masas atómicas, $Q=(M_X-M_Y)c^2$.`,r`**Beta más**: $p\to n+e^++\nu_e$. Solo dentro de un núcleo, y hace falta que la diferencia de masas atómicas pase de $2m_ec^2=1,022\ud{MeV}$. El positrón se aniquila con un electrón y da dos fotones de $511\ud{keV}$: con ellos se hace una PET.`,r`**Captura electrónica**: $p+e^-\to n+\nu_e$. El núcleo se traga un electrón del propio átomo.`]},
r`Un neutrón suelto también se desintegra, en unos $15$ minutos. Dentro de un núcleo estable no puede: el protón nuevo no tendría sitio.`]},
{t:'Gamma',p:[
r`Tras una alfa o una beta, el hijo suele quedar **excitado** y baja emitiendo fotones de energías fijas, en general en menos de una billonésima de segundo. Si tarda mucho se llama **isómero**, y se marca con una $m$: el tecnecio $99m$ vive seis horas, emite un fotón de $140\ud{keV}$ y se usa en decenas de millones de pruebas al año. En vez de un fotón, el núcleo puede echar un electrón del átomo: **conversión interna**.`]}],
carrera:[
{t:'Gamow: alfa por túnel',p:[
r`Dentro del núcleo la alfa está en un pozo. Fuera, la repulsión $\frac{2Ze^2}{4\pi\varepsilon_0r}$ forma una barrera de unos $25$ a $30\ud{MeV}$, y ella solo tiene de $4$ a $9$. Con WKB ([[F13.05]]), la probabilidad por choque es $e^{-2G}$, con`,
{f:r`2G=2\pi\,\frac{2Z\,\alpha c}{v}\cdot\frac2\pi\left[\arccos\sqrt x-\sqrt{x(1-x)}\right]\qquad x=\frac{R}{b}`},
r`donde $b=\frac{2Z\cdot1,44\ud{MeV\,fm}}{Q}$ es donde la alfa sale de la barrera. De ahí $\ln T_{1/2}\approx a\frac{Z}{\sqrt Q}+b$, la ley de Geiger y Nuttall. Del torio $232$ ($Q=4,08\ud{MeV}$) al polonio $212$ ($8,95\ud{MeV}$) hay un factor dos en energía y **veinticuatro órdenes de magnitud** en vida.`]},
{t:'Fermi: la fuerza débil',p:[
r`En $1933$, Fermi trató la beta como la luz: el electrón y el neutrino no estaban dentro, **se crean**. Con un elemento de matriz constante, la forma del espectro es puro recuento de estados:`,
{f:r`\frac{\dd N}{\dd T}\propto F(Z,T)\,p\,E\,(Q-T)\sqrt{(Q-T)^2-m_\nu^2c^4}`},
r`$F$ corrige la atracción del núcleo. Cerca del final, una masa del neutrino distinta de cero cortaría la curva un poco antes. El experimento **KATRIN** la busca en el tritio, y por ahora pone un tope de menos de medio electronvoltio. El ritmo total crece como $Q^5$ (regla de Sargent).`,
{lista:[r`**Transiciones permitidas.** El par se lleva momento angular orbital cero: $\Delta I=0$ (Fermi) o $0,\pm1$ (Gamow y Teller), sin cambio de paridad. Las prohibidas son miles de veces más lentas.`,r`**La paridad no se conserva.** En $1956$, Chien-Shiung Wu alineó núcleos de cobalto $60$ y vio salir los electrones sobre todo hacia el lado contrario al espín. La naturaleza distingue entre ella misma y su imagen en un espejo ([[F15.10]]).`]}]},
{t:'Multipolos y Mössbauer',p:[
r`Una transición gamma entre espines $I_i$ e $I_f$ se lleva $L$ con $|I_i-I_f|\le L\le I_i+I_f$. Cada unidad de $L$ la frena unas $10^5$ veces. Los isómeros son transiciones de $L$ alto y poca energía. Entre dos estados de espín cero no puede salir un fotón.`,
r`Al emitir, el núcleo retrocede con $\frac{E^2}{2Mc^2}$. Aunque es poco, suele superar la anchura de la línea, y otro núcleo igual no puede reabsorberla. **Mössbauer** descubrió en $1958$ que en un cristal hay una probabilidad de emitir sin crear ni un fonón ([[F14.04]]): retrocede el cristal entero, o sea nada. La línea del hierro $57$, de $14,4\ud{keV}$, tiene una anchura relativa de $3\cdot10^{-13}$. Con ella se midió en una torre de $22,5\ud{m}$ cómo la gravedad frena el tiempo ([[F12.08]]).`]}]},
formulas:[
{n:'Energía de una alfa',f:r`K_\alpha=Q\,\frac{M_Y}{M_Y+M_\alpha}`,d:'El resto es retroceso del hijo.'},
{n:'Beta menos',f:r`Q=(M_X-M_Y)c^2`,d:'Con masas de átomos neutros.'},
{n:'Beta más',f:r`Q=(M_X-M_Y-2m_e)c^2`,d:'Con masas de átomos neutros.'},
{n:'Geiger-Nuttall',f:r`\ln T_{1/2}\approx a\frac{Z}{\sqrt Q}+b`,d:'Consecuencia del efecto túnel.'},
{n:'Espectro beta',f:r`\frac{\dd N}{\dd T}\propto F\,pE\,(Q-T)^2`,d:'Transición permitida y neutrino sin masa.'},
{n:'Retroceso',f:r`E_R=\frac{E_\gamma^2}{2Mc^2}`,d:'Núcleo libre que emite un fotón.'}],
ejemplo:{t:'El uranio y el carbono',p:[
r`Calcula la energía de la alfa del uranio $238$ ($238,050787\ud{u}$), que pasa a torio $234$ ($234,043600\ud{u}$). Después, la energía máxima de los electrones del carbono $14$ ($14,003242\ud{u}$), que pasa a nitrógeno $14$ ($14,003074\ud{u}$).`,
{pasos:[
['Masa que se va',r`$238,050787-234,043600-4,002603=0,004584\ud{u}$.`],
['Energía',r`$0,004584\cdot931,494=4,27\ud{MeV}$.`],
['La de la alfa',r`$4,27\cdot\frac{234}{238}=4,20\ud{MeV}$. El torio se lleva $0,07$.`],
['Carbono',r`$0,000168\cdot931\,494=156\ud{keV}$.`]]}],
fin:['La alfa sale siempre con 4,20 MeV. Los electrones del carbono, con cualquier energía entre 0 y 156 keV, y de media con unos 49: el resto se lo lleva el neutrino.'],
comprueba:[['(238.05078694-234.04359983-4.00260325)*931.494',4.27,''],['4.270*234/238',4.198,''],['(14.00324199-14.003074)*931494',156.5,'']]},
ejercicios:[
{nivel:'base',p:'El radio 226 (Z = 88) emite una alfa. ¿Qué número atómico tiene el hijo?',calc:'88-2',r:86,u:'',pista:'Se van dos protones.',sol:r`$88-2=86$: radón $222$.`},
{nivel:'base',p:'Del uranio 238 al plomo 206 solo cambia A con las alfas. ¿Cuántas se emiten?',calc:'(238-206)/4',r:8,u:'',pista:'Cada alfa quita cuatro.',sol:r`$\frac{238-206}{4}=8$. Y seis betas, para que cuadre $Z$.`},
{nivel:'intermedio',p:'¿Qué energía se libera al desintegrarse el radio 226 (226,025408 u) en radón 222 (222,017576 u), en MeV?',calc:'(226.025408-222.017576-4.002603)*931.494',r:4.87,u:'',pista:'Resta la masa del helio, 4,002603 u.',sol:r`$0,005229\cdot931,494=4,87\ud{MeV}$.`},
{nivel:'intermedio',p:'¿Qué longitud de onda tiene el fotón de 140,5 keV del tecnecio 99m?',calc:'6.62607e-34[J*s]*2.99792e8[m/s]/140.5e3[eV]',r:8.82,u:'pm',pista:r`$\lambda=\frac{hc}{E}$.`,sol:r`$\frac{1239,8}{140\,500}=0,00882\ud{nm}=8,82\ud{pm}$.`},
{nivel:'carrera',p:'¿Con qué energía retrocede un núcleo de bario 137 libre al emitir un fotón de 662 keV?',calc:'(0.662e6[eV])^2/(2*137*931.494e6[eV])',r:1.72,u:'eV',pista:r`$\frac{E^2}{2Mc^2}$.`,sol:r`$\frac{0,662^2}{2\cdot137\cdot931,5}=1,72\cdot10^{-6}\ud{MeV}=1,72\ud{eV}$.`},
{nivel:'carrera',p:'¿A qué distancia del centro sale del túnel la alfa del uranio 238 (hijo con Z = 90 y Q = 4,27 MeV), en fm?',calc:'2*90*1.44/4.27',r:60.7,u:'',pista:r`$b=\frac{2Z\cdot1,44}{Q}$.`,sol:r`$\frac{2\cdot90\cdot1,44}{4,27}=60,7\ud{fm}$. El núcleo solo mide unos $9$: atraviesa más de $50\ud{fm}$ de pared.`}],
errores:[
['Creer que el electrón beta estaba dentro del núcleo','Se crea al desintegrarse, como un fotón al apagarse un nivel.'],
['Esperar que la emisión gamma cambie el elemento','Solo cambia el nivel de energía.'],
['Pensar que lo que se para con papel es inofensivo','Dentro del cuerpo, las alfas son las más dañinas.'],
['Olvidar los dos electrones en la beta más','Con masas atómicas hay que restar 1,022 MeV.']],
test:[
['base','¿Qué es una partícula alfa?',['Un electrón rápido','Un fotón','Un núcleo de helio'],2,'Dos protones y dos neutrones.'],
['base','¿Qué se cambia en una beta menos?',['Un neutrón se vuelve protón','Un protón se vuelve neutrón','Se pierde un nucleón'],0,'Sube Z en uno.'],
['base','¿Por qué propuso Pauli el neutrino?',['Porque lo vio en una placa','Porque faltaba energía en la desintegración beta','Porque sobraba carga'],1,'Un «remedio desesperado» que acertó.'],
['intermedio','¿Por qué las alfas de un isótopo tienen energía fija?',['Porque chocan','Porque son pesadas','Porque solo salen dos cuerpos'],2,'El momento decide el reparto.'],
['intermedio','¿De dónde salen los fotones de 511 keV de una PET?',['De un positrón que se aniquila','Del núcleo excitado','De rayos X'],0,r`$m_ec^2$ cada uno.`],
['intermedio','¿Qué significa la m del tecnecio 99m?',['Que es un metal','Que es un estado que tarda en desexcitarse','Que es artificial'],1,'Un isómero.'],
['carrera','¿Por qué varía tanto la vida de los emisores alfa?',['Por el túnel a través de la barrera','Por la temperatura','Por el número de electrones'],0,'La energía está en el exponente.'],
['carrera','¿Qué demostró el experimento de Wu?',['Que el neutrino tiene masa','Que la energía no se conserva','Que la fuerza débil distingue entre izquierda y derecha'],2,'La paridad no se conserva.'],
['carrera','¿Qué hace posible el efecto Mössbauer?',['Que el núcleo se calienta','Que el retroceso lo toma el cristal entero','Que no hay electrones'],1,'Emisión sin fonones.']],
resumen:['Alfa: sale un helio. Beta: sale un electrón y un antineutrino. Gamma: sale un fotón.',r`La energía sale de la diferencia de masas, $Q=\Delta M\,c^2$.`,'El espectro continuo de la beta reveló el neutrino.','La vida de un emisor alfa depende de forma exponencial de su energía.','La fuerza débil no respeta la simetría de espejo.'],
fuentes:[['OpenStax · Física universitaria, 10.4 Reacciones nucleares',OS+'10-4-reacciones-nucleares'],['Wikipedia · Desintegración alfa',wiki('Desintegraci%C3%B3n_alfa')],['Wikipedia · Desintegración beta',wiki('Desintegraci%C3%B3n_beta')],['Wikipedia · Neutrino',wiki('Neutrino')],AME]
})

ampliar('F15.04',{
minutos:50,
pregunta:'¿Un núcleo se parece más a una gota de agua o a un átomo?',
clave:r`A las dos cosas. Como una **gota**, tiene densidad fija y una superficie que tira, y eso explica su masa y por qué se parte. Como un **átomo**, sus protones y neutrones ocupan capas, y las que se cierran dan núcleos muy estables: con 2, 8, 20, 28, 50, 82 y 126. Son los **números mágicos**. Ningún modelo lo explica todo; se usa el que convenga.`,
objetivos:['Explicar los términos de la fórmula de masas.','Predecir el núcleo más estable para un A dado.','Usar el modelo de capas para predecir espines.','Reconocer vibraciones y rotaciones nucleares.'],
requiere:['F15.01','F13.06','F13.10'],
abre:['F15.05','F15.06','F16.05'],
matematicas:[
{t:'Superficie y volumen',p:[
r`Si un cuerpo crece, su volumen aumenta como $R^3$ y su superficie como $R^2$. Con $R\propto A^{1/3}$, el volumen va como $A$ y la superficie como $A^{2/3}$. Los pequeños tienen más superficie en proporción.`]},
{nivel:'intermedio',t:'El mínimo de una parábola',p:[
r`La función $aZ^2-bZ+c$ es mínima en $Z=\frac{b}{2a}$. La masa de los núcleos con el mismo $A$ es una parábola en $Z$, y el mínimo es el más estable.`]}],
niveles:{
base:[
{t:'Una gota con carga',p:[
'Una gota de agua es redonda porque las moléculas del borde tienen menos vecinos y están menos a gusto: la gota se encoge para tener la menor superficie. A un núcleo le pasa igual. Sus nucleones se pegan a los vecinos, y los del borde se quedan a medias.',
'Pero esta gota tiene carga eléctrica, y los protones quieren alejarse. En los núcleos pequeños gana el pegamento. En los grandes, la repulsión se nota cada vez más, y a partir de cierto tamaño un empujón basta para que la gota se estire, se estrangule y se **parta en dos**. Es la fisión.']},
{t:'Números mágicos',p:[
'Hay núcleos mucho más estables que sus vecinos. Ocurre cuando el número de protones o el de neutrones es 2, 8, 20, 28, 50, 82 o 126. El estaño, con 50 protones, tiene **diez** isótopos estables, más que nadie. El plomo 208 es doblemente mágico, 82 y 126, y es el final de trayecto de muchas cadenas radiactivas.',
{figura:(()=>{
  // Los siete números mágicos como barras: cuántos nucleones caben en cada capa.
  const m=[2,8,20,28,50,82,126],pz=[];m.forEach((n,i)=>{const y=178-25*i,d=n-(m[i-1]||0);pz.push(['linea',150,y,430,y,{color:'var(--gris)'}],['texto',140,y+5,'caben '+d,{ancla:'end'}],['texto',442,y+5,String(n),{ancla:'start',color:'var(--c2)'}]);const s=Math.min(20,280/d);for(let k=0;k<d;k++)pz.push(['circulo',290+(k-(d-1)/2)*s*.94,y-6,Math.min(4.5,s*.42),{color:'var(--c1)',relleno:'var(--c1)'}])})
  pz.push(['texto',480,20,'en total',{color:'var(--c2)',ancla:'start'}])
  return esquema({alto:195,titulo:'Capas del núcleo y números mágicos',piezas:pz})
})(),pie:'Cada capa se llena de abajo arriba. Protones y neutrones tienen sus propias capas.'},
'Es como los gases nobles en la química: capa llena, poca gana de cambiar. María Goeppert Mayer encontró la explicación en 1949, y fue la segunda mujer con el Nobel de Física.']},
{t:'Redondos, pelotas de rugby y peras',p:[
'No todos los núcleos son esferas. Cerca de los números mágicos, sí. Entre medias, muchos son alargados como una pelota de rugby, y giran. Al frenarse emiten rayos gamma de energías ordenadas, como los peldaños de una escalera. Se ha visto incluso alguno con forma de **pera**.']}],
intermedio:[
{t:'La fórmula semiempírica de masas',p:[
r`Weizsäcker, en $1935$, escribió la energía de enlace como suma de cinco efectos:`,
{f:r`B=a_VA-a_SA^{2/3}-a_C\frac{Z(Z-1)}{A^{1/3}}-a_A\frac{(A-2Z)^2}{A}\pm\frac{a_P}{\sqrt A}`},
{tabla:{cab:['Término','Valor (MeV)','Por qué'],filas:[['Volumen','15,75','Cada nucleón se pega a sus vecinos'],['Superficie','17,8','Los del borde tienen menos'],['Coulomb','0,711','Los protones se repelen'],['Asimetría','23,7','Exclusión: mejor tantos de unos como de otros'],['Pares','11,2','Suma si Z y N son pares; resta si impares; nada si A es impar']]}},
r`Con cinco números acierta la masa de más de dos mil núcleos con un error de alrededor del $1\ud{\%}$ en la energía de enlace, salvo los muy ligeros. Lo que le sobra o le falta aparece justo en los números mágicos.`]},
{t:'El más estable de cada A',p:[
r`Derivando respecto a $Z$,`,
{f:r`Z_{est}\approx\frac{A/2}{1+\dfrac{a_C}{4a_A}A^{2/3}}`},
r`Para $A$ pequeño da $\frac A2$; para $238$, $92$. Los demás núcleos con ese $A$ bajan por la parábola con desintegraciones beta hasta el fondo. Si $A$ es par hay **dos** parábolas separadas por el término de pares, y puede haber dos o tres núcleos estables.`]},
{t:'El modelo de capas',p:[
r`Cada nucleón se mueve en el pozo que crean los demás. Parece extraño que no choquen sin parar, pero los estados a los que irían están ocupados. Un oscilador en tres dimensiones cierra capas en $2$, $8$, $20$, $40$, $70$: los tres primeros aciertan y luego falla. Faltaba una pieza: el espín de cada nucleón se acopla **fuertemente** con su órbita.`]}],
carrera:[
{t:'El acoplamiento espín-órbita',p:[
r`Con $V(r)-\xi(r)\,\vec\ell\cdot\vec s$, el nivel $\ell$ se parte en $j=\ell\pm\frac12$, separados proporcionalmente a $2\ell+1$, y baja el de $j$ **mayor**, al revés que en el átomo. El $1f_{7/2}$ se descuelga y cierra en $28$; el $1g_{9/2}$, en $50$; el $1h_{11/2}$, en $82$; y el $1i_{13/2}$, en $126$. La separación entre capas es de unos $\hbar\omega\approx41A^{-1/3}\ud{MeV}$.`,
r`Predice el espín y la paridad de los núcleos impares: los del último nucleón suelto, con paridad $(-1)^\ell$. El oxígeno $17$ tiene $8$ protones y $9$ neutrones, y el noveno está en $1d_{5/2}$: $\frac52^+$, como se mide. Los momentos magnéticos caen entre las dos líneas de **Schmidt**, sin llegar a ellas, señal de que los demás también participan.`]},
{t:'El gas de Fermi',p:[
r`Con $0,085\ud{fm^{-3}}$ de cada clase, $k_F=1,36\ud{fm^{-1}}$ y $E_F=38\ud{MeV}$ ([[F14.05]]). Como el último nucleón está atado con unos $8$, el pozo mide unos $46\ud{MeV}$. La energía cinética media por nucleón, $\frac35E_F$, crece si $N\ne Z$:`,
{f:r`\Delta E\approx\frac{E_F}{3}\,\frac{(N-Z)^2}{A}`},
r`Son unos $13\ud{MeV}$, la mitad del término de asimetría. El resto lo pone la fuerza, más atractiva entre protón y neutrón.`]},
{t:'Movimientos de todos a la vez',p:[
r`Aage Bohr y Mottelson juntaron la gota y las capas. Un núcleo par casi esférico **vibra** como un oscilador, con niveles $0^+$, $2^+$ y un trío $0^+,2^+,4^+$ al doble de energía. Uno deformado **gira**:`,
{f:r`E_I=\frac{\hbar^2}{2\mathcal I}I(I+1)\qquad I=0,2,4\dots\qquad\frac{E(4^+)}{E(2^+)}=\frac{20}{6}=3,33`},
r`Ese cociente distingue los dos casos: $2$ si vibra, $3,33$ si gira. El momento de inercia sale a mitad de camino entre el de un sólido y el de un líquido que solo se ondula, porque los nucleones están **emparejados**, como en un superconductor ([[F14.10]]).`,
r`En la **resonancia dipolar gigante**, todos los protones oscilan contra todos los neutrones, a unos $80A^{-1/3}\ud{MeV}$. Y en los núcleos con exceso de neutrones, lejos del valle, los números mágicos cambian. El litio $11$ tiene dos neutrones en un **halo** tan extenso como un núcleo de plomo. Hoy se calculan núcleos ligeros y medianos desde la fuerza entre nucleones, con ordenador. Hace falta incluir fuerzas a tres.`]}]},
formulas:[
{n:'Fórmula de masas',f:r`B=a_VA-a_SA^{2/3}-a_C\frac{Z(Z-1)}{A^{1/3}}-a_A\frac{(A-2Z)^2}{A}\pm\frac{a_P}{\sqrt A}`,d:'Modelo de la gota.'},
{n:'Núcleo más estable',f:r`Z\approx\frac{A/2}{1+\frac{a_C}{4a_A}A^{2/3}}`,d:r`Con los valores de la tabla, $\frac{a_C}{4a_A}=0,0075$.`},
{n:'Separación entre capas',f:r`\hbar\omega\approx41A^{-1/3}\ud{MeV}`,d:'Oscilador que reproduce el tamaño del núcleo.'},
{n:'Rotación',f:r`E_I=\frac{\hbar^2}{2\mathcal I}I(I+1)`,d:r`Núcleo par deformado, $I$ par.`}],
ejemplo:{t:'El plomo, con cinco términos',p:[
r`Calcula la energía de enlace del plomo $208$ ($Z=82$) con la fórmula de masas y compárala con la medida, $1636,4\ud{MeV}$. ¿Qué $Z$ sería el más estable para $A=208$?`,
{pasos:[
['Volumen',r`$15,75\cdot208=3276,0$.`],
['Superficie',r`$208^{2/3}=35,11$; $-17,8\cdot35,11=-624,9$.`],
['Coulomb',r`$208^{1/3}=5,925$; $-0,711\cdot\frac{82\cdot81}{5,925}=-797,1$.`],
['Asimetría y pares',r`$-23,7\cdot\frac{44^2}{208}=-220,6$; $+\frac{11,2}{14,42}=+0,8$.`],
['Total',r`$1634,2\ud{MeV}$, es decir, $7,86$ por nucleón.`],
['Z estable',r`$\frac{104}{1+0,0075\cdot35,11}=82,3$.`]]}],
fin:['Un error de solo un 0,1 %. Ese par de MeV que faltan se debe a que el plomo 208 es doblemente mágico, y una gota no sabe nada de capas.'],
comprueba:[['15.75*208-17.8*exp(2/3*ln(208))-0.711*82*81/exp(ln(208)/3)-23.7*44^2/208+11.2/sqrt(208)',1634.2,''],['104/(1+0.711/(4*23.7)*exp(2/3*ln(208)))',82.33,'']]},
ejercicios:[
{nivel:'base',p:'El calcio 48 tiene 20 protones. ¿Cuántos neutrones tiene? ¿Es un número mágico?',calc:'48-20',r:28,u:'',pista:'Resta.',sol:r`$48-20=28$, que también es mágico: es doblemente mágico.`},
{nivel:'base',p:'Una capa cierra en 50 y la siguiente, en 82. ¿Cuántos nucleones caben entre las dos?',calc:'82-50',r:32,u:'',pista:'Resta los totales.',sol:r`$82-50=32$.`},
{nivel:'intermedio',p:'¿Qué Z predice la gota como más estable para A = 125? Redondea a un decimal.',calc:'62.5/(1+0.0075*25)',r:52.6,u:'',pista:r`$125^{2/3}=25$.`,sol:r`$\frac{62,5}{1+0,0075\cdot25}=\frac{62,5}{1,1875}=52,6$. El estable es el teluro, $Z=52$.`},
{nivel:'intermedio',p:'¿Cuánta energía de Coulomb tiene el uranio 238 según la gota, en MeV?',calc:'0.711*92*91/exp(ln(238)/3)',r:961,u:'',pista:r`$238^{1/3}=6,197$.`,sol:r`$0,711\cdot\frac{92\cdot91}{6,197}=961\ud{MeV}$. De ahí sale la energía de la fisión.`},
{nivel:'carrera',p:'El primer nivel 2⁺ de un núcleo que gira está a 93,3 keV. ¿A cuántos keV se espera el 4⁺?',calc:'93.3*20/6',r:311,u:'',pista:r`$I(I+1)$ vale $6$ y $20$.`,sol:r`$93,3\cdot\frac{20}{6}=311\ud{keV}$. En el hafnio $180$ se mide $309$.`},
{nivel:'carrera',p:'¿Qué separación entre capas se espera en el plomo 208, en MeV?',calc:'41/exp(ln(208)/3)',r:6.92,u:'',pista:r`$41A^{-1/3}$.`,sol:r`$\frac{41}{5,925}=6,92\ud{MeV}$.`}],
errores:[
['Creer que el modelo de la gota supone un líquido de verdad','Es una comparación: densidad constante y tensión superficial.'],
['Buscar los números mágicos de los electrones en el núcleo','Son otros: el espín y la órbita se acoplan al revés y con más fuerza.'],
['Pensar que un núcleo mágico no puede ser radiactivo','El estaño 132 es doblemente mágico y vive 40 segundos: le sobran neutrones.'],
['Dar por redondos todos los núcleos','Lejos de los números mágicos, la mayoría está deformada.']],
test:[
['base','¿Qué explica mejor la fisión?',['El modelo de capas','El modelo de la gota','El número de electrones'],1,'Una gota que se estira y se parte.'],
['base','¿Cuál de estos números es mágico?',['82','60','100'],0,'El del plomo.'],
['base','¿A qué se parecen los núcleos mágicos en química?',['A los metales','A los ácidos','A los gases nobles'],2,'Capas llenas.'],
['intermedio','¿Qué término favorece que haya tantos protones como neutrones?',['El de superficie','El de asimetría','El de Coulomb'],1,'Viene del principio de exclusión.'],
['intermedio','¿Por qué no chocan sin parar los nucleones?',['Porque los estados a los que irían están ocupados','Porque están muy lejos','Porque no interactúan'],0,'Principio de exclusión.'],
['intermedio','¿Dónde falla más la gota?',['En los impares','En los muy pesados','En los números mágicos'],2,'No sabe de capas.'],
['carrera','¿Qué hubo que añadir al pozo para obtener 28, 50 y 82?',['Un campo magnético','Un fuerte acoplamiento espín-órbita','Una barrera eléctrica'],1,r`Baja el nivel de $j$ mayor.`],
['carrera','Un núcleo par tiene $E(4^+)/E(2^+)=3,3$. ¿Qué hace?',['Gira','Vibra','Se fisiona'],0,r`$\frac{20}{6}$.`],
['carrera','¿De dónde sale el espín del oxígeno 17?',['De los 17 nucleones por igual','De los 8 protones','Del noveno neutrón'],2,r`Está en $1d_{5/2}$.`]],
resumen:['La gota explica masas, tamaños y fisión con cinco términos.','Las capas explican los números mágicos y los espines.','El acoplamiento espín-órbita es la clave de las capas.',r`Para cada $A$ hay un $Z$ más estable, el fondo de una parábola.`,'Los núcleos deformados giran; los casi esféricos, vibran.'],
fuentes:[['Wikipedia · Fórmula de Weizsäcker',wiki('F%C3%B3rmula_de_Weizs%C3%A4cker')],['Wikipedia · Modelo de capas nuclear',wiki('Modelo_de_capas_nuclear')],['OpenStax · Física universitaria, 10.2 Energía de enlace nuclear',OS+'10-2-energia-de-enlace-nuclear'],AME]
})

ampliar('F15.05',{
minutos:50,
pregunta:'¿Se puede convertir un elemento en otro?',
clave:r`Sí, y se hace a diario. Hay que acertar a un núcleo con otra partícula. Los neutrones lo tienen fácil, porque no tienen carga y nada los repele. Para medir la probabilidad de acertar se usa la **sección eficaz**: el tamaño aparente del blanco. Puede ser miles de veces mayor que el núcleo de verdad, o miles de veces menor.`,
objetivos:['Ajustar una reacción nuclear y calcular su energía.','Usar la sección eficaz para saber cuántas partículas reaccionan.','Calcular la energía umbral de una reacción.','Explicar las resonancias y la ley 1/v.'],
requiere:['F15.03','F04.08'],
abre:['F15.06','F15.08','F16.03','F17.09'],
matematicas:[
{t:'Dardos contra dianas',p:[
r`Lanzas dardos al azar a una pared de $1\ud{m^2}$ con $50$ dianas de $10\ud{cm^2}$ cada una. Las dianas cubren $500\ud{cm^2}$ de $10\,000$: aciertas el $5\ud{\%}$ de las veces. Con núcleos se hace al revés: se cuenta cuántos aciertan y se deduce el tamaño de la diana.`]},
{nivel:'intermedio',t:'Capas que tapan capas',p:[
r`Si cada capa fina quita la misma fracción $n\sigma\,\dd x$ de lo que llega, tras un grosor $x$ queda $e^{-n\sigma x}$. Es la misma ley que la desintegración, con distancia en vez de tiempo.`]}],
niveles:{
base:[
{t:'Alquimia de verdad',p:[
'En 1919, Ernest Rutherford disparó partículas alfa contra nitrógeno y encontró oxígeno e hidrógeno. Había cambiado un elemento por otro. Desde entonces se ha hecho hasta oro a partir de mercurio. Sale carísimo y, casi siempre, radiactivo.',
'Lo importante de verdad es otra cosa. En un reactor se meten muestras entre neutrones y salen los isótopos con los que se diagnostica en los hospitales. En un ciclotrón del propio hospital se hace el flúor 18 de cada mañana. Y los 26 elementos que siguen al uranio hasta el 118 se han fabricado así, los últimos átomo a átomo.']},
{t:'Apuntar a un guisante en un estadio',p:[
'El núcleo es tan pequeño que casi todo lo que disparas pasa de largo. A lo que «se ve» desde el proyectil se le llama **sección eficaz**. Se mide en **barns**, granero en inglés: la puso un físico que bromeaba con que el uranio era para los neutrones «tan grande como un granero».',
{tabla:{cab:['Neutrón lento contra…','Sección eficaz para absorberlo','Consecuencia'],filas:[['Oxígeno','0,0002 barns','El agua pesada casi no los gasta'],['Hidrógeno','0,33 barns','El agua común gasta algunos'],['Uranio 235','680 barns','Combustible'],['Cadmio','2500 barns','Barras de control'],['Gadolinio','49 000 barns','Apaga reactores']]}},
'El tamaño geométrico de todos ellos es de 1 o 2 barns. Un neutrón lento es una onda, y una onda puede ser atrapada desde muy lejos.']},
{t:'Delatar sin tocar',p:[
'Si metes un objeto entre neutrones, cada elemento se vuelve un poco radiactivo y emite gammas propias. Así se sabe de qué está hecho, hasta cantidades de una parte por mil millones, sin arrancar ni una pizca. Se ha usado con cabellos, cerámicas antiguas y cuadros.']}],
intermedio:[
{t:'Energía de una reacción',p:[
r`Se escribe $a+X\to b+Y$, o $X(a,b)Y$. Se conservan la carga, el número de nucleones, el momento y la energía total:`,
{f:r`Q=(m_a+m_X-m_b-m_Y)c^2`},
r`Con $Q>0$ se libera energía. Con $Q<0$ hay que aportarla, y más que $|Q|$: parte se queda en mover el conjunto. Con el blanco quieto, la energía **umbral** es`,
{f:r`K_{umbral}=|Q|\,\frac{m_a+m_X}{m_X}`},
r`La de Rutherford, $^{14}\text{N}(\alpha,p){}^{17}\text{O}$, tiene $Q=-1,19\ud{MeV}$. Además, si el proyectil tiene carga debe vencer la barrera eléctrica, o atravesarla por túnel.`]},
{t:'Sección eficaz',p:[
r`Un haz de $\Phi$ partículas por metro cuadrado y segundo, sobre $N$ núcleos, produce $R=\Phi\sigma N$ reacciones por segundo. Un **barn** son $10^{-28}\ud{m^2}$. En un material de $n$ núcleos por metro cúbico, el haz se atenúa así:`,
{f:r`I=I_0e^{-n\sigma x}\qquad\qquad\ell=\frac{1}{n\sigma}`},
r`$\ell$ es el recorrido libre medio. Para un neutrón lento en cadmio es de menos de una décima de milímetro.`]},
{t:'Fabricar isótopos',p:[
r`Mientras se irradia, el producto se crea a ritmo $R$ y se desintegra: $A(t)=R(1-e^{-\lambda t})$. Tras un periodo se tiene la mitad del máximo; tras tres, el $87\ud{\%}$. Irradiar más es perder el tiempo.`]}],
carrera:[
{t:'Núcleo compuesto y resonancias',p:[
r`Bohr propuso en $1936$ que el proyectil se mezcla con el núcleo, reparte su energía entre todos y el conjunto olvida cómo se formó. Si la energía coincide con un nivel, hay una **resonancia**. Con un solo nivel, la fórmula de **Breit y Wigner** para $a\to b$ es`,
{f:r`\sigma_{ab}(E)=\frac{\pi}{k^2}\,g\,\frac{\Gamma_a\Gamma_b}{(E-E_r)^2+\frac{\Gamma^2}{4}}\qquad g=\frac{2J+1}{(2s_a+1)(2I+1)}`},
r`con $\Gamma=\frac\hbar\tau$ la anchura total. Cuanto más fina, más vive. Las resonancias del uranio $238$ entre $6$ y $200\ud{eV}$ son tan altas que se tragan los neutrones que están frenando, y eso condiciona el diseño de un reactor.`,
r`El máximo no depende del tamaño del núcleo sino de la **longitud de onda**: $\frac{\pi}{k^2}$. Para un neutrón de $0,0253\ud{eV}$ son $26$ millones de barns. El xenón $135$, con $2,7$ millones, es el que más se acerca.`]},
{t:'La ley 1/v',p:[
r`A energías muy bajas y lejos de resonancias, $\Gamma_a\propto k$, y queda $\sigma\propto\frac{k}{k^2}=\frac1k\propto\frac1v$. La interpretación corta: cuanto más lento, más rato pasa cerca. La siguen el boro $10$ y el helio $3$, y por eso se usan para contar neutrones.`]},
{t:'Partículas cargadas: el factor S',p:[
r`Con carga, todo lo domina el túnel. Se separa lo conocido de lo que aporta el núcleo:`,
{f:r`\sigma(E)=\frac{S(E)}{E}\,e^{-2\pi\eta}\qquad\qquad2\pi\eta=31,29\,Z_1Z_2\sqrt{\frac{\mu}{E}}`},
r`con $\mu$ en $\ud{u}$ y $E$ en $\ud{keV}$. $S(E)$ varía poco y permite extrapolar del laboratorio a las energías de una estrella, donde las reacciones son tan raras que se mide bajo una montaña para que no molesten los rayos cósmicos ([[F16.03]]).`]},
{t:'Reacciones directas',p:[
r`Cuando el proyectil va rápido, a veces solo toca un nucleón. En una $(d,p)$, el deuterón deja un neutrón y el protón sigue. La distribución angular del protón tiene un pico cuyo ángulo delata el momento angular $\ell$ del orbital donde cayó el neutrón. Así se confirmó, nivel a nivel, el modelo de capas ([[F15.04]]).`]}]},
formulas:[
{n:'Energía de la reacción',f:r`Q=(m_a+m_X-m_b-m_Y)c^2`,d:'Positiva si se libera.'},
{n:'Energía umbral',f:r`K_{umbral}=|Q|\frac{m_a+m_X}{m_X}`,d:'Blanco en reposo, sin relatividad.'},
{n:'Ritmo de reacción',f:r`R=\Phi\sigma N`,d:r`$\Phi$, partículas por unidad de área y tiempo.`},
{n:'Atenuación',f:r`I=I_0e^{-n\sigma x}`,d:r`$n$, núcleos por unidad de volumen.`},
{n:'Activación',f:r`A(t)=\Phi\sigma N(1-e^{-\lambda t})`,d:'Blanco delgado que casi no se gasta.'},
{n:'Breit-Wigner',f:r`\sigma=\frac{\pi}{k^2}g\frac{\Gamma_a\Gamma_b}{(E-E_r)^2+\Gamma^2/4}`,d:'Una resonancia aislada.'}],
ejemplo:{t:'La reacción de Rutherford y una lámina de cadmio',p:[
r`La reacción $^{14}\text{N}(\alpha,p){}^{17}\text{O}$ tiene masas $14,003074$; $4,002603$; $1,007825$ y $16,999132\ud{u}$. ¿Cuál es su umbral? Después, una lámina de cadmio de $0,20\ud{mm}$ ($4,63\cdot10^{28}$ núcleos por metro cúbico, $2450$ barns): ¿qué fracción de neutrones lentos la cruza?`,
{pasos:[
['Masas',r`$18,005677-18,006957=-0,001280\ud{u}$.`],
['Q',r`$-0,001280\cdot931,494=-1,19\ud{MeV}$.`],
['Umbral',r`$1,19\cdot\frac{18}{14}=1,53\ud{MeV}$.`],
['Cadmio',r`$n\sigma=4,63\cdot10^{28}\cdot2,45\cdot10^{-25}=11\,340\ud{m^{-1}}$.`],
['Fracción',r`$e^{-11\,340\cdot2\cdot10^{-4}}=e^{-2,27}=0,103=10,3\ud{\%}$.`]]}],
fin:['Las alfas de Rutherford llevaban 7,7 MeV: de sobra para el umbral, pero por debajo de la barrera eléctrica. Entraron por túnel, diez años antes de que se supiera que eso existía. En el cadmio, un milímetro basta para dejar pasar uno de cada 80 000 neutrones.'],
comprueba:[['(14.00307400+4.00260325-1.00782503-16.99913176)*931.494*(-1)*18/14',1.532,''],['exp(-4.63e28*2450e-28*2e-4)',10.35,'%']]},
ejercicios:[
{nivel:'base',p:'En la reacción boro 10 + neutrón → litio 7 + X, ¿cuántos nucleones tiene X?',calc:'10+1-7',r:4,u:'',pista:'Suma antes y después.',sol:r`$10+1-7=4$: es helio, una partícula alfa.`},
{nivel:'base',p:'Una lámina deja pasar la mitad de los neutrones. ¿Qué tanto por ciento dejan pasar cuatro láminas iguales?',calc:'0.5^4',r:6.25,u:'%',pista:'Multiplica cuatro veces.',sol:r`$0,5^4=0,0625=6,25\ud{\%}$.`},
{nivel:'intermedio',p:'¿Cuánta energía libera deuterio (2,014102 u) + tritio (3,016049 u) → helio 4 (4,002603 u) + neutrón (1,008665 u), en MeV?',calc:'(2.014102+3.016049-4.002603-1.008665)*931.494',r:17.6,u:'',pista:'Resta las masas.',sol:r`$0,018883\cdot931,494=17,6\ud{MeV}$.`},
{nivel:'intermedio',p:'Se irradia una muestra durante dos periodos del isótopo que se forma. ¿Qué parte de la actividad máxima alcanza, en tanto por ciento?',calc:'1-0.5^2',r:75,u:'%',pista:r`$1-e^{-\lambda t}$.`,sol:r`$1-\frac14=75\ud{\%}$.`},
{nivel:'carrera',p:'¿Cuántas reacciones por segundo hay en 1 mg de cobalto 59 (37,2 barns) con un flujo de 10¹⁴ neutrones por cm² y segundo, en miles de millones?',calc:'1e14*37.2e-24*1e-3/58.933*6.02214e23/1e9',r:38,u:'',pista:r`$N=1,022\cdot10^{19}$ núcleos.`,sol:r`$10^{14}\cdot3,72\cdot10^{-23}\cdot1,022\cdot10^{19}=3,80\cdot10^{10}$ por segundo: $38,0$ miles de millones.`},
{nivel:'carrera',p:'Una resonancia tiene una anchura de 0,10 eV. ¿Cuánto vive el núcleo compuesto?',calc:'1.05457e-34[J*s]/0.1[eV]',r:6.58,u:'fs',pista:r`$\tau=\frac\hbar\Gamma$.`,sol:r`$\frac{6,582\cdot10^{-16}}{0,10}=6,58\cdot10^{-15}\ud{s}=6,58\ud{fs}$. Un nucleón cruzaría el núcleo cientos de millones de veces.`}],
errores:[
['Tomar la sección eficaz por el tamaño del núcleo','Es una probabilidad expresada como área, y cambia con la energía y con el proyectil.'],
['Creer que un neutrón rápido reacciona mejor','Casi siempre al contrario: los lentos se absorben mucho más.'],
['Suponer que basta con aportar |Q|','Hay que aportar más, porque el conjunto sigue moviéndose.'],
['Pensar que todo lo irradiado se vuelve radiactivo','Los rayos gamma corrientes y los rayos X no activan. Los neutrones, sí.']],
test:[
['base','¿Por qué entran con facilidad los neutrones en un núcleo?',['Porque son muy rápidos','Porque no tienen carga','Porque son pequeños'],1,'Nada los repele.'],
['base','¿Para qué sirve el cadmio en un reactor?',['Para absorber neutrones','Para producir calor','Para dar luz'],0,'Barras de control.'],
['base','¿Qué es la sección eficaz?',['El diámetro de un átomo','La energía de la reacción','El tamaño aparente del blanco'],2,'Una probabilidad medida como un área.'],
['intermedio','¿Qué se conserva siempre en una reacción nuclear?',['La masa en reposo','El número de nucleones','El número de neutrones'],1,'Y la carga, el momento y la energía total.'],
['intermedio','¿Por qué no compensa irradiar diez periodos?',['Porque la actividad ya está saturada','Porque el blanco se funde','Porque se acaban los neutrones'],0,'Se crea tanto como se pierde.'],
['intermedio','Se duplica el grosor de un blindaje que dejaba pasar el 10 %. ¿Cuánto pasa?',['5 %','0 %','1 %'],2,r`$0,1^2$.`],
['carrera','¿Cómo varía con la velocidad la absorción de neutrones muy lentos?',['Como $v$','Como $1/v$','No varía'],1,'Más tiempo cerca del núcleo.'],
['carrera','¿Qué indica una resonancia muy estrecha?',['Un estado que vive mucho','Un blanco muy grueso','Un detector malo'],0,r`$\tau=\frac\hbar\Gamma$.`],
['carrera','¿Para qué se define el factor S?',['Para contar neutrones','Para medir la masa','Para extrapolar a energías de las estrellas'],2,'Aparta la exponencial del túnel.']],
resumen:['Una reacción nuclear cambia unos núcleos en otros.',r`La energía sale de las masas: $Q=\Delta m\,c^2$.`,r`La sección eficaz dice la probabilidad: $I=I_0e^{-n\sigma x}$.`,'Los neutrones lentos se absorben mejor, y mucho más en las resonancias.','Si falta energía, el umbral es mayor que |Q|.'],
fuentes:[['OpenStax · Física universitaria, 10.4 Reacciones nucleares',OS+'10-4-reacciones-nucleares'],['Wikipedia · Procesos nucleares',wiki('Procesos_nucleares')],['Wikipedia · Sección eficaz',wiki('Secci%C3%B3n_eficaz')],AME]
})

ampliar('F15.06',{
minutos:55,
pregunta:'¿Por qué es tan fácil partir uranio y tan difícil fusionar hidrógeno?',
clave:r`Al uranio le basta con que le entre un neutrón lento: tiembla, se parte y suelta otros dos o tres, que pueden partir a los vecinos. Es la **reacción en cadena**. Para fusionar hay que juntar dos núcleos que se repelen, y eso pide más de cien millones de grados y que nada los toque. La fisión da electricidad desde los años cincuenta. La fusión, todavía no.`,
objetivos:['Calcular la energía de una fisión y de una fusión.','Explicar qué es el factor de multiplicación.','Entender el papel de los neutrones retardados.','Usar el criterio de Lawson.'],
requiere:['F15.05','F15.04','F07.09'],
abre:['F15.07','F16.03'],
matematicas:[
{t:'Multiplicar una y otra vez',p:[
r`Si cada fisión provoca $k$ nuevas, tras $n$ generaciones hay $k^n$. Con $k=2$, en $80$ pasos se llega a $10^{24}$: un kilo de uranio. Con $k=0,99$, tras $500$ pasos queda el $0,7\ud{\%}$. Con $k=1$, ni sube ni baja.`]},
{nivel:'intermedio',t:'Crecimiento por generaciones',p:[
r`Si cada generación dura $\ell$ y multiplica por $k$ cercano a $1$, la población crece como $e^{t/T}$, con $T=\frac{\ell}{k-1}$, el **periodo** del reactor.`]}],
niveles:{
base:[
{t:'Partir',p:[
'En diciembre de 1938, Otto Hahn y Fritz Strassmann encontraron bario donde solo habían puesto uranio y neutrones. No entendían nada. Lise Meitner, exiliada en Suecia, lo explicó paseando por la nieve con su sobrino Otto Frisch: el núcleo se había **partido** en dos. El Nobel se lo dieron solo a Hahn.',
'Una fisión da unos 200 millones de electronvoltios. Quemar un átomo de carbono, unos 4. Un kilo de uranio 235 equivale a casi tres mil toneladas de carbón.',
{figura:(()=>{
  // Reacción en cadena: un neutrón, una fisión y dos neutrones útiles por generación.
  const pz=[],N=[[95,110],[245,55],[245,165],[395,25],[395,82],[395,138],[395,195]],u=([x,y])=>pz.push(['circulo',x,y,15,{color:'var(--c1)',relleno:'var(--c1)'}])
  pz.push(['flecha',25,110,76,110,'',{color:'var(--c2)'}])
  ;[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]].forEach(([a,b])=>{const [x,y]=N[a],[X,Y]=N[b],d=Math.hypot(X-x,Y-y),ux=(X-x)/d,uy=(Y-y)/d;pz.push(['flecha',x+18*ux,y+18*uy,X-20*ux,Y-20*uy,'',{color:'var(--c2)'}])})
  N.forEach(u);for(const n of N.slice(3))for(const s of [-9,9])pz.push(['flecha',n[0]+18,n[1]+s*.4,n[0]+68,n[1]+s*1.5,'',{color:'var(--c2)'}])
  pz.push(['texto',95,225,'1'],['texto',245,225,'2'],['texto',395,225,'4'],['texto',505,225,'8…'])
  return esquema({alto:235,titulo:'Reacción en cadena',piezas:pz})
})(),pie:'Azul, uranio 235. Naranja, neutrones. En un reactor se deja que solo uno, de media, siga la cadena.'}]},
{t:'Domar la cadena',p:[
'En una central, de los dos o tres neutrones de cada fisión se consigue que **exactamente uno** provoque otra. El resto escapa o se absorbe. Si sube un poco, se meten barras que se tragan neutrones. El calor hierve agua, el vapor mueve una turbina y la turbina, un generador. Salvo el combustible, es como una central de carbón.',
'El uranio natural solo tiene un 0,7 % del que se parte bien. Por eso se **enriquece** hasta un 3 o un 5 %. Con esa proporción no puede explotar como una bomba. El problema es otro: los trozos que quedan son muy radiactivos y siguen dando calor aunque se pare el reactor. Hay que enfriarlos y luego guardarlos durante miles de años.']},
{t:'Unir',p:[
'El Sol junta hidrógeno y hace helio: 600 millones de toneladas cada segundo. En la Tierra se intenta con dos hidrógenos pesados, **deuterio y tritio**. A más de cien millones de grados no hay vasija que aguante. Se hace flotar el gas con imanes, en una especie de rosquilla, o se aplasta una bolita con láseres.',
'En diciembre de 2022, en California, una bolita dio por primera vez más energía que la luz láser que recibió. En 2025 llegaron a cuatro veces más. Pero los láseres gastaron de la red cien veces más de lo que entregaron. Falta bastante para enchufar algo.']}],
intermedio:[
{t:'Energía de una fisión',p:[
r`Por ejemplo, $^{235}\text{U}+n\to{}^{141}\text{Ba}+{}^{92}\text{Kr}+3n$. De la curva de enlace: se pasa de $7,6$ a $8,5\ud{MeV}$ por nucleón, y $235\cdot0,9\approx200\ud{MeV}$. Se reparten así:`,
{tabla:{cab:['Dónde va','MeV'],filas:[['Movimiento de los fragmentos','168'],['Neutrones','5'],['Gammas inmediatas','7'],['Desintegraciones posteriores','14, más unos 9 en neutrinos que se pierden']]}},
r`Ese calor residual es el $6$ o $7\ud{\%}$ de la potencia al parar, y alrededor del $1\ud{\%}$ tras unas horas. En Fukushima falló su refrigeración, no la cadena, que se había detenido.`]},
{t:'El factor de multiplicación',p:[
r`$k$ es el número medio de fisiones que provoca cada fisión. $k<1$, subcrítico; $k=1$, crítico; $k>1$, crece. Los neutrones salen con unos $2\ud{MeV}$ y el uranio $235$ los prefiere lentos: hay que **moderarlos** a choques contra núcleos ligeros. Con hidrógeno bastan unos $18$; con carbono, $115$.`,
r`Una ventaja del agua: si se calienta, se hace menos densa, modera peor y $k$ **baja** sola. En Chernóbil, moderado con grafito, perder agua subía $k$.`]},
{t:'Fusión: qué hace falta',p:[
r`$^2\text{H}+{}^3\text{H}\to{}^4\text{He}\;(3,5\ud{MeV})+n\;(14,1\ud{MeV})$. La alfa se queda y calienta el plasma; el neutrón sale y calienta la pared. Para que se mantenga, lo que aportan las alfas debe superar las pérdidas. Es el **criterio de Lawson**:`,
{f:r`n\,T\,\tau_E\gtrsim3\cdot10^{21}\ud{keV\,s/m^3}`},
r`con $n$ la densidad, $T$ la temperatura y $\tau_E$ lo que tarda en escaparse la energía. Un **tokamak** va con poca densidad y segundos de confinamiento; el láser, con densidad altísima y una décima de nanosegundo. El tritio no existe en la naturaleza en cantidad: habrá que fabricarlo en la pared, con litio y los propios neutrones.`]}],
carrera:[
{t:'Por qué se parte el 235 y no el 238',p:[
r`Al deformarse un poco la gota, la superficie aumenta y la energía de Coulomb baja. La esfera deja de ser estable si $\frac{Z^2}{A}\gtrsim48$. Para el uranio vale $36$: hay una **barrera** de unos $6\ud{MeV}$. Un neutrón aporta al entrar su energía de separación. En el $235$ se forma un núcleo par-par y son $6,5\ud{MeV}$: basta aunque llegue parado. En el $238$ se forma uno impar, son $4,8$, y el neutrón tiene que traer más de $1\ud{MeV}$. Lo decide el término de pares ([[F15.04]]). Sin neutrón también hay fisión **espontánea**, por túnel, rarísima en el uranio.`,
r`Los fragmentos suelen ser desiguales, hacia $A\approx95$ y $140$, por la influencia de las capas de $50$ y $82$.`]},
{t:'Cinética: los neutrones retardados',p:[
r`La generación dura en un reactor de agua menos de $10^{-4}\ud{s}$. Con $k=1,001$, el periodo sería de una décima de segundo: incontrolable. Lo salva que una fracción $\beta=0,65\ud{\%}$ de los neutrones sale **más tarde**, de fragmentos que se desintegran en segundos o en un minuto. Mientras $\rho=\frac{k-1}{k}<\beta$, mandan ellos:`,
{f:r`T\approx\frac{\beta-\rho}{\lambda\rho}\qquad\lambda\approx0,08\ud{s^{-1}}`},
r`y el periodo es de minutos. Si $\rho>\beta$, el reactor es crítico solo con los inmediatos. Es la frontera que se cruzó en Chernóbil.`,
r`Otro efecto: el **xenón $135$**, con $2,7$ millones de barns. Nace de un yodo de $6,6$ horas, así que aumenta tras una parada e impide arrancar durante un día.`]},
{t:'Cuánto reacciona un plasma',p:[
r`La potencia por volumen es $\frac{n^2}{4}\langle\sigma v\rangle E_{fus}$, con $\langle\sigma v\rangle$ la media sobre la distribución de Maxwell. Igualando $\frac{n^2}{4}\langle\sigma v\rangle E_\alpha=\frac{3nT}{\tau_E}$,`,
{f:r`n\tau_E=\frac{12\,T}{\langle\sigma v\rangle E_\alpha}`},
r`Entre $10$ y $20\ud{keV}$, $\langle\sigma v\rangle\propto T^2$, y por eso lo que importa es el producto triple $nT\tau_E$, que se puede mejorar por cualquiera de los tres lados. **Energía de la red** y ganancia del plasma son cosas distintas: $Q=\frac{P_{fus}}{P_{ext}}$ no cuenta lo que gastan los láseres o los imanes. El tokamak ITER, en construcción en el sur de Francia, aspira a $Q=10$.`,
r`Los neutrones de $14\ud{MeV}$ son a la vez el producto y el problema: desplazan todos los átomos de la pared muchas veces en la vida de la máquina y crean helio dentro del acero, que se hincha y se vuelve frágil.`]}]},
formulas:[
{n:'Ganancia por generación',f:r`N=N_0k^n`,d:r`$k$, factor de multiplicación.`},
{n:'Reactividad',f:r`\rho=\frac{k-1}{k}`,d:r`Cero en un reactor estable.`},
{n:'Periodo con retardados',f:r`T\approx\frac{\beta-\rho}{\lambda\rho}`,d:r`Para $0<\rho<\beta$; $\beta=0,0065$ en uranio $235$.`},
{n:'Choques para moderar',f:r`n=\frac1\xi\ln\frac{E_0}{E}`,d:r`$\xi=1$ en hidrógeno y $0,158$ en carbono.`},
{n:'Criterio de Lawson',f:r`nT\tau_E\gtrsim3\cdot10^{21}\ud{keV\,s/m^3}`,d:'Deuterio y tritio, ignición.'}],
ejemplo:{t:'El combustible de un día',p:[
r`Una central da $1000\ud{MW}$ eléctricos con un rendimiento del $33\ud{\%}$. ¿Cuánto uranio $235$ fisiona en un día? ¿Y cuánto deuterio y tritio gastaría una de fusión con el mismo rendimiento?`,
{pasos:[
['Potencia térmica',r`$\frac{1000}{0,33}=3030\ud{MW}$.`],
['Fisiones',r`$\frac{3,03\cdot10^9}{200\cdot1,602\cdot10^{-13}}=9,46\cdot10^{19}$ por segundo.`],
['Uranio',r`$9,46\cdot10^{19}\cdot86\,400\cdot\frac{0,235}{6,022\cdot10^{23}}=3,19\ud{kg}$.`],
['Fusiones',r`$\frac{3,03\cdot10^9}{17,6\cdot1,602\cdot10^{-13}}=1,075\cdot10^{21}$ por segundo.`],
['Deuterio y tritio',r`$1,075\cdot10^{21}\cdot86\,400\cdot\frac{0,00503}{6,022\cdot10^{23}}=0,776\ud{kg}$.`]]}],
fin:['Tres kilos de uranio o menos de uno de hidrógeno pesado. Una central de carbón equivalente quema unas 9000 toneladas al día.'],
comprueba:[['1000[MW]/0.33/(200e6[eV])*1[d]*0.235[kg]/6.02214e23',3.188,'kg'],['1000[MW]/0.33/(17.6e6[eV])*1[d]*0.00503[kg]/6.02214e23',0.7756,'kg']]},
ejercicios:[
{nivel:'base',p:'Cada fisión provoca dos. Empezando con una, ¿cuántas hay en la décima generación de duplicaciones?',calc:'2^10',r:1024,u:'',pista:'Multiplica por dos diez veces.',sol:r`$2^{10}=1024$.`},
{nivel:'base',p:'El combustible de una central lleva un 4 % de uranio 235. ¿Cuántos kilos hay en 25 toneladas?',calc:'0.04*25000',r:1000,u:'',pista:'Pasa a kilos.',sol:r`$0,04\cdot25\,000=1000\ud{kg}$.`},
{nivel:'intermedio',p:'¿Cuánta energía da fisionar 1 g de uranio 235, a 200 MeV por fisión, en MW·h?',calc:'0.001/0.235*6.02214e23*200e6[eV]/(1[MW]*1[h])',r:22.8,u:'',pista:r`$2,56\cdot10^{21}$ núcleos.`,sol:r`$2,56\cdot10^{21}\cdot3,204\cdot10^{-11}=8,21\cdot10^{10}\ud{J}=22,8\ud{MW\,h}$. Lo que gastan siete hogares en un año.`},
{nivel:'intermedio',p:'¿Cuántos choques con hidrógeno frenan un neutrón de 2 MeV a 0,025 eV?',calc:'ln(2e6/0.025)',r:18.2,u:'',pista:r`$\xi=1$.`,sol:r`$\ln(8\cdot10^7)=18,2$.`},
{nivel:'carrera',p:'¿Qué periodo, en segundos, tiene un reactor de uranio con ρ = 0,001 (β = 0,0065 y λ = 0,08 s⁻¹)?',calc:'(0.0065-0.001)/(0.08*0.001)',r:68.8,u:'',pista:r`$\frac{\beta-\rho}{\lambda\rho}$.`,sol:r`$\frac{0,0055}{0,00008}=68,8\ud{s}$. Sin retardados sería una décima de segundo.`},
{nivel:'carrera',p:'Un plasma tiene n = 10²⁰ m⁻³ y T = 15 keV. ¿Qué tiempo de confinamiento, en segundos, pide el criterio de Lawson?',calc:'3e21/(1e20*15)',r:2,u:'',pista:r`$\tau_E=\frac{3\cdot10^{21}}{nT}$.`,sol:r`$\frac{3\cdot10^{21}}{1,5\cdot10^{21}}=2\ud{s}$.`}],
errores:[
['Creer que una central puede explotar como una bomba','Con un 4 % de uranio 235 no es posible. Sí puede haber explosiones de vapor o de hidrógeno.'],
['Pensar que «crítico» quiere decir peligroso','Un reactor en marcha normal es crítico: k = 1.'],
['Creer que al parar la cadena se acaba el calor','Los fragmentos siguen desintegrándose y hay que refrigerar.'],
['Confundir ganancia del combustible con ganancia de la instalación','Los láseres consumen cien veces más de lo que entregan.']],
test:[
['base','¿Qué mantiene una reacción en cadena?',['El calor','Los neutrones que salen de cada fisión','El agua'],1,'Parten a otros núcleos.'],
['base','¿Por qué hace falta tanta temperatura para la fusión?',['Para vencer la repulsión entre núcleos','Para fundir el metal','Para que brille'],0,'Los dos son positivos.'],
['base','¿Qué falló en Fukushima?',['La reacción en cadena se descontroló','Explotó el uranio','La refrigeración del calor residual'],2,'La cadena ya estaba detenida.'],
['intermedio','¿Para qué sirve el moderador?',['Para frenar los neutrones','Para absorberlos todos','Para enfriar la turbina'],0,'El uranio 235 los prefiere lentos.'],
['intermedio','En la fusión de deuterio y tritio, ¿quién se lleva más energía?',['El helio','Los dos igual','El neutrón'],2,r`$14,1$ de $17,6\ud{MeV}$.`],
['intermedio','¿Qué significa k = 1?',['Que el reactor está apagado','Que la potencia es constante','Que va a explotar'],1,'Cada fisión provoca otra.'],
['carrera','¿Por qué se fisiona el uranio 235 con neutrones lentos y el 238 no?',['Porque pesa menos','Porque al formar un núcleo par la energía supera la barrera','Porque es redondo'],1,'El término de pares.'],
['carrera','¿Qué permite controlar un reactor?',['La fracción de neutrones retardados','El tamaño de la turbina','Los rayos gamma'],0,'Alarga el periodo a minutos.'],
['carrera','¿Por qué aparece el producto $nT\\tau_E$?',['Porque la presión es constante','Porque es fácil de medir','Porque $\\langle\\sigma v\\rangle\\propto T^2$ en la zona útil'],2,'Entre 10 y 20 keV.']],
resumen:['Una fisión da unos 200 MeV y dos o tres neutrones.',r`Un reactor funciona con $k=1$, ayudado por los neutrones retardados.`,'El calor residual sigue tras parar la cadena.','La fusión pide temperatura, densidad y confinamiento a la vez.',r`Deuterio y tritio dan $17,6\ud{MeV}$; casi todo se lo lleva el neutrón.`],
fuentes:[['OpenStax · Física universitaria, 10.5 Fisión',OS+'10-5-fision'],['OpenStax · Física universitaria, 10.6 Fusión nuclear',OS+'10-6-fusion-nuclear'],['Wikipedia · Reactor nuclear',wiki('Reactor_nuclear')],['Lawrence Livermore · Informe anual 2025, National Ignition Facility (en inglés)','https://annual.llnl.gov/sites/annual/files/2026-02/llnlannual25-3-national-ignition-facility.pdf']]
})

ampliar('F15.07',{
minutos:50,
pregunta:'¿Cuánta radiación es mucha?',
clave:r`Depende de cuánta energía deje, de qué tipo sea y de qué parte del cuerpo la reciba. Todo eso se resume en una cifra, la **dosis efectiva**, en **milisieverts**. Por vivir recibes unos $2,4$ al año. Una tomografía da entre dos y diez. La muerte rápida empieza a ser probable a partir de varios miles de golpe. Para protegerse hay tres reglas: menos tiempo, más distancia y algo en medio.`,
objetivos:['Distinguir actividad, dosis absorbida y dosis efectiva.','Comparar dosis corrientes.','Calcular un blindaje.','Explicar la hipótesis lineal sin umbral.'],
requiere:['F15.03'],
abre:['F15.08','F17.09','Q01.09'],
matematicas:[
{t:'Prefijos que cambian todo',p:[
r`Un **mili** es una milésima y un **micro**, una millonésima: $1\ud{mSv}=1000\ud{\mu Sv}$. Confundirlos es equivocarse mil veces.`]},
{nivel:'intermedio',t:'Grosores que dividen entre dos',p:[
r`Si cada centímetro deja pasar la mitad, tres dejan $\frac18$. El grosor que reduce a la mitad es $\frac{\ln2}{\mu}$, y el que reduce a la décima parte, $\frac{\ln10}{\mu}$, $3,3$ veces mayor.`]}],
niveles:{
base:[
{t:'Tres cifras que se confunden',p:[
'Imagina que te tiran bolas de nieve. Cuántas bolas lanzan por segundo es la **actividad**, en becquereles. Cuánto te golpean es la **dosis absorbida**, en grays. Y cuánto daño te hacen, según sean de nieve o de hielo y según te den en el brazo o en la cara, es la **dosis efectiva**, en sieverts. Para la salud cuenta la última.',
{tabla:{cab:['Situación','Dosis'],filas:[['Comer un plátano','0,0001 mSv'],['Radiografía de tórax','0,02 a 0,1 mSv'],['Vuelo de Madrid a Nueva York','unos 0,05 mSv'],['Fondo natural, media mundial','2,4 mSv al año'],['Tomografía','2 a 10 mSv'],['Límite de un trabajador en España','20 mSv al año'],['Primeros síntomas, de golpe','unos 1000 mSv'],['Mortal en la mitad de los casos sin tratar','unos 4000 mSv de golpe']]}}]},
{t:'De dónde viene',p:[
'En España, la radiación natural suma algo más de 2 milisieverts al año. La mitad es **radón**. El resto sale del suelo, del cielo y de la comida. Las pruebas médicas añaden de media unos 0,8.',
{figura:(()=>{
  // Dosis media anual en España según el CSN, en mSv.
  const d=[['radón',1.15,'var(--c1)'],['suelo',.48,'var(--c1)'],['rayos cósmicos',.39,'var(--c1)'],['alimentos',.29,'var(--c1)'],['medicina',.83,'var(--c2)']],pz=[['linea',170,10,170,185,{color:'var(--gris)'}]]
  d.forEach(([n,v,c],i)=>{const y=16+34*i,w=270*v;pz.push(['texto',160,y+17,n,{ancla:'end'}],['trazo',`M170 ${y}h${w.toFixed(1)}v24h${(-w).toFixed(1)}z`,{color:c,relleno:c}],['texto',180+w,y+17,String(v).replace('.',','),{ancla:'start'}])})
  return esquema({alto:195,titulo:'Dosis media anual en España, en milisieverts',piezas:pz})
})(),pie:'Datos del Consejo de Seguridad Nuclear. En azul, lo natural.'},
'Las centrales nucleares, funcionando bien, añaden menos de una centésima. El tabaco, curiosamente, da mucha más a los pulmones de un fumador, por el polonio que retienen sus hojas.']},
{t:'Protegerse',p:[
{lista:['**Tiempo.** La mitad de rato, la mitad de dosis.','**Distancia.** Al doble de distancia, la cuarta parte.','**Blindaje.** Plomo para gammas, plástico para betas, agua o parafina para neutrones.']},
'Por eso quien hace la radiografía sale de la sala. Tú recibes una al año y esa persona podría recibir treinta al día. Y por eso los balnearios de radón o las pastillas de yodo «por si acaso» no son buena idea.']}],
intermedio:[
{t:'Las magnitudes',p:[
{f:r`D=\frac{E}{m}\;[\ud{Gy=J/kg}]\qquad H=w_RD\;[\ud{Sv}]\qquad E=\sum_Tw_TH_T`},
{tabla:{cab:['Radiación',r`Factor $w_R$`],filas:[['Gammas, rayos X, betas','1'],['Protones','2'],['Neutrones','2,5 a 20, según su energía'],['Alfas','20']]}},
r`Los $w_T$ reparten el riesgo entre órganos y suman uno: $0,12$ el pulmón, el colon, el estómago, la mama y la médula; $0,04$ el tiroides; $0,01$ la piel. Así se compara una dosis en un solo órgano con una en todo el cuerpo.`]},
{t:'Blindaje',p:[
r`Las partículas cargadas tienen un **alcance**: recorren cierta distancia y se paran. Las gammas, no: cada capa quita una fracción. Con la inversa del cuadrado,`,
{f:r`\dot D=\Gamma\,\frac{A}{d^2}\,e^{-\mu x}`},
r`con $A$ la actividad y $\Gamma$ una constante de cada isótopo. Para el cesio $137$, $\Gamma=0,08\ud{\mu Sv\,m^2/(MBq\,h)}$, y la mitad se para con $0,6\ud{cm}$ de plomo u $8$ de agua.`]},
{t:'Dos tipos de efectos',p:[
{lista:['**Deterministas**: quemaduras, náuseas, cataratas. Solo ocurren por encima de un umbral, cientos de miligrays, y son peores a más dosis.',r`**Estocásticos**: cáncer. La dosis cambia la **probabilidad**, no la gravedad. Se estima alrededor de un $5\ud{\%}$ más por sievert, sobre el $40\ud{\%}$ aproximado que tenemos todos de sufrir alguno.`]},
r`Por debajo de unos $100\ud{mSv}$ no se distingue un aumento. Por prudencia se supone que el riesgo sigue siendo proporcional, la hipótesis **lineal sin umbral**. Sirve para fijar normas: $1\ud{mSv}$ al año para el público y $20$ para trabajadores, sin contar lo natural ni lo médico. No sirve para multiplicar dosis ínfimas por millones de personas y contar muertos.`]}],
carrera:[
{t:'Cómo pierde energía una partícula cargada',p:[
r`Choca con miles de electrones y va soltando pequeñas cantidades. La fórmula de **Bethe**, simplificada:`,
{f:r`-\frac{\dd E}{\dd x}=K\,z^2\frac ZA\rho\frac{1}{\beta^2}\left[\ln\frac{2m_ec^2\beta^2\gamma^2}{I}-\beta^2\right]\qquad K=0,307\ud{MeV\,cm^2/mol}`},
r`Dos consecuencias. Va con $z^2$: una alfa ioniza cuatro veces más que un protón igual de rápido. Y va con $\frac{1}{v^2}$: al frenarse pierde cada vez más, y deja un pico al final, el **pico de Bragg**. En protonterapia se ajusta la energía para que ese final caiga en el tumor. Detrás no llega casi nada.`,
r`A velocidades altas hay un mínimo, cerca de $\beta\gamma=3$, de unos $2\ud{MeV\,cm^2/g}$: una partícula en el **mínimo de ionización**, como los muones cósmicos.`]},
{t:'Fotones: tres procesos',p:[
{tabla:{cab:['Proceso','Domina','Cómo varía'],filas:[['Fotoeléctrico','Poca energía y Z alto',r`$\sim\frac{Z^{4}\text{ a }Z^5}{E^3}$ por átomo`],['Compton','Alrededor de 1 MeV',r`$\sim Z$ por átomo`],['Creación de pares',r`Por encima de $1,022\ud{MeV}$`,r`$\sim Z^2$ por átomo`]]}},
r`El primero hace que los huesos se vean en una radiografía y que el plomo blinde tan bien los rayos X. En la zona de Compton, lo que cuenta es la masa: un gramo de agua frena casi lo mismo que un gramo de hormigón ([[F13.01]]).`]},
{t:'Del ADN a la clínica',p:[
r`Una dosis letal, $5\ud{Gy}$, calienta el cuerpo **una milésima de grado**. El daño no es térmico: son pocas ionizaciones en el sitio peor. Cada gray produce en una célula unas mil roturas de una hebra de ADN y unas $40$ de las dos. Las primeras se reparan casi todas; las dobles, no siempre. Las alfas concentran las roturas, y por eso su factor $20$.`,
r`La supervivencia de un cultivo sigue $S=e^{-\alpha D-\beta D^2}$. El tejido sano suele tener $\frac\alpha\beta$ pequeño, unos $3\ud{Gy}$, y el tumor, unos $10$. Repartir la dosis en muchas sesiones perjudica al tumor casi igual y deja reparar al sano. Se compara con la dosis biológica efectiva, $D\left(1+\frac{d}{\alpha/\beta}\right)$, con $d$ la dosis por sesión.`]}]},
formulas:[
{n:'Dosis absorbida',f:r`D=\frac Em`,d:'En grays, julios por kilo.'},
{n:'Dosis equivalente',f:r`H=w_RD`,d:'En sieverts, para un órgano.'},
{n:'Dosis efectiva',f:r`E=\sum_Tw_TH_T`,d:'Suma ponderada de todo el cuerpo.'},
{n:'Fuente puntual blindada',f:r`\dot D=\Gamma\frac{A}{d^2}e^{-\mu x}`,d:'Sin contar lo que se dispersa.'},
{n:'Grosor mitad',f:r`x_{1/2}=\frac{\ln2}{\mu}`,d:'Para gammas y rayos X.'},
{n:'Dosis biológica efectiva',f:r`BED=D\left(1+\frac{d}{\alpha/\beta}\right)`,d:r`$d$, dosis por sesión.`}],
ejemplo:{t:'Una fuente olvidada',p:[
r`Una fuente de cesio $137$ de $370\ud{MBq}$ está en una mesa. ¿Qué dosis recibe en una hora alguien a $2\ud{m}$? ¿Y si se acerca a $0,5\ud{m}$? ¿Cuánto plomo hace falta para dividirla entre $100$, con $\mu=1,25\ud{cm^{-1}}$?`,
{pasos:[
['A dos metros',r`$0,08\cdot\frac{370}{4}=7,4\ud{\mu Sv}$ en una hora.`],
['A medio metro',r`La distancia es cuatro veces menor: $16\cdot7,4=118\ud{\mu Sv}$.`],
['Plomo',r`$e^{-\mu x}=\frac{1}{100}$, y $x=\frac{\ln100}{1,25}=3,68\ud{cm}$.`]]}],
fin:['A dos metros, en una hora se recibe lo que da la naturaleza en un día. Acercarse multiplica más que quedarse un rato largo. Y nunca se coge con la mano: a un centímetro serían 300 milisieverts por hora en los dedos.'],
comprueba:[['0.08*370/2^2',7.4,''],['0.08*370/0.5^2',118.4,''],['ln(100)/1.25[1/cm]',3.684,'cm'],['2.4e3/365',6.58,'']]},
ejercicios:[
{nivel:'base',p:'A 1 m de una fuente se reciben 90 μSv cada hora. ¿Cuántos se reciben a 3 m?',calc:'90/3^2',r:10,u:'',pista:'Inversa del cuadrado.',sol:r`$\frac{90}{9}=10\ud{\mu Sv}$ cada hora.`},
{nivel:'base',p:'Una tomografía da 6 mSv. ¿A cuántos años de fondo natural, de 2,4 mSv, equivale?',calc:'6/2.4',r:2.5,u:'',pista:'Divide.',sol:r`$\frac{6}{2,4}=2,5$ años.`},
{nivel:'intermedio',p:'Un pulmón recibe 0,5 mGy de partículas alfa (w_R = 20, w_T = 0,12). ¿Cuál es la dosis efectiva, en mSv?',calc:'0.12*20*0.5',r:1.2,u:'',pista:'Multiplica los dos factores.',sol:r`$0,12\cdot20\cdot0,5=1,2\ud{mSv}$.`},
{nivel:'intermedio',p:'¿Cuántos centímetros de agua reducen a la mitad unas gammas con μ = 0,086 cm⁻¹?',calc:'ln(2)/0.086[1/cm]',r:8.06,u:'cm',pista:r`$\frac{\ln2}{\mu}$.`,sol:r`$\frac{0,693}{0,086}=8,06\ud{cm}$.`},
{nivel:'carrera',p:'¿Cuánto calientan 5 Gy el cuerpo, con un calor específico de 3500 J/(kg·K)?',calc:'5[J/kg]/3500[J/kg/K]',r:1.43,u:'mK',pista:r`$\Delta T=\frac Dc$.`,sol:r`$\frac{5}{3500}=0,00143\ud{K}=1,43\ud{mK}$.`},
{nivel:'carrera',p:'Un tratamiento da 60 Gy en sesiones de 2 Gy. ¿Cuál es la dosis biológica efectiva en un tejido sano con α/β = 3 Gy?',calc:'60[Gy]*(1+2/3)',r:100,u:'Gy',pista:r`$D(1+\frac{d}{\alpha/\beta})$.`,sol:r`$60\cdot\left(1+\frac23\right)=100\ud{Gy}$. En el tumor, con $10$, son $72$.`}],
errores:[
['Comparar becquereles con sieverts','Unos dicen cuántas desintegraciones hay; los otros, cuánto daño hacen en ti.'],
['Creer que una radiografía te deja radiactivo','La radiación te atraviesa o se absorbe, y se acabó. Distinto es llevar encima polvo radiactivo.'],
['Pensar que lo natural es inocuo y lo artificial, no','Un milisievert es un milisievert, venga de donde venga.'],
['Blindar betas con plomo directamente','Al frenarse en él emiten rayos X. Primero plástico.']],
test:[
['base','¿En qué se mide el daño a una persona?',['En becquereles','En grays por segundo','En sieverts'],2,'Tiene en cuenta el tipo de radiación y el órgano.'],
['base','¿Cuál es la mayor fuente natural en España?',['El radón','Los plátanos','Los rayos cósmicos'],0,'Cerca de la mitad.'],
['base','Te alejas al triple de distancia. ¿Qué pasa con la dosis?',['Baja a la tercera parte','Baja a la novena parte','No cambia'],1,'Inversa del cuadrado.'],
['intermedio','¿Qué cambia la dosis en un efecto estocástico?',['La gravedad','La probabilidad','El tipo de cáncer'],1,'No hay umbral conocido.'],
['intermedio','¿Por qué tienen las alfas un factor 20?',['Porque concentran el daño en poco espacio','Porque son más rápidas','Porque atraviesan el plomo'],0,'Muchas roturas juntas.'],
['intermedio','¿Qué no cuentan los límites legales?',['Los viajes de trabajo','Las fuentes artificiales','Lo natural y las pruebas médicas'],2,'Así lo fija la norma.'],
['carrera','¿Qué es el pico de Bragg?',['Un máximo de difracción','El máximo de energía perdida al final del recorrido','La energía inicial'],1,r`$\frac{1}{v^2}$.`],
['carrera','¿Por qué se ven los huesos en una radiografía?',['Por el efecto fotoeléctrico, que crece mucho con Z','Porque son densos como el plomo','Por la creación de pares'],0,'El calcio absorbe más que los tejidos.'],
['carrera','¿Por qué se reparte la radioterapia en sesiones?',['Para ahorrar','Porque el aparato se calienta','Porque el tejido sano repara mejor entre una y otra'],2,r`Su $\frac\alpha\beta$ es menor.`]],
resumen:['Becquerel: cuántas. Gray: cuánta energía. Sievert: cuánto daño.','El fondo natural es de unos 2,4 mSv al año.','Tiempo, distancia y blindaje.',r`Las gammas se atenúan como $e^{-\mu x}$; las cargadas tienen alcance.`,'Por debajo de 100 mSv el riesgo no se distingue, pero se supone proporcional.'],
fuentes:[['Consejo de Seguridad Nuclear · Dosis de radiación (actualización de 2025)','https://www.csn.es/documents/10182/914805/Dosis+de+radiaci%C3%B3n+%28Actualizaci%C3%B3n+2025%29/37b13799-2426-4e0e-563f-e9b1b44145d1'],['OpenStax · Física universitaria, 10.7 Usos médicos y efectos biológicos',OS+'10-7-usos-medicos-y-efectos-biologicos-de-la-radiacion-nuclear'],['Wikipedia · Protección radiológica',wiki('Protecci%C3%B3n_radiol%C3%B3gica')]]
})

ampliar('F15.08',{
minutos:50,
pregunta:'¿Para qué hace falta un anillo de 27 kilómetros si se estudia algo tan pequeño?',
clave:r`Porque para ver cosas pequeñas hacen falta ondas cortas, y eso es mucha energía; y porque para **crear** partículas pesadas hay que pagar su masa con energía de choque. Un acelerador empuja partículas con voltajes que se repiten y las guía con imanes. Cuanto más rápidas, más cuesta doblar su camino, y más grande es el anillo. Alrededor del choque, el detector es una cámara de fotos de miles de toneladas.`,
objetivos:['Explicar cómo acelera un ciclotrón y un sincrotrón.','Calcular la energía disponible en un choque.','Calcular cuántos sucesos se producen.','Identificar partículas por el rastro que dejan en cada capa.'],
requiere:['F11.06','F12.06','F15.05'],
abre:['F15.09','F15.10'],
matematicas:[
{t:'Energías en electronvoltios',p:[
r`Una carga elemental que pasa por $1000$ voltios gana $1000\ud{eV}$. Los prefijos: $\ud{keV}$, mil; $\ud{MeV}$, un millón; $\ud{GeV}$, mil millones; $\ud{TeV}$, un billón. La masa del protón equivale a $0,938\ud{GeV}$.`]},
{nivel:'carrera',t:'Un invariante',p:[
r`La combinación $s=\left(\sum E\right)^2-\left(\sum\vec p\,\right)^2c^2$ vale lo mismo en cualquier sistema de referencia. Su raíz es la energía total vista desde el centro de masas, la que se puede convertir en partículas nuevas ([[F12.06]]).`]}],
niveles:{
base:[
{t:'Empujar en el momento justo',p:[
'Empujar un columpio muy fuerte una vez es difícil. Empujarlo flojo muchas veces, a tiempo, es fácil. Un acelerador hace eso. Las partículas dan vueltas y, en cada una, cruzan un tramo donde un voltaje las empuja. En el **LHC**, un protón da 11 245 vueltas por segundo durante horas.',
'Los **imanes** no aceleran: solo doblan el camino. Cuanta más energía, más se resiste la partícula a girar. Por eso hacen falta imanes muy potentes, superconductores, y un anillo enorme. El del LHC está a cien metros bajo tierra entre Francia y Suiza.',
'De los más de 30 000 aceleradores que hay en el mundo, solo unos pocos son para investigar partículas. Los demás tratan tumores, fabrican chips, esterilizan jeringuillas o analizan cuadros.']},
{t:'Dos coches de frente',p:[
'Si un coche choca contra otro parado, buena parte de la energía se va en empujar los restos hacia delante. Si chocan de frente, **toda** queda en el golpe. Por eso se hacen chocar dos haces. A esas energías, el choque crea materia que no estaba: entran dos protones y salen cientos de partículas.',
'Son haces de cien mil millones de protones más finos que un pelo, y aun así, en cada cruce solo chocan unas decenas. Hay cuarenta millones de cruces por segundo. Un sistema automático decide cuáles guardar: uno de cada decenas de miles.']},
{t:'Una cebolla electrónica',p:[
'El detector rodea el choque con capas, y cada una ve una cosa.',
{tabla:{cab:['Capa, de dentro afuera','Qué hace','Quién deja rastro'],filas:[['Rastreador','Dibuja la curva en un imán','Todo lo que tiene carga'],['Calorímetro electromagnético','Frena del todo','Electrones y fotones'],['Calorímetro hadrónico','Frena del todo','Protones, neutrones, piones'],['Cámaras de muones','Ve lo que queda','Muones']]}},
'Un fotón no deja rastro en la primera capa y muere en la segunda. Un electrón, igual, pero con rastro. Un **neutrino** se va sin dejar nada, y se descubre porque falta: la suma de empujes no da cero.']}],
intermedio:[
{t:'Ciclotrón y sincrotrón',p:[
r`En un campo $B$, una carga gira con $r=\frac{p}{qB}$. Si va despacio, la frecuencia no depende de la velocidad:`,
{f:r`f=\frac{qB}{2\pi m}`},
r`y basta un voltaje alterno de frecuencia fija. Es el **ciclotrón** de Lawrence, de $1931$. Al acercarse a la luz, $m$ pasa a ser $\gamma m$ y se pierde el paso. En el **sincrotrón** el radio es fijo y crecen a la vez el campo y la frecuencia. Con unidades cómodas,`,
{f:r`p\,[\ud{GeV}/c]=0,3\,B\,[\ud{T}]\;r\,[\ud{m}]`},
r`En el LHC, con $8,33\ud{T}$ y un radio de curvatura de $2804\ud{m}$, sale $7\ud{TeV}$.`]},
{t:'Energía útil',p:[
r`Dos haces iguales de frente: $\sqrt s=2E$. Contra un blanco quieto de masa $m$, a alta energía, $\sqrt s\approx\sqrt{2E\,mc^2}$. Con protones de $6800\ud{GeV}$: de frente, $13\,600\ud{GeV}$; contra hidrógeno en reposo, solo $113$.`]},
{t:'Luminosidad',p:[
r`El número de sucesos es la sección eficaz por la **luminosidad integrada**, $N=\sigma L$. Se mide en barns inversos. Un femtobarn inverso ($\ud{fb^{-1}}$) significa que un proceso de $1\ud{fb}$ ocurre una vez. Los Higgs se producen con unos $55\ud{pb}$ a $13\ud{TeV}$: $55\,000$ por cada $\ud{fb^{-1}}$. Pero un choque cualquiera tiene unos $0,08$ barns. Sale un Higgs cada mil o dos mil millones de choques.`]}],
carrera:[
{t:'Radiación de sincrotrón',p:[
r`Una carga que gira radia. Por vuelta pierde`,
{f:r`U=\frac{e^2}{3\varepsilon_0}\frac{\beta^3\gamma^4}{\rho}\qquad\text{electrones: }U\,[\ud{keV}]=88,5\,\frac{E^4\,[\ud{GeV}]}{\rho\,[\ud{m}]}`},
r`Por $\gamma^4$, un electrón radia $10^{13}$ veces más que un protón de igual energía. En el LEP, el anterior inquilino del túnel, cada electrón de $104,5\ud{GeV}$ perdía más de $3\ud{GeV}$ por vuelta. Por eso los anillos de electrones son grandes y poco curvados, y los de protones los limita el imán. Esa luz, que aquí estorba, es lo que se busca en los **sincrotrones** de rayos X como ALBA, en Cerdanyola del Vallès.`,
r`El haz se mantiene junto alternando imanes cuadrupolares que enfocan en un plano y desenfocan en el otro; la combinación enfoca en los dos. Y el voltaje oscilante agrupa las partículas en paquetes: la que se adelanta recibe menos empuje.`]},
{t:'Medir el momento y la energía',p:[
r`En un rastreador de radio $L$, la trayectoria se separa de la recta una **sagita** $s=\frac{0,3BL^2}{8p}$ (en metros, teslas y $\ud{GeV}/c$). Es menor cuanto más momento: el error relativo crece, $\frac{\sigma_p}{p}\propto p$. En un **calorímetro** es al revés. La partícula desencadena una cascada, el número de partículas es proporcional a $E$ y el error va como $\frac{1}{\sqrt E}$. Uno y otro se complementan.`,
r`En la cascada electromagnética, cada **longitud de radiación** $X_0$ duplica las partículas hasta que bajan de una energía crítica $E_c$: el máximo está en $X_0\log_2\frac{E}{E_c}$. Crece con el logaritmo: por eso caben energías enormes en un metro.`,
r`Para distinguir un pion de un kaon de igual momento se mide la velocidad: con el tiempo de vuelo, con la pérdida de energía o con la luz **Cherenkov**, el estampido de una carga que supera a la luz en el medio, $\cos\theta=\frac{1}{n\beta}$.`]},
{t:'De las señales al descubrimiento',p:[
r`Una partícula que vive $10^{-22}\ud{s}$ no se ve. Se miden sus productos y se calcula la **masa invariante**, $M^2c^4=(\sum E)^2-(\sum\vec p)^2c^2$. Para dos fotones, $M=\sqrt{2E_1E_2(1-\cos\theta)}/c^2$. Los que vienen de una partícula se amontonan en su masa; los demás forman un fondo suave. Con $S$ sucesos sobre $B$ de fondo, la significación es de $\frac{S}{\sqrt B}$ desviaciones. Se exigen $5$, una probabilidad de azar de una entre $3,5$ millones, porque se miran muchos sitios a la vez.`,
r`El siguiente paso es el LHC de alta luminosidad, con diez veces más datos. En mayo de $2026$, el Consejo del CERN señaló como proyecto preferido para después un colisionador circular de electrones y positrones, el FCC-ee. No está aprobado: la decisión se espera para $2028$.`]}]},
formulas:[
{n:'Frecuencia del ciclotrón',f:r`f=\frac{qB}{2\pi\gamma m}`,d:r`A poca velocidad, $\gamma\approx1$.`},
{n:'Momento en un imán',f:r`p\,[\ud{GeV}/c]=0,3\,B\,r`,d:'Carga unidad, teslas y metros.'},
{n:'Energía de dos haces',f:r`\sqrt s=2E`,d:'Haces iguales y de frente.'},
{n:'Energía con blanco fijo',f:r`\sqrt s\approx\sqrt{2E\,mc^2}`,d:r`Para $E\gg mc^2$.`},
{n:'Número de sucesos',f:r`N=\sigma\int\mathcal L\,\dd t`,d:r`$1\ud{pb}\cdot1\ud{fb^{-1}}=1000$ sucesos.`},
{n:'Ángulo de Cherenkov',f:r`\cos\theta=\frac{1}{n\beta}`,d:r`Solo si $\beta>\frac1n$.`}],
ejemplo:{t:'El ciclotrón del hospital y el LHC',p:[
r`Un ciclotrón médico tiene $1,5\ud{T}$ y radio de $0,50\ud{m}$. ¿A qué frecuencia trabaja con protones y qué energía alcanza? En el LHC, ¿cuántos Higgs se producen con $140\ud{fb^{-1}}$ y $55\ud{pb}$? Si uno de cada $440$ decae a dos fotones y se detecta el $40\ud{\%}$, ¿cuántos se ven?`,
{pasos:[
['Frecuencia',r`$\frac{1,602\cdot10^{-19}\cdot1,5}{2\pi\cdot1,673\cdot10^{-27}}=22,9\ud{MHz}$.`],
['Velocidad',r`$v=2\pi fr=7,18\cdot10^7\ud{m/s}$, el $24\ud{\%}$ de la luz.`],
['Energía',r`$\frac12mv^2=4,32\cdot10^{-12}\ud{J}=26,9\ud{MeV}$.`],
['Higgs',r`$55\,000\cdot140=7,7$ millones.`],
['A dos fotones',r`$\frac{7\,700\,000}{440}\cdot0,40=7000$.`]]}],
fin:['Siete mil sucesos entre siete millones de Higgs y diez mil billones de choques. Y aun así se reconocen, porque todos dan la misma masa: 125 GeV.'],
comprueba:[['1.60218e-19[C]*1.5[T]/(2*pi*1.67262e-27[kg])',22.87,'MHz'],['(1.60218e-19[C]*1.5[T]*0.5[m])^2/(2*1.67262e-27[kg])/1e6',26.94,'eV'],['55000*140/440*0.4',7000,'']]},
ejercicios:[
{nivel:'base',p:'Un electrón cruza 20 tramos de 5000 voltios cada uno. ¿Cuántos keV gana?',calc:'20*5000/1000',r:100,u:'',pista:'Cada voltio da un electronvoltio.',sol:r`$20\cdot5=100\ud{keV}$.`},
{nivel:'base',p:'Un protón da 11 245 vueltas por segundo a un anillo de 26,659 km. ¿Cuántos miles de kilómetros recorre en un segundo?',calc:'11245*26.659/1000',r:300,u:'',pista:'Multiplica.',sol:r`$11\,245\cdot26,659=299\,800\ud{km}$: unos $300$ miles. Prácticamente la velocidad de la luz.`},
{nivel:'intermedio',p:'¿Qué momento tiene una partícula de carga unidad que describe un arco de 5 m de radio en 3,8 T, en GeV/c?',calc:'0.3*3.8*5',r:5.7,u:'',pista:r`$0,3Br$.`,sol:r`$0,3\cdot3,8\cdot5=5,7\ud{GeV}/c$.`},
{nivel:'intermedio',p:'¿Qué energía de centro de masas dan protones de 400 GeV contra protones en reposo, en GeV?',calc:'sqrt(2*400*0.938+2*0.938^2)',r:27.4,u:'',pista:r`$\sqrt{2E\,mc^2}$.`,sol:r`$\sqrt{2\cdot400\cdot0,938}=27,4\ud{GeV}$.`},
{nivel:'carrera',p:'¿Cuánta energía, en GeV, perdía por vuelta un electrón de 104,5 GeV en el LEP, con ρ = 3096 m?',calc:'88.46*104.5^4/3096/1e6',r:3.41,u:'',pista:r`$88,5\frac{E^4}{\rho}$ en keV.`,sol:r`$\frac{88,46\cdot1,1925\cdot10^8}{3096}=3,41\cdot10^6\ud{keV}=3,41\ud{GeV}$.`},
{nivel:'carrera',p:'Dos fotones de 70 y 65 GeV salen separados 136°. ¿Qué masa tenía lo que los produjo, en GeV/c²?',calc:'sqrt(2*70*65*(1-cos(136[°])))',r:125,u:'',pista:r`$\sqrt{2E_1E_2(1-\cos\theta)}$.`,sol:r`$\sqrt{9100\cdot1,7193}=125\ud{GeV}$: candidato a Higgs.`}],
errores:[
['Creer que los imanes aceleran','Doblan la trayectoria sin cambiar la energía. Acelera el campo eléctrico.'],
['Pensar que las partículas nuevas estaban dentro del protón','Se crean con la energía del choque.'],
['Creer que el LHC puede crear un agujero negro peligroso','Los rayos cósmicos llevan miles de millones de años chocando con más energía contra la Tierra.'],
['Suponer que se ve directamente un Higgs','Vive menos de una trillonésima de segundo. Se reconstruye con lo que deja.']],
test:[
['base','¿Qué hace el campo magnético en un acelerador?',['Dar energía','Curvar el camino','Crear las partículas'],1,'La energía la da el campo eléctrico.'],
['base','¿Por qué se hacen chocar haces de frente?',['Para aprovechar toda la energía','Para que hagan menos ruido','Para que pesen más'],0,'Nada se pierde en empujar los restos.'],
['base','Una partícula atraviesa todo el detector y deja rastro al final. ¿Qué es?',['Un fotón','Un electrón','Un muon'],2,'Es lo que buscan las cámaras exteriores.'],
['intermedio','¿Por qué falla un ciclotrón a energías altas?',['Porque crece el factor relativista','Porque se calienta','Porque el imán se gasta'],0,'La frecuencia de giro baja y pierde el paso.'],
['intermedio','¿Cómo se detecta un neutrino en un colisionador?',['Con una cámara especial','No se sabe que existe','Por el momento que falta'],2,'La suma transversal no da cero.'],
['intermedio','¿Cuántos sucesos de 2 pb hay en 10 fb⁻¹?',['20','20 000','200'],1,r`$2000\cdot10$.`],
['carrera','¿Qué limita la energía de un anillo de electrones?',['El campo de los imanes','La radiación de sincrotrón','La gravedad'],1,r`Crece como $\gamma^4$.`],
['carrera','¿Qué mejora al subir la energía: un rastreador o un calorímetro?',['El calorímetro','El rastreador','Ninguno'],0,r`Su error relativo va como $\frac{1}{\sqrt E}$.`],
['carrera','¿Por qué se piden cinco desviaciones para un descubrimiento?',['Por tradición matemática','Porque los detectores fallan','Porque al mirar muchos sitios el azar da falsos picos'],2,'Una entre 3,5 millones.']],
resumen:['El campo eléctrico acelera y el magnético guía.',r`$p=0,3Br$: más energía pide más campo o más radio.`,'De frente se aprovecha toda la energía.',r`Los sucesos se cuentan con $N=\sigma L$.`,'Cada capa del detector identifica un tipo de partícula.'],
fuentes:[['OpenStax · Física universitaria, 11.4 Aceleradores y detectores de partículas',OS+'11-4-aceleradores-y-detectores-de-particulas'],['Wikipedia · Acelerador de partículas',wiki('Acelerador_de_part%C3%ADculas')],['Wikipedia · Gran colisionador de hadrones',wiki('Gran_colisionador_de_hadrones')],['CERN · Actualización de la Estrategia Europea de Física de Partículas, mayo de 2026 (en inglés)','https://home.cern/the-cern-council-decided-to-update-the-european-strategy-for-particle-physics/']]
})

ampliar('F15.09',{
minutos:50,
pregunta:'¿De qué está hecho todo?',
clave:r`De muy pocas piezas. Tú, una piedra y el aire sois **quarks arriba**, **quarks abajo** y **electrones**. Existen otras nueve partículas de materia, casi todas copias más pesadas que duran un instante. Las fuerzas también tienen sus partículas: el fotón, los gluones, la W y la Z. Con el bosón de Higgs, la lista está completa. Y lleva medio siglo acertando.`,
objetivos:['Clasificar las partículas elementales.','Construir protones, neutrones y mesones con quarks.','Decidir si una reacción es posible con las leyes de conservación.','Explicar qué es el color y el confinamiento.'],
requiere:['F15.03','F13.10'],
abre:['F15.10','F16.09'],
matematicas:[
{t:'Sumar tercios',p:[
r`Los quarks tienen cargas de $+\frac23$ y $-\frac13$. Un protón, dos arriba y uno abajo: $\frac23+\frac23-\frac13=1$. Un neutrón, uno arriba y dos abajo: $\frac23-\frac13-\frac13=0$.`]},
{nivel:'intermedio',t:'Contar y comparar',p:[
r`Una **ley de conservación** es una cuenta que tiene que dar lo mismo antes y después. Las antipartículas cuentan con el signo contrario. Si una sola cuenta no cuadra, el proceso no ocurre.`]}],
niveles:{
base:[
{t:'La tabla',p:[
{tabla:{cab:['','Primera familia','Segunda','Tercera'],filas:[['Quarks de carga +2/3','arriba (u)','encanto (c)','cima (t)'],['Quarks de carga −1/3','abajo (d)','extraño (s)','fondo (b)'],['Leptones con carga −1','electrón','muon','tau'],['Leptones sin carga','neutrino electrónico','neutrino muónico','neutrino tauónico']]}},
'Lo que te rodea usa solo la primera columna. La segunda y la tercera son iguales, pero más pesadas, y se desintegran enseguida. Nadie sabe por qué hay tres. Cuando apareció el muon, el físico Isidor Rabi preguntó: «¿Y esto quién lo ha pedido?».',
'Además, cada una tiene su **antipartícula**, con la carga contraria. Cuando se encuentran, desaparecen y queda energía. Un plátano emite un antielectrón más o menos cada hora.']},
{t:'Tres quarks para un protón',p:[
{figura:(()=>{
  // Protón, neutrón y pion como bolsas de quarks; cada color de relleno es una carga de color.
  const pz=[],q=(x,y,t,c)=>pz.push(['circulo',x,y,20,{color:c,relleno:c}],['texto',x,y+5,t,{color:'var(--papel)'}])
  ;[[100,'protón: +1'],[280,'neutrón: 0']].forEach(([x,t])=>pz.push(['circulo',x,92,66,{color:'var(--gris)'}],['texto',x,185,t]))
  q(75,72,'u','var(--c1)');q(125,72,'u','var(--c2)');q(100,117,'d','var(--c3)');q(255,72,'u','var(--c1)');q(305,72,'d','var(--c2)');q(280,117,'d','var(--c3)')
  pz.push(['circulo',460,92,52,{color:'var(--gris)'}],['texto',460,185,'pion: +1']);q(436,92,'u','var(--c1)');q(484,92,'d̄','var(--c1)')
  return esquema({alto:198,titulo:'Quarks dentro de un protón, un neutrón y un pion',piezas:pz})
})(),pie:'La rayita encima indica un antiquark. Los tres colores de la figura son los tres tipos de carga fuerte.'},
'Las partículas hechas de quarks se llaman **hadrones**. Con tres quarks son **bariones**, como el protón. Con un quark y un antiquark, **mesones**, como el pion.',
'Nadie ha visto un quark suelto. Entre ellos hay una especie de goma que no se afloja al estirarla. Si tiras mucho, se rompe, y con la energía gastada aparecen dos quarks nuevos en los extremos. Querías un quark y te llevas otro mesón.']},
{t:'¿De dónde sale tu masa?',p:[
'Suma lo que pesan los tres quarks de un protón: apenas el **uno por ciento** de lo que pesa el protón. El resto es la energía con la que se mueven y la de los gluones que los atan. Casi toda tu masa es energía de movimiento, atrapada.']}],
intermedio:[
{t:'Las piezas con números',p:[
{tabla:{cab:['Partícula','Masa','Dura'],filas:[['Quark u','2,2 MeV','—'],['Quark d','4,7 MeV','—'],['Quark s','93 MeV','—'],['Quark c','1,27 GeV','—'],['Quark b','4,18 GeV','—'],['Quark t','173 GeV','No le da tiempo a formar hadrones'],['Electrón','0,511 MeV','Estable'],['Muon','105,7 MeV','2,2 μs'],['Tau','1777 MeV','0,29 ps'],['Neutrinos','Menos de 1 eV','Cambian de tipo']]}},
r`Los **bosones** transmiten las fuerzas: el fotón, la electromagnética; ocho gluones, la fuerte; W y Z, de $80,4$ y $91,2\ud{GeV}$, la débil.`]},
{t:'Las cuentas que han de cuadrar',p:[
{lista:['**Siempre**: energía, momento, momento angular y carga eléctrica.','**Número bariónico**: +1/3 por quark, −1/3 por antiquark. Nunca se ha visto romperse. Se han vigilado 50 000 toneladas de agua durante décadas sin que cayera un solo protón.','**Número leptónico** de cada familia, salvo cuando los neutrinos oscilan.','**Extrañeza**, encanto y demás «sabores»: los conservan la fuerza fuerte y la electromagnética. La débil, no.']},
r`La $\Lambda$ ($uds$) se crea por la fuerza fuerte en $10^{-23}\ud{s}$ y tarda en morir $2,6\cdot10^{-10}$. Esa desproporción se llamó *extraña*: para desintegrarse tiene que cambiar el quark $s$, y eso solo lo hace la fuerza débil.`]},
{t:'Las betas, por dentro',p:[
r`La desintegración del neutrón es un quark que cambia: $d\to u+W^-$, y la $W^-$ se convierte en un electrón y un antineutrino. La $W$ pesa $86$ veces más que el neutrón entero. Existe de prestado, un instante, y a una distancia $\frac{\hbar}{m_Wc}=0,0025\ud{fm}$. Por eso la fuerza débil es débil y de alcance casi nulo.`]}],
carrera:[
{t:'Pruebas de que los quarks existen',p:[
{lista:[r`**Dispersión inelástica profunda.** En SLAC, entre $1967$ y $1973$, se lanzaron electrones contra protones. A ángulos grandes rebotaban demasiado, como con el núcleo de Rutherford: dentro había puntos, con espín $\frac12$.`,r`**Chorros.** En un choque de $e^+e^-$, el par $q\bar q$ sale en direcciones opuestas y cada uno se viste de hadrones. Un tercer chorro, a veces, es un **gluon** (DESY, $1979$).`,r`**El cociente R**:`]},
{f:r`R=\frac{\sigma(e^+e^-\to\text{hadrones})}{\sigma(e^+e^-\to\mu^+\mu^-)}=3\sum_qQ_q^2`},
r`El $3$ es el número de **colores**. Con $u,d,s$ vale $2$; por encima del umbral del $c$, $\frac{10}{3}$; y del $b$, $\frac{11}{3}$. Los datos lo confirman, con una pequeña corrección por los gluones.`]},
{t:'El color',p:[
r`La $\Delta^{++}$ son tres quarks $u$ con espines paralelos en el estado más bajo: una función simétrica, prohibida para fermiones ([[F13.10]]). Salvo que haya otra etiqueta, el **color**, antisimétrica. Los hadrones son combinaciones neutras, $\frac{1}{\sqrt6}\varepsilon_{ijk}q_iq_jq_k$ o $\frac{1}{\sqrt3}q_i\bar q_i$.`,
r`Los gluones **también llevan color**, al contrario que el fotón, que no tiene carga, y se atraen. El potencial entre un quark pesado y su antiquark es`,
{f:r`V(r)\approx-\frac43\frac{\alpha_s\hbar c}{r}+\kappa r\qquad\kappa\approx0,9\ud{GeV/fm}`},
r`La parte lineal es el **confinamiento**: una fuerza constante de $14$ toneladas. De cerca, en cambio, $\alpha_s$ se hace pequeña, la **libertad asintótica** (Gross, Politzer y Wilczek, $1973$). Demostrar el confinamiento a partir de las ecuaciones sigue abierto; en ordenador, sobre una red de puntos, se obtienen las masas de los hadrones con errores de un tanto por ciento o menos.`]},
{t:'Mezclas y familias',p:[
r`La W no une $u$ con $d$ exactamente, sino con una combinación $V_{ud}d+V_{us}s+V_{ub}b$. La matriz **CKM** es unitaria, de tres ángulos y una fase. Esa fase hace que materia y antimateria no se comporten igual, y hacen falta al menos tres familias para tenerla (Kobayashi y Maskawa, $1973$). Que solo haya tres con neutrinos ligeros se midió en el LEP: la anchura de la Z que no se ve, $499\ud{MeV}$, entre los $167$ de cada neutrino, da $2,98$.`,
r`Hay hadrones que no son ni de dos ni de tres. Desde $2003$ se han encontrado decenas de **tetraquarks** y **pentaquarks**. No está claro si son bolsas de quarks o moléculas de dos hadrones.`]}]},
formulas:[
{n:'Carga de un hadrón',f:r`Q=\sum_iQ_i`,d:r`$+\frac23$ o $-\frac13$ por quark; signo contrario en los antiquarks.`},
{n:'Cociente R',f:r`R=3\sum_qQ_q^2`,d:'Suma sobre los quarks que se pueden crear.'},
{n:'Alcance de una fuerza',f:r`a=\frac{\hbar}{mc}`,d:r`$m$, masa del bosón que la transmite.`},
{n:'Potencial entre quarks',f:r`V(r)\approx-\frac43\frac{\alpha_s\hbar c}{r}+\kappa r`,d:'Para quarks pesados.'},
{n:'Número de neutrinos',f:r`N_\nu=\frac{\Gamma_{inv}}{\Gamma_\nu}`,d:'De la anchura de la Z.'}],
ejemplo:{t:'¿Puede pasar?',p:[
r`Decide si son posibles: a) $\pi^-+p\to K^0+\Lambda$ por la fuerza fuerte; b) $p\to e^++\pi^0$; c) $\mu^-\to e^-+\bar\nu_e+\nu_\mu$. Después calcula qué parte de la masa del protón ponen las masas de sus quarks.`,
{pasos:[
['a) Carga y bariones',r`$-1+1=0$ y $0+1=1$: cuadran.`],
['a) Extrañeza',r`$K^0$ es $d\bar s$ ($+1$) y $\Lambda$ es $uds$ ($-1$): total $0$. Posible.`],
['b) Bariones',r`De $1$ a $0$. Nunca se ha visto.`],
['c) Leptones',r`Del muon: $1\to1$. Del electrón: $0\to1-1=0$. Posible, y es lo que ocurre.`],
['Protón',r`$\frac{2\cdot2,16+4,70}{938,3}=0,0096=0,96\ud{\%}$.`]]}],
fin:['La creación de partículas extrañas siempre de dos en dos fue la pista para inventar la extrañeza. Y el 99 % de la masa de la materia corriente es energía del campo fuerte: el Higgs solo pone el resto.'],
comprueba:[['(2*2.16+4.70)/938.272',0.961,'%'],['499.3/167.2',2.986,'']]},
ejercicios:[
{nivel:'base',p:'Un barión está hecho de tres quarks arriba. ¿Qué carga tiene, en unidades de e?',calc:'3*2/3',r:2,u:'',pista:r`Cada uno, $+\frac23$.`,sol:r`$3\cdot\frac23=2$. Es la $\Delta^{++}$.`},
{nivel:'base',p:'¿Cuántas veces más masa tiene el muon (105,7 MeV) que el electrón (0,511 MeV)?',calc:'105.7/0.511',r:207,u:'',pista:'Divide.',sol:r`$\frac{105,7}{0,511}=207$ veces.`},
{nivel:'intermedio',p:'¿Cuánto vale R en choques de electrones y positrones que pueden crear los quarks u, d, s, c y b?',calc:'3*(4/9+1/9+1/9+4/9+1/9)',r:3.67,u:'',pista:r`Suma los cuadrados de las cargas y multiplica por $3$.`,sol:r`$3\cdot\frac{11}{9}=\frac{11}{3}=3,67$.`},
{nivel:'intermedio',p:'¿Qué alcance, en fm, tiene una fuerza transmitida por la Z, de 91 188 MeV?',calc:'197.327/91188',r:0.00216,u:'',pista:r`$\frac{\hbar c}{mc^2}$.`,sol:r`$\frac{197,3}{91\,188}=0,00216\ud{fm}$, cuatrocientas veces menos que un protón.`},
{nivel:'carrera',p:'¿Cuántos kilómetros recorre de media un muon de 10 GeV (cτ = 658,6 m) antes de desintegrarse?',calc:'10/0.10566*658.6/1000',r:62.3,u:'',pista:r`$\gamma c\tau$, con $\gamma=\frac{E}{mc^2}$.`,sol:r`$\gamma=94,6$, y $94,6\cdot0,6586=62,3\ud{km}$. Por eso llegan al suelo los que se crean a $15$.`},
{nivel:'carrera',p:'¿A qué fuerza, en miles de newtons, equivale una tensión de 0,9 GeV/fm?',calc:'0.9e9[eV]/(1e-15[m])/1000',r:144,u:'N',pista:'Pasa a julios y metros.',sol:r`$\frac{0,9\cdot10^9\cdot1,602\cdot10^{-19}}{10^{-15}}=144\,000\ud{N}$: $144$ miles, el peso de unas $14$ toneladas.`}],
errores:[
['Creer que los quarks tienen colores de verdad','Es el nombre de una carga con tres valores. No tiene que ver con la luz.'],
['Pensar que el protón tiene tres quarks y nada más','Además bulle de gluones y de pares de quark y antiquark.'],
['Atribuir toda la masa al Higgs','Da la de las partículas elementales. La del protón es energía fuerte en un 99 %.'],
['Creer que el neutrón es un protón con un electrón dentro','El electrón se crea al desintegrarse.']],
test:[
['base','¿Qué partículas forman la materia corriente?',['Quarks arriba, quarks abajo y electrones','Protones y fotones','Muones y neutrinos'],0,'La primera familia.'],
['base','¿De qué está hecho un mesón?',['De tres quarks','De dos electrones','De un quark y un antiquark'],2,'Como el pion.'],
['base','¿Por qué no se ven quarks sueltos?',['Porque son invisibles','Porque al separarlos se crean otros','Porque van muy deprisa'],1,'La goma se rompe y salen dos nuevos.'],
['intermedio','¿Qué ley impide que el protón se desintegre en un positrón y un pion?',['La del número bariónico','La de la carga','La de la energía'],0,'Pasaría de 1 a 0.'],
['intermedio','¿Por qué viven tanto las partículas extrañas?',['Porque pesan poco','Porque no tienen carga','Porque solo la fuerza débil cambia el quark s'],2,'Se crean deprisa y mueren despacio.'],
['intermedio','¿Por qué tiene tan poco alcance la fuerza débil?',['Porque los quarks son pequeños','Porque la W y la Z pesan mucho','Porque la frena la luz'],1,r`$\frac{\hbar}{mc}$.`],
['carrera','¿Qué mide el 3 de la fórmula de R?',['El número de familias','El número de colores','Los quarks del protón'],1,'Sin él, los datos no cuadran.'],
['carrera','¿Qué diferencia a los gluones del fotón?',['Que llevan la carga de su fuerza','Que tienen masa','Que son fermiones'],0,'Por eso se atraen entre sí.'],
['carrera','¿Cuántas familias hacen falta para que haya violación de CP en los quarks?',['Una','Dos','Tres'],2,'Con dos no queda ninguna fase.']],
resumen:['Seis quarks, seis leptones y los bosones de las fuerzas.','Tres quarks forman un barión; un quark y un antiquark, un mesón.','Carga, número bariónico y leptónico deciden qué es posible.','El color confina a los quarks.','El 99 % de la masa del protón es energía.'],
fuentes:[['OpenStax · Física universitaria, 11.3 Cuarks',OS+'11-3-cuarks'],['OpenStax · Física universitaria, 11.2 Leyes de conservación de las partículas',OS+'11-2-leyes-de-conservacion-de-las-particulas'],['Wikipedia · Modelo estándar de la física de partículas',wiki('Modelo_est%C3%A1ndar_de_la_f%C3%ADsica_de_part%C3%ADculas')],PDG,TONG]
})

ampliar('F15.10',{
minutos:55,
pregunta:'¿Por qué pesa algo un electrón y nada la luz?',
clave:r`Todo el espacio está lleno de un campo que nunca vale cero, el **campo de Higgs**. El electrón tropieza con él y por eso tiene masa; la luz no lo nota. En $2012$ se consiguió agitar ese campo y ver la onda: el **bosón de Higgs**. Detrás hay una idea más honda: las fuerzas no se añaden a mano, sino que salen de exigir **simetrías**.`,
objetivos:['Comparar las cuatro interacciones.','Relacionar simetrías y conservación.','Explicar cómo da masa el campo de Higgs.','Calcular oscilaciones de neutrinos.','Nombrar lo que el modelo estándar no explica.'],
requiere:['F15.09','F05.05','F14.10'],
abre:['F16.09','F16.10'],
matematicas:[
{t:'El fondo de una botella',p:[
r`El fondo de una botella de vino tiene un bulto en el centro y un canal alrededor. Una bola puesta en el centro está en el punto más simétrico, pero cae. Una vez abajo, está en **un** sitio del canal: la botella es simétrica y la bola ya no.`]},
{nivel:'intermedio',t:'Mínimo de un potencial de cuarto grado',p:[
r`$V=-\mu^2\phi^2+\lambda\phi^4$ tiene derivada $-2\mu^2\phi+4\lambda\phi^3$. Se anula en $\phi=0$, que es un máximo, y en $\phi^2=\frac{\mu^2}{2\lambda}$, que son mínimos.`]}],
niveles:{
base:[
{t:'Cuatro fuerzas',p:[
{tabla:{cab:['Fuerza','Qué hace','Intensidad entre dos protones pegados','Alcance'],filas:[['Fuerte','Une quarks y núcleos','1','El de un núcleo'],['Electromagnética','Átomos, química, luz','Una centésima','Sin límite'],['Débil','Desintegración beta, el Sol','Una cienmilésima o menos','Mil veces menor que un protón'],['Gravedad','Planetas, galaxias','Un 1 con 38 ceros delante','Sin límite']]}},
'La gravedad gana a lo grande solo porque nada la cancela. Un imán de nevera levanta un clip contra la atracción de **todo un planeta**.']},
{t:'El campo que frena',p:[
'Imagina una sala llena de gente. Una persona famosa entra y todos se le acercan: avanza despacio, como si pesara más. A un desconocido nadie lo para. El campo de Higgs es la sala, y está en todas partes. El quark cima es la persona famosa; el electrón, alguien poco conocido; el **fotón**, nadie lo nota y va a la velocidad de la luz.',
'La comparación tiene un fallo: el campo no frena a lo que ya se mueve. Lo que hace es dar **masa**, resistencia a cambiar de velocidad.',
'¿Cómo se sabe que está ahí? Si golpeas la sala, se oye un murmullo. En el LHC se golpeó el campo con choques de protones y el 4 de julio de 2012 se anunció el murmullo: una partícula nueva, de 125 GeV. Peter Higgs tenía 83 años y estaba en la sala. Lo había propuesto en 1964, a la vez que otros cinco.']},
{t:'Lo que falta',p:[
'El modelo estándar explica todos los experimentos hechos en los aceleradores. Y se queda corto:',
{lista:['No incluye la **gravedad**.','No dice qué es la **materia oscura**, cinco veces más abundante que la normal.','No explica por qué hay materia y casi nada de **antimateria**.','No dice por qué los neutrinos pesan tan poco ni por qué hay tres familias.']},
'Es una teoría que funciona y que se sabe incompleta. Pocas situaciones hay mejores para dedicarse a esto.']}],
intermedio:[
{t:'Simetrías que mandan',p:[
r`**Emmy Noether** demostró en $1918$ que cada simetría continua trae una ley de conservación ([[F05.05]]). Que las leyes sean iguales hoy y mañana da la energía; iguales aquí y allí, el momento; en cualquier dirección, el momento angular. Y una simetría interna, girar la fase de las ondas, da la **carga**.`,
r`Las simetrías discretas dieron sorpresas:`,
{lista:['**P**, el espejo: la fuerza débil la rompe por completo. Solo actúa sobre partículas zurdas.','**C**, cambiar materia por antimateria: también rota.','**CP**, las dos a la vez: casi se cumple. En 1964 se vio fallar en dos de cada mil kaones.','**CPT**: se cumple en cualquier teoría relativista razonable.']}]},
{t:'Del potencial a la masa',p:[
r`El campo tiene su energía mínima lejos de cero, en $v=246\ud{GeV}$. Cada partícula gana una masa proporcional a su acoplamiento:`,
{f:r`m_f=\frac{y_f\,v}{\sqrt2}\qquad\qquad m_H=\sqrt{2\lambda}\,v`},
{figura:grafica({x:[-1.5,1.5],y:[-.3,.6],ejeX:'campo (en unidades de v)',ejeY:'energía (relativa)',titulo:'Potencial del campo de Higgs',series:[{f:x=>.25*(x*x-1)**2-.25}],marcas:[{x:1,y:-.25,texto:'el vacío'},{x:0,y:0,texto:'simétrico e inestable'}],alto:250}),pie:'El campo no puede quedarse en cero: cae a uno de los lados.'},
r`El quark cima tiene $y_t=0,99$; el electrón, $y_e=0,000003$. Nadie sabe de dónde salen esos números. Lo comprobado es que el Higgs se acopla **en proporción a la masa**. Por eso prefiere decaer a lo más pesado que le permite la energía: a quarks $b$, el $58\ud{\%}$ según el modelo.`]},
{t:'Neutrinos que cambian de tipo',p:[
r`Del Sol llegaba un tercio de los neutrinos esperados. No faltaban: habían cambiado de familia por el camino. Con dos tipos,`,
{f:r`P(\nu_\alpha\to\nu_\beta)=\operatorname{sen}^22\theta\;\operatorname{sen}^2\left(1,267\,\frac{\Delta m^2\,L}{E}\right)`},
r`con $\Delta m^2$ en $\ud{eV^2}$, $L$ en $\ud{km}$ y $E$ en $\ud{GeV}$. Solo ocurre si las masas son distintas: al menos dos tipos tienen masa. Se ha medido $\Delta m^2=7,5\cdot10^{-5}$ y $2,5\cdot10^{-3}\ud{eV^2}$. Es la primera grieta del modelo estándar original, que los hacía sin masa.`]}],
carrera:[
{t:'Las fuerzas salen de una exigencia',p:[
r`La ecuación de un electrón libre no cambia si se multiplica $\psi$ por una fase $e^{i\alpha}$ igual en todas partes. Exige ahora que tampoco cambie con una fase **distinta en cada punto**, $\alpha(x)$. La derivada estropea la simetría, salvo que se añada un campo que lo compense:`,
{f:r`\partial_\mu\to D_\mu=\partial_\mu+\frac{iq}{\hbar}A_\mu\qquad A_\mu\to A_\mu-\frac\hbar q\partial_\mu\alpha`},
r`Ese campo es el electromagnético. El fotón existe **porque** se pide la simetría local $U(1)$. Con matrices $SU(3)$ salen los ocho gluones, y con $SU(2)\times U(1)$, la fuerza electrodébil. El modelo estándar es $SU(3)\times SU(2)\times U(1)$. El precio: un término de masa para el campo rompe la simetría. ¿Y la W, que pesa $80\ud{GeV}$?`]},
{t:'El mecanismo de Higgs',p:[
r`La ecuación conserva la simetría, pero el vacío no. Un doblete complejo tiene cuatro componentes. Tres corresponden a moverse por el canal, sin coste, y se convierten en la tercera polarización de $W^+$, $W^-$ y $Z$, la que necesita una partícula con masa. La cuarta, subir por la pared, es el bosón de Higgs. Es lo mismo que pasa con el fotón en un superconductor ([[F14.10]]).`,
{f:r`m_W=\frac{gv}{2}\qquad m_Z=\frac{m_W}{\cos\theta_W}\qquad\operatorname{sen}^2\theta_W=1-\frac{m_W^2}{m_Z^2}=0,223`},
r`Una combinación de los campos neutros queda sin masa: el fotón, con $e=g\operatorname{sen}\theta_W$. Glashow, Weinberg y Salam unieron así dos fuerzas. A bajas energías, $\frac{G_F}{\sqrt2(\hbar c)^3}=\frac{1}{2v^2}$, y de la vida del muon ya salía $v=246\ud{GeV}$, cuarenta años antes de encontrar el Higgs.`]},
{t:'Constantes que corren',p:[
r`El vacío está lleno de pares que apantallan la carga. De cerca se ve más: $\alpha$ pasa de $\frac{1}{137}$ a $\frac{1}{128}$ a la escala de la Z. Con los gluones es al revés, porque ellos mismos llevan color:`,
{f:r`\alpha_s(Q)=\frac{12\pi}{(33-2n_f)\ln(Q^2/\Lambda^2)}`},
r`Vale $0,118$ en la masa de la Z y crece sin control cerca de $200\ud{MeV}$. Extrapoladas, las tres constantes casi se juntan hacia $10^{15}\ud{GeV}$. Con supersimetría se juntarían mejor, pero el LHC no ha encontrado ni rastro de ella.`]},
{t:'Preguntas abiertas con número',p:[
{lista:[r`**Jerarquía.** ¿Por qué es $m_H$ un $1$ seguido de $17$ ceros menor que la escala de la gravedad cuántica, si las correcciones tienden a igualarlas?`,r`**CP fuerte.** La fuerza fuerte podría violar CP y no lo hace: el momento dipolar eléctrico del neutrón es menor que $2\cdot10^{-26}\,e\ud{cm}$. Una solución, el **axión**, sería además materia oscura.`,r`**Neutrinos.** ¿Son su propia antipartícula? Se busca una doble beta sin neutrinos, con vida de más de $10^{26}$ años.`,r`**El vacío.** Con las masas medidas del Higgs y del quark cima, el vacío parece estar en el borde entre ser estable y durar solo muchísimo más que el universo.`]}]}]},
formulas:[
{n:'Masa de un fermión',f:r`m_f=\frac{y_fv}{\sqrt2}`,d:r`$v=246,22\ud{GeV}$.`},
{n:'Masa del Higgs',f:r`m_H=\sqrt{2\lambda}\,v`,d:r`$\lambda$, autoacoplamiento.`},
{n:'Ángulo débil',f:r`\operatorname{sen}^2\theta_W=1-\frac{m_W^2}{m_Z^2}`,d:'Definido con las masas.'},
{n:'Oscilación de neutrinos',f:r`P=\operatorname{sen}^22\theta\,\operatorname{sen}^2\left(1,267\frac{\Delta m^2L}{E}\right)`,d:r`$\ud{eV^2}$, $\ud{km}$ y $\ud{GeV}$; dos familias.`},
{n:'Constante fuerte',f:r`\alpha_s(Q)=\frac{12\pi}{(33-2n_f)\ln(Q^2/\Lambda^2)}`,d:'Primera aproximación.'}],
ejemplo:{t:'Neutrinos de un lado a otro de Japón',p:[
r`El experimento T2K lanza neutrinos muónicos de $0,60\ud{GeV}$ a un detector a $295\ud{km}$. Con $\Delta m^2=2,5\cdot10^{-3}\ud{eV^2}$ y $\operatorname{sen}^22\theta=1$, ¿qué fracción sigue siendo muónica al llegar? Calcula también los acoplamientos del quark cima ($172,6\ud{GeV}$) y del electrón.`,
{pasos:[
['Fase',r`$1,267\cdot\frac{2,5\cdot10^{-3}\cdot295}{0,60}=1,557\ud{rad}$.`],
['Cambio',r`$\operatorname{sen}^21,557=0,9998$.`],
['Supervivencia',r`$1-0,9998\approx0,0002$: casi ninguno.`],
['Quark cima',r`$y_t=\frac{\sqrt2\cdot172,6}{246,22}=0,991$.`],
['Electrón',r`$\frac{\sqrt2\cdot0,000511}{246,22}=2,94\cdot10^{-6}$.`]]}],
fin:['La distancia y la energía se eligieron justo para estar en el mínimo. El detector, 50 000 toneladas de agua bajo una montaña, ve muchísimos menos muones de los que salieron. La mayoría se ha vuelto tauónica, y unos pocos, electrónicos.'],
comprueba:[['1.267*2.5e-3*295/0.6',1.557,''],['sqrt(2)*172.6/246.22',0.9914,''],['sqrt(2)*0.511e-3/246.22*1e6',2.935,'']]},
ejercicios:[
{nivel:'base',p:'El campo de Higgs vale 246 GeV y el bosón pesa 125 GeV. ¿Cuántos protones, de 0,938 GeV, pesa un bosón de Higgs?',calc:'125.2/0.938',r:133,u:'',pista:'Divide las masas.',sol:r`$\frac{125,2}{0,938}=133$, como un átomo de cesio.`},
{nivel:'base',p:'De cada 1000 Higgs, 58 de cada 100 decaen a quarks b. ¿Cuántos son?',calc:'1000*0.58',r:580,u:'',pista:'Aplica el porcentaje.',sol:r`$1000\cdot0,58=580$.`},
{nivel:'intermedio',p:'¿Cuánto vale sen²θ_W con m_W = 80,369 GeV y m_Z = 91,188 GeV?',calc:'1-(80.369/91.188)^2',r:0.223,u:'',pista:r`$1-\frac{m_W^2}{m_Z^2}$.`,sol:r`$1-0,8814^2=1-0,7768=0,223$.`},
{nivel:'intermedio',p:'¿A cuántos kilómetros está el primer máximo de oscilación de antineutrinos de reactor de 0,004 GeV con Δm² = 2,5·10⁻³ eV²?',calc:'pi/2*0.004/(1.267*2.5e-3)',r:1.98,u:'',pista:r`La fase tiene que valer $\frac\pi2$.`,sol:r`$\frac{1,571\cdot0,004}{0,0031675}=1,98\ud{km}$. A esa distancia se pusieron los detectores de Daya Bay.`},
{nivel:'carrera',p:'¿Cuánto vale el autoacoplamiento λ con m_H = 125,2 GeV?',calc:'125.2^2/(2*246.22^2)',r:0.129,u:'',pista:r`$\lambda=\frac{m_H^2}{2v^2}$.`,sol:r`$\frac{15\,675}{121\,249}=0,129$. Aún no se ha medido de forma directa.`},
{nivel:'carrera',p:'Estima α_s a 91,19 GeV con n_f = 5 y Λ = 0,088 GeV en primera aproximación.',calc:'12*pi/(23*ln((91.19/0.088)^2))',r:0.118,u:'',pista:r`$33-2\cdot5=23$.`,sol:r`$\ln\left(\frac{91,19}{0,088}\right)^2=13,89$, y $\frac{37,70}{23\cdot13,89}=0,118$.`}],
errores:[
['Creer que el campo de Higgs frena como el agua','Algo que se mueve a velocidad constante no se frena. Da masa, no rozamiento.'],
['Llamarlo «la partícula de Dios» como si fuera un término científico','Fue el título de un libro, y a la mayoría de los físicos no les gusta.'],
['Pensar que la fuerza débil es débil en sí','Su acoplamiento supera al eléctrico. Parece débil porque la W pesa mucho.'],
['Dar por cerrada la física de partículas','Faltan la gravedad, la materia oscura, la antimateria y las masas de los neutrinos.']],
test:[
['base','¿Qué da el campo de Higgs a las partículas?',['Carga','Masa','Color'],1,'A las elementales.'],
['base','¿Por qué va la luz a la máxima velocidad?',['Porque no tiene masa','Porque es muy pequeña','Porque el Higgs la empuja'],0,'El fotón no se acopla al campo.'],
['base','¿Cuál de estas cosas no explica el modelo estándar?',['La luz','La radiactividad beta','La materia oscura'],2,'Ninguna de sus partículas sirve.'],
['intermedio','¿Qué se conserva porque las leyes no cambian con el tiempo?',['La energía','El momento','La carga'],0,'Teorema de Noether.'],
['intermedio','¿Qué demuestra que los neutrinos oscilen?',['Que van más deprisa que la luz','Que son quarks','Que tienen masa'],2,'Sin diferencia de masas no hay oscilación.'],
['intermedio','¿A qué partículas prefiere acoplarse el Higgs?',['A las ligeras','A las pesadas','A las que tienen carga'],1,'En proporción a su masa.'],
['carrera','¿De dónde sale el fotón en una teoría gauge?',['De exigir que la fase sea libre en cada punto','De la gravedad','De un choque'],0,'El campo compensa la derivada.'],
['carrera','El doblete de Higgs tiene cuatro componentes. ¿Dónde están tres de ellas?',['Se han perdido','Son los gluones','En las polarizaciones de la W y la Z'],2,'La cuarta es el bosón observado.'],
['carrera','¿Cómo cambia la constante fuerte al acercarse?',['Crece','Disminuye','No cambia'],1,'Libertad asintótica.']],
resumen:['Cuatro interacciones; tres de ellas salen de simetrías locales.','A cada simetría continua le corresponde algo que se conserva.',r`El campo de Higgs vale $246\ud{GeV}$ en el vacío y da masa: $m=\frac{yv}{\sqrt2}$.`,'Los neutrinos oscilan, luego tienen masa.','Faltan la gravedad, la materia oscura y el exceso de materia.'],
fuentes:[['OpenStax · Física universitaria, 11.5 El modelo estándar',OS+'11-5-el-modelo-estandar'],['Wikipedia · Bosón de Higgs',wiki('Bos%C3%B3n_de_Higgs')],PDG,['Particle Data Group · Masas, mezclas y oscilaciones de neutrinos, 2025 (en inglés)','https://pdg.lbl.gov/2025/reviews/rpp2025-rev-neutrino-mixing.pdf'],TONG]
})
