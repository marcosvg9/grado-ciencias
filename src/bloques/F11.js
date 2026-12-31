// Bloque F11 · Electromagnetismo
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/f%C3%ADsica-universitaria-volumen-2/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+t

ampliar('F11.01',{
minutos:50,
pregunta:'¿Por qué no atraviesas el suelo, si los átomos están casi vacíos?',
clave:r`Porque los electrones de tus zapatos y los del suelo se **repelen**. Entre cargas eléctricas hay una fuerza que baja con el cuadrado de la distancia, como la gravedad, pero enormemente mayor. No se nota a lo grande porque hay cargas de dos signos y casi siempre están compensadas.`,
objetivos:['Explicar la carga por frotamiento, contacto e inducción.','Calcular fuerzas con la ley de Coulomb.','Sumar fuerzas de varias cargas como vectores.','Comparar la fuerza eléctrica con la gravedad.'],
requiere:['F03.02','F03.10'],
abre:['F11.02','F11.03','Q03.01'],
matematicas:[
{t:'Muchas potencias de diez',p:[
r`La carga de un electrón es $1,6\cdot10^{-19}\ud{C}$, y la constante de Coulomb, $9\cdot10^9$. Conviene agrupar los números por un lado y los exponentes por otro: $\frac{9\cdot10^9\cdot(1,6\cdot10^{-19})^2}{(10^{-10})^2}=\frac{9\cdot1,6^2}{1}\cdot10^{9-38+20}=2,3\cdot10^{-8}$.`]},
{nivel:'intermedio',t:'Componentes de una fuerza',p:[
r`La fuerza va en la línea que une las dos cargas. Si esa línea forma un ángulo $\theta$ con el eje $x$, $F_x=F\cos\theta$ y $F_y=F\sen\theta$. Primero se calcula cada fuerza en módulo, sin signos, y luego se decide hacia dónde apunta. Mezclar los signos de las cargas con los de los ejes es la causa de casi todos los errores.`]}],
niveles:{
base:[
{t:'Dos clases de carga',p:[
'Frota un globo con un jersey y pégalo a la pared. Al frotar, unos cuantos electrones pasan del jersey al globo. El globo queda con carga **negativa** y el jersey, con **positiva**. No se crea carga: se cambia de sitio.',
{lista:['Cargas iguales se **repelen**.','Cargas opuestas se **atraen**.','La carga total no cambia nunca. Es una de las leyes de conservación más firmes.']},
r`La carga se mide en **culombios**, C. Un culombio es muchísimo: un globo frotado tiene una millonésima. Y va en paquetes. El menor que se encuentra suelto es el del protón, $e=1,602\cdot10^{-19}\ud{C}$, y el electrón tiene la misma con signo menos.`,
'¿Y por qué se pega el globo, si la pared no tiene carga? Porque aleja un poco los electrones de la pared, y deja más cerca los núcleos positivos. La parte atraída está más cerca que la repelida, y gana. Es la **inducción**.']},
{t:'Conductores y aislantes',p:[
'En un metal hay electrones que se mueven con libertad: es un **conductor**. En el plástico, el vidrio o la madera seca, no: son **aislantes**. Por eso se puede cargar un globo frotándolo, y no una cuchara que tienes en la mano, porque la carga se escapa por tu cuerpo.',
'El calambre al tocar el coche en un día seco es carga acumulada que salta de golpe. Un rayo es lo mismo, con unos cuantos culombios.']}],
intermedio:[
{t:'La ley de Coulomb',p:[
{f:r`F=k\,\frac{|q_1q_2|}{r^2}\qquad k=\frac{1}{4\pi\varepsilon_0}=8,988\cdot10^9\ud{N\,m^2/C^2}`},
r`Al doble de distancia, la cuarta parte. Vale para cargas puntuales y también para esferas con la carga repartida por igual, tomando la distancia entre centros. $\varepsilon_0=8,854\cdot10^{-12}\ud{F/m}$ es la **permitividad del vacío**.`,
r`Si hay varias cargas, la fuerza sobre una es la **suma vectorial** de las que haría cada una por separado. Es el principio de superposición, y permite tratar cualquier distribución.`,
{figura:esquema({alto:270,titulo:'Fuerzas sobre una carga positiva debidas a otras dos',piezas:[
['linea',110,220,430,220,{raya:true}],['linea',110,220,270,80,{raya:true}],['linea',430,220,270,80,{raya:true}],
['circulo',110,220,14,{color:'var(--c2)',relleno:'var(--c2)'}],['circulo',430,220,14,{color:'var(--c1)',relleno:'var(--c1)'}],['circulo',270,80,14,{color:'var(--c2)',relleno:'var(--c2)'}],
['texto',110,255,'+',{}],['texto',430,255,'−',{}],['texto',250,60,'+',{}],
['flecha',270,80,345,14,'',{color:'var(--c2)'}],['flecha',270,80,345,146,'',{color:'var(--c1)'}],['flecha',270,80,420,80,'F total',{color:'var(--tinta)',dx:34}]]}),pie:'La carga positiva de la izquierda empuja y la negativa atrae. Las partes verticales se anulan.'}]},
{t:'Frente a la gravedad',p:[
r`Las dos leyes son iguales, con carga en lugar de masa. Entre un electrón y un protón, la eléctrica es`,
{f:r`\frac{F_e}{F_g}=\frac{ke^2}{Gm_em_p}=2,3\cdot10^{39}`},
r`veces mayor. Todo lo que tocas, desde la dureza de una mesa hasta la química, es fuerza eléctrica. La gravedad manda en los planetas porque las masas **siempre suman** y las cargas se compensan. Si te sobrara un electrón de cada mil millones, y a otra persona también, a un metro os repeleríais con una fuerza de unos cien mil millones de newtons.`]}],
carrera:[
{t:'En forma vectorial',p:[
r`La fuerza que hace $q_1$, en $\vec r_1$, sobre $q_2$, en $\vec r_2$, es`,
{f:r`\vec F_{12}=\frac{q_1q_2}{4\pi\varepsilon_0}\,\frac{\vec r_2-\vec r_1}{|\vec r_2-\vec r_1|^3}`},
r`El cubo del denominador compensa el vector de arriba: en módulo queda $\frac{1}{r^2}$. Los signos de las cargas ya dan la dirección correcta. Para una distribución continua se suman trocitos $\dd q=\varrho\,\dd V$.`,
r`Es una fuerza **central y conservativa**, y por eso tiene energía potencial ([[F11.03]]). Vale con las cargas quietas. Si se mueven, el efecto viaja a la velocidad de la luz y aparecen el magnetismo y la radiación.`]},
{t:'¿Es exactamente un dos?',p:[
r`Si la ley fuera $\frac{1}{r^{2+\delta}}$, quedaría carga en el interior de una esfera metálica hueca. Cavendish lo buscó en $1773$ y no la encontró. Con experimentos modernos, $|\delta|<3\cdot10^{-16}$. Que sea exactamente $2$ está ligado a que el espacio tenga tres dimensiones y a que el **fotón no tenga masa**. Si la tuviera, la fuerza caería como $\frac{e^{-r/\lambda}}{r^2}$.`,
r`Es lo que pasa dentro de una disolución salada: los iones del agua rodean cada carga y la **apantallan** a partir de una distancia, la longitud de Debye. En el líquido de una célula mide menos de un nanómetro, y por eso las proteínas solo se notan eléctricamente cuando casi se tocan.`]},
{t:'Ningún equilibrio estable',p:[
r`Con fuerzas electrostáticas solas no se puede sostener una carga en equilibrio **estable** en el vacío. Es el **teorema de Earnshaw**. Si lo hubiera, el campo apuntaría hacia ese punto por todos los lados, y la ley de Gauss ([[F11.02]]) exigiría una carga allí. Por eso la materia no puede ser un conjunto de cargas quietas: hacen falta la mecánica cuántica y el principio de exclusión. Las trampas de iones usan campos que oscilan, o un campo magnético, para esquivar el teorema.`]}]},
formulas:[
{n:'Ley de Coulomb',f:r`F=\frac{1}{4\pi\varepsilon_0}\,\frac{|q_1q_2|}{r^2}`,d:r`$\frac{1}{4\pi\varepsilon_0}=8,988\cdot10^9\ud{N\,m^2/C^2}$. Cargas puntuales en reposo.`},
{n:'Carga elemental',f:r`e=1,602\cdot10^{-19}\ud{C}`,d:'Toda carga aislada es un múltiplo entero.'},
{n:'Superposición',f:r`\vec F=\sum_i\vec F_i`,d:'Suma de vectores, no de módulos.'}],
ejemplo:{t:'Tres cargas en línea',p:[
r`Sobre una recta hay una carga de $+4,0\ud{\mu C}$ en $x=0$ y otra de $+1,0\ud{\mu C}$ en $x=30\ud{cm}$. ¿Qué fuerza sufre una de $-2,0\ud{\mu C}$ en $x=10\ud{cm}$? ¿Dónde estaría en equilibrio?`,
{pasos:[
['Fuerza de la primera',r`$8,988\cdot10^9\cdot\frac{4,0\cdot10^{-6}\cdot2,0\cdot10^{-6}}{0,10^2}=7,19\ud{N}$, hacia la izquierda, porque la atrae.`],
['Fuerza de la segunda',r`$8,988\cdot10^9\cdot\frac{1,0\cdot10^{-6}\cdot2,0\cdot10^{-6}}{0,20^2}=0,449\ud{N}$, hacia la derecha.`],
['Total',r`$7,19-0,45=6,74\ud{N}$, hacia la izquierda.`],
['Equilibrio',r`$\frac{4}{x^2}=\frac{1}{(30-x)^2}$. Con la raíz, $\frac{2}{x}=\frac{1}{30-x}$, y $x=20\ud{cm}$.`]]}],
fin:['El punto de equilibrio no depende de la carga que se pone, ni siquiera de su signo. Pero para la negativa es inestable: si se mueve un poco hacia una de las dos, esa gana y la atrapa.'],
comprueba:[['8.988e9[N*m^2/C^2]*4[μC]*2[μC]/(10[cm])^2',7.19,'N'],['8.988e9[N*m^2/C^2]*1[μC]*2[μC]/(20[cm])^2',0.4494,'N'],['4/20^2-1/10^2',0,''],['8.988e9*(1.602e-19)^2/(6.674e-11*9.109e-31*1.673e-27)/1e39',2.268,'']]},
ejercicios:[
{nivel:'base',p:'Dos cargas se repelen con 12 N. Si se separan al doble, ¿con cuánta fuerza se repelen?',calc:'12[N]/2^2',r:3,u:'N',pista:'Baja con el cuadrado.',sol:r`$\frac{12}{4}=3\ud{N}$.`},
{nivel:'base',p:'Un globo tiene una carga de −0,8 μC. ¿Cuántos billones de electrones de más tiene?',calc:'0.8[μC]/(1.602e-19[C])/1e12',r:4.99,u:'',pista:'Divide entre la carga de uno. Un billón es 10¹².',sol:r`$\frac{8\cdot10^{-7}}{1,602\cdot10^{-19}}=4,99\cdot10^{12}$, casi cinco billones: $4,99$.`},
{nivel:'intermedio',p:'¿Con qué fuerza se repelen dos cargas de 3 μC a 50 cm?',calc:'8.988e9[N*m^2/C^2]*(3[μC])^2/(50[cm])^2',r:0.324,u:'N',pista:'Pasa a culombios y a metros.',sol:r`$\frac{8,988\cdot10^9\cdot9\cdot10^{-12}}{0,25}=0,324\ud{N}$.`},
{nivel:'intermedio',p:'Una carga sufre una fuerza de 0,3 N hacia la derecha y otra de 0,4 N hacia arriba. ¿Cuál es la total?',calc:'hypot(0.3[N],0.4[N])',r:0.5,u:'N',pista:'Son perpendiculares.',sol:r`$\sqrt{0,09+0,16}=0,5\ud{N}$.`},
{nivel:'carrera',p:'Dos bolitas de 0,20 g cuelgan de hilos de 50 cm del mismo punto y se separan hasta que cada hilo forma 10° con la vertical. ¿Qué carga tiene cada una, en nanoculombios?',calc:'2*50[cm]*sen(10[°])*sqrt(0.2[g]*g*tan(10[°])/(8.988e9[N*m^2/C^2]))',r:34.1,u:'nC',pista:r`$F=mg\tg\theta$ y $r=2L\sen\theta$.`,sol:r`$F=3,46\cdot10^{-4}\ud{N}$ y $r=0,174\ud{m}$. $q=r\sqrt{\frac Fk}=34,1\ud{nC}$.`},
{nivel:'carrera',p:'Cuatro cargas iguales de 1 μC están en los vértices de un cuadrado de 10 cm. ¿Qué fuerza sufre cada una?',calc:'8.988e9[N*m^2/C^2]*(1[μC])^2/(10[cm])^2*(sqrt(2)+0.5)',r:1.72,u:'N',pista:'Dos vecinas a 90° y una en la diagonal.',sol:r`Las dos vecinas suman $\sqrt2\,F_0$ en la diagonal, y la opuesta, $\frac{F_0}{2}$. $F_0=0,899\ud{N}$, y el total, $1,72\ud{N}$.`}],
errores:[
['Decir que al frotar se crea carga','Se separa. La que gana uno la pierde el otro.'],
['Sumar los módulos de las fuerzas','Son vectores: hay que descomponerlas.'],
['Pensar que la carga mayor empuja más fuerte a la menor','Las dos sufren la misma fuerza, en sentidos opuestos.']],
test:[
['base','¿Qué pasa al frotar un globo con lana?',['Se crea carga negativa','Pasan electrones de uno a otro','Pasan protones de uno a otro'],1,'Los protones están en los núcleos y no se mueven.'],
['base','¿Por qué se pega un globo cargado a una pared neutra?',['Separa un poco las cargas de la pared','La pared tiene la carga contraria','Por el aire que queda entre los dos'],0,'Es la inducción.'],
['base','¿Qué es un conductor?',['Un material con carga neta','Un material sin electrones','Un material con electrones que se mueven libres'],2,'Como los metales.'],
['intermedio','Triplicas las dos cargas y la distancia. ¿Qué le ocurre a la fuerza?',['Se multiplica por nueve','Se divide entre tres','No cambia'],2,r`$\frac{3\cdot3}{3^2}=1$.`],
['intermedio','¿Por qué no notamos la fuerza eléctrica entre dos personas?',['Tienen casi la misma carga de cada signo','Es más débil que la gravedad','El aire la detiene por completo'],0,'Se compensan con una precisión asombrosa.'],
['intermedio','Una carga de 1 μC y otra de 10 μC se repelen. ¿Cuál sufre más fuerza?',['La de 1 μC','Las dos lo mismo','La de 10 μC'],1,'Tercera ley de Newton.'],
['carrera','¿Qué dice el teorema de Earnshaw?',['Que la carga está cuantizada','Que no hay equilibrio estable solo con cargas quietas','Que la fuerza eléctrica es conservativa'],1,'Es consecuencia de la ley de Gauss.'],
['carrera','¿A qué está ligado que el exponente sea exactamente 2?',['A que el fotón no tenga masa','A que haya dos signos de carga','A que la carga vaya en paquetes'],0,'Si la tuviera, la fuerza caería más deprisa.'],
['carrera','¿Qué hacen los iones de una disolución con una carga?',['La neutralizan del todo a cualquier distancia','Aumentan su efecto','La apantallan más allá de cierta distancia'],2,'La longitud de Debye.']],
resumen:['Hay dos clases de carga, y la total se conserva.',r`$F=k\frac{|q_1q_2|}{r^2}$, con $k=9\cdot10^9$.`,'Las fuerzas de varias cargas se suman como vectores.',r`Entre partículas, la fuerza eléctrica es unas $10^{39}$ veces la gravitatoria.`],
fuentes:[['OpenStax · Física universitaria, 5.1 Carga eléctrica',OS+'5-1-carga-electrica'],['OpenStax · Física universitaria, 5.3 Ley de Coulomb',OS+'5-3-ley-de-coulomb'],['Wikipedia · Ley de Coulomb',wiki('Ley_de_Coulomb')]]
})

