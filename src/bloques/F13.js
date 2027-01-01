// Bloque F13 · Física cuántica
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-3/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t
const TONG=['David Tong, Universidad de Cambridge · Quantum Mechanics (en inglés)','https://www.damtp.cam.ac.uk/user/tong/quantum.html']
const TONGT=['David Tong, Universidad de Cambridge · Topics in Quantum Mechanics (en inglés)','https://www.damtp.cam.ac.uk/user/tong/topicsinqm.html']

ampliar('F13.01',{
minutos:45,
pregunta:'¿Por qué el sol te quema y una bombilla mucho más cercana no?',
clave:r`Porque la luz llega en **paquetes**, los fotones, y lo que cuenta es la energía de **cada uno**, no la cantidad. Un fotón ultravioleta puede romper una molécula de la piel. Uno de luz visible, no, aunque lleguen millones. Einstein lo dedujo en $1905$ de un experimento con metales, el **efecto fotoeléctrico**, y por eso recibió el Nobel.`,
objetivos:['Calcular la energía de un fotón.','Explicar el efecto fotoeléctrico.','Obtener la constante de Planck de unos datos.','Describir el efecto Compton.'],
requiere:['F08.09','F11.12'],
abre:['F13.02','F14.07','F17.08'],
matematicas:[
{t:'El número 1240',p:[
r`La energía de un fotón, en electronvoltios, es $\frac{1240}{\lambda}$ con $\lambda$ en nanómetros. Para luz roja de $620\ud{nm}$, $2\ud{eV}$. Para violeta de $413$, $3\ud{eV}$. A menor longitud de onda, más energía.`]},
{nivel:'intermedio',t:'Leer una recta',p:[
r`En $y=ax-b$, $a$ es la pendiente y el corte con el eje $x$ está en $\frac ba$. Si se dibuja la energía de los electrones frente a la frecuencia de la luz, la pendiente es $h$.`]}],
niveles:{
base:[
{t:'Arrancar electrones con luz',p:[
'Si iluminas un metal con la luz adecuada, salen electrones. Parece sencillo: la luz lleva energía y los empuja fuera. Pero al mirarlo con detalle pasan cosas muy raras.',
{tabla:{cab:['Lo que haces','Lo que se esperaba','Lo que pasa'],filas:[['Luz roja muy intensa sobre cinc','Que salgan, tarde o temprano','No sale ninguno, jamás'],['Luz ultravioleta muy débil','Que tarden horas en salir','Salen al instante'],['Más luz ultravioleta','Que salgan con más fuerza','Salen más, pero igual de rápidos']]}},
'Einstein lo entendió así. La luz es una lluvia de paquetes. Cada electrón se traga **uno**. Si trae bastante energía, sale. Si no, da igual que lluevan millones.',
'Es como una máquina expendedora que solo acepta una moneda por compra. Con una de dos euros sacas el refresco. Con mil monedas de diez céntimos, nada.']},
{t:'Los fotones en tu vida',p:[
{tabla:{cab:['Luz','Energía de un fotón','Qué puede hacer'],filas:[['Radio FM','0,000 000 4 eV','Mover electrones de una antena'],['Microondas','0,000 01 eV','Hacer girar moléculas de agua'],['Visible','1,7 a 3,3 eV','Activar la retina y la fotosíntesis'],['Ultravioleta del sol','3,3 a 4,3 eV','Romper enlaces del ADN'],['Rayos X','Miles de eV','Atravesar la piel y arrancar electrones']]}},
'Por eso las ondas de radio y de los móviles no dañan el ADN como los rayos X: a cada fotón le falta un millón de veces. Una placa solar, una cámara digital y el sensor de una puerta automática funcionan con fotones que liberan electrones, uno a uno.']}],
intermedio:[
{t:'La ecuación de Einstein',p:[
{f:r`E=hf=\frac{hc}{\lambda}\qquad\qquad E_{c,\max}=hf-\phi`},
r`$h=6,626\cdot10^{-34}\ud{J\,s}$ es la constante de Planck, y $\phi$, el **trabajo de extracción** de cada metal: $2,3\ud{eV}$ en el sodio, $4,3$ en el cinc, unos $5$ en el oro. Por debajo de la **frecuencia umbral**, $f_0=\frac\phi h$, no sale nada.`,
r`Se mide con un voltaje que frena los electrones. El **potencial de frenado** cumple $eV_f=hf-\phi$. Robert Millikan pasó diez años intentando demostrar que era falso, y en $1916$ obtuvo una recta perfecta.`,
{figura:grafica({x:[0,15],y:[0,4],ejeX:'frecuencia (10¹⁴ Hz)',ejeY:'energía de los electrones (eV)',titulo:'Energía máxima de los electrones según la frecuencia de la luz',series:[{puntos:[[5.51,0],[15,.41357*15-2.28]],nombre:'sodio'},{puntos:[[10.4,0],[15,.41357*15-4.3]],nombre:'cinc'}],marcas:[{x:5.51,y:0,texto:'umbral'}]}),pie:'Las dos rectas tienen la misma pendiente, la constante de Planck, sea cual sea el metal.'}]},
{t:'Fotones por segundo',p:[
r`Un haz de potencia $P$ lleva $\frac{P}{hf}$ fotones por segundo. Un puntero de $1\ud{mW}$, tres mil billones. Con tantos, el grano no se nota. El ojo, adaptado a la oscuridad, percibe un destello de unos pocos fotones en la retina.`,
r`El fotón lleva también **momento**, $p=\frac{hf}{c}=\frac{h}{\lambda}$. La luz empuja: la presión del sol sobre una superficie que lo absorbe es de $4,5$ millonésimas de pascal.`]}],
carrera:[
{t:'Compton: los fotones chocan',p:[
r`En $1923$, Arthur Compton lanzó rayos X contra grafito. Parte salía con **mayor** longitud de onda, según el ángulo:`,
{f:r`\lambda'-\lambda=\frac{h}{m_ec}\,(1-\cos\theta)`},
r`Es justo lo que da un choque entre bolas de billar relativistas, un fotón con energía $hf$ y momento $\frac h\lambda$ contra un electrón casi libre ([[F12.07]]). Una onda clásica haría vibrar al electrón a su misma frecuencia, y no cambiaría. Tras este experimento casi nadie dudó de los fotones.`]},
{t:'Lo que prueba y lo que no',p:[
r`El efecto fotoeléctrico se puede explicar casi entero con una onda clásica y átomos **cuánticos**. La tasa de transiciones sale bien, y la condición $hf=\phi+E_c$, también. La prueba de que la propia luz está cuantizada es más sutil. Se envía luz de un solo átomo a un espejo semitransparente con un detector a cada lado. Los dos **nunca** saltan a la vez. Grangier, Roger y Aspect lo midieron en $1986$. Una onda se partiría en dos.`,
r`Se resume con $g^{(2)}(0)$, la probabilidad de detectar dos a la vez comparada con la del azar. Para un láser es $1$, para una lámpara, $2$, porque los fotones llegan en grupos, y para un solo átomo, $0$.`]},
{t:'Detalles de un metal real',p:[
r`La relación con los electrones del metal es la de un gas de Fermi ([[F08.08]]): $\phi$ es la distancia entre la energía de Fermi y el vacío. Los electrones que estaban más abajo salen con menos energía. Si se mide la energía **y** el ángulo de salida de cada uno, se reconstruyen las bandas del sólido. Es la técnica **ARPES**, una de las más potentes de la física de materiales.`,
r`El potencial de frenado que se mide depende del trabajo de extracción del **colector**, no del que emite: $eV_f=hf-\phi_{\text{colector}}$. Los dos metales están conectados y sus niveles de Fermi se igualan. Muchos libros no lo cuentan.`]}]},
formulas:[
{n:'Energía de un fotón',f:r`E=hf=\frac{hc}{\lambda}`,d:r`$hc=1239,8\ud{eV\,nm}$.`},
{n:'Efecto fotoeléctrico',f:r`E_{c,\max}=hf-\phi`,d:r`$\phi$, trabajo de extracción.`},
{n:'Momento de un fotón',f:r`p=\frac h\lambda=\frac Ec`,d:'Sin masa, pero con empuje.'},
{n:'Dispersión de Compton',f:r`\Delta\lambda=\frac{h}{m_ec}(1-\cos\theta)`,d:r`$\frac{h}{m_ec}=2,426\ud{pm}$.`}],
ejemplo:{t:'Una lámpara sobre sodio',p:[
r`Se ilumina sodio, de $\phi=2,28\ud{eV}$, con $2,0\ud{mW}$ de luz de $400\ud{nm}$. Halla la energía máxima y la velocidad de los electrones, la longitud de onda umbral y la corriente si uno de cada mil fotones arranca un electrón.`,
{pasos:[
['Fotón',r`$\frac{1239,8}{400}=3,10\ud{eV}$.`],
['Electrones',r`$3,10-2,28=0,82\ud{eV}$. $v=\sqrt{\frac{2\cdot0,82\cdot1,602\cdot10^{-19}}{9,109\cdot10^{-31}}}=5,4\cdot10^5\ud{m/s}$.`],
['Umbral',r`$\frac{1239,8}{2,28}=544\ud{nm}$, luz verde.`],
['Corriente',r`$\frac{2,0\cdot10^{-3}}{3,10\cdot1,602\cdot10^{-19}}=4,03\cdot10^{15}$ fotones por segundo. Uno de cada mil: $0,65\ud{\mu A}$.`]]}],
fin:['Con luz amarilla o roja no saldría nada, ni con un foco de mil vatios. Con el doble de luz violeta, saldría el doble de corriente, pero cada electrón tendría los mismos 0,82 electronvoltios.'],
comprueba:[['6.62607e-34[J*s]*2.99792e8[m/s]/(400[nm])',3.0996,'eV'],['sqrt(2*0.82[eV]/(9.109e-31[kg]))/1e5',5.371,'m/s'],['6.62607e-34[J*s]*2.99792e8[m/s]/(2.28[eV])',543.8,'nm'],['2[mW]/(3.0996[eV])*1e-3*1.602e-19[C]',0.645,'μA'],['1361[W/m^2]/(2.998e8[m/s])',4.54,'μPa']]},
ejercicios:[
{nivel:'base',p:'Con la regla del 1240, ¿qué energía tiene un fotón de 496 nm, en eV?',calc:'1240/496',r:2.5,u:'',pista:r`$\frac{1240}{\lambda}$.`,sol:r`$\frac{1240}{496}=2,5\ud{eV}$.`},
{nivel:'base',p:'Un metal necesita 4 eV. Le llegan fotones de 5,5 eV. ¿Con cuánta energía salen los electrones, en eV?',calc:'5.5-4',r:1.5,u:'',pista:'Resta.',sol:r`$5,5-4=1,5\ud{eV}$.`},
{nivel:'intermedio',p:'Con luz de 250 nm se frena a los electrones de un metal con 0,66 V. ¿Cuánto vale su trabajo de extracción, en eV?',calc:'1239.8/250-0.66',r:4.3,u:'',pista:r`$\phi=\frac{hc}{\lambda}-eV_f$.`,sol:r`$4,96-0,66=4,3\ud{eV}$: cinc.`},
{nivel:'intermedio',p:'¿Cuántos fotones por segundo emite un puntero verde de 5 mW y 532 nm, en miles de billones (10¹⁵)?',calc:'5e-3*532e-9/(6.626e-34*2.998e8)/1e15',r:13.4,u:'',pista:r`$\frac{P\lambda}{hc}$.`,sol:r`$\frac{5\cdot10^{-3}\cdot5,32\cdot10^{-7}}{1,986\cdot10^{-25}}=1,34\cdot10^{16}$: $13,4$ miles de billones.`},
{nivel:'carrera',p:'Un fotón de 100 keV rebota hacia atrás en un electrón (511 keV). ¿Qué energía le queda, en keV?',calc:'100/(1+2*100/511)',r:71.9,u:'',pista:r`$E'=\frac{E}{1+\frac{E}{mc^2}(1-\cos\theta)}$.`,sol:r`$\frac{100}{1,391}=71,9\ud{keV}$. El electrón se lleva el resto.`},
{nivel:'carrera',p:'Una vela solar de 1000 m² refleja toda la luz, 1361 W/m². ¿Qué fuerza nota, en mN?',calc:'2*1361[W/m^2]*1000[m^2]/(2.998e8[m/s])',r:9.08,u:'mN',pista:'Al reflejar, el momento que recibe es el doble.',sol:r`$\frac{2\cdot1361\cdot1000}{2,998\cdot10^8}=9,08\cdot10^{-3}\ud{N}=9,08\ud{mN}$.`}],
errores:[
['Creer que más luz da electrones más rápidos','Da más electrones. Su energía depende de la frecuencia.'],
['Pensar que dos fotones débiles suman para arrancar un electrón','Con luz normal no ocurre casi nunca. Solo con láseres muy intensos.'],
['Confundir fotón rojo con fotón débil de una bombilla floja','La energía de cada fotón rojo es la misma en una bombilla que en un faro.']],
test:[
['base','Luz roja no arranca electrones de un metal. ¿Qué haces?',['Poner más luz roja','Usar luz ultravioleta','Esperar más tiempo'],1,'Hace falta más energía por fotón.'],
['base','¿Qué fotón tiene más energía?',['Uno de rayos X','Uno de radio','Uno de luz visible'],0,'El de menor longitud de onda.'],
['base','Duplicas la intensidad de una luz que ya arranca electrones. ¿Qué cambia?',['Salen más rápidos','No cambia nada','Salen el doble de electrones'],2,'El doble de fotones.'],
['intermedio','¿Qué es la pendiente de la recta de energía frente a frecuencia?',['El trabajo de extracción','La carga del electrón','La constante de Planck'],2,'Es igual para todos los metales.'],
['intermedio','¿Qué es el trabajo de extracción?',['La energía mínima para sacar un electrón','La energía del fotón','El voltaje de la lámpara'],0,'Depende del metal.'],
['intermedio',r`La longitud de onda de un fotón se reduce a la mitad. ¿Qué le pasa a su momento?`,['Se reduce a la mitad','Se duplica','No tiene momento'],1,r`$p=\frac h\lambda$.`],
['carrera','¿Qué demuestra de verdad que la luz está cuantizada?',['La recta de Millikan','Que dos detectores nunca saltan a la vez con un solo fotón','Que hay una frecuencia umbral'],1,'El resto admite una explicación con ondas y átomos cuánticos.'],
['carrera','¿Por qué sale luz con mayor longitud de onda en el efecto Compton?',['Porque el fotón cede energía al electrón','Porque la luz se frena','Porque el grafito está caliente'],0,'Es un choque.'],
['carrera','¿De qué trabajo de extracción depende el potencial de frenado medido?',['Del promedio de los dos','Del metal iluminado','Del colector'],2,'Porque los niveles de Fermi se igualan.']],
resumen:[r`La luz se intercambia en fotones de energía $hf$ y momento $\frac h\lambda$.`,r`En un metal, $E_c=hf-\phi$: la frecuencia decide si salen y con qué energía; la intensidad, cuántos.`,'En el efecto Compton, el fotón choca y pierde energía.'],
fuentes:[['OpenStax · Física universitaria, 6.2 Efecto fotoeléctrico',OS+'6-2-efecto-fotoelectrico'],['OpenStax · Física universitaria, 6.3 El efecto Compton',OS+'6-3-el-efecto-compton'],['Wikipedia · Efecto fotoeléctrico',wiki('Efecto_fotoel%C3%A9ctrico')]]
})

ampliar('F13.02',{
minutos:45,
pregunta:'Si lanzas electrones de uno en uno contra dos rendijas, ¿por cuál pasa cada uno?',
clave:r`La pregunta no tiene respuesta. Cada electrón deja **un punto** en la pantalla, como una bola. Pero cuando han llegado miles, los puntos dibujan las franjas de una **onda** que ha pasado por las dos rendijas. Y si miras por cuál pasa, las franjas desaparecen. Según Richard Feynman, este experimento contiene el único misterio de la mecánica cuántica.`,
objetivos:['Describir el experimento de la doble rendija con partículas.','Calcular longitudes de onda de De Broglie.','Explicar por qué no vemos ondas en los objetos grandes.','Relacionar amplitudes y probabilidades.'],
requiere:['F13.01','F10.06'],
abre:['F13.03','F13.04','F14.02'],
matematicas:[
{t:'Sumar flechas antes de elevar al cuadrado',p:[
r`Dos caminos con amplitudes $1$ y $1$. Si se suman a favor, $(1+1)^2=4$. En contra, $(1-1)^2=0$. La media es $2$, como si fueran por separado. Interferir es repartir de otra forma: en unos sitios el cuádruple, y en otros nada.`]},
{nivel:'intermedio',t:'Velocidad a partir de la energía',p:[
r`$p=\sqrt{2mE}$. Para electrones acelerados con un voltaje $V$, $\lambda=\frac{h}{\sqrt{2meV}}=\frac{1,226\ud{nm}}{\sqrt V}$, con $V$ en voltios. Con $100\ud{V}$, $0,12\ud{nm}$: el tamaño de un átomo.`]}],
niveles:{
base:[
{t:'Tres experimentos iguales',p:[
'Una pared con dos rendijas y una pantalla detrás.',
{tabla:{cab:['Lanzas…','Cómo llega','Qué se ve al final'],filas:[['Canicas','De una en una, enteras','Dos montones, uno tras cada rendija'],['Olas','Repartidas por todas partes','Franjas: aquí mucho, aquí nada'],['Electrones','De uno en uno, enteros','¡Franjas!']]}},
'Los electrones llegan como canicas y se reparten como olas. Y no es que se estorben entre ellos: si lanzas **uno al día**, al cabo de años tendrías las mismas franjas.',
{figura:(()=>{
  // Impactos sacados al azar, con semilla fija, de una figura de doble rendija: franjas dentro de una envolvente.
  let s=11;const az=()=>{s=s*16807%2147483647;return s/2147483647},P=x=>{const a=Math.PI*x/90||1e-9;return Math.cos(Math.PI*x/34)**2*(Math.sin(a)/a)**2},pz=[]
  const nube=(x0,n)=>{let k=0;while(k<n){const x=170*az()-85;if(az()<P(x)){pz.push(['circulo',+(x0+x).toFixed(1),+(25+150*az()).toFixed(1),.8,{color:'var(--c1)',relleno:'var(--c1)'}]);k++}}}
  for(const [x0,n] of [[95,25],[280,200],[465,1800]]){pz.push(['trazo',`M${x0-88} 20h176v160h-176z`,{color:'var(--gris)'}]);nube(x0,n);pz.push(['texto',x0,203,n+' electrones'])}
  return esquema({alto:215,titulo:'Impactos de electrones tras una doble rendija',piezas:pz})
})(),pie:'Con pocos impactos parece puro azar. Con muchos, aparecen las franjas.'}]},
{t:'Todo es onda, también tú',p:[
'En 1924, Louis de Broglie propuso que **todo** lo que se mueve tiene una onda asociada. Cuanto más pesado y más rápido, más corta es la onda.',
{tabla:{cab:['Qué','Su longitud de onda'],filas:[['Electrón de un microscopio','Mucho menor que un átomo'],['Electrón dentro de un átomo','Como el átomo'],['Neutrón de un reactor','Como la distancia entre átomos'],['Pelota de tenis en un saque','Un billón de billones de veces menor que un átomo']]}},
'No notas tu onda porque ninguna rendija es tan pequeña. Pero con moléculas de miles de átomos ya se han visto franjas.',
'¿Y si pones un detector en las rendijas para ver por cuál pasa? Lo verás pasar por una o por otra. Y ya no habrá franjas. Saberlo lo cambia todo.']}],
intermedio:[
{t:'La longitud de onda de De Broglie',p:[
{f:r`\lambda=\frac hp\qquad\qquad f=\frac Eh`},
r`La confirmaron en $1927$ Davisson y Germer, con electrones rebotados en un cristal de níquel, y G. P. Thomson, que los hizo pasar por láminas finas. Su padre, J. J. Thomson, había recibido el Nobel por demostrar que el electrón es una partícula. El hijo, por demostrar que es una onda.`,
r`Con esa idea se entiende a **Bohr**: en un átomo solo caben órbitas en las que la onda se cierra sobre sí misma, $2\pi r=n\lambda$. Es un modelo superado ([[F13.09]]), pero la intuición de la onda estacionaria es buena. Y se entiende el **microscopio electrónico**: con ondas cien mil veces más cortas que las de la luz, se ven átomos.`]},
{t:'Las franjas',p:[
r`Con rendijas a distancia $d$, los máximos están en $d\operatorname{sen}\theta=n\lambda$, como con la luz ([[F10.06]]). Lo que interfiere es la **amplitud de probabilidad** $\psi$. La probabilidad de llegar a un punto es`,
{f:r`P=|\psi_1+\psi_2|^2\ne|\psi_1|^2+|\psi_2|^2`},
r`En la práctica clásica, las probabilidades de caminos alternativos se suman. En la cuántica se suman las amplitudes, si los caminos son **indistinguibles**.`]}],
carrera:[
{t:'Por qué mirar borra las franjas',p:[
r`No es que el detector dé un golpe. Lo decisivo es que quede **registro**. Si el entorno acaba en un estado $|D_1\rangle$ o $|D_2\rangle$ según la rendija,`,
{f:r`P=|\psi_1|^2+|\psi_2|^2+2\operatorname{Re}\left(\psi_1^*\psi_2\,\langle D_1|D_2\rangle\right)`},
r`Si los dos registros se distinguen del todo, $\langle D_1|D_2\rangle=0$ y las franjas desaparecen, las lea alguien o no. Con información parcial quedan franjas más tenues. La visibilidad $V$ y la distinguibilidad $D$ cumplen $D^2+V^2\le1$.`,
r`Los objetos grandes dejan registro sin parar: cada molécula de aire y cada fotón que rebotan en ellos se llevan la información. Es la **decoherencia**. En una mota de polvo destruye la interferencia en mucho menos de una billonésima de segundo. No hace falta ninguna frontera entre lo cuántico y lo clásico.`]},
{t:'Ondas y paquetes',p:[
r`Una partícula libre con momento exacto es $\psi=e^{i(kx-\omega t)}$, con $p=\hbar k$ y $E=\hbar\omega$. De $E=\frac{p^2}{2m}$, $\omega=\frac{\hbar k^2}{2m}$. La velocidad de **fase** es $\frac{\omega}{k}=\frac v2$, y no significa nada. La de **grupo**, $\frac{\dd\omega}{\dd k}=\frac{\hbar k}{m}=v$, es la de la partícula. Como $\omega$ no es proporcional a $k$, los paquetes se **ensanchan** con el tiempo, incluso en el vacío.`]},
{t:'Hasta dónde llega',p:[
r`Se han visto franjas con neutrones, átomos, la molécula $\mathrm{C_{60}}$ ($1999$) y moléculas de más de $25\,000$ unidades de masa ($2019$). Para estas, $\lambda$ es cien mil veces menor que la propia molécula. Con átomos fríos se fabrican **interferómetros** que miden la gravedad con nueve cifras. Cada átomo cae a la vez por dos caminos separados por centímetros.`]}]},
formulas:[
{n:'Longitud de onda de De Broglie',f:r`\lambda=\frac hp`,d:r`Si es relativista, $p=\gamma mv$.`},
{n:'Electrones acelerados',f:r`\lambda=\frac{h}{\sqrt{2meV}}=\frac{1,226\ud{nm}}{\sqrt{V}}`,d:r`$V$ en voltios, hasta unos pocos miles.`},
{n:'Máximos de la doble rendija',f:r`d\operatorname{sen}\theta=n\lambda`,d:r`$d$, separación de las rendijas.`},
{n:'Interferencia',f:r`P=|\psi_1+\psi_2|^2`,d:'Si no queda registro del camino.'}],
ejemplo:{t:'El cristal de níquel',p:[
r`Davisson y Germer lanzaron electrones de $54,0\ud{eV}$ contra níquel. Las filas de átomos de la superficie distan $0,215\ud{nm}$. ¿En qué ángulo debía aparecer el primer máximo? ¿Y cuál es la longitud de onda de una pelota de $58\ud{g}$ a $60\ud{m/s}$?`,
{pasos:[
['Momento',r`$54,0\ud{eV}=8,65\cdot10^{-18}\ud{J}$. $p=\sqrt{2mE}=3,97\cdot10^{-24}\ud{kg\,m/s}$.`],
['Longitud de onda',r`$\frac{6,626\cdot10^{-34}}{3,97\cdot10^{-24}}=0,167\ud{nm}$.`],
['Ángulo',r`$\operatorname{sen}\theta=\frac{0,167}{0,215}=0,776$, $\theta=50,9^\circ$.`],
['La pelota',r`$\frac{6,626\cdot10^{-34}}{0,058\cdot60}=1,9\cdot10^{-34}\ud{m}$.`]]}],
fin:['Midieron 50 grados. El grado de diferencia se debe a que el electrón se acelera un poco al entrar en el metal. Y lo encontraron por accidente: una botella de aire líquido explotó, oxidó la muestra, y al limpiarla calentándola se formaron los cristales grandes que hacían falta.'],
comprueba:[['6.62607e-34[J*s]/sqrt(2*9.109e-31[kg]*54[eV])',0.1669,'nm'],['asen(0.1669/0.215)',50.9,'°'],['6.626e-34[J*s]/(0.058[kg]*60[m/s])*1e25',1.904,'nm'],['6.62607e-34[J*s]/sqrt(2*9.109e-31[kg]*1[eV])',1.2264,'nm']]},
ejercicios:[
{nivel:'base',p:'Dos amplitudes iguales de valor 3 se suman a favor. ¿Cuántas veces mayor es el resultado que con una sola?',calc:'(3+3)^2/3^2',r:4,u:'',pista:'Suma primero y eleva después.',sol:r`$\frac{36}{9}=4$.`},
{nivel:'base',p:'Un electrón va el triple de rápido. ¿Por cuánto se divide su longitud de onda?',calc:'3/1',r:3,u:'',pista:'Es inversamente proporcional a la velocidad.',sol:r`Se divide entre $3$.`},
{nivel:'intermedio',p:'¿Qué longitud de onda tienen electrones acelerados con 400 V?',calc:'1.226[nm]/sqrt(400)',r:0.0613,u:'nm',pista:r`$\frac{1,226}{\sqrt V}$.`,sol:r`$\frac{1,226}{20}=0,0613\ud{nm}$.`},
{nivel:'intermedio',p:'Un neutrón (1,675·10⁻²⁷ kg) va a 2200 m/s. ¿Cuál es su longitud de onda?',calc:'6.626e-34[J*s]/(1.675e-27[kg]*2200[m/s])',r:0.18,u:'nm',pista:r`$\frac{h}{mv}$.`,sol:r`$\frac{6,626\cdot10^{-34}}{3,685\cdot10^{-24}}=1,80\cdot10^{-10}\ud{m}=0,18\ud{nm}$: perfecto para estudiar cristales.`},
{nivel:'carrera',p:'¿Qué longitud de onda tiene un electrón de 300 keV en un microscopio? Ten en cuenta la relatividad (mc² = 511 keV). En picómetros.',calc:'1239.84/sqrt(300^2+2*300*511)',r:1.97,u:'',pista:r`$pc=\sqrt{E_c^2+2E_cmc^2}$ y $hc=1239,84\ud{keV\,pm}$.`,sol:r`$pc=\sqrt{90\,000+306\,600}=629,8\ud{keV}$. $\frac{1239,84}{629,8}=1,97\ud{pm}$.`},
{nivel:'carrera',p:'Un detector distingue las rendijas con D = 0,6. ¿Qué visibilidad pueden tener como mucho las franjas?',calc:'sqrt(1-0.36)',r:0.8,u:'',pista:r`$D^2+V^2\le1$.`,sol:r`$\sqrt{1-0,36}=0,8$.`}],
errores:[
['Decir que el electrón se parte en dos','Siempre se detecta entero. Lo que pasa por las dos rendijas es la amplitud.'],
['Creer que las franjas se deben a que los electrones chocan entre sí','Salen igual si van de uno en uno.'],
['Pensar que hace falta una persona que mire','Basta con que quede registro en cualquier parte, aunque nadie lo lea.']],
test:[
['base','¿Cómo llega cada electrón a la pantalla?',['Extendido como una ola','En un punto','En dos puntos a la vez'],1,'Las franjas salen al juntar muchos.'],
['base','¿Qué pasa si detectas por qué rendija pasa?',['Desaparecen las franjas','Aparecen más franjas','Nada'],0,'El camino deja de ser indistinguible.'],
['base','¿Por qué no se nota la onda de una pelota?',['Porque no tiene','Porque gira','Porque es inmensamente corta'],2,'Mucho menor que cualquier cosa conocida.'],
['intermedio','¿Qué se suma en la doble rendija?',['Las probabilidades','Las energías','Las amplitudes'],2,'Y después se eleva al cuadrado.'],
['intermedio','¿Por qué ve átomos un microscopio electrónico?',['Porque los electrones tienen ondas muy cortas','Porque aumenta la luz','Porque los electrones son más pequeños que los átomos'],0,'La luz visible es miles de veces más larga.'],
['intermedio','¿Qué velocidad de una onda de materia es la de la partícula?',['La de fase','La de grupo','La de la luz'],1,r`$\frac{\dd\omega}{\dd k}$.`],
['carrera',r`¿Cuándo desaparece el término de interferencia?`,[r`Cuando $\langle D_1|D_2\rangle=1$`,r`Cuando $\langle D_1|D_2\rangle=0$`,'Cuando alguien lee el resultado'],1,'Registros perfectamente distinguibles.'],
['carrera','¿Qué es la decoherencia?',['La pérdida de interferencia por el contacto con el entorno','Un fallo del detector','El ensanchamiento de un paquete'],0,'Explica por qué el mundo cotidiano parece clásico.'],
['carrera','¿Por qué se ensancha un paquete de ondas de un electrón libre?',['Por el rozamiento','Porque se carga','Porque cada componente va a distinta velocidad'],2,'Hay dispersión incluso en el vacío.']],
resumen:[r`Toda partícula tiene una onda de longitud $\lambda=\frac hp$.`,'Las partículas se detectan enteras, pero su probabilidad se reparte como una onda.','Se suman las amplitudes de los caminos indistinguibles.','Cualquier registro del camino borra la interferencia.'],
fuentes:[['OpenStax · Física universitaria, 6.5 Las ondas de materia de De Broglie',OS+'6-5-las-ondas-de-materia-de-de-broglie'],['OpenStax · Física universitaria, 6.6 Dualidad onda-partícula',OS+'6-6-dualidad-onda-particula'],['Wikipedia · Experimento de la doble rendija',wiki('Experimento_de_la_doble_rendija')],['Wikipedia · Experimento de Davisson-Germer',wiki('Experimento_de_Davisson-Germer')]]
})

