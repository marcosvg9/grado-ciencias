// Bloque F16 · Astrofísica y cosmología
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const wiki=t=>'https://es.wikipedia.org/wiki/'+t
// Capítulos en español de Astronomía (OpenStax), en LibreTexts. Los paréntesis van codificados para no romper enlaces.
const LT=(n,t,c)=>['OpenStax en LibreTexts · Astronomía, capítulo '+n+': '+t,'https://espanol.libretexts.org/Bookshelves/Fisica/Astronomia_y_Cosmologia/Libro%3A_Astronom%C3%ADa_%28OpenStax%29/'+c]
const TONG=['David Tong, Universidad de Cambridge · Cosmology (en inglés)','https://www.damtp.cam.ac.uk/user/tong/cosmo.html']
const PLANCK=['Colaboración Planck (2018), parámetros cosmológicos (en inglés)','https://arxiv.org/abs/1807.06209']

ampliar('F16.01',{
minutos:45,
pregunta:'¿Cómo se mide la distancia a una estrella si no se puede ir?',
clave:r`Con triángulos. Cierra un ojo y luego el otro: tu dedo salta respecto al fondo. La Tierra hace lo mismo al ir de un lado a otro de su órbita, y las estrellas cercanas se desplazan un poquito. Con ese salto, la **paralaje**, se calcula la distancia. Para las lejanas se usan faros de brillo conocido: cuanto más débiles se ven, más lejos están.`,
objetivos:['Calcular una distancia a partir de la paralaje.','Usar la escala de magnitudes.','Explicar la escalera de distancias.','Situar un astro con sus coordenadas.'],
requiere:['F01.05','F10.01'],
abre:['F16.02','F16.08'],
matematicas:[
{t:'Ángulos diminutos',p:[
r`Un grado tiene $60$ minutos de arco y un minuto, $60$ segundos. Un **segundo de arco** ($1''$) es lo que ocupa una moneda de un euro a casi cinco kilómetros. Para ángulos así, $\operatorname{tg}\theta\approx\theta$ en radianes, y $1\ud{rad}=206\,265''$.`]},
{nivel:'intermedio',t:'Logaritmos para comparar brillos',p:[
r`Una escala **logarítmica** convierte multiplicar en sumar. En astronomía, $5$ magnitudes son un factor $100$, y una magnitud, $100^{1/5}=2,512$. Con signo menos: más magnitud es **menos** brillo.`]}],
niveles:{
base:[
{t:'El salto del dedo',p:[
'Estira el brazo con el pulgar arriba y guiña los ojos por turnos. El pulgar salta. Acércalo y salta más. Tu cerebro usa ese truco para calcular distancias sin que te enteres.',
'Los astrónomos hacen lo mismo con los ojos muy separados: una foto en enero y otra en julio, cuando la Tierra está al otro lado del Sol. La estrella más cercana, Próxima, salta menos de dos segundos de arco. Es como ver moverse una moneda a tres kilómetros.',
{figura:(()=>{
  // Paralaje: la Tierra en dos posiciones y una estrella cercana proyectada sobre el fondo. Sin escala.
  const pz=[['circulo',70,100,9,{color:'var(--c2)',relleno:'var(--c2)'}],['linea',70,35,70,165,{color:'var(--gris)',raya:true}],['circulo',70,35,6,{color:'var(--c1)',relleno:'var(--c1)'}],['circulo',70,165,6,{color:'var(--c1)',relleno:'var(--c1)'}],['circulo',290,100,7,{color:'var(--c3)',relleno:'var(--c3)'}]]
  for(const [y,s] of [[35,1],[165,-1]])pz.push(['linea',70,y,290,100,{color:'var(--c1)'}],['linea',290,100,490,100+s*59,{color:'var(--c1)',raya:true}])
  pz.push(['linea',70,100,290,100,{color:'var(--gris)'}])
  for(const [x,y] of [[500,20],[515,55],[498,92],[520,120],[500,178],[512,150]])pz.push(['circulo',x,y,3,{color:'var(--tinta)',relleno:'var(--tinta)'}])
  pz.push(['texto',84,30,'enero',{ancla:'start'}],['texto',84,180,'julio',{ancla:'start'}],['texto',30,105,'Sol'],['texto',290,128,'estrella cercana'],['texto',225,94,'p'],['texto',470,195,'fondo'])
  return esquema({alto:205,titulo:'Paralaje de una estrella',piezas:pz})
})(),pie:'La estrella cercana cambia de sitio respecto al fondo. El ángulo p es la paralaje.'}]},
{t:'Años luz y unidades',p:[
{tabla:{cab:['Unidad','Cuánto es','Para qué'],filas:[['Unidad astronómica','150 millones de km','Dentro del sistema solar'],['Año luz','9,46 billones de km','Estrellas'],['Pársec','3,26 años luz','El que usan los astrónomos']]}},
'El año luz mide distancia, no tiempo. Pero la idea es bonita: la luz de Andrómeda que ves esta noche salió hace 2,5 millones de años. Mirar lejos es mirar atrás.']},
{t:'La vela a lo lejos',p:[
'Si sabes cuánto alumbra una vela, puedes saber a qué distancia está por lo débil que la ves. Al doble de distancia, cuatro veces menos luz. En el cielo hay «velas» de potencia conocida. Las mejores son las **cefeidas**, estrellas que laten: cuanto más despacio laten, más potentes son. Lo descubrió Henrietta Leavitt en 1912. Con ellas se demostró que Andrómeda es otra galaxia.']}],
intermedio:[
{t:'Paralaje y pársec',p:[
{f:r`d\,[\ud{pc}]=\frac{1}{p\,['']}`},
r`Un **pársec** es la distancia desde la que el radio de la órbita terrestre se ve con un ángulo de $1''$: $206\,265$ unidades astronómicas. El satélite **Gaia** midió entre $2014$ y $2025$ la posición de casi dos mil millones de estrellas, con errores de hasta unas $20$ millonésimas de segundo de arco. Es el grosor de un pelo visto desde casi mil kilómetros.`]},
{t:'Magnitudes',p:[
r`La **magnitud aparente** $m$ dice cómo se ve; la **absoluta** $M$, cómo se vería a $10$ pársecs:`,
{f:r`m_1-m_2=-2,5\log\frac{F_1}{F_2}\qquad\qquad m-M=5\log\frac{d}{10\ud{pc}}`},
{tabla:{cab:['Astro','Magnitud aparente'],filas:[['Sol','−26,7'],['Luna llena','−12,7'],['Venus, como mucho','−4,9'],['Sirio','−1,46'],['Límite a simple vista','6'],['Límite del telescopio Webb','unas 31']]}}]},
{t:'La escalera',p:[
'Cada método llega hasta cierta distancia y sirve para calibrar el siguiente:',
{pasos:[
['Radar y láser','Sistema solar.'],
['Paralaje','Hasta unos miles de pársecs con buena precisión.'],
['Cefeidas','Hasta unos 40 millones de pársecs, con telescopios espaciales.'],
['Supernovas de tipo Ia','Miles de millones de pársecs. Todas explotan con un brillo parecido ([[F16.05]]).'],
['Corrimiento al rojo','El resto del universo ([[F16.08]]).']]},
'Un fallo en un peldaño se arrastra a todos los de arriba.']},
{t:'Coordenadas',p:[
r`En la esfera celeste, la **declinación** es como la latitud y la **ascensión recta**, como la longitud, medida en horas desde el punto en que está el Sol en el equinoccio de marzo. Un astro cruza el meridiano a una altura $90\ud{°}-\phi+\delta$ (hacia el sur, desde el hemisferio norte). Los de $\delta>90\ud{°}-\phi$ no se ponen nunca.`]}],
carrera:[
{t:'Lo que estorba: polvo y estadística',p:[
r`El polvo interestelar absorbe y enrojece la luz. Hay que añadir la **extinción**: $m-M=5\log d-5+A$. En la banda visual y en el plano de la galaxia, $A$ es de una a dos magnitudes por cada kilopársec. Se estima por el color, $A_V\approx3,1\,E(B-V)$: el polvo quita más azul que rojo. En el infrarrojo es unas diez veces menor.`,
r`Y una trampa matemática: con error grande, $d=\frac1p$ está **sesgada**. Como hay más estrellas lejos que cerca, más de ellas se cuelan hacia dentro por error que hacia fuera (sesgo de Lutz y Kelker). Con más de un $20\ud{\%}$ de error ya no basta invertir, y se usa estadística bayesiana con un modelo de la galaxia. Al observar hasta un brillo límite, además, las lejanas que se ven son las más potentes: el sesgo de **Malmquist**.`]},
{t:'Luminosidad y flujo',p:[
{f:r`F=\frac{L}{4\pi d^2}\qquad\qquad\frac{L}{L_\odot}=10^{0,4(M_\odot-M)}`},
r`La magnitud depende del filtro. Sumada a todas las longitudes de onda se llama **bolométrica**; la del Sol es $4,74$ y la visual, $4,83$. La diferencia, la corrección bolométrica, es grande en estrellas muy frías o muy calientes, que emiten casi todo fuera de lo visible.`]},
{t:'El periodo de las cefeidas',p:[
r`La ley de Leavitt, calibrada con Gaia, es aproximadamente`,
{f:r`M_V\approx-2,43\,(\log P-1)-4,05`},
r`con $P$ en días. ¿Por qué laten? En una capa de helio a medio ionizar, comprimir no calienta: ioniza, y el gas se vuelve más opaco. Retiene calor, empuja hacia fuera, se enfría, se vuelve transparente y cae. Es una máquina térmica, con una válvula. El periodo es el de una oscilación libre, $P\propto\rho^{-1/2}$: una estrella más luminosa es más grande y menos densa, y late despacio.`,
r`En cosmología hay varias «distancias» a la vez. La de luminosidad y la angular difieren en $(1+z)^2$, porque el espacio se ha estirado mientras viajaba la luz.`]}]},
formulas:[
{n:'Distancia por paralaje',f:r`d=\frac1p`,d:r`$p$ en segundos de arco, $d$ en pársecs.`},
{n:'Diferencia de magnitudes',f:r`m_1-m_2=-2,5\log\frac{F_1}{F_2}`,d:'Cinco magnitudes son un factor 100.'},
{n:'Módulo de distancia',f:r`m-M=5\log\frac{d}{10\ud{pc}}+A`,d:r`$A$, extinción por el polvo.`},
{n:'Flujo',f:r`F=\frac{L}{4\pi d^2}`,d:'Sin absorción por el camino.'},
{n:'Tamaño angular',f:r`\theta''=206\,265\,\frac Dd`,d:'Ángulos pequeños.'}],
ejemplo:{t:'Sirio',p:[
r`Sirio tiene una paralaje de $0,379''$ y magnitud aparente $-1,46$. ¿A qué distancia está? ¿Cuántas veces más luz visible emite que el Sol, de magnitud absoluta $4,83$?`,
{pasos:[
['Distancia',r`$\frac{1}{0,379}=2,64\ud{pc}$.`],
['En años luz',r`$2,64\cdot3,26=8,6$.`],
['Módulo',r`$5\log\frac{2,64}{10}=-2,89$.`],
['Magnitud absoluta',r`$-1,46+2,89=1,43$.`],
['Comparación',r`$10^{0,4\cdot(4,83-1,43)}=10^{1,36}=22,9$.`]]}],
fin:['Sirio es la estrella más brillante de la noche por dos motivos: emite veintitrés veces más luz que el Sol y está aquí al lado. Rigel, mucho más potente, se ve menos porque está cien veces más lejos.'],
comprueba:[['1/0.379',2.639,''],['-1.46-5*ln(0.2639)/ln(10)',1.433,''],['exp(ln(10)*0.4*(4.83-1.433))',22.86,'']]},
ejercicios:[
{nivel:'base',p:'Una estrella tiene una paralaje de 0,05 segundos de arco. ¿A cuántos pársecs está?',calc:'1/0.05',r:20,u:'',pista:'Uno entre la paralaje.',sol:r`$\frac{1}{0,05}=20\ud{pc}$.`},
{nivel:'base',p:'Dos estrellas iguales. Una está tres veces más lejos. ¿Cuántas veces más débil se ve?',calc:'3^2',r:9,u:'',pista:'Inversa del cuadrado.',sol:r`$3^2=9$ veces.`},
{nivel:'intermedio',p:'¿Cuántas veces más luz nos llega de la Luna llena (−12,7) que de Venus (−4,7)?',calc:'exp(ln(10)*0.4*8)',r:1585,u:'',pista:r`$10^{0,4\,\Delta m}$.`,sol:r`$10^{0,4\cdot8}=10^{3,2}=1585$.`},
{nivel:'intermedio',p:'¿A qué altura cruza el meridiano sur Sirio (declinación −16,7°) visto desde Madrid (latitud 40,4°)?',calc:'(90-40.4-16.7)*1[°]',r:32.9,u:'°',pista:r`$90\ud{°}-\phi+\delta$.`,sol:r`$90-40,4-16,7=32,9\ud{°}$.`},
{nivel:'carrera',p:'Una cefeida de 10 días tiene magnitud aparente media 20,4 y una extinción de 0. ¿A cuántos kilopársecs está?',calc:'exp(ln(10)*((20.4+4.05)/5+1))/1000',r:776,u:'',pista:r`$M_V=-4,05$.`,sol:r`$m-M=24,45$, y $d=10^{5,89}\ud{pc}=776\ud{kpc}$: la distancia de Andrómeda.`},
{nivel:'carrera',p:'¿Por cuánto se sobrestima una distancia si no se corrige una extinción de 0,5 magnitudes?',calc:'exp(ln(10)*0.1)',r:1.26,u:'',pista:r`$10^{A/5}$.`,sol:r`$10^{0,5/5}=10^{0,1}=1,26$: un $26\ud{\%}$ de más.`}],
errores:[
['Creer que el año luz es un tiempo','Es la distancia que recorre la luz en un año.'],
['Pensar que más magnitud es más brillo','Es al revés: las de magnitud negativa son las más brillantes.'],
['Creer que una constelación es un grupo de estrellas vecinas','Suelen estar a distancias muy distintas, y solo coinciden en la dirección.'],
['Olvidar el polvo','Sin corregirlo, todo parece más lejos de lo que está.']],
test:[
['base','¿Qué es la paralaje?',['El brillo de una estrella','El cambio de posición aparente al mirar desde dos sitios','El giro de la Tierra'],1,'Como el dedo al guiñar los ojos.'],
['base','¿Qué mide un año luz?',['Una distancia','Un tiempo','Una velocidad'],0,'Nueve billones y medio de kilómetros.'],
['base','¿Para qué sirven las cefeidas?',['Para orientarse en el mar','Para medir el tiempo','Para medir distancias lejanas'],2,'Su ritmo dice su potencia.'],
['intermedio','Una estrella está a 10 pársecs. ¿Cómo son sus magnitudes?',['La aparente y la absoluta son iguales','La aparente es mayor','La absoluta vale cero'],0,'Por definición.'],
['intermedio','¿Cuántas veces más brilla una estrella de magnitud 1 que una de 6?',['5','25','100'],2,'Cinco magnitudes.'],
['intermedio','¿Qué peldaño va justo después de la paralaje?',['El radar','Las cefeidas','El corrimiento al rojo'],1,'Se calibran con ella.'],
['carrera','¿Por qué es más seguro observar cefeidas en infrarrojo?',['Porque laten más','Porque el polvo absorbe menos','Porque están más cerca'],1,'Unas diez veces menos.'],
['carrera','¿Qué efecto tiene observar solo hasta un brillo límite?',['Que lejos solo se ven las más potentes','Que se ven más cercanas','Ninguno'],0,'Sesgo de Malmquist.'],
['carrera','¿Qué hace latir a una cefeida?',['Una compañera que la eclipsa','La rotación','Una capa de helio que se vuelve opaca al comprimirse'],2,'Hace de válvula.']],
resumen:[r`La paralaje da la distancia: $d=\frac1p$ en pársecs.`,'Cinco magnitudes son un factor 100, y más magnitud es menos brillo.',r`$m-M=5\log\frac{d}{10}$ une brillo y distancia.`,'Cada método calibra el siguiente: es una escalera.'],
fuentes:[LT(19,'Distancias celestiales','19%3A_Distancias_Celestiales'),['Wikipedia · Paralaje',wiki('Paralaje')],['Wikipedia · Magnitud aparente',wiki('Magnitud_aparente')],['Wikipedia · Coordenadas celestes',wiki('Coordenadas_celestes')]]
})