ampliar('F11.02',{
minutos:60,
pregunta:'¿Por qué estás a salvo dentro de un coche si le cae un rayo?',
clave:r`Porque la carga se queda en la superficie del metal y dentro el **campo eléctrico** es cero. El campo dice qué fuerza sufriría una carga en cada punto. La ley de Gauss lo relaciona con las cargas de una forma muy cómoda: contar las líneas que salen de una superficie cerrada es contar la carga que hay dentro.`,
objetivos:['Calcular el campo de cargas puntuales.','Dibujar e interpretar líneas de campo.','Usar la ley de Gauss con simetría.','Pasar de la forma integral a la diferencial.'],
requiere:['F11.01'],
abre:['F11.03','F11.04','F11.11'],
matematicas:[
{t:'Flujo a través de una superficie',p:[
r`Si el campo es perpendicular a una superficie plana, el flujo es $\Phi=EA$. Si está inclinado un ángulo $\theta$ respecto a la perpendicular, $\Phi=EA\cos\theta$. Es como el agua que cruza un aro: máxima de frente y nula de canto.`]},
{nivel:'carrera',t:'Teorema de la divergencia',p:[
r`La **divergencia**, $\nabla\cdot\vec E=\frac{\partial E_x}{\partial x}+\frac{\partial E_y}{\partial y}+\frac{\partial E_z}{\partial z}$, dice cuánto campo nace en un punto. El teorema de Gauss-Ostrogradski afirma que $\oint_S\vec E\cdot\dd\vec A=\int_V\nabla\cdot\vec E\,\dd V$: lo que sale por la superficie es la suma de lo que nace dentro.`]}],
niveles:{
base:[
{t:'Un aviso en cada punto del espacio',p:[
r`Una carga cambia el espacio de alrededor, aunque no haya nada más. Si pones otra cerca, notará una fuerza. El **campo eléctrico** es esa fuerza dividida entre la carga que se pone:`,
{f:r`\vec E=\frac{\vec F}{q}`},
r`Se mide en newtons por culombio, N/C. Apunta **hacia fuera** de las cargas positivas y **hacia dentro** de las negativas. Conocido el campo, la fuerza sobre cualquier carga es $\vec F=q\vec E$. Una negativa va al revés que el campo.`,
{tabla:{cab:['Dónde','Campo (N/C)'],filas:[['Cable de casa, a unos centímetros','unos 100'],['Aire en un día despejado, junto al suelo','unos 100'],['Bajo una línea de alta tensión','hasta 10 000'],['Aire justo antes de una chispa','3 millones'],['En un átomo de hidrógeno','500 000 millones']]}}]},
{t:'Líneas de campo',p:[
'Para verlo se dibujan líneas que siguen la dirección del campo. Salen de las cargas positivas y acaban en las negativas. Donde están juntas, el campo es fuerte. Nunca se cruzan, porque en cada punto hay una sola dirección.',
{figura:(()=>{
  // Líneas de un dipolo: se avanza a pasos cortos en la dirección del campo desde la carga positiva.
  const P=[190,130],N=[370,130],piezas=[]
  for(let k=0;k<16;k++){
    let x=P[0]+12*Math.cos((k+.5)*Math.PI/8),y=P[1]+12*Math.sin((k+.5)*Math.PI/8),d=`M${x.toFixed(1)} ${y.toFixed(1)}`
    for(let i=0;i<700;i++){
      const a=Math.hypot(x-P[0],y-P[1]),b=Math.hypot(x-N[0],y-N[1]);if(b<12||x<5||x>555||y<5||y>255)break
      const ex=(x-P[0])/a**3-(x-N[0])/b**3,ey=(y-P[1])/a**3-(y-N[1])/b**3,e=Math.hypot(ex,ey);x+=2*ex/e;y+=2*ey/e
      if(i%4===3)d+=`L${x.toFixed(1)} ${y.toFixed(1)}`
    }
    piezas.push(['trazo',d,{color:'var(--gris)',grosor:1.6}])
  }
  return esquema({alto:260,titulo:'Líneas de campo de una carga positiva y otra negativa',piezas:[...piezas,['circulo',...P,12,{color:'var(--c2)',relleno:'var(--c2)'}],['circulo',...N,12,{color:'var(--c1)',relleno:'var(--c1)'}],['texto',190,165,'+'],['texto',370,165,'−']]})
})(),pie:'Las líneas van de la carga positiva a la negativa. En el centro están más juntas y el campo es más fuerte.'},
'En un trozo de metal, las cargas libres se mueven hasta que el campo del interior se anula. La carga queda en la superficie. Es la **jaula de Faraday**: protege a los pasajeros de un coche o de un avión en una tormenta. Por lo mismo, el móvil pierde cobertura en un ascensor.']}],
intermedio:[
{t:'Campos sencillos',p:[
r`Una carga puntual produce $E=\frac{kq}{r^2}$. Los campos de varias se suman como vectores. En una **distribución**, la forma manda sobre cómo se debilita al alejarse:`,
{tabla:{cab:['Distribución','Campo','Cómo baja'],filas:[['Dipolo, lejos',r`$\sim\frac{kp}{r^3}$`,'Muy deprisa'],['Carga puntual o esfera, por fuera',r`$\frac{q}{4\pi\varepsilon_0r^2}$`,'Con el cuadrado'],['Hilo muy largo',r`$\frac{\lambda}{2\pi\varepsilon_0r}$`,'Con la distancia'],['Plano muy grande',r`$\frac{\sigma}{2\varepsilon_0}$`,'No baja']]}},
r`$\lambda$ es la carga por metro y $\sigma$, la carga por metro cuadrado. Entre dos placas con cargas opuestas los campos se suman, $E=\frac{\sigma}{\varepsilon_0}$, y fuera se anulan.`]},
{t:'La ley de Gauss',p:[
{f:r`\oint\vec E\cdot\dd\vec A=\frac{q_{\text{dentro}}}{\varepsilon_0}`},
r`El flujo total que sale de **cualquier** superficie cerrada depende solo de la carga del interior. Las de fuera meten tantas líneas como sacan.`,
r`Se cumple siempre, pero solo sirve para **calcular** el campo si hay simetría. Se elige una superficie en la que el campo sea constante y perpendicular. Para un hilo, un cilindro de radio $r$ y longitud $L$: $E\cdot2\pi rL=\frac{\lambda L}{\varepsilon_0}$, y sale la fórmula de la tabla sin ninguna integral.`]}],
carrera:[
{t:'La forma diferencial',p:[
r`Con el teorema de la divergencia, la ley de Gauss vale para cualquier volumen, por pequeño que sea:`,
{f:r`\nabla\cdot\vec E=\frac{\varrho}{\varepsilon_0}`},
r`Es la primera ecuación de Maxwell. Dice que el campo nace en las cargas positivas y muere en las negativas, y en el vacío solo pasa. Como en electrostática también $\nabla\times\vec E=0$, el campo queda determinado por completo.`,
r`**Esfera maciza** de radio $R$ y carga $Q$ repartida por igual. Dentro, la superficie de radio $r$ encierra $Q\frac{r^3}{R^3}$, y`,
{f:r`E(r<R)=\frac{Q\,r}{4\pi\varepsilon_0R^3}\qquad E(r>R)=\frac{Q}{4\pi\varepsilon_0r^2}`},
{figura:grafica({x:[0,4],y:[0,1.1],ejeX:'distancia al centro (radios)',ejeY:'campo (relativo al de la superficie)',titulo:'Campo de una esfera maciza cargada y de otra conductora',series:[{puntos:Array.from({length:161},(_,i)=>i/40).map(r=>[r,r<1?r:1/r/r]),nombre:'maciza aislante'},{puntos:[[0,0],[1,0],[1,1]],nombre:'conductora',color:'var(--c2)',raya:true}]}),pie:'Por fuera son idénticas. Por dentro, el campo crece en la aislante y es cero en la conductora.'}]},
{t:'Junto a un conductor',p:[
r`El campo en la superficie de un metal en equilibrio es **perpendicular** a ella. Si no lo fuera, las cargas se moverían. Una caja de pastillas a caballo de la superficie da $E=\frac{\sigma}{\varepsilon_0}$, el doble que un plano aislado, porque todo el flujo sale por un lado.`,
r`Al cruzar cualquier superficie cargada, la componente perpendicular salta $\frac{\sigma}{\varepsilon_0}$ y la paralela es continua. La superficie de un conductor sufre una presión hacia fuera $\frac{\sigma^2}{2\varepsilon_0}$. Es la que mueve los espejos diminutos de algunos proyectores.`]},
{t:'El dipolo',p:[
r`Dos cargas $\pm q$ separadas $\vec d$ forman un **dipolo**, de momento $\vec p=q\vec d$, que apunta de la negativa a la positiva. Lejos, el campo cae como $\frac{1}{r^3}$. En un campo uniforme la fuerza neta es cero, pero hay un momento $\vec\tau=\vec p\times\vec E$ que lo orienta, con energía $U=-\vec p\cdot\vec E$. En uno que varía, además, lo atrae hacia donde es más fuerte. La molécula de agua es un dipolo, de $6,2\cdot10^{-30}\ud{C\,m}$, y de ahí salen casi todas sus rarezas.`]}]},
formulas:[
{n:'Campo eléctrico',f:r`\vec E=\frac{\vec F}{q}`,d:r`En $\mathrm{N/C}$, que es lo mismo que $\mathrm{V/m}$.`},
{n:'Campo de una carga puntual',f:r`E=\frac{1}{4\pi\varepsilon_0}\,\frac{q}{r^2}`,d:'Hacia fuera si es positiva.'},
{n:'Ley de Gauss',f:r`\oint\vec E\cdot\dd\vec A=\frac{q_{\text{dentro}}}{\varepsilon_0}`,d:r`Cualquier superficie cerrada. En forma local, $\nabla\cdot\vec E=\frac{\varrho}{\varepsilon_0}$.`},
{n:'Campo junto a un conductor',f:r`E=\frac{\sigma}{\varepsilon_0}`,d:'Perpendicular a la superficie. Dentro, cero.'},
{n:'Momento sobre un dipolo',f:r`\vec\tau=\vec p\times\vec E`,d:r`$\vec p=q\vec d$. Energía, $-\vec p\cdot\vec E$.`}],
ejemplo:{t:'La carga de la Tierra',p:[
r`En un día despejado hay junto al suelo un campo de unos $100\ud{N/C}$ **hacia abajo**. ¿Qué carga tiene la superficie por metro cuadrado? ¿Y la Tierra entera, de radio $6371\ud{km}$? ¿Podría flotar una gota de niebla de $10\ud{\mu m}$ de radio con cien electrones de más?`,
{pasos:[
['Signo',r`El campo entra en la Tierra: la carga es negativa.`],
['Por metro cuadrado',r`$\sigma=\varepsilon_0E=8,854\cdot10^{-12}\cdot100=8,9\cdot10^{-10}\ud{C/m^2}$.`],
['Total',r`$\sigma\cdot4\pi R^2=4,5\cdot10^5\ud{C}$.`],
['Fuerza sobre la gota',r`$100\cdot1,602\cdot10^{-19}\cdot100=1,6\cdot10^{-15}\ud{N}$, hacia arriba.`],
['Peso de la gota',r`$\frac43\pi(10^{-5})^3\cdot1000\cdot9,81=4,1\cdot10^{-11}\ud{N}$, veinticinco mil veces más. No flota.`]]}],
fin:['Cerca de medio millón de culombios. El aire no es un aislante perfecto y los va perdiendo. Las tormentas, con sus rayos, la recargan sin parar en otras partes del planeta.'],
comprueba:[['8.854e-12[F/m]*100[V/m]*1e6*1[m^2]',0.0008854,'C'],['8.854e-12[F/m]*100[V/m]*4*pi*(6371[km])^2/1e5',4.516,'C'],['4/3*pi*(10[μm])^3*1000[kg/m^3]*g/(100*1.602e-19[C]*100[N/C])',25650,'']]},
ejercicios:[
{nivel:'base',p:'Una carga de 2 μC sufre una fuerza de 0,06 N. ¿Cuánto vale el campo, en kN/C?',calc:'0.06[N]/(2[μC])',r:30,u:'kN/C',pista:r`$E=\frac Fq$.`,sol:r`$\frac{0,06}{2\cdot10^{-6}}=30\,000\ud{N/C}=30\ud{kN/C}$.`},
{nivel:'base',p:'A 10 cm de una carga el campo es de 900 N/C. ¿Cuánto vale a 30 cm?',calc:'900[N/C]/3^2',r:100,u:'N/C',pista:'Baja con el cuadrado.',sol:r`$\frac{900}{9}=100\ud{N/C}$.`},
{nivel:'intermedio',p:'¿Qué campo hay a 20 cm de un hilo muy largo con 50 nC por metro?',calc:'50[nC/m]/(2*pi*8.854e-12[F/m]*20[cm])',r:4494,u:'N/C',pista:r`$\frac{\lambda}{2\pi\varepsilon_0r}$.`,sol:r`$\frac{5\cdot10^{-8}}{2\pi\cdot8,854\cdot10^{-12}\cdot0,20}=4494\ud{N/C}$.`},
{nivel:'intermedio',p:'¿Qué flujo sale de un cubo con una carga de 3 nC en su interior? En N·m²/C.',calc:'3[nC]/(8.854e-12[F/m])',r:339,u:'N*m^2/C',pista:'No hace falta conocer el tamaño del cubo.',sol:r`$\frac{3\cdot10^{-9}}{8,854\cdot10^{-12}}=339\ud{N\,m^2/C}$. Por cada cara, si está en el centro, la sexta parte.`},
{nivel:'carrera',p:'Una esfera aislante de 10 cm de radio tiene 2 μC repartidos por igual. ¿Qué campo hay a 4 cm del centro? En kN/C.',calc:'8.988e9[N*m^2/C^2]*2[μC]*4[cm]/(10[cm])^3',r:719,u:'kN/C',pista:r`$\frac{kQr}{R^3}$.`,sol:r`$\frac{8,988\cdot10^9\cdot2\cdot10^{-6}\cdot0,04}{0,001}=7,19\cdot10^5\ud{N/C}=719\ud{kN/C}$.`},
{nivel:'carrera',p:'¿Qué densidad de carga tiene una superficie metálica en la que el aire está a punto de dar una chispa, con 3 MV/m? En μC/m².',calc:'8.854e-12[F/m]*3[MV/m]',r:26.6,u:'μC/m^2',pista:r`$\sigma=\varepsilon_0E$.`,sol:r`$8,854\cdot10^{-12}\cdot3\cdot10^6=2,66\cdot10^{-5}\ud{C/m^2}=26,6\ud{\mu C/m^2}$.`}],
errores:[
['Creer que el campo solo existe si hay una carga que lo note','Está ahí aunque no haya nadie. Lleva energía y momento.'],
['Decir que sin carga dentro el campo es cero en la superficie','Es cero el flujo total. El campo de cargas externas sigue ahí.'],
['Pensar que en el centro de una esfera maciza cargada hay mucho campo','Es cero: cada trocito tiene otro igual enfrente.']],
test:[
['base','¿Hacia dónde empuja un campo a un electrón?',['En sentido contrario al campo','En el sentido del campo','De lado'],0,'Su carga es negativa.'],
['base','¿Qué indica que las líneas de campo estén muy juntas?',['Que hay muchas cargas negativas','Que ahí el campo es cero','Que el campo es intenso'],2,'Su densidad mide la intensidad.'],
['base','¿Dónde está la carga de un trozo de metal cargado?',['En el centro','En la superficie','Repartida por todo el volumen'],1,'Las cargas se alejan todo lo que pueden.'],
['intermedio','Doblas el radio de una esfera imaginaria centrada en una carga. ¿Qué le ocurre al flujo?',['Se divide entre cuatro','Se multiplica por cuatro','Es el mismo'],2,'Depende solo de la carga del interior.'],
['intermedio','¿Cómo baja el campo de un hilo muy largo?',['Con la distancia','Con el cuadrado de la distancia','No baja'],0,'La superficie de un cilindro crece con el radio.'],
['intermedio','¿Cuándo sirve la ley de Gauss para calcular el campo?',['Siempre, con cualquier forma','Cuando hay suficiente simetría','Solo en el vacío'],1,'Es cierta siempre, pero hay que poder sacar el campo de la integral.'],
['carrera',r`¿Qué dice $\nabla\cdot\vec E=0$ en una región?`,['Que no hay campo','Que no hay carga','Que el campo es uniforme'],1,'El campo pasa, sin nacer ni morir ahí.'],
['carrera','¿Cuánto salta el campo perpendicular al cruzar una lámina cargada?',[r`$\frac{\sigma}{\varepsilon_0}$`,r`$\frac{\sigma}{2\varepsilon_0}$`,'Nada'],0,r`De $-\frac{\sigma}{2\varepsilon_0}$ a $+\frac{\sigma}{2\varepsilon_0}$.`],
['carrera','¿Qué le hace un campo uniforme a un dipolo?',['Lo acelera','Nada','Lo gira'],2,'La fuerza neta es cero.']],
resumen:[r`El campo es la fuerza por unidad de carga, $\vec E=\frac{\vec F}{q}$.`,'El flujo que sale de una superficie cerrada es la carga interior entre la permitividad.','Una carga da un campo que baja con el cuadrado, un hilo, con la distancia, y un plano, uno constante.','Dentro de un conductor en equilibrio el campo es cero.'],
fuentes:[['OpenStax · Física universitaria, 5.4 Campo eléctrico',OS+'5-4-campo-electrico'],['OpenStax · Física universitaria, 6.3 Aplicación de la ley de Gauss',OS+'6-3-aplicacion-de-la-ley-de-gauss'],['OpenStax · Física universitaria, 6.4 Conductores en equilibrio electrostático',OS+'6-4-conductores-en-equilibrio-electrostatico'],['Wikipedia · Ley de Gauss',wiki('Ley_de_Gauss')]]
})

ampliar('F11.03',{
minutos:50,
pregunta:'¿Por qué un pájaro se posa en un cable de alta tensión sin electrocutarse?',
clave:r`Porque sus dos patas están casi al mismo **potencial**. La corriente no la mueve el voltaje de un punto, sino la **diferencia** entre dos. El potencial es como la altura en un mapa: dice cuánta energía tiene cada culombio en ese lugar, y las cargas positivas ruedan cuesta abajo.`,
objetivos:['Relacionar potencial, energía y campo.','Calcular el potencial de varias cargas.','Leer un mapa de equipotenciales.','Resolver la ecuación de Laplace en casos sencillos.'],
requiere:['F11.02','F04.03'],
abre:['F11.04','F11.05','B12.02'],
matematicas:[
{t:'Energía por unidad de carga',p:[
r`Si mover $2\ud{C}$ cuesta $18\ud{J}$, la diferencia de potencial es $\frac{18}{2}=9\ud{V}$. Un **voltio** es un julio por culombio. Con una sola partícula resulta más cómodo el **electronvoltio**, la energía que gana un electrón al cruzar un voltio: $1\ud{eV}=1,602\cdot10^{-19}\ud{J}$.`]},
{nivel:'carrera',t:'Gradiente y laplaciana',p:[
r`El **gradiente** $\nabla V=\left(\frac{\partial V}{\partial x},\frac{\partial V}{\partial y},\frac{\partial V}{\partial z}\right)$ apunta hacia donde $V$ sube más deprisa. La **laplaciana**, $\nabla^2V=\frac{\partial^2V}{\partial x^2}+\frac{\partial^2V}{\partial y^2}+\frac{\partial^2V}{\partial z^2}$, compara el valor en un punto con la media de alrededor. Si es cero, son iguales.`]}],
niveles:{
base:[
{t:'La altura eléctrica',p:[
'Una piedra en lo alto de una cuesta tiene energía, y al soltarla baja. Una carga positiva cerca de otra positiva también tiene energía, y al soltarla se aleja. El **potencial eléctrico** es esa energía por cada culombio. Se mide en **voltios**.',
r`Una pila de $1,5\ud{V}$ da $1,5$ julios a cada culombio que la atraviesa. Lo que importa es siempre la **diferencia** entre dos puntos. El cero se elige: suele ser la tierra, o un sitio muy lejano.`,
{tabla:{cab:['Dónde','Voltaje'],filas:[['La membrana de una neurona','0,07 V'],['Una pila','1,5 V'],['Un enchufe en Europa','230 V'],['Un chispazo al tocar un pomo','varios miles'],['Una línea de alta tensión','400 000 V'],['Un rayo','cientos de millones']]}},
r`¿Por qué no mata el chispazo del pomo, con miles de voltios? Porque hay muy poca carga y se acaba en una millonésima de segundo. Lo que daña es la **corriente** que cruza el cuerpo y lo que dura. En un enchufe hay menos voltaje, pero detrás está toda la central.`]},
{t:'Mapas de voltaje',p:[
'En un mapa de montaña, las curvas de nivel unen puntos de igual altura. Aquí, las **equipotenciales** unen puntos de igual voltaje. Moverse por una no cuesta energía. Donde están muy juntas la cuesta es empinada: ahí el campo es fuerte. Las líneas de campo las cortan siempre en perpendicular, y van cuesta abajo.',
'Un electrocardiograma es un mapa de voltajes de la piel, de milésimas de voltio, que cambian con cada latido.']}],
intermedio:[
{t:'Las fórmulas',p:[
{f:r`V=\frac{U}{q}\qquad W=q\,(V_A-V_B)\qquad V=\sum_i\frac{kq_i}{r_i}`},
r`El potencial de una carga puntual es $\frac{kq}{r}$, con el cero en el infinito. Baja con la distancia, no con su cuadrado. Es un **número con signo**, no un vector, y por eso sumar potenciales es mucho más fácil que sumar campos.`,
r`En un campo uniforme, como el que hay entre dos placas, $V=Ed$. De ahí la unidad $\mathrm{V/m}$, que es la misma que $\mathrm{N/C}$. El aire aguanta $3\ud{MV/m}$, es decir, unos $3000\ud{V}$ por milímetro. Una chispa de un centímetro son unos $30\,000\ud{V}$.`]},
{t:'Acelerar cargas',p:[
r`Una carga que cruza una diferencia de potencial $V$ gana una energía $qV$, sin que importe el camino:`,
{f:r`\tfrac12mv^2=qV\qquad\Rightarrow\qquad v=\sqrt{\frac{2qV}{m}}`},
r`Un electrón acelerado con $100\ud{V}$ va a $5900\ud{km/s}$. En un tubo de rayos X se usan de $50$ a $150\ud{kV}$, y ahí la fórmula ya falla: hay que usar la relatividad ([[F12.06]]).`,
r`La **energía de un conjunto** de cargas es lo que cuesta reunirlas: $\frac{kq_iq_j}{r_{ij}}$ por cada pareja, contada una vez.`]}],
carrera:[
{t:'Del potencial al campo',p:[
r`El campo es menos el gradiente del potencial:`,
{f:r`\vec E=-\nabla V\qquad\qquad V_B-V_A=-\int_A^B\vec E\cdot\dd\vec l`},
r`Existe porque el campo electrostático es conservativo, $\nabla\times\vec E=0$. Tres funciones, $E_x$, $E_y$ y $E_z$, se reducen a una. Al combinarlo con la ley de Gauss queda la ecuación de **Poisson**, y donde no hay carga, la de **Laplace**:`,
{f:r`\nabla^2V=-\frac{\varrho}{\varepsilon_0}\qquad\qquad\nabla^2V=0`},
r`Una solución de Laplace vale en cada punto la **media** de su valor en una esfera alrededor. No puede tener máximos ni mínimos en el interior, y de ahí sale el teorema de Earnshaw. También da un método numérico: se pone una malla y se sustituye cada valor por la media de sus vecinos, una y otra vez, hasta que no cambie.`]},
{t:'Unicidad e imágenes',p:[
r`Dados los potenciales en el borde, la solución es **única**. Por tanto, si se encuentra una de la manera que sea, es la buena. Así funciona el **método de las imágenes**. Una carga $q$ a distancia $d$ de un plano conductor conectado a tierra crea, en su lado, el mismo campo que si en lugar del plano hubiera una carga $-q$ detrás, como en un espejo. La fuerza que la atrae es`,
{f:r`F=\frac{kq^2}{(2d)^2}`},
r`Es lo que mantiene pegado el tóner de una fotocopiadora a su tambor.`]},
{t:'Lejos: el desarrollo multipolar',p:[
r`Visto desde lejos, cualquier grupo de cargas se resume en unos pocos números:`,
{f:r`V=\frac{1}{4\pi\varepsilon_0}\left[\frac Qr+\frac{\vec p\cdot\hat r}{r^2}+\dots\right]`},
r`primero la carga total, después el momento dipolar y luego el cuadripolar. Cada término cae más rápido que el anterior. Una molécula neutra se nota por su dipolo, y si no lo tiene, por el siguiente. Entre moléculas, estas energías explican buena parte de los enlaces débiles que dan forma a las proteínas ([[Q03.10]]).`,
{figura:grafica({x:[.5,5],y:[0,2],ejeX:'distancia (relativa)',ejeY:'potencial (relativo)',titulo:'Potencial de una carga, un dipolo y un cuadripolo',series:[{f:x=>1/x,nombre:'carga'},{f:x=>x>.72?1/x**2:NaN,nombre:'dipolo'},{f:x=>x>.8?1/x**3:NaN,nombre:'cuadripolo'}]}),pie:'Cuanto más compensadas están las cargas, antes deja de notarse el conjunto.'}]}]},
formulas:[
{n:'Potencial',f:r`V=\frac Uq`,d:r`En voltios, $\mathrm{J/C}$.`},
{n:'Potencial de una carga puntual',f:r`V=\frac{1}{4\pi\varepsilon_0}\,\frac qr`,d:'Con signo. Cero en el infinito.'},
{n:'Campo y potencial',f:r`\vec E=-\nabla V`,d:r`En un campo uniforme, $V=Ed$.`},
{n:'Energía ganada',f:r`\Delta E_c=q\,\Delta V`,d:'No depende del camino.'},
{n:'Ecuación de Poisson',f:r`\nabla^2V=-\frac{\varrho}{\varepsilon_0}`,d:'En el vacío sin cargas, la de Laplace.'}],
ejemplo:{t:'Un átomo de hidrógeno y un tubo de rayos X',p:[
r`En el hidrógeno, el electrón está a unos $5,29\cdot10^{-11}\ud{m}$ del protón. ¿Qué potencial crea el protón allí y qué energía potencial tiene el electrón? Por otro lado, ¿a qué velocidad llega un electrón acelerado con $1,0\ud{kV}$? ¿Y un protón?`,
{pasos:[
['Potencial',r`$\frac{8,988\cdot10^9\cdot1,602\cdot10^{-19}}{5,29\cdot10^{-11}}=27,2\ud{V}$.`],
['Energía potencial',r`$-27,2\ud{eV}$, porque la carga del electrón es $-e$.`],
['Energía total',r`En una órbita circular la cinética es la mitad y positiva: $-27,2+13,6=-13,6\ud{eV}$.`],
['Electrón a 1 kV',r`$\sqrt{\frac{2\cdot1,602\cdot10^{-16}}{9,109\cdot10^{-31}}}=1,88\cdot10^7\ud{m/s}$, el $6\ud{\%}$ de la luz.`],
['Protón a 1 kV',r`Es $1836$ veces más pesado: $\frac{1,88\cdot10^7}{\sqrt{1836}}=4,4\cdot10^5\ud{m/s}$.`]]}],
fin:['Los 13,6 eV son exactamente lo que cuesta arrancar el electrón del hidrógeno. Con el electronvoltio, la física de los átomos se hace con números manejables.'],
comprueba:[['8.988e9[N*m^2/C^2]*1.602e-19[C]/(5.29e-11[m])',27.22,'V'],['sqrt(2*1.602e-19[C]*1[kV]/(9.109e-31[kg]))/1000',18755,'m/s'],['sqrt(2*1.602e-19[C]*1[kV]/(1.673e-27[kg]))',437700,'m/s'],['sqrt(2*1.602e-19[C]*100[V]/(9.109e-31[kg]))',5931,'km/s']]},
ejercicios:[
{nivel:'base',p:'¿Cuánta energía da una batería de 12 V a cada 50 C que la atraviesan?',calc:'12[V]*50[C]',r:600,u:'J',pista:'Voltios por culombios.',sol:r`$12\cdot50=600\ud{J}$.`},
{nivel:'base',p:'Entre dos placas separadas 2 mm hay 500 V. ¿Qué campo hay, en kV/m?',calc:'500[V]/(2[mm])',r:250,u:'kV/m',pista:r`$E=\frac Vd$.`,sol:r`$\frac{500}{0,002}=250\,000\ud{V/m}=250\ud{kV/m}$.`},
{nivel:'intermedio',p:'Dos cargas, de +3 y −1 nC, están a 10 cm. ¿Qué potencial hay justo en medio?',calc:'8.988e9[N*m^2/C^2]*2[nC]/(5[cm])',r:360,u:'V',pista:'Suma los potenciales con signo.',sol:r`$\frac{8,988\cdot10^9\cdot(3-1)\cdot10^{-9}}{0,05}=360\ud{V}$.`},
{nivel:'intermedio',p:'¿Qué voltaje hace falta para llevar un protón del reposo a 1000 km/s? En kilovoltios.',calc:'1.673e-27[kg]*(1000[km/s])^2/(2*1.602e-19[C])',r:5.22,u:'kV',pista:r`$V=\frac{mv^2}{2q}$.`,sol:r`$\frac{1,673\cdot10^{-27}\cdot10^{12}}{2\cdot1,602\cdot10^{-19}}=5222\ud{V}=5,22\ud{kV}$.`},
{nivel:'carrera',p:'¿Cuánta energía hace falta para reunir tres cargas de 1 μC en un triángulo equilátero de 10 cm de lado?',calc:'3*8.988e9[N*m^2/C^2]*(1[μC])^2/(10[cm])',r:0.27,u:'J',pista:'Hay tres parejas.',sol:r`$3\cdot\frac{8,988\cdot10^9\cdot10^{-12}}{0,10}=0,27\ud{J}$.`},
{nivel:'carrera',p:'Una carga de 10 nC está a 2 cm de un plano conductor conectado a tierra. ¿Con qué fuerza la atrae, en milinewtons?',calc:'8.988e9[N*m^2/C^2]*(10[nC])^2/(4[cm])^2',r:0.562,u:'mN',pista:'Usa la carga imagen, a 4 cm.',sol:r`$\frac{8,988\cdot10^9\cdot10^{-16}}{0,0016}=5,62\cdot10^{-4}\ud{N}=0,562\ud{mN}$.`}],
errores:[
['Decir que por un punto «pasan» voltios','El voltaje está entre dos puntos. Lo que pasa es la corriente.'],
['Suponer que si el potencial es cero no hay campo','En medio de un dipolo, V = 0 y el campo es máximo. El campo es la pendiente, no la altura.'],
['Sumar potenciales como vectores','Son números con signo.']],
test:[
['base','¿Por qué no se electrocuta un pájaro en un cable?',['Sus patas son aislantes','Los dos pies están casi al mismo potencial','El cable está cubierto de plástico'],1,'Sin diferencia no hay corriente por el cuerpo.'],
['base','¿Qué es un voltio?',['Un julio por culombio','Un culombio por segundo','Un newton por metro'],0,'Energía por unidad de carga.'],
['base','¿Cuánto cuesta mover una carga por una equipotencial?',['Depende de la distancia','Lo mismo que por una línea de campo','Nada'],2,'La energía es la misma en todos sus puntos.'],
['intermedio','¿Cómo baja el potencial de una carga puntual?',['Con el inverso de la distancia','Con el inverso del cuadrado','No baja'],0,'El campo es el que baja con el cuadrado.'],
['intermedio','¿Hacia dónde se mueve un electrón que se suelta?',['Hacia potenciales menores','Se queda quieto','Hacia potenciales mayores'],2,'Su energía es $-eV$, y así baja.'],
['intermedio','En un mapa, las equipotenciales están muy juntas en una zona. ¿Qué significa?',['Que allí no hay cargas','Que el campo es fuerte','Que el potencial es alto'],1,'La pendiente es grande.'],
['carrera','¿Qué cumple una solución de la ecuación de Laplace?',['Tiene al menos un máximo dentro','Es siempre constante','Vale en cada punto la media de alrededor'],2,'Sus extremos están en el borde.'],
['carrera','¿Por qué funciona el método de las imágenes?',['Porque la solución es única','Porque el metal contiene realmente esa carga','Porque la fuerza es atractiva'],0,'Si cumple los bordes, es la buena.'],
['carrera','Una molécula neutra con dipolo se ve desde lejos. ¿Cómo cae su potencial?',[r`Como $\frac1r$`,r`Como $\frac{1}{r^2}$`,r`Como $\frac{1}{r^3}$`],1,'El término de la carga total es cero.']],
resumen:['El potencial es la energía por unidad de carga. Solo cuentan las diferencias.',r`Una carga puntual crea $V=\frac{kq}{r}$, con signo.`,r`$\vec E=-\nabla V$: el campo va cuesta abajo, perpendicular a las equipotenciales.`,r`Una carga que cruza $\Delta V$ gana una energía $q\Delta V$.`],
fuentes:[['OpenStax · Física universitaria, 7.2 Potencial eléctrico y diferencia de potencial',OS+'7-2-potencial-electrico-y-diferencia-de-potencial'],['OpenStax · Física universitaria, 7.4 Determinación del campo a partir del potencial',OS+'7-4-determinacion-del-campo-a-partir-del-potencial'],['Wikipedia · Potencial eléctrico',wiki('Potencial_el%C3%A9ctrico')]]
})