ampliar('F13.03',{
minutos:40,
pregunta:'¿Por qué no se caen los electrones al núcleo, si los atrae?',
clave:r`Porque encerrar un electrón en un sitio pequeño lo obliga a moverse deprisa. Cuanto más definida está la **posición**, menos lo está el **momento**, y al revés. No es un defecto de los aparatos: es una propiedad de las ondas. El tamaño de los átomos es el equilibrio entre la atracción y esa agitación obligada.`,
objetivos:['Enunciar el principio con precisión.','Estimar tamaños y energías con él.','Distinguirlo del efecto de medir.','Usar la relación entre energía y tiempo.'],
requiere:['F13.02','F09.08'],
abre:['F13.04','F13.07'],
matematicas:[
{t:'Qué quiere decir Δ',p:[
r`$\Delta x$ es la **desviación típica**: lo que se alejan los resultados de su media, más o menos. Si al medir mil veces la posición se obtiene $5\ud{nm}$ con una dispersión de $0,2$, $\Delta x=0,2\ud{nm}$.`]},
{nivel:'intermedio',t:'La constante reducida',p:[
r`$\hbar=\frac{h}{2\pi}=1,055\cdot10^{-34}\ud{J\,s}$. Un truco útil: $\hbar c=197,3\ud{eV\,nm}$, y $\frac{\hbar^2}{m_e}=0,0762\ud{eV\,nm^2}$.`]}],
niveles:{
base:[
{t:'Un trato que no se puede regatear',p:[
'Toca una nota larga en un piano: sabes muy bien **qué nota** es, pero no «en qué instante» ocurre, porque dura. Da un golpe seco: sabes el instante, pero no es ninguna nota concreta. No puedes tener las dos cosas a la vez. Le pasa a cualquier onda.',
'Como las partículas son también ondas, les pasa lo mismo con la posición y la velocidad.',
{tabla:{cab:['Si confinas…','En un espacio de…','Se agita, como poco, a…'],filas:[['Un electrón','Un átomo','Cientos de kilómetros por segundo'],['Un protón','Un núcleo','Miles de kilómetros por segundo'],['Una bacteria','Una micra','Nada que se pueda medir'],['Un coche','Un garaje','Nada que se pueda medir']]}},
'Por eso no lo notas en tu vida diaria, pero es lo que da tamaño a los átomos.']},
{t:'No es torpeza',p:[
'A veces se explica diciendo que, para ver un electrón, hay que iluminarlo, y la luz lo empuja. Eso es verdad, pero no es la razón de fondo. Aunque la medida fuera perfecta, el electrón **no tiene** a la vez una posición y una velocidad exactas.',
'Si preparas mil electrones de forma idéntica, mides la posición en quinientos y la velocidad en los otros quinientos, las dos listas de resultados salen dispersas. Y el producto de las dos dispersiones nunca baja de cierto número. Nadie ha empujado nada: a cada electrón solo se le ha medido una cosa.',
'Otra consecuencia: nada puede estar **del todo quieto** en un sitio. Ni en el cero absoluto. El helio, por eso, no se congela nunca a presión normal.']}],
intermedio:[
{t:'La desigualdad',p:[
{f:r`\Delta x\,\Delta p\ge\frac\hbar2`},
r`**Estimar.** Un electrón en una región de tamaño $L$ tiene $p\sim\frac\hbar L$ y energía cinética $\frac{\hbar^2}{2mL^2}$. Con $L=0,1\ud{nm}$ son unos $4\ud{eV}$, la escala de la química. Un protón en un núcleo, con $L=2\ud{fm}$, unos $5\ud{MeV}$, la escala nuclear. Un **electrón** en un núcleo tendría unos $100\ud{MeV}$: no puede estar ahí.`,
r`**El átomo de hidrógeno.** $E(r)=\frac{\hbar^2}{2mr^2}-\frac{e^2}{4\pi\varepsilon_0r}$. Es mínima en`,
{f:r`r=\frac{4\pi\varepsilon_0\hbar^2}{me^2}=0,0529\ud{nm}\qquad\qquad E=-13,6\ud{eV}`},
r`Salen exactos por suerte en la elección de los factores, pero la idea es correcta.`,
{figura:grafica({x:[.02,.3],y:[-30,45],ejeX:'radio (nm)',ejeY:'energía (eV)',titulo:'Energía de un electrón confinado alrededor de un protón',series:[{puntos:Array.from({length:281},(_,i)=>.02+i/1000).map(x=>[x,.0381/x**2]).filter(p=>p[1]<=45),nombre:'agitación',raya:true},{puntos:Array.from({length:281},(_,i)=>.02+i/1000).map(x=>[x,-1.44/x]).filter(p=>p[1]>=-30),nombre:'atracción',raya:true},{puntos:Array.from({length:281},(_,i)=>.02+i/1000).map(x=>[x,.0381/x**2-1.44/x]).filter(p=>p[1]<=45),nombre:'total'}],marcas:[{x:.0529,y:-13.6,texto:'el átomo'}]}),pie:'Más cerca cuesta demasiada agitación; más lejos se pierde atracción.'}]},
{t:'Energía y tiempo',p:[
{f:r`\Delta E\,\Delta t\gtrsim\frac\hbar2`},
r`Un estado que dura $\tau$ no tiene una energía exacta: sus líneas espectrales tienen una **anchura** $\Gamma=\frac\hbar\tau$. Una transición atómica de $10\ud{ns}$ tiene $7\cdot10^{-8}\ud{eV}$. Una partícula que vive $10^{-25}\ud{s}$, como el bosón Z, tiene una masa repartida en unos $2,5\ud{GeV}$. Los mejores relojes atómicos usan estados que duran segundos o minutos.`]}],
carrera:[
{t:'La demostración',p:[
r`Para dos operadores hermíticos $A$ y $B$, la desigualdad de Cauchy-Schwarz aplicada a $(A-\langle A\rangle)|\psi\rangle$ y $(B-\langle B\rangle)|\psi\rangle$ da la relación de **Robertson**:`,
{f:r`\Delta A\,\Delta B\ge\tfrac12\left|\langle[A,B]\rangle\right|\qquad\qquad[x,p]=i\hbar`},
r`Solo depende del **conmutador** y del estado. No habla de aparatos. La igualdad para $x$ y $p$ se alcanza con paquetes **gaussianos**. En componentes distintas, $[x,p_y]=0$ y no hay límite. Para el momento angular, $\Delta L_x\,\Delta L_y\ge\frac\hbar2|\langle L_z\rangle|$.`,
r`En el fondo es un teorema de Fourier: $\psi(x)$ y $\tilde\psi(p)$ son transformadas una de otra, y una función estrecha tiene una transformada ancha.`]},
{t:'El tiempo es diferente',p:[
r`En la mecánica cuántica no relativista, el tiempo es un parámetro y no un operador. Por eso $\Delta E\,\Delta t$ no sale de un conmutador. La versión de **Mandelstam y Tamm** es precisa: $\Delta t=\frac{\Delta A}{|\dd\langle A\rangle/\dd t|}$ es lo que tarda en cambiar de forma apreciable la magnitud $A$. Un estado de energía exacta no cambia nunca.`,
r`No significa que se pueda «pedir prestada» energía y romper su conservación. En cada suceso real, la energía se conserva.`]},
{t:'Error y perturbación',p:[
r`Heisenberg pensaba en $1927$ en un microscopio que perturba lo que mira. Es **otra** afirmación, sobre el error de una medida y la perturbación que causa. Tiene su propia desigualdad, formulada por Ozawa en $2003$, y se ha comprobado que la versión ingenua, $\varepsilon(x)\,\eta(p)\ge\frac\hbar2$, puede fallar. La de Robertson, jamás.`,
r`La incertidumbre se puede **repartir**. En la luz comprimida, una componente del campo tiene menos ruido que el vacío, y la otra, más. Los detectores de ondas gravitacionales la usan desde $2019$ para oír más lejos.`]}]},
formulas:[
{n:'Posición y momento',f:r`\Delta x\,\Delta p\ge\frac\hbar2`,d:'En la misma dirección. Desviaciones típicas.'},
{n:'Energía y duración',f:r`\Gamma=\frac\hbar\tau`,d:r`Anchura de un estado que vive $\tau$ de media.`},
{n:'Energía de confinamiento',f:r`E\sim\frac{\hbar^2}{2mL^2}`,d:'Orden de magnitud.'},
{n:'Relación general',f:r`\Delta A\,\Delta B\ge\tfrac12|\langle[A,B]\rangle|`,d:'De Robertson, para dos magnitudes cualesquiera.'}],
ejemplo:{t:'Del átomo al núcleo',p:[
r`¿Qué dispersión mínima de velocidad tiene un electrón con $\Delta x=0,0500\ud{nm}$? ¿Qué energía cinética supone? ¿Y si se quisiera meter en un núcleo, con $\Delta x=2,00\ud{fm}$?`,
{pasos:[
['Momento',r`$\Delta p=\frac{1,055\cdot10^{-34}}{2\cdot5,00\cdot10^{-11}}=1,05\cdot10^{-24}\ud{kg\,m/s}$.`],
['Velocidad',r`$\frac{1,05\cdot10^{-24}}{9,109\cdot10^{-31}}=1,16\cdot10^6\ud{m/s}$.`],
['Energía',r`$\frac{\Delta p^2}{2m}=6,11\cdot10^{-19}\ud{J}=3,81\ud{eV}$ por cada dirección.`],
['En el núcleo',r`$\Delta p\,c=\frac{\hbar c}{2\Delta x}=\frac{197,3}{2\cdot2,00}=49,3\ud{MeV}$. Es cien veces $mc^2$: energía de unos $49\ud{MeV}$.`]]}],
fin:['La atracción del núcleo sobre ese electrón sería de pocos megaelectronvoltios, insuficiente para retenerlo. Con este argumento se descartó en los años treinta que los núcleos contuvieran electrones, y se entendió que los de la radiactividad beta se crean en el momento de salir.'],
comprueba:[['1.0546e-34[J*s]/(2*0.05[nm])/(9.109e-31[kg])/1e6',1.158,'m/s'],['(1.0546e-34[J*s]/(2*0.05[nm]))^2/(2*9.109e-31[kg])',3.81,'eV'],['197.3/4',49.3,''],['1.0546e-34[J*s]/(10[ns])*1e8',6.58,'eV'],['4*pi*8.8542e-12[F/m]*(1.0546e-34[J*s])^2/(9.109e-31[kg]*(1.60218e-19[C])^2)',0.0529,'nm']]},
ejercicios:[
{nivel:'base',p:'Si encierras una partícula en la cuarta parte de espacio, ¿por cuánto se multiplica, como poco, la dispersión de su velocidad?',calc:'4/1',r:4,u:'',pista:'El producto no cambia.',sol:r`Por $4$.`},
{nivel:'base',p:'El producto de dos dispersiones no puede bajar de 12. Si una vale 3, ¿cuánto vale como poco la otra?',calc:'12/3',r:4,u:'',pista:'Divide.',sol:r`$\frac{12}{3}=4$.`},
{nivel:'intermedio',p:'¿Qué dispersión mínima de velocidad tiene una bacteria de 10⁻¹⁵ kg localizada con 1 nm de error, en nm/s?',calc:'1.0546e-34[J*s]/(2*1[nm]*1e-15[kg])',r:0.0527,u:'nm/s',pista:r`$\frac{\hbar}{2m\Delta x}$.`,sol:r`$5,27\cdot10^{-11}\ud{m/s}=0,0527\ud{nm/s}$: tardaría un año en recorrer dos milímetros.`},
{nivel:'intermedio',p:'Un estado dura 1,6 ns de media. ¿Qué anchura tiene su línea en MHz, usando Γ/h?',calc:'1/(2*pi*1.6[ns])',r:99.5,u:'MHz',pista:r`$\frac{\Gamma}{h}=\frac{1}{2\pi\tau}$.`,sol:r`$\frac{1}{2\pi\cdot1,6\cdot10^{-9}}=9,95\cdot10^7\ud{Hz}=99,5\ud{MHz}$. Es la del hidrógeno al emitir ultravioleta.`},
{nivel:'carrera',p:'El bosón Z tiene una anchura de 2,495 GeV. ¿Cuánto vive, en unidades de 10⁻²⁵ s?',calc:'6.582e-16/2.495e9*1e25',r:2.64,u:'',pista:r`$\tau=\frac\hbar\Gamma$, con $\hbar=6,582\cdot10^{-16}\ud{eV\,s}$.`,sol:r`$\frac{6,582\cdot10^{-16}}{2,495\cdot10^9}=2,64\cdot10^{-25}\ud{s}$.`},
{nivel:'carrera',p:'Un paquete gaussiano de un electrón mide Δx = 1 nm. ¿Cuánto mide tras 10 fs libre, en nm?',calc:'sqrt(1+(1.0546e-34*10e-15/(2*9.109e-31*1e-18))^2)',r:1.156,u:'',pista:r`$\Delta x(t)=\Delta x_0\sqrt{1+\left(\frac{\hbar t}{2m\Delta x_0^2}\right)^2}$.`,sol:r`$\frac{\hbar t}{2m\Delta x_0^2}=0,579$. $\sqrt{1,335}=1,156\ud{nm}$.`}],
errores:[
['Decir que es un límite de los aparatos','Es una propiedad del estado. Con aparatos perfectos seguiría ahí.'],
['Aplicarlo a cualquier pareja de magnitudes','Solo a las que no conmutan. La posición en $x$ y el momento en $y$ se pueden conocer a la vez.'],
['Usarlo para justificar que «todo es incierto»','Hay cosas que la cuántica predice con doce cifras.']],
test:[
['base','Si un electrón está muy bien localizado, ¿qué pasa con su velocidad?',['Es cero','Está muy dispersa','También está muy bien definida'],1,'El trato del principio.'],
['base','¿Por qué no lo notamos con una pelota?',['Porque el efecto es ridículo para su masa','Porque no es una onda','Porque se ve a simple vista'],0,'Existe, pero es inmedible.'],
['base','¿Puede algo estar del todo quieto en un sitio?',['Sí, en el cero absoluto','Sí, si nadie lo mira','No'],2,'Siempre queda agitación.'],
['intermedio','¿Qué fija el tamaño del átomo de hidrógeno?',['El tamaño del protón','La velocidad de la luz','El equilibrio entre atracción y agitación'],2,'Por el mínimo de la energía.'],
['intermedio','Una línea espectral es muy estrecha. ¿Qué dice del estado?',['Que vive mucho','Que vive poco','Que tiene poca energía'],0,r`$\Gamma=\frac\hbar\tau$.`],
['intermedio','¿Por qué no hay electrones dentro del núcleo?',['Porque los repele','Porque tendrían una energía enorme','Porque no caben por su tamaño'],1,'Decenas de MeV.'],
['carrera','¿De qué sale la relación de Robertson?',['De la perturbación del aparato','Del conmutador de los operadores','De la relatividad'],1,r`$[x,p]=i\hbar$.`],
['carrera','¿Qué paquetes alcanzan el mínimo?',['Los gaussianos','Los cuadrados','Las ondas planas'],0,r`$\Delta x\Delta p=\frac\hbar2$.`],
['carrera',r`¿Qué significa $\Delta t$ en la relación con la energía?`,['El error del reloj','La edad del universo','Lo que tarda en cambiar el sistema'],2,'Versión de Mandelstam y Tamm.']],
resumen:[r`$\Delta x\,\Delta p\ge\frac\hbar2$: más definida la posición, menos el momento.`,'Es una propiedad de los estados, no un fallo de la medida.','Explica el tamaño de los átomos y por qué no hay electrones en el núcleo.',r`Un estado que dura $\tau$ tiene una energía con anchura $\frac\hbar\tau$.`],
fuentes:[['OpenStax · Física universitaria, 7.2 El principio de incertidumbre de Heisenberg',OS+'7-2-el-principio-de-incertidumbre-de-heisenberg'],['Wikipedia · Relación de indeterminación de Heisenberg',wiki('Relaci%C3%B3n_de_indeterminaci%C3%B3n_de_Heisenberg')],TONG]
})