ampliar('F16.02',{
minutos:45,
pregunta:'¿Qué se puede saber de una estrella solo mirando su color?',
clave:r`Su temperatura: las azules son calientes y las rojas, frías. Si además sabes cuánta luz emite, sabes su tamaño. Al dibujar millones de estrellas en una gráfica de temperatura y potencia no salen repartidas al azar. La mayoría cae en una banda diagonal, la **secuencia principal**. Ese dibujo, el **diagrama de Hertzsprung y Russell**, es el mapa de la vida de las estrellas.`,
objetivos:['Calcular la temperatura y el radio de una estrella.','Ordenar los tipos espectrales.','Situar estrellas en el diagrama H-R.','Explicar por qué las líneas dependen de la temperatura.'],
requiere:['F16.01','F08.09','F13.09'],
abre:['F16.03','F16.04','F16.06'],
matematicas:[
{t:'Cuarta potencia',p:[
r`Al doble de temperatura, $2^4=16$ veces más luz por cada metro cuadrado. Al triple, $81$. Un cambio pequeño de temperatura se nota muchísimo.`]},
{nivel:'intermedio',t:'Comparar con el Sol',p:[
r`Trabajar en cocientes evita constantes. De $L=4\pi R^2\sigma T^4$ sale $\frac{L}{L_\odot}=\left(\frac{R}{R_\odot}\right)^2\left(\frac{T}{T_\odot}\right)^4$, con $T_\odot=5772\ud{K}$.`]}],
niveles:{
base:[
{t:'Estrellas de colores',p:[
'Mira Orión una noche de invierno. El hombro izquierdo, **Betelgeuse**, es anaranjado. El pie contrario, **Rigel**, blanco azulado. Pasa lo mismo que con un hierro en la fragua: primero rojo, luego amarillo y, muy caliente, blanco. Betelgeuse tiene unos 3500 grados en la superficie; Rigel, 12 000; el Sol, 5500.',
'El color engaña a la intuición del grifo: en las estrellas, el **rojo es frío** y el azul, caliente.']},
{t:'El código de barras',p:[
'Al abrir la luz con un prisma aparecen rayas oscuras. Cada elemento quita siempre las mismas, como un código de barras. Así se sabe de qué está hecho algo que nadie ha tocado. El **helio** se descubrió en el Sol, en 1868, veintisiete años antes de encontrarlo en la Tierra. De ahí su nombre: Helios.',
'Annie Jump Cannon clasificó a ojo unas 350 000 estrellas y las ordenó en siete letras: **O, B, A, F, G, K, M**, de más caliente a más fría. El Sol es una G. En 1925, Cecilia Payne demostró en su tesis que casi todas están hechas de lo mismo: hidrógeno y helio. Le dijeron que eso era imposible. Tenía razón.']},
{t:'El mapa',p:[
{figura:(()=>{
  // Diagrama H-R con estrellas conocidas: temperatura (eje invertido, en miles de K) y luminosidad en escala logarítmica.
  const S=[['Sol',5.77,0],['Sirio',9.9,1.4],['Próxima',2.99,-2.8],['Betelgeuse',3.6,4.95],['Rigel',12.1,5.08],['Sirio B',25,-1.25],['Aldebarán',3.9,2.64],['Vega',9.6,1.67],['61 Cygni',4.45,-.8]]
  const X=t=>70+445*(Math.log(30)-Math.log(t))/(Math.log(30)-Math.log(2.6)),Y=l=>25+205*(6-l)/10,pz=[['linea',70,230,530,230,{color:'var(--gris)'}],['linea',70,15,70,230,{color:'var(--gris)'}]]
  const P=[[28,4.4],[20,3.7],[15,2.95],[11,2.1],[9,1.45],[7.5,.95],[6.4,.35],[5.8,0],[5,-.45],[4.2,-1],[3.6,-1.7],[3.1,-2.6]]
  pz.push(['trazo','M'+P.map(([t,l])=>X(t).toFixed(1)+' '+Y(l).toFixed(1)).join('L'),{color:'var(--c1)',grosor:16}])
  for(const t of [25,10,6,4,3])pz.push(['texto',X(t),248,t>=10?t+' 000':t+'000'])
  for(const l of [4,2,0,-2])pz.push(['texto',62,Y(l)+5,l===4?'10 000':l===2?'100':l===0?'1':'0,01',{ancla:'end'}],['linea',66,Y(l),70,Y(l),{color:'var(--gris)'}])
  for(const [n,t,l] of S)pz.push(['circulo',X(t),Y(l),n==='Betelgeuse'?9:5,{color:'var(--c2)',relleno:'var(--c2)'}],n==='Sirio'||n==='Sol'||n==='61 Cygni'?['texto',X(t)-9,Y(l)+22,n,{ancla:'end'}]:['texto',X(t)+(n==='Betelgeuse'?14:9),Y(l)+(n==='Vega'?-9:5),n,{ancla:'start'}])
  pz.push(['texto',300,268,'temperatura de la superficie (K)'],['texto',76,14,'luz emitida (Sol = 1)',{ancla:'start'}])
  return esquema({alto:278,titulo:'Diagrama de Hertzsprung y Russell',piezas:pz})
})(),pie:'La banda azul es la secuencia principal. La temperatura crece hacia la izquierda.'},
'Arriba a la derecha, frías pero muy luminosas: solo puede ser porque son **enormes**. Son gigantes y supergigantes. Abajo a la izquierda, calientes y apagadas: son diminutas, las **enanas blancas**. Nueve de cada diez estrellas están en la banda, quemando hidrógeno, como el Sol.']}],
intermedio:[
{t:'Temperatura y radio',p:[
r`Una estrella emite casi como un cuerpo negro ([[F08.09]]):`,
{f:r`\lambda_{\text{máx}}=\frac{2,898\ud{mm\,K}}{T}\qquad\qquad L=4\pi R^2\sigma T_{ef}^4`},
r`La **temperatura efectiva** es la del cuerpo negro del mismo tamaño y potencia. En la práctica se mide el **color**: la diferencia de magnitudes entre dos filtros, $B-V$, que va de $-0,3$ en las azules a más de $1,5$ en las rojas. El Sol, $0,65$.`]},
{t:'Los tipos espectrales',p:[
{tabla:{cab:['Tipo','Temperatura (K)','Líneas que destacan','Ejemplo'],filas:[['O','Más de 30 000','Helio ionizado','Alnitak'],['B','10 000 a 30 000','Helio neutro','Rigel'],['A','7500 a 10 000','Hidrógeno, máximas','Vega, Sirio'],['F','6000 a 7500','Hidrógeno y metales','Procyon'],['G','5200 a 6000','Calcio ionizado','Sol'],['K','3700 a 5200','Metales neutros','Arturo'],['M','Menos de 3700','Moléculas de óxido de titanio','Betelgeuse']]}},
r`Cada tipo se divide del $0$ al $9$, y se añade una clase de luminosidad en romanos: I, supergigante; III, gigante; V, secuencia principal. El Sol es G2 V. ¿Cómo se distingue una gigante sin saber su distancia? Su gas está tan enrarecido que los átomos chocan poco y las líneas salen **finas**.`]},
{t:'La masa manda',p:[
r`En la secuencia principal, la posición depende casi solo de la **masa**. Se mide en estrellas dobles con la tercera ley de Kepler, $M_1+M_2=\frac{a^3}{P^2}$ (en masas solares, unidades astronómicas y años). Resulta`,
{f:r`\frac{L}{L_\odot}\approx\left(\frac{M}{M_\odot}\right)^{3,5}`},
'Una estrella de diez soles gasta tres mil veces más. Vive mucho menos.']}],
carrera:[
{t:'Por qué el hidrógeno es máximo a 10 000 K',p:[
r`Las líneas visibles del hidrógeno, las de Balmer, salen del nivel $n=2$. La proporción de átomos en él respecto al fundamental la da **Boltzmann**:`,
{f:r`\frac{N_2}{N_1}=\frac{g_2}{g_1}e^{-\frac{E_2-E_1}{k_BT}}=4\,e^{-\frac{10,2\ud{eV}}{k_BT}}`},
r`Crece con la temperatura, pero a la vez el hidrógeno se **ioniza** y deja de tener electrón. Eso lo cuenta la ecuación de **Saha**:`,
{f:r`\frac{n_en_{i+1}}{n_i}=\frac{2g_{i+1}}{g_i}\left(\frac{2\pi m_ek_BT}{h^2}\right)^{3/2}e^{-\frac{\chi}{k_BT}}`},
r`El producto de las dos tiene un pico hacia $10\,000\ud{K}$. En el Sol, solo uno de cada cien millones de hidrógenos está en $n=2$. Que aun así se vean sus líneas quiere decir que hay una cantidad abrumadora de él. Ese fue el razonamiento de Payne.`]},
{t:'Qué dice el perfil de una línea',p:[
{lista:[r`**Posición**: velocidad radial, $\frac{\Delta\lambda}{\lambda}=\frac{v_r}{c}$.`,r`**Anchura térmica**: $\frac{\Delta\lambda}{\lambda}\sim\frac1c\sqrt{\frac{2k_BT}{m}}$.`,r`**Rotación**: ensancha $\frac{v\sen i}{c}$, con un perfil redondeado.`,r`**Presión**: los choques añaden alas. Es lo que separa enanas de gigantes.`,r`**Desdoblamiento**: campo magnético (Zeeman).`]},
r`La profundidad da la abundancia, pero no en proporción. Cuando el centro de la línea ya es negro, añadir átomos casi no la cambia, y luego vuelve a crecer por las alas. Es la **curva de crecimiento**.`]},
{t:'El borde de una estrella',p:[
r`Una estrella es gas: no tiene superficie. Vemos hasta la profundidad en que un fotón tiene una probabilidad razonable de escapar, la **profundidad óptica** $\tau=\int\kappa\rho\,\dd z\approx\frac23$. En el Sol, la capa que emite tiene unos $500\ud{km}$, menos de una milésima de su radio, y por eso parece tener borde. La opacidad viene sobre todo del ion $\text{H}^-$, un hidrógeno con un electrón prestado.`,
r`Hacia el borde del disco miramos de lado y vemos capas más altas y más frías: el Sol es más oscuro en el borde. Se nota en cualquier foto, y hay que tenerlo en cuenta al medir un planeta que pasa por delante ([[F16.06]]).`]}]},
formulas:[
{n:'Luminosidad',f:r`L=4\pi R^2\sigma T^4`,d:r`$\sigma=5,670\cdot10^{-8}\ud{W/(m^2\,K^4)}$.`},
{n:'Ley de Wien',f:r`\lambda T=2,898\cdot10^{-3}\ud{m\,K}`,d:'Longitud de onda del máximo.'},
{n:'Radio en soles',f:r`\frac{R}{R_\odot}=\sqrt{\frac{L}{L_\odot}}\left(\frac{5772\ud{K}}{T}\right)^2`,d:'A partir de luminosidad y temperatura.'},
{n:'Masa y luminosidad',f:r`L\propto M^{3,5}`,d:'Secuencia principal, aproximada.'},
{n:'Masas en una doble',f:r`M_1+M_2=\frac{a^3}{P^2}`,d:'Masas solares, unidades astronómicas y años.'},
{n:'Saha',f:r`\frac{n_en_{i+1}}{n_i}=\frac{2g_{i+1}}{g_i}\left(\frac{2\pi m_ek_BT}{h^2}\right)^{3/2}e^{-\chi/k_BT}`,d:r`$\chi$, energía de ionización.`}],
ejemplo:{t:'La mayor y la menor',p:[
r`Betelgeuse emite unas $90\,000$ veces más que el Sol, con $3600\ud{K}$. Sirio B emite $0,056$ veces, con $25\,000\ud{K}$. ¿Qué radios tienen?`,
{pasos:[
['Betelgeuse',r`$\sqrt{90\,000}=300$, y $\left(\frac{5772}{3600}\right)^2=2,571$.`],
['Radio',r`$300\cdot2,571=771\,R_\odot$, unas $3,6$ unidades astronómicas.`],
['Sirio B',r`$\sqrt{0,056}=0,2366$, y $\left(\frac{5772}{25\,000}\right)^2=0,0533$.`],
['Radio',r`$0,0126\,R_\odot=8800\ud{km}$.`]]}],
fin:['Puesta en el lugar del Sol, Betelgeuse llegaría más allá de Marte. Sirio B, con la masa del Sol, es poco mayor que la Tierra.'],
comprueba:[['sqrt(90000)*(5772/3600)^2',771.2,''],['sqrt(90000)*(5772/3600)^2*6.957e8/1.495979e11',3.587,''],['sqrt(0.056)*(5772/25000)^2*695700[km]',8776,'km']]},
ejercicios:[
{nivel:'base',p:'Dos estrellas del mismo tamaño: una al doble de temperatura. ¿Cuántas veces más luz emite?',calc:'2^4',r:16,u:'',pista:'Cuarta potencia.',sol:r`$2^4=16$.`},
{nivel:'base',p:'Dos estrellas con la misma temperatura. Una tiene 10 veces más radio. ¿Cuántas veces más luz emite?',calc:'10^2',r:100,u:'',pista:'La superficie va con el cuadrado.',sol:r`$10^2=100$.`},
{nivel:'intermedio',p:'¿En qué longitud de onda emite más Rigel, a 12 100 K?',calc:'2.898e-3[m*K]/12100[K]',r:240,u:'nm',pista:'Ley de Wien.',sol:r`$\frac{2,898\cdot10^{-3}}{12\,100}=2,40\cdot10^{-7}\ud{m}=240\ud{nm}$, ultravioleta.`},
{nivel:'intermedio',p:'En una doble, a = 20 unidades astronómicas y P = 50 años. ¿Cuántas masas solares suman?',calc:'20^3/50^2',r:3.2,u:'',pista:r`$\frac{a^3}{P^2}$.`,sol:r`$\frac{8000}{2500}=3,2$. Son casi las cifras de Sirio A y B.`},
{nivel:'carrera',p:'¿Qué proporción N₂/N₁ hay en hidrógeno a 10 000 K, en millonésimas?',calc:'4*exp(-10.2/(8.617e-5*10000))*1e6',r:28.9,u:'',pista:r`$4e^{-10,2/k_BT}$.`,sol:r`$k_BT=0,8617\ud{eV}$: $4e^{-11,84}=2,89\cdot10^{-5}$, es decir, $28,9$ millonésimas.`},
{nivel:'carrera',p:'Una línea de 656,28 nm aparece en 656,50 nm. ¿A qué velocidad se aleja la estrella?',calc:'299792[km/s]*(656.50-656.28)/656.28',r:100,u:'km/s',pista:r`$c\frac{\Delta\lambda}{\lambda}$.`,sol:r`$299\,792\cdot\frac{0,22}{656,28}=100\ud{km/s}$.`}],
errores:[
['Creer que una estrella roja es más caliente','Es la más fría. El azul es lo caliente.'],
['Suponer que líneas débiles quieren decir poco elemento','Depende sobre todo de la temperatura.'],
['Pensar que las estrellas recorren la secuencia principal','Pasan en un punto de ella casi toda su vida.'],
['Creer que las gigantes tienen que pesar mucho','Muchas pesan como el Sol. Están hinchadas.']],
test:[
['base','¿Qué color tienen las estrellas más calientes?',['Azul','Rojo','Amarillo'],0,'Como el hierro al rojo blanco, y más.'],
['base','¿Cómo se sabe de qué está hecha una estrella?',['Por su brillo','Por las rayas de su espectro','Por su tamaño'],1,'Cada elemento deja las suyas.'],
['base','Una estrella es fría y muy luminosa. ¿Cómo es?',['Diminuta','Muy joven','Enorme'],2,'Compensa con superficie.'],
['intermedio','¿De qué depende el lugar en la secuencia principal?',['De la masa','De la edad','De la distancia'],0,'Más masa, arriba a la izquierda.'],
['intermedio','¿Qué es el Sol en la clasificación espectral?',['A0 V','M5 III','G2 V'],2,'Enana amarilla.'],
['intermedio','¿Cómo se distingue una gigante de una enana de igual color?',['Por el color de fondo','Por líneas más finas','Por líneas más numerosas'],1,'Menos presión, menos choques.'],
['carrera','¿Por qué bajan las líneas de Balmer por encima de 10 000 K?',['Porque el hidrógeno se ioniza','Porque hay menos hidrógeno','Porque se enfría'],0,'Sin electrón no hay línea.'],
['carrera','¿Hasta qué profundidad óptica vemos, más o menos?',['10','2/3','0'],1,'La fotosfera.'],
['carrera','¿Qué ion da la mayor parte de la opacidad visible del Sol?',['Helio ionizado','Hierro','Hidrógeno negativo'],2,r`$\text{H}^-$.`]],
resumen:['El color da la temperatura, y la luminosidad, el radio.','O, B, A, F, G, K, M: de caliente a fría.','El 90 % de las estrellas está en la secuencia principal.',r`La masa decide: $L\propto M^{3,5}$.`,'Las líneas dependen de la temperatura más que de la composición.'],
fuentes:[LT(17,'Analizando la luz de las estrellas','17%3A_Analizando_Starlight'),LT(18,'Las estrellas, un censo celestial','18%3A_Las_Estrellas_-_Un_Censo_Celestial'),['Wikipedia · Diagrama de Hertzsprung-Russell',wiki('Diagrama_de_Hertzsprung-Russell')],['Wikipedia · Clasificación estelar',wiki('Clasificaci%C3%B3n_estelar')]]
})

ampliar('F16.03',{
minutos:55,
pregunta:'¿Por qué el Sol no se apaga ni explota?',
clave:r`Porque se regula solo. La gravedad lo aprieta y la presión del gas caliente lo sostiene. Si fusionara un poco de más, se hincharía, se enfriaría y fusionaría menos. Si fusionara de menos, se encogería y se calentaría. Lleva así $4600$ millones de años, convirtiendo cada segundo $600$ millones de toneladas de hidrógeno en helio, y le quedan otros $5000$.`,
objetivos:['Usar el equilibrio hidrostático.','Calcular la energía de la fusión del hidrógeno.','Estimar cuánto vive una estrella.','Explicar cómo sale la energía del interior.'],
requiere:['F16.02','F15.06','F06.02','F08.01'],
abre:['F16.04','F16.05'],
matematicas:[
{t:'Estimar con potencias de diez',p:[
r`Para saber cuánto dura un depósito, se divide lo que hay entre lo que se gasta. Con números enormes se suman y restan exponentes: $\frac{10^{44}\ud{J}}{4\cdot10^{26}\ud{W}}=2,5\cdot10^{17}\ud{s}$, unos ocho mil millones de años.`]},
{nivel:'intermedio',t:'Una esfera por capas',p:[
r`Una cáscara de radio $r$ y grosor $\dd r$ tiene volumen $4\pi r^2\dd r$ y masa $\dd m=4\pi r^2\rho\,\dd r$. La gravedad en ella depende solo de la masa interior, $m(r)$ ([[F03.10]]).`]}],
niveles:{
base:[
{t:'Un tira y afloja',p:[
'El Sol es una bola de gas de 1,4 millones de kilómetros de ancho. Su propio peso la aplasta hacia el centro. ¿Por qué no se hunde? Porque dentro está tan caliente, 15 millones de grados, que el gas empuja hacia fuera con la misma fuerza.',
'Es un termostato perfecto. Por eso la Tierra ha tenido miles de millones de años de luz casi constante.']},
{t:'De hidrógeno a helio',p:[
'En el centro, cuatro núcleos de hidrógeno acaban formando uno de helio. El helio pesa un **0,7 %** menos que los cuatro hidrógenos. Lo que falta se ha vuelto energía. El Sol pierde así más de cuatro millones de toneladas cada segundo. Parece mucho, pero en toda su vida no habrá gastado ni una milésima de su masa.',
'Lo curioso es lo **lento** que va. Un protón del centro tarda de media miles de millones de años en conseguir fusionarse. Metro cúbico a metro cúbico, el centro del Sol da menos calor que tu cuerpo: lo que un montón de compost. Brilla porque es gigantesco.']},
{t:'El viaje de la luz',p:[
{figura:(()=>{
  // Corte del Sol: núcleo, zona radiativa y zona convectiva, a escala de radios.
  const x=190,y=118,R=105,pz=[['circulo',x,y,R,{color:'var(--c2)'}],['circulo',x,y,R*.71,{color:'var(--gris)'}],['circulo',x,y,R*.25,{color:'var(--c2)',relleno:'var(--c2)'}]]
  for(let i=0;i<14;i++){const a=i*2*Math.PI/14,c=Math.cos(a),s=Math.sin(a),q=x+R*.855*c,w=y+R*.855*s;pz.push(['arco',q,w,9,a*180/Math.PI,a*180/Math.PI+270])}
  // Camino en zigzag de un fotón.
  let d=`M${x+20} ${y-10}`,u=x+20,v=y-10;for(const [a,b] of [[8,-9],[7,6],[-5,8],[11,-4],[3,-11],[9,5],[-4,9],[10,1]]){u+=a;v+=b;d+=`L${u} ${v}`}pz.push(['trazo',d,{color:'var(--c1)',grosor:2}])
  pz.push(['linea',x+10,y-16,330,40,{color:'var(--tinta)'}],['texto',336,44,'núcleo: 15 millones de K',{ancla:'start'}],['linea',x+62,y+8,330,100,{color:'var(--tinta)'}],['texto',336,104,'zona radiativa: la luz rebota',{ancla:'start'}],['linea',x+80,y+44,330,165,{color:'var(--tinta)'}],['texto',336,169,'zona convectiva: el gas hierve',{ancla:'start'}])
  return esquema({alto:236,titulo:'Interior del Sol',piezas:pz})
})(),pie:'El núcleo ocupa un cuarto del radio y da casi toda la energía.'},
'La energía nace en el centro y tarda decenas de miles de años en salir, rebotando de átomo en átomo. Más arriba el gas hierve, como una sopa, y la sube a borbotones. Desde la superficie, la luz solo tarda **ocho minutos** en llegar a tu cara.']}],
intermedio:[
{t:'Equilibrio hidrostático',p:[
r`En cada capa, la diferencia de presión aguanta el peso:`,
{f:r`\frac{\dd P}{\dd r}=-\frac{G\,m(r)\,\rho}{r^2}`},
r`Sin resolver nada, sale una estimación: $P_c\sim\frac{GM^2}{R^4}\approx10^{15}\ud{Pa}$. El valor real, $2,5\cdot10^{16}$, es mayor porque la masa se concentra en el centro. Con el gas ideal, $T_c\sim\frac{GMm_p}{k_BR}\approx2\cdot10^7\ud{K}$: una temperatura interior obtenida con papel y lápiz.`,
r`Si la presión fallara, el Sol se hundiría en menos de una hora.`]},
{t:'Dos maneras de fusionar hidrógeno',p:[
{pasos:[
['Cadena protón-protón',r`$p+p\to{}^2\text{H}+e^++\nu_e$; luego $^2\text{H}+p\to{}^3\text{He}+\gamma$; y $2\,^3\text{He}\to{}^4\text{He}+2p$.`],
['Ciclo CNO','El carbono, el nitrógeno y el oxígeno hacen de catalizadores: captan cuatro protones y devuelven un helio.'],
['Balance',r`En los dos casos, $4\,^1\text{H}\to{}^4\text{He}$ con $26,7\ud{MeV}$.`]]},
r`El primer paso exige que un protón se vuelva neutrón mientras choca, por la fuerza **débil** ([[F15.10]]). Por eso es tan lento. La cadena pp crece como $T^4$; el CNO, como $T^{16}$ o más. En el Sol manda la primera, con un $1\ud{\%}$ de la segunda. A partir de unas $1,3$ masas solares se cambian los papeles.`]},
{t:'Cuánto vive',p:[
r`Solo se gasta el hidrógeno del centro, un $10\ud{\%}$ de la masa:`,
{f:r`t\approx\frac{0,1\cdot0,007\,Mc^2}{L}\approx10^{10}\;\text{años}\cdot\left(\frac{M}{M_\odot}\right)^{-2,5}`},
'Una estrella de diez soles vive unos 30 millones de años. Una enana roja de la décima parte, más de un billón: ninguna ha tenido tiempo de morir.']}],
carrera:[
{t:'Las cuatro ecuaciones',p:[
r`Además del equilibrio y la masa, hacen falta la energía y su transporte:`,
{f:r`\frac{\dd L}{\dd r}=4\pi r^2\rho\,\varepsilon\qquad\qquad\frac{\dd T}{\dd r}=-\frac{3\kappa\rho}{16\pi ac}\frac{L}{r^2T^3}\;\text{(radiación)}`},
r`Si el gradiente necesario supera al adiabático, $\left|\frac{\dd T}{\dd r}\right|>\left(1-\frac1\gamma\right)\frac TP\left|\frac{\dd P}{\dd r}\right|$, el gas se vuelve inestable y **hierve** (criterio de Schwarzschild). Con la ecuación de estado, la opacidad $\kappa$ y el ritmo $\varepsilon$, todo queda fijado por la masa y la composición (Vogt y Russell).`,
r`Del transporte por radiación se deduce $L\propto\frac{M^3}{\kappa}$ **sin mencionar la fusión**. La luminosidad la decide lo deprisa que escapa el calor. La fusión se ajusta para reponerlo.`]},
{t:'Teorema del virial y calor negativo',p:[
r`Para un gas no relativista en equilibrio, $2K+U=0$. La energía total es $E=\frac U2=-K$. Si pierde energía, $K$ **aumenta**: una estrella que radia sin reponer se encoge y se **calienta**. Tiene capacidad calorífica negativa, y de ahí el termostato. Sin fusión, el Sol podría vivir de contraerse un tiempo $\frac{GM^2}{RL}\approx30$ millones de años. Kelvin se lo creyó y discutió durante décadas con los geólogos, que necesitaban mucho más. Tenían razón los geólogos.`]},
{t:'El pico de Gamow',p:[
r`En el centro, $k_BT=1,35\ud{keV}$, y la barrera entre dos protones es de cientos. Fusionan los de la cola de Maxwell que además logran atravesar por túnel. El producto $e^{-E/k_BT}\,e^{-b/\sqrt E}$ tiene un pico en`,
{f:r`E_0=1,22\left(Z_1^2Z_2^2\,\mu\,T_6^2\right)^{1/3}\ud{keV}`},
r`con $\mu$ la masa reducida en $\ud{u}$ y $T_6$ en millones de kelvin: unos $6\ud{keV}$ en el Sol. El ritmo va como $T^\nu$, con $\nu=\frac{E_0}{k_BT}-\frac23\approx4$ para pp.`]},
{t:'Comprobarlo desde fuera',p:[
r`Los **neutrinos** salen sin rebotar. Se esperan $6,5\cdot10^{10}$ por centímetro cuadrado y segundo, y se miden, si se cuentan los tres tipos ([[F15.10]]). En $2020$, Borexino detectó también los del ciclo CNO. Y el Sol vibra en millones de modos, con periodos de unos cinco minutos. La **heliosismología** usa sus frecuencias para conocer la velocidad del sonido dentro con una precisión de una milésima, y sitúa la base de la zona convectiva en $0,713\,R_\odot$. Queda un desacuerdo pequeño con la abundancia de metales de la superficie, sin resolver.`]}]},
formulas:[
{n:'Equilibrio hidrostático',f:r`\frac{\dd P}{\dd r}=-\frac{Gm\rho}{r^2}`,d:'En cada capa de la estrella.'},
{n:'Virial',f:r`2K+U=0`,d:'Gas no relativista ligado por la gravedad.'},
{n:'Energía de la fusión',f:r`4\,^1\text{H}\to{}^4\text{He}+26,73\ud{MeV}`,d:r`El $0,71\ud{\%}$ de la masa.`},
{n:'Vida en la secuencia principal',f:r`t\approx10^{10}\;\text{años}\left(\frac{M}{M_\odot}\right)^{-2,5}`,d:'Estimación.'},
{n:'Tiempo de contracción',f:r`t_{KH}=\frac{GM^2}{RL}`,d:'Kelvin y Helmholtz.'},
{n:'Pico de Gamow',f:r`E_0=1,22(Z_1^2Z_2^2\mu T_6^2)^{1/3}\ud{keV}`,d:'Energía a la que más se fusiona.'}],
ejemplo:{t:'El presupuesto del Sol',p:[
r`El Sol emite $3,828\cdot10^{26}\ud{W}$ y pesa $1,989\cdot10^{30}\ud{kg}$. ¿Cuánta masa pierde por segundo? ¿Cuánto hidrógeno fusiona? ¿Cuánto durará si gasta el $10\ud{\%}$?`,
{pasos:[
['Masa perdida',r`$\frac{L}{c^2}=4,26\cdot10^9\ud{kg/s}$.`],
['Rendimiento',r`$\frac{4\cdot1,007825-4,002603}{4\cdot1,007825}=0,00712$.`],
['Hidrógeno',r`$\frac{4,26\cdot10^9}{0,00712}=5,98\cdot10^{11}\ud{kg/s}$.`],
['Reserva',r`$1,989\cdot10^{29}\ud{kg}$.`],
['Duración',r`$\frac{1,989\cdot10^{29}}{5,98\cdot10^{11}}=3,32\cdot10^{17}\ud{s}$, unos $10\,500$ millones de años.`]]}],
fin:['Las rocas más antiguas del sistema solar tienen 4570 millones de años: el Sol va por la mitad.'],
comprueba:[['3.828e26[W]/(2.99792e8[m/s])^2*1[s]/1e9',4.259,'kg'],['(4*1.00782503-4.00260325)/(4*1.00782503)',0.712,'%'],['0.1*1.989e30*0.00712/4.259e9/3.15576e7/1e9',10.54,'']]},
ejercicios:[
{nivel:'base',p:'El Sol está a 150 millones de km y la luz recorre 300 000 km por segundo. ¿Cuántos segundos tarda en llegar?',calc:'150e6/300000',r:500,u:'',pista:'Divide.',sol:r`$\frac{150\,000\,000}{300\,000}=500\ud{s}$: ocho minutos y veinte segundos.`},
{nivel:'base',p:'Al fusionar 1000 g de hidrógeno se pierde un 0,7 % de masa. ¿Cuántos gramos son?',calc:'1000*0.007',r:7,u:'',pista:'Aplica el porcentaje.',sol:r`$1000\cdot0,007=7\ud{g}$. Equivalen a unos 150 000 toneladas de TNT.`},
{nivel:'intermedio',p:'¿Cuántos millones de años vive una estrella de 5 masas solares, según la fórmula aproximada?',calc:'1e4*exp(-2.5*ln(5))',r:179,u:'',pista:r`$10\,000\cdot5^{-2,5}$.`,sol:r`$\frac{10\,000}{55,9}=179$ millones de años.`},
{nivel:'intermedio',p:'Estima la presión central del Sol como GM²/R⁴, en miles de millones de megapascales.',calc:'6.674e-11*(1.989e30)^2/(6.957e8)^4/1e15',r:1.13,u:'',pista:r`$R=6,957\cdot10^8\ud{m}$.`,sol:r`$\frac{2,640\cdot10^{50}}{2,343\cdot10^{35}}=1,13\cdot10^{15}\ud{Pa}$. Mil millones de megapascales son $10^{15}\ud{Pa}$: $1,13$.`},
{nivel:'carrera',p:'¿Cuánto podría brillar el Sol solo encogiéndose, GM²/(RL), en millones de años?',calc:'6.674e-11*(1.989e30)^2/(6.957e8*3.828e26)/3.15576e13',r:31.4,u:'',pista:'Tiempo de Kelvin y Helmholtz.',sol:r`$\frac{2,640\cdot10^{50}}{2,663\cdot10^{35}}=9,91\cdot10^{14}\ud{s}=31,4$ millones de años.`},
{nivel:'carrera',p:'¿A qué energía está el pico de Gamow para dos protones a 15,7 millones de kelvin, en keV?',calc:'1.22*exp(ln(0.504*15.7^2)/3)',r:6.09,u:'',pista:r`$\mu=0,504\ud{u}$.`,sol:r`$1,22\cdot(0,504\cdot246,5)^{1/3}=1,22\cdot4,99=6,09\ud{keV}$.`}],
errores:[
['Decir que el Sol arde','No hay combustión: no es química, es fusión nuclear.'],
['Creer que la fusión del Sol es violenta','Por metro cúbico da menos que un animal. Es el tamaño.'],
['Pensar que más masa es más vida','Es al contrario: gastan mucho más deprisa.'],
['Creer que la luminosidad la fija la fusión','La fija lo fácil que escapa la energía; la fusión se acomoda.']],
test:[
['base','¿Qué equilibra la gravedad dentro del Sol?',['La presión del gas caliente','El giro','El campo magnético'],0,'Empuja hacia fuera.'],
['base','¿De dónde sale la energía del Sol?',['De quemar gas','Del choque de asteroides','De convertir hidrógeno en helio'],2,'Un 0,7 % de la masa.'],
['base','Una estrella de mucha masa vive…',['más que el Sol','menos que el Sol','lo mismo'],1,'Gasta mucho más deprisa.'],
['intermedio','¿Por qué es tan lento el primer paso de la cadena pp?',['Porque los protones van despacio','Porque interviene la fuerza débil','Porque falta hidrógeno'],1,'Un protón tiene que volverse neutrón.'],
['intermedio','¿Qué papel tiene el carbono en el ciclo CNO?',['Es un catalizador','Es el combustible','Es la ceniza'],0,'Al final se recupera.'],
['intermedio','¿Cómo sale la energía en la capa exterior del Sol?',['Por radiación','Por conducción','Por convección'],2,'El gas hierve.'],
['carrera','Una estrella sin fuente de energía pierde calor. ¿Qué le pasa a su interior?',['Se enfría','Se calienta','Nada'],1,'Capacidad calorífica negativa.'],
['carrera','¿Qué dos factores forman el pico de Gamow?',['La cola de Maxwell y el túnel','La gravedad y la presión','La opacidad y la densidad'],0,'Uno baja con la energía y el otro sube.'],
['carrera','¿Con qué se conoce la velocidad del sonido dentro del Sol?',['Con sondas','Con neutrinos','Con sus vibraciones'],2,'Heliosismología.']],
resumen:['Una estrella es un equilibrio entre gravedad y presión.',r`Cuatro hidrógenos dan un helio y $26,7\ud{MeV}$.`,r`El Sol fusiona $600$ millones de toneladas por segundo.`,r`Vive más quien menos pesa: $t\propto M^{-2,5}$.`,'Los neutrinos y las vibraciones confirman el modelo.'],
fuentes:[LT(16,'El Sol, una potencia nuclear','16%3A_El_Sol-_Una_potencia_nuclear'),['Wikipedia · Estructura estelar',wiki('Estructura_estelar')],['Wikipedia · Nucleosíntesis estelar',wiki('Nucleos%C3%ADntesis_estelar')]]
})