ampliar('F11.04',{
minutos:50,
pregunta:'¿Cómo sabe la pantalla del móvil dónde la tocas?',
clave:r`Tu dedo es un conductor. Al acercarse, cambia la capacidad de una rejilla de **condensadores** invisibles que hay bajo el cristal. Un condensador son dos conductores separados por un aislante, y guarda carga y energía. Cuánta depende de su tamaño, de la separación y del aislante.`,
objetivos:['Calcular capacidades y asociarlas.','Hallar la energía guardada.','Explicar qué hace un dieléctrico.','Usar los campos D y P en un material.'],
requiere:['F11.03'],
abre:['F11.05','F11.09','F11.11'],
matematicas:[
{t:'Proporcionalidad y asociaciones',p:[
r`$Q=CV$ dice que carga y voltaje son proporcionales. En **paralelo** las capacidades se suman. En **serie** se suman los inversos, y el resultado es menor que la más pequeña: con $6$ y $3$, $\frac16+\frac13=\frac12$, y da $2$. Es justo al revés que las resistencias.`]},
{nivel:'intermedio',t:'El área de un triángulo',p:[
r`Al cargar un condensador, el voltaje sube en proporción a la carga. La energía es la suma de $V\,\dd Q$, el área bajo una recta: un triángulo de base $Q$ y altura $V$. De ahí el $\frac12$.`]}],
niveles:{
base:[
{t:'Un almacén de carga',p:[
'Pon dos láminas de metal frente a frente, muy cerca, sin tocarse, y conéctalas a una pila. La pila saca electrones de una y los lleva a la otra. Al quitarla, las cargas se quedan, atrapadas porque se atraen a través del hueco. Es un **condensador**.',
r`La **capacidad** dice cuánta carga guarda por cada voltio. Se mide en **faradios**, F. Uno es enorme. Los corrientes son de millonésimas o de billonésimas.`,
{lista:['Más superficie, más capacidad.','Menos separación, más capacidad.','Con un buen aislante en medio, en lugar de aire, también más.']},
'Una batería guarda mucha más energía, pero la da despacio. Un condensador la suelta de golpe. Por eso está en el flash de una cámara y en un **desfibrilador**, que necesita unos 200 julios en unas milésimas de segundo.']},
{t:'Los conductores y las puntas',p:[
'Todo un trozo de metal en equilibrio está al mismo voltaje. Pero la carga no se reparte por igual: se amontona en las **puntas**, y ahí el campo es más fuerte. Si es bastante fuerte, el aire deja de aislar y salta una chispa. Es la idea del pararrayos.',
'Por eso, en una tormenta, lo peor es ser lo más alto de un campo o ponerse bajo un árbol solitario. Un coche cerrado es un buen refugio.']}],
intermedio:[
{t:'Capacidad',p:[
{f:r`C=\frac QV\qquad\qquad C_{\text{placas}}=\frac{\varepsilon_r\varepsilon_0A}{d}`},
r`Sale de $E=\frac{\sigma}{\varepsilon_0}$ y $V=Ed$. En **paralelo**, todos tienen el mismo voltaje y $C=C_1+C_2$. En **serie**, la misma carga y $\frac1C=\frac{1}{C_1}+\frac{1}{C_2}$.`,
r`La energía guardada es`,
{f:r`U=\tfrac12CV^2=\frac{Q^2}{2C}=\tfrac12QV`},
r`Está en el **campo**, con una densidad $u=\tfrac12\varepsilon_0E^2$ en cada punto del hueco.`]},
{t:'El aislante',p:[
r`Al meter un **dieléctrico**, sus moléculas se estiran o se giran. Aparece carga en sus superficies, opuesta a la de las placas, que debilita el campo. Con la misma carga hay menos voltaje, y la capacidad se multiplica por la **permitividad relativa** $\varepsilon_r$.`,
{tabla:{cab:['Material',r`$\varepsilon_r$`,'Campo que aguanta (MV/m)'],filas:[['Aire','1,0006','3'],['Teflón','2,1','60'],['Papel','3,7','16'],['Vidrio pyrex','5,6','14'],['Agua','80','—']]}},
r`El aislante hace otras dos cosas: aguanta más campo que el aire y mantiene separadas las placas. En los condensadores **electrolíticos** es una capa de óxido de nanómetros. En los **supercondensadores**, una capa de iones, y se llega a miles de faradios. Los llevan algunos autobuses para aprovechar la frenada.`]}],
carrera:[
{t:'Polarización',p:[
r`La **polarización** $\vec P$ es el momento dipolar por unidad de volumen. Produce cargas ligadas, $\varrho_l=-\nabla\cdot\vec P$ en el volumen y $\sigma_l=\vec P\cdot\hat n$ en la superficie. Para no tener que contarlas se define`,
{f:r`\vec D=\varepsilon_0\vec E+\vec P\qquad\qquad\nabla\cdot\vec D=\varrho_{\text{libre}}`},
r`En un medio lineal, $\vec P=\varepsilon_0\chi_e\vec E$ y $\vec D=\varepsilon\vec E$, con $\varepsilon_r=1+\chi_e$. En la frontera entre dos medios sin carga libre son continuas la componente **normal** de $\vec D$ y la **tangencial** de $\vec E$. Las líneas se doblan al cruzar, como la luz.`,
r`A escala molecular hay tres mecanismos: los electrones se desplazan, los iones se desplazan y las moléculas polares se orientan. El último es lento. El agua tiene $\varepsilon_r=80$ con un campo fijo y solo $1,8$ a la frecuencia de la luz, que es su índice al cuadrado.`]},
{t:'Fuerza y energía',p:[
r`La fuerza entre las placas se obtiene derivando la energía a carga constante, $F=-\frac{\partial U}{\partial x}=\frac{Q^2}{2\varepsilon_0A}$. Con la pila conectada el voltaje es constante, y hay que contar también el trabajo de la pila. Sale la **misma** fuerza, como tiene que ser, pero la energía guardada cambia al revés. Es un error clásico.`,
r`Al conectar un condensador cargado a otro igual descargado se conserva la carga, y se pierde la **mitad** de la energía, sea cual sea el cable. Va a calor y a ondas de radio. Lo mismo al cargarlo con una pila: da $QV$ y se guardan $\frac12QV$.`]},
{t:'Otras formas',p:[
r`Se calcula el campo con Gauss, se integra para hallar $V$ y se divide. Una esfera aislada de radio $R$ tiene $C=4\pi\varepsilon_0R$. La Tierra entera, solo $0,7\ud{mF}$. Un cable coaxial, por unidad de longitud,`,
{f:r`\frac CL=\frac{2\pi\varepsilon}{\ln(b/a)}`},
r`En una célula, la membrana es un condensador de unos $8\ud{nm}$ de grosor, con $1\ud{\mu F}$ por centímetro cuadrado. Los $70\ud{mV}$ que soporta son un campo de casi $10\ud{MV/m}$, más de lo que aguanta el aire ([[B12.02]]).`]}]},
formulas:[
{n:'Capacidad',f:r`C=\frac QV`,d:r`En faradios, $\mathrm{C/V}$.`},
{n:'Condensador de placas',f:r`C=\frac{\varepsilon_r\varepsilon_0A}{d}`,d:r`Con $d$ mucho menor que las placas.`},
{n:'Energía',f:r`U=\tfrac12CV^2`,d:r`Densidad de energía en el vacío, $\tfrac12\varepsilon_0E^2$.`},
{n:'Serie y paralelo',f:r`\frac{1}{C_s}=\sum\frac{1}{C_i}\qquad C_p=\sum C_i`,d:'Al revés que las resistencias.'},
{n:'Desplazamiento eléctrico',f:r`\vec D=\varepsilon_0\vec E+\vec P`,d:r`$\nabla\cdot\vec D=\varrho_{\text{libre}}$.`}],
ejemplo:{t:'Un desfibrilador',p:[
r`Un desfibrilador usa un condensador de $150\ud{\mu F}$ cargado a $1,7\ud{kV}$. ¿Cuánta energía y carga guarda? Si se descarga en $5\ud{ms}$, ¿qué potencia media da? ¿Cuánto medirían las placas de un condensador de aire con esa capacidad y $1\ud{mm}$ de separación?`,
{pasos:[
['Energía',r`$\tfrac12\cdot150\cdot10^{-6}\cdot1700^2=217\ud{J}$.`],
['Carga',r`$150\cdot10^{-6}\cdot1700=0,255\ud{C}$.`],
['Potencia media',r`$\frac{217}{0,005}=43\ud{kW}$.`],
['Corriente media',r`$\frac{0,255}{0,005}=51\ud{A}$.`],
['Placas de aire',r`$A=\frac{Cd}{\varepsilon_0}=16\,900\ud{m^2}$, unos dos campos de fútbol.`]]}],
fin:['El condensador real cabe en una mano gracias a láminas finísimas enrolladas y a un buen dieléctrico. Con un milímetro de aire tampoco funcionaría a mucho más voltaje: a los 3 kV saltaría una chispa.'],
comprueba:[['0.5*150[μF]*(1.7[kV])^2',216.75,'J'],['150[μF]*1.7[kV]',0.255,'C'],['0.5*150[μF]*(1.7[kV])^2/(5[ms])',43.35,'kW'],['150[μF]*1[mm]/(8.854e-12[F/m])',16940,'m^2'],['4*pi*8.854e-12[F/m]*6371[km]',0.709,'mF'],['70[mV]/(8[nm])',8.75,'MV/m']]},
ejercicios:[
{nivel:'base',p:'Un condensador de 20 μF se conecta a 9 V. ¿Qué carga guarda, en microculombios?',calc:'20[μF]*9[V]',r:180,u:'μC',pista:r`$Q=CV$.`,sol:r`$20\cdot9=180\ud{\mu C}$.`},
{nivel:'base',p:'Tres condensadores de 10 μF se ponen en paralelo. ¿Cuál es la capacidad total?',calc:'3*10[μF]',r:30,u:'μF',pista:'En paralelo se suman.',sol:r`$3\cdot10=30\ud{\mu F}$.`},
{nivel:'intermedio',p:'¿Qué capacidad tienen dos placas de 100 cm² separadas 0,5 mm con un plástico de permitividad relativa 3? En picofaradios.',calc:'3*8.854e-12[F/m]*100[cm^2]/(0.5[mm])',r:531,u:'pF',pista:r`$\frac{\varepsilon_r\varepsilon_0A}{d}$.`,sol:r`$\frac{3\cdot8,854\cdot10^{-12}\cdot0,01}{5\cdot10^{-4}}=5,31\cdot10^{-10}\ud{F}=531\ud{pF}$.`},
{nivel:'intermedio',p:'Dos condensadores de 6 y 12 μF en serie se conectan a 30 V. ¿Qué voltaje tiene el de 6?',calc:'30[V]*12/(6+12)',r:20,u:'V',pista:'Tienen la misma carga. El pequeño se lleva más voltaje.',sol:r`$C=4\ud{\mu F}$ y $Q=120\ud{\mu C}$. $\frac{120}{6}=20\ud{V}$.`},
{nivel:'carrera',p:'Un condensador de 10 μF a 100 V se conecta a otro igual descargado. ¿Cuánta energía se pierde, en milijulios?',calc:'0.5*10[μF]*(100[V])^2/2',r:25,u:'mJ',pista:'La carga se conserva y se reparte.',sol:r`De $50\ud{mJ}$ pasan a $2\cdot\tfrac12\cdot10^{-5}\cdot50^2=25\ud{mJ}$. Se pierden $25$.`},
{nivel:'carrera',p:'Un cable coaxial tiene un conductor interior de 0,5 mm de radio, una malla de 1,75 mm y polietileno de permitividad 2,25. ¿Qué capacidad tiene por metro, en pF/m?',calc:'2*pi*2.25*8.854e-12[F/m]/ln(3.5)',r:99.9,u:'pF/m',pista:r`$\frac{2\pi\varepsilon}{\ln(b/a)}$.`,sol:r`$\frac{2\pi\cdot2,25\cdot8,854\cdot10^{-12}}{\ln3,5}=99,9\ud{pF/m}$.`}],
errores:[
['Sumar condensadores en serie como resistencias','En serie se suman los inversos.'],
['Creer que un condensador desconectado es inofensivo','Puede guardar la carga mucho tiempo. En un microondas o un televisor antiguo es peligroso.'],
['Olvidar si la pila sigue conectada','Conectada, V es constante. Desconectada, lo es Q. El resultado cambia por completo.']],
test:[
['base','¿Qué aumenta la capacidad de dos placas?',['Separarlas','Acercarlas','Cargarlas más'],1,'La carga no cambia la capacidad.'],
['base','¿Para qué usa un condensador el flash de una cámara?',['Para soltar la energía de golpe','Para guardar más energía que la batería','Para cambiar el color de la luz'],0,'La batería no podría darla tan deprisa.'],
['base','¿Dónde es más fuerte el campo de un conductor cargado?',['En su interior','En las zonas más planas','En las puntas'],2,'Por eso ahí saltan las chispas.'],
['intermedio','Metes un dieléctrico con la pila desconectada. ¿Qué le ocurre al voltaje?',['Baja','Sube','No cambia'],0,'La misma carga con más capacidad.'],
['intermedio','¿Dónde está la energía de un condensador cargado?',['En los electrones de las placas','En los cables','En el campo del hueco'],2,r`$\tfrac12\varepsilon_0E^2$ por unidad de volumen.`],
['intermedio','Doblas el voltaje de un condensador. ¿Cuánta energía guarda ahora?',['El doble','El cuádruple','La misma'],1,r`$\tfrac12CV^2$.`],
['carrera',r`¿De qué cargas se ocupa $\nabla\cdot\vec D$?`,['De todas','De las ligadas','De las libres'],2,'Las de la polarización ya van incluidas en $\\vec D$.'],
['carrera','Conectas dos condensadores iguales, uno cargado y otro no. ¿Qué parte de la energía se pierde?',['La mitad','Nada, si los cables son buenos','Depende de la resistencia'],0,'La resistencia solo cambia lo que tarda.'],
['carrera',r`¿Por qué baja $\varepsilon_r$ del agua a frecuencias ópticas?`,['El agua se calienta','A las moléculas no les da tiempo a girar','La luz no entra en el agua'],1,'Solo responden los electrones.']],
resumen:[r`$C=\frac QV$, y para dos placas, $\frac{\varepsilon A}{d}$.`,r`La energía es $\tfrac12CV^2$, y está en el campo.`,'Un dieléctrico se polariza, debilita el campo y multiplica la capacidad.','Todo conductor en equilibrio es una equipotencial, y el campo es mayor en las puntas.'],
fuentes:[['OpenStax · Física universitaria, 8.1 Condensadores y capacitancia',OS+'8-1-condensadores-y-capacitancia'],['OpenStax · Física universitaria, 8.5 Modelo molecular de un dieléctrico',OS+'8-5-modelo-molecular-de-un-dielectrico'],['OpenStax · Física universitaria, 8.3 Energía almacenada en un condensador',OS+'8-3-energia-almacenada-en-un-condensador'],['Wikipedia · Dieléctrico',wiki('Diel%C3%A9ctrico')]]
})

ampliar('F11.05',{
minutos:60,
pregunta:'Los electrones de un cable avanzan más despacio que un caracol. ¿Por qué se enciende la luz al instante?',
clave:r`Porque el cable ya está lleno de electrones, como una manguera llena de agua. Al cerrar el interruptor, el empujón se propaga casi a la velocidad de la luz y **todos** empiezan a moverse a la vez. La corriente es cuánta carga pasa por segundo. Cuánta pasa lo deciden el voltaje que empuja y la resistencia que frena.`,
objetivos:['Usar la ley de Ohm y la potencia.','Calcular la resistencia de un cable.','Resolver circuitos con las leyes de Kirchhoff.','Analizar la carga de un condensador.'],
requiere:['F11.03','F11.04'],
abre:['F11.06','F11.09','F14.05'],
matematicas:[
{t:'Resistencias en paralelo',p:[
r`Con dos, $R=\frac{R_1R_2}{R_1+R_2}$. Con $6$ y $3$, $\frac{18}{9}=2$. Siempre da **menos** que la menor, porque hay más caminos. Si son iguales, la mitad.`]},
{nivel:'intermedio',t:'Sistemas de ecuaciones',p:[
r`En un circuito con varias mallas salen dos o tres ecuaciones lineales. Se despeja una corriente en la primera y se sustituye en las otras. Un resultado negativo no es un error: significa que esa corriente va al revés de como se dibujó.`]}],
niveles:{
base:[
{t:'Corriente, voltaje y resistencia',p:[
{lista:['La **intensidad** es la carga que pasa por segundo. Se mide en **amperios**, A.','El **voltaje** es el empuje. En **voltios**, V.','La **resistencia** es lo que se opone. En **ohmios**, Ω.']},
{f:r`I=\frac VR`},
'Es como el agua: el voltaje es la presión, la intensidad, el caudal, y la resistencia, lo estrecho del tubo. Un cable largo y fino opone más resistencia que uno corto y grueso.',
'Para que circule corriente hace falta un camino **cerrado**. El interruptor lo abre y lo cierra. Los electrones no se gastan en la bombilla: entran los mismos que salen. Lo que dejan allí es energía.']},
{t:'Potencia y seguridad',p:[
{f:r`P=V\,I`},
r`En un enchufe de $230\ud{V}$, un secador de $2000\ud{W}$ toma $8,7\ud{A}$. La energía de la factura se mide en **kilovatios hora**, kWh: un kilovatio durante una hora, $3,6$ millones de julios.`,
'En casa, los aparatos van en **paralelo**: cada uno tiene sus 230 V y funciona aunque se apaguen los demás. Si se enchufan demasiados, la corriente del cable aumenta, se calienta y puede arder. Los **automáticos** cortan antes. El **diferencial** compara la corriente que va con la que vuelve, y si falta un poco, porque escapa por una persona, corta en centésimas de segundo.',
{nota:'**Cuidado.** Por encima de unos 5 mA los músculos se contraen y puede que no se consiga soltar el cable. Con menos de 100 mA a través del pecho el corazón puede fallar. La piel mojada opone mucha menos resistencia. Nunca experimentes con un enchufe.'}]}],
intermedio:[
{t:'La resistencia de un cable',p:[
{f:r`R=\varrho\,\frac LA\qquad\qquad\varrho=\varrho_0\left[1+\alpha\,(T-T_0)\right]`},
r`La **resistividad** $\varrho$ es propia del material, y va de $10^{-8}\ud{\Omega\,m}$ en los metales a $10^{15}$ en los aislantes. Pocas magnitudes varían tanto. En un metal crece con la temperatura, un $0,4\ud{\%}$ por grado en el cobre. En un semiconductor baja.`,
r`La potencia que se disipa es $P=I^2R=\frac{V^2}{R}$, el **efecto Joule**. En una línea eléctrica interesa perder poco: a igual potencia, con diez veces más voltaje hay diez veces menos corriente y **cien** veces menos pérdidas. De ahí la alta tensión.`]},
{t:'Las leyes de Kirchhoff',p:[
{lista:['**Nudos**: la corriente que entra es la que sale. Conservación de la carga.','**Mallas**: al dar una vuelta completa, las subidas y bajadas de voltaje suman cero. Conservación de la energía.']},
r`En **serie**, $R=R_1+R_2$, con la misma corriente. En **paralelo**, $\frac1R=\frac{1}{R_1}+\frac{1}{R_2}$, con el mismo voltaje.`,
{figura:esquema({alto:230,titulo:'Circuito con una pila, una resistencia en serie y dos en paralelo',piezas:[
['linea',80,40,80,90,{color:'var(--tinta)'}],['linea',80,140,80,200,{color:'var(--tinta)'}],['linea',62,90,98,90,{color:'var(--tinta)',grosor:3}],['linea',70,140,90,140,{color:'var(--tinta)',grosor:6}],['linea',80,90,80,90,{}],
['linea',80,40,170,40,{color:'var(--tinta)'}],['trazo','M170 28H250V52H170Z',{color:'var(--c1)',relleno:'var(--c1)'}],['linea',250,40,460,40,{color:'var(--tinta)'}],
['linea',340,40,340,85,{color:'var(--tinta)'}],['trazo','M328 85H352V155H328Z',{color:'var(--c2)',relleno:'var(--c2)'}],['linea',340,155,340,200,{color:'var(--tinta)'}],
['linea',460,40,460,85,{color:'var(--tinta)'}],['trazo','M448 85H472V155H448Z',{color:'var(--c2)',relleno:'var(--c2)'}],['linea',460,155,460,200,{color:'var(--tinta)'}],['linea',80,200,460,200,{color:'var(--tinta)'}],
['circulo',340,40,4,{color:'var(--tinta)',relleno:'var(--tinta)'}],['circulo',340,200,4,{color:'var(--tinta)',relleno:'var(--tinta)'}],
['texto',36,120,'12 V'],['texto',210,74,'2 Ω'],['texto',300,125,'6 Ω'],['texto',500,125,'3 Ω']]}),pie:'Las de 6 y 3 Ω equivalen a una de 2 Ω. La pila ve 4 Ω y da 3 A. Por la de 3 Ω pasan 2 A y por la de 6 Ω, 1 A.'},
r`Una pila real tiene una **resistencia interna** $r$, y su voltaje baja al pedirle corriente: $V=\mathcal E-Ir$. Por eso las luces de un coche se atenúan al arrancar.`]}],
carrera:[
{t:'La ley de Ohm en cada punto',p:[
r`La **densidad de corriente** $\vec J$ es la corriente por unidad de área. Con $n$ portadores por volumen, de carga $q$ y velocidad media $\vec v_d$,`,
{f:r`\vec J=nq\,\vec v_d=\sigma\vec E\qquad\qquad\nabla\cdot\vec J=-\frac{\partial\varrho}{\partial t}`},
r`$\sigma=\frac1\varrho$ es la **conductividad**, y la segunda ecuación, la conservación local de la carga. En el **modelo de Drude**, los electrones aceleran entre choques, separados un tiempo medio $\tau$: $v_d=\frac{eE\tau}{m}$ y`,
{f:r`\sigma=\frac{ne^2\tau}{m}`},
r`En el cobre, $\tau=2,5\cdot10^{-14}\ud{s}$. La velocidad de deriva es de décimas de milímetro por segundo, aunque cada electrón se mueve a más de $1000\ud{km/s}$ en todas direcciones. Drude acierta con la ley de Ohm, pero falla en la capacidad calorífica y en la dependencia con la temperatura. Hace falta la mecánica cuántica ([[F14.05]]): los electrones no chocan con los átomos quietos, sino con sus vibraciones y con los defectos.`,
r`No todo cumple la ley de Ohm. Un diodo deja pasar en un solo sentido, y una bombilla de filamento tiene diez veces más resistencia encendida que apagada.`]},
{t:'Cargar un condensador',p:[
r`Una pila $\mathcal E$, una resistencia $R$ y un condensador $C$. La malla da $\mathcal E=R\frac{\dd q}{\dd t}+\frac qC$, y`,
{f:r`q=C\mathcal E\left(1-e^{-t/\tau}\right)\qquad i=\frac{\mathcal E}{R}\,e^{-t/\tau}\qquad\tau=RC`},
{figura:grafica({x:[0,5],y:[0,1.05],ejeX:'tiempo (en constantes de tiempo)',ejeY:'relativo a su máximo',titulo:'Carga de un condensador a través de una resistencia',series:[{f:t=>1-Math.exp(-t),nombre:'voltaje del condensador'},{f:t=>Math.exp(-t),nombre:'corriente'}],marcas:[{x:1,y:.632,texto:'63 %'}]}),pie:'Tras una constante de tiempo se ha cargado un 63 %. Tras cinco, más de un 99 %.'},
r`Con $1\ud{M\Omega}$ y $1\ud{\mu F}$, un segundo. Es el reloj de los temporizadores, de los intermitentes y, con otra apariencia, de las neuronas. También es lo que limita la rapidez de un chip: cada cable tiene su $R$ y su $C$.`]},
{t:'Teoremas útiles',p:[
r`Cualquier red de fuentes y resistencias, vista desde dos terminales, equivale a **una** fuente $V_{\text{Th}}$ en serie con **una** resistencia $R_{\text{Th}}$: el teorema de **Thévenin**. La potencia que se entrega a una carga $R$ es máxima cuando $R=R_{\text{Th}}$, y entonces la mitad se pierde dentro. Conviene en una antena, y sería ruinoso en una central. El **puente de Wheatstone** compara resistencias por anulación: en equilibrio $\frac{R_1}{R_2}=\frac{R_3}{R_4}$ y no pasa corriente por el centro, sin que importe la pila. Lo usan las básculas digitales.`]}]},
formulas:[
{n:'Ley de Ohm',f:r`V=I\,R`,d:'Materiales óhmicos, a temperatura fija.'},
{n:'Potencia',f:r`P=VI=I^2R=\frac{V^2}{R}`,d:'La primera vale siempre. Las otras, en una resistencia.'},
{n:'Resistencia de un cable',f:r`R=\varrho\,\frac LA`,d:r`$\varrho$, resistividad, en $\Omega\,\mathrm m$.`},
{n:'Conductividad de Drude',f:r`\sigma=\frac{ne^2\tau}{m}`,d:r`$n$, electrones por unidad de volumen. $\tau$, tiempo entre choques.`},
{n:'Constante de tiempo RC',f:r`\tau=RC`,d:r`Carga: $1-e^{-t/\tau}$. Descarga: $e^{-t/\tau}$.`}],
ejemplo:{t:'El cable del secador',p:[
r`Un secador de $2,0\ud{kW}$ se conecta a $230\ud{V}$ con un alargador de cobre de $10\ud{m}$, con dos hilos de $1,0\ud{mm^2}$. ¿Qué corriente pasa? ¿Cuánto se calienta el cable? ¿A qué velocidad avanzan los electrones, con $8,5\cdot10^{28}$ por metro cúbico?`,
{pasos:[
['Corriente',r`$\frac{2000}{230}=8,70\ud{A}$.`],
['Resistencia del cable',r`Son $20\ud{m}$ de hilo: $1,68\cdot10^{-8}\cdot\frac{20}{10^{-6}}=0,336\ud{\Omega}$.`],
['Calor en el cable',r`$8,70^2\cdot0,336=25\ud{W}$.`],
['Voltaje perdido',r`$8,70\cdot0,336=2,9\ud{V}$, un $1,3\ud{\%}$.`],
['Velocidad de los electrones',r`$\frac{I}{neA}=\frac{8,70}{8,5\cdot10^{28}\cdot1,602\cdot10^{-19}\cdot10^{-6}}=0,64\ud{mm/s}$.`]]}],
fin:['Veinticinco vatios repartidos en diez metros no son nada. Con el alargador enrollado en su carrete, el calor no se va y puede fundir el plástico. En la red, además, la corriente es alterna, y los electrones ni siquiera avanzan: oscilan unas micras en su sitio.'],
comprueba:[['2[kW]/(230[V])',8.696,'A'],['1.68e-8[Ω*m]*20[m]/(1[mm^2])',0.336,'Ω'],['(2[kW]/(230[V]))^2*0.336[Ω]',25.4,'W'],['8.696[A]/(8.5e28[1/m^3]*1.602e-19[C]*1[mm^2])',0.6386,'mm/s'],['9.109e-31[kg]/(8.5e28[1/m^3]*(1.602e-19[C])^2*1.68e-8[Ω*m])/1e-14',2.486,'s'],['12[V]/(2[Ω]+6[Ω]*3/(6+3))',3,'A']]},
ejercicios:[
{nivel:'base',p:'Una resistencia de 46 Ω se conecta a 230 V. ¿Qué corriente pasa?',calc:'230[V]/(46[Ω])',r:5,u:'A',pista:r`$I=\frac VR$.`,sol:r`$\frac{230}{46}=5\ud{A}$.`},
{nivel:'base',p:'Un horno de 1,5 kW funciona 40 minutos. ¿Cuántos kilovatios hora gasta?',calc:'1.5*40/60',r:1,u:'',pista:'Pasa los minutos a horas.',sol:r`$1,5\cdot\frac{40}{60}=1\ud{kWh}$.`},
{nivel:'intermedio',p:'Dos resistencias de 12 y 6 Ω en paralelo se conectan en serie con otra de 5 Ω a una pila de 18 V. ¿Qué corriente da la pila?',calc:'18[V]/(5[Ω]+4[Ω])',r:2,u:'A',pista:'Primero el paralelo.',sol:r`$\frac{12\cdot6}{18}=4\ud{\Omega}$. Total, $9$. $\frac{18}{9}=2\ud{A}$.`},
{nivel:'intermedio',p:'Una pila de 1,5 V baja a 1,2 V al dar 0,6 A. ¿Cuál es su resistencia interna?',calc:'(1.5[V]-1.2[V])/(0.6[A])',r:0.5,u:'Ω',pista:r`$V=\mathcal E-Ir$.`,sol:r`$\frac{0,3}{0,6}=0,5\ud{\Omega}$.`},
{nivel:'carrera',p:'Un condensador de 47 μF se descarga a través de 100 kΩ. ¿Cuánto tarda en quedarse con el 10 % del voltaje?',calc:'47[μF]*100[kΩ]*ln(10)',r:10.8,u:'s',pista:r`$t=\tau\ln10$.`,sol:r`$\tau=4,7\ud{s}$. $4,7\cdot2,303=10,8\ud{s}$.`},
{nivel:'carrera',p:'El filamento de una bombilla de wolframio tiene 80 Ω a 20 °C y 960 Ω encendido. Con α = 0,0045 por grado, ¿a cuántos grados Celsius está?',calc:'20+(960/80-1)/0.0045',r:2464,u:'',pista:r`Despeja $T$ en $R=R_0[1+\alpha(T-T_0)]$.`,sol:r`$20+\frac{12-1}{0,0045}=2464$ grados. La recta no es exacta tan lejos, pero acierta en el orden.`}],
errores:[
['Pensar que la corriente se gasta en la bombilla','Entra la misma que sale. Se gasta energía, no carga.'],
['Creer que una pila da siempre la misma corriente','Da casi el mismo voltaje. La corriente depende de lo que se conecte.'],
['Suponer que más resistencia calienta más','Conectada a un voltaje fijo, calienta más la de menor resistencia.']],
test:[
['base','¿Qué mide el amperio?',['La carga que pasa por segundo','La energía de cada carga','La oposición al paso'],0,'Un culombio por segundo.'],
['base','¿Por qué se conectan en paralelo los aparatos de una casa?',['Para gastar menos','Para que haya menos corriente en total','Para que todos tengan 230 V'],2,'Y funcionan por separado.'],
['base','¿Qué detecta un diferencial?',['Que hay demasiados aparatos','Que vuelve menos corriente de la que va','Que el voltaje es alto'],1,'La que falta se escapa por otro sitio.'],
['intermedio','Doblas el diámetro de un cable. ¿Qué le ocurre a su resistencia?',['Se reduce a la mitad','Se duplica','Se reduce a la cuarta parte'],2,'El área es cuatro veces mayor.'],
['intermedio','¿Por qué se transporta la electricidad en alta tensión?',['Se pierde menos en los cables','Viaja más rápido','Los cables pesan menos por metro'],0,r`Menos corriente, y las pérdidas van con $I^2$.`],
['intermedio','¿Qué expresa la ley de las mallas?',['La conservación de la carga','La conservación de la energía','La ley de Ohm'],1,'El potencial al volver es el mismo.'],
['carrera','¿A qué velocidad avanzan los electrones en un cable de casa?',['Casi a la de la luz','A unos 1000 km/s','A menos de un milímetro por segundo'],2,'Lo rápido es la señal.'],
['carrera','¿Cuándo recibe una carga la máxima potencia de una fuente?',['Cuando su resistencia iguala a la interna','Cuando su resistencia es muy pequeña','Cuando su resistencia es muy grande'],0,'Y se pierde otro tanto dentro.'],
['carrera',r`Tras un tiempo $RC$, ¿cuánto se ha cargado un condensador?`,['La mitad','El 63 %','Por completo'],1,r`$1-e^{-1}$.`]],
resumen:[r`$V=IR$ y $P=VI$.`,r`La resistencia de un cable es $\varrho\frac LA$.`,'Kirchhoff: en un nudo se conserva la carga y en una malla, la energía.',r`Un condensador se carga con una constante de tiempo $RC$.`],
fuentes:[['OpenStax · Física universitaria, 9.3 Resistividad y resistencia',OS+'9-3-resistividad-y-resistencia'],['OpenStax · Física universitaria, 10.3 Reglas de Kirchhoff',OS+'10-3-reglas-de-kirchhoff'],['OpenStax · Física universitaria, 10.5 Circuitos RC',OS+'10-5-circuitos-rc'],['OpenStax · Física universitaria, 10.6 Cableado doméstico y seguridad eléctrica',OS+'10-6-cableado-domestico-y-seguridad-electrica']]
})