ampliar('F13.04',{
minutos:55,
pregunta:'Si no hay trayectorias, ¿qué se puede calcular de un electrón?',
clave:r`La probabilidad de encontrarlo en cada sitio, y cómo cambia con el tiempo. Lo dice la **función de onda**, $\psi$, y su ley es la **ecuación de Schrödinger**. Es a la cuántica lo que $F=ma$ es a la mecánica de Newton. Con ella se calculan átomos, moléculas, metales y núcleos.`,
objetivos:['Interpretar la función de onda.','Normalizar y calcular probabilidades.','Separar la ecuación en tiempo y espacio.','Reconocer estados estacionarios.'],
requiere:['F13.02','F13.03'],
abre:['F13.05','F13.06','F13.07','F13.09'],
matematicas:[
{t:'Que las probabilidades sumen uno',p:[
r`Si un resultado pesa $1$, otro $4$ y otro $5$, suman $10$, y las probabilidades son $0,1$, $0,4$ y $0,5$. Dividir entre la suma es **normalizar**. Con una curva, la suma es el área.`]},
{nivel:'intermedio',t:'Números complejos, lo justo',p:[
r`$e^{i\theta}=\cos\theta+i\operatorname{sen}\theta$ es una flecha de longitud $1$ que forma un ángulo $\theta$. Su módulo al cuadrado es siempre $1$. Multiplicar flechas suma los ángulos. En cuántica, el tiempo hace **girar** la flecha.`]},
{nivel:'carrera',t:'La curvatura',p:[
r`$\frac{\partial^2\psi}{\partial x^2}$ mide cuánto se curva la función. En una onda $\operatorname{sen}kx$ vale $-k^2\operatorname{sen}kx$: más curvatura es menor longitud de onda y, por tanto, más momento. De ahí que la energía cinética se escriba con ella.`]}],
niveles:{
base:[
{t:'Un mapa de probabilidades',p:[
'Imagina una foto de larga exposición de una luciérnaga que se mueve al azar. Donde la foto sale más brillante es donde más ha estado. Algo así es la **nube** de un electrón. No dice dónde está, sino dónde es más fácil encontrarlo.',
r`La función de onda $\psi$ es parecida a una ola: tiene partes positivas y negativas. La probabilidad es su **cuadrado**, que nunca es negativo. Por eso dos ondas pueden anularse y dejar sitios donde el electrón no está nunca.`,
'Un detalle importante. Cuando buscas el electrón, lo encuentras **en un sitio**, entero. A partir de ahí, la nube es otra. Medir cambia el estado.']},
{t:'Como una cuerda de guitarra',p:[
'Una cuerda sujeta por los extremos solo puede vibrar de ciertas maneras: entera, en dos mitades, en tres tercios. De ahí salen sus notas. Una onda de electrón encerrada en un átomo, igual. Solo ciertas formas «encajan», y cada una tiene su **energía**.',
'Por eso los átomos tienen niveles, como los peldaños de una escalera. Al bajar de uno a otro, sueltan un fotón con la energía exacta de la diferencia. Es la razón de que el neón brille naranja, y el sodio, amarillo: cada átomo tiene su propio juego de notas.',
'Lo asombroso es lo **exacto** que es. Nadie puede decir dónde aparecerá un electrón, pero la teoría predice esos colores con una precisión enorme.']},
{t:'¿Y quién la descubrió?',p:['Erwin Schrödinger la escribió en las navidades de 1925, en un hotel de los Alpes suizos. Buscaba una ecuación para las ondas que De Broglie había propuesto un año antes. Cuando la aplicó al hidrógeno, salieron los niveles que se medían en el laboratorio. Unos meses antes, Werner Heisenberg había llegado a lo mismo por un camino que no se parecía en nada, con tablas de números. Tardaron poco en ver que las dos teorías eran **una sola**. Lo que nadie tenía claro era qué significaba la onda. Lo aclaró Max Born ese verano: probabilidades.']}],
intermedio:[
{t:'Función de onda y probabilidad',p:[
{f:r`P(a<x<b)=\int_a^b|\psi(x)|^2\,\dd x\qquad\qquad\int_{-\infty}^{\infty}|\psi|^2\,\dd x=1`},
r`Es la regla de **Born**. $|\psi|^2$ es una **densidad** de probabilidad, con unidades de uno partido por longitud. La media de la posición es $\langle x\rangle=\int x\,|\psi|^2\dd x$.`]},
{t:'La ecuación independiente del tiempo',p:[
r`Para una energía $E$ bien definida y un potencial $V(x)$:`,
{f:r`-\frac{\hbar^2}{2m}\,\frac{\dd^2\psi}{\dd x^2}+V(x)\,\psi=E\,\psi`},
r`Se lee «energía cinética más potencial, igual a total». Donde $E>V$, la función **oscila**, con $k=\frac{\sqrt{2m(E-V)}}{\hbar}$. Donde $E<V$, una región prohibida para Newton, **decae** como una exponencial. $\psi$ y su derivada son continuas, si $V$ no es infinito. Para un estado ligado, pedir que se anule lejos solo es posible con ciertas energías. De ahí salen los **niveles**.`,
{figura:(()=>{
  // Dos primeros estados de un pozo de 5 eV y 1 nm, resueltos con las condiciones de empalme (unidades: nm y eV).
  const c=.0381,a=.5,V=5,niv=(par)=>{const f=E=>{const k=Math.sqrt(E/c),q=Math.sqrt((V-E)/c);return par?k*Math.sin(k*a)-q*Math.cos(k*a):k*Math.cos(k*a)+q*Math.sin(k*a)};let lo=par?1e-6:.35,hi=par?.35:1.35;for(let i=0;i<80;i++){const m=(lo+hi)/2;if(f(lo)*f(m)<=0)hi=m;else lo=m}return lo}
  const onda=(E,par)=>x=>{const k=Math.sqrt(E/c),q=Math.sqrt((V-E)/c),s=x<0?-1:1,z=Math.abs(x);return z<a?(par?Math.cos(k*x):Math.sin(k*x)):(par?Math.cos(k*a):s*Math.sin(k*a))*Math.exp(-q*(z-a))}
  const E1=niv(true),E2=niv(false)
  return grafica({x:[-1,1],y:[-.3,6],ejeX:'posición (nm)',ejeY:'energía (eV)',titulo:'Dos primeros estados de un electrón en un pozo',series:[{puntos:[[-1,5],[-.5,5],[-.5,0],[.5,0],[.5,5],[1,5]],color:'var(--gris)',nombre:'potencial'},{f:x=>E1+.8*onda(E1,true)(x)*.9,nombre:'primer estado'},{f:x=>E2+.8*onda(E2,false)(x)*.9,nombre:'segundo estado'}]})
})(),pie:'Cada onda está dibujada a la altura de su energía. Las dos se salen un poco del pozo.'}]}],
carrera:[
{t:'La ecuación completa',p:[
{f:r`i\hbar\,\frac{\partial\psi}{\partial t}=\hat H\psi=\left(-\frac{\hbar^2}{2m}\nabla^2+V\right)\psi`},
r`No se demuestra: se postula. Se puede motivar. Para una onda plana, $i\hbar\frac{\partial}{\partial t}$ saca $E$ y $-i\hbar\nabla$ saca $\vec p$, y la ecuación es $E=\frac{p^2}{2m}+V$. Es **lineal**: si $\psi_1$ y $\psi_2$ son soluciones, también $c_1\psi_1+c_2\psi_2$. Esa es la superposición. Y es de primer orden en el tiempo: el estado de hoy fija el de mañana. Toda la incertidumbre está en la medida.`]},
{t:'Estados estacionarios',p:[
r`Con $V$ que no depende del tiempo, $\psi(x,t)=\varphi_n(x)\,e^{-iE_nt/\hbar}$. La probabilidad $|\varphi_n|^2$ no cambia: por eso un átomo en su estado fundamental no radia ni se cae. Cualquier estado es una suma, $\sum c_n\varphi_ne^{-iE_nt/\hbar}$. Con dos niveles,`,
{f:r`|\psi|^2=|c_1\varphi_1|^2+|c_2\varphi_2|^2+2c_1c_2\,\varphi_1\varphi_2\cos\frac{(E_2-E_1)t}{\hbar}`},
r`La nube **oscila** con la frecuencia $\frac{E_2-E_1}{h}$, justo la del fotón que emite.`]},
{t:'Conservación y límite clásico',p:[
r`La probabilidad no aparece ni desaparece: $\frac{\partial|\psi|^2}{\partial t}+\nabla\cdot\vec j=0$, con la corriente`,
{f:r`\vec j=\frac{\hbar}{m}\operatorname{Im}\left(\psi^*\nabla\psi\right)`},
r`Una función real no lleva corriente. El teorema de **Ehrenfest** conecta con Newton: $\frac{\dd\langle p\rangle}{\dd t}=-\left\langle\frac{\dd V}{\dd x}\right\rangle$. Si el paquete es estrecho comparado con lo que varía la fuerza, su centro sigue la trayectoria clásica. Con $\psi=\sqrt\rho\,e^{iS/\hbar}$ y $\hbar\to0$, la fase $S$ cumple la ecuación de Hamilton-Jacobi ([[F05.09]]).`]}]},
formulas:[
{n:'Regla de Born',f:r`P=\int_a^b|\psi|^2\,\dd x`,d:r`Con $\int|\psi|^2=1$ en todo el espacio.`},
{n:'Independiente del tiempo',f:r`-\frac{\hbar^2}{2m}\psi''+V\psi=E\psi`,d:'Da los niveles de energía.'},
{n:'Dependiente del tiempo',f:r`i\hbar\frac{\partial\psi}{\partial t}=\hat H\psi`,d:'Da la evolución de cualquier estado.'},
{n:'Número de onda',f:r`k=\frac{\sqrt{2m(E-V)}}{\hbar}`,d:r`Donde $E<V$, decae con $\kappa=\frac{\sqrt{2m(V-E)}}{\hbar}$.`},
{n:'Corriente de probabilidad',f:r`\vec j=\frac\hbar m\operatorname{Im}(\psi^*\nabla\psi)`,d:'Cero si la función es real.'}],
ejemplo:{t:'¿Dónde está el electrón?',p:[
r`Un electrón encerrado entre $0$ y $L$ tiene $\psi=A\operatorname{sen}\frac{\pi x}{L}$. Halla $A$, la probabilidad de encontrarlo en el tercio central y la posición media. Si se mezcla a partes iguales con $\operatorname{sen}\frac{2\pi x}{L}$ y los niveles difieren en $1,13\ud{eV}$, ¿con qué periodo oscila la nube?`,
{pasos:[
['Normalizar',r`$A^2\int_0^L\operatorname{sen}^2\frac{\pi x}{L}\dd x=A^2\frac L2=1$, y $A=\sqrt{\frac2L}$.`],
['Tercio central',r`$P=\left[\frac xL-\frac{1}{2\pi}\operatorname{sen}\frac{2\pi x}{L}\right]_{L/3}^{2L/3}=\frac13+\frac{\sqrt3}{2\pi}=0,609$.`],
['Posición media',r`$\frac L2$, por simetría.`],
['Periodo',r`$\frac{h}{E_2-E_1}=\frac{4,136\cdot10^{-15}}{1,13}=3,66\ud{fs}$.`]]}],
fin:['Para una bola que rebota entre dos paredes, el tercio central tendría una probabilidad de 0,333. El electrón prefiere el centro. Con niveles muy altos, la diferencia desaparece y se recupera el resultado clásico.'],
comprueba:[['1/3+sqrt(3)/(2*pi)',0.609,''],['6.62607e-34[J*s]/(1.13[eV])*1e9',3.66,'μs'],['sqrt(2/(1e-9))/1e4',4.472,'']]},
ejercicios:[
{nivel:'base',p:'Tres sitios pesan 2, 3 y 5. ¿Qué probabilidad tiene el tercero, en tanto por ciento?',calc:'5/10',r:50,u:'%',pista:'Divide entre la suma.',sol:r`$\frac{5}{10}=50\ud{\%}$.`},
{nivel:'base',p:'En un sitio la función de onda vale −3 y en otro 1. ¿Cuántas veces más probable es el primero?',calc:'(-3)^2/1^2',r:9,u:'',pista:'Cuenta el cuadrado.',sol:r`$\frac{9}{1}=9$. El signo no importa.`},
{nivel:'intermedio',p:'Una función de onda es constante entre 0 y 4 nm y cero fuera. ¿Cuánto vale |ψ|², en 1/nm?',calc:'1/4',r:0.25,u:'',pista:'El área debe ser 1.',sol:r`$\frac14=0,25\ud{nm^{-1}}$.`},
{nivel:'intermedio',p:'Un electrón de 2 eV llega a una región donde V = 5 eV. ¿En qué distancia se divide ψ entre e?',calc:'1.0546e-34[J*s]/sqrt(2*9.109e-31[kg]*3[eV])',r:0.113,u:'nm',pista:r`$\frac1\kappa=\frac{\hbar}{\sqrt{2m(V-E)}}$.`,sol:r`$\frac{1,055\cdot10^{-34}}{9,35\cdot10^{-25}}=1,13\cdot10^{-10}\ud{m}=0,113\ud{nm}$.`},
{nivel:'carrera',p:'Con ψ = A e^(−|x|/a), ¿qué probabilidad hay de encontrar la partícula a menos de a del origen, en tanto por ciento?',calc:'1-exp(-2)',r:86.5,u:'%',pista:r`$|\psi|^2=\frac1ae^{-2|x|/a}$.`,sol:r`$1-e^{-2}=0,865=86,5\ud{\%}$.`},
{nivel:'carrera',p:'Una onda plana con 10⁶ electrones por cm de haz y 2·10⁶ m/s, ¿qué corriente lleva, en μA?',calc:'1e8[1/m]*2e6[m/s]*1.602e-19[C]',r:32,u:'μA',pista:r`$j=|\psi|^2\frac{\hbar k}{m}=|\psi|^2v$.`,sol:r`$10^8\cdot2\cdot10^6\cdot1,602\cdot10^{-19}=3,2\cdot10^{-5}\ud{A}=32\ud{\mu A}$.`}],
errores:[
[r`Tomar $\psi$ por la probabilidad`,r`La probabilidad es $|\psi|^2$. $\psi$ puede ser negativa o compleja.`],
['Imaginar el electrón dando vueltas muy deprisa por la nube','En un estado estacionario nada se mueve. Solo gira una fase que no se ve.'],
['Pensar que la ecuación de Schrödinger es aleatoria','Es determinista. El azar aparece al medir.']],
test:[
['base','¿Qué dice la nube de un electrón?',['Por dónde va su órbita','Dónde es más fácil encontrarlo','Su color'],1,'Probabilidades.'],
['base','¿Por qué tienen niveles los átomos?',['Porque solo ciertas ondas encajan','Porque los electrones se cansan','Porque el núcleo gira'],0,'Como las notas de una cuerda.'],
['base','Al buscar un electrón, ¿cómo lo encuentras?',['Repartido por la nube','A medias','Entero y en un sitio'],2,'Y la nube cambia.'],
['intermedio',r`¿Qué pasa con $\psi$ donde $E<V$?`,['Oscila más deprisa','Vale cero','Decae como una exponencial'],2,'Una región prohibida para Newton.'],
['intermedio',r`¿Qué unidades tiene $|\psi|^2$ en una dimensión?`,['Uno partido por longitud','Ninguna','Energía'],0,'Es una densidad.'],
['intermedio','¿De dónde salen los niveles?',['De las medidas','De exigir que la función se anule lejos','Del principio de exclusión'],1,'Solo lo cumplen ciertas energías.'],
['carrera','Un estado es suma de dos niveles. ¿Con qué frecuencia oscila la probabilidad?',[r`$\frac{E_1+E_2}{h}$`,r`$\frac{E_2-E_1}{h}$`,'No oscila'],1,'La del fotón emitido.'],
['carrera','¿Qué propiedad de la ecuación permite las superposiciones?',['Que es lineal','Que es de segundo orden','Que tiene números complejos'],0,'La suma de soluciones es solución.'],
['carrera','¿Qué dice el teorema de Ehrenfest?',['Que la energía se conserva siempre','Que no hay trayectorias','Que las medias cumplen una ley como la de Newton'],2,'Con la media de la fuerza.']],
resumen:[r`$|\psi|^2$ es la densidad de probabilidad, y su área total es $1$.`,r`La ecuación de Schrödinger dice cómo evoluciona $\psi$ y qué energías son posibles.`,'En un estado estacionario, la probabilidad no cambia con el tiempo.','La evolución es determinista; el azar está en la medida.'],
fuentes:[['OpenStax · Física universitaria, 7.1 Funciones de onda',OS+'7-1-funciones-de-onda'],['Wikipedia · Ecuación de Schrödinger',wiki('Ecuaci%C3%B3n_de_Schr%C3%B6dinger')],['Wikipedia · Función de onda',wiki('Funci%C3%B3n_de_onda')],TONG]
})