ampliar('F16.04',{
minutos:50,
pregunta:'¿Cómo nace y cómo muere una estrella?',
clave:r`Nace cuando una nube fría se derrumba por su peso y el centro se calienta hasta fusionar hidrógeno. Cuando lo agota, el centro se encoge, las capas de fuera se hinchan y se vuelve gigante roja. El final depende de la masa. Las pequeñas sueltan sus capas y dejan una enana blanca. Las grandes, a partir de unas $8$ masas solares, explotan como **supernovas**.`,
objetivos:['Aplicar el criterio de Jeans.','Ordenar las etapas de una estrella como el Sol.','Explicar por qué la fusión se detiene en el hierro.','Estimar la edad de un cúmulo.'],
requiere:['F16.03','F15.01'],
abre:['F16.05','F16.06'],
matematicas:[
{t:'Quién gana al crecer',p:[
r`En una nube, la presión que sostiene crece con la masa $M$, pero la gravedad crece con $M^2$. Cuando dos cosas crecen a distinto ritmo hay un punto de cruce. Por encima de cierta masa siempre gana la gravedad.`]},
{nivel:'intermedio',t:'Potencias fraccionarias',p:[
r`$x^{3/2}=x\sqrt x$ y $x^{-1/2}=\frac{1}{\sqrt x}$. Si la temperatura se multiplica por $4$, $T^{3/2}$ se multiplica por $8$.`]}],
niveles:{
base:[
{t:'La cuna',p:[
'Entre las estrellas hay nubes inmensas de gas y polvo a diez grados sobre el cero absoluto. Mira la espada de Orión con unos prismáticos: la manchita borrosa es una de ellas, y dentro se están formando estrellas ahora mismo.',
'Un trozo de la nube empieza a caer hacia dentro. Al apretarse, se calienta. Como gira, se aplana en un disco, igual que la masa de pizza lanzada al aire. En el centro nace la estrella. Del disco saldrán los planetas. Cuando el centro pasa de diez millones de grados, prende la fusión y el derrumbe se detiene.']},
{t:'La vida del Sol',p:[
{pasos:[
['Ahora','Quema hidrógeno en el centro. Va por la mitad: le quedan unos 5000 millones de años.'],
['Gigante roja','Se acaba el hidrógeno del centro. Se hincha más de cien veces y se traga Mercurio, Venus y puede que la Tierra.'],
['Segunda oportunidad','Fusiona helio y fabrica carbono y oxígeno durante unos cien millones de años.'],
['Despedida','Suelta las capas de fuera: una nebulosa planetaria, que no tiene nada que ver con planetas.'],
['Brasa','Queda una enana blanca del tamaño de la Tierra, que se enfría para siempre.']]},
'Mucho antes, dentro de unos mil millones de años, el Sol brillará un 10 % más y los océanos de la Tierra tendrán problemas.']},
{t:'Las grandes acaban a lo grande',p:[
{figura:(()=>{
  // Capas de cebolla de una estrella masiva antes de la supernova. Sin escala.
  const x=140,y=120,C=[[108,'hidrógeno','var(--c1)'],[90,'helio','var(--c3)'],[72,'carbono','var(--c2)'],[56,'neón','var(--c1)'],[42,'oxígeno','var(--c3)'],[28,'silicio','var(--c2)']],pz=[]
  C.forEach(([R,n,c],i)=>{pz.push(['circulo',x,y,R,{color:c}]);const a=(62-i*24)*Math.PI/180,q=x+(R-7)*Math.cos(a),w=y-(R-7)*Math.sin(a),h=28+i*31;pz.push(['linea',q,w,300,h-5,{color:'var(--gris)'}],['texto',308,h,n,{ancla:'start'}])})
  pz.push(['circulo',x,y,14,{color:'var(--tinta)',relleno:'var(--tinta)'}],['linea',x+10,y+9,300,209,{color:'var(--gris)'}],['texto',308,214,'hierro: aquí se acaba',{ancla:'start'}])
  return esquema({alto:240,titulo:'Capas de una estrella masiva',piezas:pz})
})(),pie:'Cada capa quema lo que deja la de encima. El dibujo no está a escala.'},
'Una estrella de veinte soles vive solo unos diez millones de años y va quemando cada vez cosas más pesadas: helio, carbono, neón, oxígeno, silicio. El último paso dura **días** y deja hierro. Con el hierro no se saca energía. El centro se hunde en menos de un segundo, rebota y la estrella revienta.',
'El oxígeno que respiras, el calcio de tus huesos y el hierro de tu sangre se hicieron en estrellas que ya no existen.']}],
intermedio:[
{t:'El criterio de Jeans',p:[
r`Una nube de temperatura $T$ y densidad $\rho$ se derrumba si su masa supera la **masa de Jeans**:`,
{f:r`M_J=\left(\frac{5k_BT}{G\mu m_H}\right)^{3/2}\left(\frac{3}{4\pi\rho}\right)^{1/2}`},
r`Con $T=10\ud{K}$ y diez mil moléculas por centímetro cúbico son unas pocas masas solares. **Frío y denso** favorece el nacimiento. Mientras el gas puede irradiar el calor, $T$ no sube, $\rho$ aumenta y $M_J$ baja: la nube se **parte** en trozos. Por eso las estrellas nacen en grupos.`,
r`La caída dura $t_{ff}=\sqrt{\frac{3\pi}{32G\rho}}$, unos cientos de miles de años. En la práctica, la turbulencia y los campos magnéticos lo retrasan mucho.`]},
{t:'Cuántas de cada masa',p:[
r`Nacen muchas pequeñas y pocas grandes: $\frac{\dd N}{\dd M}\propto M^{-2,35}$ por encima de media masa solar (Salpeter). Por debajo de $0,08\,M_\odot$ nunca se prende el hidrógeno: son las **enanas marrones**. Por arriba hay muy pocas de más de $150$.`]},
{t:'El reloj de un cúmulo',p:[
'Las estrellas de un cúmulo nacen a la vez. Con el tiempo se van de la secuencia principal, empezando por las más masivas. El punto en que la banda se corta, el **punto de giro**, da la edad: si ya faltan las de más de dos soles, el cúmulo tiene unos 1800 millones de años. Los cúmulos globulares salen de unos 12 000 o 13 000 millones.']}],
carrera:[
{t:'Hincharse al quedarse sin combustible',p:[
r`Al agotarse el hidrógeno, el núcleo de helio es inerte y se contrae. La fusión sigue en una **capa** que lo rodea, más caliente que antes, y la luminosidad sube. La envoltura se expande y se enfría, hasta que la opacidad del $\text{H}^-$ impone un límite por la derecha del diagrama: la línea de **Hayashi**, unos $3000$ a $4000\ud{K}$. Más allá no hay equilibrio posible. Entonces sube casi en vertical, toda convectiva.`,
r`En estrellas de menos de unas $2\,M_\odot$, el núcleo de helio está **degenerado**: lo sostienen los electrones, y su presión no depende de la temperatura. Cuando llega a $10^8\ud{K}$ no hay termostato, y se desata el **flash del helio**, que da por unos segundos tanta potencia como una galaxia. No se ve: se gasta en deshacer la degeneración.`]},
{t:'El triple alfa',p:[
{f:r`3\,^4\text{He}\to{}^{12}\text{C}+7,27\ud{MeV}\qquad\qquad\varepsilon\propto\rho^2T^{40}`},
r`No existe ningún núcleo estable de masa $5$ ni $8$. El $^8\text{Be}$ dura $10^{-16}\ud{s}$, y en ese tiempo debe llegar una tercera alfa. Fred Hoyle calculó en $1953$ que no habría carbono suficiente salvo que el $^{12}\text{C}$ tuviera un nivel excitado hacia $7,65\ud{MeV}$. Lo buscaron y estaba. Después, parte del carbono atrapa otra alfa y pasa a oxígeno. El ritmo de esa reacción es aún una de las grandes incertidumbres de la astrofísica.`]},
{t:'El colapso',p:[
r`El hierro y el níquel tienen los núcleos más ligados ([[F15.01]]), y fusionarlos **cuesta** energía. Cuando el núcleo de hierro pasa de unas $1,4\,M_\odot$, los fotones rompen núcleos y los protones capturan electrones, $p+e^-\to n+\nu_e$: dos golpes a la presión. Cae a una cuarta parte de la velocidad de la luz hasta alcanzar la densidad nuclear, y rebota.`,
{tabla:{cab:['En qué se va','Energía (J)'],filas:[['Neutrinos','3·10⁴⁶, el 99 %'],['Movimiento de los restos','10⁴⁴, el 1 %'],['Luz','10⁴², el 0,01 %']]}},
r`La onda de choque se atasca, y se cree que la reanima el $1\ud{\%}$ de los neutrinos que se absorbe detrás de ella. El 23 de febrero de $1987$ llegaron unas dos docenas de neutrinos de la SN 1987A, horas antes que la luz.`]},
{t:'Más allá del hierro',p:[
r`Los elementos pesados se hacen capturando neutrones. Despacio (proceso **s**), en gigantes: la captura espera a las desintegraciones beta, y termina en el bismuto. Deprisa (proceso **r**), con muchísimos neutrones: así salen oro, platino y uranio. En $2017$ se vio hacerlo a dos estrellas de neutrones al chocar. Queda por saber qué parte ponen ciertas supernovas raras.`]}]},
formulas:[
{n:'Masa de Jeans',f:r`M_J=\left(\frac{5k_BT}{G\mu m_H}\right)^{3/2}\left(\frac{3}{4\pi\rho}\right)^{1/2}`,d:r`$\mu\approx2,33$ en gas molecular.`},
{n:'Caída libre',f:r`t_{ff}=\sqrt{\frac{3\pi}{32G\rho}}`,d:'Solo depende de la densidad.'},
{n:'Función de masas',f:r`\frac{\dd N}{\dd M}\propto M^{-2,35}`,d:'Salpeter.'},
{n:'Edad de un cúmulo',f:r`t\approx10^{10}\;\text{años}\left(\frac{M_{giro}}{M_\odot}\right)^{-2,5}`,d:'Masa del punto de giro.'},
{n:'Triple alfa',f:r`3\,^4\text{He}\to{}^{12}\text{C}+7,27\ud{MeV}`,d:r`Hacia $10^8\ud{K}$.`}],
ejemplo:{t:'Una nube que se derrumba',p:[
r`Una nube tiene $10\ud{K}$ y $10^{10}$ moléculas por metro cúbico, con $\mu=2,33$. ¿Qué masa hace falta para que se derrumbe y cuánto tarda?`,
{pasos:[
['Densidad',r`$10^{10}\cdot2,33\cdot1,674\cdot10^{-27}=3,90\cdot10^{-17}\ud{kg/m^3}$.`],
['Primer factor',r`$\frac{5\cdot1,381\cdot10^{-23}\cdot10}{6,674\cdot10^{-11}\cdot3,90\cdot10^{-27}}=2,65\cdot10^{15}$, y elevado a $\frac32$, $1,37\cdot10^{23}$.`],
['Segundo factor',r`$\sqrt{\frac{3}{4\pi\cdot3,90\cdot10^{-17}}}=7,82\cdot10^7$.`],
['Masa',r`$1,07\cdot10^{31}\ud{kg}=5,4\,M_\odot$.`],
['Caída',r`$\sqrt{\frac{3\pi}{32\cdot6,674\cdot10^{-11}\cdot3,90\cdot10^{-17}}}=1,06\cdot10^{13}\ud{s}$, $337\,000$ años.`]]}],
fin:['Esa densidad sería un vacío excelente en un laboratorio: el aire tiene más de dos mil billones de veces más moléculas.'],
comprueba:[['exp(1.5*ln(5*1.381e-23*10/(6.674e-11*2.33*1.674e-27)))*sqrt(3/(4*pi*3.90e-17))/1.989e30',5.38,''],['sqrt(3*pi/(32*6.674e-11*3.90e-17))/3.15576e7/1000',337,'']]},
ejercicios:[
{nivel:'base',p:'Una estrella vive 10 millones de años y el Sol 10 000 millones. ¿Cuántas vidas de esa estrella caben en la del Sol?',calc:'10000/10',r:1000,u:'',pista:'Divide.',sol:r`$\frac{10\,000}{10}=1000$.`},
{nivel:'base',p:'Si el Sol se hincha 200 veces, con un radio actual de 0,7 millones de km, ¿cuántos millones de km tendrá?',calc:'200*0.7',r:140,u:'',pista:'Multiplica. La Tierra está a 150.',sol:r`$200\cdot0,7=140$ millones de km, casi hasta la Tierra.`},
{nivel:'intermedio',p:'En un cúmulo faltan las estrellas de más de 3 masas solares. ¿Cuántos millones de años tiene?',calc:'1e4*exp(-2.5*ln(3))',r:641.5,u:'',pista:r`$10\,000\cdot3^{-2,5}$.`,sol:r`$\frac{10\,000}{15,59}=641,5$ millones de años, como las Híades.`},
{nivel:'intermedio',p:'¿Cuánto se multiplica la masa de Jeans si la temperatura pasa de 10 a 40 K con la misma densidad?',calc:'4*sqrt(4)',r:8,u:'',pista:r`$T^{3/2}$.`,sol:r`$4^{3/2}=8$.`},
{nivel:'carrera',p:'Con la ley de Salpeter, ¿cuántas veces más estrellas nacen por intervalo de masa de 1 sol que de 10 soles?',calc:'exp(2.35*ln(10))',r:224,u:'',pista:r`$10^{2,35}$.`,sol:r`$10^{2,35}=224$.`},
{nivel:'carrera',p:'La masa de un helio-4 es 4,002603 u. ¿Cuántos MeV libera formar un carbono-12 a partir de tres?',calc:'(3*4.0026033-12)*931.494',r:7.27,u:'',pista:r`$931,494\ud{MeV}$ por unidad de masa.`,sol:r`$(12,00781-12)\cdot931,494=7,27\ud{MeV}$.`}],
errores:[
['Creer que el Sol explotará como supernova','Le falta masa. Acabará en enana blanca, sin explosión.'],
['Pensar que las nebulosas planetarias tienen que ver con planetas','Por un telescopio pequeño parecían discos como los de los planetas.'],
['Creer que una estrella grande vive más','Mucho menos.'],
['Decir que todos los elementos se hicieron en el Big Bang','Solo hidrógeno, helio y un poco de litio. El resto, en estrellas.']],
test:[
['base','¿De qué nacen las estrellas?',['De nubes frías de gas y polvo','De planetas grandes','De agujeros negros'],0,'Se derrumban por su peso.'],
['base','¿En qué acabará el Sol?',['En una supernova','En una enana blanca','En un agujero negro'],1,'Tras ser gigante roja.'],
['base','¿Dónde se hizo el hierro de tu sangre?',['En la Tierra','En el Sol','En estrellas ya muertas'],2,'El Sol ya lo heredó.'],
['intermedio','¿Qué nubes se derrumban mejor?',['Las frías y densas','Las calientes y densas','Las frías y tenues'],0,'Baja la masa de Jeans.'],
['intermedio','¿Cómo se sabe la edad de un cúmulo?',['Contando sus estrellas','Por su distancia','Por la masa de las que ya se han ido de la secuencia principal'],2,'Punto de giro.'],
['intermedio','¿Por qué se detiene la fusión en el hierro?',['Porque es magnético','Porque fusionarlo cuesta energía','Porque se acaba el hidrógeno'],1,'Sus núcleos son los más ligados.'],
['carrera','¿Por qué hay un flash del helio?',['Porque la presión degenerada no depende de la temperatura','Porque entra hidrógeno frío','Porque gira deprisa'],0,'Sin termostato.'],
['carrera','En una supernova de colapso, ¿qué se lleva casi toda la energía?',['La luz','Los restos','Los neutrinos'],2,'El 99 %.'],
['carrera','¿Qué proceso fabrica el oro?',['La cadena pp','La captura rápida de neutrones','El triple alfa'],1,'Proceso r.']],
resumen:['Una nube se derrumba si supera la masa de Jeans.','Agotado el hidrógeno del centro, la estrella se hincha.','Menos de unas 8 masas solares: enana blanca. Más: supernova.','El hierro es el final: ya no da energía.','El punto de giro da la edad de un cúmulo.'],
fuentes:[LT(21,'El nacimiento de las estrellas','21%3A_El_nacimiento_de_las_estrellas_y_el_descubrimiento_de_planetas_fuera_del_Sistema_Solar'),LT(22,'Estrellas de la adolescencia a la vejez','22%3A_Estrellas_de_la_Adolescencia_a_la_Vejez'),['Wikipedia · Evolución estelar',wiki('Evoluci%C3%B3n_estelar')],['Wikipedia · Formación estelar',wiki('Formaci%C3%B3n_estelar')]]
})