ampliar('F11.06',{
minutos:50,
pregunta:'¿Qué enciende las auroras boreales, y por qué solo cerca de los polos?',
clave:r`El Sol lanza partículas cargadas. El campo magnético de la Tierra las **desvía**, porque empuja a las cargas en movimiento siempre de lado. No pueden cruzar las líneas del campo, pero sí deslizarse a lo largo de ellas, y esas líneas bajan al suelo en los polos. Allí chocan con el aire y lo hacen brillar.`,
objetivos:['Calcular la fuerza de Lorentz con su dirección.','Analizar el movimiento circular de una carga.','Hallar la fuerza sobre un cable y el momento sobre una espira.','Explicar el efecto Hall.'],
requiere:['F11.02','F02.09','F11.05'],
abre:['F11.07','F11.08','F15.08'],
matematicas:[
{t:'Producto vectorial y regla de la mano derecha',p:[
r`$\vec v\times\vec B$ es un vector **perpendicular** a los dos, de módulo $vB\sen\theta$. Con la mano derecha: el índice en $\vec v$, el corazón en $\vec B$, y el pulgar da el resultado. Si la carga es negativa, al revés. Un punto $\odot$ indica un vector que sale del papel y un aspa $\otimes$, uno que entra.`]},
{nivel:'carrera',t:'En componentes',p:[
r`Con $\vec B=B\hat z$, $\vec v\times\vec B=(v_yB,-v_xB,0)$. Las ecuaciones $m\dot v_x=qBv_y$ y $m\dot v_y=-qBv_x$ se juntan con $w=v_x+iv_y$: $\dot w=-i\omega w$, y $w=w_0e^{-i\omega t}$. Es un giro.`]}],
niveles:{
base:[
{t:'Imanes y brújulas',p:[
'Un imán tiene dos polos, norte y sur. Los iguales se repelen y los distintos se atraen. Si lo partes, no obtienes un polo suelto, sino dos imanes más pequeños. Nadie ha encontrado nunca un polo aislado.',
'Alrededor hay un **campo magnético**, $B$, que se mide en **teslas**, T. Se ve con limaduras de hierro. La Tierra es un gran imán, y una brújula se alinea con él.',
{tabla:{cab:['Dónde','Campo'],filas:[['La Tierra','0,00005 T'],['Un imán de nevera','0,005 T'],['Un buen imán de neodimio','alrededor de 1 T'],['Una resonancia de hospital','de 1,5 a 3 T'],['El mayor campo continuo de un laboratorio','45 T']]}}]},
{t:'Una fuerza de lado',p:[
'Un imán no hace nada a una carga **quieta**. A una que se mueve la empuja, y siempre de lado: ni hacia el imán ni en el sentido de la marcha. Como nunca empuja a favor ni en contra, no la acelera ni la frena. Solo la hace **girar**.',
{figura:esquema({alto:260,titulo:'Una carga positiva gira en un campo magnético que entra en el papel',piezas:[
...Array.from({length:24},(_,i)=>['texto',70+(i%6)*84,45+Math.floor(i/6)*62,'×',{color:'var(--gris)'}]),
['circulo',280,130,85,{color:'var(--c1)'}],['circulo',280,215,9,{color:'var(--c2)',relleno:'var(--c2)'}],['flecha',280,215,370,215,'v',{color:'var(--c2)'}],['flecha',280,206,280,150,'F',{color:'var(--c3)'}]]}),pie:'El campo entra en el papel. La fuerza apunta siempre al centro, y la carga da vueltas.'},
'Un cable con corriente son muchas cargas en movimiento, así que un imán también lo empuja. Es lo que hace girar un **motor eléctrico**: el del ventilador, el de la lavadora y el de un coche eléctrico. Un altavoz usa lo mismo para mover su membrana.']}],
intermedio:[
{t:'La fuerza de Lorentz',p:[
{f:r`\vec F=q\left(\vec E+\vec v\times\vec B\right)`},
r`La parte magnética, $qvB\sen\theta$, es perpendicular a la velocidad y no hace trabajo. Si $\vec v\perp\vec B$, el movimiento es circular:`,
{f:r`qvB=\frac{mv^2}{r}\quad\Rightarrow\quad r=\frac{mv}{qB}\qquad\qquad f=\frac{qB}{2\pi m}`},
r`La frecuencia **no depende de la velocidad**: las rápidas hacen círculos mayores en el mismo tiempo. Si hay una componente a lo largo del campo, la trayectoria es una **hélice**.`,
{lista:['Un **ciclotrón** aprovecha esa frecuencia fija para acelerar iones en cada media vuelta. En los hospitales fabrican los isótopos de las PET.','Un **espectrómetro de masas** separa iones según el radio de su giro ([[Q11.07]]).','Un **selector de velocidades** cruza $\\vec E$ y $\\vec B$. Solo pasan rectas las cargas con $v=\\frac EB$.']}]},
{t:'Cables y espiras',p:[
r`Sobre un cable recto de longitud $L$ con corriente $I$,`,
{f:r`\vec F=I\,\vec L\times\vec B`},
r`Una espira de área $A$ se comporta como un pequeño imán, con un **momento magnético** $m=NIA$ perpendicular a ella. En un campo uniforme la fuerza neta es cero, pero gira: $\tau=mB\sen\theta$. Un motor invierte la corriente cada media vuelta para que el giro no se pare.`]}],
carrera:[
{t:'Derivas',p:[
r`Con $\vec E$ y $\vec B$ perpendiculares, la carga no se va en la dirección de $\vec E$. Gira y a la vez se desplaza con velocidad`,
{f:r`\vec v_d=\frac{\vec E\times\vec B}{B^2}`},
r`de lado, y **la misma** para electrones y protones, sin que importen la carga ni la masa. Se entiende al cambiar a un sistema que se mueve con $\vec v_d$, en el que el campo eléctrico desaparece. En un campo que se intensifica, las partículas giran cada vez más apretadas y acaban rebotando, como en un **espejo**. Así quedan atrapadas en los cinturones de Van Allen, y así se confina el plasma en los reactores de fusión.`]},
{t:'El efecto Hall',p:[
r`Por una lámina de grosor $d$ circula una corriente $I$, con un campo $B$ perpendicular. Los portadores se desvían a un lado, y se acumulan hasta que el campo eléctrico que crean los compensa. Aparece un voltaje transversal`,
{f:r`V_H=\frac{IB}{nqd}`},
r`Su **signo** es el de los portadores. En el cobre son negativos. En algunos materiales salen positivos: la corriente la llevan los **huecos** que dejan los electrones ([[F14.07]]). Con ella se mide la densidad de portadores, y es la base de los sensores de campo que hay en los móviles y en las ruedas de los coches.`,
r`A muy baja temperatura y con campos intensos, en capas de dos dimensiones, la resistencia Hall va a escalones exactos, $\frac{h}{ne^2}$ con $n$ entero. $\frac{h}{e^2}=25\,812,807\ud{\Omega}$, y con ese efecto cuántico se define hoy el ohmio en los laboratorios.`]},
{t:'Energía de un dipolo',p:[
r`El momento que orienta la espira viene de una energía $U=-\vec m\cdot\vec B$. En un campo que varía hay además una fuerza, $\vec F=\nabla(\vec m\cdot\vec B)$. Con ella, Stern y Gerlach separaron en $1922$ un haz de átomos de plata en **dos**, y no en una mancha continua: el momento magnético está cuantizado ([[F13.08]]).`,
r`La fuerza magnética no hace trabajo, y sin embargo un electroimán levanta un coche. La energía la pone la fuente que mantiene la corriente. El campo solo la redirige.`]}]},
formulas:[
{n:'Fuerza de Lorentz',f:r`\vec F=q\left(\vec E+\vec v\times\vec B\right)`,d:'La parte magnética es perpendicular a la velocidad.'},
{n:'Radio de giro',f:r`r=\frac{mv}{qB}`,d:'Velocidad perpendicular al campo.'},
{n:'Frecuencia de ciclotrón',f:r`f=\frac{qB}{2\pi m}`,d:'No depende de la velocidad, mientras sea mucho menor que la de la luz.'},
{n:'Fuerza sobre un cable',f:r`F=ILB\sen\theta`,d:r`$\theta$, ángulo entre la corriente y el campo.`},
{n:'Momento sobre una espira',f:r`\tau=NIAB\sen\theta`,d:r`Momento magnético, $m=NIA$.`},
{n:'Voltaje Hall',f:r`V_H=\frac{IB}{nqd}`,d:r`$d$, grosor en la dirección del campo.`}],
ejemplo:{t:'Un protón en un ciclotrón',p:[
r`Un ciclotrón médico tiene $B=1,5\ud{T}$ y un radio máximo de $40\ud{cm}$. ¿Con qué frecuencia giran los protones? ¿Con qué velocidad y energía salen? ¿Qué radio tendría en el campo de la Tierra, $50\ud{\mu T}$, un protón del viento solar a $400\ud{km/s}$?`,
{pasos:[
['Frecuencia',r`$\frac{1,602\cdot10^{-19}\cdot1,5}{2\pi\cdot1,673\cdot10^{-27}}=22,9\ud{MHz}$.`],
['Velocidad de salida',r`$v=\frac{qBr}{m}=5,75\cdot10^7\ud{m/s}$, el $19\ud{\%}$ de la luz.`],
['Energía',r`$\tfrac12mv^2=2,76\cdot10^{-12}\ud{J}=17,2\ud{MeV}$.`],
['Protón del viento solar',r`$\frac{1,673\cdot10^{-27}\cdot4\cdot10^5}{1,602\cdot10^{-19}\cdot5\cdot10^{-5}}=84\ud{m}$.`]]}],
fin:['Ochenta metros no es nada frente a la Tierra. Por eso las partículas quedan atadas a las líneas del campo y solo bajan por los polos. A energías mayores, la masa relativista crece y el ciclotrón pierde el paso: hay que ajustar la frecuencia, y así nace el sincrotrón.'],
comprueba:[['1.602e-19[C]*1.5[T]/(2*pi*1.673e-27[kg])',22.86,'MHz'],['1.602e-19[C]*1.5[T]*40[cm]/(1.673e-27[kg])',57450,'km/s'],['(1.602e-19[C]*1.5[T]*40[cm])^2/(2*1.673e-27[kg])',17.23,'MeV'],['1.673e-27[kg]*400[km/s]/(1.602e-19[C]*50[μT])',83.5,'m'],['6.62607e-34/(1.602177e-19)^2',25812.8,'']]},
ejercicios:[
{nivel:'base',p:'Un cable de 50 cm lleva 4 A, perpendicular a un campo de 0,2 T. ¿Qué fuerza sufre?',calc:'4[A]*50[cm]*0.2[T]',r:0.4,u:'N',pista:r`$F=ILB$.`,sol:r`$4\cdot0,50\cdot0,2=0,4\ud{N}$.`},
{nivel:'base',p:'Una carga da una vuelta de 6 cm de radio en un campo. Si va el triple de rápido, ¿qué radio tiene?',calc:'3*6[cm]',r:18,u:'cm',pista:'El radio es proporcional a la velocidad.',sol:r`$3\cdot6=18\ud{cm}$. Tarda lo mismo en dar la vuelta.`},
{nivel:'intermedio',p:'Un electrón entra a 2·10⁷ m/s, perpendicular a un campo de 3 mT. ¿Cuál es el radio de su trayectoria? En centímetros.',calc:'9.109e-31[kg]*2e7[m/s]/(1.602e-19[C]*3[mT])',r:3.79,u:'cm',pista:r`$r=\frac{mv}{qB}$.`,sol:r`$\frac{9,109\cdot10^{-31}\cdot2\cdot10^7}{1,602\cdot10^{-19}\cdot0,003}=0,0379\ud{m}=3,79\ud{cm}$.`},
{nivel:'intermedio',p:'Un selector de velocidades tiene E = 60 kV/m y B = 0,15 T. ¿Qué velocidad pasa recta? En km/s.',calc:'60[kV/m]/(0.15[T])',r:400,u:'km/s',pista:r`$v=\frac EB$.`,sol:r`$\frac{60\,000}{0,15}=4\cdot10^5\ud{m/s}=400\ud{km/s}$.`},
{nivel:'carrera',p:'Una cinta de cobre de 0,1 mm de grosor, con 8,5·10²⁸ electrones por m³, lleva 20 A en un campo de 1,5 T. ¿Qué voltaje Hall aparece, en microvoltios?',calc:'20[A]*1.5[T]/(8.5e28[1/m^3]*1.602e-19[C]*0.1[mm])',r:22,u:'μV',pista:r`$\frac{IB}{nqd}$.`,sol:r`$\frac{20\cdot1,5}{8,5\cdot10^{28}\cdot1,602\cdot10^{-19}\cdot10^{-4}}=2,20\cdot10^{-5}\ud{V}=22,0\ud{\mu V}$. Por eso los sensores usan semiconductores, con muchos menos portadores.`},
{nivel:'carrera',p:'Una bobina de 100 vueltas y 20 cm² lleva 0,5 A en un campo de 0,3 T. ¿Cuál es el momento máximo, en mN·m?',calc:'100*0.5[A]*20[cm^2]*0.3[T]',r:30,u:'mN*m',pista:r`$NIAB$.`,sol:r`$100\cdot0,5\cdot0,002\cdot0,3=0,030\ud{N\,m}=30\ud{mN\,m}$.`}],
errores:[
['Creer que un imán atrae a cualquier carga','A una quieta no le hace nada. Y a una en movimiento la empuja de lado.'],
['Pensar que el campo magnético acelera partículas','Cambia su dirección, no su energía. En los aceleradores, la energía la da un campo eléctrico.'],
['Olvidar el signo del electrón en la regla de la mano','La fuerza va en sentido contrario al que da la mano derecha.']],
test:[
['base','Partes un imán por la mitad. ¿Qué tienes?',['Un polo norte y un polo sur sueltos','Dos trozos sin imantar','Dos imanes'],2,'Nadie ha visto un polo aislado.'],
['base','¿Qué le hace un campo magnético a una carga quieta?',['Nada','La atrae','La hace girar'],0,'La fuerza es proporcional a la velocidad.'],
['base','¿Por qué se ven las auroras cerca de los polos?',['Hace más frío','Las líneas del campo bajan allí al suelo','Están más cerca del Sol'],1,'Las partículas las siguen.'],
['intermedio','Una partícula gira en un campo. Si va el doble de rápido, ¿cuánto tarda en dar una vuelta?',['La mitad','El doble','Lo mismo'],2,'El círculo también es el doble.'],
['intermedio','¿Qué trabajo hace la fuerza magnética sobre una carga?',['Ninguno','Uno positivo','Depende del signo de la carga'],0,'Es perpendicular a la velocidad.'],
['intermedio','¿Cómo se consigue que un motor siga girando?',['Aumentando el campo','Invirtiendo la corriente cada media vuelta','Enfriando la bobina'],1,'Si no, se quedaría alineado.'],
['carrera','¿Qué revela el signo del voltaje Hall?',['El sentido del campo','El signo de los portadores','La temperatura'],1,'Puede salir positivo, si conducen los huecos.'],
['carrera','En campos cruzados, ¿hacia dónde derivan un electrón y un protón?',['En sentidos opuestos','A lo largo del campo eléctrico','En el mismo sentido'],2,'La velocidad no depende de la carga ni de la masa.'],
['carrera','¿Qué mostró el experimento de Stern y Gerlach?',['Que el momento magnético toma valores separados','Que los átomos de plata tienen carga','Que el campo magnético hace trabajo'],0,'Dos manchas en lugar de una franja.']],
resumen:[r`$\vec F=q(\vec E+\vec v\times\vec B)$. La parte magnética no hace trabajo.`,r`Una carga gira con radio $\frac{mv}{qB}$, y siempre con la misma frecuencia.`,r`Un cable sufre una fuerza $ILB$, y una espira, un momento que la orienta.`,'El voltaje Hall da el signo y la densidad de los portadores.'],
fuentes:[['OpenStax · Física universitaria, 11.3 Movimiento de una partícula cargada en un campo magnético',OS+'11-3-movimiento-de-una-particula-cargada-en-un-campo-magnetico'],['OpenStax · Física universitaria, 11.6 El efecto Hall',OS+'11-6-el-efecto-hall'],['OpenStax · Física universitaria, 11.4 Fuerza magnética sobre un conductor portador de corriente',OS+'11-4-fuerza-magnetica-sobre-un-conductor-portador-de-corriente'],['Wikipedia · Fuerza de Lorentz',wiki('Fuerza_de_Lorentz')]]
})