ampliar('F13.05',{
minutos:55,
pregunta:'¿Puede una partícula atravesar una pared sin tener energía para saltarla?',
clave:r`Sí: es el **efecto túnel**. La onda no se corta de golpe en la pared, sino que se apaga poco a poco, y si es delgada, algo sale por el otro lado. Gracias a eso brilla el Sol, se desintegra el uranio y funciona la memoria de tu móvil. Y si la partícula está encerrada, solo puede tener ciertas energías, más separadas cuanto más pequeña es la caja.`,
objetivos:['Calcular los niveles de una caja.','Estimar la probabilidad de túnel.','Explicar aplicaciones de las dos cosas.','Razonar con pozos dobles.'],
requiere:['F13.04'],
abre:['F13.11','F14.06','F15.03'],
matematicas:[
{t:'Exponenciales que caen',p:[
r`Si cada nanómetro de pared deja pasar una décima parte, dos dejan una centésima, y tres, una milésima. El grosor está en el **exponente**: un cambio pequeño lo cambia todo.`]},
{nivel:'intermedio',t:'Una constante cómoda',p:[
r`Para un electrón, $\frac{h^2}{8m}=0,376\ud{eV\,nm^2}$, y $\frac{\sqrt{2m}}{\hbar}=5,12\ud{nm^{-1}\,eV^{-1/2}}$. Con ellas se trabaja en electronvoltios y nanómetros sin convertir nada.`]}],
niveles:{
base:[
{t:'Encerrado en una caja',p:[
'Una partícula en una caja se comporta como la cuerda de una guitarra. Solo caben ondas de una media vuelta, dos, tres… Cada una tiene su energía, y la más baja **no es cero**: no puede quedarse quieta.',
'Si la caja es más **pequeña**, las energías están más separadas. Pasa con los **puntos cuánticos**, granos de semiconductor de unos pocos nanómetros que se usan en pantallas de televisión. El mismo material brilla rojo si el grano es grande y azul si es pequeño. Por descubrirlos se dio el Nobel de Química de 2023.',
{tabla:{cab:['Caja','Energía más baja de un electrón'],filas:[['1 nm, unas pocas moléculas','0,38 eV'],['0,1 nm, un átomo','38 eV'],['1 mm','Cero, a efectos prácticos']]}}]},
{t:'Atravesar la pared',p:[
'Lanza una pelota contra un muro más alto de lo que llega. Rebota siempre. Un electrón, **casi** siempre. De vez en cuando aparece al otro lado, con la misma energía que tenía. No ha hecho un agujero ni ha saltado.',
'Cuanto más fina es la barrera y más ligera la partícula, más fácil. Para ti y una pared de tu casa, la probabilidad es un cero seguido de tantos ceros que no cabrían en el universo.',
{lista:['**El Sol.** Los protones se repelen y no tienen energía para tocarse. Se fusionan por túnel.','**Radiactividad.** Una partícula alfa pasa millones de años chocando con las paredes del núcleo hasta que sale.','**Memorias flash.** La de tu móvil guarda los datos haciendo pasar electrones a través de un aislante.','**Microscopio de túnel.** Una aguja pasa casi rozando una superficie y nota los átomos uno a uno.']}]}],
intermedio:[
{t:'La caja de paredes infinitas',p:[
{f:r`\psi_n=\sqrt{\frac2L}\operatorname{sen}\frac{n\pi x}{L}\qquad\qquad E_n=\frac{n^2h^2}{8mL^2}\qquad n=1,2,3\dots`},
r`Salen de pedir que quepan $n$ medias ondas: $L=n\frac\lambda2$, con $E=\frac{p^2}{2m}$. Crecen como $n^2$. Si las paredes son finitas, la onda se sale un poco, los niveles **bajan** y solo hay un número limitado de ellos. En una dimensión siempre hay al menos uno.`,
r`Los colorantes con una cadena larga de dobles enlaces se parecen a una caja. Cada carbono alarga $L$, y el color pasa del amarillo al rojo y al azul.`]},
{t:'El túnel',p:[
r`Para una barrera de altura $V$ y grosor $a$, con $E<V$ y $\kappa a\gg1$:`,
{f:r`T\approx16\,\frac EV\left(1-\frac EV\right)e^{-2\kappa a}\qquad\qquad\kappa=\frac{\sqrt{2m(V-E)}}{\hbar}`},
{figura:(()=>{
  // Transmisión exacta de una barrera cuadrada para tres grosores, con V = 1 eV (constante 5,123 por nm y raíz de eV).
  const T=(E,a)=>{if(Math.abs(E-1)<1e-6)return 1/(1+(5.123*a)**2/4);if(E<1){const s=Math.sinh(5.123*Math.sqrt(1-E)*a);return 1/(1+s*s/(4*E*(1-E)))}const s=Math.sin(5.123*Math.sqrt(E-1)*a);return 1/(1+s*s/(4*E*(E-1)))}
  return grafica({x:[0,4],y:[0,1.08],ejeX:'energía / altura de la barrera',ejeY:'probabilidad de pasar',titulo:'Probabilidad de atravesar una barrera de 1 eV',series:[[.2,'0,2 nm'],[.5,'0,5 nm'],[1,'1 nm']].map(([a,n])=>({puntos:Array.from({length:400},(_,i)=>(i+1)/100).map(e=>[e,T(e,a)]),nombre:n}))})
})(),pie:'Por debajo de 1, Newton diría cero. Por encima, diría 1, y tampoco: parte de la onda rebota.'},
r`En el **microscopio de túnel**, con barreras de unos $4,5\ud{eV}$, $2\kappa=22\ud{nm^{-1}}$: alejar la punta un átomo, $0,1\ud{nm}$, divide la corriente casi entre diez. Por eso distingue alturas de centésimas de nanómetro.`]}],
carrera:[
{t:'La transmisión exacta',p:[
r`Se empalman $\psi$ y $\psi'$ en los dos bordes, y el álgebra da`,
{f:r`T=\left[1+\frac{V^2\operatorname{senh}^2\kappa a}{4E(V-E)}\right]^{-1}`},
r`Para $E>V$, $\operatorname{senh}\kappa a$ pasa a $\operatorname{sen}k'a$, y hay energías con $T=1$, las **resonancias**, en las que cabe un número entero de medias ondas. Es la misma física que una capa antirreflectante ([[F10.06]]).`,
r`Si la barrera cambia suavemente, la aproximación **WKB** dice`,
{f:r`T\approx\exp\left(-\frac2\hbar\int_{x_1}^{x_2}\sqrt{2m\left(V(x)-E\right)}\,\dd x\right)`},
r`Con la barrera eléctrica de un núcleo, el exponente va como $\frac{Z}{\sqrt E}$. Es la ley de **Geiger y Nuttall**: entre $4$ y $9\ud{MeV}$ de energía de las alfas, la vida media pasa de más de diez mil millones de años a menos de una millonésima de segundo. La explicó Gamow en $1928$ ([[F15.03]]).`]},
{t:'El pozo doble',p:[
r`Dos pozos iguales separados por una barrera. Si no hubiera túnel, habría dos niveles iguales. Con él se **separan** en uno simétrico, más bajo, y uno antisimétrico, $\Delta E$ más alto. Una partícula puesta en el pozo izquierdo es una mezcla de los dos, y **va y viene** con periodo $\frac{h}{\Delta E}$.`,
r`El nitrógeno del **amoniaco** atraviesa así el plano de sus tres hidrógenos, $24$ mil millones de veces por segundo. Con esa transición, de $24\ud{GHz}$, se hizo el primer máser en $1954$. Con dos protones y un electrón, el mismo desdoblamiento es el **enlace químico**: el nivel simétrico baja y pega los núcleos. Con muchos pozos en fila, los niveles se abren en **bandas** ([[F14.06]]).`]},
{t:'¿Cuánto tarda en pasar?',p:[
r`Es una pregunta con trampa. El máximo del paquete que sale puede aparecer antes que si hubiera viajado a la velocidad de la luz (efecto Hartman). No transporta información más deprisa: la barrera deja pasar sobre todo la parte **delantera** del paquete y lo remodela. Con relojes hechos del propio espín de los átomos se midió en $2020$ un tiempo de unos $0,6$ milisegundos para átomos ultrafríos. Qué quiere decir exactamente ese tiempo sigue en discusión.`]}]},
formulas:[
{n:'Niveles de la caja',f:r`E_n=\frac{n^2h^2}{8mL^2}`,d:'Paredes infinitas, una dimensión.'},
{n:'Estados de la caja',f:r`\psi_n=\sqrt{\frac2L}\operatorname{sen}\frac{n\pi x}{L}`,d:r`Con $n-1$ nodos.`},
{n:'Túnel por una barrera gruesa',f:r`T\approx16\frac EV\left(1-\frac EV\right)e^{-2\kappa a}`,d:r`Para $\kappa a\gg1$.`},
{n:'Apagado de la onda',f:r`\kappa=\frac{\sqrt{2m(V-E)}}{\hbar}`,d:r`Para un electrón, $5,12\sqrt{V-E}$ por nm, con energías en eV.`},
{n:'Pozo doble',f:r`\tau=\frac{h}{\Delta E}`,d:'Periodo de ida y vuelta entre los dos pozos.'}],
ejemplo:{t:'Una caja y una pared',p:[
r`Un electrón está en una caja de $0,60\ud{nm}$. ¿Qué longitud de onda absorbe al pasar del primer nivel al segundo? Después, con $E=1,0\ud{eV}$, llega a una barrera de $3,0\ud{eV}$ y $0,50\ud{nm}$. ¿Qué probabilidad tiene de pasar? ¿Y un protón?`,
{pasos:[
['Primer nivel',r`$\frac{0,376}{0,36}=1,04\ud{eV}$.`],
['Salto',r`$(4-1)\cdot1,04=3,13\ud{eV}$: $\frac{1239,8}{3,13}=396\ud{nm}$, violeta.`],
['Decaimiento',r`$\kappa=5,123\sqrt2=7,245\ud{nm^{-1}}$, y $2\kappa a=7,245$.`],
['Túnel',r`$16\cdot\frac13\cdot\frac23\cdot e^{-7,245}=3,556\cdot7,14\cdot10^{-4}=0,0025$.`],
['Protón',r`$\kappa$ es $\sqrt{1836}=42,8$ veces mayor. El exponente pasa a $-310$: imposible en la práctica.`]]}],
fin:['Uno de cada cuatrocientos electrones pasa. De protones, ninguno en la edad del universo. La masa también está en el exponente, y por eso el túnel es cosa de electrones, y a veces de hidrógeno.'],
comprueba:[['(6.62607e-34[J*s])^2/(8*9.1094e-31[kg]*(0.6[nm])^2)',1.0445,'eV'],['1239.84/(3*1.0445)',395.7,''],['sqrt(2*9.1094e-31[kg]*2[eV])/(1.05457e-34[J*s])*1[nm]',7.246,''],['16/3*2/3*exp(-7.246)*1000',2.535,''],['sqrt(1836.15)*7.246',310.5,'']]},
ejercicios:[
{nivel:'base',p:'El nivel más bajo de una caja vale 2 eV. ¿Cuánto vale el tercero, en eV?',calc:'2*3^2',r:18,u:'',pista:r`Va como $n^2$.`,sol:r`$2\cdot9=18\ud{eV}$.`},
{nivel:'base',p:'Cada capa de un aislante deja pasar 1 de cada 10 electrones. De 100 000, ¿cuántos atraviesan 3 capas?',calc:'100000/10^3',r:100,u:'',pista:'Divide entre 10 tres veces.',sol:r`$\frac{100\,000}{1000}=100$.`},
{nivel:'intermedio',p:'¿Qué energía tiene el nivel más bajo de un electrón en una caja de 2 nm, en eV?',calc:'(6.62607e-34[J*s])^2/(8*9.1094e-31[kg]*(2[nm])^2)',r:0.094,u:'eV',pista:r`$\frac{0,376}{L^2}$.`,sol:r`$\frac{0,376}{4}=0,094\ud{eV}$.`},
{nivel:'intermedio',p:'En un microscopio de túnel con κ = 11 nm⁻¹, la punta se acerca 0,05 nm. ¿Por cuánto se multiplica la corriente?',calc:'exp(2*11*0.05)',r:3,u:'',pista:r`$e^{2\kappa\,\Delta a}$.`,sol:r`$e^{1,1}=3,0$.`},
{nivel:'carrera',p:'¿Qué probabilidad exacta de pasar tiene un electrón con E = V/2 si κa = 1, en tanto por ciento?',calc:'1/(1+((exp(1)-exp(-1))/2)^2)',r:42,u:'%',pista:r`Con $E=\frac V2$, $T=\frac{1}{1+\operatorname{senh}^2\kappa a}$.`,sol:r`$\operatorname{senh}1=1,175$, $T=\frac{1}{2,381}=0,42=42\ud{\%}$.`},
{nivel:'carrera',p:'El desdoblamiento del amoniaco es de 9,84·10⁻⁵ eV. ¿Cuál es su frecuencia?',calc:'9.84e-5[eV]/(6.62607e-34[J*s])',r:23.8,u:'GHz',pista:r`$\frac{\Delta E}{h}$.`,sol:r`$\frac{9,84\cdot10^{-5}}{4,136\cdot10^{-15}}=2,38\cdot10^{10}\ud{Hz}=23,8\ud{GHz}$.`}],
errores:[
['Creer que la partícula pierde energía al atravesar','Sale con la misma. Lo que baja es la probabilidad.'],
['Pensar que el nivel más bajo de una caja es cero',r`$n=0$ daría una función nula: no habría partícula.`],
['Decir que el túnel permite mandar señales más rápidas que la luz','El paquete se deforma, pero su frente nunca supera $c$.']],
test:[
['base','¿Qué es el efecto túnel?',['Cavar un agujero con electrones','Pasar una barrera sin energía para saltarla','Un fallo de los aparatos'],1,'La onda no se corta de golpe.'],
['base','Un punto cuántico se hace más pequeño. ¿Hacia qué color cambia?',['Hacia el azul','Hacia el rojo','No cambia'],0,'Los niveles se separan.'],
['base','¿Gracias a qué brilla el Sol?',['Al rozamiento','A que los protones son muy rápidos','Al túnel entre protones'],2,'No tienen energía para tocarse.'],
['intermedio','Duplicas el ancho de una caja. ¿Qué les pasa a las energías?',['Se reducen a la mitad','Se duplican','Se dividen entre cuatro'],2,r`$E\propto\frac{1}{L^2}$.`],
['intermedio','¿Por qué es tan sensible el microscopio de túnel?',['Porque la corriente depende de la distancia en un exponente','Porque usa luz láser','Porque toca los átomos'],0,'Un átomo de altura, diez veces la corriente.'],
['intermedio','¿Qué pasa si las paredes de la caja no son infinitas?',['Los niveles suben','Los niveles bajan','Los niveles desaparecen'],1,'La onda dispone de más sitio.'],
['carrera','Una partícula con $E>V$ llega a una barrera. ¿Pasa siempre?',['Sí','No, salvo en ciertas energías','Nunca'],1,'Resonancias con transmisión total.'],
['carrera','En un pozo doble, ¿qué fija el ritmo al que la partícula cambia de pozo?',['La diferencia entre los dos niveles','La altura del pozo','La temperatura'],0,r`$\tau=\frac{h}{\Delta E}$.`],
['carrera','¿Qué explica la enorme variación de vidas de los emisores alfa?',['La forma del núcleo','El número de electrones','La energía en el exponente del túnel'],2,'Ley de Geiger y Nuttall.']],
resumen:[r`En una caja, $E_n=\frac{n^2h^2}{8mL^2}$: más pequeña, niveles más separados.`,r`La onda atraviesa barreras con probabilidad $\sim e^{-2\kappa a}$.`,'El túnel explica la fusión del Sol, la radiactividad alfa y el microscopio de túnel.','Dos pozos unidos desdoblan sus niveles: así nacen el enlace químico y las bandas.'],
fuentes:[['OpenStax · Física universitaria, 7.4 La partícula cuántica en una caja',OS+'7-4-la-particula-cuantica-en-una-caja'],['OpenStax · Física universitaria, 7.6 El efecto túnel',OS+'7-6-el-efecto-tunel-de-las-particulas-a-traves-de-las-barreras-de-potencial'],['Wikipedia · Efecto túnel',wiki('Efecto_t%C3%BAnel')],['Wikipedia · Partícula en una caja',wiki('Part%C3%ADcula_en_una_caja')]]
})

ampliar('F13.06',{
minutos:50,
pregunta:'¿Por qué hay movimiento incluso en el cero absoluto?',
clave:r`Porque un oscilador cuántico no puede bajar hasta energía cero. Sus niveles son una escalera de peldaños **iguales**, $\hbar\omega$, que empieza a medio peldaño del suelo. Como casi todo, cerca de su posición de equilibrio, se comporta como un muelle, esta escalera aparece en las moléculas, los cristales, la luz y las partículas.`,
objetivos:['Escribir los niveles del oscilador.','Relacionar espectros infrarrojos con la dureza de un enlace.','Usar los operadores de subida y bajada.','Explicar la energía del punto cero.'],
requiere:['F13.04','F09.01'],
abre:['F14.04','F13.11','Q11.05'],
matematicas:[
{t:'Todo valle es una parábola',p:[
r`Cerca del fondo, cualquier curva suave se parece a $\frac12kx^2$. Por eso el muelle sirve para tantas cosas: un péndulo, un enlace, un edificio que oscila. $k$ mide lo cerrado que es el valle.`]},
{nivel:'carrera',t:'Conmutar',p:[
r`Con operadores, el orden importa: ponerse los calcetines y luego los zapatos no es lo mismo que al revés. $[A,B]=AB-BA$ mide la diferencia. Para el oscilador, todo sale de $[a,a^\dagger]=1$.`]}],
niveles:{
base:[
{t:'Una escalera que no toca el suelo',p:[
'Un columpio puede moverse mucho, poco o nada. Una molécula que vibra, no. Solo puede tener ciertas energías, separadas por escalones **iguales**. Para subir uno hay que darle justo un escalón de energía. Medio escalón no sirve.',
{figura:(()=>{
  // Parábola con los cinco primeros niveles y la forma de la probabilidad de cada uno.
  const O=[280,235],ex=52,ey=44,P=(x,E)=>[O[0]+ex*x,O[1]-ey*E],H=[x=>1,x=>2*x,x=>4*x*x-2,x=>8*x**3-12*x,x=>16*x**4-48*x*x+12],N=[1,2,8,48,384],pz=[]
  const t=p=>p.map((q,i)=>(i?'L':'M')+q.map(v=>v.toFixed(1)).join(' ')).join('')
  pz.push(['trazo',t(Array.from({length:61},(_,i)=>-3.2+6.4*i/60).map(x=>P(x,x*x/2))),{color:'var(--gris)'}])
  for(let n=0;n<5;n++){const E=n+.5,w=Math.sqrt(2*E),D=Array.from({length:161},(_,i)=>-4+8*i/160).filter(x=>Math.abs(x)<w+1.2);pz.push(['linea',...P(-w,E),...P(w,E),{color:'var(--tinta)',grosor:1}],['trazo',t([P(D[0],E),...D.map(x=>P(x,E+1.25*H[n](x)**2*Math.exp(-x*x)/(N[n]*Math.sqrt(Math.PI)))),P(D.at(-1),E)]),{color:'var(--c1)',relleno:'var(--c1)'}])}
  pz.push(['texto',470,218,'punto cero'],['flecha',430,213,345,214,'',{color:'var(--c2)'}])
  return esquema({alto:255,titulo:'Niveles del oscilador armónico',piezas:pz})
})(),pie:'Cada nivel con su nube de probabilidad. El más bajo no está en el fondo del valle.'},
'Y el escalón más bajo no está en el suelo, sino **medio escalón** por encima. Nunca se queda quieta. Es la energía del punto cero.']},
{t:'Dónde se nota',p:[
{lista:['**El helio líquido** no se congela a presión normal, ni en el cero absoluto. Sus átomos, tan ligeros, se agitan demasiado para formar un cristal.','**El efecto invernadero.** El dióxido de carbono absorbe el infrarrojo que tiene justo la energía de su escalón.','**El agua pesada.** Con deuterio, que pesa el doble, el medio escalón es menor y los enlaces cuestan más de romper. Las reacciones van más lentas.','**El vacío.** También los campos de luz son osciladores. Ni el espacio vacío está del todo quieto.']},
'Cada enlace entre átomos tiene su escalón. Si se ilumina una sustancia con infrarrojo y se mira qué falta, se sabe qué enlaces tiene. Así se analizan medicamentos, plásticos o el aire.','Los alcoholímetros de precisión que usa la policía funcionan así: miden cuánto infrarrojo se come el alcohol del aliento.']}],
intermedio:[
{t:'Los niveles',p:[
{f:r`V=\tfrac12m\omega^2x^2\qquad\qquad E_n=\hbar\omega\left(n+\tfrac12\right)\qquad n=0,1,2\dots`},
r`El estado fundamental es una **gaussiana**, $\psi_0\propto e^{-x^2/2\ell^2}$, con $\ell=\sqrt{\frac{\hbar}{m\omega}}$. Su anchura es $\Delta x=\frac{\ell}{\sqrt2}$, y cumple $\Delta x\,\Delta p=\frac\hbar2$: el mínimo que permite la incertidumbre.`,
r`En una molécula de dos átomos se usa la **masa reducida**, $\mu=\frac{m_1m_2}{m_1+m_2}$, y $\omega=\sqrt{\frac k\mu}$. La luz solo cambia $n$ en una unidad, así que se ve **una** línea. En el infrarrojo se da en número de ondas, $\frac1\lambda$, en $\ud{cm^{-1}}$.`,
{tabla:{cab:['Molécula','Línea (cm⁻¹)','k (N/m)'],filas:[['HCl','2886','480'],['CO','2143','1860'],['NO','1876','1550'],['Yodo','213','170']]}}]},
{t:'Cuánto vibra a temperatura ambiente',p:[
r`La fracción de moléculas en el primer escalón es casi $e^{-\hbar\omega/k_BT}$. Para el CO, $\hbar\omega=0,266\ud{eV}$ y a $300\ud{K}$ sale $3\cdot10^{-5}$. Está **congelado**, como vimos en [[F08.06]]. Para el yodo, $0,36$: vibra de verdad.`,
r`Un oscilador grande está en niveles altísimos. Un péndulo de $1\ud{J}$ y $1\ud{Hz}$ tiene $n\sim10^{33}$. Un escalón más o menos no se nota, y se recupera la física clásica.`]}],
carrera:[
{t:'Operadores escalera',p:[
{f:r`a=\frac{1}{\sqrt2}\left(\frac x\ell+\frac{i\ell p}{\hbar}\right)\qquad\hat H=\hbar\omega\left(a^\dagger a+\tfrac12\right)\qquad[a,a^\dagger]=1`},
r`De $[\hat H,a^\dagger]=\hbar\omega a^\dagger$ se deduce que, si $|n\rangle$ tiene energía $E$, $a^\dagger|n\rangle$ tiene $E+\hbar\omega$, y $a|n\rangle$, $E-\hbar\omega$. Como $\langle\hat H\rangle\ge0$, la bajada acaba: $a|0\rangle=0$. Esa ecuación es de **primer** orden y da la gaussiana. Con las normas,`,
{f:r`a^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle\qquad\qquad a|n\rangle=\sqrt n\,|n-1\rangle`},
r`Como $x=\frac{\ell}{\sqrt2}(a+a^\dagger)$, el dipolo eléctrico solo une niveles vecinos. Es la regla de selección $\Delta n=\pm1$.`]},
{t:'Estados coherentes',p:[
r`En un nivel exacto nada oscila. Lo que se parece a un muelle de verdad es un **estado coherente**, $a|\alpha\rangle=\alpha|\alpha\rangle$: una gaussiana que va y viene sin deformarse. Contiene una mezcla de niveles con distribución de Poisson, de media $|\alpha|^2$. La luz de un láser está en un estado así.`]},
{t:'De los muelles a los campos',p:[
r`Cada modo de vibración de un **cristal** es un oscilador, y sus escalones se llaman **fonones** ([[F14.04]]). Cada modo del campo **electromagnético** es otro, y sus escalones son los **fotones**. Ahí, $a^\dagger$ crea un fotón y $a$ lo destruye. Las partículas son los escalones de los campos: esa es la idea de la teoría cuántica de campos.`,
r`La energía del punto cero de los modos entre dos placas metálicas depende de la distancia, y eso las **atrae** (efecto Casimir, $1948$, medido con precisión desde $1997$): $\frac FA=\frac{\pi^2\hbar c}{240\,d^4}$. Sumar el punto cero de todos los modos del universo da un número absurdo, unas $10^{120}$ veces mayor que la energía oscura observada. Nadie sabe por qué ([[F16.10]]).`,
r`Los enlaces reales no son parábolas perfectas. Al estirarlos mucho, se rompen. El potencial de **Morse** lo recoge: los escalones se van juntando hacia la disociación y aparecen líneas débiles con $\Delta n=2$, los **sobretonos**. Dan al agua su ligero color azul.`]}]},
formulas:[
{n:'Niveles',f:r`E_n=\hbar\omega\left(n+\tfrac12\right)`,d:'Escalones iguales, desde medio escalón.'},
{n:'Frecuencia de un enlace',f:r`\omega=\sqrt{\frac k\mu}\qquad\mu=\frac{m_1m_2}{m_1+m_2}`,d:'Masa reducida de los dos átomos.'},
{n:'Anchura del estado fundamental',f:r`\Delta x=\sqrt{\frac{\hbar}{2m\omega}}`,d:'Desviación típica de la posición.'},
{n:'Operadores escalera',f:r`a^\dagger|n\rangle=\sqrt{n+1}|n+1\rangle`,d:r`Y $a|n\rangle=\sqrt n|n-1\rangle$.`},
{n:'Casimir',f:r`\frac FA=\frac{\pi^2\hbar c}{240\,d^4}`,d:'Atracción entre placas metálicas perfectas.'}],
ejemplo:{t:'El muelle del monóxido de carbono',p:[
r`El CO absorbe infrarrojo de $2143\ud{cm^{-1}}$. Las masas son $12,00$ y $15,995\ud{u}$. Halla la energía del escalón, la constante del enlace y cuánto se mueve en el estado fundamental. Compáralo con la longitud del enlace, $0,113\ud{nm}$.`,
{pasos:[
['Escalón',r`$\lambda=4,666\ud{\mu m}$, y $\frac{1239,8}{4666}=0,266\ud{eV}$.`],
['Masa reducida',r`$\frac{12\cdot15,995}{27,995}=6,856\ud{u}=1,138\cdot10^{-26}\ud{kg}$.`],
['Constante',r`$\omega=\frac{2\pi c}{\lambda}=4,037\cdot10^{14}\ud{s^{-1}}$. $k=\mu\omega^2=1855\ud{N/m}$.`],
['Amplitud',r`$\sqrt{\frac{\hbar}{2\mu\omega}}=3,39\cdot10^{-12}\ud{m}$: el $3\ud{\%}$ del enlace.`]]}],
fin:['Ese enlace es tan duro como el muelle de un amortiguador de bicicleta pequeño, pero del tamaño de un átomo. Es el más fuerte que se conoce entre dos átomos. Su línea infrarroja sirve para detectar CO en los humos y hasta en nubes entre las estrellas.'],
comprueba:[['6.62607e-34[J*s]*2.99792e8[m/s]*214300[1/m]',0.2657,'eV'],['12*15.995/27.995',6.856,''],['6.856*1.66054e-27[kg]*(2*pi*2.99792e8[m/s]*214300[1/m])^2',1855,'N/m'],['sqrt(1.05457e-34[J*s]/(2*6.856*1.66054e-27[kg]*4.0367e14[1/s]))',3.387,'pm'],['exp(-0.2657/0.025852)*1e5',3.44,'']]},
ejercicios:[
{nivel:'base',p:'Un oscilador tiene escalones de 4 unidades. ¿Cuánta energía tiene en el nivel más bajo?',calc:'4/2',r:2,u:'',pista:'Medio escalón.',sol:r`$\frac42=2$.`},
{nivel:'base',p:'¿Y en el tercer nivel, contando el más bajo como el primero?',calc:'4*2.5',r:10,u:'',pista:'Dos escalones más arriba.',sol:r`$2+2\cdot4=10$.`},
{nivel:'intermedio',p:'El HCl absorbe a 2886 cm⁻¹. ¿Qué longitud de onda es, en μm?',calc:'1e4/2886',r:3.465,u:'',pista:r`$\lambda=\frac{1}{2886}\ud{cm}$.`,sol:r`$\frac{10\,000}{2886}=3,465\ud{\mu m}$.`},
{nivel:'intermedio',p:'Con deuterio, la masa reducida del HCl pasa de 0,980 a 1,904 u. ¿A cuántos cm⁻¹ absorbe, si el enlace no cambia?',calc:'2886*sqrt(0.980/1.904)',r:2070,u:'',pista:r`$\omega\propto\frac{1}{\sqrt\mu}$.`,sol:r`$2886\cdot0,7174=2070\ud{cm^{-1}}$. El medido es $2091$: el enlace no es del todo una parábola.`},
{nivel:'carrera',p:'Un espejo de 40 kg cuelga con una frecuencia de 1 Hz. ¿Qué anchura tiene su estado fundamental, en attómetros (10⁻¹⁸ m)?',calc:'sqrt(1.0546e-34/(2*40*2*pi))*1e18',r:0.458,u:'',pista:r`$\sqrt{\frac{\hbar}{2m\omega}}$.`,sol:r`$\sqrt{\frac{1,055\cdot10^{-34}}{502,7}}=4,58\cdot10^{-19}\ud{m}=0,458$ attómetros. Es lo que miden los detectores de ondas gravitacionales.`},
{nivel:'carrera',p:'¿Qué presión de Casimir hay entre dos placas perfectas separadas 1 μm, en mPa?',calc:'pi^2*1.0546e-34[J*s]*2.998e8[m/s]/(240*(1[μm])^4)',r:1.3,u:'mPa',pista:r`$\frac{\pi^2\hbar c}{240d^4}$.`,sol:r`$\frac{3,12\cdot10^{-25}}{2,4\cdot10^{-22}}=1,3\cdot10^{-3}\ud{Pa}=1,3\ud{mPa}$.`}],
errores:[
['Pensar que se puede extraer la energía del punto cero','Es la más baja posible. No hay un nivel inferior al que bajar.'],
['Creer que en un nivel exacto la partícula oscila','La probabilidad no cambia con el tiempo. Para que oscile hace falta mezclar niveles.'],
['Contar el primer nivel como n = 1',r`En el oscilador se empieza en $n=0$; en la caja, en $n=1$.`]],
test:[
['base','¿Cómo son los escalones de un oscilador?',['Cada vez mayores','Iguales','Cada vez menores'],1,r`$\hbar\omega$.`],
['base','¿Por qué no se congela el helio a presión normal?',['Porque sus átomos se agitan demasiado incluso en el cero absoluto','Porque es un gas noble','Porque es un metal'],0,'Energía del punto cero.'],
['base','¿Qué absorbe una molécula de dióxido de carbono?',['Cualquier luz','Solo luz visible','Infrarrojo con la energía de su escalón'],2,'De ahí el efecto invernadero.'],
['intermedio','¿Qué forma tiene el estado fundamental?',['Un seno','Una parábola','Una gaussiana'],2,'La de mínima incertidumbre.'],
['intermedio','Cambias un átomo por un isótopo más pesado. ¿Qué le pasa a la frecuencia?',['Baja','Sube','No cambia'],0,r`$\omega=\sqrt{\frac k\mu}$.`],
['intermedio','¿Por qué no se nota la escalera en un péndulo?',['Porque no tiene niveles','Porque está en un nivel altísimo','Porque se mueve despacio'],1,'Un escalón no es nada comparado con el total.'],
['carrera',r`¿Qué hace $a^\dagger$ en un modo de luz?`,['Medirlo','Destruir un fotón','Crear un fotón'],2,'Sube un escalón.'],
['carrera','¿Qué estado se parece más a un muelle que oscila?',['Un nivel exacto alto','Un estado coherente','El fundamental'],1,'Una gaussiana que va y viene.'],
['carrera','¿De dónde sale la regla de que n cambie en una unidad?',[r`De que $x$ es suma de $a$ y $a^\dagger$`,'De la conservación de la masa','Del principio de exclusión'],0,'El dipolo solo une vecinos.']],
resumen:[r`$E_n=\hbar\omega\left(n+\frac12\right)$: escalones iguales y energía mínima distinta de cero.`,'Las vibraciones de las moléculas absorben infrarrojo según la dureza del enlace y las masas.',r`$a^\dagger$ y $a$ suben y bajan escalones.`,'Fonones y fotones son escalones de osciladores.'],
fuentes:[['OpenStax · Física universitaria, 7.5 El oscilador armónico cuántico',OS+'7-5-el-oscilador-armonico-cuantico'],['Wikipedia · Oscilador armónico cuántico',wiki('Oscilador_arm%C3%B3nico_cu%C3%A1ntico')],TONG]
})