ampliar('F16.05',{
minutos:55,
pregunta:'¿Qué queda cuando una estrella se apaga?',
clave:r`Depende de lo que pese el cadáver. Si pesa menos de $1,4$ soles, una **enana blanca**, del tamaño de la Tierra, sostenida por electrones. Hasta algo más de $2$, una **estrella de neutrones**, del tamaño de una ciudad. Por encima nada la aguanta, y se forma un **agujero negro**, del que ni la luz sale.`,
objetivos:['Explicar qué sostiene a cada resto estelar.','Aplicar el límite de Chandrasekhar.','Calcular el radio de un agujero negro.','Interpretar una señal de ondas gravitatorias.'],
requiere:['F16.04','F14.05','F12.10'],
abre:['F16.07','F16.08'],
matematicas:[
{t:'Al encoger, todo se dispara',p:[
r`Si una esfera reduce su radio mil veces, su volumen baja mil millones de veces. Si gira, da vueltas un millón de veces más rápido, como la patinadora que cierra los brazos ([[F03.07]]).`]},
{nivel:'intermedio',t:'El índice de un politropo',p:[
r`Si la presión cumple $P=K\rho^\gamma$, el equilibrio pide $\rho^\gamma\sim\frac{GM^2}{R^4}$ con $\rho\sim\frac{M}{R^3}$. Comparando potencias de $R$: con $\gamma=\frac43$, el radio **desaparece** de la ecuación y queda una sola masa posible.`]}],
niveles:{
base:[
{t:'Tres cadáveres',p:[
{tabla:{cab:['','Enana blanca','Estrella de neutrones','Agujero negro'],filas:[['Masa típica (soles)','0,6','1,4','10'],['Tamaño','Como la Tierra','Como Madrid','60 km de ancho'],['Una cucharadita','5 toneladas','Mil millones de toneladas','No hay materia que coger'],['Lo sostiene','Electrones apretados','Neutrones apretados','Nada']]}},
'Los electrones no soportan estar todos en el mismo sitio: es el principio de exclusión. Aunque la estrella se enfríe del todo, ese rechazo sigue ahí. Por eso una enana blanca no se derrumba.']},
{t:'Faros en el cielo',p:[
'En 1967, Jocelyn Bell, estudiante de doctorado, vio en sus gráficas un pulso de radio cada 1,337 segundos, puntual como un reloj. En broma lo llamaron LGM, hombrecillos verdes. Era una estrella de neutrones girando, con un haz que barre el cielo como un faro: un **púlsar**. El Nobel se lo dieron a su director.',
'El más rápido da 716 vueltas por segundo. Más que una batidora, y pesa como el Sol.']},
{t:'El pozo sin fondo',p:[
{figura:(()=>{
  // Tamaños comparados: Tierra, enana blanca, estrella de neutrones y agujero negro, en dos escalas.
  const pz=[['circulo',90,95,62,{color:'var(--c1)'}],['texto',90,100,'Tierra'],['circulo',235,95,56,{color:'var(--c2)'}],['texto',235,91,'enana'],['texto',235,108,'blanca'],['linea',318,15,318,185,{color:'var(--gris)',raya:true}],['circulo',385,95,24,{color:'var(--c3)'}],['texto',385,142,'estrella de'],['texto',385,158,'neutrones'],['circulo',490,95,59,{color:'var(--tinta)',relleno:'var(--tinta)'}],['texto',490,92,'agujero negro',{color:'var(--papel)'}],['texto',490,109,'10 soles',{color:'var(--papel)'}],['texto',160,195,'12 700 km de ancho'],['texto',440,195,'60 km de ancho']]
  return esquema({alto:206,titulo:'Tamaños de los restos estelares',piezas:pz})
})(),pie:'Hay dos escalas: lo de la derecha está ampliado unas 200 veces respecto a lo de la izquierda.'},
'Para escapar de la Tierra hay que salir a 11 km/s. Si la aplastaras hasta el tamaño de una canica, haría falta ir más deprisa que la luz, y eso es imposible. Esa frontera se llama **horizonte**.',
'Un agujero negro **no aspira**. Si el Sol se convirtiera en uno, la Tierra seguiría en su órbita, a oscuras. El peligro está cerca: allí tus pies pesarían mucho más que tu cabeza y te estirarías como un espagueti.']}],
intermedio:[
{t:'Enanas blancas',p:[
r`Las sostiene la presión de un gas de Fermi ([[F14.05]]): $P\propto\rho^{5/3}$. De ahí sale algo raro: $R\propto M^{-1/3}$. **Cuanto más pesa, más pequeña es**. Al apretarse, los electrones se acercan a la velocidad de la luz y la presión pasa a $\rho^{4/3}$, que ya no puede con la gravedad. Hay una masa máxima, el límite de **Chandrasekhar**, $1,44\,M_\odot$.`,
'Si una enana blanca recibe materia de una compañera o se funde con otra, su carbono puede prender de golpe y destruirla entera: es una supernova de **tipo Ia**. Su brillo es parecido siempre y se corrige por lo deprisa que se apaga, así que sirve para medir distancias.']},
{t:'Estrellas de neutrones',p:[
r`Unas $1,4$ masas solares en $12\ud{km}$ de radio, con más densidad que un núcleo atómico. Al conservar el momento angular giran deprisa, y su campo magnético llega a $10^8\ud{T}$ (en los **magnetares**, $10^{11}$). Un púlsar se frena porque radia: con su periodo $P$ y su ritmo de frenado $\dot P$ se estima la edad, $\tau=\frac{P}{2\dot P}$. La más pesada conocida ronda $2,1$ masas solares.`]},
{t:'Agujeros negros',p:[
{f:r`r_s=\frac{2GM}{c^2}\approx3\ud{km}\cdot\frac{M}{M_\odot}`},
{lista:['**Estelares**: de unas 5 a más de 100 masas solares. Se ven si devoran a una compañera: el disco se calienta a millones de grados y emite rayos X.','**Supermasivos**: de millones a miles de millones. Hay uno en el centro de casi todas las galaxias grandes. El nuestro, Sagitario A*, tiene 4,3 millones.']},
r`El disco convierte en energía alrededor de un $10\ud{\%}$ de la masa que cae, quince veces más que la fusión. En $2019$ el Telescopio del Horizonte de Sucesos publicó la primera imagen de la sombra de uno, el de M87, y en $2022$, la del nuestro.`]}],
carrera:[
{t:'De dónde sale el límite de Chandrasekhar',p:[
r`Con $N$ nucleones en un radio $R$, cada electrón ultrarrelativista tiene una energía $\sim\frac{\hbar cN^{1/3}}{R}$, y la gravitatoria por nucleón es $\sim\frac{GNm_p^2}{R}$. Las dos van como $\frac1R$: si la segunda gana, gana a cualquier radio. El empate da`,
{f:r`N_{\text{máx}}\sim\left(\frac{\hbar c}{Gm_p^2}\right)^{3/2}\approx2\cdot10^{57}\qquad\qquad M_{Ch}=\frac{5,83}{\mu_e^2}\,M_\odot`},
r`Solo aparecen constantes fundamentales: la masa de las estrellas está escrita en $\hbar$, $c$, $G$ y $m_p$. Con $\mu_e=2$ (dos nucleones por electrón) sale $1,46$, y las correcciones la bajan un poco.`,
r`Para neutrones, el límite (**Tolman, Oppenheimer y Volkoff**) depende de cómo se comporta la materia nuclear comprimida, que no se conoce del todo: entre $2,1$ y $2,4\,M_\odot$. En relatividad la presión también pesa, así que empujar más acaba por empeorar las cosas.`]},
{t:'Geometría del agujero negro',p:[
r`En la métrica de Schwarzschild ([[F12.09]]) hay tres radios que importan:`,
{tabla:{cab:['Radio','Qué ocurre'],filas:[['r = 1 rₛ','Horizonte: dentro, todas las trayectorias van hacia el centro'],['r = 1,5 rₛ','Órbita de la luz, inestable: define la sombra'],['r = 3 rₛ','Última órbita circular estable: borde interno del disco']]}},
r`Visto desde lejos, un objeto que cae se frena, se enrojece y se apaga en el horizonte. Para quien cae no pasa nada especial al cruzarlo, si el agujero es grande: la marea va como $\frac{GMh}{r^3}\propto\frac{1}{M^2}$ en el horizonte. Un agujero real gira (**Kerr**), arrastra el espacio consigo, y su última órbita estable puede acercarse al horizonte. Eso sube el rendimiento del $5,7\ud{\%}$ hasta el $42\ud{\%}$ como máximo.`]},
{t:'Temperatura y entropía',p:[
{f:r`T_H=\frac{\hbar c^3}{8\pi GMk_B}\approx6,2\cdot10^{-8}\ud{K}\cdot\frac{M_\odot}{M}\qquad\qquad S=\frac{k_Bc^3A}{4G\hbar}`},
'Hawking dedujo en 1974 que un agujero negro radia como un cuerpo negro. Los estelares están mucho más fríos que el fondo de microondas y hoy crecen en vez de evaporarse. Nadie ha observado esa radiación. La entropía va con el **área**, no con el volumen, y qué ocurre con la información que cae es una cuestión abierta.']},
{t:'Ondas gravitatorias',p:[
r`El 14 de septiembre de $2015$, LIGO registró la fusión de dos agujeros negros de unas $36$ y $29$ masas solares. Quedó uno de $62$: **tres soles** se fueron en ondas en una fracción de segundo. El ritmo al que sube la frecuencia da la **masa de chirrido**:`,
{f:r`\mathcal M=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}\qquad\qquad\dot f=\frac{96}{5}\pi^{8/3}\left(\frac{G\mathcal M}{c^3}\right)^{5/3}f^{11/3}`},
r`Como la amplitud depende de $\mathcal M$ y de la distancia, la señal da la **distancia** directamente: una sirena estándar, sin escalera. En agosto de $2017$, la fusión de dos estrellas de neutrones se vio en ondas y, $1,7$ segundos después, en rayos gamma. Eso obliga a que las ondas gravitatorias viajen a la velocidad de la luz con una parte en $10^{15}$.`]}]},
formulas:[
{n:'Límite de Chandrasekhar',f:r`M_{Ch}=\frac{5,83}{\mu_e^2}\,M_\odot`,d:r`$\mu_e$, nucleones por electrón.`},
{n:'Radio de Schwarzschild',f:r`r_s=\frac{2GM}{c^2}`,d:'Tres kilómetros por cada masa solar.'},
{n:'Edad de un púlsar',f:r`\tau=\frac{P}{2\dot P}`,d:'Frenado por radiación de dipolo magnético.'},
{n:'Temperatura de Hawking',f:r`T_H=\frac{\hbar c^3}{8\pi GMk_B}`,d:'Menor cuanto más masa.'},
{n:'Masa de chirrido',f:r`\mathcal M=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}`,d:'Lo que mejor mide LIGO.'}],
ejemplo:{t:'El púlsar del Cangrejo',p:[
r`La nebulosa del Cangrejo viene de una supernova que anotaron los astrónomos chinos en $1054$. Su púlsar gira cada $33,4\ud{ms}$ y el periodo crece $4,21\cdot10^{-13}$ segundos por segundo. Con momento de inercia $10^{38}\ud{kg\,m^2}$, ¿qué edad aparenta y cuánta potencia pierde?`,
{pasos:[
['Edad',r`$\frac{0,0334}{2\cdot4,21\cdot10^{-13}}=3,97\cdot10^{10}\ud{s}$.`],
['En años',r`$1257$ años. La real es de unos $970$.`],
['Energía de giro',r`$\frac12I\omega^2=\frac{2\pi^2I}{P^2}$.`],
['Su derivada',r`$\dot E=\frac{4\pi^2I\dot P}{P^3}$.`],
['Potencia',r`$\frac{4\pi^2\cdot10^{38}\cdot4,21\cdot10^{-13}}{3,726\cdot10^{-5}}=4,46\cdot10^{31}\ud{W}$.`]]}],
fin:['Son unas 117 000 veces la potencia del Sol, y coincide con lo que brilla la nebulosa entera. Así se supo que la alimenta el frenado de la estrella. La edad no cuadra del todo porque el frenado real no es exactamente el de un dipolo.'],
comprueba:[['0.0334/(2*4.21e-13)/3.15576e7',1257,''],['4*pi^2*1e38[kg*m^2]*4.21e-13/(0.0334[s])^3/1e31',4.46,'W'],['4*pi^2*1e38*4.21e-13/0.0334^3/3.828e26',116500,'']]},
ejercicios:[
{nivel:'base',p:'Cada masa solar da 3 km de radio de horizonte. ¿Qué radio tiene un agujero negro de 20 soles?',calc:'20*3[km]',r:60,u:'km',pista:'Multiplica.',sol:r`$20\cdot3=60\ud{km}$.`},
{nivel:'base',p:'Un púlsar gira cada 0,02 s. ¿Cuántas vueltas da por segundo?',calc:'1/0.02[s]',r:50,u:'Hz',pista:'Uno entre el periodo.',sol:r`$\frac{1}{0,02}=50$ por segundo.`},
{nivel:'intermedio',p:'¿A qué radio habría que comprimir la Tierra (5,972·10²⁴ kg) para hacerla agujero negro?',calc:'2*6.674e-11[N*m^2/kg^2]*5.972e24[kg]/(2.99792e8[m/s])^2',r:8.87,u:'mm',pista:r`$\frac{2GM}{c^2}$.`,sol:r`$\frac{7,971\cdot10^{14}}{8,988\cdot10^{16}}=8,87\cdot10^{-3}\ud{m}=8,87\ud{mm}$.`},
{nivel:'intermedio',p:'El Sol gira en 25 días. Si se encogiera de 696 000 km a 12 km sin perder masa ni momento angular, ¿qué periodo tendría?',calc:'25*86400[s]*(12/696000)^2',r:0.642,u:'ms',pista:r`$P\propto R^2$.`,sol:r`$2,16\cdot10^6\cdot2,973\cdot10^{-10}=6,42\cdot10^{-4}\ud{s}=0,642\ud{ms}$.`},
{nivel:'carrera',p:'¿Qué masa de chirrido, en soles, tienen dos agujeros negros de 36 y 29 masas solares?',calc:'exp(0.6*ln(36*29))/exp(0.2*ln(65))',r:28.1,u:'',pista:'Aplica la fórmula.',sol:r`$\frac{1044^{0,6}}{65^{0,2}}=\frac{64,73}{2,305}=28,1$.`},
{nivel:'carrera',p:'¿Qué temperatura de Hawking tiene un agujero negro de 10 masas solares, en nanokelvin?',calc:'1.0546e-34*(2.99792e8)^3/(8*pi*6.674e-11*1.989e31*1.38065e-23)*1e9',r:6.17,u:'',pista:r`$\frac{\hbar c^3}{8\pi GMk_B}$.`,sol:r`$\frac{2,842\cdot10^{-9}}{0,4606}=6,17\cdot10^{-9}\ud{K}$, es decir, $6,17$ nanokelvin.`}],
errores:[
['Creer que un agujero negro aspira todo','A distancia atrae como cualquier cuerpo de su masa.'],
['Pensar que una enana blanca sigue fusionando','Brilla por el calor que le queda.'],
['Imaginar que los restos más pesados son más grandes','Enanas blancas y estrellas de neutrones encogen al ganar masa.'],
['Creer que el horizonte es una superficie sólida','Es un límite sin retorno. Allí no hay nada que tocar.']],
test:[
['base','¿Qué es un púlsar?',['Una estrella de neutrones que gira','Una estrella que late','Un planeta con radio'],0,'Como un faro.'],
['base','Si el Sol fuera un agujero negro de igual masa, la Tierra…',['caería en él','saldría disparada','seguiría en su órbita'],2,'La gravedad allí sería la misma.'],
['base','¿Qué sostiene a una enana blanca?',['La fusión','El rechazo entre electrones apretados','El giro'],1,'Principio de exclusión.'],
['intermedio','Una enana blanca gana masa. Su radio…',['disminuye','aumenta','no cambia'],0,r`$R\propto M^{-1/3}$.`],
['intermedio','¿Qué le pasa a una enana blanca de carbono al acercarse a 1,4 soles?',['Se vuelve gigante','Puede explotar como supernova Ia','Se enfría'],1,'Queda destruida.'],
['intermedio','¿Cómo se detecta un agujero negro estelar?',['Por su luz visible propia','Por su color negro','Por los rayos X del disco que lo rodea'],2,'O por ondas gravitatorias.'],
['carrera','¿Por qué hay una masa máxima para la materia degenerada?',['Porque al ser relativista la presión crece más despacio','Porque los electrones se acaban','Porque se enfría'],0,'El radio desaparece del equilibrio.'],
['carrera','¿Qué se mide directamente con una fusión en ondas gravitatorias?',['La temperatura','La distancia','La composición'],1,'Sirena estándar.'],
['carrera','En el horizonte, la marea sobre un cuerpo es…',['igual siempre','mayor cuanto más masa','menor en los agujeros negros más masivos'],2,r`$\propto\frac{1}{M^2}$.`]],
resumen:['Electrones, neutrones o nada: según la masa.',r`Una enana blanca no pasa de $1,44\,M_\odot$.`,'Los púlsares son estrellas de neutrones que giran y se frenan.',r`$r_s=\frac{2GM}{c^2}$: $3\ud{km}$ por masa solar.`,'Las ondas gravitatorias pesan y sitúan las fusiones.'],
fuentes:[LT(23,'La muerte de las estrellas','23%3A_La_muerte_de_las_estrellas'),LT(24,'Agujeros negros y espacio-tiempo curvo','24%3A_Agujeros_negros_y_espacio-tiempo_curvo'),['Wikipedia · Límite de Chandrasekhar',wiki('L%C3%ADmite_de_Chandrasekhar')],['Wikipedia · Estrella de neutrones',wiki('Estrella_de_neutrones')],['Wikipedia · Agujero negro',wiki('Agujero_negro')]]
})