ampliar('F11.07',{
minutos:50,
pregunta:'¿Cómo se fabrica un imán que se enciende y se apaga?',
clave:r`Enrollando un cable y haciendo pasar corriente. **Toda corriente crea un campo magnético** a su alrededor. En una bobina los campos de todas las vueltas se suman en el centro. La ley de Ampère relaciona la corriente con el campo que la rodea, igual que la de Gauss relacionaba la carga con el campo eléctrico.`,
objetivos:['Hallar la dirección del campo de una corriente.','Calcular el campo de hilos, espiras y bobinas.','Aplicar la ley de Ampère con simetría.','Usar la ley de Biot-Savart.'],
requiere:['F11.06'],
abre:['F11.08','F11.10','F11.11'],
matematicas:[
{t:'Mano derecha, segunda parte',p:[
r`Con el pulgar en el sentido de la corriente, los dedos se curvan como las líneas del campo. En una bobina se hace al revés: los dedos siguen la corriente y el pulgar señala el **polo norte**.`]},
{nivel:'intermedio',t:'Circulación',p:[
r`La **circulación** $\oint\vec B\cdot\dd\vec l$ suma, a lo largo de una curva cerrada, la parte del campo que va en la dirección de la curva. Si $B$ es constante y paralelo a una circunferencia de radio $r$, vale $B\cdot2\pi r$. Si es perpendicular, cero.`]}],
niveles:{
base:[
{t:'La brújula de Ørsted',p:[
'En 1820, Hans Christian Ørsted vio que una brújula se desviaba junto a un cable con corriente. Hasta ese día, la electricidad y el magnetismo eran dos cosas distintas. En pocos meses, Ampère ya tenía la ley.',
'Alrededor de un cable recto, el campo da **vueltas**: las líneas son circunferencias. Más corriente, más campo. Más lejos, menos. Junto a un cable de casa de 10 A, a 10 cm, es más o menos la mitad que el de la Tierra.',
{figura:esquema({alto:250,titulo:'Líneas de campo alrededor de un cable que sale del papel',piezas:[
...[32,62,100].map(r=>['circulo',280,125,r,{color:'var(--c1)'}]),['circulo',280,125,9,{color:'var(--c2)',relleno:'var(--c2)'}],
['flecha',381,128,381,108,'',{}],['flecha',343,128,343,108,'',{}],['flecha',179,122,179,142,'',{}],['flecha',217,122,217,142,'',{}],['texto',420,120,'B',{color:'var(--c1)'}],['texto',280,20,'corriente hacia ti',{}]]}),pie:'Con la corriente hacia ti, el campo gira en sentido contrario a las agujas del reloj.'}]},
{t:'Bobinas y electroimanes',p:[
'Si el cable se enrolla, el campo de cada vuelta apunta hacia el mismo lado por dentro, y se suman. Una bobina larga, un **solenoide**, tiene por dentro un campo casi uniforme y por fuera se parece a un imán de barra. Con hierro en el interior, el campo se multiplica por cientos o por miles.',
{lista:['Un timbre, un relé o el cierre eléctrico de un portal: un electroimán mueve una pieza.','Las grúas de los desguaces levantan coches y los sueltan al cortar la corriente.','Una **resonancia magnética** es una bobina de cable superconductor, siempre encendida, a 269 grados bajo cero.']},
'Dos cables paralelos con corriente en el mismo sentido se **atraen**, y en sentidos opuestos se repelen. Al revés de lo que se esperaría por las cargas.']}],
intermedio:[
{t:'Los tres casos útiles',p:[
{tabla:{cab:['Forma','Campo'],filas:[['Hilo recto muy largo, a distancia $r$',r`$\frac{\mu_0I}{2\pi r}$`],['Centro de una espira de radio $R$',r`$\frac{\mu_0I}{2R}$`],['Interior de un solenoide, $n$ vueltas por metro',r`$\mu_0nI$`]]}},
r`$\mu_0=4\pi\cdot10^{-7}\ud{T\,m/A}$ es la **permeabilidad del vacío**. En el solenoide no aparecen ni el radio ni el sitio: el campo es uniforme. Entre dos hilos paralelos, la fuerza por metro es`,
{f:r`\frac FL=\frac{\mu_0I_1I_2}{2\pi d}`},
r`Con un amperio en cada uno y a un metro, $2\cdot10^{-7}\ud{N}$. Hasta $2019$ esa era la definición de amperio. Hoy se fija el valor de la carga $e$.`]},
{t:'La ley de Ampère',p:[
{f:r`\oint\vec B\cdot\dd\vec l=\mu_0\,I_{\text{encerrada}}`},
r`La circulación del campo por cualquier curva cerrada depende solo de la corriente que la atraviesa. Para un hilo, una circunferencia: $B\cdot2\pi r=\mu_0I$. Dentro de un cable grueso de radio $R$ solo cuenta la parte de corriente encerrada, y $B=\frac{\mu_0Ir}{2\pi R^2}$ crece con $r$.`,
{figura:grafica({x:[0,5],y:[0,1.1],ejeX:'distancia al eje (radios del cable)',ejeY:'campo (relativo al de la superficie)',titulo:'Campo magnético de un cable grueso',series:[{f:x=>x<1?x:1/x}],marcas:[{x:1,y:1,texto:'superficie'}]}),pie:'Crece dentro del cable y fuera baja con la distancia. El máximo está en la superficie.'},
r`Un **cable coaxial** lleva la misma corriente de ida por el centro y de vuelta por la malla. Por fuera, la corriente total encerrada es cero, y el campo también. Por eso no molesta a los aparatos vecinos.`]}],
carrera:[
{t:'La ley de Biot-Savart',p:[
r`Cada trocito de corriente aporta`,
{f:r`\dd\vec B=\frac{\mu_0}{4\pi}\,\frac{I\,\dd\vec l\times\hat r}{r^2}`},
r`También baja con el cuadrado, pero apunta de lado. En el eje de una espira, a distancia $z$ del centro, las componentes laterales se anulan y queda`,
{f:r`B=\frac{\mu_0IR^2}{2\,(R^2+z^2)^{3/2}}`},
r`Lejos, $B\approx\frac{\mu_0}{4\pi}\frac{2m}{z^3}$, con $m=I\pi R^2$: el campo de un **dipolo**, igual que el eléctrico. Dos espiras iguales separadas justo un radio, las **bobinas de Helmholtz**, dan en el centro un campo muy uniforme, porque se anulan la primera, la segunda y la tercera derivada.`]},
{t:'Las leyes locales y el potencial vector',p:[
r`En forma diferencial, para corrientes estacionarias,`,
{f:r`\nabla\times\vec B=\mu_0\vec J\qquad\qquad\nabla\cdot\vec B=0`},
r`La segunda dice que no hay polos magnéticos aislados: las líneas no empiezan ni acaban. Permite escribir $\vec B=\nabla\times\vec A$. El **potencial vector** $\vec A$ cumple $\nabla^2\vec A=-\mu_0\vec J$, tres ecuaciones de Poisson como la del potencial eléctrico. Se puede añadir a $\vec A$ el gradiente de cualquier función sin que cambie nada: es la libertad de **gauge**, sobre la que se construye toda la física de partículas. En cuántica, un electrón nota $\vec A$ aunque pase por donde $\vec B=0$. Es el efecto **Aharonov-Bohm**.`]},
{t:'El magnetismo es relatividad',p:[
r`Una carga se mueve paralela a un hilo con corriente. En nuestro sistema, el hilo es neutro y la fuerza es magnética. En el de la carga, está quieta y no puede haber fuerza magnética. Pero las distancias entre los electrones y entre los iones del hilo se contraen de forma distinta, el hilo aparece **cargado** y hay una fuerza eléctrica. El resultado es el mismo. El factor es $\frac{v^2}{c^2}$, minúsculo, y se nota solo porque el número de electrones es descomunal ([[F12.07]]).`]}]},
formulas:[
{n:'Hilo recto',f:r`B=\frac{\mu_0I}{2\pi r}`,d:r`$\mu_0=4\pi\cdot10^{-7}\ud{T\,m/A}$. Líneas circulares.`},
{n:'Solenoide',f:r`B=\mu_0nI`,d:r`$n$, vueltas por metro. Lejos de los extremos.`},
{n:'Ley de Ampère',f:r`\oint\vec B\cdot\dd\vec l=\mu_0I`,d:'Corrientes estacionarias. Maxwell le añadió un término.'},
{n:'Ley de Biot-Savart',f:r`\dd\vec B=\frac{\mu_0}{4\pi}\frac{I\,\dd\vec l\times\hat r}{r^2}`,d:'Se integra a lo largo del cable.'},
{n:'Fuerza entre hilos',f:r`\frac FL=\frac{\mu_0I_1I_2}{2\pi d}`,d:'Atracción si van en el mismo sentido.'}],
ejemplo:{t:'El imán de una resonancia',p:[
r`Una resonancia de $3,0\ud{T}$ usa un solenoide de $1,7\ud{m}$ con cable superconductor que lleva $500\ud{A}$. ¿Cuántas vueltas necesita? ¿Cuánto cable, si el diámetro es de $90\ud{cm}$? ¿Cuánta energía guarda el campo? ¿Qué campo hay a $5\ud{cm}$ de un cable de cobre con la misma corriente?`,
{pasos:[
['Vueltas por metro',r`$n=\frac{B}{\mu_0I}=\frac{3,0}{4\pi\cdot10^{-7}\cdot500}=4775$.`],
['Total',r`$4775\cdot1,7=8100$ vueltas.`],
['Cable',r`$8117\cdot\pi\cdot0,90\approx23\ud{km}$.`],
['Energía',r`La densidad es $\frac{B^2}{2\mu_0}=3,6\ud{MJ/m^3}$. En $1,08\ud{m^3}$, $3,9\ud{MJ}$, como $0,9\ud{kg}$ de TNT.`],
['Junto al cable',r`$\frac{4\pi\cdot10^{-7}\cdot500}{2\pi\cdot0,05}=2,0\ud{mT}$.`]]}],
fin:['El solenoide es corto y grueso, y en la realidad hacen falta más vueltas y bobinas extra para que el campo sea uniforme. Si el cable deja de ser superconductor, toda esa energía se vuelve calor y evapora el helio en segundos. Se llama quench, y la sala tiene una chimenea para eso.'],
comprueba:[['3[T]/(4e-7*pi*1[T*m/A]*500[A])',4775,'1/m'],['3/(4e-7*pi*500)*1.7*pi*0.9*1[m]',22.95,'km'],['(3[T])^2/(8e-7*pi*1[T*m/A])*pi*(0.45[m])^2*1.7[m]',3.87,'MJ'],['4e-7*pi*1[T*m/A]*500[A]/(2*pi*5[cm])',2,'mT'],['4e-7*1[T*m/A]*10[A]/(2*10[cm])',20,'μT']]},
ejercicios:[
{nivel:'base',p:'A 4 cm de un cable el campo es de 30 μT. ¿Cuánto vale a 12 cm?',calc:'30[μT]*4/12',r:10,u:'μT',pista:'Baja con la distancia, no con su cuadrado.',sol:r`$30\cdot\frac{4}{12}=10\ud{\mu T}$.`},
{nivel:'base',p:'Una bobina de 400 vueltas mide 20 cm. ¿Cuántas vueltas tiene por metro?',calc:'400/0.2',r:2000,u:'',pista:'Divide entre la longitud en metros.',sol:r`$\frac{400}{0,20}=2000$ vueltas por metro.`},
{nivel:'intermedio',p:'¿Qué campo hay dentro de esa bobina, de 2000 vueltas por metro, con 3 A? En militeslas.',calc:'4e-7*pi*1[T*m/A]*2000[1/m]*3[A]',r:7.54,u:'mT',pista:r`$\mu_0nI$.`,sol:r`$4\pi\cdot10^{-7}\cdot2000\cdot3=7,54\cdot10^{-3}\ud{T}=7,54\ud{mT}$.`},
{nivel:'intermedio',p:'Dos cables paralelos a 2 cm llevan 50 A cada uno. ¿Qué fuerza sufre cada metro, en milinewtons?',calc:'2e-7[T*m/A]*50[A]*50[A]*1[m]/(2[cm])',r:25,u:'mN',pista:r`$\frac{\mu_0I_1I_2}{2\pi d}$.`,sol:r`$\frac{2\cdot10^{-7}\cdot2500}{0,02}=0,025\ud{N}=25\ud{mN}$.`},
{nivel:'carrera',p:'Una espira de 10 cm de radio lleva 2 A. ¿Qué campo hay en su eje a 10 cm del centro, en microteslas?',calc:'4e-7*pi*1[T*m/A]*2[A]*(10[cm])^2/(2*(sqrt(2)*10[cm])^3)',r:4.44,u:'μT',pista:r`$\frac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}$.`,sol:r`$\frac{4\pi\cdot10^{-7}\cdot2\cdot0,01}{2\cdot0,02^{3/2}}=4,44\cdot10^{-6}\ud{T}=4,44\ud{\mu T}$, el $35\ud{\%}$ del central.`},
{nivel:'carrera',p:'Un cable macizo de 2 mm de radio lleva 30 A repartidos por igual. ¿Qué campo hay a 1 mm del eje, en militeslas?',calc:'2e-7[T*m/A]*30[A]*1[mm]/(2[mm])^2',r:1.5,u:'mT',pista:r`$\frac{\mu_0Ir}{2\pi R^2}$.`,sol:r`$\frac{2\cdot10^{-7}\cdot30\cdot10^{-3}}{4\cdot10^{-6}}=1,5\cdot10^{-3}\ud{T}=1,5\ud{mT}$.`}],
errores:[
['Dibujar el campo de un cable apuntando hacia él','Lo rodea. Las líneas son circunferencias cerradas.'],
['Creer que una bobina más ancha da más campo','En un solenoide largo solo cuentan la corriente y las vueltas por metro.'],
['Usar la ley de Ampère sin simetría para hallar B','Sigue siendo cierta, pero el campo no se puede sacar de la integral.']],
test:[
['base','¿Qué descubrió Ørsted?',['Que los imanes tienen dos polos','Que la Tierra es un imán','Que una corriente mueve una brújula'],2,'Unió electricidad y magnetismo.'],
['base','Dos cables paralelos llevan corriente en el mismo sentido. ¿Qué hacen?',['Se atraen','Se repelen','Nada'],0,'Al contrario que las cargas del mismo signo.'],
['base','¿Para qué se mete hierro en una bobina?',['Para que pese más','Para multiplicar el campo','Para enfriarla'],1,'El hierro se imanta.'],
['intermedio','¿Cómo cambia el campo de un solenoide largo si doblas su radio?',['Se duplica','Se reduce a la mitad','No cambia'],2,r`$\mu_0nI$.`],
['intermedio','¿Dónde es máximo el campo de un cable grueso?',['En su superficie','En su eje','Lejos de él'],0,'En el eje es cero.'],
['intermedio','¿Por qué no hay campo fuera de un cable coaxial?',['La malla absorbe el campo','La corriente total encerrada es cero','La corriente es muy pequeña'],1,'Ida y vuelta se compensan.'],
['carrera',r`¿Qué significa $\nabla\cdot\vec B=0$?`,['Que no hay campo sin corriente','Que no hay polos magnéticos aislados','Que el campo es conservativo'],1,'Las líneas son cerradas.'],
['carrera','¿Cómo cae lejos el campo de una espira?',[r`Como $\frac{1}{z^3}$`,r`Como $\frac{1}{z^2}$`,r`Como $\frac1z$`],0,'Es un dipolo.'],
['carrera','En el sistema de una carga que va junto a un cable, ¿qué fuerza hay?',['Una magnética','Ninguna','Una eléctrica'],2,'La contracción de longitudes hace que el cable aparezca cargado.']],
resumen:['Toda corriente crea un campo magnético que la rodea.',r`Hilo: $\frac{\mu_0I}{2\pi r}$. Solenoide: $\mu_0nI$.`,r`La circulación de $\vec B$ por una curva cerrada es $\mu_0$ por la corriente que la cruza.`,'No existen polos magnéticos aislados: las líneas de campo son cerradas.'],
fuentes:[['OpenStax · Física universitaria, 12.5 Ley de Ampère',OS+'12-5-ley-de-ampere'],['OpenStax · Física universitaria, 12.6 Solenoides y toroides',OS+'12-6-solenoides-y-toroides'],['OpenStax · Física universitaria, 12.1 La ley de Biot-Savart',OS+'12-1-la-ley-de-biot-savart'],['Wikipedia · Ley de Ampère',wiki('Ley_de_Amp%C3%A8re')]]
})

ampliar('F11.08',{
minutos:55,
pregunta:'¿Cómo calienta una placa de inducción la sartén sin calentarse ella?',
clave:r`Bajo el cristal hay una bobina cuyo campo magnético cambia miles de veces por segundo. Un campo magnético que **cambia** crea un campo eléctrico, y ese mueve corrientes dentro del metal de la sartén, que se calienta sola. Es la **inducción**, y es también como se produce casi toda la electricidad del mundo.`,
objetivos:['Calcular la fuerza electromotriz inducida.','Hallar el sentido con la ley de Lenz.','Explicar generadores y transformadores.','Trabajar con la autoinducción y la energía magnética.'],
requiere:['F11.07','F11.05'],
abre:['F11.09','F11.11'],
matematicas:[
{t:'Ritmo de cambio',p:[
r`Si el flujo pasa de $0,02$ a $0,08\ud{Wb}$ en $0,3\ud{s}$, cambia $\frac{0,06}{0,3}=0,2$ por segundo, y eso son $0,2\ud{V}$. No importa cuánto flujo hay, sino lo **deprisa** que cambia.`]},
{nivel:'intermedio',t:'Derivar un coseno',p:[
r`Si $\Phi=BA\cos\omega t$, entonces $-\frac{\dd\Phi}{\dd t}=BA\omega\sen\omega t$. El voltaje es máximo cuando el flujo vale cero, porque es cuando cambia más deprisa.`]}],
niveles:{
base:[
{t:'El descubrimiento de Faraday',p:[
'En 1831, Michael Faraday quería obtener corriente a partir de un imán. Con el imán quieto dentro de una bobina no pasaba nada. Pero al **meterlo** o **sacarlo**, la aguja se movía. Lo que cuenta es el cambio.',
'El voltaje es mayor si el imán es más fuerte, si se mueve más deprisa o si la bobina tiene más vueltas. Da igual mover el imán o la bobina.',
{lista:['En una **central**, da lo mismo si es eólica, hidráulica, nuclear o de gas: algo hace girar un imán dentro de unas bobinas. La gran excepción son las placas solares.','La **dinamo** de una bici es eso en pequeño.','Un **cargador inalámbrico** y una **tarjeta sin contacto** funcionan igual: una bobina que cambia y otra que lo nota.','La **placa de inducción** solo calienta recipientes de metal, y mejor si se pega un imán.']}]},
{t:'La naturaleza se resiste',p:[
'Deja caer un imán por un tubo de cobre. El cobre no es magnético, y aun así el imán baja despacísimo, como en miel. Al moverse crea corrientes en el tubo, y estas crean un campo que lo frena.',
'Es la **ley de Lenz**: lo inducido siempre se **opone al cambio** que lo produce. Si ayudara, el imán aceleraría solo y se sacaría energía de la nada. La fuerza que hay que hacer para girar una dinamo es la energía que se obtiene. Así frenan muchos trenes y las atracciones de caída libre, sin roce y sin desgaste.']}],
intermedio:[
{t:'La ley de Faraday',p:[
{f:r`\mathcal E=-N\,\frac{\dd\Phi}{\dd t}\qquad\qquad\Phi=BA\cos\theta`},
r`El flujo $\Phi$ se mide en webers, $\mathrm{Wb}=\mathrm{T\,m^2}$. Puede cambiar porque cambia $B$, el área o el ángulo. El signo menos es la ley de Lenz.`,
r`En una **barra** de longitud $L$ que se mueve a velocidad $v$ perpendicular a $B$, $\mathcal E=BLv$. Se ve también con la fuerza de Lorentz, que empuja las cargas hacia un extremo.`,
r`En un **generador**, una bobina gira a velocidad $\omega$ y da una corriente alterna:`,
{f:r`\mathcal E=NBA\,\omega\,\sen\omega t`}]},
{t:'El transformador',p:[
r`Dos bobinas comparten el mismo núcleo de hierro, y por tanto el flujo. El voltaje es proporcional al número de vueltas:`,
{f:r`\frac{V_2}{V_1}=\frac{N_2}{N_1}\qquad\qquad V_1I_1\approx V_2I_2`},
r`Si sube el voltaje, baja la corriente. Los grandes pierden menos del $1\ud{\%}$. Solo funcionan con corriente que cambia, y esa es la razón histórica de que la red sea **alterna**. El núcleo se hace con láminas aisladas entre sí para cortar las **corrientes de Foucault**, que lo calentarían.`]}],
carrera:[
{t:'Dos fenómenos y una ley',p:[
r`Si se mueve el circuito, la fuerza es magnética, $q\vec v\times\vec B$. Si está quieto y cambia el campo, no puede serlo. Hay un **campo eléctrico** nuevo, que no sale de cargas y cuyas líneas son cerradas:`,
{f:r`\oint\vec E\cdot\dd\vec l=-\frac{\dd}{\dd t}\int\vec B\cdot\dd\vec A\qquad\Leftrightarrow\qquad\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}`},
r`Este campo **no es conservativo**, y no se puede describir solo con un potencial: $\vec E=-\nabla V-\frac{\partial\vec A}{\partial t}$. Un voltímetro puede marcar valores distintos entre los mismos dos puntos según por dónde pasen sus cables. Que dos causas tan diferentes den la misma fórmula llamó la atención de Einstein, y con ese ejemplo empieza su artículo de $1905$ sobre la relatividad.`]},
{t:'Autoinducción',p:[
r`Una bobina también se induce a sí misma. Su flujo total es proporcional a su corriente, $N\Phi=LI$, y`,
{f:r`\mathcal E=-L\,\frac{\dd I}{\dd t}\qquad L_{\text{solenoide}}=\mu_0n^2A\ell\qquad U=\tfrac12LI^2`},
r`$L$ es la **inductancia**, en **henrios**, H. Una bobina se opone a los **cambios** de corriente, como la masa a los de velocidad. Al conectarla en serie con una resistencia, la corriente sube como $1-e^{-t/\tau}$ con $\tau=\frac LR$. Si se corta de golpe, $\frac{\dd I}{\dd t}$ es enorme y salta una chispa. Así se enciende la bujía de un motor de gasolina: $12\ud{V}$ producen más de $20\,000$.`,
r`La energía está en el campo, con densidad $u=\frac{B^2}{2\mu_0}$. A un tesla son $0,4\ud{MJ/m^3}$, diez mil veces más que el máximo campo eléctrico que aguanta el aire. Por eso los motores son magnéticos y no electrostáticos.`]},
{t:'Hasta dónde llega el campo',p:[
r`En un conductor, un campo que oscila solo penetra una **profundidad de piel**,`,
{f:r`\delta=\sqrt{\frac{2\varrho}{\mu\omega}}`},
r`En el cobre, $9\ud{mm}$ a $50\ud{Hz}$ y $0,07\ud{mm}$ a $1\ud{MHz}$. A frecuencias altas la corriente va por la superficie, y los cables se hacen con muchos hilos finos. En el hierro, con $\mu$ mucho mayor, $\delta$ es de centésimas de milímetro a la frecuencia de una placa de inducción, unos $25\ud{kHz}$. La corriente se concentra en una capa muy fina, encuentra mucha resistencia y calienta mucho. En una sartén de cobre calentaría unas cincuenta veces menos.`]}]},
formulas:[
{n:'Ley de Faraday',f:r`\mathcal E=-N\,\frac{\dd\Phi}{\dd t}`,d:r`$\Phi=BA\cos\theta$, en webers. El signo es la ley de Lenz.`},
{n:'Barra en movimiento',f:r`\mathcal E=BLv`,d:'Los tres perpendiculares entre sí.'},
{n:'Transformador ideal',f:r`\frac{V_2}{V_1}=\frac{N_2}{N_1}`,d:r`Con $V_1I_1=V_2I_2$.`},
{n:'Autoinducción',f:r`\mathcal E=-L\,\frac{\dd I}{\dd t}`,d:r`Energía, $\tfrac12LI^2$. En un solenoide, $L=\mu_0n^2A\ell$.`},
{n:'Profundidad de piel',f:r`\delta=\sqrt{\frac{2\varrho}{\mu\omega}}`,d:r`$\varrho$, resistividad. $\omega=2\pi f$.`}],
ejemplo:{t:'Un aerogenerador en miniatura',p:[
r`Una bobina de $200$ vueltas y $50\ud{cm^2}$ gira a $600\ud{rpm}$ en un campo de $0,40\ud{T}$. ¿Qué voltaje máximo da? Se conecta a una resistencia de $50\ud{\Omega}$. ¿Qué potencia media entrega y qué momento hay que hacer para mantener el giro?`,
{pasos:[
['Velocidad angular',r`$600\cdot\frac{2\pi}{60}=62,8\ud{rad/s}$.`],
['Voltaje máximo',r`$NBA\omega=200\cdot0,40\cdot0,0050\cdot62,8=25,1\ud{V}$.`],
['Potencia media',r`$\frac{\mathcal E_0^2}{2R}=\frac{25,1^2}{100}=6,3\ud{W}$, porque la media de $\sen^2$ es $\frac12$.`],
['Momento medio',r`$\frac P\omega=\frac{6,3}{62,8}=0,10\ud{N\,m}$.`],
['Sin conectar nada',r`No hay corriente, y no cuesta girarla.`]]}],
fin:['Cuanta más electricidad se pide, más cuesta girar. Lo mismo ocurre en toda la red: cuando millones de personas encienden algo a la vez, las turbinas notan un freno, y las centrales tienen que dar más vapor o más agua en ese mismo instante.'],
comprueba:[['200*0.4[T]*50[cm^2]*600[rpm]',25.13,'V'],['(200*0.4[T]*50[cm^2]*600[rpm])^2/(2*50[Ω])',6.317,'W'],['(200*0.4[T]*50[cm^2])^2*600[rpm]/(2*50[Ω])',0.1005,'N*m'],['sqrt(2*1.68e-8[Ω*m]/(4e-7*pi*1[T*m/A]*2*pi*50[Hz]))',9.23,'mm'],['(1[T])^2/(8e-7*pi*1[T*m/A])',0.398,'MJ/m^3']]},
ejercicios:[
{nivel:'base',p:'El flujo en una espira cambia 0,6 Wb en 0,2 s. ¿Qué voltaje medio se induce?',calc:'0.6[Wb]/(0.2[s])',r:3,u:'V',pista:'Cambio entre tiempo.',sol:r`$\frac{0,6}{0,2}=3\ud{V}$.`},
{nivel:'base',p:'Un cargador baja de 230 a 11,5 V. Si la primera bobina tiene 1000 vueltas, ¿cuántas tiene la segunda?',calc:'1000*11.5/230',r:50,u:'',pista:'El voltaje es proporcional a las vueltas.',sol:r`$1000\cdot\frac{11,5}{230}=50$.`},
{nivel:'intermedio',p:'Un avión de 60 m de envergadura vuela a 900 km/h donde el campo vertical de la Tierra es de 40 μT. ¿Qué voltaje hay entre las puntas de las alas?',calc:'40[μT]*60[m]*900[km/h]',r:0.6,u:'V',pista:r`$BLv$.`,sol:r`$4\cdot10^{-5}\cdot60\cdot250=0,6\ud{V}$.`},
{nivel:'intermedio',p:'Una bobina de 50 vueltas y 20 cm² está en un campo que pasa de 0,3 T a cero en 10 ms. ¿Qué voltaje medio se induce?',calc:'50*20[cm^2]*0.3[T]/(10[ms])',r:3,u:'V',pista:r`$N\frac{\Delta B\,A}{\Delta t}$.`,sol:r`$\frac{50\cdot0,002\cdot0,3}{0,01}=3\ud{V}$.`},
{nivel:'carrera',p:'¿Qué inductancia tiene un solenoide de 500 vueltas, 25 cm de largo y 4 cm² de sección? En milihenrios.',calc:'4e-7*pi*1[T*m/A]*500^2*4[cm^2]/(25[cm])',r:0.503,u:'mH',pista:r`$\mu_0\frac{N^2A}{\ell}$.`,sol:r`$\frac{4\pi\cdot10^{-7}\cdot250\,000\cdot4\cdot10^{-4}}{0,25}=5,03\cdot10^{-4}\ud{H}=0,503\ud{mH}$.`},
{nivel:'carrera',p:'Una bobina de 0,2 H lleva 5 A y la corriente se corta en 0,1 ms. ¿Qué voltaje medio aparece, en kilovoltios?',calc:'0.2[H]*5[A]/(0.1[ms])',r:10,u:'kV',pista:r`$L\frac{\Delta I}{\Delta t}$.`,sol:r`$\frac{0,2\cdot5}{10^{-4}}=10\,000\ud{V}=10\ud{kV}$.`}],
errores:[
['Decir que un campo fuerte induce mucho voltaje','Solo si cambia. Un campo enorme y constante no induce nada en una bobina quieta.'],
['Creer que lo inducido se opone al flujo','Se opone a su cambio. Si el flujo disminuye, lo refuerza.'],
['Usar un transformador con corriente continua','No hay cambio de flujo, y no sale nada. Además, la bobina se quema.']],
test:[
['base','Un imán muy potente está quieto dentro de una bobina. ¿Qué corriente hay?',['Una muy grande','Ninguna','Una alterna'],1,'El flujo no cambia.'],
['base','¿Por qué cae despacio un imán por un tubo de cobre?',['Las corrientes inducidas lo frenan','El cobre lo atrae','El aire no puede salir del tubo'],0,'Ley de Lenz.'],
['base','¿Qué tienen en común una central nuclear y una eólica?',['El combustible','La temperatura','Un generador que gira'],2,'Solo cambia lo que lo mueve.'],
['intermedio','En un generador, ¿cuándo es máximo el voltaje?',['Cuando el flujo es cero','Cuando el flujo es máximo','Siempre es igual'],0,'Es cuando cambia más deprisa.'],
['intermedio','Un transformador multiplica por diez el voltaje. ¿Qué le hace a la corriente?',['La multiplica por diez','No la cambia','La divide entre diez'],2,'La potencia es la misma.'],
['intermedio','¿Por qué se hace con láminas el núcleo de un transformador?',['Para que pese menos','Para cortar las corrientes de Foucault','Para que el flujo sea mayor'],1,'Así se calienta mucho menos.'],
['carrera','¿Qué tiene de especial el campo eléctrico inducido?',['Es siempre uniforme','No actúa sobre cargas quietas','No es conservativo'],2,'Sus líneas son cerradas.'],
['carrera','¿A qué se parece una bobina en un circuito?',['A una masa','A un rozamiento','A un muelle'],0,'Se opone a los cambios de corriente, como la inercia.'],
['carrera','¿Por dónde va la corriente en un cable a muy alta frecuencia?',['Por el centro','Por la superficie','Por toda la sección por igual'],1,'La profundidad de piel es muy pequeña.']],
resumen:[r`Un flujo magnético que cambia induce un voltaje, $\mathcal E=-N\frac{\dd\Phi}{\dd t}$.`,'Lo inducido se opone al cambio: es la conservación de la energía.','Los generadores y los transformadores son aplicaciones directas.',r`Una bobina se opone a los cambios de corriente y guarda $\tfrac12LI^2$.`],
fuentes:[['OpenStax · Física universitaria, 13.1 Ley de Faraday',OS+'13-1-ley-de-faraday'],['OpenStax · Física universitaria, 13.2 Ley de Lenz',OS+'13-2-ley-de-lenz'],['OpenStax · Física universitaria, 14.2 Autoinducción e inductores',OS+'14-2-autoinduccion-e-inductores'],['Wikipedia · Ley de Faraday',wiki('Ley_de_Faraday')]]
})