ampliar('F13.07',{
minutos:55,
pregunta:'¿Qué significa medir en un mundo cuántico?',
clave:r`Medir no es leer un valor que ya estaba ahí. El sistema está en una **combinación** de posibilidades, sale **una**, al azar y con probabilidades conocidas, y desde entonces está en ella. El estado es un **vector**. Las magnitudes son **operadores**, y los resultados posibles, sus valores propios. Con esas reglas se resume toda la teoría.`,
objetivos:['Representar estados como vectores.','Calcular probabilidades y medias.','Interpretar los valores propios de un operador.','Usar conmutadores.'],
requiere:['F13.04'],
abre:['F13.08','F13.11','F13.12'],
matematicas:[
{t:'Flechas en un plano',p:[
r`Una flecha de longitud $1$ a $37$ grados tiene componentes $0,8$ y $0,6$. Sus cuadrados suman $0,64+0,36=1$. Si los ejes son los resultados posibles, los cuadrados son las **probabilidades**.`]},
{nivel:'intermedio',t:'Vectores y matrices',p:[
r`$|\psi\rangle=\begin{pmatrix}c_1\\c_2\end{pmatrix}$, y $\langle\psi|=(c_1^*\;c_2^*)$. $\langle\phi|\psi\rangle$ es el producto escalar. Una matriz $A$ tiene **valor propio** $a$ y vector propio $|a\rangle$ si $A|a\rangle=a|a\rangle$: no lo gira, solo lo estira.`]}],
niveles:{
base:[
{t:'Gafas de sol cruzadas',p:[
'Coge dos gafas de sol polarizadas. Pon un cristal delante de otro y gira uno. A 90 grados no pasa nada de luz. Ahora mete un **tercero** entre los dos, a 45 grados. ¡Vuelve a pasar luz! Has añadido un filtro y pasa más.',
{tabla:{cab:['Filtros','Luz que pasa, de la que sale del primero'],filas:[['0° y 90°','Nada'],['0°, 45° y 90°','Una cuarta parte'],['0°, 30°, 60° y 90°','Cuatro décimas partes']]}},
'El filtro no se limita a dejar pasar la luz que ya estaba a 45 grados. Le hace una pregunta a cada fotón, «¿estás a 45 o a 135?», y el fotón tiene que elegir. El que pasa **sale** a 45, aunque entrara a 0. Ha cambiado. Por eso tiene ahora posibilidades con el último.',
'Eso es medir en cuántica: preguntar cambia lo preguntado.']},
{t:'Las reglas del juego',p:[
{lista:['El sistema puede estar en una **mezcla** de posibilidades a la vez.','Al medir sale **una** sola. Cuál, es azar de verdad.','Cada una tiene su probabilidad, y esa sí se calcula.','Justo después, el sistema está en la que ha salido. Si repites enseguida la medida, sale lo mismo.']},
'¿Es azar de verdad, o es que no sabemos lo suficiente? Con un dado, si conocieras cada detalle, sabrías qué va a salir. En cuántica, no: no hay detalle que conocer. Se ha comprobado con experimentos ([[F13.12]]). De hecho, los generadores de números al azar más seguros funcionan con fotones y espejos.']}],
intermedio:[
{t:'Estados, operadores y probabilidades',p:[
{pasos:[
['Estado',r`Un vector $|\psi\rangle$ de longitud $1$.`],
['Magnitud',r`Un operador hermítico $A$. Sus valores propios $a_n$ son los **únicos** resultados posibles.`],
['Probabilidad',r`Se escribe $|\psi\rangle=\sum c_n|a_n\rangle$, y $P(a_n)=|c_n|^2=|\langle a_n|\psi\rangle|^2$.`],
['Después',r`El estado pasa a ser $|a_n\rangle$.`],
['Entre medidas',r`Evoluciona con la ecuación de Schrödinger.`]]},
r`La media de muchas medidas es $\langle A\rangle=\langle\psi|A|\psi\rangle=\sum|c_n|^2a_n$. No tiene por qué ser un resultado posible. Con un dado, la media es $3,5$.`]},
{t:'Preguntas incompatibles',p:[
r`Si $AB=BA$, hay vectores propios comunes, y las dos magnitudes pueden estar definidas a la vez. Si no, medir una **estropea** la otra. Para la posición y el momento, $[x,p]=i\hbar$.`,
{figura:(()=>{
  // Un estado y dos parejas de ejes: cada pareja es una pregunta distinta.
  const O=[280,205],R=165,P=(g,l=1)=>[O[0]+R*l*Math.cos(g*Math.PI/180),O[1]-R*l*Math.sin(g*Math.PI/180)],pz=[]
  for(const [g,t,c] of [[0,'A = 1','var(--gris)'],[90,'A = 2','var(--gris)'],[45,'B = 1','var(--c1)'],[135,'B = 2','var(--c1)']])pz.push(['flecha',...O,...P(g),t,{color:c,dx:g===0?30:g===90?0:g===45?24:-24,dy:g===90?-10:-2}])
  const e=P(25);pz.push(['flecha',...O,...e,'estado',{color:'var(--c2)',dx:34,dy:-2}],['linea',...e,e[0],O[1],{color:'var(--c2)',raya:true,grosor:1}],['linea',...e,...P(45,Math.cos(20*Math.PI/180)),{color:'var(--c2)',raya:true,grosor:1}])
  return esquema({alto:225,titulo:'Un estado proyectado sobre dos parejas de ejes',piezas:pz})
})(),pie:'Cada pareja de ejes es una pregunta. El estado de respuesta segura en una es una mezcla en la otra.'}]}],
carrera:[
{t:'El espacio de Hilbert',p:[
r`La función de onda es una lista infinita de componentes, $\psi(x)=\langle x|\psi\rangle$. En otra base son otras, $\tilde\psi(p)=\langle p|\psi\rangle$, la transformada de Fourier. El vector es el mismo. Que $A$ sea hermítico, $A=A^\dagger$, garantiza valores propios reales y vectores propios ortogonales, que forman base: $\sum|a_n\rangle\langle a_n|=1$.`,
r`La evolución es $|\psi(t)\rangle=e^{-iHt/\hbar}|\psi(0)\rangle$, un operador **unitario**: gira el vector sin cambiar su longitud. Para la media de una magnitud que no depende del tiempo de forma explícita,`,
{f:r`\frac{\dd\langle A\rangle}{\dd t}=\frac{i}{\hbar}\,\langle[H,A]\rangle`},
r`Si $A$ conmuta con $H$, se conserva. Es el mismo papel que tenían los corchetes de Poisson en la mecánica de Hamilton, con $\{\,,\}\to\frac{1}{i\hbar}[\,,]$.`]},
{t:'Estados mezcla',p:[
r`Si solo sabes que el sistema está en $|\psi_1\rangle$ con probabilidad $p_1$ o en $|\psi_2\rangle$ con $p_2$, no hay un vector que lo describa. Se usa la **matriz densidad**, $\rho=\sum p_i|\psi_i\rangle\langle\psi_i|$, y $\langle A\rangle=\operatorname{Tr}(\rho A)$. Un estado puro cumple $\operatorname{Tr}\rho^2=1$, y una mezcla, menos. Una superposición a partes iguales y una moneda al aire dan la misma diagonal. Se distinguen en los elementos de fuera, que son los que producen interferencia. La decoherencia los borra.`]},
{t:'El problema de la medida',p:[
r`Hay dos reglas de evolución: la ecuación de Schrödinger, continua y determinista, y el salto al medir. ¿Cuándo se aplica la segunda, si el aparato también está hecho de átomos? La teoría, tal cual, no lo dice. La decoherencia explica por qué no vemos superposiciones de objetos grandes, pero no por qué sale **un** resultado. Hay varias respuestas, que predicen casi siempre lo mismo:`,
{lista:['**Copenhague**: la función de onda describe lo que podemos predecir, y el salto es una actualización.','**Muchos mundos**: no hay salto. Ocurren todos los resultados, en ramas que ya no se ven.','**Ondas piloto** de De Broglie y Bohm: las partículas tienen posiciones, guiadas por la onda.','**Colapso objetivo**: la ecuación tiene un término más, muy pequeño. Esta sí se puede poner a prueba, y de momento no hay señal de él.']}]}]},
formulas:[
{n:'Probabilidad de un resultado',f:r`P(a_n)=|\langle a_n|\psi\rangle|^2`,d:'Regla de Born.'},
{n:'Valor medio',f:r`\langle A\rangle=\langle\psi|A|\psi\rangle=\sum|c_n|^2a_n`,d:'De muchas medidas sobre sistemas preparados igual.'},
{n:'Dispersión',f:r`\Delta A=\sqrt{\langle A^2\rangle-\langle A\rangle^2}`,d:'Cero solo en un vector propio.'},
{n:'Evolución de una media',f:r`\frac{\dd\langle A\rangle}{\dd t}=\frac i\hbar\langle[H,A]\rangle`,d:'Si conmuta con la energía, se conserva.'},
{n:'Filtro polarizador',f:r`P=\cos^2\theta`,d:'Ley de Malus, para cada fotón.'}],
ejemplo:{t:'Medir la energía',p:[
r`Un sistema tiene dos niveles, de $1,00$ y $3,00\ud{eV}$, y está en el estado $0,6\,|1\rangle+0,8\,|2\rangle$. ¿Qué puede salir al medir la energía? ¿Cuánto valen la media y la dispersión? ¿Qué probabilidad hay de encontrarlo en $\frac{1}{\sqrt2}(|1\rangle+|2\rangle)$?`,
{pasos:[
['Resultados',r`$1\ud{eV}$ con probabilidad $0,36$ y $3\ud{eV}$ con $0,64$. Nada más.`],
['Media',r`$0,36\cdot1+0,64\cdot3=2,28\ud{eV}$.`],
['Dispersión',r`$\langle E^2\rangle=0,36+5,76=6,12$. $\sqrt{6,12-2,28^2}=0,96\ud{eV}$.`],
['Otra pregunta',r`$\left(\frac{0,6+0,8}{\sqrt2}\right)^2=0,98$.`]]}],
fin:['Nunca saldrá 2,28. Es el promedio de muchas medidas en sistemas iguales. Y al preguntar por la combinación de los dos niveles, la respuesta es casi segura: el mismo estado es dudoso para una pregunta y casi cierto para otra.'],
comprueba:[['0.36*1+0.64*3',2.28,''],['sqrt(0.36+0.64*9-2.28^2)',0.96,''],['(1.4)^2/2',0.98,''],['cos(30[°])^6',0.4219,''],['cos(45[°])^4',0.25,'']]},
ejercicios:[
{nivel:'base',p:'Un fotón pasa un filtro con probabilidad 1/2 y luego otro con probabilidad 1/2. De 1000, ¿cuántos pasan los dos?',calc:'1000/4',r:250,u:'',pista:'Multiplica las probabilidades.',sol:r`$1000\cdot\frac12\cdot\frac12=250$.`},
{nivel:'base',p:'Un resultado vale 10 con probabilidad 0,3 y 20 con probabilidad 0,7. ¿Cuál es la media?',calc:'0.3*10+0.7*20',r:17,u:'',pista:'Pesa cada valor con su probabilidad.',sol:r`$3+14=17$.`},
{nivel:'intermedio',p:'¿Qué tanto por ciento de los fotones polarizados verticalmente pasa un filtro inclinado 25 grados?',calc:'cos(25[°])^2',r:82.1,u:'%',pista:r`$\cos^2\theta$.`,sol:r`$0,9063^2=82,1\ud{\%}$.`},
{nivel:'intermedio',p:'Un estado es c₁|1⟩ + c₂|2⟩ con c₁ = 0,28. ¿Cuánto vale |c₂|?',calc:'sqrt(1-0.28^2)',r:0.96,u:'',pista:'Las probabilidades suman 1.',sol:r`$\sqrt{1-0,0784}=0,96$.`},
{nivel:'carrera',p:'Un fotón se gira de 0 a 90 grados con 10 filtros intermedios iguales, cada uno 9 grados más que el anterior, el último a 90. ¿Qué tanto por ciento pasa?',calc:'cos(9[°])^20',r:78.1,u:'%',pista:r`$(\cos^29^\circ)^{10}$.`,sol:r`$0,9877^{20}=0,781=78,1\ud{\%}$. Con infinitos filtros pasarían todos.`},
{nivel:'carrera',p:'Una matriz densidad de dos niveles tiene diagonal 0,5 y 0,5, y fuera 0,3. ¿Cuánto vale Tr ρ²?',calc:'0.25+0.25+2*0.09',r:0.68,u:'',pista:'Suma los cuadrados de los cuatro elementos.',sol:r`$0,25+0,25+0,18=0,68$. Es una mezcla con algo de coherencia.`}],
errores:[
['Creer que la media es un resultado posible','Los resultados son los valores propios. La media puede no ser ninguno.'],
['Confundir superposición con no saber','Una superposición produce interferencia. Una moneda tapada, no.'],
['Pensar que medir dos veces da azar dos veces','Si la segunda medida es igual e inmediata, sale lo mismo.']],
test:[
['base','Entre dos filtros cruzados metes uno a 45 grados. ¿Qué pasa?',['Pasa algo de luz','Sigue sin pasar nada','Se ve un arcoíris'],0,'El filtro central cambia el estado de los fotones.'],
['base','Mides algo dos veces seguidas. ¿Qué sale la segunda vez?',['Otra cosa al azar','Lo contrario','Lo mismo'],2,'El sistema quedó en ese estado.'],
['base','¿De qué tipo es el azar cuántico?',['Falta de datos','Azar de verdad','Error del aparato'],1,'No hay detalles ocultos que lo expliquen de forma local.'],
['intermedio','¿Qué resultados puede dar una medida?',['Cualquiera','Los valores propios del operador','Solo la media'],1,'Ningún otro.'],
['intermedio',r`Si $|\psi\rangle=\sum c_n|a_n\rangle$, ¿cuál es la probabilidad de $a_n$?`,[r`$|c_n|^2$`,r`$c_n$`,r`$a_n^2$`],0,'Regla de Born.'],
['intermedio','¿Cuándo se pueden conocer a la vez dos magnitudes?',['Siempre','Nunca','Cuando sus operadores conmutan'],2,'Comparten vectores propios.'],
['carrera','¿Qué magnitudes se conservan?',['Las que tienen media cero','Las que no dependen de x','Las que conmutan con el hamiltoniano'],2,r`$\frac{\dd\langle A\rangle}{\dd t}=0$.`],
['carrera',r`¿Qué indica $\operatorname{Tr}\rho^2<1$?`,['Que el estado es una mezcla','Que falta normalizar','Que es un estado puro'],0,'Hay falta de información o entrelazamiento con el entorno.'],
['carrera','¿Qué no explica la decoherencia?',['Por qué se pierde la interferencia','Por qué sale un resultado concreto','Por qué no vemos gatos en superposición'],1,'Ahí siguen las distintas interpretaciones.']],
resumen:['El estado es un vector; las magnitudes, operadores hermíticos.',r`Solo salen valores propios, con probabilidad $|\langle a_n|\psi\rangle|^2$.`,'Medir deja al sistema en el estado que corresponde al resultado.','Dos magnitudes que no conmutan no pueden estar definidas a la vez en general.'],
fuentes:[['Wikipedia · Postulados de la mecánica cuántica',wiki('Postulados_de_la_mec%C3%A1nica_cu%C3%A1ntica')],TONG,TONGT]
})