ampliar('F16.06',{
minutos:50,
pregunta:'¿Cómo se encuentra un planeta que no se ve?',
clave:r`Por lo que le hace a su estrella. Si pasa por delante, le tapa un poquito de luz: es el **tránsito**, y dice su tamaño. Si tira de ella, la estrella se balancea y su luz cambia de color: es la **velocidad radial**, y dice su masa. Con las dos se sabe si es roca o gas. Ya hay más de $6000$ planetas confirmados fuera del sistema solar.`,
objetivos:['Explicar la estructura del sistema solar.','Calcular el radio de un planeta con un tránsito.','Calcular su masa con la velocidad radial.','Estimar la temperatura de equilibrio y la zona habitable.'],
requiere:['F16.02','F03.10','F09.10'],
abre:['F16.07'],
matematicas:[
{t:'Áreas de discos',p:[
r`El disco de un planeta tapa $\pi R_p^2$ de los $\pi R_\star^2$ de la estrella. La fracción es $\left(\frac{R_p}{R_\star}\right)^2$: un planeta diez veces más estrecho tapa la centésima parte.`]},
{nivel:'intermedio',t:'Dar y recibir',p:[
r`Un planeta **recibe** luz por su sección, $\pi R^2$, y **emite** calor por toda la superficie, $4\pi R^2$. De ahí sale un factor $4$.`]}],
niveles:{
base:[
{t:'Nuestro vecindario',p:[
'El Sol tiene el 99,86 % de la masa del sistema solar. Lo demás son migas, y Júpiter es más de la mitad de ellas.',
{tabla:{cab:['','Cuáles','Cómo son'],filas:[['Rocosos','Mercurio, Venus, Tierra, Marte','Pequeños y densos, cerca del Sol'],['Gigantes de gas','Júpiter y Saturno','Hidrógeno y helio'],['Gigantes de hielo','Urano y Neptuno','Agua, amoniaco y metano'],['Lo que sobró','Asteroides, cometas, Plutón','Restos de la obra']]}},
'¿Por qué ese orden? Cerca del Sol recién nacido hacía demasiado calor para el hielo, y solo quedó roca. Más lejos el hielo aguantaba, había mucho más material y los planetas crecieron tanto que atraparon gas.',
'Si el Sol fuera una pelota de baloncesto, la Tierra sería un grano de pimienta a 26 metros. La estrella más cercana, otra pelota a 7000 kilómetros.']},
{t:'Una mosca delante de un faro',p:[
'Un planeta lejano se pierde en el resplandor de su estrella. Como una mosca junto a un faro. Pero si pasa por delante, el faro brilla un poco menos.',
{figura:(()=>{
  // Tránsito: el planeta cruza el disco y la curva de luz baja.
  const pz=[['circulo',280,68,54,{color:'var(--c2)',relleno:'var(--c2)'}]]
  for(const x of [150,280,410])pz.push(['circulo',x,80,9,{color:'var(--tinta)',relleno:'var(--tinta)'}])
  pz.push(['flecha',165,80,212,80],['trazo','M40 160L222 160C228 160 232 198 240 199Q280 205 320 199C328 198 332 160 338 160L520 160',{color:'var(--c1)',grosor:3}],['linea',280,92,280,200,{color:'var(--gris)',raya:true}],['texto',60,150,'brillo',{ancla:'start'}],['texto',515,225,'tiempo',{ancla:'end'}],['flecha',470,207,515,207])
  return esquema({alto:235,titulo:'Tránsito de un planeta',piezas:pz})
})(),pie:'Cuando el planeta cruza, el brillo baja. Lo que baja dice el tamaño; cada cuánto se repite, el año del planeta.'},
'Júpiter taparía un 1 % del Sol; la Tierra, una diezmilésima. El telescopio Kepler medía esas caídas mirando 150 000 estrellas a la vez.']},
{t:'El vaivén',p:[
'Un planeta no gira alrededor de una estrella quieta. Los dos dan vueltas alrededor de un punto común, como un padre que hace girar a su hijo de las manos y se echa atrás. Júpiter mueve al Sol a 12 metros por segundo, la velocidad de un ciclista. La Tierra, a 9 centímetros por segundo.',
'Así encontraron Mayor y Queloz en 1995 el primer planeta en torno a una estrella como el Sol. Fue un susto: un gigante como Júpiter con un año de **cuatro días**.']},
{t:'Ni frío ni calor',p:[
'La **zona habitable** es la franja donde un planeta con atmósfera puede tener agua líquida. No quiere decir que haya vida, ni siquiera agua. Venus está en el borde de la nuestra y su suelo está a 465 °C.']}],
intermedio:[
{t:'Tránsito',p:[
{f:r`\delta=\left(\frac{R_p}{R_\star}\right)^2\qquad\qquad p=\frac{R_\star}{a}`},
r`$\delta$ es la profundidad y $p$, la probabilidad de que la órbita esté bien orientada: para una Tierra, $0,5\ud{\%}$. Por cada planeta que se ve transitar hay doscientos como él que no. El periodo da $a$ con la ley de Kepler, $a^3=M_\star P^2$.`]},
{t:'Velocidad radial',p:[
{f:r`K=28,4\ud{m/s}\cdot\frac{m_p\sen i}{M_J}\left(\frac{P}{1\;\text{año}}\right)^{-1/3}\left(\frac{M_\star}{M_\odot}\right)^{-2/3}`},
r`Solo da una masa **mínima**, porque no se sabe la inclinación $i$. Si además hay tránsito, $i\approx90\ud{°}$ y la masa es la real. Entonces se calcula la **densidad**: $5500\ud{kg/m^3}$ como la Tierra, roca; $1300$ como Júpiter, gas.`]},
{t:'Temperatura de equilibrio',p:[
{f:r`T_{eq}=T_\star\sqrt{\frac{R_\star}{2a}}\,(1-A)^{1/4}=279\ud{K}\cdot\frac{(1-A)^{1/4}(L/L_\odot)^{1/4}}{\sqrt{a}}`},
r`$A$ es el **albedo**, la fracción de luz reflejada, y en la segunda forma $a$ va en unidades astronómicas. La Tierra, con $A=0,3$, sale a $255\ud{K}$, es decir, −18 °C. La media real es de 15 °C: la diferencia la pone el **efecto invernadero**.`]},
{t:'Lo que se ha encontrado',p:[
r`Lo más corriente no existe en el sistema solar: planetas de entre una y cuatro veces el radio de la Tierra. Hay un hueco hacia $1,8$ radios. Se cree que separa los que perdieron su atmósfera de hidrógeno de los que la conservan. Hay también mundos con dos soles y otros que vagan sin estrella.`]}],
carrera:[
{t:'Formación',p:[
r`El disco protoplanetario tiene un $1\ud{\%}$ de polvo. Los granos se pegan hasta unos centímetros. Crecer más es difícil: el gas, sostenido en parte por su presión, gira algo más lento que el polvo, lo frena y lo hace caer en unos cientos de años (la barrera del metro). Una salida es la **inestabilidad de flujo**, en la que los grumos se agrupan y colapsan en planetesimales de cien kilómetros. Un núcleo de unas $10$ masas terrestres atrapa gas de forma desbocada, antes de que el disco se disperse en unos pocos millones de años. ALMA ha fotografiado discos con surcos.`,
r`Los Júpiter calientes no se formaron donde están. **Migraron**, arrastrados por el disco o lanzados a órbitas alargadas que las mareas redondearon.`]},
{t:'Una curva de tránsito con detalle',p:[
r`La duración total, para una órbita circular con parámetro de impacto $b=\frac{a\cos i}{R_\star}$, es`,
{f:r`T_{14}=\frac P\pi\arcsen\left[\frac{R_\star}{a}\frac{\sqrt{(1+k)^2-b^2}}{\sen i}\right]\qquad\qquad k=\frac{R_p}{R_\star}`},
r`El fondo no es plano porque la estrella es más oscura en el borde ([[F16.02]]). Y hay un regalo: la forma de la curva y el periodo dan la **densidad media de la estrella**, $\rho_\star\approx\frac{3\pi}{GP^2}\left(\frac{a}{R_\star}\right)^3$, sin modelo estelar. Si los tránsitos se adelantan y atrasan, otro planeta está tirando: así se pesaron los siete de TRAPPIST-1.`]},
{t:'Oler una atmósfera',p:[
r`Durante el tránsito, parte de la luz atraviesa el anillo de atmósfera. Donde una molécula absorbe, el planeta parece mayor. El cambio en la profundidad es`,
{f:r`\Delta\delta\approx\frac{2R_p\,nH}{R_\star^2}\qquad\qquad H=\frac{k_BT}{\mu m_Hg}`},
r`con $H$ la **altura de escala** y $n$, unas pocas. Favorece a los planetas calientes, hinchados y con hidrógeno. El telescopio Webb ha visto dióxido de carbono y agua en gigantes. En planetas rocosos pequeños la señal es de millonésimas, y las manchas de la estrella la imitan. Ningún anuncio de indicios de vida se ha confirmado hasta hoy.`]},
{t:'Órbitas que se afinan',p:[
r`Las lunas Ío, Europa y Ganimedes giran en resonancia $4:2:1$. Eso mantiene alargada la órbita de Ío, y las mareas la amasan y calientan: tiene cuatrocientos volcanes. En Europa, el mismo calor mantiene un océano bajo el hielo. A muy largo plazo, el sistema solar es **caótico**: los errores se multiplican por $e$ cada cinco millones de años. Hay en torno a un $1\ud{\%}$ de probabilidad de que Mercurio acabe chocando o salga despedido antes de que el Sol muera.`]}]},
formulas:[
{n:'Profundidad del tránsito',f:r`\delta=\left(\frac{R_p}{R_\star}\right)^2`,d:'Fracción de luz tapada.'},
{n:'Probabilidad de tránsito',f:r`p=\frac{R_\star}{a}`,d:'Órbita circular orientada al azar.'},
{n:'Tercera ley de Kepler',f:r`a^3=M_\star P^2`,d:'Unidades astronómicas, masas solares y años.'},
{n:'Velocidad radial',f:r`K=\frac{m_p\sen i}{M_\star}\sqrt{\frac{GM_\star}{a}}`,d:r`Órbita circular y $m_p\ll M_\star$.`},
{n:'Temperatura de equilibrio',f:r`T_{eq}=279\ud{K}\cdot\frac{(1-A)^{1/4}(L/L_\odot)^{1/4}}{\sqrt{a}}`,d:r`$a$ en unidades astronómicas, sin efecto invernadero.`},
{n:'Altura de escala',f:r`H=\frac{k_BT}{\mu m_Hg}`,d:'Grosor característico de una atmósfera.'}],
ejemplo:{t:'¿Roca o gas?',p:[
r`Una estrella igual que el Sol ($R_\star=695\,700\ud{km}$) se oscurece un $1,21\ud{\%}$ cada $10$ días y se mueve con $K=90\ud{m/s}$. ¿Cómo es el planeta? Masa de Júpiter, $1,898\cdot10^{27}\ud{kg}$.`,
{pasos:[
['Radio',r`$\sqrt{0,0121}=0,11$, y $0,11\cdot695\,700=76\,500\ud{km}$: algo mayor que Júpiter.`],
['Periodo',r`$\frac{10}{365,25}=0,02738$ años, y $0,02738^{-1/3}=3,318$.`],
['Masa',r`$\frac{90}{28,4\cdot3,318}=0,955\,M_J=1,81\cdot10^{27}\ud{kg}$.`],
['Densidad',r`$\frac{1,81\cdot10^{27}}{\frac43\pi(7,65\cdot10^7)^3}=966\ud{kg/m^3}$.`],
['Distancia',r`$0,02738^{2/3}=0,091$ unidades astronómicas.`]]}],
fin:['Menos denso que el agua: un gigante de gas hinchado por el calor. Con albedo cero estaría a unos 925 K.'],
comprueba:[['sqrt(0.0121)*695700[km]',76527,'km'],['90/(28.4*exp(-ln(10/365.25)/3))',0.955,''],['0.955*1.898e27[kg]/(4/3*pi*(7.6527e7[m])^3)',966,'kg/m^3'],['279/sqrt(exp(2/3*ln(10/365.25)))',925,'']]},
ejercicios:[
{nivel:'base',p:'Un planeta mide la décima parte que su estrella. ¿Qué porcentaje de luz tapa?',calc:'0.1^2',r:1,u:'%',pista:'El cuadrado.',sol:r`$0,1^2=0,01=1\ud{\%}$.`},
{nivel:'base',p:'Si el Sol midiera 24 cm, ¿cuántos milímetros mediría la Tierra, que es 109 veces más estrecha?',calc:'240[mm]/109',r:2.2,u:'mm',pista:'240 mm entre 109.',sol:r`$\frac{240}{109}=2,2\ud{mm}$.`},
{nivel:'intermedio',p:'¿Qué temperatura de equilibrio tiene Marte, a 1,524 unidades astronómicas y con albedo 0,25?',calc:'279[K]*sqrt(sqrt(0.75))/sqrt(1.524)',r:210,u:'K',pista:'Segunda forma de la fórmula.',sol:r`$279\cdot\frac{0,9306}{1,2345}=210\ud{K}$. La media real es casi esa: su atmósfera apenas abriga.`},
{nivel:'intermedio',p:'¿Qué porcentaje de las órbitas a 0,05 unidades astronómicas de un Sol (radio 0,00465) da tránsito?',calc:'0.00465/0.05',r:9.3,u:'%',pista:r`$\frac{R_\star}{a}$.`,sol:r`$\frac{0,00465}{0,05}=0,093=9,3\ud{\%}$.`},
{nivel:'carrera',p:'¿Qué altura de escala tiene la atmósfera terrestre, con 255 K, masa molar media 28,97 y g = 9,81 m/s²?',calc:'1.38065e-23[J/K]*255[K]/(28.97*1.66054e-27[kg]*9.81[m/s^2])',r:7.46,u:'km',pista:r`$\frac{k_BT}{mg}$.`,sol:r`$\frac{3,521\cdot10^{-21}}{4,719\cdot10^{-25}}=7461\ud{m}=7,46\ud{km}$.`},
{nivel:'carrera',p:'¿Cuántos centímetros por segundo mueve al Sol un planeta como la Tierra (0,003146 masas de Júpiter, un año)?',calc:'2840*0.003146',r:8.93,u:'',pista:r`$28,4\ud{m/s}$ por la masa.`,sol:r`$28,4\cdot0,003146=0,0893\ud{m/s}=8,93\ud{cm/s}$. Los mejores aparatos andan por los $30$.`}],
errores:[
['Creer que los exoplanetas se ven en fotos','Unas pocas decenas. El resto se deduce de su estrella.'],
['Pensar que habitable es habitado','Solo dice que el agua podría ser líquida.'],
['Creer que la velocidad radial da la masa exacta','Da la mínima, si no se conoce la inclinación.'],
['Explicar el calor de Venus por su cercanía al Sol','Está más caliente que Mercurio. Es el efecto invernadero.']],
test:[
['base','¿Qué dice la bajada de brillo de un tránsito?',['El tamaño del planeta','La masa del planeta','Su color'],0,'Cuánta luz tapa.'],
['base','¿Por qué los planetas cercanos al Sol son de roca?',['Por casualidad','Porque allí el hielo no aguantaba','Porque giran más deprisa'],1,'Demasiado calor.'],
['base','¿Qué tiene casi toda la masa del sistema solar?',['Júpiter','Los planetas juntos','El Sol'],2,'El 99,86 %.'],
['intermedio','Con tránsito y velocidad radial se obtiene…',['la edad','la densidad','la presencia de vida'],1,'Masa y volumen.'],
['intermedio','¿Qué planetas se encuentran más fácilmente por velocidad radial?',['Los grandes y cercanos a su estrella','Los pequeños y lejanos','Los fríos'],0,'Tiran más.'],
['intermedio','¿Por qué la Tierra está a 15 °C y no a −18 °C?',['Por el calor interno','Por la Luna','Por el efecto invernadero'],2,'Treinta y tres grados de regalo.'],
['carrera','¿Qué se obtiene de la forma del tránsito y del periodo?',['La densidad media de la estrella','La edad de la estrella','El albedo'],0,'Por la ley de Kepler.'],
['carrera','¿Qué atmósfera se detecta mejor?',['Una fría y pesada','Una delgada de dióxido de carbono','Una caliente de hidrógeno'],2,'Tiene más altura de escala.'],
['carrera','¿Cómo llegó un Júpiter caliente a su sitio?',['Se formó allí con hielo','Migró desde más lejos','Lo capturó de otra estrella'],1,'Por el disco o por mareas.']],
resumen:['Cerca del Sol quedó roca; lejos, hielo y gas.',r`El tránsito da el radio: $\delta=\left(\frac{R_p}{R_\star}\right)^2$.`,'La velocidad radial da la masa mínima.','Juntas dan la densidad: roca o gas.','La zona habitable es donde cabe el agua líquida, nada más.'],
fuentes:[LT(7,'Otros mundos: introducción al sistema solar','07%3A_Otros_Mundos_-_Una_Introducci%C3%B3n_al_Sistema_Solar'),LT(14,'El origen del sistema solar','14%3A_Las_muestras_c%C3%B3smicas_y_el_origen_del_sistema_solar'),['NASA · Recuento de exoplanetas (en inglés)','https://science.nasa.gov/exoplanets/discoveries-dashboard'],['Wikipedia · Planeta extrasolar',wiki('Planeta_extrasolar')],['Wikipedia · Zona de habitabilidad',wiki('Zona_de_habitabilidad')]]
})