ampliar('F11.09',{
minutos:55,
pregunta:'¿Por qué dice el enchufe 230 voltios, si a veces hay 325 y a veces cero?',
clave:r`Porque el voltaje de la red sube, baja y cambia de signo $50$ veces por segundo. Los $230$ son su valor **eficaz**: el de una corriente continua que calentaría lo mismo. Con corriente alterna, las bobinas y los condensadores también se oponen al paso, y juntos eligen una frecuencia favorita. Así sintoniza una radio.`,
objetivos:['Usar valores eficaces.','Calcular reactancias e impedancias.','Analizar un circuito RLC y su resonancia.','Hallar la potencia y el factor de potencia.'],
requiere:['F11.05','F11.08','F09.03'],
abre:['F11.12','F17.03'],
matematicas:[
{t:'Valor eficaz',p:[
r`Es la raíz de la media del cuadrado. Para un seno, la media de $\sen^2$ es $\frac12$, y el valor eficaz es el máximo entre $\sqrt2$. $\frac{325}{\sqrt2}=230$.`]},
{nivel:'intermedio',t:'Sumar lo que no va a la vez',p:[
r`En un circuito en serie, los voltajes de $R$, $L$ y $C$ no llegan al máximo a la vez, y no se suman como números. Se dibujan como flechas: el de $R$ horizontal, el de $L$ hacia arriba y el de $C$ hacia abajo. El total es la hipotenusa.`]},
{nivel:'carrera',t:'Números complejos',p:[
r`Se escribe $v=\operatorname{Re}(\tilde V\,e^{i\omega t})$. Derivar es multiplicar por $i\omega$. La bobina, $v=L\frac{\dd i}{\dd t}$, da $\tilde V=i\omega L\,\tilde I$: una ley de Ohm con una resistencia imaginaria. En ingeniería se usa $j$ en vez de $i$.`]}],
niveles:{
base:[
{t:'Ida y vuelta',p:[
'La corriente de una pila va siempre en el mismo sentido: es **continua**. La del enchufe cambia de sentido cien veces por segundo, y hace 50 ciclos completos: es **alterna**, de 50 Hz. En América muchos países usan 60 Hz y unos 120 V.',
{figura:grafica({x:[0,40],y:[-380,380],ejeX:'tiempo (ms)',ejeY:'voltaje (V)',titulo:'Voltaje de un enchufe europeo',series:[{f:t=>325*Math.sin(2*Math.PI*.05*t),nombre:'voltaje'},{f:()=>230,nombre:'valor eficaz',raya:true}],marcas:[{x:5,y:325,texto:'325 V'}]}),pie:'Cada ciclo dura 20 milésimas de segundo. El máximo es 325 V, y el valor eficaz, 230 V.'},
'¿Por qué alterna? Porque se puede subir y bajar de voltaje con un transformador, y porque los generadores la producen de forma natural al girar. Un móvil, un ordenador o un led necesitan continua. El cargador la convierte.']},
{t:'Elegir una frecuencia',p:[
'Una bobina deja pasar bien los cambios lentos y frena los rápidos. Un condensador hace lo contrario. Juntos, hay una frecuencia en la que se compensan y la corriente es máxima. Es la **resonancia**, la misma del columpio.',
'El aire está lleno de ondas de cientos de emisoras. Al girar el dial se cambia un condensador, y con él, la frecuencia que pasa. Las demás se quedan fuera. En unos altavoces, un condensador manda los agudos al pequeño y una bobina, los graves al grande.']}],
intermedio:[
{t:'Reactancia',p:[
{tabla:{cab:['Elemento','Oposición','Voltaje respecto a la corriente'],filas:[['Resistencia',r`$R$`,'A la vez'],['Bobina',r`$X_L=\omega L$`,'Un cuarto de ciclo antes'],['Condensador',r`$X_C=\frac{1}{\omega C}$`,'Un cuarto de ciclo después']]}},
r`En serie, la oposición total es la **impedancia**:`,
{f:r`Z=\sqrt{R^2+(X_L-X_C)^2}\qquad I_{\text{ef}}=\frac{V_{\text{ef}}}{Z}\qquad\tg\varphi=\frac{X_L-X_C}{R}`},
r`Si $X_L=X_C$ se compensan, $Z=R$ y la corriente es máxima. Ocurre a`,
{f:r`\omega_0=\frac{1}{\sqrt{LC}}`}]},
{t:'Potencia',p:[
{f:r`P=V_{\text{ef}}\,I_{\text{ef}}\cos\varphi`},
r`$\cos\varphi$ es el **factor de potencia**. Solo la resistencia gasta energía. La bobina y el condensador la toman en una parte del ciclo y la devuelven en la otra. Una fábrica con muchos motores tiene un $\cos\varphi$ bajo: circula más corriente de la necesaria y se calientan los cables. Se corrige poniendo condensadores, y las eléctricas penalizan a quien no lo hace.`]}],
carrera:[
{t:'Es un oscilador forzado',p:[
r`La ley de las mallas en un circuito $RLC$ en serie da`,
{f:r`L\,\ddot q+R\,\dot q+\frac qC=\mathcal E_0\cos\omega t`},
r`Es la ecuación de [[F09.02]] con otras letras: $L$ hace de masa, $R$ de rozamiento, $\frac1C$ de muelle y la carga, de posición. Todo lo de allí se traduce: régimen crítico con $R=2\sqrt{\frac LC}$, factor de calidad $Q=\frac1R\sqrt{\frac LC}$ y anchura $\Delta\omega=\frac RL$. En resonancia, el voltaje de la bobina es $Q$ veces el de la fuente, y puede ser peligroso.`,
{figura:grafica({x:[.5,1.5],y:[0,1.05],ejeX:'frecuencia / frecuencia de resonancia',ejeY:'corriente (relativa al máximo)',titulo:'Corriente en un circuito RLC en serie',series:[50,10,2].map(Q=>({puntos:Array.from({length:801},(_,i)=>.5+i/800).map(x=>[x,1/Math.hypot(1,Q*(x-1/x))]),nombre:'Q = '+Q}))}),pie:'Una radio necesita un Q alto para separar emisoras próximas.'}]},
{t:'Impedancia compleja',p:[
r`Con fasores, $Z_R=R$, $Z_L=i\omega L$ y $Z_C=\frac{1}{i\omega C}$. Se combinan en serie y en paralelo **igual que resistencias**, y valen Kirchhoff y Thévenin. El módulo de $Z$ da la amplitud, y su argumento, el desfase.`,
r`Un **filtro** $RC$ deja pasar los graves si se toma la salida en el condensador:`,
{f:r`\frac{\tilde V_s}{\tilde V_e}=\frac{1}{1+i\omega RC}\qquad f_c=\frac{1}{2\pi RC}`},
r`A la frecuencia de corte, la amplitud es $\frac{1}{\sqrt2}$, $3\ud{dB}$ menos. Muy por encima, baja $20\ud{dB}$ por década y la salida es casi la **integral** de la entrada.`,
r`La potencia media es $\tfrac12\operatorname{Re}(\tilde V\tilde I^*)$. La entrega es máxima si la impedancia de la carga es la **conjugada** de la de la fuente. Por eso una antena y su cable tienen que estar adaptados.`]},
{t:'Trifásica',p:[
r`La red lleva **tres** corrientes desfasadas $120^\circ$. Su suma es cero en todo momento, y por eso el cable de vuelta casi sobra. La potencia total es **constante**, sin los altibajos de una sola fase, y los motores giran suaves. Entre dos fases hay $\sqrt3\cdot230\approx400\ud{V}$, los que usa la industria. Para distancias muy largas y cables submarinos compensa la continua, porque un cable largo es también un condensador que se carga y se descarga en cada ciclo.`]}]},
formulas:[
{n:'Valor eficaz',f:r`V_{\text{ef}}=\frac{V_0}{\sqrt2}`,d:'Para una onda sinusoidal.'},
{n:'Reactancias',f:r`X_L=\omega L\qquad X_C=\frac{1}{\omega C}`,d:'En ohmios.'},
{n:'Impedancia en serie',f:r`Z=\sqrt{R^2+\left(\omega L-\frac{1}{\omega C}\right)^2}`,d:r`$I_{\text{ef}}=\frac{V_{\text{ef}}}{Z}$.`},
{n:'Resonancia',f:r`f_0=\frac{1}{2\pi\sqrt{LC}}`,d:r`Factor de calidad, $Q=\frac1R\sqrt{\frac LC}$.`},
{n:'Potencia media',f:r`P=V_{\text{ef}}I_{\text{ef}}\cos\varphi`,d:r`$\cos\varphi=\frac RZ$, factor de potencia.`}],
ejemplo:{t:'Un motor y su condensador',p:[
r`Un motor se comporta como una resistencia de $30\ud{\Omega}$ en serie con una bobina de $0,127\ud{H}$, a $230\ud{V}$ y $50\ud{Hz}$. ¿Qué corriente toma, qué potencia y con qué factor de potencia? ¿Qué condensador en paralelo haría que la red no notase la bobina?`,
{pasos:[
['Reactancia',r`$2\pi\cdot50\cdot0,127=39,9\ud{\Omega}$.`],
['Impedancia',r`$\sqrt{30^2+39,9^2}=49,9\ud{\Omega}$.`],
['Corriente',r`$\frac{230}{49,9}=4,61\ud{A}$.`],
['Potencia',r`$4,61^2\cdot30=637\ud{W}$, con $\cos\varphi=\frac{30}{49,9}=0,60$.`],
['Condensador',r`Tiene que dar la parte reactiva: $\omega C=\frac{X_L}{Z^2}=0,0160$, y $C=51\ud{\mu F}$.`],
['Corriente de la red después',r`$\frac{637}{230}=2,77\ud{A}$, un $40\ud{\%}$ menos.`]]}],
fin:['El motor sigue tomando sus 4,61 A. Pero el vaivén entre la bobina y el condensador se queda en casa, y por el cable de la calle solo pasa lo que se consume. Las pérdidas de la línea bajan a algo más de un tercio.'],
comprueba:[['2*pi*50[Hz]*0.127[H]',39.9,'Ω'],['230[V]/hypot(30[Ω],2*pi*50[Hz]*0.127[H])',4.607,'A'],['(230[V])^2/((30[Ω])^2+(39.9[Ω])^2)*30[Ω]',636.8,'W'],['39.9[Ω]/((30[Ω])^2+(39.9[Ω])^2)/(2*pi*50[Hz])',50.97,'μF'],['636.8[W]/(230[V])',2.769,'A'],['325/sqrt(2)',229.8,''],['230*sqrt(3)',398.4,'']]},
ejercicios:[
{nivel:'base',p:'En Estados Unidos el enchufe da 120 V eficaces. ¿Cuál es el voltaje máximo?',calc:'120[V]*sqrt(2)',r:170,u:'V',pista:r`Multiplica por $\sqrt2$.`,sol:r`$120\cdot1,414=170\ud{V}$.`},
{nivel:'base',p:'Una corriente alterna tiene 60 Hz. ¿Cuánto dura cada ciclo, en milisegundos?',calc:'1/(60[Hz])',r:16.7,u:'ms',pista:r`$T=\frac1f$.`,sol:r`$\frac{1}{60}=0,0167\ud{s}=16,7\ud{ms}$.`},
{nivel:'intermedio',p:'¿Qué reactancia tiene un condensador de 10 μF a 50 Hz?',calc:'1/(2*pi*50[Hz]*10[μF])',r:318,u:'Ω',pista:r`$\frac{1}{\omega C}$.`,sol:r`$\frac{1}{2\pi\cdot50\cdot10^{-5}}=318\ud{\Omega}$.`},
{nivel:'intermedio',p:'Una radio usa una bobina de 0,2 mH y un condensador de 126,7 pF. ¿Qué frecuencia sintoniza, en megahercios?',calc:'1/(2*pi*sqrt(0.2[mH]*126.7[pF]))',r:1,u:'MHz',pista:r`$\frac{1}{2\pi\sqrt{LC}}$.`,sol:r`$\sqrt{LC}=1,592\cdot10^{-7}\ud{s}$, y $f=1\ud{MHz}$, en la onda media.`},
{nivel:'carrera',p:'Un circuito serie tiene R = 10 Ω, L = 1 mH y C = 100 nF. ¿Cuál es su factor de calidad?',calc:'sqrt(1[mH]/(100[nF]))/(10[Ω])',r:10,u:'',pista:r`$\frac1R\sqrt{\frac LC}$.`,sol:r`$\sqrt{\frac{10^{-3}}{10^{-7}}}=100\ud{\Omega}$. $\frac{100}{10}=10$.`},
{nivel:'carrera',p:'Un filtro RC tiene R = 1 kΩ y corta a 3 kHz. ¿Qué capacidad tiene, en nanofaradios?',calc:'1/(2*pi*1[kΩ]*3[kHz])',r:53.1,u:'nF',pista:r`$f_c=\frac{1}{2\pi RC}$.`,sol:r`$\frac{1}{2\pi\cdot1000\cdot3000}=5,31\cdot10^{-8}\ud{F}=53,1\ud{nF}$.`}],
errores:[
['Sumar directamente los voltajes de R, L y C','Están desfasados. Con un voltímetro, pueden sumar mucho más que el de la fuente.'],
['Creer que la corriente alterna no transporta energía porque su media es cero','La potencia va con el cuadrado, y nunca es negativa en una resistencia.'],
['Pensar que un condensador deja cruzar electrones','Se carga y se descarga en cada ciclo. Por los cables hay corriente, y por el hueco no pasa ninguno.']],
test:[
['base','¿Qué significa que un enchufe sea de 230 V?',['Que ese es su valor máximo','Que calienta como 230 V de continua','Que ese es su valor medio'],1,'Es el valor eficaz. La media es cero.'],
['base','¿Por qué usa corriente alterna la red?',['Porque es fácil cambiar su voltaje','Porque no da calambre','Porque los aparatos la prefieren'],0,'Con transformadores.'],
['base','¿Qué se cambia al sintonizar una radio clásica?',['El volumen','La antena','La frecuencia de resonancia'],2,'Con un condensador variable.'],
['intermedio','¿Qué oposición presenta un condensador a frecuencias muy altas?',['Casi ninguna','Muchísima','La misma que a las bajas'],0,r`$\frac{1}{\omega C}$.`],
['intermedio','En resonancia, un circuito serie, ¿cómo se comporta?',['Como una bobina','Como un condensador','Como una resistencia'],2,'Las dos reactancias se compensan.'],
['intermedio','¿Qué potencia media gasta una bobina ideal?',[r`$V_{\text{ef}}I_{\text{ef}}$`,'Ninguna',r`La mitad de $V_{\text{ef}}I_{\text{ef}}$`],1,'Devuelve lo que toma.'],
['carrera','¿Qué hace de masa en un circuito RLC?',['La inductancia','La capacidad','La resistencia'],0,'Multiplica a la segunda derivada.'],
['carrera','¿Qué se gana con la corriente trifásica?',['Una frecuencia mayor','Que no haga falta aislar los cables','Una potencia constante'],2,'Y se ahorra cable de vuelta.'],
['carrera','A la frecuencia de corte de un filtro RC, ¿cuánto vale la salida?',['La mitad de la entrada','El 71 % de la entrada','Cero'],1,r`$\frac{1}{\sqrt2}$, que son 3 dB menos.`]],
resumen:[r`El valor eficaz de un seno es el máximo entre $\sqrt2$.`,r`Una bobina se opone con $\omega L$ y un condensador, con $\frac{1}{\omega C}$.`,r`En $\omega_0=\frac{1}{\sqrt{LC}}$ se compensan y la corriente es máxima.`,r`La potencia media es $V_{\text{ef}}I_{\text{ef}}\cos\varphi$.`],
fuentes:[['OpenStax · Física universitaria, 15.3 Circuitos en serie RLC con AC',OS+'15-3-circuitos-en-serie-rlc-con-ac'],['OpenStax · Física universitaria, 15.4 Potencia en un circuito de AC',OS+'15-4-potencia-en-un-circuito-de-ac'],['OpenStax · Física universitaria, 15.5 Resonancia en un circuito de AC',OS+'15-5-resonancia-en-un-circuito-de-ac'],['Wikipedia · Corriente alterna',wiki('Corriente_alterna')]]
})