ampliar('F13.08',{
minutos:50,
pregunta:'¿Qué imán diminuto llevan dentro los protones de tu cuerpo?',
clave:r`El **espín**. Cada electrón y cada protón es un imán que solo admite dos respuestas, «arriba» o «abajo», se mida en la dirección que se mida. No gira como una peonza, aunque se le llame giro. Gracias a él hay imanes de nevera, tabla periódica y resonancias magnéticas en los hospitales.`,
objetivos:['Cuantizar el momento angular.','Interpretar el experimento de Stern y Gerlach.','Usar las matrices de Pauli.','Calcular frecuencias de resonancia.'],
requiere:['F13.07','F03.07','F11.07'],
abre:['F13.09','F13.10','F14.09','Q11.06'],
matematicas:[
{t:'Dos respuestas',p:[
r`Si algo solo puede ser $+1$ o $-1$, la media dice cuántas veces sale cada uno. Media $0$: mitad y mitad. Media $0,6$: $80\ud{\%}$ de $+1$ y $20\ud{\%}$ de $-1$, porque $0,8-0,2=0,6$.`]},
{nivel:'carrera',t:'Las matrices de Pauli',p:[
r`$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix}$, $\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$. Las tres tienen valores propios $\pm1$, y $\sigma_x\sigma_y=i\sigma_z=-\sigma_y\sigma_x$.`]}],
niveles:{
base:[
{t:'Un haz que se parte en dos',p:[
'En 1922, Otto Stern y Walther Gerlach lanzaron átomos de plata entre los polos de un imán con forma especial. Cada átomo es un imán pequeñísimo. Si apuntaran en cualquier dirección, el haz se extendería en una mancha alargada. Salieron **dos** manchas separadas, y nada en medio.',
{figura:esquema({alto:215,titulo:'Experimento de Stern y Gerlach',piezas:[['trazo','M25 85h60v40h-60z',{color:'var(--gris)'}],['texto',55,150,'horno'],['trazo','M200 20h120v45l-60 22l-60-22z',{color:'var(--c3)',relleno:'var(--c3)'}],['trazo','M200 190h120v-62h-120z',{color:'var(--c2)',relleno:'var(--c2)'}],['texto',260,48,'N'],['texto',260,166,'S'],['flecha',85,105,195,105,'',{color:'var(--c1)'}],['linea',195,105,260,104,{color:'var(--c1)',grosor:3}],['trazo','M260 104Q330 102 460 62',{color:'var(--c1)',grosor:3}],['trazo','M260 104Q330 107 460 148',{color:'var(--c1)',grosor:3}],['linea',465,20,465,190,{color:'var(--tinta)',grosor:4}],['circulo',465,61,6,{color:'var(--c1)',relleno:'var(--c1)'}],['circulo',465,149,6,{color:'var(--c1)',relleno:'var(--c1)'}],['texto',512,66,'arriba'],['texto',512,154,'abajo']]}),pie:'Cada átomo acaba arriba o abajo. Nunca en el centro.'},
'El imán le pregunta a cada átomo «¿arriba o abajo?», y solo hay esas dos respuestas. Si luego le preguntas «¿izquierda o derecha?», también responde una de las dos, al azar, y **olvida** lo que había dicho antes.']},
{t:'Del hospital a la nevera',p:[
'**Resonancia magnética.** Los protones del agua de tu cuerpo son imanes de espín. Dentro del aparato, un campo enorme hace que los de «a favor» sean unos pocos más por millón que los de «en contra». Una onda de radio con la energía justa les da la vuelta. Al volver, emiten, y con esa señal se dibuja el interior del cuerpo. Sin rayos X.',
'**Imanes.** En el hierro, los espines de muchos electrones apuntan todos hacia el mismo lado.',
'**Discos duros.** Cada bit es una zona diminuta con los espines hacia un lado o hacia el otro. La cabeza que los lee es un sándwich de capas finísimas cuya resistencia cambia según coincidan o no los espines de las capas. Ese efecto, la magnetorresistencia gigante, mereció el Nobel de 2007 y multiplicó por cien la capacidad de los discos.',
'**Relojes atómicos.** El segundo se define con el cesio. Su electrón exterior y su núcleo son dos imanes, que pueden apuntar hacia el mismo lado o al contrario. Cambiar de una posición a otra exige microondas de una frecuencia exacta, 9 192 631 770 oscilaciones por segundo.',
'**Tu silla.** En cada estado caben dos electrones con espines opuestos, no más. De ahí que los átomos ocupen sitio y que no atravieses la silla.']}],
intermedio:[
{t:'El momento angular va a saltos',p:[
{f:r`L=\sqrt{\ell(\ell+1)}\,\hbar\qquad\qquad L_z=m\hbar\qquad m=-\ell,\dots,\ell`},
r`Para el momento angular **orbital**, $\ell=0,1,2\dots$ Hay $2\ell+1$ orientaciones. $L_z$ nunca llega a valer $L$, porque entonces $L_x$ y $L_y$ serían cero con seguridad, y no conmutan con $L_z$.`,
r`El espín cumple las mismas reglas, pero admite valores **semienteros**. El electrón, el protón y el neutrón tienen $s=\frac12$: dos orientaciones, $\pm\frac\hbar2$. El fotón, $s=1$. No hay nada que dé vueltas: si el electrón fuera una bolita girando, su superficie iría mucho más deprisa que la luz.`]},
{t:'El imán asociado',p:[
{f:r`E=-\vec\mu\cdot\vec B\qquad\qquad\mu_z=-g\,m_s\,\mu_B\qquad\mu_B=\frac{e\hbar}{2m_e}=5,788\cdot10^{-5}\ud{eV/T}`},
r`Para el espín del electrón, $g\approx2$, el doble de lo que daría una carga girando. En un campo, los dos niveles se separan $\Delta E=g\mu_BB$, y una onda con $hf=\Delta E$ los conecta. Para el electrón son $28\ud{GHz}$ por tesla. Para el protón, $42,58\ud{MHz}$ por tesla: la radio de los hospitales.`]}],
carrera:[
{t:'El álgebra',p:[
{f:r`[J_x,J_y]=i\hbar J_z\quad\text{y cíclicas}\qquad\qquad[J^2,J_z]=0`},
r`Solo con eso, y los operadores $J_\pm=J_x\pm iJ_y$, que suben y bajan $m$, se demuestra que $J^2=j(j+1)\hbar^2$ con $j$ entero **o semientero**. Las funciones de la posición solo admiten enteros, porque deben volver a su valor al dar una vuelta. El espín no es una función de la posición, y no está obligado.`]},
{t:'Espín un medio',p:[
r`$\vec S=\frac\hbar2\vec\sigma$. El estado que apunta en la dirección $(\theta,\varphi)$ es`,
{f:r`|\hat n\rangle=\cos\frac\theta2\,|{\uparrow}\rangle+e^{i\varphi}\operatorname{sen}\frac\theta2\,|{\downarrow}\rangle`},
r`El medio ángulo lo cambia todo. «Arriba» y «abajo», opuestos en el espacio, son vectores **perpendiculares**. Y al girar $360$ grados, el estado cambia de **signo**; hacen falta $720$ para volver. Se comprobó en $1975$ con neutrones, partiendo el haz, girando una mitad y viendo desplazarse las franjas.`,
r`En un campo, la media del espín precesa a la frecuencia de **Larmor**, $\omega=\frac{g\mu_BB}{\hbar}$. Con un campo pequeño que gire a la misma frecuencia, el espín va y viene entre arriba y abajo: son las **oscilaciones de Rabi**, con las que se maneja un bit cuántico.`]},
{t:'Sumar momentos angulares',p:[
r`Al juntar $j_1$ y $j_2$, el total va de $|j_1-j_2|$ a $j_1+j_2$ en pasos de uno. Dos electrones dan $S=1$, el **triplete**, con tres estados, o $S=0$, el **singlete**,`,
{f:r`|0,0\rangle=\tfrac{1}{\sqrt2}\left(|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle\right)`},
r`En el átomo, el espín se acopla con el giro orbital, y separa los niveles: es la **estructura fina** ([[F13.09]]). El espín y el valor $g=2$ salen solos de la ecuación relativista de **Dirac** ($1928$). Las correcciones cuánticas del campo dan $g=2,002\,319\,304\,36$, y la teoría y el experimento coinciden en doce cifras. Ninguna otra predicción de la ciencia es tan exacta.`]}]},
formulas:[
{n:'Momento angular',f:r`J=\sqrt{j(j+1)}\,\hbar\qquad J_z=m\hbar`,d:r`$m$ va de $-j$ a $j$: $2j+1$ valores.`},
{n:'Separación en un campo',f:r`\Delta E=g\mu_BB`,d:r`Espín del electrón, $g\approx2,0023$.`},
{n:'Resonancia',f:r`f=\frac{\gamma}{2\pi}B`,d:'28,02 GHz/T para el electrón y 42,58 MHz/T para el protón.'},
{n:'Espín en otra dirección',f:r`P(\uparrow)=\cos^2\frac\theta2`,d:r`$\theta$, ángulo entre la preparación y la medida.`},
{n:'Fuerza en un campo no uniforme',f:r`F_z=\mu_z\frac{\partial B_z}{\partial z}`,d:'La que separa los haces de Stern y Gerlach.'}],
ejemplo:{t:'Separar átomos de plata',p:[
r`Unos átomos de plata, de $1,79\cdot10^{-25}\ud{kg}$ y momento $\mu_B=9,274\cdot10^{-24}\ud{J/T}$, van a $500\ud{m/s}$ por un imán de $3,5\ud{cm}$ con un gradiente de $1000\ud{T/m}$. ¿Cuánto se separan los dos haces al salir?`,
{pasos:[
['Fuerza',r`$9,274\cdot10^{-24}\cdot1000=9,27\cdot10^{-21}\ud{N}$.`],
['Aceleración',r`$\frac{9,27\cdot10^{-21}}{1,79\cdot10^{-25}}=5,18\cdot10^4\ud{m/s^2}$.`],
['Tiempo',r`$\frac{0,035}{500}=70\ud{\mu s}$.`],
['Separación',r`Cada haz se desvía $\frac12at^2=0,127\ud{mm}$. Entre ellos, $0,25\ud{mm}$.`]]}],
fin:['Una separación como el grosor de dos folios. Cuentan que la placa salió en blanco y que las dos manchas aparecieron cuando Stern le echó el aliento: fumaba puros baratos, con mucho azufre, y la plata se ennegreció. Es la plata que oscurece los cubiertos.'],
comprueba:[['9.274e-24[J/T]*1000[T/m]/(1.79e-25[kg])/1e4',5.181,'m/s^2'],['0.035[m]/(500[m/s])',70,'μs'],['9.274e-24[J/T]*1000[T/m]/(1.79e-25[kg])*(70[μs])^2',0.254,'mm'],['2.0023*9.274e-24[J/T]*1[T]/(6.62607e-34[J*s])',28.02,'GHz'],['6.62607e-34*63.87e6/(2*1.380649e-23*310)*1e6',4.94,'']]},
ejercicios:[
{nivel:'base',p:'De 200 átomos, 130 salen arriba. ¿Cuántos salen abajo?',calc:'200-130',r:70,u:'',pista:'No hay más opciones.',sol:r`$200-130=70$.`},
{nivel:'base',p:'Un aparato de resonancia usa 42,58 MHz por tesla. ¿Qué frecuencia necesita con 3 T, en MHz?',calc:'42.58*3',r:127.7,u:'',pista:'Multiplica.',sol:r`$42,58\cdot3=127,7\ud{MHz}$.`},
{nivel:'intermedio',p:'¿Cuántas orientaciones tiene un momento angular con ℓ = 3?',calc:'2*3+1',r:7,u:'',pista:r`$2\ell+1$.`,sol:r`$2\cdot3+1=7$.`},
{nivel:'intermedio',p:'¿Cuánto vale el ángulo mínimo entre L y el eje z para ℓ = 2, en grados?',calc:'acos(2/sqrt(6))',r:35.3,u:'°',pista:r`$\cos\alpha=\frac{\ell}{\sqrt{\ell(\ell+1)}}$.`,sol:r`$\frac{2}{\sqrt6}=0,8165$, $\alpha=35,3\ud{^\circ}$.`},
{nivel:'carrera',p:'Un espín preparado hacia arriba se mide en un eje inclinado 60 grados. ¿Qué probabilidad hay de «arriba», en tanto por ciento?',calc:'cos(30[°])^2',r:75,u:'%',pista:r`$\cos^2\frac\theta2$.`,sol:r`$\cos^230^\circ=0,75=75\ud{\%}$.`},
{nivel:'carrera',p:'Un electrón tiene ℓ = 1 y s = ½. ¿Cuántos estados hay en total con j = 3/2?',calc:'2*1.5+1',r:4,u:'',pista:r`$2j+1$.`,sol:r`$2\cdot\frac32+1=4$. Con los dos de $j=\frac12$, seis, igual que $3\cdot2$.`}],
errores:[
['Imaginar el electrón como una bolita que da vueltas','No tiene tamaño medible ni nada que gire. El espín es una propiedad propia, como la carga.'],
['Creer que «arriba» y «abajo» son las únicas direcciones en que puede apuntar','Puede estar preparado en cualquiera. Lo que tiene dos valores es el resultado de medir.'],
['Pensar que la resonancia magnética usa radiación ionizante','Son ondas de radio. Lo de «nuclear» se refiere a los núcleos de hidrógeno.']],
test:[
['base','¿Cuántas manchas salieron en el experimento de Stern y Gerlach?',['Una alargada','Dos','Infinitas'],1,'Dos respuestas posibles.'],
['base','¿Qué átomos dan la imagen en una resonancia?',['Los de hierro','Los de calcio de los huesos','Los de hidrógeno del agua'],2,'Sus protones son imanes.'],
['base','¿Cuántos electrones caben en un mismo estado de un átomo, contando el espín?',['Dos, con espines opuestos','Ocho','Los que quieran'],0,'Por eso la materia ocupa sitio.'],
['intermedio','¿Qué espín tiene el electrón?',['Cero','Un medio','Uno'],1,r`$\pm\frac\hbar2$.`],
['intermedio',r`¿Por qué $L_z$ nunca es igual a $L$?`,['Porque las otras componentes serían cero a la vez','Porque L es siempre impar','Porque lo impide el núcleo'],0,'Y no conmutan.'],
['intermedio','Duplicas el campo magnético. ¿Qué hace la frecuencia de resonancia?',['Se cuadruplica','No cambia','Se duplica'],2,r`$f=\frac{\gamma B}{2\pi}$.`],
['carrera','Un espín un medio da una vuelta de 360 grados. ¿Qué le pasa al estado?',['Cambia de signo','Nada','Se anula'],0,'Hacen falta 720.'],
['carrera','¿Qué valores de espín total dan dos electrones?',['Solo 1','0 y 1','½ y 1'],1,'Singlete y triplete.'],
['carrera',r`¿Qué ecuación predice $g=2$?`,['La de Schrödinger','La de Maxwell','La de Dirac'],2,'Une cuántica y relatividad.']],
resumen:[r`El momento angular está cuantizado: $L=\sqrt{\ell(\ell+1)}\hbar$ y $L_z=m\hbar$.`,'El espín es un momento angular propio. Para el electrón, dos valores en cualquier dirección.','En un campo magnético, los niveles de espín se separan y absorben ondas de radio o microondas.',r`Un espín preparado en una dirección da «arriba» en otra con probabilidad $\cos^2\frac\theta2$.`],
fuentes:[['OpenStax · Física universitaria, 8.3 Espín del electrón',OS+'8-3-espin-del-electron'],['OpenStax · Física universitaria, 8.2 Momento dipolar magnético orbital del electrón',OS+'8-2-momento-dipolar-magnetico-orbital-del-electron'],['Wikipedia · Experimento de Stern y Gerlach',wiki('Experimento_de_Stern_y_Gerlach')]]
})

ampliar('F13.09',{
minutos:55,
pregunta:'¿Por qué cada elemento tiene su propio código de barras de colores?',
clave:r`Porque sus electrones solo pueden tener ciertas energías, y al saltar emiten fotones con la diferencia exacta. El **hidrógeno**, con un solo electrón, se resuelve con papel y lápiz: $E_n=-\frac{13,6\ud{eV}}{n^2}$. De sus ondas salen los **orbitales**, y de ellos, la tabla periódica y toda la química.`,
objetivos:['Calcular las líneas del hidrógeno.','Interpretar los números cuánticos y los orbitales.','Calcular radios y probabilidades.','Conocer las correcciones finas.'],
requiere:['F13.04','F13.08'],
abre:['F13.10','F13.11','F16.02','Q01.05'],
matematicas:[
{t:'Restar inversos de cuadrados',p:[
r`Del nivel $3$ al $2$: $13,6\left(\frac14-\frac19\right)=13,6\cdot0,1389=1,89\ud{eV}$. Con la regla del $1240$, $\frac{1240}{1,89}=656\ud{nm}$, rojo. Es el rojo de las nebulosas.`]},
{nivel:'carrera',t:'Probabilidad en una cáscara',p:[
r`La probabilidad de estar entre $r$ y $r+\dd r$ es $|\psi|^2$ por el volumen de la cáscara, $4\pi r^2\dd r$. Cerca del núcleo la cáscara es diminuta. Por eso el punto de mayor densidad es el centro, pero la distancia más probable no es cero.`]}],
niveles:{
base:[
{t:'Códigos de barras',p:[
'Haz pasar la luz de un tubo de hidrógeno por un prisma. No sale un arcoíris, sino unas pocas **rayas**: una roja, una azul verdosa y varias violetas. El sodio da otras. El hierro, miles. Son la huella dactilar de cada elemento.',
{figura:(()=>{
  // Líneas visibles del hidrógeno a escala entre 380 y 700 nm.
  const X=l=>30+500*(l-380)/320,pz=[['trazo','M30 30h500v80h-500z',{color:'var(--gris)'}]]
  for(const [l,c,t] of [[656.3,'rgb(230,20,0)','656'],[486.1,'rgb(0,190,230)','486'],[434,'rgb(60,60,255)','434'],[410.2,'rgb(130,40,230)','410']])pz.push(['linea',X(l),30,X(l),110,{color:c,grosor:4}],['texto',X(l),130,t])
  pz.push(['texto',280,158,'longitud de onda (nm)'],['texto',X(656.3),22,'3 → 2'],['texto',X(486.1),22,'4 → 2'])
  return esquema({alto:170,titulo:'Líneas visibles del hidrógeno',piezas:pz})
})(),pie:'Las cuatro líneas visibles del hidrógeno. Todas acaban en el segundo nivel.'},
'En 1868, durante un eclipse, se vio en la luz del Sol una raya amarilla que no era de nadie. Era un elemento desconocido, y lo llamaron **helio**, por el Sol. Se encontró en la Tierra veintisiete años después.',
'Así sabemos de qué están hechas las estrellas sin ir a ellas.']},
{t:'Nubes, no órbitas',p:[
'El dibujo del átomo como un sistema solar en miniatura es bonito, pero falso. El electrón no da vueltas: está en una **nube**, el orbital, con una forma según su energía y su giro.',
{tabla:{cab:['Orbital','Forma','Cuántos hay'],filas:[['s','Una bola','1'],['p','Dos lóbulos, como una pesa','3'],['d','Casi todos, cuatro lóbulos, como un trébol','5'],['f','Más complicadas','7']]}},
'En cada uno caben dos electrones. Uno, tres, cinco y siete orbitales, por dos: 2, 6, 10 y 14. Mira la tabla periódica y cuenta las columnas de cada zona. Son esos números.',
'El átomo está casi vacío. Si el núcleo fuera una canica en el centro de un estadio, la nube llegaría a las últimas gradas.']}],
intermedio:[
{t:'Niveles y líneas',p:[
{f:r`E_n=-\frac{13,606\ud{eV}}{n^2}\qquad\qquad\frac1\lambda=R\left(\frac{1}{n_1^2}-\frac{1}{n_2^2}\right)\qquad R=1,097\cdot10^7\ud{m^{-1}}`},
r`La energía es negativa porque el electrón está atrapado, y $13,6\ud{eV}$ son los necesarios para arrancarlo. Las líneas que acaban en $n=1$ son ultravioletas (**Lyman**), en $n=2$ visibles (**Balmer**) y en $n=3$ infrarrojas (**Paschen**).`,
r`Para un ion con un solo electrón y $Z$ protones, como $\mathrm{He^+}$, la energía se multiplica por $Z^2$ y el radio se divide entre $Z$.`]},
{t:'Los números cuánticos',p:[
{tabla:{cab:['Número','Valores','Qué fija'],filas:[[r`$n$`,'1, 2, 3…','La energía y el tamaño'],[r`$\ell$`,r`0 a $n-1$ (s, p, d, f)`,'La forma y el momento angular'],[r`$m$`,r`$-\ell$ a $\ell$`,'La orientación'],[r`$m_s$`,r`$\pm\frac12$`,'El espín']]}},
r`En el nivel $n$ hay $2n^2$ estados, todos con la misma energía en el hidrógeno. El tamaño crece como $n^2a_0$, con $a_0=0,0529\ud{nm}$, el **radio de Bohr**. Se han preparado átomos con $n=300$, del tamaño de una bacteria.`,
{figura:(()=>{
  // Densidad radial 4πr²|ψ|² de los estados 1s, 2s y 2p, en unidades de a0.
  const f1=r=>4*r*r*Math.exp(-2*r),f2=r=>r*r*(2-r)**2*Math.exp(-r)/8,f3=r=>r**4*Math.exp(-r)/24
  return grafica({x:[0,14],y:[0,.6],ejeX:'distancia al núcleo (radios de Bohr)',ejeY:'probabilidad por radio de Bohr',titulo:'Distancia del electrón al núcleo',series:[{f:f1,nombre:'1s'},{f:f2,nombre:'2s'},{f:f3,nombre:'2p'}],marcas:[{x:1,y:f1(1)}]})
})(),pie:'El 1s tiene su máximo en un radio de Bohr. El 2s pasa una parte del tiempo muy cerca del núcleo; el 2p, no.'}]}],
carrera:[
{t:'Separar la ecuación',p:[
r`Como el potencial solo depende de $r$, $\psi=R_{n\ell}(r)\,Y_\ell^m(\theta,\varphi)$. Los $Y_\ell^m$, **armónicos esféricos**, son comunes a todos los problemas con simetría esférica. Con $u=rR$ queda una ecuación en una dimensión:`,
{f:r`-\frac{\hbar^2}{2\mu}u''+\left[\frac{\hbar^2\ell(\ell+1)}{2\mu r^2}-\frac{e^2}{4\pi\varepsilon_0r}\right]u=E\,u`},
r`El término con $\ell(\ell+1)$ es la barrera centrífuga, que aleja del núcleo los estados con momento angular. La condición de que $u$ no crezca lejos obliga a cortar una serie, y de ahí sale $n$. El estado fundamental es $\psi_{1s}=\frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}$.`,
r`Que la energía no dependa de $\ell$ es una rareza del potencial $\frac1r$. Viene de la misma simetría oculta que hace que las órbitas de Kepler se cierren: el vector de Runge-Lenz se conserva.`]},
{t:'Estructura fina, Lamb y 21 centímetros',p:[
r`El tamaño de las correcciones lo fija la constante de **estructura fina**,`,
{f:r`\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}\approx\frac{1}{137,036}\qquad\qquad E_1=-\tfrac12\alpha^2m_ec^2`},
{tabla:{cab:['Corrección','Tamaño respecto a la energía','Causa'],filas:[['Fina',r`$\alpha^2\sim5\cdot10^{-5}$`,'Relatividad y acoplamiento del espín con la órbita'],['Lamb',r`$\alpha^3$`,'El campo electromagnético del vacío'],['Hiperfina',r`$\alpha^2\frac{m_e}{m_p}$`,'El imán del protón']]}},
r`La hiperfina del estado fundamental son $5,87\ud{\mu eV}$: $1420\ud{MHz}$, $21\ud{cm}$. Con esa línea de radio se ha hecho el mapa del hidrógeno de la Vía Láctea ([[F16.07]]). Un átomo suelto tarda de media once millones de años en emitirla.`]},
{t:'Reglas de selección y precisión',p:[
r`Un fotón se lleva una unidad de momento angular, así que $\Delta\ell=\pm1$ y $\Delta m=0,\pm1$. El estado $2s$ no puede bajar a $1s$ con un fotón. Lo hace con dos, y tarda $0,12\ud{s}$, cien millones de veces más que el $2p$.`,
r`Esa línea tan fina, la $1s$-$2s$, se ha medido con quince cifras. Se compara con la del **antihidrógeno**, fabricado en el CERN, y coinciden en doce: materia y antimateria tienen los mismos colores.`]}]},
formulas:[
{n:'Niveles del hidrógeno',f:r`E_n=-\frac{13,606\ud{eV}}{n^2}`,d:r`Por $Z^2$ en un ion con un solo electrón.`},
{n:'Fórmula de Rydberg',f:r`\frac1\lambda=R\left(\frac{1}{n_1^2}-\frac{1}{n_2^2}\right)`,d:r`$R=1,097\cdot10^7\ud{m^{-1}}$.`},
{n:'Radio de Bohr',f:r`a_0=\frac{4\pi\varepsilon_0\hbar^2}{m_ee^2}=0,0529\ud{nm}`,d:r`Tamaño del nivel $n$: $n^2a_0$.`},
{n:'Estado fundamental',f:r`\psi_{1s}=\frac{1}{\sqrt{\pi a_0^3}}e^{-r/a_0}`,d:'Esférico.'},
{n:'Constante de estructura fina',f:r`\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}\approx\frac{1}{137}`,d:'Sin unidades. Mide la intensidad del electromagnetismo.'}],
ejemplo:{t:'La línea roja y una nube',p:[
r`Calcula la longitud de onda de la transición $3\to2$ del hidrógeno, la energía para arrancar el electrón desde $n=2$ y la probabilidad de encontrar el electrón del estado fundamental a menos de un radio de Bohr del núcleo.`,
{pasos:[
['Energía',r`$13,606\left(\frac14-\frac19\right)=1,890\ud{eV}$.`],
['Longitud de onda',r`$\frac{1239,84}{1,890}=656\ud{nm}$.`],
['Arrancar',r`$\frac{13,606}{4}=3,40\ud{eV}$.`],
['Probabilidad',r`$\int_0^{a_0}\frac{4r^2}{a_0^3}e^{-2r/a_0}\dd r=1-5e^{-2}=0,323$.`]]}],
fin:['El radio de Bohr no es el borde del átomo: dos de cada tres veces, el electrón está más lejos. La distancia media es una vez y media el radio de Bohr. Y a más de cinco radios, todavía tiene casi un 0,3 % de probabilidad.'],
comprueba:[['13.6057*(1/4-1/9)',1.8897,''],['1239.84/1.8897',656.1,''],['1-5*exp(-2)',0.3233,''],['exp(-10)*(1+10+50)*100',0.277,''],['6.62607e-34[J*s]*1.42041[GHz]',5.874,'μeV'],['(1.60218e-19[C])^2/(4*pi*8.85419e-12[F/m]*1.05457e-34[J*s]*2.99792e8[m/s])*137.036',1,'']]},
ejercicios:[
{nivel:'base',p:'Un átomo baja de −3 eV a −8 eV. ¿Qué energía tiene el fotón, en eV?',calc:'8-3',r:5,u:'',pista:'La diferencia.',sol:r`$-3-(-8)=5\ud{eV}$.`},
{nivel:'base',p:'¿Cuántos electrones caben en los orbitales d, que son 5?',calc:'5*2',r:10,u:'',pista:'Dos en cada uno.',sol:r`$5\cdot2=10$.`},
{nivel:'intermedio',p:'¿Qué longitud de onda tiene la transición 2 → 1 del hidrógeno?',calc:'1/(1.0968e7[1/m]*0.75)',r:121.6,u:'nm',pista:'Fórmula de Rydberg.',sol:r`$\frac{1}{1,0968\cdot10^7\cdot0,75}=1,216\cdot10^{-7}\ud{m}=121,6\ud{nm}$, ultravioleta.`},
{nivel:'intermedio',p:'¿Cuánta energía hace falta para arrancar el electrón que le queda al He⁺, en eV?',calc:'4*13.606',r:54.4,u:'',pista:r`$Z^2$.`,sol:r`$4\cdot13,606=54,4\ud{eV}$.`},
{nivel:'carrera',p:'Un muon, 206,8 veces más pesado que el electrón, sustituye al electrón del hidrógeno. ¿Cuánto vale el radio de Bohr, en fm? Usa la masa reducida (protón: 1836,2 electrones).',calc:'52918/(206.8*1836.2/(206.8+1836.2))',r:285,u:'',pista:r`El radio va como $\frac1\mu$. $a_0=52\,918\ud{fm}$.`,sol:r`$\mu=185,9\,m_e$, y $\frac{52\,918}{185,9}=285\ud{fm}$. Con estos átomos se mide el radio del protón.`},
{nivel:'carrera',p:'¿Cuál es la distancia media del electrón al núcleo en el estado 2p, en radios de Bohr?',calc:'(3*4-1*2)/2',r:5,u:'',pista:r`$\langle r\rangle=\frac{a_0}{2}\left[3n^2-\ell(\ell+1)\right]$.`,sol:r`$\frac{12-2}{2}=5$.`}],
errores:[
['Dibujar electrones en órbitas','Son nubes de probabilidad. El modelo de Bohr acierta los niveles del hidrógeno, pero no su forma ni su momento angular.'],
['Creer que el radio de Bohr es el límite del átomo','Es la distancia más probable. El átomo no tiene borde.'],
['Usar la fórmula del hidrógeno con otros átomos neutros','Con más electrones, estos se repelen y se tapan el núcleo unos a otros.']],
test:[
['base','¿Cómo se sabe de qué está hecha una estrella?',['Por su tamaño','Por las rayas de su espectro','Por su movimiento'],1,'Cada elemento tiene las suyas.'],
['base','¿Qué es un orbital?',['Una nube de probabilidad','Una órbita circular','Una capa sólida'],0,'Con una forma según su energía y giro.'],
['base','¿Dónde se descubrió el helio?',['En un pozo de gas','En la Luna','En la luz del Sol'],2,'En el eclipse de 1868.'],
['intermedio','¿Cuántos estados hay en el nivel n = 3, contando el espín?',['9','6','18'],2,r`$2n^2$.`],
['intermedio','¿Dónde caen las líneas que acaban en n = 1?',['En el ultravioleta','En el visible','En el infrarrojo'],0,'Serie de Lyman.'],
['intermedio',r`¿Qué fija $\ell$?`,['La energía en el hidrógeno','La forma del orbital','El espín'],1,'Y el momento angular.'],
['carrera','¿Por qué el estado 2s vive tanto?',['Porque está muy lejos del núcleo','Porque no puede bajar a 1s con un solo fotón','Porque tiene mucha energía'],1,r`$\Delta\ell=\pm1$.`],
['carrera','¿Qué produce la línea de 21 cm?',['La interacción entre los imanes del electrón y el protón','Un salto entre n = 21 y n = 20','La vibración de la molécula'],0,'Estructura hiperfina.'],
['carrera','¿Qué representa el término con ℓ(ℓ+1) en la ecuación radial?',['La repulsión entre electrones','La relatividad','La barrera centrífuga'],2,'Aleja del núcleo los estados con giro.']],
resumen:[r`$E_n=-\frac{13,6\ud{eV}}{n^2}$: las líneas son diferencias entre niveles.`,r`Cada estado tiene cuatro números: $n$, $\ell$, $m$ y $m_s$.`,'Los orbitales son nubes de probabilidad con forma propia.','Las correcciones, pequeñísimas, prueban la teoría con una docena de cifras.'],
fuentes:[['OpenStax · Física universitaria, 8.1 El átomo de hidrógeno',OS+'8-1-el-atomo-de-hidrogeno'],['Wikipedia · Átomo de hidrógeno',wiki('%C3%81tomo_de_hidr%C3%B3geno')],['Wikipedia · Orbital atómico',wiki('Orbital_at%C3%B3mico')],TONG]
})