ampliar('F16.07',{
minutos:45,
pregunta:'¿Cómo sabemos qué forma tiene nuestra galaxia si estamos dentro?',
clave:r`Midiendo distancias en todas direcciones, y con ondas de radio, que atraviesan el polvo. La **Vía Láctea** es un disco de unos $100\,000$ años luz con brazos en espiral, y el Sol está a mitad de camino del borde. Hay cientos de miles de millones de galaxias. Y en todas las que giran se ve algo raro: las estrellas de fuera van **demasiado deprisa** para la materia que se ve.`,
objetivos:['Describir las partes de la Vía Láctea.','Calcular masas a partir de velocidades.','Explicar el mapa de la línea de 21 cm.','Clasificar galaxias y reconocer un núcleo activo.'],
requiere:['F16.05','F03.10','F12.05'],
abre:['F16.08','F16.10'],
matematicas:[
{t:'Pesar con una vuelta',p:[
r`Lo que gira en círculo necesita una fuerza hacia dentro. Si la pone la gravedad, $\frac{v^2}{r}=\frac{GM}{r^2}$, y queda $M=\frac{v^2r}{G}$. Con una velocidad y una distancia se pesa lo que hay **dentro** de la órbita.`]},
{nivel:'intermedio',t:'Unidades de galaxia',p:[
r`Con masas solares, kilopársecs y $\ud{km/s}$, la constante es $G=4,30\cdot10^{-6}\;\text{kpc}\,(\text{km/s})^2/M_\odot$. Así las cuentas caben en una línea.`]}],
niveles:{
base:[
{t:'El camino de leche',p:[
'En una noche sin Luna y lejos de la ciudad se ve una banda blanquecina que cruza el cielo. Galileo la miró con su telescopio en 1610 y descubrió que eran estrellas, a montones. Es nuestra galaxia **vista de canto y desde dentro**, como quien está en medio de un bosque plano: hacia los lados hay muchos árboles y hacia arriba, cielo.',
{figura:(()=>{
  // Vía Láctea de perfil: disco, bulbo, halo con cúmulos globulares y posición del Sol. Alturas exageradas.
  const pz=[['circulo',270,112,100,{color:'var(--gris)'}],['trazo','M75 112Q270 98 465 112Q270 126 75 112Z',{color:'var(--c1)',relleno:'var(--c1)'}],['trazo','M222 112Q270 62 318 112Q270 162 222 112Z',{color:'var(--c2)',relleno:'var(--c2)'}]]
  for(const [x,y] of [[200,58],[235,38],[310,40],[345,70],[215,165],[300,188],[340,160],[255,180],[190,90],[355,135]])pz.push(['circulo',x,y,3.5,{color:'var(--c3)',relleno:'var(--c3)'}])
  pz.push(['circulo',377,112,5,{color:'var(--tinta)',relleno:'var(--papel)'}],['linea',377,106,420,62,{color:'var(--tinta)'}],['texto',424,62,'Sol',{ancla:'start'}],['texto',270,117,'bulbo'],['texto',80,98,'disco'],['linea',345,70,420,26,{color:'var(--gris)'}],['texto',424,28,'cúmulos globulares',{ancla:'start'}],['texto',120,40,'halo'],['linea',140,42,196,45,{color:'var(--gris)'}],['flecha',75,222,465,222],['flecha',465,222,75,222],['texto',270,240,'100 000 años luz'])
  return esquema({alto:248,titulo:'La Vía Láctea de perfil',piezas:pz})
})(),pie:'El Sol está a unos 27 000 años luz del centro. El grosor está exagerado: el disco es, en proporción, más fino que un CD.'}]},
{t:'El carrusel',p:[
'El Sol da una vuelta a la galaxia cada 230 millones de años, a 230 km por segundo. La última vez que estuvimos en este punto empezaban los dinosaurios.',
'En el centro hay un agujero negro de 4,3 millones de soles. Se sabe porque hay estrellas que dan vueltas a su alrededor en pocos años, a velocidades enormes, alrededor de **nada que se vea**. Seguirlas durante tres décadas valió un Nobel en 2020.']},
{t:'Más allá',p:[
'Hasta 1924 se discutía si había algo fuera de la Vía Láctea. Hubble encontró una cefeida en Andrómeda y salió la respuesta: está a 2,5 millones de años luz. Hay galaxias en **espiral**, como la nuestra; **elípticas**, balones de estrellas viejas; e **irregulares**.',
'Andrómeda y la Vía Láctea se acercan y puede que acaben fundiéndose dentro de varios miles de millones de años. Casi ninguna estrella chocará: hay demasiado hueco entre ellas.']},
{t:'Algo no cuadra',p:[
'En el sistema solar, los planetas lejanos van más despacio. Vera Rubin midió en los años setenta galaxias que giran y esperaba lo mismo. Pero no: las estrellas de fuera van **igual de deprisa** que las de dentro. Hay mucha más materia de la que se ve. Es la materia oscura, y tiene su ficha ([[F16.10]]).']}],
intermedio:[
{t:'Las piezas',p:[
{tabla:{cab:['Parte','Qué tiene','Masa (soles)'],filas:[['Disco','Gas, polvo, estrellas de todas las edades, brazos','5·10¹⁰'],['Bulbo y barra','Estrellas sobre todo viejas','1,5·10¹⁰'],['Halo de estrellas','Cúmulos globulares y restos de galaxias engullidas','10⁹'],['Halo oscuro','Materia que no se ve','10¹²']]}},
r`Las estrellas se dividen en **población I** (jóvenes, con metales, en el disco) y **población II** (viejas, pobres en metales, en el halo). En astronomía, metal es todo lo que no es hidrógeno ni helio.`]},
{t:'Curva de rotación',p:[
r`Si casi toda la masa estuviera en el centro, $v=\sqrt{\frac{GM}{r}}$ bajaría con la distancia. Se observa $v$ casi constante, y eso exige`,
{f:r`M(r)=\frac{v^2r}{G}\propto r`},
r`La masa sigue creciendo donde ya no hay luz. Medidas recientes con Gaia sugieren que la de la Vía Láctea baja algo en las afueras, y se discute cuánto.`]},
{t:'El mapa de 21 centímetros',p:[
r`El hidrógeno frío no emite luz visible, pero su electrón puede dar la vuelta a su espín respecto al del protón y soltar una onda de radio de $21,1\ud{cm}$ ([[F13.09]]). A cada átomo le pasa una vez cada once millones de años. Hay tantos que se capta con una antena casera. El polvo no la detiene, y el efecto Doppler dice a qué velocidad va cada nube. Así se dibujaron los brazos.`]},
{t:'Núcleos activos',p:[
r`Cuando el agujero negro central come, el disco brilla más que toda la galaxia: es un **cuásar**. Algunos varían en horas, así que no pueden ser mayores que unas horas luz. La luminosidad máxima es la de **Eddington**, en la que la presión de la luz iguala a la gravedad:`,
{f:r`L_{Edd}=\frac{4\pi GMm_pc}{\sigma_T}\approx1,26\cdot10^{31}\ud{W}\cdot\frac{M}{M_\odot}`}]}],
carrera:[
{t:'Dinámica sin choques',p:[
r`En una galaxia, las estrellas casi nunca se desvían unas a otras. El tiempo de relajación es $t_{rel}\approx\frac{N}{8\ln N}t_{cruce}$: con $10^{11}$ estrellas, millones de veces la edad del universo. En un cúmulo globular, $10^5$ estrellas, mil millones de años. Por eso un cúmulo es redondo y olvida su origen, y una galaxia no.`,
r`La distribución $f(\mathbf x,\mathbf v,t)$ obedece la ecuación de Boltzmann **sin colisiones**. Sus momentos son las ecuaciones de Jeans. En un sistema esférico con dispersión de velocidades $\sigma$ isótropa, el teorema del virial da $M\approx\frac{5\sigma^2R}{G}$. Así se pesan las elípticas.`]},
{t:'Brazos en espiral',p:[
r`Si los brazos fueran siempre las mismas estrellas, se enrollarían en unas pocas vueltas, porque las de dentro tardan menos. Son **ondas de densidad**: como un atasco en la autopista, que se queda mientras los coches pasan. El gas se comprime al entrar y nacen estrellas; las azules mueren antes de salir, y por eso los brazos son azules. Un disco es estable frente a su propia gravedad si cumple el criterio de **Toomre**, $Q=\frac{\kappa\sigma}{3,36\,G\Sigma}>1$.`]},
{t:'Leyes entre propiedades',p:[
{lista:[r`**Tully y Fisher**: en espirales, $L\propto v^4$, más o menos.`,r`**Faber y Jackson**: en elípticas, $L\propto\sigma^4$.`,r`**$M$ y $\sigma$**: la masa del agujero negro central va como $\sigma^{4,4}$ de las estrellas del bulbo, que están demasiado lejos para notarlo.`]},
'La última indica que el agujero negro y su galaxia crecen regulándose: la energía del núcleo activo expulsa o calienta el gas y detiene la formación de estrellas. Así se explica que las galaxias más grandes estén «muertas».']},
{t:'Cómo crecen',p:[
r`Los halos pequeños se forman antes y se funden en otros mayores. En el halo de la Vía Láctea, Gaia ha encontrado restos de una fusión de hace unos diez mil millones de años (Gaia-Encélado) y corrientes de estrellas arrancadas a galaxias enanas. El universo formó estrellas a su mayor ritmo hace unos $10\,000$ millones de años, diez veces más que ahora. El telescopio Webb ha hallado galaxias ya brillantes unos $300$ millones de años después del Big Bang, antes y más de lo esperado. Cuál es el motivo se está estudiando.`]}]},
formulas:[
{n:'Masa interior',f:r`M(r)=\frac{v^2r}{G}`,d:'Órbita circular y masa casi esférica.'},
{n:'Curva kepleriana',f:r`v=\sqrt{\frac{GM}{r}}`,d:'Si toda la masa está dentro.'},
{n:'Virial',f:r`M\approx\frac{5\sigma^2R}{G}`,d:r`$\sigma$, dispersión de velocidades en la línea de visión.`},
{n:'Línea del hidrógeno',f:r`\lambda=21,106\ud{cm}`,d:r`$1420,4\ud{MHz}$.`},
{n:'Luminosidad de Eddington',f:r`L_{Edd}=1,26\cdot10^{31}\ud{W}\cdot\frac{M}{M_\odot}`,d:'Hidrógeno ionizado y caída esférica.'}],
ejemplo:{t:'Pesar la galaxia y su agujero negro',p:[
r`El Sol gira a $230\ud{km/s}$ y a $8,2$ kilopársecs del centro. La estrella S2 da una vuelta a Sagitario A* en $16,05$ años, con semieje de $970$ unidades astronómicas. Calcula la masa interior a la órbita del Sol, la duración de la vuelta y la masa del agujero.`,
{pasos:[
['Masa interior',r`$\frac{230^2\cdot8,2}{4,30\cdot10^{-6}}=1,01\cdot10^{11}\,M_\odot$.`],
['Longitud de la vuelta',r`$2\pi\cdot8,2\cdot3,086\cdot10^{16}=1,59\cdot10^{18}\ud{km}$.`],
['Periodo',r`$\frac{1,59\cdot10^{18}}{230}=6,91\cdot10^{15}\ud{s}=219$ millones de años.`],
['Agujero negro',r`$\frac{a^3}{P^2}=\frac{970^3}{16,05^2}=3,54\cdot10^6$.`]]}],
fin:['Con las medidas más precisas, el semieje es algo mayor (1030) y salen 4,3 millones de soles. Un error del 6 % en el semieje se convierte en un 18 % en la masa: va al cubo.'],
comprueba:[['230^2*8.2/4.30e-6/1e11',1.009,''],['2*pi*8.2*3.0857e16/230/3.15576e13',219,''],['970^3/16.05^2/1e6',3.543,''],['1030^3/16.05^2/1e6',4.242,'']]},
ejercicios:[
{nivel:'base',p:'El Sol tarda 230 millones de años en dar una vuelta y tiene 4600. ¿Cuántas ha dado?',calc:'4600/230',r:20,u:'',pista:'Divide.',sol:r`$\frac{4600}{230}=20$ vueltas.`},
{nivel:'base',p:'Una galaxia está a 2,5 millones de años luz. Si un año luz son 9,46 billones de km, ¿cuántos trillones de km son?',calc:'2.5e6*9.46e12/1e18',r:23.65,u:'',pista:'Un trillón es un uno con 18 ceros.',sol:r`$2,5\cdot10^6\cdot9,46\cdot10^{12}=2,365\cdot10^{19}$, es decir, $23,65$ trillones.`},
{nivel:'intermedio',p:'Una galaxia gira a 200 km/s a 30 kpc del centro. ¿Cuántos miles de millones de masas solares hay dentro?',calc:'200^2*30/4.30e-6/1e9',r:279,u:'',pista:r`$\frac{v^2r}{G}$.`,sol:r`$\frac{40\,000\cdot30}{4,30\cdot10^{-6}}=2,79\cdot10^{11}$: $279$ miles de millones.`},
{nivel:'intermedio',p:'Una nube de hidrógeno (1420,406 MHz) se recibe a 1420,000 MHz. ¿A qué velocidad se aleja?',calc:'299792[km/s]*0.406/1420.406',r:85.7,u:'km/s',pista:r`$c\frac{\Delta f}{f}$.`,sol:r`$299\,792\cdot\frac{0,406}{1420,406}=85,7\ud{km/s}$.`},
{nivel:'carrera',p:'¿Cuál es la luminosidad de Eddington de un agujero negro de 10⁸ masas solares, en billones (10¹²) de soles?',calc:'1.26e31*1e8/3.828e26/1e12',r:3.29,u:'',pista:r`$L_\odot=3,828\cdot10^{26}\ud{W}$.`,sol:r`$\frac{1,26\cdot10^{39}}{3,828\cdot10^{26}}=3,29\cdot10^{12}$: $3,29$ billones de soles.`},
{nivel:'carrera',p:'Una elíptica tiene σ = 250 km/s y R = 5 kpc. ¿Cuántos miles de millones de masas solares pesa?',calc:'5*250^2*5/4.30e-6/1e9',r:363,u:'',pista:r`$\frac{5\sigma^2R}{G}$.`,sol:r`$\frac{5\cdot62\,500\cdot5}{4,30\cdot10^{-6}}=3,63\cdot10^{11}$: $363$ miles de millones.`}],
errores:[
['Creer que el Sol está en el centro de la galaxia','Está a unos 27 000 años luz.'],
['Confundir galaxia y sistema solar','La galaxia tiene cientos de miles de millones de estrellas.'],
['Pensar que los brazos son estrellas que giran juntas','Son zonas apretadas por las que las estrellas pasan.'],
['Creer que un cuásar es una estrella','Es un agujero negro supermasivo comiendo, en el centro de una galaxia.']],
test:[
['base','¿Qué es la banda blanca del cielo?',['Nuestra galaxia vista desde dentro','Una nube de la atmósfera','La cola de un cometa'],0,'De canto.'],
['base','¿Qué hay en el centro de la Vía Láctea?',['El Sol','Un agujero negro de millones de soles','Nada'],1,'Sagitario A*.'],
['base','¿Qué demostró la cefeida de Andrómeda?',['Que hay vida','Que se acerca','Que es otra galaxia'],2,'Está mucho más lejos que nuestras estrellas.'],
['intermedio','¿Qué se espera lejos del centro si no hay materia oscura?',['Que la velocidad suba','Que la velocidad baje','Que no haya giro'],1,'Como en los planetas.'],
['intermedio','¿Por qué se usa la línea de 21 cm?',['Atraviesa el polvo','Es visible','Solo la emite el Sol'],0,'Es una onda de radio.'],
['intermedio','Las estrellas de población II son…',['jóvenes y del disco','azules y masivas','viejas y pobres en metales'],2,'Están en el halo.'],
['carrera','¿Por qué no se enrollan los brazos?',['Porque son ondas de densidad','Porque giran como un sólido','Porque el halo los sujeta'],0,'Las estrellas entran y salen.'],
['carrera','¿Qué limita el brillo de un agujero negro que come?',['Su temperatura de Hawking','Su giro','La presión de la propia luz'],2,'Límite de Eddington.'],
['carrera','¿Qué sistema se ha relajado por encuentros entre estrellas?',['Una galaxia espiral','Un cúmulo globular','Una galaxia elíptica'],1,'Tiene pocas estrellas y se cruzan mucho.']],
resumen:['La Vía Láctea es un disco con barra, brazos y halo.',r`La velocidad de giro pesa: $M=\frac{v^2r}{G}$.`,'Las curvas planas piden materia que no se ve.','La línea de 21 cm traza el gas a través del polvo.','Casi toda galaxia grande tiene un agujero negro central.'],
fuentes:[LT(25,'La Vía Láctea','25%3A_La_V%C3%ADa_L%C3%A1ctea'),LT(26,'Galaxias','26%3A_Galaxias'),LT(27,'Galaxias activas, cuásares y agujeros negros supermasivos','27%3A_Galaxias_Activas%2C_Cu%C3%A1sares_y_Agujeros_Negros_Supermasivos'),['Wikipedia · Curva de rotación galáctica',wiki('Curva_de_rotaci%C3%B3n_gal%C3%A1ctica')]]
})