ampliar('F11.10',{
minutos:45,
pregunta:'¿Por qué el hierro se pega a un imán y el aluminio no?',
clave:r`Cada electrón es un imán diminuto. En casi todos los materiales esos imanes se compensan o apuntan cada uno a un lado. En el hierro, vecinos enteros se **ponen de acuerdo** y apuntan igual. Al acercar un imán, esos grupos se alinean, y el trozo entero se vuelve imán.`,
objetivos:['Distinguir dia, para y ferromagnetismo.','Usar la susceptibilidad y la permeabilidad.','Interpretar un ciclo de histéresis.','Calcular circuitos magnéticos sencillos.'],
requiere:['F11.07','F11.04'],
abre:['F14.09','F11.11'],
matematicas:[
{t:'Números muy pequeños y muy grandes',p:[
r`La permeabilidad relativa es $\mu_r=1+\chi$. Con $\chi=-9\cdot10^{-6}$, $\mu_r=0,999\,991$: el agua apenas cambia el campo. Con $\chi=5000$, $\mu_r\approx5000$: el hierro lo multiplica por miles.`]},
{nivel:'carrera',t:'La función de Langevin',p:[
r`$L(x)=\coth x-\frac1x$, con $\coth x=\frac{e^x+e^{-x}}{e^x-e^{-x}}$. Para $x$ pequeño, $L\approx\frac x3$, una recta. Para $x$ grande tiende a $1$: todo alineado.`]}],
niveles:{
base:[
{t:'Tres maneras de responder',p:[
{lista:['**Ferromagnéticos.** Hierro, níquel, cobalto y sus aleaciones. Los imanes los atraen con fuerza, y pueden quedar imantados.','**Paramagnéticos.** Aluminio, oxígeno líquido, platino. Los atraen muy poco, tan poco que no se nota sin un buen imán.','**Diamagnéticos.** Agua, cobre, madera, oro, tú. Se **repelen**, todavía más débilmente.']},
'Un campo de más de diez teslas repele el agua lo bastante para hacer **levitar** una rana viva. Se hizo en un laboratorio en 1997, y la rana salió tan tranquila.',
'Un truco: con un imán se distingue el acero del aluminio en el cubo de reciclaje. Algunos aceros inoxidables, eso sí, no se pegan.']},
{t:'Dominios',p:[
'El hierro está dividido en zonas microscópicas, los **dominios**. Dentro de cada una todos los átomos apuntan igual, pero cada dominio va por su lado, y el clavo no es un imán. Al acercarle uno, los dominios bien orientados crecen a costa de los otros.',
'Al retirarlo, el hierro blando se desordena otra vez. Es lo que se quiere en un electroimán o en un transformador. El **acero duro** o el neodimio se quedan como están: son imanes permanentes. Un imán se estropea con los golpes y con el calor. Por encima de 770 °C, el hierro deja de ser magnético.',
'En un disco duro, cada bit es una zona imantada en un sentido o en el otro.']}],
intermedio:[
{t:'Imanación',p:[
r`La **imanación** $\vec M$ es el momento magnético por unidad de volumen. Dentro del material el campo es`,
{f:r`\vec B=\mu_0(\vec H+\vec M)\qquad\vec M=\chi\vec H\qquad\vec B=\mu_0\mu_r\vec H`},
r`$\vec H$ es la parte que ponen las corrientes de los cables. En un solenoide, $H=nI$, haya lo que haya dentro.`,
{tabla:{cab:['Material',r`$\chi$`],filas:[['Bismuto',r`$-1,7\cdot10^{-5}$`],['Agua',r`$-9,1\cdot10^{-6}$`],['Aluminio',r`$2,2\cdot10^{-5}$`],['Oxígeno líquido',r`$3,5\cdot10^{-3}$`],['Hierro',r`de $10^3$ a $10^4$`],['Superconductor',r`$-1$`]]}},
r`Un superconductor expulsa el campo por completo, y por eso flota sobre un imán ([[F14.10]]).`]},
{t:'Histéresis',p:[
r`En un ferromagnético, $B$ no es proporcional a $H$ y depende de la **historia**. Al subir la corriente, $B$ crece hasta **saturarse**, hacia $2\ud{T}$ en el hierro: todos los dominios están ya alineados. Al bajarla a cero queda un campo **remanente**. Para borrarlo hay que aplicar uno contrario, el **coercitivo**.`,
{figura:grafica({x:[-3,3],y:[-1.25,1.25],ejeX:'campo aplicado H (relativo)',ejeY:'campo B (relativo a la saturación)',titulo:'Ciclo de histéresis de un material duro y otro blando',series:[...[1,-1].map(s=>({f:h=>Math.tanh(1.6*(h+s)),color:'var(--c2)',...(s>0&&{nombre:'duro: imán permanente'})})),...[1,-1].map(s=>({f:h=>Math.tanh(2.6*(h+s*.12)),color:'var(--c1)',...(s>0&&{nombre:'blando: transformador'})}))],marcas:[{x:0,y:Math.tanh(1.6),texto:'remanente'},{x:-1,y:0}]}),pie:'Cada material recorre su lazo en sentido contrario a las agujas del reloj. El área es la energía que se pierde en cada vuelta.'},
r`El **área** del lazo es energía que se vuelve calor en cada ciclo. Un transformador necesita un lazo estrecho, y un imán permanente, uno ancho.`]}],
carrera:[
{t:'De dónde sale',p:[
r`Un electrón tiene un momento magnético intrínseco de casi un **magnetón de Bohr**, $\mu_B=\frac{e\hbar}{2m_e}=9,274\cdot10^{-24}\ud{J/T}$, por su espín, y además el de su órbita. En una capa completa se anulan.`,
{lista:['**Diamagnetismo**: al aplicar un campo, las órbitas se modifican y se oponen, como en la ley de Lenz. Lo tienen todos los materiales, y casi no depende de la temperatura.',r`**Paramagnetismo**: los momentos permanentes se alinean contra la agitación térmica. La **ley de Curie** da $\chi=\frac CT$, con $C=\frac{\mu_0N\mu^2}{3k_B}$.`]},
r`Con un momento clásico $\mu$, la imanación es $M=N\mu\,L\left(\frac{\mu B}{k_BT}\right)$, con $L$ la función de Langevin. A temperatura ambiente y un tesla, $\frac{\mu_BB}{k_BT}=0,002$: el alineamiento es de menos del uno por mil. La física clásica, por sí sola, no puede explicar ninguno de los dos. El teorema de Bohr-van Leeuwen demuestra que la imanación clásica en equilibrio es cero. El magnetismo de la materia es **cuántico**.`]},
{t:'Por qué se ponen de acuerdo',p:[
r`La fuerza magnética entre dos átomos vecinos es demasiado débil: el orden se perdería a $1\ud{K}$. Lo que los alinea es la **interacción de canje**, de origen eléctrico. El principio de exclusión obliga a que dos electrones con el mismo espín se eviten, y así se repelen menos ([[F13.10]]). Pierre Weiss lo describió con un campo interno proporcional a $M$, y de él sale una temperatura crítica, la de **Curie**, $T_C$. Por encima, $\chi=\frac{C}{T-T_C}$. Es un cambio de fase, como el de un gas a un líquido.`,
{tabla:{cab:['Material','Temperatura de Curie (K)'],filas:[['Cobalto','1388'],['Hierro','1043'],['Níquel','627'],['Gadolinio','293']]}},
r`¿Por qué hay dominios, si lo más estable para cada pareja es alinearse? Porque un bloque alineado crearía un campo exterior enorme, que cuesta energía. Dividirse lo reduce, a cambio de unas paredes finas entre dominios.`]},
{t:'Circuitos magnéticos',p:[
r`En un anillo de hierro con un hueco, $\nabla\cdot\vec B=0$ obliga a que $B$ sea casi el mismo en los dos. Con $\oint\vec H\cdot\dd\vec l=NI$,`,
{f:r`B=\frac{\mu_0NI}{\ell_h+\ell_{\text{Fe}}/\mu_r}`},
r`Un hueco de $\ell_h=2\ud{mm}$ equivale a $10\ud{m}$ de hierro con $\mu_r=5000$. El hueco manda, y ahí está casi toda la energía. La fuerza con que se cierra es $F=\frac{B^2A}{2\mu_0}$: a un tesla, $40\ud{N}$ por centímetro cuadrado.`]}]},
formulas:[
{n:'Campo en un material',f:r`\vec B=\mu_0(\vec H+\vec M)`,d:r`En un medio lineal, $\vec B=\mu_0\mu_r\vec H$ con $\mu_r=1+\chi$.`},
{n:'Ley de Curie',f:r`\chi=\frac CT`,d:r`Paramagnéticos. Por encima de $T_C$, un ferromagnético cumple $\frac{C}{T-T_C}$.`},
{n:'Magnetón de Bohr',f:r`\mu_B=\frac{e\hbar}{2m_e}`,d:r`$9,274\cdot10^{-24}\ud{J/T}$.`},
{n:'Anillo con hueco',f:r`B=\frac{\mu_0NI}{\ell_h+\ell_{\text{Fe}}/\mu_r}`,d:'Hueco estrecho y hierro sin saturar.'},
{n:'Fuerza de un electroimán',f:r`F=\frac{B^2A}{2\mu_0}`,d:'Por cada polo.'}],
ejemplo:{t:'Un electroimán de desguace',p:[
r`Un electroimán en forma de U tiene $1000$ vueltas, $1,0\ud{m}$ de recorrido en hierro con $\mu_r=2000$ y dos polos de $200\ud{cm^2}$. Entre los polos y la chapa quedan dos huecos de $1,0\ud{mm}$. ¿Qué corriente hace falta para tener $1,0\ud{T}$? ¿Qué masa levanta?`,
{pasos:[
['Longitud equivalente',r`$2\cdot1,0\ud{mm}+\frac{1000\ud{mm}}{2000}=2,5\ud{mm}$.`],
['Corriente',r`$I=\frac{B\,\ell}{\mu_0N}=\frac{1,0\cdot0,0025}{4\pi\cdot10^{-7}\cdot1000}=1,99\ud{A}$.`],
['Fuerza por polo',r`$\frac{1,0^2\cdot0,020}{2\cdot4\pi\cdot10^{-7}}=7960\ud{N}$.`],
['Total',r`$15\,900\ud{N}$, que sostienen $1620\ud{kg}$: un coche.`],
['Sin hierro',r`Una bobina de $1\ud{m}$ con esas vueltas daría $2,5\ud{mT}$, cuatrocientas veces menos.`]]}],
fin:['Dos amperios bastan para levantar un coche. Si hay óxido o pintura gruesa y el hueco se dobla, el campo casi se reduce a la mitad y la fuerza, a menos de la tercera parte.'],
comprueba:[['1[T]*2.5[mm]/(4e-7*pi*1[T*m/A]*1000)',1.989,'A'],['2*(1[T])^2*200[cm^2]/(8e-7*pi*1[T*m/A])/g',1622,'kg'],['4e-7*pi*1[T*m/A]*1000/(1[m])*1.989[A]',2.5,'mT'],['1.602e-19[C]*1.0546e-34[J*s]/(2*9.109e-31[kg])/1e-24',9.274,'J/T'],['9.274e-24/(1.381e-23*300)',0.00224,'']]},
ejercicios:[
{nivel:'base',p:'Una bobina vacía da 2 mT. Con un núcleo de hierro de permeabilidad relativa 600, ¿qué campo da, en teslas, si no se satura?',calc:'600*2[mT]',r:1.2,u:'T',pista:'Multiplica.',sol:r`$600\cdot0,002=1,2\ud{T}$.`},
{nivel:'base',p:'El hierro pierde el ferromagnetismo a 1043 K. ¿Cuántos grados Celsius son?',calc:'1043-273',r:770,u:'',pista:'Resta 273.',sol:r`$1043-273=770$ grados.`},
{nivel:'intermedio',p:'¿Cuánto vale H dentro de una bobina de 800 vueltas por metro con 2,5 A? En A/m.',calc:'800[1/m]*2.5[A]',r:2000,u:'A/m',pista:r`$H=nI$.`,sol:r`$800\cdot2,5=2000\ud{A/m}$, con hierro o sin él.`},
{nivel:'intermedio',p:'Una sal paramagnética tiene χ = 0,0012 a 300 K. ¿Cuánto vale a 4 K, según la ley de Curie?',calc:'0.0012*300/4',r:0.09,u:'',pista:'Es inversa a la temperatura.',sol:r`$0,0012\cdot\frac{300}{4}=0,09$.`},
{nivel:'carrera',p:'¿Qué momento magnético tiene cada átomo de hierro, en magnetones de Bohr, si la imanación de saturación es 1,71·10⁶ A/m y hay 8,5·10²⁸ átomos por m³?',calc:'1.71e6/(8.5e28*9.274e-24)',r:2.17,u:'',pista:r`$\frac{M}{N\mu_B}$.`,sol:r`$\frac{1,71\cdot10^6}{8,5\cdot10^{28}\cdot9,274\cdot10^{-24}}=2,17$. No es un número entero: los electrones se reparten entre muchos átomos.`},
{nivel:'carrera',p:'Un lazo de histéresis tiene un área de 200 J/m³. ¿Qué potencia disipa un núcleo de 0,002 m³ a 50 Hz?',calc:'200[J/m^3]*0.002[m^3]*50[Hz]',r:20,u:'W',pista:'Energía por volumen, por volumen y por ciclos por segundo.',sol:r`$200\cdot0,002\cdot50=20\ud{W}$.`}],
errores:[
['Creer que todos los metales son magnéticos','Solo unos pocos: hierro, níquel, cobalto y algunas tierras raras.'],
['Pensar que con más corriente un electroimán crece sin límite','El hierro se satura alrededor de 2 T.'],
['Decir que el agua no responde a un imán','Lo repele, muy poco. Se ve con un campo muy fuerte.']],
test:[
['base','¿Qué le hace un imán a un trozo de cobre quieto?',['Lo repele muy débilmente','Lo atrae con fuerza','Lo imanta para siempre'],0,'Es diamagnético.'],
['base','¿Qué es un dominio?',['Un polo de un imán','Una zona con los átomos alineados','El espacio alrededor de un imán'],1,'El hierro tiene muchísimos.'],
['base','¿Cómo se estropea un imán?',['Con agua','Con la oscuridad','Con calor o golpes'],2,'Se desordenan los dominios.'],
['intermedio','¿Qué lazo de histéresis conviene a un transformador?',['Muy ancho','Muy estrecho','Da igual'],1,'Pierde menos energía en cada ciclo.'],
['intermedio',r`Metes hierro en un solenoide. ¿Qué le ocurre a $H$?`,['Se multiplica por miles','Se anula','No cambia'],2,r`$H=nI$. Lo que cambia es $B$.`],
['intermedio','¿Qué queda al quitar la corriente de un electroimán con acero duro?',['El campo remanente','Nada','El campo coercitivo'],0,'Se ha convertido en un imán.'],
['carrera','¿Qué alinea los espines en el hierro?',['La fuerza magnética entre vecinos','La interacción de canje','El campo de la Tierra'],1,'Es de origen eléctrico y cuántico.'],
['carrera','¿Cómo cambia la susceptibilidad paramagnética al enfriar?',['Aumenta','Disminuye','No cambia'],0,'Hay menos agitación que desordene.'],
['carrera','En un electroimán con un pequeño hueco, ¿dónde está casi toda la energía?',['En el hierro','En la bobina','En el hueco'],2,r`$\frac{B^2}{2\mu}$, y $\mu$ es miles de veces menor.`]],
resumen:['Los diamagnéticos se repelen, los paramagnéticos se atraen un poco y los ferromagnéticos, mucho.',r`$\vec B=\mu_0(\vec H+\vec M)$, y en un medio lineal $\mu_r=1+\chi$.`,'Un ferromagnético tiene dominios, se satura y guarda memoria: la histéresis.','Por encima de la temperatura de Curie se pierde el orden.'],
fuentes:[['OpenStax · Física universitaria, 12.7 El magnetismo en la materia',OS+'12-7-el-magnetismo-en-la-materia'],['Wikipedia · Ferromagnetismo',wiki('Ferromagnetismo')]]
})

ampliar('F11.11',{
minutos:55,
pregunta:'¿Cómo pueden cuatro ecuaciones explicar la luz, la radio y los motores?',
clave:r`Porque resumen todo lo que hacen los campos: de dónde nacen y cómo se crean el uno al otro. Maxwell reunió las leyes conocidas, vio que se contradecían y añadió un término. Con él, un campo eléctrico que cambia crea uno magnético, y al revés. Los dos juntos pueden viajar solos por el vacío, y eso es la **luz**.`,
objetivos:['Leer cada ecuación en palabras.','Explicar la corriente de desplazamiento.','Pasar de la forma integral a la diferencial.','Escribir la conservación de la energía del campo.'],
requiere:['F11.02','F11.07','F11.08'],
abre:['F11.12','F12.01'],
matematicas:[
{t:'Flujo y circulación',p:[
r`Hay dos maneras de medir un campo. El **flujo** cuenta lo que atraviesa una superficie, y la **circulación**, lo que acompaña al dar una vuelta por una curva. Un surtidor tiene flujo hacia fuera. Un remolino, circulación. Las cuatro ecuaciones son dos flujos y dos circulaciones.`]},
{nivel:'carrera',t:'Rotacional y dos identidades',p:[
r`El **rotacional**, $\nabla\times\vec F$, mide cuánto gira el campo alrededor de un punto. El teorema de **Stokes** dice que $\oint\vec F\cdot\dd\vec l=\int(\nabla\times\vec F)\cdot\dd\vec A$. Dos identidades se usan sin parar: $\nabla\cdot(\nabla\times\vec F)=0$ y $\nabla\times(\nabla\times\vec F)=\nabla(\nabla\cdot\vec F)-\nabla^2\vec F$.`]}],
niveles:{
base:[
{t:'Las cuatro, en palabras',p:[
{pasos:[
['Gauss, eléctrica','Las cargas crean campo eléctrico. Sale de las positivas y entra en las negativas.'],
['Gauss, magnética','No hay cargas magnéticas. Las líneas del campo magnético son siempre cerradas.'],
['Faraday','Un campo magnético que cambia crea un campo eléctrico que da vueltas.'],
['Ampère y Maxwell','Una corriente, **o un campo eléctrico que cambia**, crea un campo magnético que da vueltas.']]},
'La novedad de James Clerk Maxwell, hacia 1865, fue la segunda parte de la última. No salió de un experimento, sino de ver que sin ella las ecuaciones no encajaban.']},
{t:'La consecuencia',p:[
'Sacude una carga. Su campo eléctrico cambia, y crea uno magnético. Ese también cambia, y crea uno eléctrico un poco más allá. Y así sucesivamente. La pareja avanza por el espacio **sin necesitar cargas ni cables**.',
r`Maxwell calculó a qué velocidad, con dos números medidos en laboratorios con pilas e imanes. Le salió $300\,000\ud{km/s}$, la velocidad de la luz. Escribió que apenas se podía evitar la conclusión de que la luz era eso mismo. Tres ramas de la física, la electricidad, el magnetismo y la óptica, quedaron unidas en una.`,
'En 1887, Heinrich Hertz fabricó esas ondas con chispas y las recogió al otro lado de una sala. Le preguntaron para qué servirían, y contestó que para nada. Diez años después había telegrafía sin hilos.']}],
intermedio:[
{t:'En forma integral',p:[
{f:r`\oint\vec E\cdot\dd\vec A=\frac{q}{\varepsilon_0}\qquad\qquad\oint\vec B\cdot\dd\vec A=0`},
{f:r`\oint\vec E\cdot\dd\vec l=-\frac{\dd\Phi_B}{\dd t}`},
{f:r`\oint\vec B\cdot\dd\vec l=\mu_0I+\mu_0\varepsilon_0\,\frac{\dd\Phi_E}{\dd t}`},
r`Junto con la fuerza de Lorentz, $\vec F=q(\vec E+\vec v\times\vec B)$, contienen todo el electromagnetismo clásico.`]},
{t:'El término que faltaba',p:[
r`Un condensador se carga con una corriente $I$. Rodeamos el cable con una curva. Si la superficie que la cierra corta el cable, la atraviesa $I$. Pero se puede estirar esa superficie para que pase por el **hueco** del condensador, donde no hay corriente. La ley de Ampère daría dos respuestas para la misma curva.`,
{figura:esquema({alto:230,titulo:'Condensador que se carga, con una curva alrededor del cable',piezas:[
['linea',20,115,250,115,{color:'var(--tinta)',grosor:3}],['linea',250,75,250,155,{color:'var(--c2)',grosor:6}],['linea',310,75,310,155,{color:'var(--c1)',grosor:6}],['linea',310,115,540,115,{color:'var(--tinta)',grosor:3}],
...[82,100,130,148].map(y=>['flecha',256,y,302,y,'',{color:'var(--gris)'}]),['flecha',60,115,110,115,'',{color:'var(--c2)'}],['texto',85,100,'I',{color:'var(--c2)'}],['texto',345,55,'E crece',{}],
['trazo','M160 60C178 60 178 170 160 170C142 170 142 60 160 60Z',{color:'var(--c3)',raya:true}],['trazo','M160 60C220 20 282 40 282 115C282 190 220 210 160 170',{color:'var(--c3)'}],['texto',160,200,'curva',{color:'var(--c3)'}]]}),pie:'La superficie verde pasa por el hueco. No la cruza ninguna carga, pero sí un campo eléctrico que crece.'},
r`En el hueco hay un campo que crece, $E=\frac{q}{\varepsilon_0A}$. Si se añade $\varepsilon_0\frac{\dd\Phi_E}{\dd t}=\frac{\dd q}{\dd t}=I$, las dos superficies dan lo mismo. Es la **corriente de desplazamiento**. No es movimiento de cargas, pero crea campo magnético igual que una corriente.`]}],
carrera:[
{t:'En forma diferencial',p:[
{f:r`\nabla\cdot\vec E=\frac{\varrho}{\varepsilon_0}\qquad\qquad\nabla\cdot\vec B=0`},
{f:r`\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}\qquad\qquad\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}`},
r`Al tomar la divergencia de la última, el lado izquierdo es cero. Con la primera queda $\nabla\cdot\vec J+\frac{\partial\varrho}{\partial t}=0$: la **conservación de la carga** está dentro. Sin el término de Maxwell, solo valdría para corrientes estacionarias.`,
r`Son ocho ecuaciones para seis incógnitas, pero no sobran. Si las dos divergencias se cumplen en un instante, los rotacionales las mantienen para siempre. Se cuentan como condiciones iniciales.`]},
{t:'Energía y momento del campo',p:[
r`De las ecuaciones se deduce el teorema de **Poynting**:`,
{f:r`\frac{\partial u}{\partial t}+\nabla\cdot\vec S=-\vec J\cdot\vec E`},
{f:r`u=\frac{\varepsilon_0E^2}{2}+\frac{B^2}{2\mu_0}\qquad\qquad\vec S=\frac{1}{\mu_0}\,\vec E\times\vec B`},
r`$u$ es la energía por volumen, $\vec S$, la que cruza cada metro cuadrado por segundo, y el lado derecho, la que el campo da a las cargas. Un resultado sorprendente: en un cable con corriente, $\vec S$ apunta **hacia dentro** del cable desde los lados. La energía que calienta una bombilla no va por dentro del cobre. Viaja por el espacio de alrededor, guiada por los cables.`,
r`El campo lleva también momento, $\frac{\vec S}{c^2}$ por unidad de volumen. Dos cargas en movimiento pueden no cumplir la tercera ley de Newton entre ellas. Se cumple si se cuenta el momento del campo.`]},
{t:'Potenciales y simetría',p:[
r`Con $\vec B=\nabla\times\vec A$ y $\vec E=-\nabla V-\frac{\partial\vec A}{\partial t}$, dos de las ecuaciones se cumplen solas. Con la condición de **Lorenz**, $\nabla\cdot\vec A+\frac{1}{c^2}\frac{\partial V}{\partial t}=0$, las otras dos quedan como ecuaciones de ondas:`,
{f:r`\nabla^2V-\frac{1}{c^2}\frac{\partial^2V}{\partial t^2}=-\frac{\varrho}{\varepsilon_0}`},
{f:r`\nabla^2\vec A-\frac{1}{c^2}\frac{\partial^2\vec A}{\partial t^2}=-\mu_0\vec J`},
r`Las soluciones son las de siempre, pero con **retraso**: lo que se nota aquí es lo que hacían las cargas hace un tiempo $\frac rc$. Las ecuaciones ya eran relativistas cuarenta años antes de la relatividad. Tienen la misma forma para todos los observadores inerciales, y fue Newton quien tuvo que ceder ([[F12.01]]). Con el tensor $F^{\mu\nu}$ se escriben en una línea, $\partial_\mu F^{\mu\nu}=\mu_0J^\nu$ ([[F12.07]]).`]}]},
formulas:[
{n:'Gauss',f:r`\nabla\cdot\vec E=\frac{\varrho}{\varepsilon_0}`,d:'Las cargas son fuentes del campo eléctrico.'},
{n:'Gauss para el magnetismo',f:r`\nabla\cdot\vec B=0`,d:'No hay monopolos magnéticos.'},
{n:'Faraday',f:r`\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}`,d:r`Un $\vec B$ que cambia crea un $\vec E$ que gira.`},
{n:'Ampère-Maxwell',f:r`\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}`,d:'El último término es la corriente de desplazamiento.'},
{n:'Vector de Poynting',f:r`\vec S=\frac{1}{\mu_0}\,\vec E\times\vec B`,d:r`Energía por segundo y por metro cuadrado.`}],
ejemplo:{t:'Dentro de un condensador que se carga',p:[
r`Un condensador de placas circulares de $5,0\ud{cm}$ de radio se carga con $2,0\ud{A}$. ¿A qué ritmo crece el campo eléctrico? ¿Qué campo magnético hay en el borde? ¿Y a $2,0\ud{cm}$ del eje?`,
{pasos:[
['Ritmo de cambio',r`$\frac{\dd E}{\dd t}=\frac{I}{\varepsilon_0A}=\frac{2,0}{8,854\cdot10^{-12}\cdot7,85\cdot10^{-3}}=2,9\cdot10^{13}\ud{V/(m\,s)}$.`],
['Corriente de desplazamiento total',r`$\varepsilon_0A\frac{\dd E}{\dd t}=2,0\ud{A}$, la misma que en el cable.`],
['En el borde',r`$\frac{\mu_0I}{2\pi R}=\frac{2\cdot10^{-7}\cdot2,0}{0,050}=8,0\ud{\mu T}$.`],
['A 2,0 cm',r`Solo cuenta la parte encerrada, $\frac{r^2}{R^2}$: $B=\frac{\mu_0Ir}{2\pi R^2}=3,2\ud{\mu T}$.`]]}],
fin:['El campo del borde es igual que el que habría a esa distancia de un cable continuo. La brújula no distingue si lo que pasa son cargas o un campo eléctrico que crece. Eso es lo que vio Maxwell.'],
comprueba:[['2[A]/(8.854e-12[F/m]*pi*(5[cm])^2)/1e13',2.876,'V/m/s'],['2e-7[T*m/A]*2[A]/(5[cm])',8,'μT'],['2e-7[T*m/A]*2[A]*2[cm]/(5[cm])^2',3.2,'μT'],['1/sqrt(4e-7*pi*1[T*m/A]*8.854188e-12[F/m])/1000',299792,'m/s']]},
ejercicios:[
{nivel:'base',p:'Por la mitad norte de una caja cerrada que contiene un imán salen 0,03 Wb de flujo. ¿Cuántos entran por la otra mitad, en miliwebers?',calc:'0.03[Wb]',r:30,u:'mWb',pista:'No hay cargas magnéticas: todo lo que sale tiene que entrar.',sol:r`Los mismos: $0,03\ud{Wb}=30\ud{mWb}$. El flujo neto es cero.`},
{nivel:'base',p:'La luz recorre 300 000 km por segundo. ¿Cuánto tarda una onda de radio en llegar a un satélite a 36 000 km, en milisegundos?',calc:'36000[km]/(3e8[m/s])',r:120,u:'ms',pista:'Van a la misma velocidad.',sol:r`$\frac{36\,000}{300\,000}=0,12\ud{s}=120\ud{ms}$.`},
{nivel:'intermedio',p:'El campo entre dos placas de 0,02 m² crece a 5·10¹² V/(m·s). ¿Qué corriente las está cargando?',calc:'8.854e-12[F/m]*0.02[m^2]*5e12[V/m/s]',r:0.885,u:'A',pista:r`$\varepsilon_0A\frac{\dd E}{\dd t}$.`,sol:r`$8,854\cdot10^{-12}\cdot0,02\cdot5\cdot10^{12}=0,885\ud{A}$.`},
{nivel:'intermedio',p:'Un campo magnético uniforme crece a 0,3 T/s en un cilindro de 10 cm de radio. ¿Qué campo eléctrico se induce en el borde? En mV/m.',calc:'10[cm]/2*0.3[T]/(1[s])',r:15,u:'mV/m',pista:r`$E\cdot2\pi r=\pi r^2\frac{\dd B}{\dd t}$.`,sol:r`$\frac r2\frac{\dd B}{\dd t}=0,05\cdot0,3=0,015\ud{V/m}=15\ud{mV/m}$.`},
{nivel:'carrera',p:'Un cable de 1 mm de radio tiene en la superficie un campo eléctrico de 0,05 V/m a lo largo y lleva 10 A. ¿Qué potencia entra por cada metro de su superficie, según Poynting?',calc:'0.05[V/m]*2e-7[T*m/A]*10[A]/(1[mm])/(4e-7*pi*1[T*m/A])*2*pi*1[mm]*1[m]',r:0.5,u:'W',pista:r`$S=\frac{EB}{\mu_0}$ por el área lateral.`,sol:r`$\frac{E}{\mu_0}\cdot\frac{\mu_0I}{2\pi r}\cdot2\pi r\cdot1=EI=0,5\ud{W}$, justo el calor de Joule.`},
{nivel:'carrera',p:'¿Cuánto vale la densidad de energía de un campo eléctrico de 3 MV/m, en J/m³?',calc:'0.5*8.854e-12[F/m]*(3[MV/m])^2',r:39.8,u:'J/m^3',pista:r`$\frac{\varepsilon_0E^2}{2}$.`,sol:r`$0,5\cdot8,854\cdot10^{-12}\cdot9\cdot10^{12}=39,8\ud{J/m^3}$.`}],
errores:[
['Creer que la corriente de desplazamiento son electrones que saltan','No se mueve ninguna carga en el hueco. Es un campo eléctrico que cambia.'],
['Pensar que Maxwell inventó las cuatro ecuaciones','Tres ya se conocían. Añadió un término y las unió. La forma con cuatro líneas es de Heaviside.'],
['Imaginar que la energía eléctrica va dentro del cable','Va por el campo de alrededor. El cable la guía, y una parte entra y lo calienta.']],
test:[
['base','¿Qué crea un campo magnético que cambia?',['Un campo eléctrico','Una carga','Nada, si no hay cables'],0,'Con cables o sin ellos.'],
['base','¿Qué dice la segunda ecuación?',['Que las cargas se conservan','Que el campo magnético no cambia','Que no hay polos magnéticos sueltos'],2,'Las líneas son cerradas.'],
['base','¿Qué dedujo Maxwell de sus ecuaciones?',['Que la electricidad es un fluido','Que la luz es una onda electromagnética','Que los átomos tienen electrones'],1,'Por la velocidad que salía.'],
['intermedio','¿Qué contradicción resolvió la corriente de desplazamiento?',['La de un condensador que se carga','La de un imán que se parte','La de dos cargas que se repelen'],0,'La ley de Ampère daba dos respuestas.'],
['intermedio','¿Cómo es el campo magnético en el hueco de un condensador que se carga?',['Cero, porque no hay corriente','Va de una placa a la otra','Da vueltas alrededor del eje'],2,'Como el de un cable.'],
['intermedio','¿Qué falta para describir todo el electromagnetismo clásico, además de las cuatro ecuaciones?',['La ley de Ohm','La fuerza de Lorentz','La ley de Coulomb'],1,'Dice qué hacen los campos con las cargas.'],
['carrera','¿Qué ley está contenida en las ecuaciones de Maxwell?',['La ley de Ohm','La gravitación','La conservación de la carga'],2,'Se obtiene con una divergencia.'],
['carrera','¿Por dónde llega la energía a una resistencia?',['Desde el espacio que la rodea','Por dentro del cable, con los electrones','Desde el centro hacia fuera'],0,r`$\vec S$ apunta hacia dentro.`],
['carrera','¿Qué son los potenciales retardados?',['Los que se miden con un voltímetro lento','Los que dependen de lo que hacían antes las cargas','Los que se aplican tarde a un circuito'],1,r`Hace un tiempo $\frac rc$.`]],
resumen:['Las cargas crean campo eléctrico y no hay cargas magnéticas.','Cada campo, al cambiar, crea el otro.','La corriente de desplazamiento la añadió Maxwell, y con ella se conserva la carga.',r`La energía del campo fluye según $\vec S=\frac{1}{\mu_0}\vec E\times\vec B$.`],
fuentes:[['OpenStax · Física universitaria, 16.1 Ecuaciones de Maxwell y ondas electromagnéticas',OS+'16-1-ecuaciones-de-maxwell-y-ondas-electromagneticas'],['OpenStax · Física universitaria, 13.4 Campos eléctricos inducidos',OS+'13-4-campos-electricos-inducidos'],['Wikipedia · Ecuaciones de Maxwell',wiki('Ecuaciones_de_Maxwell')],['Wikipedia · Vector de Poynting',wiki('Vector_de_Poynting')]]
})