ampliar('F13.10',{
minutos:50,
pregunta:'¿Por qué no atraviesas el suelo, si los átomos están casi vacíos?',
clave:r`Porque dos electrones no pueden estar en el mismo estado. Los de tus zapatos no caben donde ya están los del suelo. Es el **principio de exclusión** de Pauli, y nace de que los electrones son **idénticos**: no hay etiquetas que los distingan. Sin él no habría tabla periódica, ni química, ni nadie para preguntárselo.`,
objetivos:['Explicar qué significa ser idénticos.','Distinguir bosones y fermiones por la simetría.','Llenar los niveles de un átomo.','Entender la energía de intercambio.'],
requiere:['F13.08','F13.09'],
abre:['F14.05','F14.09','Q01.06'],
matematicas:[
{t:'Cambiar y ver qué pasa',p:[
r`Dos números pueden combinarse de forma que, al intercambiarlos, el resultado no cambie, como $a+b$, o cambie de signo, como $a-b$. Si son iguales, $a-b=0$. En eso consiste la exclusión.`]},
{nivel:'carrera',t:'Un determinante',p:[
r`$\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc$. Si se cambian dos filas, cambia de signo. Si dos columnas son iguales, vale cero. Es la máquina perfecta para escribir estados de fermiones.`]}],
niveles:{
base:[
{t:'Idénticos de verdad',p:[
'Dos gemelos se parecen muchísimo, pero a uno le puedes poner un gorro rojo. Dos electrones **no**. No tienen cicatrices, ni edad, ni número de serie. Si te das la vuelta y alguien los cambia de sitio, no es que no te des cuenta: es que no ha pasado nada.',
'Eso tiene consecuencias. La naturaleza solo admite dos clases de partículas idénticas:',
{tabla:{cab:['Clase','Costumbre','Ejemplos'],filas:[['Fermiones','Nunca dos en el mismo estado','Electrones, protones, neutrones'],['Bosones','Prefieren estar juntos','Fotones, helio 4']]}},
'Los fermiones forman la materia. Los bosones, la luz y las fuerzas.']},
{t:'Construir un átomo',p:[
'Imagina un hotel con habitaciones dobles, cada planta más cara. Los electrones llegan y ocupan las más baratas, dos por habitación, uno con espín hacia arriba y otro hacia abajo.',
{lista:['**Helio**: dos electrones llenan la primera planta. Está completo y no quiere relacionarse con nadie.','**Litio**: el tercero tiene que subir a la segunda. Está solo y lejos, y se pierde con facilidad. Es un metal muy reactivo.','**Neón**: diez electrones, dos plantas llenas. Otro gas tranquilo.']},
'Por eso la tabla periódica se repite: cada fila es una planta que se llena. Si los electrones fueran bosones, estarían todos en la planta baja, los átomos serían minúsculos y todos parecidos. No habría química.',
'Y por eso el suelo te sostiene. Para que se solapen los electrones de tus zapatos y los del suelo, algunos tendrían que subir de planta. Cuesta mucha energía, y eso lo notas como una fuerza.']}],
intermedio:[
{t:'Simétrico o antisimétrico',p:[
r`Si al intercambiar dos partículas nada medible cambia, $|\psi(1,2)|^2=|\psi(2,1)|^2$, y $\psi(2,1)=\pm\psi(1,2)$. Con dos estados $a$ y $b$:`,
{f:r`\psi_{\pm}=\frac{1}{\sqrt2}\left[\psi_a(1)\,\psi_b(2)\pm\psi_b(1)\,\psi_a(2)\right]`},
r`El más es para **bosones**, de espín entero. El menos, para **fermiones**, de espín semientero. Si $a=b$, $\psi_-=0$: el estado no existe. Esa es la exclusión.`,
r`Un átomo con un número par de fermiones es un bosón. El helio $4$ lo es y se vuelve superfluido a $2,17\ud{K}$. El helio $3$, con un neutrón menos, es un fermión y solo lo consigue a dos milésimas de kelvin, emparejándose.`]},
{t:'Un orden que no es el del hidrógeno',p:[
r`Con varios electrones, los de dentro **apantallan** el núcleo. Los orbitales $s$ se acercan más al centro, notan más carga y bajan de energía: $2s$ está por debajo de $2p$, y $4s$ se llena antes que $3d$. Dentro de un grupo de orbitales iguales, los electrones prefieren ir uno a cada uno con espines **paralelos** (regla de Hund).`]}],
carrera:[
{t:'La energía de intercambio',p:[
r`Dos electrones en orbitales $a$ y $b$. El estado completo es antisimétrico. Si los espines forman un **triplete**, simétrico, la parte espacial es antisimétrica, se anula cuando los dos coinciden, y los electrones se evitan. Con el **singlete**, al revés. La repulsión da`,
{f:r`E_{S}=J+K\qquad E_{T}=J-K\qquad K=\iint\psi_a^*(1)\psi_b^*(2)\,\frac{e^2}{4\pi\varepsilon_0r_{12}}\,\psi_b(1)\psi_a(2)`},
r`La diferencia, $2K$, es del orden de un electronvoltio. **Parece** una fuerza entre espines, pero es repulsión eléctrica más simetría. Es lo que alinea los espines del hierro ([[F14.09]]). La fuerza magnética directa entre ellos es miles de veces más débil.`,
{figura:(()=>{
  // Densidad de probabilidad de la distancia entre dos partículas en los dos primeros niveles de una caja, integrada sobre la posición de una.
  const a=x=>Math.sin(Math.PI*x),b=x=>Math.sin(2*Math.PI*x),D=(s)=>Array.from({length:201},(_,i)=>-1+i/100).map(d=>{let t=0;const n=200;for(let k=0;k<=n;k++){const x=k/n,y=x+d;if(y<0||y>1)continue;const w=(k===0||k===n)?.5:1,f=s===0?null:a(x)*b(y)+s*b(x)*a(y);t+=w*(s===0?2*(a(x)*b(y))**2+2*(b(x)*a(y))**2:2*f*f)/n}return [d,t]})
  return grafica({x:[-1,1],y:[0,2.9],ejeX:'distancia entre las dos partículas (partida por la caja)',ejeY:'densidad de probabilidad',titulo:'Distancia entre dos partículas en una caja',series:[{puntos:D(1),nombre:'bosones'},{puntos:D(-1),nombre:'fermiones, mismo espín'},{puntos:D(0),nombre:'distinguibles',raya:true}]})
})(),pie:'Sin ninguna fuerza entre ellas, los bosones se juntan y los fermiones se evitan.'}]},
{t:'Determinantes de Slater',p:[
r`Para $N$ fermiones en estados $\phi_1\dots\phi_N$, el estado antisimétrico es $\frac{1}{\sqrt{N!}}$ por un determinante con $\phi_i(j)$ en la fila $j$ y la columna $i$. El mejor determinante es la aproximación de **Hartree-Fock**, punto de partida de la química cuántica. En la teoría de campos todo es más natural: los operadores que crean fermiones **anticonmutan**, $\{c_i,c_j^\dagger\}=\delta_{ij}$, y $(c^\dagger)^2=0$ ya es la exclusión.`]},
{t:'Por qué el espín decide',p:[
r`El teorema de **espín y estadística** (Fierz, Pauli, $1940$) dice que, con relatividad, una energía mínima y causalidad, el espín entero obliga a ser bosón, y el semientero, fermión. Nadie conoce una demostración corta. Feynman lo reconocía con pena: decía que eso significa que no lo entendemos del todo.`,
r`La exclusión se ha puesto a prueba buscando átomos de cobre con tres electrones en $1s$. No se ha encontrado ninguno, con un límite de menos de uno en $10^{29}$. En **dos** dimensiones caben otras posibilidades, los **anyones**, con una fase cualquiera al intercambiar. Se observaron en $2020$ en láminas con efecto Hall cuántico.`,
r`Con bosones, el caso extremo es el efecto **Hong-Ou-Mandel**: dos fotones idénticos que llegan a la vez a un espejo semitransparente salen **siempre** juntos por el mismo lado. Las dos maneras de salir separados se cancelan.`]}]},
formulas:[
{n:'Dos partículas idénticas',f:r`\psi_\pm=\frac{1}{\sqrt2}\left[\psi_a(1)\psi_b(2)\pm\psi_b(1)\psi_a(2)\right]`,d:'Más, bosones. Menos, fermiones.'},
{n:'Electrones en una capa',f:r`N=2n^2`,d:r`Y $2(2\ell+1)$ en cada subcapa.`},
{n:'Separación singlete-triplete',f:r`E_S-E_T=2K`,d:r`$K$, integral de intercambio.`},
{n:'Máxima ocupación',f:r`(c^\dagger)^2=0`,d:'No se crean dos fermiones en el mismo estado.'}],
ejemplo:{t:'Seis electrones en una caja',p:[
r`Seis electrones sin repulsión en una caja de $1,0\ud{nm}$, con $E_1=0,376\ud{eV}$. ¿Cuánto vale la energía total mínima? ¿Y si fueran bosones? ¿Qué fotón mínimo absorben? ¿Y si los seis tuvieran el mismo espín?`,
{pasos:[
['Electrones',r`Dos por nivel: $2(1+4+9)E_1=28E_1=10,5\ud{eV}$.`],
['Bosones',r`$6E_1=2,26\ud{eV}$.`],
['Absorción',r`De $n=3$ a $n=4$: $(16-9)E_1=2,63\ud{eV}$, de $471\ud{nm}$, azul.`],
['Mismo espín',r`Uno por nivel: $(1+4+9+16+25+36)E_1=91E_1=34,2\ud{eV}$.`]]}],
fin:['La exclusión multiplica por casi cinco la energía. El modelo no es un juguete: los colorantes con cadenas de carbonos tienen electrones así, en una caja, y absorben en el visible por esa razón. El caroteno absorbe azul y por eso la zanahoria es naranja.'],
comprueba:[['28*0.37603',10.53,''],['7*0.37603',2.632,''],['1239.84/2.6322',471,''],['91*0.37603',34.2,''],['6*0.37603',2.256,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos electrones caben en un piso con 4 habitaciones dobles?',calc:'4*2',r:8,u:'',pista:'Dos por habitación.',sol:r`$4\cdot2=8$: los de la segunda fila de la tabla periódica.`},
{nivel:'base',p:'Cinco electrones ocupan niveles de 1, 2, 3… unidades, dos por nivel. ¿Cuánta energía suman?',calc:'2*1+2*2+3',r:9,u:'',pista:'Llena desde abajo.',sol:r`$2\cdot1+2\cdot2+3=9$.`},
{nivel:'intermedio',p:'¿Cuántos electrones caben en la subcapa con ℓ = 3?',calc:'2*(2*3+1)',r:14,u:'',pista:r`$2(2\ell+1)$.`,sol:r`$2\cdot7=14$: las tierras raras.`},
{nivel:'intermedio',p:'¿Cuántos electrones desapareados tiene el nitrógeno (7 electrones), según la regla de Hund?',calc:'7-4',r:3,u:'',pista:'1s² 2s² y tres orbitales p.',sol:r`Cuatro llenan $1s$ y $2s$. Quedan $7-4=3$, uno en cada $2p$.`},
{nivel:'carrera',p:'En el helio excitado 1s2s, el singlete y el triplete se separan 0,796 eV. ¿Cuánto vale la integral de intercambio K, en eV?',calc:'0.796/2',r:0.398,u:'',pista:r`$2K$.`,sol:r`$\frac{0,796}{2}=0,398\ud{eV}$.`},
{nivel:'carrera',p:'Tres bosones idénticos pueden ocupar 4 estados. ¿De cuántas maneras?',calc:'6*5*4/(3*2)',r:20,u:'',pista:r`$\binom{N+g-1}{N}$.`,sol:r`$\binom63=20$. Con fermiones serían $\binom43=4$.`}],
errores:[
['Decir «el electrón 1 está en 1s y el 2 en 2s»','No tienen nombre. Hay un electrón en cada estado, y ya está.'],
['Creer que la exclusión es una fuerza más','No hay partícula que la transmita. Es una condición sobre los estados permitidos.'],
['Pensar que dos electrones no pueden estar en el mismo sitio','No pueden estar en el mismo estado. Con espines opuestos, sí comparten orbital.']],
test:[
['base','¿Qué te impide atravesar el suelo?',['La gravedad','Que los átomos son sólidos','Que los electrones no pueden compartir estado'],2,'Junto con la repulsión eléctrica.'],
['base','¿Por qué es tan tranquilo el helio?',['Porque tiene su capa llena','Porque es muy ligero','Porque no tiene electrones'],0,'No le falta ni le sobra nada.'],
['base','¿Cómo se distinguen dos electrones?',['Por su color','De ninguna manera','Por su tamaño'],1,'Son idénticos de verdad.'],
['intermedio','¿Qué signo tiene el estado de dos fermiones al intercambiarlos?',['No cambia','Cambia','Depende de la energía'],1,'Es antisimétrico.'],
['intermedio','¿Por qué 2s está por debajo de 2p en los átomos con varios electrones?',['Porque nota mejor el núcleo','Porque tiene más espín','Porque caben más'],0,'Penetra más cerca del centro.'],
['intermedio','El helio 3 tiene dos protones, un neutrón y dos electrones. ¿Qué es?',['Un bosón','Un fotón','Un fermión'],2,'Cinco fermiones: impar.'],
['carrera','¿De dónde sale la diferencia entre singlete y triplete?',['De la fuerza entre imanes','De la repulsión eléctrica y la simetría','De la relatividad'],1,'Energía de intercambio.'],
['carrera','Dos fotones idénticos llegan a la vez a un espejo semitransparente. ¿Cómo salen?',['Siempre juntos','Siempre separados','Al azar'],0,'Efecto Hong-Ou-Mandel.'],
['carrera','¿Qué pasa con un determinante si dos columnas son iguales?',['Vale uno','Cambia de signo','Vale cero'],2,'Dos fermiones en el mismo estado: no existe.']],
resumen:['Las partículas de una misma clase son indistinguibles.','Estado simétrico, bosones. Estado antisimétrico, fermiones.','Dos fermiones no pueden ocupar el mismo estado: de ahí la tabla periódica y que la materia ocupe sitio.','La energía de intercambio, eléctrica, es la que alinea espines.'],
fuentes:[['OpenStax · Física universitaria, 8.4 El principio de exclusión y la tabla periódica',OS+'8-4-el-principio-de-exclusion-y-la-tabla-periodica'],['Wikipedia · Principio de exclusión de Pauli',wiki('Principio_de_exclusi%C3%B3n_de_Pauli')],['Wikipedia · Partículas idénticas',wiki('Part%C3%ADculas_id%C3%A9nticas')]]
})

ampliar('F13.11',{
minutos:55,
pregunta:'¿Cómo se calcula un átomo de helio, si nadie sabe resolver sus ecuaciones?',
clave:r`Con aproximaciones **controladas**. Hay dos grandes ideas. Partir de un problema resuelto que se parezca y corregirlo poco a poco: es la teoría de **perturbaciones**. O probar funciones con un parámetro y quedarse con la de menor energía: es el método **variacional**, que nunca se pasa de bueno. Así se diseñan hoy medicamentos y materiales.`,
objetivos:['Calcular correcciones a primer orden.','Usar el método variacional.','Aplicar la regla de oro de Fermi.','Elegir el método adecuado.'],
requiere:['F13.05','F13.06','F13.07','F13.09'],
abre:['F14.06','F15.10'],
matematicas:[
{t:'Empezar cerca y corregir',p:[
r`¿Cuánto es $\sqrt{26}$? Cerca de $\sqrt{25}=5$. Corrección: $\frac{1}{2\cdot5}=0,1$. Da $5,1$, y el valor exacto es $5,099$. La corrección siguiente es $-0,001$. Eso es una teoría de perturbaciones.`]},
{nivel:'intermedio',t:'El mínimo de una curva',p:[
r`$E(a)=a^2-3a$ es mínima donde la pendiente es cero: $2a-3=0$, $a=1,5$, y $E=-2,25$. En el método variacional, $E(a)$ es la energía de una función de prueba que depende de $a$.`]}],
niveles:{
base:[
{t:'Casi nada tiene solución exacta',p:[
'El hidrógeno, con un electrón, se resuelve con papel y lápiz. El helio, con dos, **no**. El tercer cuerpo lo estropea todo, como con la Tierra, el Sol y la Luna. ¿Nos rendimos? No: aproximamos.',
'**Idea 1: corregir.** Para ir de Madrid a un pueblo cercano a Toledo, no hace falta un mapa nuevo. Coges el camino a Toledo, que ya conoces, y añades el último tramo. Si el pueblo está cerca de Toledo, perfecto. Si está en Galicia, mala idea.',
'**Idea 2: probar.** Un valle con niebla, y quieres saber su altura mínima. Vas probando sitios. Cada altura que mides es **mayor** o igual que el fondo, nunca menor. Así que, entre varias, la más baja es siempre la mejor.']},
{t:'Para qué sirve',p:[
'Los ordenadores usan estas dos ideas, muy refinadas, para calcular moléculas antes de fabricarlas. Con ellas se buscan medicamentos, catalizadores, imanes y materiales para baterías.',
{tabla:{cab:['Cálculo del helio','Energía (eV)','Error'],filas:[['Sin contar que los electrones se repelen','−108,8','38 %'],['Con una corrección','−74,8','5 %'],['Probando una función sencilla','−77,5','2 %'],['Probando funciones muy elaboradas','−79,0','Menor que una parte en un billón de billones']]}},
'Fíjate: con una función de una sola línea se acierta al 2 %.']}],
intermedio:[
{t:'Perturbaciones',p:[
r`$H=H_0+W$, con $H_0$ resuelto y $W$ pequeña. La primera corrección es la **media** de $W$ en el estado sin perturbar:`,
{f:r`E_n\approx E_n^{(0)}+\langle n|W|n\rangle+\sum_{k\ne n}\frac{|\langle k|W|n\rangle|^2}{E_n^{(0)}-E_k^{(0)}}`},
r`El segundo orden mezcla niveles, y los **repele** entre sí. El estado fundamental siempre baja a segundo orden.`,
r`Ejemplo: un campo eléctrico $\mathcal E$ sobre un átomo. A primer orden, $\langle z\rangle=0$ y no pasa nada. A segundo, $\Delta E=-\frac12\alpha\mathcal E^2$: el átomo se **polariza**. Así se calcula el índice de refracción de un gas.`]},
{t:'Variaciones',p:[
r`Para **cualquier** función de prueba,`,
{f:r`\frac{\langle\phi|H|\phi\rangle}{\langle\phi|\phi\rangle}\ge E_0`},
r`En el **helio**, con dos electrones en $e^{-Z'r/a_0}$, se deja libre $Z'$, la carga que nota cada uno. Sale $E(Z')=27,2\left[Z'^2-4Z'+\frac58Z'\right]$, mínima en $Z'=2-\frac{5}{16}=1,69$. El número tiene sentido: cada electrón tapa un tercio de protón al otro.`,
{figura:grafica({x:[1,2.4],y:[-80,-55],ejeX:'carga efectiva Z′',ejeY:'energía (eV)',titulo:'Energía del helio con una función de prueba',series:[{f:z=>27.211*(z*z-4*z+.625*z),nombre:'función de prueba'},{puntos:[[1,-79.005],[2.4,-79.005]],nombre:'valor medido',raya:true}],marcas:[{x:1.6875,y:-77.49,texto:'la mejor'}]}),pie:'La curva nunca baja de la línea. Su mínimo es la mejor estimación de esta familia.'}]}],
carrera:[
{t:'Cuando hay niveles iguales',p:[
r`Si dos estados tienen la misma energía, los denominadores se anulan. Hay que **diagonalizar** $W$ dentro de ese grupo. Para dos niveles $E_1$ y $E_2$ acoplados por $w$, la solución es exacta:`,
{f:r`E_\pm=\frac{E_1+E_2}{2}\pm\sqrt{\left(\frac{E_1-E_2}{2}\right)^2+w^2}`},
r`Nunca se cruzan: se separan $2w$ como mínimo. Es el **cruce evitado**, y aparece en moléculas, en bandas y en los neutrinos. En el hidrógeno con $n=2$, $2s$ y $2p$ coinciden y el campo eléctrico los mezcla: el desplazamiento es lineal, $\pm3ea_0\mathcal E$.`]},
{t:'La regla de oro',p:[
r`Si $W$ depende del tiempo con frecuencia $\omega$, induce transiciones. Hacia un conjunto denso de estados, la probabilidad por unidad de tiempo es`,
{f:r`\Gamma=\frac{2\pi}{\hbar}\,|\langle f|W|i\rangle|^2\,\rho(E_f)`},
r`Un elemento de matriz, que dice si la transición está permitida, por una densidad de estados, que dice cuántos destinos hay. Con ella se calculan la absorción de luz, la resistencia de los metales, la radiactividad beta y las secciones eficaces.`]},
{t:'WKB y la aproximación adiabática',p:[
r`**WKB.** Si el potencial varía poco en una longitud de onda, $\psi\approx\frac{1}{\sqrt p}e^{\pm\frac i\hbar\int p\,\dd x}$. Para un pozo suave da $\oint p\,\dd x=\left(n+\frac12\right)h$: la regla de Bohr, corregida. En el oscilador es exacta.`,
r`**Adiabática.** Si $H$ cambia muy despacio, el sistema sigue en el nivel $n$. Es la base de la aproximación de **Born-Oppenheimer**: los núcleos, pesados, se mueven despacio, y los electrones se acomodan a cada posición. Gracias a ella tiene sentido hablar de la **forma** de una molécula. Tras un recorrido cerrado queda, además, una fase geométrica, la de **Berry**.`,
r`**Cuidado con las series.** Muchas series de perturbaciones **no convergen**. La del oscilador con un término $\lambda x^4$ diverge para cualquier $\lambda$, por pequeño que sea. Las primeras sumas se acercan mucho al valor exacto, y luego se alejan. Lo mismo ocurre, se cree, con la electrodinámica cuántica, y aun así da doce cifras.`]}]},
formulas:[
{n:'Primer orden',f:r`\Delta E_n^{(1)}=\langle n|W|n\rangle`,d:'La media de la perturbación.'},
{n:'Segundo orden',f:r`\Delta E_n^{(2)}=\sum_{k\ne n}\frac{|W_{kn}|^2}{E_n-E_k}`,d:'Los niveles se repelen.'},
{n:'Principio variacional',f:r`\langle\phi|H|\phi\rangle\ge E_0`,d:r`Con $\phi$ normalizada.`},
{n:'Dos niveles acoplados',f:r`E_\pm=\bar E\pm\sqrt{\left(\tfrac{\Delta}{2}\right)^2+w^2}`,d:'Exacta.'},
{n:'Regla de oro de Fermi',f:r`\Gamma=\frac{2\pi}{\hbar}|W_{fi}|^2\rho(E_f)`,d:'Transiciones por unidad de tiempo.'}],
ejemplo:{t:'El helio de tres maneras',p:[
r`Calcula la energía del helio sin repulsión, a primer orden y con el método variacional. El valor medido es $-79,0\ud{eV}$. La repulsión media con funciones de carga $Z$ es $\frac58Z\cdot27,21\ud{eV}$.`,
{pasos:[
['Sin repulsión',r`$-2\cdot Z^2\cdot13,606=-108,8\ud{eV}$.`],
['Primer orden',r`$\frac58\cdot2\cdot27,21=34,0$, y $-108,8+34,0=-74,8\ud{eV}$.`],
['Variacional',r`$Z'=\frac{27}{16}=1,6875$. $E=-27,21\,Z'^2=-77,5\ud{eV}$.`],
['Error',r`$\frac{79,0-77,5}{79,0}=1,9\ud{\%}$.`]]}],
fin:['La repulsión es la tercera parte de la energía: no es nada pequeña, y aun así la primera corrección funciona. El variacional mejora porque deja que la nube se hinche. Con 1078 parámetros, Pekeris llegó en 1959 a nueve cifras, y hoy se conocen más de cuarenta.'],
comprueba:[['-8*13.6057',-108.85,''],['-108.85+5/8*2*27.2114',-74.84,''],['-27.2114*(27/16)^2',-77.49,''],['(79.005-77.49)/79.005',0.01918,'']]},
ejercicios:[
{nivel:'base',p:'Con la idea de corregir, ¿cuánto vale aproximadamente la raíz de 102? (10 más 2 entre 20).',calc:'10+2/20',r:10.1,u:'',pista:'Suma la corrección.',sol:r`$10+0,1=10,1$. La exacta es $10,0995$.`},
{nivel:'base',p:'Pruebas cuatro funciones y salen energías −3,1, −3,4, −2,9 y −3,3. ¿Cuál es la mejor estimación?',calc:'-3.4',r:-3.4,u:'',pista:'La más baja.',sol:r`$-3,4$: la verdadera está ahí o más abajo.`},
{nivel:'intermedio',p:'Una caja de 1 nm tiene E₁ = 0,376 eV. Se sube el suelo 0,1 eV solo en la mitad izquierda. ¿Cuánto vale E₁ a primer orden, en eV?',calc:'0.376+0.05',r:0.426,u:'',pista:'La mitad de la probabilidad está en cada lado.',sol:r`$\langle W\rangle=\frac12\cdot0,1=0,05$. $0,376+0,05=0,426\ud{eV}$.`},
{nivel:'intermedio',p:'Dos niveles iguales se acoplan con w = 0,3 eV. ¿Qué separación queda entre ellos, en eV?',calc:'2*0.3',r:0.6,u:'',pista:r`$2w$.`,sol:r`$2\cdot0,3=0,6\ud{eV}$.`},
{nivel:'carrera',p:'Para el oscilador (ħω = 1, m = 1), con una función de prueba gaussiana y W = 0,1·x⁴, ¿qué da el primer orden para la energía del estado fundamental?',calc:'0.5+0.1*3/4',r:0.575,u:'',pista:r`$\langle x^4\rangle=\frac34$.`,sol:r`$0,5+0,075=0,575$. El valor exacto es $0,5591$.`},
{nivel:'carrera',p:'Dos niveles a 1 y 2 eV se acoplan con w = 0,5 eV. ¿Cuánto vale el más bajo, en eV?',calc:'1.5-sqrt(0.25+0.25)',r:0.793,u:'',pista:r`$\bar E-\sqrt{(\Delta/2)^2+w^2}$.`,sol:r`$1,5-0,707=0,793\ud{eV}$.`}],
errores:[
['Usar perturbaciones cuando la corrección es mayor que la separación entre niveles','La serie pierde el sentido. Hay que diagonalizar.'],
['Creer que una buena energía significa una buena función','La energía es mucho menos sensible. Una función mediocre puede dar un 2 % de error en energía y fallar en otras cosas.'],
['Pensar que más órdenes siempre mejoran','Muchas series divergen a partir de cierto orden.']],
test:[
['base','¿Qué átomo se resuelve de forma exacta?',['El de hidrógeno','El de helio','El de hierro'],0,'Solo tiene un electrón.'],
['base','Con el método de probar funciones, ¿cómo es la energía que sale?',['Siempre exacta','Mayor o igual que la verdadera','Menor que la verdadera'],1,'Por eso se busca la más baja.'],
['base','¿Cuándo funciona bien la idea de corregir?',['Siempre','Cuando no se conoce nada','Cuando se parte de algo parecido ya resuelto'],2,'Y la diferencia es pequeña.'],
['intermedio','¿Qué es la corrección de primer orden?',['El mínimo de la energía','La media de la perturbación','La suma de todos los niveles'],1,'En el estado sin perturbar.'],
['intermedio','¿Qué hace el segundo orden con dos niveles cercanos?',['Separarlos','Juntarlos','Borrarlos'],0,'Se repelen.'],
['intermedio',r`¿Qué significa $Z'=1,69$ en el helio?`,['Que falta un protón','Que hay un error','Que cada electrón tapa parte del núcleo al otro'],2,'Apantallamiento.'],
['carrera','¿Qué dos factores aparecen en la regla de oro?',['Masa y carga','Temperatura y presión','Elemento de matriz y densidad de estados'],2,'Si se puede y cuántos destinos hay.'],
['carrera','¿Qué permite hablar de la forma de una molécula?',['La aproximación de Born-Oppenheimer','La regla de oro','El efecto Stark'],0,'Núcleos lentos, electrones rápidos.'],
['carrera',r`¿Qué pasa con la serie del oscilador con $\lambda x^4$?`,['Converge siempre','Diverge, aunque las primeras sumas son buenas','Da cero'],1,'Es asintótica.']],
resumen:['Casi ningún problema real tiene solución exacta.','Perturbaciones: partir de algo resuelto y sumar la media de lo que falta.','Variaciones: probar funciones; la energía nunca baja de la verdadera.','La regla de oro da el ritmo de las transiciones.'],
fuentes:[['Wikipedia · Teoría perturbacional',wiki('Teor%C3%ADa_perturbacional')],TONGT,TONG]
})

ampliar('F13.12',{
minutos:55,
pregunta:'¿Pueden dos partículas lejanas ponerse de acuerdo sin hablar?',
clave:r`Dos partículas **entrelazadas** dan resultados relacionados por muy lejos que estén. No es que llevaran la respuesta escrita: John Bell demostró en $1964$ que eso pondría un **límite** a las coincidencias, y los experimentos lo superan. Tampoco sirve para enviar mensajes. El Nobel de $2022$ premió esos experimentos, que son la base de las tecnologías cuánticas.`,
objetivos:['Distinguir entrelazamiento de correlación corriente.','Seguir el argumento de Bell.','Calcular la desigualdad CHSH.','Explicar por qué no permite comunicarse.'],
requiere:['F13.07','F13.08'],
abre:['F17.08'],
matematicas:[
{t:'El palomar',p:[
r`Tres cartas, cada una roja o negra. Tienes que elegir dos. ¿Puede ser que nunca coincidan, elijas las que elijas? No: con tres cartas y dos colores, al menos dos son iguales. Si eliges la pareja al azar, coinciden **al menos una de cada tres** veces.`]},
{nivel:'intermedio',t:'Correlación',p:[
r`Dos respuestas $\pm1$. La correlación $E$ es la media del producto: $+1$ si siempre coinciden, $-1$ si nunca, $0$ si no tienen relación. Si coinciden con probabilidad $p$, $E=2p-1$.`]}],
niveles:{
base:[
{t:'Guantes y dados mágicos',p:[
'Metes un par de guantes en dos cajas, sin mirar, y mandas una a Japón. Abres la tuya: izquierdo. Al instante sabes que en Japón está el derecho. ¿Magia? No. Ya lo era antes de abrir.',
'Einstein creía que con las partículas entrelazadas pasaba eso mismo: llevan la respuesta puesta desde el principio, y a la teoría cuántica le falta contarlo. Bohr decía que no había respuesta hasta medir. Durante treinta años pareció una discusión de filósofos.',
'En 1964, John Bell encontró la manera de **comprobarlo**.']},
{t:'El juego de las tres preguntas',p:[
'Ana y Blas están lejos y sin teléfono. A cada uno se le hace una de tres preguntas, al azar: A, B o C. Responden «sí» o «no». Regla 1: si les toca la **misma** pregunta, deben coincidir siempre.',
'La única manera de cumplirla sin comunicarse es traer las tres respuestas acordadas. Por ejemplo, «sí, sí, no». Pero con tres respuestas y solo dos opciones, al menos dos son iguales. Así que, cuando les toquen preguntas **distintas**, coincidirán al menos una de cada tres veces. No hay plan que lo evite.',
{tabla:{cab:['','Coinciden con preguntas distintas'],filas:[['Cualquier plan acordado','33 % o más'],['Fotones entrelazados, medido','25 %']]}},
'Los fotones cumplen la regla 1 y coinciden solo el **25 %**. Ningún plan previo puede hacerlo. Las respuestas no estaban escritas.',
'¿Se están avisando? Tampoco ayuda a mandar mensajes. Cada uno, por su lado, ve puro azar. Solo al juntar las dos listas, con un teléfono normal, aparece la relación.']}],
intermedio:[
{t:'El estado de Bell',p:[
r`Dos fotones en el estado`,
{f:r`|\Phi^+\rangle=\tfrac{1}{\sqrt2}\left(|HH\rangle+|VV\rangle\right)`},
r`No se puede escribir como «uno así y el otro asá». Cada uno, por separado, no tiene polarización. Si se miden con filtros a ángulos $a$ y $b$,`,
{f:r`P(\text{coinciden})=\cos^2(a-b)\qquad\qquad E(a,b)=\cos2(a-b)`},
r`Con tres filtros a $0$, $60$ y $120$ grados, iguales coinciden siempre y distintos, $\cos^260^\circ=\frac14$. Es el juego de antes.`]},
{t:'La desigualdad CHSH',p:[
r`En la versión que se usa en el laboratorio (Clauser, Horne, Shimony y Holt, $1969$), Ana elige entre $a$ y $a'$, y Blas, entre $b$ y $b'$:`,
{f:r`S=E(a,b)-E(a,b')+E(a',b)+E(a',b')\qquad\qquad|S|\le2`},
r`para cualquier teoría en la que los resultados estén fijados **localmente** de antemano. La cuántica llega a $2\sqrt2=2,83$ con ángulos de $0$, $45$, $22,5$ y $67,5$ grados.`,
{figura:grafica({x:[0,90],y:[-3,3],ejeX:'paso entre ángulos consecutivos (grados)',ejeY:'S',titulo:'Valor de S para fotones entrelazados',series:[{f:x=>3*Math.cos(2*x*Math.PI/180)-Math.cos(6*x*Math.PI/180),nombre:'cuántica'},{puntos:[[0,2],[90,2]],nombre:'límite de Bell',raya:true},{puntos:[[0,-2],[90,-2]],color:'var(--c2)',raya:true}],marcas:[{x:22.5,y:2.828,texto:'2,83'}]}),pie:'Entre las líneas caben todas las teorías con respuestas fijadas de antemano. La cuántica se sale.'}]}],
carrera:[
{t:'La demostración, en dos líneas',p:[
r`Si los resultados son $A(a,\lambda)$ y $B(b,\lambda)$, de valor $\pm1$, con $\lambda$ lo que sea que lleven las partículas, entonces`,
{f:r`A(a)\left[B(b)-B(b')\right]+A(a')\left[B(b)+B(b')\right]=\pm2`},
r`porque uno de los corchetes es $0$ y el otro, $\pm2$. Al promediar sobre $\lambda$, $|S|\le2$. Se ha usado que $A$ no depende de $b$, **localidad**, y que los ángulos se eligen con independencia de $\lambda$. No se ha usado la cuántica.`,
r`El máximo cuántico, $2\sqrt2$, es la cota de **Tsirelson**. Se demuestra con $\hat S^2=4-[A,A'][B,B']$, cuya norma no pasa de $8$. Podría haber teorías sin comunicación que llegaran a $4$. Por qué la naturaleza se para en $2,83$ es una pregunta abierta.`]},
{t:'Los experimentos',p:[
r`Freedman y Clauser, en $1972$. Aspect, en $1982$, cambiando los filtros con los fotones en vuelo. En $2015$, tres grupos cerraron a la vez las dos escapatorias: que los detectores se pierdan parejas de forma tramposa y que dé tiempo a que llegue una señal. En Delft se hizo con electrones en diamantes separados $1,3\ud{km}$, y salió $S=2,42\pm0,20$.`,
r`Hay que renunciar a algo: a que los resultados estén definidos antes de medir, a la localidad en el sentido de Bell, o a que las elecciones sean libres.`]},
{t:'Lo que no se puede, y lo que sí',p:[
r`**No hay señales.** La matriz densidad de Ana es $\rho_A=\operatorname{Tr}_B\rho=\frac12\mathbb 1$, haga Blas lo que haga. **No hay copias.** Un estado desconocido no se puede clonar: si $U|\psi\rangle|0\rangle=|\psi\rangle|\psi\rangle$ valiera para dos estados, al multiplicar, $\langle\phi|\psi\rangle=\langle\phi|\psi\rangle^2$, y solo podrían ser iguales u ortogonales. Si se pudiera copiar, el entrelazamiento sí serviría para mandar mensajes más rápidos que la luz. Todo encaja.`,
{lista:['**Criptografía cuántica.** Un espía altera las correlaciones, y se nota.','**Teletransporte.** Se pasa el estado de una partícula a otra lejana con un par entrelazado y dos bits enviados por un canal normal. El original se destruye.','**Ordenadores cuánticos.** $N$ bits cuánticos entrelazados necesitan $2^N$ números para describirse. Con $300$, más que átomos hay en el universo visible.']},
r`El grado de entrelazamiento de un estado puro se mide con la **entropía** de una parte: $S=-\operatorname{Tr}\rho_A\log_2\rho_A$, que es $1$ para un par de Bell y $0$ para estados independientes. Lo curioso es que el todo está perfectamente definido y las partes, del todo indefinidas.`]}]},
formulas:[
{n:'Coincidencias de fotones entrelazados',f:r`P=\cos^2(a-b)`,d:r`Para el estado $\frac{1}{\sqrt2}(|HH\rangle+|VV\rangle)$.`},
{n:'Correlación',f:r`E(a,b)=\cos2(a-b)`,d:r`Para dos espines en el singlete, $-\cos(a-b)$.`},
{n:'Desigualdad CHSH',f:r`|S|\le2`,d:r`Teorías locales con valores previos. La cuántica llega a $2\sqrt2$.`},
{n:'Entropía de entrelazamiento',f:r`S=-\operatorname{Tr}\rho_A\log_2\rho_A`,d:'En bits. Uno para un par de Bell.'}],
ejemplo:{t:'Una prueba de Bell',p:[
r`Se miden fotones entrelazados con filtros a $a=0^\circ$, $a'=45^\circ$, $b=22,5^\circ$ y $b'=67,5^\circ$. Calcula $S$. Si los aparatos reducen todas las correlaciones a un $92\ud{\%}$, ¿se sigue violando la desigualdad? ¿Con qué visibilidad dejaría de hacerlo?`,
{pasos:[
['Correlaciones',r`$E(a,b)=\cos45^\circ=0,707$. $E(a,b')=\cos135^\circ=-0,707$. $E(a',b)$ y $E(a',b')$, $0,707$.`],
['Suma',r`$S=4\cdot0,7071=2,828$.`],
['Con el 92 %',r`$0,92\cdot2,828=2,60>2$. Sí.`],
['Límite',r`$\frac{2}{2,828}=70,7\ud{\%}$.`]]}],
fin:['Los buenos experimentos pasan del 99 % de visibilidad. Hoy se hace una prueba de Bell en una mesa, en una práctica de fin de carrera, y en 2017 un satélite chino la hizo entre dos ciudades separadas 1200 kilómetros.'],
comprueba:[['cos(45[°])*3-cos(135[°])',2.828,''],['0.92*2.8284',2.602,''],['2/2.8284',0.7071,''],['cos(60[°])^2',0.25,'']]},
ejercicios:[
{nivel:'base',p:'Un plan dice A = sí, B = no, C = sí. De las 3 parejas de preguntas distintas, ¿en cuántas coinciden las respuestas?',calc:'1',r:1,u:'',pista:'Compara A-B, A-C y B-C.',sol:r`Solo en A-C: $1$ de $3$.`},
{nivel:'base',p:'De 400 parejas de fotones con preguntas distintas, ¿cuántas coincidirían según la cuántica (25 %)?',calc:'400*0.25',r:100,u:'',pista:'La cuarta parte.',sol:r`$400\cdot0,25=100$. Con cualquier plan serían $133$ o más, salvo fluctuaciones.`},
{nivel:'intermedio',p:'Dos filtros forman 30 grados. ¿Con qué probabilidad coinciden dos fotones entrelazados, en tanto por ciento?',calc:'cos(30[°])^2',r:75,u:'%',pista:r`$\cos^2(a-b)$.`,sol:r`$0,866^2=75\ud{\%}$.`},
{nivel:'intermedio',p:'Si coinciden el 85 % de las veces, ¿cuánto vale la correlación E?',calc:'2*0.85-1',r:0.7,u:'',pista:r`$2p-1$.`,sol:r`$1,7-1=0,7$.`},
{nivel:'carrera',p:'¿Cuánto vale S si los ángulos consecutivos están separados 15 grados (0, 30, 15 y 45)?',calc:'3*cos(30[°])-cos(90[°])',r:2.6,u:'',pista:r`$3\cos2\delta-\cos6\delta$.`,sol:r`$3\cdot0,866-0=2,60$: todavía por encima de $2$.`},
{nivel:'carrera',p:'Para el estado 0,6|00⟩ + 0,8|11⟩, ¿cuánto vale la entropía de entrelazamiento, en bits?',calc:'-(0.36*ln(0.36)+0.64*ln(0.64))/ln(2)',r:0.943,u:'',pista:r`$-\sum p_i\log_2p_i$.`,sol:r`$-(0,36\cdot\log_20,36+0,64\cdot\log_20,64)=0,531+0,412=0,943$.`}],
errores:[
['Pensar que sirve para comunicarse al instante','Cada lado ve puro azar. La relación solo aparece al comparar las listas.'],
['Creer que es como los guantes','Los guantes cumplen la desigualdad de Bell. Las partículas entrelazadas, no.'],
['Decir que Bell demostró que la cuántica es correcta','Demostró que era incompatible con ciertas teorías. Lo decidieron los experimentos.']],
test:[
['base','¿Por qué no basta con que las partículas lleven la respuesta escrita?',['Porque son muy pequeñas','Porque coinciden menos de lo que ese plan permite','Porque se olvidan'],1,'25 % frente a un mínimo del 33 %.'],
['base','¿Se puede enviar un mensaje con partículas entrelazadas y nada más?',['No','Sí, al instante','Sí, pero despacio'],0,'Cada lado solo ve azar.'],
['base','¿Quién encontró la manera de comprobar la discusión entre Einstein y Bohr?',['Newton','Marie Curie','John Bell'],2,'En 1964.'],
['intermedio',r`¿Cuál es el máximo de $S$ si los resultados están fijados localmente?`,['4','2,83','2'],2,'Desigualdad CHSH.'],
['intermedio',r`En $\frac{1}{\sqrt2}(|HH\rangle+|VV\rangle)$, ¿qué polarización tiene el primer fotón?`,['Ninguna definida','Horizontal','A 45 grados'],0,'Solo está definido el conjunto.'],
['intermedio','¿Qué se mide para probar la desigualdad?',['La energía de los fotones','Cuántas veces coinciden con distintos ángulos','Su velocidad'],1,'Correlaciones.'],
['carrera','¿Qué hipótesis no usa la demostración de Bell?',['La localidad','La libre elección de los ángulos','La mecánica cuántica'],2,'Por eso vale para cualquier teoría de ese tipo.'],
['carrera','¿Qué pasaría si se pudiera clonar un estado desconocido?',['Que se podrían enviar señales más rápidas que la luz','Nada especial','Que no habría azar'],0,'El teorema de no clonación lo impide.'],
['carrera','¿Qué se necesita para un teletransporte cuántico, además del par entrelazado?',['Un segundo par','Un canal de comunicación normal','Una copia del original'],1,'Y no es más rápido que la luz.']],
resumen:['En un estado entrelazado, el conjunto está definido y las partes no.',r`Toda teoría local con respuestas previas cumple $|S|\le2$. La cuántica llega a $2,83$, y los experimentos le dan la razón.`,'No permite enviar mensajes, porque cada lado ve azar.','Es un recurso para criptografía, teletransporte y computación.'],
fuentes:[['Wikipedia · Teorema de Bell',wiki('Teorema_de_Bell')],['Wikipedia · Entrelazamiento cuántico',wiki('Entrelazamiento_cu%C3%A1ntico')],['Wikipedia · Paradoja EPR',wiki('Paradoja_EPR')],TONGT]
})