ampliar('F16.08',{
minutos:55,
pregunta:'¿Qué quiere decir que el universo se expande?',
clave:r`Que las distancias entre galaxias crecen con el tiempo. No hay un centro del que salgan disparadas: es el propio espacio el que da de sí, como la masa de un bizcocho con pasas. Cuanto más lejos está una galaxia, más deprisa se aleja. Al pasar la película al revés, todo estaba junto hace $13\,800$ millones de años.`,
objetivos:['Aplicar la ley de Hubble-Lemaître.','Interpretar el corrimiento al rojo con el factor de escala.','Usar la ecuación de Friedmann.','Explicar la tensión de Hubble.'],
requiere:['F16.01','F16.07','F12.09','F13.01'],
abre:['F16.09','F16.10'],
matematicas:[
{t:'Una recta que pasa por cero',p:[
r`Si al doble de distancia corresponde el doble de velocidad, la gráfica es una recta y la pendiente es una constante: $v=H_0d$. Como es velocidad entre distancia, su inversa es un **tiempo**.`]},
{nivel:'intermedio',t:'Un factor que lo estira todo',p:[
r`Sea $a(t)$ un número que vale $1$ hoy. Cualquier distancia entre galaxias lejanas es $d(t)=a(t)\,d_0$. Derivando, $v=\dot a\,d_0=\frac{\dot a}{a}d$. Así que $H=\frac{\dot a}{a}$.`]}],
niveles:{
base:[
{t:'Un bizcocho con pasas',p:[
'Mete en el horno una masa con pasas. Al subir, todas se separan. Elige una pasa cualquiera y mira a las demás: se alejan todas, y las que estaban más lejos se alejan más deprisa, porque hay más masa creciendo por medio. Elige otra pasa y verás lo mismo. **Ninguna es el centro.**',
{figura:(()=>{
  // La misma cuadrícula de galaxias en dos épocas: crece la separación, no las galaxias.
  const pz=[],P=[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2]]
  for(const [x,y] of P){const c=x===1&&y===1?'var(--c2)':'var(--c1)';pz.push(['circulo',55+x*34,62+y*34,6,{color:c,relleno:c}],['circulo',300+x*68,30+y*68,6,{color:c,relleno:c}])}
  pz.push(['flecha',190,96,255,96],['texto',105,195,'antes'],['texto',402,195,'después'],['texto',222,84,'tiempo'])
  return esquema({alto:204,titulo:'Expansión del espacio',piezas:pz})
})(),pie:'Crece la distancia entre galaxias, pero no las galaxias. Desde cualquiera de ellas se ve lo mismo.'},
'Y la Tierra no crece, ni tú. Los átomos, el sistema solar y las galaxias están bien sujetos por sus fuerzas. Solo se estira el espacio entre grupos de galaxias.']},
{t:'La luz se estira',p:[
'Cuando la luz viaja miles de millones de años por un espacio que se estira, sus ondas se estiran con él. Salen azules y llegan rojas. Es el **corrimiento al rojo**. En los años veinte, Lemaître y Hubble juntaron las distancias de las galaxias con sus corrimientos y vieron la regla: doble de lejos, doble de velocidad.',
'Cada millón de pársecs (3,26 millones de años luz) añade unos **70 km por segundo**.']},
{t:'Marcha atrás',p:[
'Si dos coches se separan a 100 km/h y están a 200 km, salieron juntos hace dos horas. Con las galaxias sale lo mismo elijas la que elijas: unos 14 000 millones de años. Teniendo en cuenta que la velocidad ha cambiado, **13 800 millones**.']}],
intermedio:[
{t:'La ley y su constante',p:[
{f:r`v=H_0\,d`},
{tabla:{cab:['Método','H₀ (km/s por megapársec)'],filas:[['Fondo de microondas, Planck 2018','67,4 ± 0,5'],['Cefeidas y supernovas, SH0ES 2022','73,0 ± 1,0']]}},
r`No coinciden, y los errores dicen que no es mala suerte: es la **tensión de Hubble**. O hay un fallo escondido en alguna medida, o falta algo en el modelo. Hoy no se sabe.`,
r`La ley es para galaxias lejanas. Las cercanas tienen además movimientos propios de cientos de $\ud{km/s}$: Andrómeda se **acerca**.`]},
{t:'El corrimiento al rojo',p:[
{f:r`1+z=\frac{\lambda_{\text{recibida}}}{\lambda_{\text{emitida}}}=\frac{1}{a}`},
r`Con $z=1$, las distancias eran la mitad que hoy. No es el efecto Doppler de algo que corre por el espacio: cuenta **cuánto se ha estirado el universo** durante el viaje. Solo para $z$ pequeño vale $v\approx cz$. Cada fotón llega con menos energía de la que salió ([[F13.01]]).`]},
{t:'¿Más deprisa que la luz?',p:[
r`Con $v=H_0d$, a partir de $\frac{c}{H_0}\approx14\,500$ millones de años luz la distancia crece más rápido que $c$. No viola la relatividad: nada adelanta a la luz **en su sitio**. Es el espacio de en medio el que crece. El universo observable tiene un radio de unos $46\,000$ millones de años luz, más de $13\,800$, porque lo que emitió aquella luz se ha seguido alejando.`]}],
carrera:[
{t:'La métrica y Friedmann',p:[
r`Si a gran escala el universo es igual en todas partes y direcciones (**principio cosmológico**), la métrica es la de Friedmann, Lemaître, Robertson y Walker:`,
{f:r`\dd s^2=-c^2\dd t^2+a^2(t)\left[\frac{\dd r^2}{1-kr^2}+r^2\dd\Omega^2\right]`},
'Metida en las ecuaciones de Einstein ([[F12.09]]) da dos:',
{f:r`H^2=\left(\frac{\dot a}{a}\right)^2=\frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}\qquad\qquad\frac{\ddot a}{a}=-\frac{4\pi G}{3}\left(\rho+\frac{3P}{c^2}\right)+\frac{\Lambda c^2}{3}`},
r`La primera se recuerda con Newton: es la conservación de la energía de una galaxia en el borde de una esfera. En la segunda, la **presión también frena**.`]},
{t:'De qué está lleno y cómo se diluye',p:[
r`De $\dd(\rho c^2a^3)=-P\,\dd(a^3)$, con $P=w\rho c^2$, sale $\rho\propto a^{-3(1+w)}$:`,
{tabla:{cab:['Componente','w','Densidad','a(t) si domina'],filas:[['Materia','0','∝ a⁻³','∝ t^⅔'],['Radiación','1/3','∝ a⁻⁴','∝ t^½'],['Constante cosmológica','−1','constante','exponencial']]}},
r`Con la densidad crítica $\rho_c=\frac{3H_0^2}{8\pi G}$ y $\Omega_i=\frac{\rho_i}{\rho_c}$:`,
{f:r`H(z)=H_0\sqrt{\Omega_r(1+z)^4+\Omega_m(1+z)^3+\Omega_k(1+z)^2+\Omega_\Lambda}`},
r`Las medidas dan $\Omega_m\approx0,315$, $\Omega_\Lambda\approx0,685$, $\Omega_r\approx9\cdot10^{-5}$ y $\Omega_k=0$ con un margen de unas milésimas: el espacio es **plano**.`]},
{t:'Edad y distancias',p:[
r`La edad es $t_0=\int_0^\infty\frac{\dd z}{(1+z)H(z)}$. En un universo plano de materia y $\Lambda$ se puede integrar:`,
{f:r`t_0=\frac{2}{3H_0\sqrt{\Omega_\Lambda}}\operatorname{arsenh}\sqrt{\frac{\Omega_\Lambda}{\Omega_m}}`},
{figura:grafica({x:[-14,20],y:[0,3],ejeX:'tiempo desde hoy (miles de millones de años)',ejeY:'factor de escala',titulo:'Historia de la expansión',series:[
 // Materia y constante cosmológica: a=(Om/OL)^(1/3) senh^(2/3)(1,5 √OL H0 t); H0=67,4.
 {f:t=>{const T=t+13.8;return T<=0?0:Math.cbrt(.315/.685)*Math.cbrt(Math.sinh(1.5*Math.sqrt(.685)*T/14.508)**2)},nombre:'modelo actual (ΩΛ = 0,685)'},
 // Solo materia, con la misma pendiente hoy: a=(1+1,5 H0 t)^(2/3).
 {f:t=>{const q=1+1.5*t/14.508;return q<=0?-1:Math.cbrt(q*q)},nombre:'solo materia',raya:true}],marcas:[{x:0,y:1,texto:'hoy'}]}),pie:'Las dos curvas tienen hoy la misma pendiente. Con solo materia, el universo sería más joven que sus estrellas más viejas.'},
r`Hay varias distancias. La **comóvil** es $\chi=c\int\frac{\dd z}{H}$; la de **luminosidad**, $d_L=(1+z)\chi$; la **angular**, $d_A=\frac{\chi}{1+z}$. Esta última tiene un máximo hacia $z\approx1,6$: más allá, una galaxia del mismo tamaño se ve **mayor** cuanto más lejos está, porque su luz salió cuando la teníamos más cerca.`]},
{t:'Horizontes',p:[
r`El **horizonte de partículas** limita lo que se ha podido ver: $46$ mil millones de años luz. El **horizonte de sucesos** limita lo que se verá nunca: con la expansión acelerada, lo que hoy ocurra más allá de unos $17$ mil millones no nos llegará. Casi todas las galaxias que se ven ya están fuera: recibimos su pasado, pero un mensaje enviado hoy no las alcanzaría.`]}]},
formulas:[
{n:'Ley de Hubble-Lemaître',f:r`v=H_0d`,d:r`$H_0\approx70\ud{km/s}$ por megapársec.`},
{n:'Corrimiento al rojo',f:r`1+z=\frac{\lambda_{\text{rec}}}{\lambda_{\text{em}}}=\frac1a`,d:r`$a$, factor de escala al salir la luz.`},
{n:'Friedmann',f:r`H^2=\frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}`,d:'Ritmo de expansión.'},
{n:'Densidad crítica',f:r`\rho_c=\frac{3H_0^2}{8\pi G}`,d:'La de un universo plano.'},
{n:'Dilución',f:r`\rho\propto a^{-3(1+w)}`,d:r`$w=\frac{P}{\rho c^2}$.`},
{n:'Edad',f:r`t_0=\frac{2}{3H_0\sqrt{\Omega_\Lambda}}\operatorname{arsenh}\sqrt{\frac{\Omega_\Lambda}{\Omega_m}}`,d:'Universo plano con materia y constante cosmológica.'}],
ejemplo:{t:'La edad del universo',p:[
r`Con $H_0=67,4\ud{km/s}$ por megapársec y $\Omega_m=0,315$, halla el tiempo de Hubble, la edad y la densidad crítica. Un megapársec son $3,0857\cdot10^{19}\ud{km}$.`,
{pasos:[
['En unidades corrientes',r`$H_0=\frac{67,4}{3,0857\cdot10^{19}}=2,184\cdot10^{-18}\ud{s^{-1}}$.`],
['Tiempo de Hubble',r`$\frac{1}{H_0}=4,578\cdot10^{17}\ud{s}=14,51$ miles de millones de años.`],
['Corrección',r`$\operatorname{arsenh}\sqrt{\frac{0,685}{0,315}}=1,181$, y $\frac{2}{3\sqrt{0,685}}=0,8055$.`],
['Edad',r`$14,51\cdot1,181\cdot0,8055=13,8$ miles de millones de años.`],
['Densidad crítica',r`$\frac{3\cdot(2,184\cdot10^{-18})^2}{8\pi\cdot6,674\cdot10^{-11}}=8,53\cdot10^{-27}\ud{kg/m^3}$.`]]}],
fin:['La densidad equivale a cinco átomos de hidrógeno por metro cúbico, contándolo todo, también lo oscuro. Con solo materia, la edad sería 9700 millones de años, y hay estrellas más viejas.'],
comprueba:[['3.0857e19/67.4/3.15576e16',14.51,''],['3.0857e19/67.4/3.15576e16*2/(3*sqrt(0.685))*ln(sqrt(0.685/0.315)+sqrt(0.685/0.315+1))',13.8,''],['3*(67.4/3.0857e19)^2/(8*pi*6.674e-11)*1e27',8.53,''],['8.53e-27/1.674e-27',5.1,'']]},
ejercicios:[
{nivel:'base',p:'Si cada megapársec suma 70 km/s, ¿a qué velocidad se aleja una galaxia a 100 megapársecs?',calc:'70*100*1[km/s]',r:7000,u:'km/s',pista:'Multiplica.',sol:r`$70\cdot100=7000\ud{km/s}$.`},
{nivel:'base',p:'Una luz que salió con 400 nm llega con 800 nm. ¿Por cuánto se ha estirado el universo?',calc:'800/400',r:2,u:'',pista:'Divide.',sol:r`$\frac{800}{400}=2$: el doble.`},
{nivel:'intermedio',p:'Una línea de 121,6 nm se recibe a 1337,6 nm. ¿Qué corrimiento z tiene la galaxia?',calc:'1337.6/121.6-1',r:10,u:'',pista:r`$1+z=\frac{\lambda_{\text{rec}}}{\lambda_{\text{em}}}$.`,sol:r`$\frac{1337,6}{121,6}-1=11-1=10$. Hay que mirarla en infrarrojo, y para eso está el Webb.`},
{nivel:'intermedio',p:'Una galaxia tiene z = 0,02. ¿A cuántos megapársecs está, con H₀ = 70?',calc:'299792*0.02/70',r:85.7,u:'',pista:r`$d=\frac{cz}{H_0}$.`,sol:r`$\frac{299\,792\cdot0,02}{70}=85,7$ megapársecs.`},
{nivel:'carrera',p:'¿Cuántas veces mayor que hoy era H a z = 3, con Ωm = 0,315 y ΩΛ = 0,685?',calc:'sqrt(0.315*4^3+0.685)',r:4.57,u:'',pista:r`$\sqrt{\Omega_m(1+z)^3+\Omega_\Lambda}$.`,sol:r`$\sqrt{0,315\cdot64+0,685}=\sqrt{20,85}=4,57$.`},
{nivel:'carrera',p:'Un universo plano solo de materia, con H₀ = 67,4, ¿cuántos miles de millones de años tendría?',calc:'2/3*3.0857e19/67.4/3.15576e16',r:9.67,u:'',pista:r`$t_0=\frac{2}{3H_0}$.`,sol:r`$\frac23\cdot14,51=9,67$ miles de millones de años: menos que los cúmulos globulares.`}],
errores:[
['Imaginar una explosión en un punto del espacio','Ocurrió en todas partes. No hay centro ni borde.'],
['Creer que también se estiran las galaxias o las personas','Lo que está sujeto por fuerzas no crece.'],
['Pensar que el universo observable tiene 13 800 millones de años luz de radio','Tiene unos 46 000 millones, porque ha crecido mientras viajaba la luz.'],
['Decir que alejarse a más de c viola la relatividad','El límite es para moverse por el espacio, no para el espacio.']],
test:[
['base','¿Dónde está el centro de la expansión?',['En ninguna parte','En la Vía Láctea','En el lugar del Big Bang'],0,'Todas las pasas ven lo mismo.'],
['base','Una galaxia está al doble de distancia que otra. Se aleja…',['igual','a la mitad','al doble de velocidad'],2,'Ley de Hubble-Lemaître.'],
['base','¿Crece la Tierra con el universo?',['Sí, despacio','No, la sujetan sus fuerzas','Solo el mar'],1,'Solo crece el espacio entre grupos de galaxias.'],
['intermedio','¿Qué tamaño relativo tenía el universo para z = 3?',['Un cuarto','Un tercio','Tres veces más'],0,r`$a=\frac{1}{1+z}$.`],
['intermedio','¿Qué es la tensión de Hubble?',['Una fuerza entre galaxias','El desacuerdo entre dos maneras de medir H₀','La tensión del espacio'],1,'67 frente a 73.'],
['intermedio','¿Por qué Andrómeda se acerca?',['Porque es azul','Porque el universo se contrae','Porque la gravedad del grupo gana a la expansión'],2,'Está muy cerca.'],
['carrera','¿Cómo se diluye la radiación?',[r`Como $a^{-4}$`,r`Como $a^{-3}$`,'No se diluye'],0,'Además de separarse, cada fotón pierde energía.'],
['carrera','En la ecuación de la aceleración, la presión positiva…',['empuja','frena','no influye'],1,'También gravita.'],
['carrera','Más allá de z ≈ 1,6, una galaxia más lejana de igual tamaño se ve…',['más pequeña','igual','más grande'],2,'Su luz salió cuando estaba más cerca de nosotros.']],
resumen:['El espacio entre galaxias crece, sin centro.',r`$v=H_0d$, con $H_0$ en torno a $70\ud{km/s}$ por megapársec.`,r`$1+z=\frac1a$: el corrimiento mide el estiramiento.`,'La edad es de 13 800 millones de años.','Dos maneras de medir la expansión no coinciden.'],
fuentes:[['OpenStax · Evolución del universo primigenio','https://openstax.org/books/f%C3%ADsica-universitaria-volumen-3/pages/11-7-evolucion-del-universo-primigenio'],TONG,PLANCK,['Riess y otros (2022), medida de H₀ con cefeidas y supernovas (en inglés)','https://arxiv.org/abs/2112.04510'],['Wikipedia · Ley de Hubble-Lemaître',wiki('Ley_de_Hubble-Lema%C3%AEtre')]]
})

ampliar('F16.09',{
minutos:55,
pregunta:'¿Qué pruebas hay de que hubo un Big Bang?',
clave:r`Tres que no se conocen entre sí y dicen lo mismo. Las galaxias se alejan. La cantidad de helio del universo es justo la que se cocinó en los primeros minutos. Y todo el cielo brilla en microondas: es la luz de cuando el universo tenía $380\,000$ años, que se ha enfriado hasta $2,7$ grados sobre el cero absoluto.`,
objetivos:['Ordenar las etapas del universo.','Calcular el helio primordial.','Interpretar el fondo de microondas.','Explicar qué problemas quiere resolver la inflación.'],
requiere:['F16.08','F08.09','F15.01','F15.02'],
abre:['F16.10'],
matematicas:[
{t:'Temperatura y tamaño',p:[
r`Si el universo crece al doble, las ondas de luz se estiran al doble y su temperatura cae a la mitad: $T=T_0(1+z)$. Basta una división para saber lo caliente que estaba.`]},
{nivel:'intermedio',t:'Proporción de dos estados',p:[
r`Si hay equilibrio térmico, el estado que cuesta una energía $\Delta E$ más está menos ocupado: $\frac{n_2}{n_1}=e^{-\Delta E/k_BT}$ ([[F08.05]]). Con $k_BT\gg\Delta E$ hay igual de los dos.`]}],
niveles:{
base:[
{t:'La película',p:[
{tabla:{cab:['Edad','Temperatura','Qué pasa'],filas:[['Una millonésima de segundo','Diez billones de grados','Los quarks forman protones y neutrones'],['De 1 segundo a 20 minutos','Mil millones de grados','Se cocina el helio'],['380 000 años','3000 grados','Nacen los átomos y la luz queda libre'],['Unos 200 millones de años','Helada','Se encienden las primeras estrellas'],['9200 millones de años','3,9 K','Nace el Sol'],['13 800 millones de años','2,7 K','Tú, leyendo esto']]}},
'El Big Bang no es el relato de cómo apareció todo de la nada. Es la historia de un universo que estaba muy caliente y muy junto y se ha ido enfriando. De lo que hubo antes de la primera fracción de segundo no sabemos nada seguro.']},
{t:'El eco',p:[
'Al principio, el universo era una niebla ardiente: la luz chocaba sin parar con electrones sueltos. Cuando bajó a 3000 grados, los electrones se unieron a los núcleos, la niebla se levantó y la luz echó a andar. Todavía camina. En 1965, **Penzias y Wilson** la oyeron sin querer: un zumbido en su antena que venía de todas partes. Creyeron que era culpa de las palomas y limpiaron los excrementos. Siguió ahí.',
'En cada centímetro cúbico de tu habitación hay unos 411 fotones de aquella luz.',
{figura:grafica({x:[0,600],y:[0,420],ejeX:'frecuencia (GHz)',ejeY:'brillo (MJy/sr)',titulo:'El fondo de microondas',series:[
 // Planck a 2,725 K: I=2hν³/c²/(e^x−1); con ν en GHz, 1,4745e-3·ν³ MJy/sr y x=ν/56,78.
 {f:n=>n<1?0:1.4745e-3*n**3/(Math.exp(n/56.78)-1)}]}),pie:'Brillo de un cuerpo negro a 2,725 K. El satélite COBE midió el cielo en 1990 y encontró esta curva, con menos de una diezmilésima de diferencia: a esta escala no se distinguen.'}]},
{t:'La receta del helio',p:[
'Durante unos minutos, todo el universo fue como el centro de una estrella. Protones y neutrones se juntaron en helio, hasta que se enfrió demasiado. El cálculo da un **25 %** de helio en peso, y el resto hidrógeno. Se mide en galaxias con muy pocas estrellas muertas que lo hayan alterado: sale un 24 o 25 %.']}],
intermedio:[
{t:'Cómo se calcula el helio',p:[
{pasos:[
['Equilibrio',r`Por encima de $10^{10}\ud{K}$, protones y neutrones se convierten unos en otros. El neutrón cuesta $1,293\ud{MeV}$ más.`],
['Congelación',r`Al segundo, a $k_BT\approx0,8\ud{MeV}$, los neutrinos dejan de reaccionar. Queda $\frac np=e^{-1,293/0,8}\approx\frac15$.`],
['Espera',r`El deuterio se rompe en cuanto se forma, porque hay más de mil millones de fotones por protón. Hay que esperar unos minutos, y algunos neutrones se desintegran: $\frac np\approx\frac17$.`],
['Cocción','Casi todos los neutrones acaban en helio-4.']]},
{f:r`Y=\frac{2n}{n+p}=\frac{2\cdot\frac17}{1+\frac17}=0,25`},
r`No se pasa de ahí: no hay núcleo estable de masa $5$ ni $8$, y el universo ya es demasiado tenue para el triple alfa.`]},
{t:'El deuterio, un termómetro de la materia',p:[
r`Cuantos más protones hubiera, más deuterio se habría gastado. Se mide en nubes lejanas: $2,5$ átomos por cada $100\,000$ de hidrógeno. Eso fija la materia ordinaria en un $5\ud{\%}$ de la densidad crítica. El fondo de microondas da **la misma cifra** por un camino sin relación alguna. En cambio, el litio observado en estrellas viejas es la tercera parte de lo calculado, y no se sabe por qué.`]},
{t:'El fondo de microondas',p:[
{f:r`T=2,725\ud{K}\,(1+z)\qquad\qquad z\approx1090`},
r`Es casi igual en todas direcciones. Tras descontar el movimiento del Sol ($370\ud{km/s}$), quedan manchas de una parte en cien mil. Son las semillas: donde había un poco más de materia, la gravedad fue juntando más, hasta hacer galaxias.`]}],
carrera:[
{t:'Por qué 3000 K y no 150 000',p:[
r`Ionizar el hidrógeno cuesta $13,6\ud{eV}$, que equivalen a $158\,000\ud{K}$. Pero por cada protón hay $1,6\cdot10^9$ fotones, y basta la cola de la distribución para seguir ionizando. Con la ecuación de Saha:`,
{f:r`\frac{x^2}{1-x}=\frac{1}{n_b}\left(\frac{m_ek_BT}{2\pi\hbar^2}\right)^{3/2}e^{-13,6\ud{eV}/k_BT}`},
r`La mitad está recombinada hacia $3700\ud{K}$. Como el último tramo va por un proceso de dos fotones, lento, la luz se libera a $z=1090$, $2970\ud{K}$.`]},
{t:'El sonido del universo',p:[
r`Antes de eso, fotones y materia ordinaria formaban un solo fluido. La gravedad lo comprimía, la presión de la luz lo devolvía: **ondas de sonido** a $c_s\approx\frac{c}{\sqrt3}$. Al liberarse la luz quedaron congeladas. Las que justo habían tenido tiempo de comprimirse una vez dan manchas de un grado: es el **primer pico** del espectro, en $\ell\approx220$.`,
{lista:[r`**Posición del primer pico**: la geometría. Es la que corresponde a un espacio plano.`,r`**Altura del segundo**: más bajo cuanta más materia ordinaria, que carga el rebote.`,r`**Altura del tercero**: pide materia oscura, que no siente la luz.`]},
r`Seis números bastan para describir miles de puntos medidos por Planck. La misma longitud, unos $150$ megapársecs hoy, se encuentra en la distribución de galaxias (oscilaciones acústicas de bariones), y sirve de **regla** para medir la expansión.`]},
{t:'El universo de radiación',p:[
r`En los primeros $50\,000$ años mandaba la radiación: $a\propto t^{1/2}$ y`,
{f:r`k_BT\approx\frac{1,56\ud{MeV}}{g_*^{1/4}}\sqrt{\frac{1\ud{s}}{t}}`},
r`con $g_*$ el número efectivo de tipos de partículas relativistas ($10,75$ hacia $1\ud{MeV}$). Los neutrinos se soltaron al segundo, antes de que electrones y positrones se aniquilaran y calentaran solo a los fotones. Por eso están más fríos: $T_\nu=\left(\frac{4}{11}\right)^{1/3}T_\gamma=1,95\ud{K}$. Aún nadie los ha detectado directamente, pero su efecto en el fondo de microondas da $2,99\pm0,17$ tipos.`]},
{t:'Inflación',p:[
r`Quedan dos preguntas. **Horizonte**: dos puntos del cielo separados más de un par de grados no habían podido intercambiar nada, y tienen la misma temperatura. **Planitud**: cualquier curvatura crece con el tiempo, así que para ser hoy tan plano tuvo que serlo al principio con decenas de cifras.`,
r`La **inflación** propone que, en la primera fracción de segundo, el espacio creció exponencialmente al menos $e^{60}$ veces. Lo que ve todo el cielo habría estado junto, y cualquier curvatura quedaría estirada. Además, las fluctuaciones cuánticas darían las semillas, casi iguales en todas las escalas. Planck mide $n_s=0,965\pm0,004$, ligeramente menor que $1$, como predicen los modelos sencillos. La prueba que falta son las ondas gravitatorias primordiales: por ahora hay un límite, $r<0,04$. Es la idea favorita, no un hecho demostrado.`]}]},
formulas:[
{n:'Temperatura del fondo',f:r`T=T_0(1+z)`,d:r`$T_0=2,725\ud{K}$.`},
{n:'Proporción de neutrones',f:r`\frac np=e^{-\frac{1,293\ud{MeV}}{k_BT}}`,d:'Mientras hay equilibrio.'},
{n:'Helio primordial',f:r`Y=\frac{2(n/p)}{1+n/p}`,d:'Fracción en masa si todos los neutrones van al helio.'},
{n:'Fotones por volumen',f:r`n_\gamma=20,3\ud{cm^{-3}}\cdot\left(\frac{T}{1\ud{K}}\right)^3`,d:'Cuerpo negro.'},
{n:'Edad y temperatura',f:r`k_BT\approx\frac{1,56\ud{MeV}}{g_*^{1/4}}\sqrt{\frac{1\ud{s}}{t}}`,d:'Época de radiación.'},
{n:'Fondo de neutrinos',f:r`T_\nu=\left(\frac{4}{11}\right)^{1/3}T_\gamma`,d:r`$1,95\ud{K}$ hoy.`}],
ejemplo:{t:'Cocinar helio',p:[
r`Los neutrinos se sueltan cuando $k_BT=0,80\ud{MeV}$. El deuterio aguanta a partir de unos $250\ud{s}$. La vida media del neutrón es $878\ud{s}$. Calcula la fracción de helio.`,
{pasos:[
['Al congelarse',r`$\frac np=e^{-1,293/0,80}=0,1986$.`],
['Fracción de neutrones',r`$\frac{0,1986}{1,1986}=0,1657$.`],
['Desintegración',r`$0,1657\cdot e^{-250/878}=0,1246$.`],
['Helio',r`Cada helio lleva dos neutrones y dos protones: $Y=2\cdot0,1246=0,249$.`]]}],
fin:['Un cuarto de la masa. Con cuatro tipos de neutrinos ligeros, el universo se habría expandido más deprisa, se habría congelado antes y habría cerca de un 1 % más de helio. Se sabía que son tres antes de que lo midieran los aceleradores.'],
comprueba:[['exp(-1.293/0.80)',0.1986,''],['0.1986/1.1986*exp(-250/878)',0.1246,''],['2*0.1986/1.1986*exp(-250/878)',0.249,'']]},
ejercicios:[
{nivel:'base',p:'Hoy el fondo está a 2,7 K. Cuando el universo era 10 veces más pequeño, ¿a qué temperatura estaba?',calc:'2.7[K]*10',r:27,u:'K',pista:'La temperatura va al revés que el tamaño.',sol:r`$2,7\cdot10=27\ud{K}$.`},
{nivel:'base',p:'Hay 411 fotones del fondo por cm³. ¿Cuántos miles hay en un vaso de 250 cm³?',calc:'411*250/1000',r:102.75,u:'',pista:'Multiplica y pasa a miles.',sol:r`$411\cdot250=102\,750$, es decir, $102,75$ miles.`},
{nivel:'intermedio',p:'¿En qué longitud de onda tiene el máximo el fondo de 2,725 K?',calc:'2.898[mm*K]/2.725[K]',r:1.063,u:'mm',pista:'Ley de Wien.',sol:r`$\frac{2,898}{2,725}=1,063\ud{mm}$.`},
{nivel:'intermedio',p:'Si al empezar la cocción hubiera un neutrón por cada 9 protones, ¿qué porcentaje de helio saldría?',calc:'2*(1/9)/(1+1/9)',r:20,u:'%',pista:r`$Y=\frac{2(n/p)}{1+n/p}$.`,sol:r`$\frac{2/9}{10/9}=0,2=20\ud{\%}$.`},
{nivel:'carrera',p:'¿Cuántos fotones hay por cada protón, si hay 411 por cm³ y 0,251 protones por m³, en miles de millones?',calc:'411e6/0.251/1e9',r:1.64,u:'',pista:'Pasa los fotones a metros cúbicos.',sol:r`$\frac{4,11\cdot10^8}{0,251}=1,64\cdot10^9$.`},
{nivel:'carrera',p:'¿Cuántos segundos tenía el universo a kT = 0,8 MeV, con g* = 10,75?',calc:'(1.56/(0.8*sqrt(sqrt(10.75))))^2',r:1.16,u:'',pista:'Despeja el tiempo.',sol:r`$\left(\frac{1,56}{0,8\cdot1,811}\right)^2=1,077^2=1,16\ud{s}$.`}],
errores:[
['Creer que el Big Bang explica el origen de todo','Describe cómo evolucionó desde un estado caliente y denso. El instante cero queda fuera.'],
['Pensar que el fondo de microondas viene de un lugar','Llega de todas partes, porque ocurrió en todas partes.'],
['Creer que la teoría es solo «las galaxias se alejan»','El helio y el fondo son pruebas independientes.'],
['Dar la inflación por demostrada','Encaja con los datos, pero falta una prueba directa.']],
test:[
['base','¿Qué es el fondo de microondas?',['Luz de cuando el universo tenía 380 000 años','Ruido de los satélites','Calor de las estrellas'],0,'La niebla se levantó.'],
['base','¿Cuánto helio se hizo en los primeros minutos?',['Casi nada','Un 25 % de la masa','Todo'],1,'El resto fue hidrógeno.'],
['base','¿Por qué el universo joven era opaco?',['Porque no había luz','Porque había polvo','Porque la luz chocaba con electrones sueltos'],2,'Como una niebla.'],
['intermedio','¿Por qué no se hicieron elementos pesados?',['No hay núcleos estables de masa 5 ni 8 y se enfriaba deprisa','Faltaba energía','No había protones'],0,'El triple alfa necesita tiempo y densidad.'],
['intermedio','¿Qué indica el deuterio?',['La edad del Sol','Cuánta materia ordinaria hay','La velocidad de expansión actual'],1,'Un 5 % de la densidad crítica.'],
['intermedio','¿Qué son las manchas del fondo?',['Galaxias cercanas','Errores del satélite','Las semillas de las galaxias'],2,'Una parte en cien mil.'],
['carrera','¿Por qué se recombina a 3000 K y no a 150 000?',['Porque hay muchísimos fotones por protón','Porque el helio lo impide','Por la gravedad'],0,'Basta la cola de la distribución.'],
['carrera','¿Qué dice la posición del primer pico?',['La masa del neutrino','Que el espacio es plano','La edad de las estrellas'],1,'Su tamaño angular es de un grado.'],
['carrera','¿Por qué los neutrinos están más fríos que los fotones?',['Porque tienen masa','Porque nacieron después','Porque no recibieron el calor de la aniquilación'],2,'Ya se habían soltado.']],
resumen:['Expansión, helio y fondo de microondas: tres pruebas independientes.',r`$T=T_0(1+z)$.`,'Un neutrón por cada siete protones da un 25 % de helio.','El fondo es la luz de hace 13 800 millones de años.','La inflación explica la uniformidad, pero falta probarla.'],
fuentes:[LT(29,'El Big Bang','29%3A_El_Big_Bang'),['OpenStax · El Big Bang','https://openstax.org/books/f%C3%ADsica-universitaria-volumen-3/pages/11-6-el-big-bang'],PLANCK,TONG,['Wikipedia · Nucleosíntesis primordial',wiki('Nucleos%C3%ADntesis_primordial')],['Wikipedia · Radiación de fondo de microondas',wiki('Radiaci%C3%B3n_de_fondo_de_microondas')]]
})