ampliar('F11.12',{
minutos:55,
pregunta:'¿Qué tienen en común la radio, el microondas, la luz y los rayos X?',
clave:r`Son la misma cosa: un campo eléctrico y otro magnético que se sostienen mutuamente y viajan a la velocidad de la luz. Solo cambia la **frecuencia**. Las produce cualquier carga que **acelera**, ya sea un electrón en una antena, en un átomo o en un tubo de rayos X.`,
objetivos:['Describir una onda electromagnética plana.','Calcular intensidades, campos y presión de radiación.','Explicar cómo emite una antena.','Usar la fórmula de Larmor.'],
requiere:['F11.11','F09.05'],
abre:['F10.01','F12.01','F16.02'],
matematicas:[
{t:'De la intensidad al campo',p:[
r`La intensidad va con el **cuadrado** del campo, $I=\frac{E_0^2}{2\mu_0c}$. Para despejar, $E_0=\sqrt{2\mu_0cI}$. Si la intensidad baja a la centésima parte, el campo solo a la décima.`]},
{nivel:'carrera',t:'De los rotacionales a la ecuación de ondas',p:[
r`Se toma el rotacional de la ley de Faraday: $\nabla\times(\nabla\times\vec E)=-\frac{\partial}{\partial t}(\nabla\times\vec B)$. A la izquierda, en el vacío, queda $-\nabla^2\vec E$. A la derecha, con la cuarta ecuación, $-\mu_0\varepsilon_0\frac{\partial^2\vec E}{\partial t^2}$.`]}],
niveles:{
base:[
{t:'Una sola familia',p:[
{tabla:{cab:['Onda','Longitud de onda','Para qué'],filas:[['Radio y televisión','de metros a kilómetros','Llegar lejos y rodear obstáculos'],['Móvil, wifi, microondas','de centímetros a decímetros','Datos, hornos, radares'],['Infrarrojo','micras','Calor, mandos a distancia'],['Luz visible','media micra','Ver'],['Ultravioleta','cien nanómetros','Desinfectar, broncear, quemar'],['Rayos X','menos de un nanómetro','Radiografías'],['Rayos gamma','milésimas de nanómetro','Radioterapia, astronomía']]}},
'Las de frecuencia alta, a partir del ultravioleta, llevan suficiente energía en cada fotón para arrancar electrones y romper el ADN. Son **ionizantes**. Las de radio, wifi o móvil, no: por muchas que haya, cada fotón tiene cien mil veces menos energía de la necesaria. Lo único que hacen es calentar, y con las potencias de un teléfono, muy poco.']},
{t:'Fabricar y recoger ondas',p:[
'Para hacer una onda en el agua hay que mover algo arriba y abajo. Para hacer una electromagnética hay que agitar **cargas**. Una antena es un trozo de metal por el que los electrones van y vienen, al ritmo de la emisora. En la antena que recibe, la onda agita los electrones al mismo compás.',
'La mejor longitud de una antena es parecida a la mitad de la longitud de onda. Por eso las de onda media son torres de cien metros y la del móvil cabe en un borde del teléfono. La información va escrita en pequeños cambios: en la amplitud, en AM, o en la frecuencia, en FM.']}],
intermedio:[
{t:'La onda plana',p:[
{f:r`E=E_0\cos(kx-\omega t)\qquad B=B_0\cos(kx-\omega t)\qquad E_0=cB_0`},
{f:r`c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}=299\,792\,458\ud{m/s}`},
r`$\vec E$ y $\vec B$ son perpendiculares entre sí y a la dirección de avance, y van **en fase**: se anulan y llegan al máximo a la vez. $\vec E\times\vec B$ apunta hacia donde va la onda.`,
{figura:(()=>{
  // E en vertical y B dibujado en perspectiva, a lo largo de la dirección de avance.
  const x0=50,L=440,y0=135,n=160,E=s=>70*Math.sin(s*4*Math.PI),p=[['flecha',30,y0,530,y0,'',{color:'var(--tinta)'}]]
  const c=f=>'M'+Array.from({length:n+1},(_,i)=>f(i/n).map(v=>v.toFixed(1)).join(' ')).join('L')
  for(let i=0;i<=40;i++){const s=i/40,x=x0+L*s,e=E(s);if(Math.abs(e)>4){p.push(['linea',+x.toFixed(1),y0,+x.toFixed(1),+(y0-e).toFixed(1),{color:'var(--c2)',grosor:1}],['linea',+x.toFixed(1),y0,+(x-e*.22).toFixed(1),+(y0+e*.4).toFixed(1),{color:'var(--c1)',grosor:1}])}}
  p.push(['trazo',c(s=>[x0+L*s,y0-E(s)]),{color:'var(--c2)',grosor:2.5}],['trazo',c(s=>[x0+L*s-E(s)*.22,y0+E(s)*.4]),{color:'var(--c1)',grosor:2.5}],['texto',105,50,'E',{color:'var(--c2)'}],['texto',48,182,'B',{color:'var(--c1)'}],['texto',520,160,'avance'])
  return esquema({alto:250,titulo:'Campos eléctrico y magnético de una onda plana',piezas:p})
})(),pie:'El campo eléctrico, en vertical, y el magnético, en horizontal, dibujado en perspectiva.'}]},
{t:'Energía y presión',p:[
{f:r`I=\frac{E_0^2}{2\mu_0c}=\frac{c\varepsilon_0E_0^2}{2}\qquad\qquad p=\frac Ic`},
r`La energía se reparte por igual entre los dos campos. $p$ es la **presión de radiación** si la luz se absorbe, y el doble si se refleja. La del Sol en la Tierra es de $5\ud{\mu Pa}$, casi nada. Pero empuja la cola de polvo de los cometas, desvía satélites y mueve las **velas solares**, que ya han volado.`,
r`El Sol llega arriba de la atmósfera con $1361\ud{W/m^2}$, y le corresponde un campo de $1010\ud{V/m}$. Una emisora de $100\ud{kW}$ a $10\ud{km}$ deja en tu radio unas décimas de voltio por metro, y un satélite, unas millonésimas.`]}],
carrera:[
{t:'De Maxwell a la luz',p:[
r`En el vacío, los rotacionales se combinan en`,
{f:r`\nabla^2\vec E=\mu_0\varepsilon_0\,\frac{\partial^2\vec E}{\partial t^2}`},
r`Es la ecuación de ondas con $v=\frac{1}{\sqrt{\mu_0\varepsilon_0}}$. No dice respecto a **quién** se mide esa velocidad, y ese fue el problema que resolvió Einstein. Con $\nabla\cdot\vec E=0$, una onda plana cumple $\vec k\cdot\vec E=0$: es transversal. En un material, $v=\frac{c}{\sqrt{\varepsilon_r\mu_r}}$, el índice de refracción de [[F10.01]]. En un buen conductor, el término dominante es $\mu\sigma\frac{\partial\vec E}{\partial t}$: la onda se apaga en la profundidad de piel de [[F11.08]].`]},
{t:'Cargas que aceleran',p:[
r`Una carga quieta o con velocidad constante no radia. Si acelera, parte de su campo se desprende y cae como $\frac1r$, no como $\frac{1}{r^2}$, y por eso llega tan lejos. La potencia total es la **fórmula de Larmor**:`,
{f:r`P=\frac{q^2a^2}{6\pi\varepsilon_0c^3}`},
r`No emite en la dirección de la aceleración. El patrón es $\sen^2\theta$, como una rosquilla. Para un **dipolo** que oscila con amplitud $p_0$, $P=\frac{p_0^2\omega^4}{12\pi\varepsilon_0c^3}$, y de ahí el $\omega^4$ del cielo azul ([[F10.09]]).`,
r`Según esta fórmula, el electrón de un átomo clásico perdería su energía y caería al núcleo en $10^{-11}\ud{s}$. Que los átomos existan fue la prueba de que hacía falta otra mecánica ([[F13.01]]). En cambio, en un **sincrotrón** se cumple al pie de la letra: electrones casi a la velocidad de la luz emiten al curvarse unos rayos X muy intensos, con los que se estudian proteínas.`]},
{t:'Antenas',p:[
r`Muy cerca de una antena, a menos de $\frac{\lambda}{2\pi}$, dominan campos que van y vuelven sin alejarse: el **campo cercano**, el de las tarjetas sin contacto. Más allá está la radiación. Para un dipolo corto de longitud $\ell\ll\lambda$, con corriente máxima $I_0$ uniforme,`,
{f:r`P=\tfrac12R_rI_0^2\qquad R_r=80\pi^2\left(\frac{\ell}{\lambda}\right)^2\ud{\Omega}`},
r`$R_r$ es la **resistencia de radiación**. Con $\ell=\frac{\lambda}{100}$, $0,08\ud{\Omega}$, y casi toda la potencia se pierde en calor en el cable. El dipolo de media onda tiene $73\ud{\Omega}$ y es muy eficiente. Entre dos antenas de ganancias $G_e$ y $G_r$ separadas $d$, llega`,
{f:r`\frac{P_r}{P_e}=G_eG_r\left(\frac{\lambda}{4\pi d}\right)^2`},
r`la fórmula de **Friis**. La sonda Voyager 1, a más de $24\,000$ millones de kilómetros, transmite con unos $20\ud{W}$, y aún se la oye con antenas de $70\ud{m}$.`]}]},
formulas:[
{n:'Velocidad de la luz',f:r`c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}`,d:r`En un medio, $\frac{c}{\sqrt{\varepsilon_r\mu_r}}$.`},
{n:'Relación entre los campos',f:r`E_0=cB_0`,d:'Perpendiculares entre sí, y en fase.'},
{n:'Intensidad',f:r`I=\frac{E_0^2}{2\mu_0c}`,d:r`Media en un ciclo. $E_0$, amplitud.`},
{n:'Presión de radiación',f:r`p=\frac Ic`,d:'Si se absorbe. El doble si se refleja.'},
{n:'Fórmula de Larmor',f:r`P=\frac{q^2a^2}{6\pi\varepsilon_0c^3}`,d:'Velocidades pequeñas frente a la de la luz.'}],
ejemplo:{t:'La luz del Sol y una vela solar',p:[
r`Con $1361\ud{W/m^2}$ junto a la Tierra, halla las amplitudes de los campos y la presión sobre un espejo. Una vela solar de $200\ud{m^2}$ perfectamente reflectante mueve una nave de $5,0\ud{kg}$. ¿Qué aceleración le da, y cuánto cambia su velocidad en un mes?`,
{pasos:[
['Campo eléctrico',r`$\sqrt{2\cdot4\pi\cdot10^{-7}\cdot3\cdot10^8\cdot1361}=1013\ud{V/m}$.`],
['Campo magnético',r`$\frac{1013}{3\cdot10^8}=3,4\ud{\mu T}$, quince veces menos que el de la Tierra.`],
['Presión al reflejar',r`$\frac{2\cdot1361}{3\cdot10^8}=9,1\ud{\mu Pa}$.`],
['Aceleración',r`$\frac{9,1\cdot10^{-6}\cdot200}{5,0}=3,6\cdot10^{-4}\ud{m/s^2}$.`],
['En 30 días',r`$3,6\cdot10^{-4}\cdot2,59\cdot10^6=940\ud{m/s}$.`]]}],
fin:['Casi un kilómetro por segundo sin gastar una gota de combustible. La fuerza es menor que el peso de un grano de arroz, pero no se acaba nunca.'],
comprueba:[['sqrt(2*4e-7*pi*1[T*m/A]*2.998e8[m/s]*1361[W/m^2])',1012.7,'V/m'],['sqrt(2*4e-7*pi*1[T*m/A]*2.998e8[m/s]*1361[W/m^2])/(2.998e8[m/s])',3.378,'μT'],['2*1361[W/m^2]/(2.998e8[m/s])',9.079,'μPa'],['2*1361[W/m^2]/(2.998e8[m/s])*200[m^2]/(5[kg])*30[d]',941,'m/s'],['80*pi^2/100^2',0.0790,'']]},
ejercicios:[
{nivel:'base',p:'Una emisora de FM emite a 100 MHz. ¿Qué longitud de onda tiene?',calc:'3e8[m/s]/(100[MHz])',r:3,u:'m',pista:r`$\lambda=\frac cf$.`,sol:r`$\frac{3\cdot10^8}{10^8}=3\ud{m}$.`},
{nivel:'base',p:'Un horno microondas trabaja a 2,45 GHz. ¿Cuánto mide su onda, en centímetros?',calc:'3e8[m/s]/(2.45[GHz])',r:12.2,u:'cm',pista:'Divide la velocidad entre la frecuencia.',sol:r`$\frac{3\cdot10^8}{2,45\cdot10^9}=0,122\ud{m}=12,2\ud{cm}$. Por eso no sale por los agujeritos de la puerta.`},
{nivel:'intermedio',p:'¿Qué amplitud de campo magnético tiene una onda con un campo eléctrico de 60 V/m? En microteslas.',calc:'60[V/m]/(3e8[m/s])',r:0.2,u:'μT',pista:r`$B_0=\frac{E_0}{c}$.`,sol:r`$\frac{60}{3\cdot10^8}=2\cdot10^{-7}\ud{T}=0,2\ud{\mu T}$.`},
{nivel:'intermedio',p:'Un láser de 1 kW incide en una superficie que lo absorbe. ¿Qué fuerza hace, en micronewtons?',calc:'1[kW]/(2.998e8[m/s])',r:3.34,u:'μN',pista:r`$F=\frac Pc$.`,sol:r`$\frac{1000}{2,998\cdot10^8}=3,34\cdot10^{-6}\ud{N}=3,34\ud{\mu N}$.`},
{nivel:'carrera',p:'Un electrón sufre una aceleración de 10²⁰ m/s². ¿Qué potencia radia, en femtovatios?',calc:'(1.602e-19[C]*1e20[m/s^2])^2/(6*pi*8.854e-12[F/m]*(2.998e8[m/s])^3)',r:57.1,u:'fW',pista:'Fórmula de Larmor.',sol:r`$\frac{(1,602\cdot10^{-19}\cdot10^{20})^2}{6\pi\cdot8,854\cdot10^{-12}\cdot2,695\cdot10^{25}}=5,71\cdot10^{-14}\ud{W}=57,1\ud{fW}$.`},
{nivel:'carrera',p:'Un router emite 100 mW a 2,4 GHz con antenas de ganancia 1. ¿Qué potencia recibe un portátil a 10 m, en nanovatios?',calc:'100[mW]*(3e8[m/s]/(2.4[GHz])/(4*pi*10[m]))^2',r:98.9,u:'nW',pista:'Fórmula de Friis.',sol:r`$\lambda=0,125\ud{m}$. $0,1\cdot\left(\frac{0,125}{125,7}\right)^2=9,89\cdot10^{-8}\ud{W}=98,9\ud{nW}$. Y le sobra.`}],
errores:[
['Meter en el mismo saco toda la radiación','La de un móvil no ioniza. La de los rayos X, sí. Cuenta la energía de cada fotón.'],
['Dibujar E y B desfasados un cuarto de ciclo','En el vacío van en fase. Eso ocurre en las ondas estacionarias.'],
['Pensar que una carga con velocidad constante emite ondas','Tiene que acelerar.']],
test:[
['base','¿Qué distingue a los rayos X de las ondas de radio?',['La velocidad en el vacío','La frecuencia','El medio en que viajan'],1,'Son la misma clase de onda.'],
['base','¿Cuál es ionizante?',['El wifi','El infrarrojo','El ultravioleta más energético'],2,'Sus fotones arrancan electrones.'],
['base','¿Qué produce una onda electromagnética?',['Una carga que acelera','Una carga quieta','Un imán quieto'],0,'Como los electrones que van y vienen en una antena.'],
['intermedio','¿Cómo son los campos de una onda plana en el vacío?',['Paralelos','Perpendiculares y en fase','Perpendiculares y desfasados un cuarto'],1,r`$E_0=cB_0$.`],
['intermedio','¿Qué presión hace la luz sobre un espejo, comparada con una superficie negra?',['El doble','La misma','Ninguna'],0,'El momento cambia de signo.'],
['intermedio','Te alejas diez veces de una antena. ¿Cuánto baja el campo eléctrico?',['Cien veces','No baja','Diez veces'],2,'La intensidad baja cien, y el campo, su raíz.'],
['carrera','¿Cómo depende de la frecuencia la potencia que emite un dipolo dado?',['De forma lineal','Con el cuadrado','Con la cuarta potencia'],2,'La aceleración va con el cuadrado, y la potencia, con el cuadrado de esta.'],
['carrera','¿Por qué es ineficiente una antena mucho más corta que la onda?',['Su resistencia de radiación es muy pequeña','Emite en una dirección equivocada','No admite corriente alterna'],0,'La potencia se pierde en el cable.'],
['carrera','¿Qué problema planteaba la fórmula de Larmor al átomo clásico?',['No permitía la carga del protón','El electrón caería al núcleo','El átomo no emitiría nunca luz'],1,'En una cienmilmillonésima de segundo.']],
resumen:['La luz, la radio y los rayos X son ondas electromagnéticas de distinta frecuencia.',r`En el vacío van a $\frac{1}{\sqrt{\mu_0\varepsilon_0}}$, con $E_0=cB_0$, transversales y en fase.`,r`Llevan energía, $\frac{E_0^2}{2\mu_0c}$, y momento, que ejerce una presión $\frac Ic$.`,'Las emiten las cargas que aceleran.'],
fuentes:[['OpenStax · Física universitaria, 16.2 Ondas electromagnéticas planas',OS+'16-2-ondas-electromagneticas-planas'],['OpenStax · Física universitaria, 16.4 Momento y presión de radiación',OS+'16-4-momento-y-presion-de-radiacion'],['OpenStax · Física universitaria, 16.5 El espectro electromagnético',OS+'16-5-el-espectro-electromagnetico'],['Wikipedia · Radiación electromagnética',wiki('Radiaci%C3%B3n_electromagn%C3%A9tica')]]
})