ampliar('F16.10',{
minutos:55,
pregunta:'¿De qué está hecho el 95 % del universo?',
clave:r`No lo sabemos. Un $5\ud{\%}$ es materia corriente: estrellas, gas, personas. Un $27\ud{\%}$ es **materia oscura**, que pesa pero no da luz ni la tapa. Y un $68\ud{\%}$ es **energía oscura**, que acelera la expansión. De las dos sabemos cuánto hay y qué hacen. Lo que son sigue siendo una pregunta abierta.`,
objetivos:['Enumerar las pruebas de la materia oscura.','Calcular masas con lentes gravitatorias.','Explicar qué se observó en 1998.','Distinguir lo medido de lo supuesto.'],
requiere:['F16.07','F16.08','F16.09','F15.09'],
abre:['F17.10'],
matematicas:[
{t:'Lo que falta para cuadrar',p:[
r`Si pesas a alguien vestido y la ropa pesa $2\ud{kg}$, el resto es la persona. Aquí es igual: se mide la masa **total** por su gravedad, se resta la que se ve y queda la otra. Fiarse del resultado exige que las dos medidas sean buenas y que la ley de la gravedad también.`]},
{nivel:'intermedio',t:'Una raíz cúbica',p:[
r`La materia se diluye como $(1+z)^3$ y la energía oscura no. ¿Cuándo valían igual? Cuando $(1+z)^3=\frac{\Omega_\Lambda}{\Omega_m}$, es decir, $1+z=\sqrt[3]{\frac{\Omega_\Lambda}{\Omega_m}}$.`]}],
niveles:{
base:[
{t:'El reparto',p:[
{figura:(()=>{
  // Reparto de la densidad del universo en una barra de 480 unidades de ancho.
  const P=[[.049,'var(--c2)'],[.266,'var(--c1)'],[.685,'var(--gris)']],pz=[];let x=40
  for(const [f,c] of P){const w=f*480;pz.push(['trazo',`M${x} 50H${x+w}V100H${x}Z`,{color:c,relleno:c}]);x+=w}
  pz.push(['texto',52,38,'materia corriente, 5 %',{ancla:'start'}],['texto',127,122,'materia oscura, 27 %'],['texto',355,122,'energía oscura, 68 %'])
  return esquema({alto:135,titulo:'De qué está hecho el universo',piezas:pz})
})(),pie:'Estrellas, planetas y personas están en la franja naranja. Y casi toda ella es gas entre galaxias.'}]},
{t:'Algo pesa y no se ve',p:[
'De noche, en la carretera, ves las luces de un coche moverse. No ves el coche, pero sabes que está. Con las galaxias pasa igual. En 1933, **Fritz Zwicky** miró un cúmulo de galaxias y vio que se movían tan deprisa que deberían escaparse. Algo invisible las sujetaba.',
{lista:['Las estrellas de fuera de las galaxias giran demasiado rápido.','Los cúmulos de galaxias desvían la luz más de lo que deberían.','El fondo de microondas solo cuadra si hay cinco veces más materia que la corriente.','Sin ella, las galaxias no habrían tenido tiempo de formarse.']},
'«Oscura» es mal nombre: sería mejor **transparente**. La luz la atraviesa. Te están cruzando partículas de ella ahora mismo, si es que son partículas.']},
{t:'El pedal del acelerador',p:[
'Lanza una piedra hacia arriba: frena. Todos esperaban que la expansión también fuera frenando, por la gravedad. En **1998**, dos equipos midieron supernovas lejanas para saber cuánto. Salieron **más débiles** de lo previsto, o sea, más lejos. La expansión no frena: desde hace unos 6000 millones de años, acelera. Es como si la piedra subiera cada vez más deprisa.',
'A lo que empuja lo llamamos energía oscura. Es un nombre, no una explicación.']}],
intermedio:[
{t:'Pesar con luz',p:[
r`La masa desvía la luz ([[F12.10]]): $\alpha=\frac{4GM}{c^2b}$, el doble de lo que daría Newton. Si dos galaxias están bien alineadas, la de atrás se ve como un **anillo** de radio`,
{f:r`\theta_E=\sqrt{\frac{4GM}{c^2}\frac{D_{LS}}{D_LD_S}}`},
r`($D_L$, $D_S$ y $D_{LS}$, distancias a la lente, a la fuente y entre ellas). Da la masa total, brille o no. En los cúmulos, las estrellas son un $2\ud{\%}$ de la masa; el gas caliente que emite rayos X, un $13\ud{\%}$; el resto, oscura.`]},
{t:'El cúmulo Bala',p:[
'Dos cúmulos se han atravesado. El gas de los dos chocó y se quedó frenado en medio. Las galaxias, muy separadas, pasaron de largo. ¿Y la masa, medida con lentes? Con las **galaxias**, no con el gas, que es la mayor parte de la materia visible. Así que hay algo que pesa y que no choca.']},
{t:'Qué podría ser',p:[
{tabla:{cab:['Candidato','Idea','Cómo va la búsqueda'],filas:[['WIMP','Partícula pesada que siente algo parecido a la fuerza débil','Detectores de toneladas de xenón bajo tierra: nada por ahora'],['Axión','Partícula ligerísima propuesta por otro motivo','Cavidades con imanes: se empiezan a explorar masas interesantes'],['Agujeros negros primordiales','Formados en el primer segundo','Casi todas las masas, descartadas como única explicación'],['Otra gravedad (MOND)','No hay materia; falla Newton a aceleraciones pequeñas','Acierta en galaxias, falla en cúmulos y en el fondo de microondas']]}},
'No pueden ser planetas ni gas frío: el deuterio y el fondo de microondas dicen que la materia corriente se queda en el 5 %. Y no pueden ser los neutrinos conocidos: son tan rápidos que habrían borrado las galaxias pequeñas.']},
{t:'Energía oscura',p:[
r`Lo más sencillo es la **constante cosmológica** $\Lambda$: una energía propia del vacío que no se diluye. Al crecer el universo, la materia se queda en minoría. La igualdad de densidades fue a`,
{f:r`1+z=\sqrt[3]{\frac{0,685}{0,315}}=1,30`},
'hace unos 3500 millones de años. Pero empezó a **acelerar** antes, a z = 0,63, hace unos 6000, porque la energía oscura empuja el doble de lo que pesa.']}],
carrera:[
{t:'Por qué acelera una presión negativa',p:[
r`En $\frac{\ddot a}{a}=-\frac{4\pi G}{3}\left(\rho+\frac{3P}{c^2}\right)$ hay aceleración si $w=\frac{P}{\rho c^2}<-\frac13$. Una energía del vacío de densidad constante cumple $\dd E=\rho c^2\dd V=-P\,\dd V$, así que $w=-1$. Con materia y $\Lambda$, el cambio ocurre cuando $\rho_m=2\rho_\Lambda$:`,
{f:r`1+z_{ac}=\sqrt[3]{\frac{2\Omega_\Lambda}{\Omega_m}}`}]},
{t:'El peor cálculo de la física',p:[
r`La teoría cuántica de campos sugiere que el vacío tiene energía: $\frac12\hbar\omega$ por cada modo. Sumando hasta la escala de Planck se obtiene una densidad unas $10^{120}$ veces mayor que la observada; con un corte en la escala de las partículas conocidas, unas $10^{55}$. Algo la anula casi del todo, y no se sabe qué. Una respuesta discutida es la **antrópica**: con una $\Lambda$ mucho mayor no habría galaxias ni quien preguntara.`]},
{t:'¿Es de verdad constante?',p:[
r`Se ensaya $w(a)=w_0+w_a(1-a)$; la constante cosmológica es $w_0=-1$, $w_a=0$. En $2025$, el proyecto **DESI**, con más de $14$ millones de galaxias y cuásares, encontró que sus datos junto con el fondo de microondas y las supernovas **prefieren** una energía oscura que se debilita con el tiempo, con una significación de $2,8$ a $4,2\,\sigma$ según qué supernovas se usen. No llega a las $5\,\sigma$ que se piden para un descubrimiento, y análisis posteriores muestran que depende mucho de los datos que se combinen. Es una pista seria, no un resultado.`]},
{t:'Buscar la partícula',p:[
r`Cerca del Sol hay unos $0,3$ a $0,4\ud{GeV/cm^3}$ de materia oscura: una partícula como un protón cada tres centímetros cúbicos, y a $230\ud{km/s}$. Un WIMP de masa $m_\chi$ daría a un núcleo de masa $m_N$ una energía de como mucho`,
{f:r`E_{\text{máx}}=\frac{2\mu^2v^2}{m_N}\qquad\qquad\mu=\frac{m_\chi m_N}{m_\chi+m_N}`},
r`decenas de keV. Los experimentos con xenón líquido (LZ, XENONnT) excluyen ya secciones eficaces de unos $2\cdot10^{-48}\ud{cm^2}$ para masas de $40\ud{GeV}$. Empiezan a ver los neutrinos del Sol rebotando en los núcleos: el «suelo de neutrinos», un fondo que no se puede apantallar.`,
r`Una partícula producida en equilibrio en el universo caliente deja una cantidad $\Omega h^2\approx\frac{3\cdot10^{-27}\ud{cm^3/s}}{\langle\sigma v\rangle}$. Para tener lo observado, $0,12$, hace falta $\langle\sigma v\rangle\approx3\cdot10^{-26}$, justo lo típico de la fuerza débil. Esa coincidencia, el «milagro WIMP», guio la búsqueda durante cuarenta años. Puede que fuera solo una coincidencia.`]},
{t:'Estructura',p:[
r`En la época de la materia, los contrastes $\delta=\frac{\delta\rho}{\rho}$ crecen como $a$. Desde $z=1090$ solo han podido multiplicarse por unos mil. La materia corriente partía de $10^{-5}$: hoy andaría por $10^{-2}$, y no habría galaxias. La oscura, que no siente la presión de la luz, había empezado antes y le preparó los pozos. Las simulaciones con materia oscura **fría** reproducen la red de filamentos y vacíos que se observa. A escala de galaxias enanas hay discrepancias, que pueden venir de las supernovas o de la propia materia oscura.`]}]},
formulas:[
{n:'Masa dinámica',f:r`M=\frac{v^2r}{G}`,d:'La que siente quien orbita.'},
{n:'Desviación de la luz',f:r`\alpha=\frac{4GM}{c^2b}`,d:r`$b$, distancia a la que pasa.`},
{n:'Radio de Einstein',f:r`\theta_E=\sqrt{\frac{4GM}{c^2}\frac{D_{LS}}{D_LD_S}}`,d:'Lente puntual y alineación perfecta.'},
{n:'Condición para acelerar',f:r`w=\frac{P}{\rho c^2}<-\frac13`,d:r`Para $\Lambda$, $w=-1$.`},
{n:'Comienzo de la aceleración',f:r`1+z_{ac}=\sqrt[3]{\frac{2\Omega_\Lambda}{\Omega_m}}`,d:'Universo plano.'}],
ejemplo:{t:'Un anillo de Einstein',p:[
r`Una galaxia a $1000$ megapársecs hace de lente de otra a $2000$, con $D_{LS}=1200$ (distancias angulares, que no se restan). El anillo tiene $1,5''$ de radio. ¿Cuánta masa encierra? Las estrellas suman $1,5\cdot10^{11}\,M_\odot$.`,
{pasos:[
['Ángulo',r`$\frac{1,5}{206\,265}=7,272\cdot10^{-6}\ud{rad}$.`],
['Distancias',r`$\frac{1000\cdot2000}{1200}=1667$ megapársecs, $5,143\cdot10^{25}\ud{m}$.`],
['Masa',r`$\frac{\theta_E^2c^2}{4G}\cdot5,143\cdot10^{25}=9,16\cdot10^{41}\ud{kg}$.`],
['En soles',r`$4,60\cdot10^{11}\,M_\odot$.`],
['Fracción oscura',r`$1-\frac{1,5}{4,6}=0,67$.`]]}],
fin:['Y eso en la parte central, donde más estrellas hay. Más afuera la fracción oscura pasa del 90 %. Cuadra con lo que dan las velocidades, que es un método distinto.'],
comprueba:[['(1.5/206265)^2*(2.99792e8)^2/(4*6.674e-11)*1000*2000/1200*3.0857e22/1.989e30/1e11',4.60,''],['1-1.5/4.6',0.674,'']]},
ejercicios:[
{nivel:'base',p:'Una galaxia pesa 100 unidades por su gravedad y se ven 15. ¿Qué porcentaje es oscuro?',calc:'(100-15)/100',r:85,u:'%',pista:'Resta y divide.',sol:r`$\frac{100-15}{100}=0,85=85\ud{\%}$.`},
{nivel:'base',p:'Si hay un 26,6 % de materia oscura y un 4,9 % de corriente, ¿cuántas veces más hay de la oscura?',calc:'26.6/4.9',r:5.43,u:'',pista:'Divide.',sol:r`$\frac{26,6}{4,9}=5,43$.`},
{nivel:'intermedio',p:'En una galaxia, las estrellas giran a 220 km/s donde la materia visible solo explica 110 km/s. ¿Cuántas veces más masa hay que la visible?',calc:'(220/110)^2',r:4,u:'',pista:r`$M\propto v^2$.`,sol:r`$2^2=4$: tres cuartas partes son oscuras.`},
{nivel:'intermedio',p:'¿A qué corrimiento z empezó la aceleración, con ΩΛ = 0,685 y Ωm = 0,315?',calc:'exp(ln(2*0.685/0.315)/3)-1',r:0.632,u:'',pista:r`$\sqrt[3]{\frac{2\Omega_\Lambda}{\Omega_m}}-1$.`,sol:r`$\sqrt[3]{4,349}-1=1,632-1=0,632$.`},
{nivel:'carrera',p:'¿Cuántos segundos de arco desvía el Sol (1,989·10³⁰ kg, radio 6,957·10⁸ m) la luz que lo roza?',calc:'4*6.674e-11*1.989e30/((2.99792e8)^2*6.957e8)*206265',r:1.75,u:'',pista:r`$\frac{4GM}{c^2R}$.`,sol:r`$\frac{5,310\cdot10^{20}}{6,253\cdot10^{25}}=8,49\cdot10^{-6}\ud{rad}=1,75''$.`},
{nivel:'carrera',p:'¿Qué energía máxima, en keV, da un WIMP de 100 GeV a 230 km/s a un núcleo de xenón de 122 GeV?',calc:'2*(100*122/222)^2*(230/299792)^2/122*1e6',r:29.1,u:'',pista:r`$\frac{2\mu^2v^2}{m_N}$, con $v$ en unidades de $c$.`,sol:r`$\mu=54,95\ud{GeV}$: $\frac{2\cdot3020\cdot5,886\cdot10^{-7}}{122}=2,91\cdot10^{-5}\ud{GeV}=29,1\ud{keV}$.`}],
errores:[
['Confundir materia oscura y energía oscura','Una agrupa y la otra separa. Solo comparten el adjetivo.'],
['Creer que la materia oscura son agujeros negros normales','Salieron de estrellas, y no hubo materia corriente bastante.'],
['Pensar que es un invento para tapar un fallo','La piden pruebas independientes, con la misma cantidad. Aun así, falta encontrarla.'],
['Creer que la energía oscura rompe las galaxias','En un sitio lleno de materia su efecto es despreciable.']],
test:[
['base','¿Qué parte del universo es materia corriente?',['Un 5 %','Un 50 %','Casi todo'],0,'El resto es oscuro.'],
['base','¿Qué hace la materia oscura?',['Brilla poco','Atrae sin dar luz','Repele a las galaxias'],1,'Solo la notamos por su gravedad.'],
['base','¿Qué se descubrió en 1998?',['Que el universo es eterno','Que la expansión frena','Que la expansión se acelera'],2,'Con supernovas lejanas.'],
['intermedio','¿Qué enseña el cúmulo Bala?',['Que la masa se separó del gas','Que el gas no pesa','Que las galaxias chocan'],0,'La mayor parte pasó de largo.'],
['intermedio','¿Por qué no pueden ser los neutrinos conocidos?',['Porque no existen','Porque son demasiado rápidos y ligeros','Porque brillan'],1,'Borrarían las estructuras pequeñas.'],
['intermedio','Al expandirse el universo, la densidad de la constante cosmológica…',['baja al cubo','sube','no cambia'],2,'Es propia del vacío.'],
['carrera','¿Qué condición debe cumplir w para acelerar?',['Ser menor que −1/3','Ser positivo','Valer cero'],0,'Presión muy negativa.'],
['carrera','¿Qué dicen los datos de DESI de 2025?',['Que la energía oscura no existe','Que hay indicios, sin llegar a 5σ, de que cambia con el tiempo','Que Λ es exactamente cero'],1,'Entre 2,8 y 4,2σ según las supernovas.'],
['carrera','¿Por qué hace falta materia oscura para que haya galaxias?',['Porque fabrica estrellas','Porque calienta el gas','Porque empezó a agruparse antes que la corriente'],2,'No sentía la presión de la luz.']],
resumen:['Cinco por ciento corriente, 27 % materia oscura, 68 % energía oscura.','Giro, lentes, cúmulos y fondo de microondas piden materia oscura.','Ninguna partícula candidata ha aparecido todavía.','La expansión se acelera desde hace unos 6000 millones de años.','Hay indicios, sin confirmar, de que la energía oscura cambia.'],
fuentes:[LT(28,'La evolución y distribución de las galaxias','28%3A_La_evoluci%C3%B3n_y_distribuci%C3%B3n_de_las_galaxias'),LT(29,'El Big Bang','29%3A_El_Big_Bang'),PLANCK,['Colaboración DESI (2025), segunda entrega de datos (en inglés)','https://arxiv.org/abs/2503.14738'],['Análisis de 2026 sobre si la energía oscura cambia (en inglés)','https://arxiv.org/abs/2602.11936'],['Wikipedia · Materia oscura',wiki('Materia_oscura')],['Wikipedia · Energía oscura',wiki('Energ%C3%ADa_oscura')]]
})
