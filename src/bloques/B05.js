// Bloque B05 · Evolución
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const BIO=(n,t,s)=>[`OpenStax · Biology 2e, ${n} ${t} (en inglés)`,'https://openstax.org/books/biology-2e/pages/'+s]
const wiki=(t,u)=>['Wikipedia · '+t,'https://es.wikipedia.org/wiki/'+u]


ampliar('B05.01',{
minutos:50,
pregunta:'¿Cómo sabemos que las ballenas tuvieron patas?',
clave:r`Porque hay fósiles con patas, porque sus embriones empiezan a formarlas, porque conservan huesecillos de la cadera y porque su ADN las coloca junto al hipopótamo. Son cuatro pistas independientes que señalan lo mismo. La **evolución**, el cambio heredable de las poblaciones con el tiempo, es un hecho observado. La teoría explica cómo ocurre.`,
objetivos:['Distinguir hecho, teoría e hipótesis en biología.','Reconocer homologías, analogías y vestigios.','Relacionar fósiles, ADN y geografía.','Medir ritmos de cambio.'],
requiere:['B04.08'],
abre:['B05.02','B05.07','B05.09'],
matematicas:[
{t:'Porcentajes de un número enorme',p:[
r`Un $1,2\ud{\%}$ de $3000$ millones de letras son $0,012\cdot3000=36$ millones. Un porcentaje pequeño puede esconder muchos cambios.`]},
{nivel:'intermedio',t:'Logaritmo de un cociente',p:[
r`Para medir cambios de tamaño se usa $\ln\frac{x_2}{x_1}$. Así, crecer un $20\ud{\%}$ cuenta igual en un ratón que en un elefante: $\ln1,2=0,18$ en los dos casos.`]}],
niveles:{
base:[
{t:'Cinco clases de pruebas',p:[
{tabla:{cab:['Prueba','Ejemplo'],filas:[['Fósiles en orden','Peces antes que anfibios, anfibios antes que mamíferos. Nunca un conejo entre trilobites'],['Órganos con el mismo plan','El brazo humano, el ala del murciélago y la aleta de la ballena tienen los mismos huesos'],['Restos sin su función antigua','Las caderas de la ballena, los ojos ciegos de peces de cueva'],['Geografía','Los pinzones de Galápagos se parecen a los de la América cercana'],['ADN','Cuanto más parecidos dos seres, más parecidas sus secuencias']]}},
'Lo convincente es que coinciden. El árbol que sale de los huesos y el que sale de los genes cuentan casi la misma historia, y nadie los pudo poner de acuerdo.']},
{t:'La evolución se ve',p:[
'No hace falta esperar millones de años. Las bacterias se vuelven resistentes a un antibiótico en semanas. En las islas Galápagos, Peter y Rosemary Grant midieron pinzones durante cuarenta años. En la sequía de 1977 murieron los de pico pequeño, que no abrían las semillas duras, y la generación siguiente nació con el pico medio milímetro más grueso.',
'En lenguaje corriente, **teoría** significa suposición. En ciencia es la explicación mejor apoyada de un conjunto de hechos, como la teoría de la gravedad.',
'Un individuo no evoluciona. Evoluciona la población, generación tras generación. Y no hay una meta: una bacteria de hoy ha evolucionado durante tanto tiempo como tú.']}],
intermedio:[
{t:'Parecerse por familia o por oficio',p:[
'Dos rasgos son **homólogos** si vienen del mismo antepasado, aunque ahora sirvan para cosas distintas. Son **análogos** si se parecen por hacer el mismo trabajo. El ala de un ave y la de una mosca son análogas. La aleta de un tiburón y la de un delfín, también. Eso es **convergencia**.',
'Depende del nivel al que se mire. Las alas de aves y murciélagos son homólogas como brazos y análogas como alas.',
'Hay homologías ridículas de puro inútiles, y son las mejores pruebas. El nervio laríngeo recurrente va del cerebro a la laringe dando la vuelta por debajo de un vaso del corazón. En la jirafa recorre más de cuatro metros para salvar unos centímetros. En los peces era un camino recto.']},
{t:'Fósiles intermedios',p:[
'En 2004, un equipo buscó un pez con rasgos de animal terrestre. Sabía que debía de tener unos 375 millones de años y buscó rocas de esa edad y de río en el Ártico canadiense. Encontró a **Tiktaalik**, con escamas y aletas, pero también con cuello y muñecas. Una teoría que predice dónde cavar es una buena teoría.',
{figura:esquema({alto:170,titulo:'Algunos fósiles entre los mamíferos terrestres y las ballenas',piezas:[['flecha',30,90,530,90,''],['circulo',70,90,8,{relleno:'var(--c1)'}],['circulo',190,90,8,{relleno:'var(--c1)'}],['circulo',310,90,8,{relleno:'var(--c1)'}],['circulo',430,90,8,{relleno:'var(--c1)'}],['texto',70,60,'Pakicetus'],['texto',190,60,'Ambulocetus'],['texto',310,60,'Rodhocetus'],['texto',430,60,'Basilosaurus'],['texto',70,120,'50 Ma'],['texto',190,120,'49 Ma'],['texto',310,120,'47 Ma'],['texto',430,120,'40 Ma'],['texto',250,152,'patas largas → patas diminutas']]}),pie:'Fechas aproximadas en millones de años (Ma). Son parientes de la línea, no una fila de abuelos.'}]}],
carrera:[
{t:'Errores compartidos',p:[
r`Los fallos prueban más que los aciertos. Nuestro gen **GULO**, que en otros mamíferos fabrica vitamina C, está roto. También lo está en chimpancés, gorilas y otros primates, con varios de los mismos destrozos. Si cada especie se hubiera hecho por separado, no habría motivo para copiar el error.`,
r`Los **retrovirus endógenos** son virus que se colaron en células germinales. Hay miles de sitios donde insertarse. Humanos y chimpancés comparten casi todas sus inserciones en el mismo punto exacto, con el patrón anidado que predice un árbol.`,
r`¿Cuánto vale que dos árboles coincidan? Con 10 especies hay más de dos millones de árboles posibles sin raíz ([[B05.07]]). Que dos conjuntos de datos independientes den el mismo por azar tiene una probabilidad de $5\cdot10^{-7}$.`]},
{t:'El ritmo del cambio',p:[
{f:r`d=\frac{\ln x_2-\ln x_1}{\Delta t}`},
r`Con $\Delta t$ en millones de años se expresa en **darwins**. Un diente que pasa de 10 a 12 milímetros en 2 millones de años cambia a $0,09$ darwins. En experimentos y especies introducidas se miden miles o decenas de miles.`,
r`La paradoja se resuelve al ver que el cambio va y viene. Los picos de los pinzones crecieron en 1977 y menguaron años después, con lluvias. La media a largo plazo oculta idas y vueltas. Por eso los ritmos parecen menores cuanto más tiempo se mira.`]},
{t:'Evolución en el laboratorio',p:[
r`Richard Lenski puso a crecer en 1988 doce poblaciones iguales de *E. coli*. Cada día se pasa una centésima a un frasco nuevo, unas 6,6 generaciones. Se congela una muestra cada 500, y se puede competir contra el propio antepasado. Todas han aumentado su eficacia, y siguen haciéndolo después de más de 70 000 generaciones, cada vez más despacio.`,
r`Una sola población aprendió, hacia la generación 31 000, a comer **citrato** en presencia de oxígeno. Al repetir desde los congelados, solo lo lograba si se partía de muestras posteriores a cierto momento. Había hecho falta antes una mutación que por sí sola no se notaba. La historia pesa.`,
{nota:'La evolución explica la diversidad a partir de los primeros seres vivos. El origen de la vida es otra pregunta, relacionada y menos resuelta ([[B01.10]]).'}]}]},
formulas:[
{n:'Ritmo en darwins',f:r`d=\frac{\ln x_2-\ln x_1}{\Delta t}`,d:r`$\Delta t$ en millones de años. $x$ es una medida lineal, como una longitud.`},
{n:'Edad por sedimentación',f:r`t=\frac hv`,d:r`$h$ es el espesor de la capa y $v$ el ritmo de depósito. Es una estimación: el ritmo cambia y hay huecos.`},
{n:'Árboles sin raíz',f:r`(2n-5)!!=1\cdot3\cdot5\cdots(2n-5)`,d:r`Número de árboles distintos para $n$ especies.`}],
ejemplo:{t:'¿Qué diferencia hay entre dos especies hermanas?',p:[
r`El ADN alineable de humanos y chimpancés difiere en el $1,2\ud{\%}$ de las letras. Se alinean unos $2700$ millones. La separación fue hace unos 6,5 millones de años. ¿Cuántos cambios hubo por línea y por generación de 25 años?`,
{pasos:[
['Diferencias',r`$0,012\cdot2700=32,4$ millones.`],
['Por línea',r`La mitad en cada una: $16,2$ millones.`],
['Generaciones',r`$\frac{6\,500\,000}{25}=260\,000$.`],
['Por generación',r`$\frac{16,2\cdot10^6}{260\,000}=62$ cambios que se fijan.`]]}],
fin:[r`Cada niño nace con unas 60 a 70 mutaciones nuevas en sus dos genomas, unas 30 por juego de cromosomas. La cuenta sale del mismo orden, unas dos veces mayor. Parte de la diferencia ya existía en la población antepasada, como se explica en [[B05.08]].`],
comprueba:[['0.012*2700',32.4,''],['0.012*2700e6/2/(6.5e6/25)',62.3,''],['ln(12/10)/2',.0912,'']]},
ejercicios:[
{nivel:'base',p:'Dos especies difieren en el 2 % de un tramo de 500 000 letras. ¿Cuántas letras distintas hay?',calc:'0.02*500000',r:10000,u:'',pista:'Es un porcentaje.',sol:r`$0,02\cdot500\,000=10\,000$ letras.`},
{nivel:'base',p:'En el fondo de un lago se depositan 0,2 mm de barro al año. Un fósil está a 50 m de profundidad. ¿Cuántos años tiene, aproximadamente?',calc:'50[m]/(0.2[mm])',r:250000,u:'',pista:'Pasa los metros a milímetros.',sol:r`$\frac{50\,000}{0,2}=250\,000$ años, si el ritmo ha sido constante.`},
{nivel:'intermedio',p:'Una muela de caballo pasa de 10 a 12 mm de altura en 2 millones de años. ¿Qué ritmo es, en darwins?',calc:'ln(12/10)/2',r:.0912,u:'',pista:r`$\frac{\ln(x_2/x_1)}{\Delta t}$.`,sol:r`$\frac{\ln1,2}{2}=\frac{0,1823}{2}=0,0912$ darwins.`},
{nivel:'intermedio',p:'En 1977, el pico de los pinzones supervivientes medía 0,5 mm más que la media. La heredabilidad es 0,8. ¿Cuánto más grueso esperas el pico de los hijos, en milímetros?',calc:'0.8*0.5[mm]',r:.4,u:'mm',pista:'Es la ecuación del criador.',sol:r`$R=h^2S=0,8\cdot0,5=0,4\ud{mm}$. Es lo que se observó, más o menos.`},
{nivel:'carrera',p:'El experimento de Lenski avanza 6,64 generaciones al día. ¿Cuántos años de 365,25 días hacen falta para 75 000 generaciones?',calc:'75000/6.64/365.25',r:30.9,u:'',pista:'Primero, los días.',sol:r`$\frac{75\,000}{6,64}=11\,295$ días, $30,9$ años. En humanos serían casi dos millones de años.`},
{nivel:'carrera',p:'Hay 2 027 025 árboles sin raíz para 10 especies. ¿Qué probabilidad hay de que un segundo conjunto de datos dé el mismo árbol por azar, en partes por millón?',calc:'1/2027025*1e6',r:.493,u:'',pista:'Uno entre todos.',sol:r`$\frac{1}{2\,027\,025}=4,93\cdot10^{-7}$: $0,493$ por millón.`}],
errores:[
['Decir «es solo una teoría»','Confunde el uso corriente con el científico. Una teoría reúne y explica muchos hechos comprobados.'],
['Creer que venimos del chimpancé actual','Compartimos un antepasado que no era ni humano ni chimpancé.'],
['Pedir «el eslabón perdido»','Hay miles de fósiles intermedios. Cada hallazgo rellena un hueco y crea dos más pequeños.']],
test:[
['base','¿Quién evoluciona?',['Cada individuo durante su vida','La población','Solo los animales con huesos'],1,'Cambia lo que se hereda de una generación a otra.'],
['base','¿Qué indica que la ballena conserve huesos de cadera?',['Que sus antepasados tenían patas','Que está desarrollando patas','Que es un pez'],0,'Es un resto con otra función menor.'],
['base','El ala de una mosca y la de un gorrión son…',['homólogas','vestigios de un antepasado volador','análogas'],2,'Hacen lo mismo y tienen otro origen.'],
['intermedio','¿Por qué fue importante Tiktaalik?',['Porque es el antepasado directo de los humanos','Porque se encontró donde la teoría lo predecía','Porque vivió con dinosaurios'],1,'Edad y ambiente elegidos de antemano.'],
['intermedio','¿Qué explica el rodeo del nervio laríngeo?',['Que ayuda a tragar','Una mutación reciente en la jirafa','La historia desde los peces'],2,'El vaso y el nervio se alargaron juntos.'],
['intermedio','Un tiburón y un delfín se parecen por…',['convergencia','parentesco cercano','azar'],0,'El agua impone una forma.'],
['carrera','¿Por qué prueba parentesco un gen roto igual en dos especies?',['Porque los genes rotos se copian mejor','Porque las dos comen lo mismo','Porque es muy improbable el mismo fallo dos veces'],2,'No hay ventaja que lo explique.'],
['carrera','¿Por qué salen ritmos menores en intervalos largos?',['Porque el cambio va y viene','Porque los fósiles encogen con el tiempo','Porque antes había menos mutación'],0,'Las oscilaciones se cancelan en la media.'],
['carrera','¿Qué mostró la bacteria que come citrato al repetir el experimento?',['Que cualquiera lo logra en pocos días','Que dependía de mutaciones previas','Que venía de una contaminación'],1,'Solo lo repetían las muestras tardías.']],
resumen:['Fósiles, anatomía, geografía, embriones y ADN apuntan al mismo árbol.','La homología viene del parentesco y la analogía, del oficio común.','Los errores compartidos son pruebas muy fuertes.','La evolución se mide en directo en bacterias, pinzones y laboratorios.'],
fuentes:[BIO('18.1','Understanding Evolution','18-1-understanding-evolution'),BIO('20.2','Determining Evolutionary Relationships','20-2-determining-evolutionary-relationships'),wiki('Evolución biológica','Evoluci%C3%B3n_biol%C3%B3gica')]
})

ampliar('B05.02',{
minutos:60,
pregunta:'¿Sobrevive siempre el más fuerte?',
clave:r`No. Deja más descendientes el que mejor encaja en su ambiente, que puede ser el más pequeño, el más discreto o el que mejor coopera. La **selección natural** necesita tres cosas: que los individuos varíen, que la variación se herede y que influya en cuántos hijos quedan. Cuando se cumplen, el cambio es inevitable, y se puede calcular.`,
objetivos:['Enunciar las condiciones de la selección natural.','Calcular eficacias y coeficientes de selección.','Predecir el cambio de frecuencia de un alelo.','Distinguir selección direccional, estabilizadora y disruptiva.'],
requiere:['B04.08','B05.01'],
abre:['B05.03','B05.04','B05.05','B06.10'],
matematicas:[
{t:'Comparar con el mejor',p:[
r`La **eficacia relativa** se obtiene dividiendo entre la mayor. Si unas plantas dejan 100 semillas y otras 80, valen $1$ y $0,8$.`]},
{nivel:'intermedio',t:'Trabajar con cocientes',p:[
r`Si dos grupos crecen a ritmos fijos, su cociente se multiplica cada vez por lo mismo. Con $1$ resistente por cada $99$ y el resistente dejando el doble, tras $10$ generaciones hay $\frac{2^{10}}{99}=10,3$ resistentes por cada sensible. Para volver a porcentaje: $\frac{10,3}{11,3}=91\ud{\%}$.`]}],
niveles:{
base:[
{t:'La idea de Darwin y Wallace',p:[
{pasos:[
['Sobran crías','Nacen más de las que pueden vivir. Un bacalao pone millones de huevos.'],
['No son iguales','Hay diferencias, y parte se hereda.'],
['Unas dejan más hijos','Las que encajan mejor sobreviven o se reproducen más.'],
['La población cambia','Sus rasgos aumentan en la siguiente generación.']]},
'La jirafa no estiró el cuello para llegar a las hojas. Las que nacían con el cuello algo más largo dejaron más hijos. El ambiente no crea la mejora: elige entre lo que ya hay.',
'Charles Darwin y Alfred Russel Wallace lo presentaron en 1858. *El origen de las especies* salió un año después.']},
{t:'Tres maneras de elegir',p:[
{tabla:{cab:['Tipo','Quién gana','Ejemplo'],filas:[['Direccional','Un extremo','Bacterias resistentes'],['Estabilizadora','Los del medio','El peso al nacer: los muy pequeños y los muy grandes corren más riesgo'],['Disruptiva','Los dos extremos','Pinzones africanos de pico grande o pequeño, según la semilla']]}},
{figura:grafica({x:[-4,5],y:[0,.55],ejeX:'valor del carácter',ejeY:'proporción',titulo:'Efecto de tres tipos de selección sobre una campana inicial',series:[{f:x=>Math.exp(-x*x/2)/2.507,nombre:'antes'},{f:x=>Math.exp(-((x-1.5)**2)/2)/2.507,nombre:'direccional',raya:true},{f:x=>Math.exp(-x*x/1.2)/1.9416,nombre:'estabilizadora',raya:true}]}),pie:'La direccional mueve la campana. La estabilizadora la estrecha.'}]}],
intermedio:[
{t:'Ponerle números',p:[
r`La **eficacia biológica** $w$ es el número de descendientes que un genotipo aporta, comparado con el mejor. El **coeficiente de selección** es lo que pierde: $s=1-w$.`,
r`Con dos variantes que se copian enteras, como las bacterias, el cociente entre ventajosa y desventajosa se multiplica en cada generación por $\frac1{1-s}$:`,
{f:r`\frac{p_t}{q_t}=\frac{p_0}{q_0}\left(\frac1{1-s}\right)^t`},
'La curva tiene forma de S. Un alelo raro tarda mucho en notarse, cambia deprisa a frecuencias medias y vuelve a ir despacio al final.']},
{t:'Con parejas de alelos',p:[
r`En un diploide la selección actúa sobre genotipos. La frecuencia nueva de $a$ es`,
{f:r`q'=\frac{q^2w_{aa}+pq\,w_{Aa}}{\bar w}`},
r`donde $\bar w=p^2w_{AA}+2pqw_{Aa}+q^2w_{aa}$ es la eficacia media. Un alelo dominante ventajoso sube enseguida y se atasca cerca del final, porque el recesivo se esconde. Uno recesivo ventajoso hace lo contrario: casi no avanza mientras es raro.`]}],
carrera:[
{t:'Despedirse de un recesivo',p:[
r`Aunque un recesivo sea letal, desaparece muy despacio. Si $w_{aa}=0$,`,
{f:r`q_t=\frac{q_0}{1+tq_0}`},
r`Reducirlo a la mitad cuesta $\frac1{q_0}$ generaciones. Con $q_0=0,01$, cien: unos 2500 años en humanos.`,
r`Tampoco llega a cero, porque la mutación lo repone. Las dos fuerzas se equilibran en $\hat q=\sqrt{\frac\mu s}$ si es recesivo, y en $\frac{\mu}{hs}$ si daña algo al heterocigoto, con $h$ la parte del daño que sufre. Así se explican las frecuencias de muchas enfermedades genéticas.`]},
{t:'Lo que la selección maximiza',p:[
r`**Teorema de Fisher**: el aumento de eficacia media debido a la selección es igual a la varianza genética aditiva de la eficacia. Sin variación no hay avance. En la naturaleza la eficacia no sube sin parar, porque el ambiente empeora: cambian el clima, los rivales y los parásitos.`,
r`La selección actúa sobre individuos y no prevé el futuro. No conserva algo porque vaya a ser útil a la especie. Un parásito puede volverse tan dañino que acabe con su huésped y consigo mismo.`]},
{t:'Medirla en el campo',p:[
r`En el clásico de la mariposa del abedul, las formas negras pasaron en Mánchester de casi nada a un 98 % en medio siglo, con el hollín. Con las leyes de aire limpio volvieron las claras. Los experimentos originales de los años cincuenta fueron criticados por colocar mariposas en los troncos. Michael Majerus los repitió con casi 5000 ejemplares y mejor método, y los pájaros se comían más las negras en bosque limpio.`,
r`La mutación es la inserción de un elemento móvil en el gen *cortex*, ocurrida hacia 1819. Lande y Arnold enseñaron a medir la selección como la pendiente de la eficacia frente al rasgo. En los estudios reunidos hasta ahora, la mayoría de esas pendientes son modestas, y cambian de signo de un año a otro.`]}]},
formulas:[
{n:'Coeficiente de selección',f:r`s=1-w`,d:r`$w$ es la eficacia relativa. $s=0$ si no hay desventaja y $s=1$ si es letal.`},
{n:'Dos variantes sin sexo',f:r`\frac{p_t}{q_t}=\frac{p_0}{q_0}(1-s)^{-t}`,d:r`$p$ es la ventajosa. Vale para bacterias y, aproximadamente, para alelos sin dominancia con $s$ por copia.`},
{n:'Una generación en diploides',f:r`q'=\frac{q^2w_{aa}+pqw_{Aa}}{\bar w}`,d:'Parte de proporciones de Hardy-Weinberg al nacer.'},
{n:'Equilibrio entre mutación y selección',f:r`\hat q=\sqrt{\mu/s}`,d:r`Para un alelo del todo recesivo. $\mu$ es la tasa de mutación por generación.`}],
ejemplo:{t:'La fuerza que cambió una mariposa',p:[
r`Las mariposas negras, por un alelo dominante, pasaron del $1$ al $98\ud{\%}$ en 50 generaciones. ¿Cuánto valía $s$ para las claras?`,
{pasos:[
['Frecuencia inicial del alelo claro',r`$q_0=\sqrt{0,99}=0,995$.`],
['Final',r`$q_t=\sqrt{0,02}=0,1414$.`],
['Ecuación para un recesivo desfavorecido',r`Con $s$ no muy grande, $st=\frac1{q_t}-\frac1{q_0}+\ln\frac{q_0(1-q_t)}{q_t(1-q_0)}$.`],
['Sustituir',r`$7,071-1,005+\ln1207=6,066+7,096=13,16$.`],
['Resultado',r`$s=\frac{13,16}{50}=0,26$.`]]}],
fin:['Las claras dejaban una cuarta parte menos de descendientes. J. B. S. Haldane llegó en 1924 a un valor parecido y sorprendió a todos: se creía que la selección natural era siempre muy débil.'],
comprueba:[['(1/sqrt(0.02)-1/sqrt(0.99)+ln(sqrt(0.99)*(1-sqrt(0.02))/(sqrt(0.02)*(1-sqrt(0.99)))))/50',.263,''],['sqrt(0.02)',.1414,'']]},
ejercicios:[
{nivel:'base',p:'Unos conejos dejan 5 crías de media y otros 4. ¿Qué eficacia relativa tienen los segundos?',calc:'4/5',r:.8,u:'',pista:'Divide entre el mayor.',sol:r`$\frac45=0,8$. Su coeficiente de selección es $0,2$.`},
{nivel:'base',p:'De 1000 huevos de rana sobreviven hasta reproducirse 2. ¿Qué porcentaje muere antes?',calc:'(1000-2)/1000',r:99.8,u:'%',pista:'Mueren 998.',sol:r`$\frac{998}{1000}=99,8\ud{\%}$. Hay mucho donde elegir.`},
{nivel:'intermedio',p:'Un 1 % de las bacterias resiste un antibiótico. Las sensibles dejan la mitad de descendientes. ¿Qué porcentaje será resistente tras 10 generaciones?',calc:'2^10/99/(1+2^10/99)',r:91.2,u:'%',pista:'Trabaja con el cociente entre resistentes y sensibles.',sol:r`$\frac1{99}\cdot2^{10}=10,34$. $\frac{10,34}{11,34}=0,912$: un $91,2\ud{\%}$.`},
{nivel:'intermedio',p:'Los alelos A y a están al 50 %. Las eficacias son 1, 1 y 0,8 para AA, Aa y aa. ¿Qué frecuencia tendrá a en la generación siguiente?',calc:'(0.25*0.8+0.25)/(0.25+0.5+0.25*0.8)',r:.474,u:'',pista:r`Calcula $\bar w=0,95$.`,sol:r`$\frac{0,25\cdot0,8+0,25}{0,95}=\frac{0,45}{0,95}=0,474$.`},
{nivel:'carrera',p:'Un alelo recesivo letal tiene frecuencia 0,02. ¿Cuántas generaciones tarda en bajar a la mitad?',calc:'1/0.02',r:50,u:'',pista:r`$q_t=\frac{q_0}{1+tq_0}$.`,sol:r`Hay que doblar el denominador: $tq_0=1$ y $t=\frac1{0,02}=50$ generaciones.`},
{nivel:'carrera',p:'Un alelo recesivo letal aparece por mutación 4 veces por millón. ¿Qué porcentaje de alelos hay en equilibrio?',calc:'sqrt(4e-6)',r:.2,u:'%',pista:r`$\sqrt{\mu/s}$ con $s=1$.`,sol:r`$\sqrt{4\cdot10^{-6}}=0,002=0,2\ud{\%}$. La enfermedad aparecería en 4 de cada millón de nacidos, tantos como mutaciones nuevas.`}],
errores:[
['Decir que los animales se adaptan porque lo necesitan','La necesidad no produce mutaciones útiles. Se seleccionan las que aparecen.'],
['Confundir eficacia con fuerza o longevidad','Cuenta la descendencia. Vivir cien años sin hijos da eficacia cero, salvo por lo que se ayude a los parientes.'],
['Pensar que la selección trabaja por el bien de la especie','Actúa sobre diferencias entre individuos y genes, aunque perjudique al grupo.']],
test:[
['base','¿Qué hace falta para que haya selección natural?',['Que los individuos se peleen entre sí','Que el clima cambie de golpe','Variación heredable que afecte a los hijos que quedan'],2,'Sin una de las tres cosas no hay cambio.'],
['base','¿Qué tipo de selección favorece a los bebés de peso medio?',['La estabilizadora','La direccional','La disruptiva'],0,'Los dos extremos corren más riesgo.'],
['base','¿Qué mide la eficacia biológica?',['La fuerza','Los descendientes que se dejan','Los años que se vive'],1,'Siempre en comparación con otros.'],
['intermedio','¿Qué coeficiente de selección tiene un genotipo letal?',['1','0','0,5'],0,'No deja ningún descendiente.'],
['intermedio','¿Por qué tarda en subir un alelo recesivo ventajoso raro?',['Porque muta con facilidad','Porque se pierde en cada meiosis','Porque casi siempre está escondido en heterocigotos'],2,'La selección no lo ve.'],
['intermedio','¿Qué forma tiene la curva de un alelo que se impone?',['Una recta','Una S','Una campana'],1,'Lenta, rápida y lenta otra vez.'],
['carrera','¿Por qué no desaparece del todo un recesivo letal?',['Porque el ambiente lo protege','La mutación lo repone','Porque siempre da ventaja al heterocigoto'],1,'Se llega a un equilibrio.'],
['carrera','¿Qué necesita la selección para aumentar la eficacia media, según Fisher?',['Varianza genética aditiva en la eficacia','Una población pequeña y aislada','Mutaciones dirigidas'],0,'Sin variación no hay respuesta.'],
['carrera','¿Qué aportó Majerus al caso de la mariposa?',['Demostró que era un fraude','Descubrió que las orugas comían hollín','Repitió la prueba con un método mejor y la confirmó'],2,'Los pájaros comían más las que destacaban.']],
resumen:['Variación, herencia y distinta descendencia bastan para que haya selección.','El coeficiente s mide la desventaja, y las frecuencias cambian siguiendo una S.','Los recesivos dañinos se esconden y desaparecen muy despacio.','La selección no prevé el futuro ni trabaja para la especie.'],
fuentes:[BIO('18.1','Understanding Evolution','18-1-understanding-evolution'),BIO('19.3','Adaptive Evolution','19-3-adaptive-evolution'),wiki('Selección natural','Selecci%C3%B3n_natural')]
})

ampliar('B05.03',{
minutos:55,
pregunta:'¿Puede imponerse un rasgo por pura casualidad?',
clave:r`Sí, y en poblaciones pequeñas ocurre a menudo. La **deriva genética** es el cambio debido al azar de quién deja hijos. No busca nada y elimina variedad. La **mutación** la repone y el **flujo génico** la reparte entre poblaciones. Junto con la selección, son las cuatro fuerzas que mueven la evolución. En una población de veinte, el azar puede más que una ventaja del 1 %.`,
objetivos:['Explicar la deriva, los cuellos de botella y el efecto fundador.','Calcular la pérdida de diversidad y el tamaño efectivo.','Comparar deriva y selección.','Estimar cuánta migración mantiene unidas dos poblaciones.'],
requiere:['B04.08','B05.02'],
abre:['B05.06','B05.08','B14.10'],
matematicas:[
{t:'Azar en muestras pequeñas',p:[
r`Lanza una moneda 10 veces: sacar 7 caras es normal. Lánzala 1000 veces: sacar 700 es casi imposible. El azar se nota más cuantos menos intentos hay. Con los alelos pasa igual.`]},
{nivel:'intermedio',t:'Media armónica',p:[
r`Es el número de datos entre la suma de sus inversos. Para $1000$, $10$ y $1000$: $\frac{3}{0,001+0,1+0,001}=29,4$. Los valores pequeños mandan.`]}],
niveles:{
base:[
{t:'La lotería de los genes',p:[
'En una isla hay diez escarabajos, cinco verdes y cinco marrones. Alguien pisa a cuatro sin mirar y resulta que son verdes. La siguiente generación será casi toda marrón. El marrón no era mejor.',
'Eso es la deriva. En cada generación, unos alelos pasan más copias por suerte. Al cabo del tiempo, uno llega al 100 %, se **fija**, y el otro se pierde.',
{lista:['**Cuello de botella**: la población se reduce mucho. El guepardo pasó por alguno y es tan uniforme que muchos aceptan injertos de piel de otros.','**Efecto fundador**: unos pocos inician una población nueva. Entre los amish de Pensilvania es frecuente un síndrome con seis dedos que llevaba una pareja de fundadores.']}]},
{t:'Las otras dos fuerzas',p:[
'La **mutación** crea alelos nuevos ([[B02.04]]). Es rara, pero sin ella no habría nada que elegir.',
'El **flujo génico** es el paso de genes entre poblaciones: semillas que lleva el viento, animales que se mudan, personas que emigran. Las hace más parecidas.',
{tabla:{cab:['Fuerza','Variedad dentro','Diferencias entre poblaciones'],filas:[['Mutación','Aumenta','Aumenta despacio'],['Deriva','Disminuye','Aumenta'],['Flujo génico','Aumenta','Disminuye'],['Selección','Depende','Depende']]}}]}],
intermedio:[
{t:'Cuánta variedad se pierde',p:[
r`La **heterocigosidad** $H$ es la probabilidad de que dos alelos al azar sean distintos. En una población de $N$ reproductores, cada generación se pierde una parte $\frac1{2N}$:`,
{f:r`H_t=H_0\left(1-\frac1{2N}\right)^t`},
{figura:grafica({x:[0,100],y:[0,1],ejeX:'generaciones',ejeY:'variedad que queda',titulo:'Pérdida de heterocigosidad según el tamaño de la población',series:[{f:t=>(1-1/20)**t,nombre:'10 reproductores'},{f:t=>(1-1/100)**t,nombre:'50 reproductores'},{f:t=>(1-1/1000)**t,nombre:'500 reproductores'}]}),pie:'Con diez reproductores se pierde casi todo en cincuenta generaciones.'},
r`La probabilidad de que un alelo neutro acabe fijado es su frecuencia actual. Uno recién nacido tiene $\frac1{2N}$: casi siempre se pierde.`]},
{t:'Contar no basta',p:[
r`El **tamaño efectivo** $N_e$ es el de una población ideal que perdiera variedad al mismo ritmo. Suele ser bastante menor que el censo. Si se reproducen pocos machos,`,
{f:r`N_e=\frac{4N_mN_h}{N_m+N_h}`},
r`Con 10 machos y 40 hembras vale 32, no 50. Si el tamaño oscila, cuenta la media armónica: un solo año malo pesa durante siglos. En los humanos, $N_e$ ronda los $10\,000$, a pesar de los miles de millones que somos, porque nuestros antepasados fueron pocos.`]}],
carrera:[
{t:'¿Azar o ventaja?',p:[
r`Un alelo con ventaja $s$ se comporta casi como neutro si $|4N_es|\ll1$. En una población pequeña, mutaciones algo dañinas pueden fijarse y las algo buenas perderse. Kimura calculó la probabilidad de que se imponga una mutación nueva ventajosa:`,
{f:r`P\approx2s`},
r`Con una ventaja del $1\ud{\%}$, solo 2 de cada 100. Las otras 98 desaparecen en las primeras generaciones, cuando hay tan pocas copias que cualquier accidente las borra.`,
r`Hay un resultado elegante. En cada generación nacen $2N\mu$ mutaciones neutras y se fija una fracción $\frac1{2N}$. El producto es $\mu$. El ritmo de cambio neutro **no depende del tamaño** de la población, y de ahí sale el reloj molecular ([[B05.08]]).`]},
{t:'Un emigrante por generación',p:[
r`La deriva separa las poblaciones y la migración las junta. En el modelo de islas de Wright, con una parte $m$ de emigrantes por generación, el equilibrio es`,
{f:r`F_{ST}\approx\frac1{4N_em+1}`},
r`Depende de $N_em$, el **número** de emigrantes, y no de su proporción. Con uno por generación, $F_{ST}=0,2$. Es una regla útil en conservación: unos pocos traslados frenan la pérdida. La fórmula supone muchas islas iguales y en equilibrio, y por eso solo orienta.`]},
{t:'Rescatar genes',p:[
r`La pantera de Florida se quedó con unos 25 ejemplares, con defectos cardíacos y colas torcidas. En 1995 se llevaron ocho hembras de Texas. Las crías mestizas sobrevivieron más y la población se triplicó en una década. En Doñana se hizo algo parecido con el lince ibérico, llevando machos de Sierra Morena desde 2007.`,
r`Los riesgos son introducir enfermedades o romper adaptaciones locales. En la práctica, cuando dos poblaciones llevan poco tiempo separadas, los beneficios suelen superar con mucho al riesgo.`,
r`Se cita a menudo la regla **50/500**: un tamaño efectivo de 50 para evitar la consanguinidad a corto plazo y de 500 para no perder capacidad de adaptarse. Es una orientación de los años ochenta, y varios autores piden hoy doblar las dos cifras. Como el tamaño efectivo suele ser una décima parte del censo, 500 significa miles de animales.`]}]},
formulas:[
{n:'Pérdida de variedad',f:r`H_t=H_0\left(1-\frac1{2N_e}\right)^t`,d:'Sin mutación ni migración.'},
{n:'Tamaño efectivo con sexos desiguales',f:r`N_e=\frac{4N_mN_h}{N_m+N_h}`,d:'Machos y hembras que se reproducen de verdad.'},
{n:'Fijación de una mutación nueva',f:r`P_{\text{neutra}}=\frac1{2N},\quad P_{\text{ventajosa}}\approx2s`,d:r`La segunda pide $s$ pequeña y $4N_es$ bastante mayor que 1.`},
{n:'Equilibrio entre deriva y migración',f:r`F_{ST}\approx\frac1{4N_em+1}`,d:r`$N_em$ es el número de emigrantes por generación.`}],
ejemplo:{t:'Un rebaño con dos sementales',p:[
'Una raza de oveja en peligro tiene 100 hembras y 2 machos que cubren a todas. ¿Cuánta variedad pierde en 5 generaciones? ¿Y si se usaran 20 machos?',
{pasos:[
['Tamaño efectivo con 2',r`$\frac{4\cdot2\cdot100}{102}=7,84$.`],
['Queda tras 5 generaciones',r`$\left(1-\frac1{15,7}\right)^5=0,72$. Se pierde el 28 %.`],
['Con 20 machos',r`$N_e=\frac{4\cdot20\cdot100}{120}=66,7$.`],
['Queda',r`$\left(1-\frac1{133}\right)^5=0,963$. Se pierde menos del 4 %.`]]}],
fin:['Cambiar los machos cuesta poco y multiplica por ocho el tamaño efectivo. Por eso los programas de cría igualan el número de hijos de cada pareja.'],
comprueba:[['4*2*100/102',7.843,''],['(1-1/(2*4*2*100/102))^5',71.9,'%'],['(1-1/(2*4*20*100/120))^5',96.3,'%']]},
ejercicios:[
{nivel:'base',p:'Un alelo neutro tiene frecuencia 0,3. ¿Qué porcentaje de probabilidad tiene de acabar siendo el único?',calc:'0.3',r:30,u:'%',pista:'Coincide con su frecuencia.',sol:r`Un $30\ud{\%}$. El otro alelo gana el 70 % de las veces.`},
{nivel:'base',p:'En una colonia se reproducen 10 machos y 40 hembras. ¿Cuál es el tamaño efectivo?',calc:'4*10*40/50',r:32,u:'',pista:'Usa la fórmula de los sexos desiguales.',sol:r`$\frac{4\cdot10\cdot40}{50}=32$.`},
{nivel:'intermedio',p:'Una población tiene 25 reproductores durante 20 generaciones. ¿Qué porcentaje de su heterocigosidad conserva?',calc:'(1-1/50)^20',r:66.8,u:'%',pista:r`$\left(1-\frac1{2N}\right)^t$.`,sol:r`$0,98^{20}=0,668$: un $66,8\ud{\%}$.`},
{nivel:'intermedio',p:'El tamaño de una población fue 1000, 10 y 1000 en tres generaciones. ¿Cuál es el tamaño efectivo del periodo?',calc:'3/(1/1000+1/10+1/1000)',r:29.4,u:'',pista:'Media armónica.',sol:r`$\frac{3}{0,102}=29,4$. La media corriente, 670, engaña.`},
{nivel:'carrera',p:'Dos poblaciones intercambian un emigrante por generación. ¿Qué FST de equilibrio predice el modelo de islas?',calc:'1/(4*1+1)',r:.2,u:'',pista:r`$N_em=1$.`,sol:r`$\frac1{4+1}=0,2$.`},
{nivel:'carrera',p:'¿Cuántas veces más probable es que se fije una mutación con ventaja del 1 % que una neutra, en una población de 10 000?',calc:'2*0.01/(1/20000)',r:400,u:'',pista:r`Compara $2s$ con $\frac1{2N}$.`,sol:r`$\frac{0,02}{0,00005}=400$ veces. Aun así fracasa 98 de cada 100.`}],
errores:[
['Creer que todo rasgo extendido es útil','La deriva también fija rasgos neutros y hasta algo dañinos.'],
['Usar el censo como si fuera el tamaño efectivo','Muchos no se reproducen, y unos pocos dejan casi todas las crías.'],
['Pensar que la deriva necesita una catástrofe','Actúa siempre, en cada generación. Las catástrofes la aceleran.']],
test:[
['base','¿En qué población pesa más la deriva?',['En una de 20','En una de 2000','En una de 2 millones'],0,'El azar se nota en muestras pequeñas.'],
['base','¿Qué es el efecto fundador?',['La ventaja de los primeros nacidos','Que unos pocos inicien una población nueva','La extinción de una isla'],1,'Llevan solo parte de los alelos.'],
['base','¿Qué hace el flujo génico con dos poblaciones?',['Las separa','Elimina sus mutaciones','Las hace más parecidas'],2,'Mezcla sus alelos.'],
['intermedio','¿Qué valor pesa más en el tamaño efectivo a largo plazo?',['La generación con menos individuos','La generación con más individuos','La última generación'],0,'Es una media armónica.'],
['intermedio','¿Qué probabilidad tiene de fijarse un alelo neutro al 10 %?',['El 50 %','El 1 %','El 10 %'],2,'Es su frecuencia.'],
['intermedio','Dos machos cubren a cien hembras. El tamaño efectivo es cercano a…',['100','8','51'],1,'Manda el sexo con menos reproductores.'],
['carrera','¿Qué pasa con casi todas las mutaciones ventajosas nuevas?',['Se imponen con rapidez en unas generaciones','Se pierden por azar','Se vuelven dañinas'],1,'Solo se fija una fracción 2s.'],
['carrera','¿De qué depende el ritmo de sustitución neutra?',['Del tamaño de la población','De la selección en cada ambiente','De la tasa de mutación'],2,'El tamaño se cancela.'],
['carrera','En el modelo de islas, la diferencia entre poblaciones depende…',['del número de emigrantes','del porcentaje de emigrantes','de la distancia en kilómetros'],0,'Aparece el producto de tamaño y proporción.']],
resumen:['La deriva cambia frecuencias al azar y elimina variedad, sobre todo en poblaciones pequeñas.','El tamaño efectivo suele ser mucho menor que el censo.','Con 4Ns pequeño, el azar puede más que la selección.','Un emigrante por generación basta para frenar mucho la separación.'],
fuentes:[BIO('19.2','Population Genetics','19-2-population-genetics'),BIO('19.1','Population Evolution','19-1-population-evolution'),wiki('Deriva genética','Deriva_gen%C3%A9tica')]
})

ampliar('B05.04',{
minutos:55,
pregunta:'Si la evolución lleva tanto tiempo trabajando, ¿por qué te duele la espalda?',
clave:r`Porque trabaja remendando. Una **adaptación** es un rasgo moldeado por la selección porque ayudaba a dejar descendencia. No es perfecta: parte de lo que hay, paga unas ventajas con otras, llega tarde a los cambios y depende de mutaciones que quizá no aparezcan. Tu columna viene de un animal de cuatro patas y no se ha rediseñado.`,
objetivos:['Definir adaptación y ponerla a prueba.','Reconocer compromisos, restricciones y retrasos.','Calcular un polimorfismo equilibrado.','Usar la idea de estrategia estable.'],
requiere:['B05.02','B05.03'],
abre:['B05.05','B14.03','B11.09'],
matematicas:[
{t:'Buscar el mejor valor',p:[
r`Si cada huevo de más da crías con menos posibilidades, el número que sobrevive es huevos por supervivencia: $4\cdot0,8=3,2$; $6\cdot0,7=4,2$; $8\cdot0,4=3,2$. El mejor es el intermedio.`]},
{nivel:'intermedio',t:'El máximo de una parábola',p:[
r`$R=n\left(1-\frac nK\right)$ vale cero en $n=0$ y en $n=K$. Por simetría, el máximo está justo en medio, en $n=\frac K2$, y vale $\frac K4$.`]}],
niveles:{
base:[
{t:'Qué es una adaptación',p:[
'El pelaje blanco de la liebre ártica, la forma del cuerpo del vencejo o el veneno de una víbora son adaptaciones. Aumentaron porque ayudaban.',
'No todo lo útil es una adaptación para eso. Las plumas aparecieron en dinosaurios que no volaban, probablemente para abrigarse o lucirse, y después sirvieron para volar. A eso se le llama **exaptación**.',
'Tampoco todo rasgo tiene una utilidad. La sangre es roja porque la hemoglobina lo es, no para que se vea.']},
{t:'Por qué no somos perfectos',p:[
{tabla:{cab:['Límite','Ejemplo'],filas:[['Se parte de lo que hay','El ojo de los vertebrados tiene el cableado por delante de la retina y un punto ciego. El del pulpo, no'],['Una ventaja cuesta otra','Una cola enorme atrae a las hembras y a los tigres'],['El ambiente cambió','El gusto por el azúcar era útil cuando era escaso'],['Falta la variación','Ningún vertebrado tiene seis patas'],['El azar','En islas pequeñas se fijan rasgos que no ayudan']]}},
'La selección puede mejorar lo que hay. No puede empezar de cero ni empeorar un tiempo para mejorar después.']}],
intermedio:[
{t:'Cuando gana el del medio',p:[
r`El alelo S de la hemoglobina causa **anemia falciforme** en doble dosis. En dosis simple protege de la malaria grave. Donde hay malaria, el heterocigoto es el mejor. Si AA pierde $s$ y SS pierde $t$, el alelo S se queda en`,
{f:r`\hat q=\frac{s}{s+t}`},
r`Con $s=0,15$ y $t=1$ sale $0,13$, parecido a lo que hay en zonas de África. Es un **polimorfismo equilibrado**. La población paga un precio en cada generación, porque el mejor genotipo no se puede heredar puro.`,
{figura:grafica({x:[0,1],y:[0,1],ejeX:'frecuencia del alelo S',ejeY:'eficacia media',titulo:'Eficacia media de la población según la frecuencia del alelo S',series:[{f:q=>1-.15*(1-q)**2-q*q}],marcas:[{x:.1304,y:.8696,texto:'equilibrio'}]}),pie:'La selección lleva la población al punto más alto de la curva.'}]},
{t:'Compromisos',p:[
'David Lack observó en los años cuarenta que muchas aves ponen un número de huevos intermedio. Con más, no pueden alimentar a todos los pollos. A menudo ponen algo menos de lo que calcula el modelo, porque criar mucho un año acorta la vida.',
'Envejecer encaja en esta idea. Un alelo que ayuda a los 20 años y perjudica a los 70 se extiende, porque a los 70 quedan pocos hijos por tener ([[B10.09]]).']}],
carrera:[
{t:'Cómo se demuestra',p:[
r`Contar una historia verosímil no basta. Stephen Jay Gould y Richard Lewontin lo criticaron en 1979 con las enjutas de San Marcos: los triángulos entre arcos parecen hechos para los mosaicos, y son la consecuencia inevitable de poner una cúpula sobre arcos. Una hipótesis de adaptación necesita pruebas:`,
{lista:['**Experimento.** Alargar con plumas pegadas la cola de unos pájaros viuda y ver si consiguen más nidos en su territorio. Así lo hizo Malte Andersson en 1982.','**Comparación entre especies**, teniendo en cuenta el parentesco. Cien especies que heredaron el rasgo de un mismo antepasado cuentan como un caso, no como cien.','**Ingeniería.** Ver si la forma se acerca al óptimo calculado.','**Genes.** Buscar huellas de selección en el ADN.']}]},
{t:'Cuando lo mejor depende de los demás',p:[
r`John Maynard Smith y George Price llevaron la teoría de juegos a la biología en 1973. Dos animales disputan un recurso de valor $V$. El **halcón** pelea y, si pierde, paga $C$. La **paloma** amenaza y se retira. Si casi todos son palomas, conviene ser halcón, y al revés. Si $C>V$, la mezcla se estabiliza con una proporción de halcones`,
{f:r`p=\frac VC`},
r`Es una **estrategia evolutivamente estable**: cuando la siguen todos, ningún mutante hace algo mejor. Explica por qué los ciervos braman y miden fuerzas antes de clavarse las cuernas. En el lagarto *Uta* hay tres tipos de macho que se vencen en círculo, como piedra, papel y tijera, y se turnan en ser mayoría.`]},
{t:'Esperar la mutación',p:[
r`La población puede estar limitada por la falta de mutaciones. Cada generación aparecen $2N\mu$ copias de una mutación concreta, y se fija una parte $2s$. El tiempo medio de espera es $\frac{1}{4N\mu s}$. Una bacteria, con mil millones de individuos, tiene todas las mutaciones simples a diario. Un elefante, no. Por eso las plagas y los microbios nos adelantan siempre ([[B06.10]]).`,
r`Muchas adaptaciones rápidas usan alelos que ya estaban. Los peces espinosos marinos que quedaron en lagos al acabar la glaciación perdieron su coraza una y otra vez con el mismo alelo antiguo del gen *EDA*, presente a baja frecuencia en el mar.`]}]},
formulas:[
{n:'Equilibrio con heterocigoto superior',f:r`\hat q=\frac{s}{s+t}`,d:r`$q$ es la frecuencia del alelo cuyo homocigoto pierde $t$. El otro homocigoto pierde $s$.`},
{n:'Lastre en el equilibrio',f:r`L=\frac{st}{s+t}`,d:'Parte de la eficacia que pierde la población por producir homocigotos.'},
{n:'Halcones y palomas',f:r`p=\frac VC\quad(V<C)`,d:r`$V$ es el valor del recurso y $C$ el coste de una herida. Si $V\ge C$, todos halcones.`},
{n:'Espera de una mutación ventajosa',f:r`T\approx\frac{1}{2N\mu\cdot2s}`,d:'En generaciones, hasta que nace una copia que acabará imponiéndose.'}],
ejemplo:{t:'El precio de resistir la malaria',p:[
r`En una región con malaria, las eficacias son $0,85$ para AA, $1$ para AS y $0$ para SS. ¿Qué frecuencia alcanza S? ¿Cuántos bebés nacen con anemia falciforme? ¿Cuánto pierde la población?`,
{pasos:[
['Coeficientes',r`$s=0,15$, $t=1$.`],
['Equilibrio',r`$\hat q=\frac{0,15}{1,15}=0,130$.`],
['Recién nacidos SS',r`$0,130^2=0,0170$: 17 de cada 1000.`],
['Portadores',r`$2\cdot0,130\cdot0,870=0,227$, casi uno de cada cuatro.`],
['Lastre',r`$\frac{0,15\cdot1}{1,15}=0,130$: la población deja un 13 % menos que si todos fueran AS.`]]}],
fin:['Donde se elimina la malaria, el heterocigoto deja de tener ventaja y el alelo empieza a bajar. Entre los descendientes de africanos en Estados Unidos, su frecuencia es menor, en parte por eso y en parte por mezcla.'],
comprueba:[['0.15/1.15',.1304,''],['(0.15/1.15)^2',1.70,'%'],['2*(0.15/1.15)*(1/1.15)',22.7,'%']]},
ejercicios:[
{nivel:'base',p:'Un ave pone 5 huevos y saca adelante el 80 % de los pollos. Otra pone 8 y saca el 45 %. ¿Cuántos pollos más logra la primera, de media?',calc:'5*0.8-8*0.45',r:.4,u:'',pista:'Huevos por supervivencia.',sol:r`$5\cdot0,8=4$ y $8\cdot0,45=3,6$. La diferencia es $0,4$ pollos.`},
{nivel:'base',p:'En una población, el 24 % es AS y el 2 % SS. ¿Qué porcentaje de alelos es S?',calc:'0.02+0.24/2',r:14,u:'%',pista:'Los AS llevan una copia de dos.',sol:r`$2+\frac{24}{2}=14\ud{\%}$.`},
{nivel:'intermedio',p:'El homocigoto AA pierde un 10 % y el aa un 40 %, frente al heterocigoto. ¿Qué frecuencia de equilibrio tiene a?',calc:'0.1/(0.1+0.4)',r:.2,u:'',pista:r`$\frac{s}{s+t}$.`,sol:r`$\frac{0,1}{0,1+0,4}=0,2$.`},
{nivel:'intermedio',p:'La supervivencia de cada pollo es 1 − n/12, con n huevos. ¿Con cuántos huevos salen más pollos?',calc:'12/2',r:6,u:'',pista:'Es una parábola con ceros en 0 y 12.',sol:r`El máximo de $n\left(1-\frac n{12}\right)$ está en $n=6$. Salen $6\cdot0,5=3$ pollos.`},
{nivel:'carrera',p:'Un recurso vale 2 y una herida cuesta 8, en unidades de eficacia. ¿Qué porcentaje de halcones hay en equilibrio?',calc:'2/8',r:25,u:'%',pista:r`$\frac VC$.`,sol:r`$\frac28=0,25$: un $25\ud{\%}$.`},
{nivel:'carrera',p:'En una población de 100 000 animales, una mutación concreta aparece con tasa 10⁻⁸ y da una ventaja del 5 %. ¿Cuántas generaciones hay que esperar, de media, a que nazca una que se imponga?',calc:'1/(2*1e5*1e-8*2*0.05)',r:5000,u:'',pista:r`$\frac{1}{2N\mu\cdot2s}$.`,sol:r`Nacen $0,002$ por generación y se fija una de cada 10. $\frac{1}{0,0002}=5000$ generaciones.`}],
errores:[
['Inventar una utilidad para cada rasgo','Puede ser consecuencia de otro, herencia de un antepasado o azar. Hay que probarlo.'],
['Decir que un órgano está «diseñado»','La selección no planea. Conserva cambios que en su momento dieron más descendientes.'],
['Pensar que el equilibrio beneficia a todos','En el polimorfismo equilibrado siguen naciendo homocigotos enfermos en cada generación.']],
test:[
['base','¿Qué es una adaptación?',['Un cambio que hace un individuo durante su vida','Cualquier rasgo que tiene un ser vivo','Un rasgo que se extendió porque ayudaba a dejar hijos'],2,'Lo moldeó la selección.'],
['base','¿Por qué tenemos un punto ciego?',['Por cómo se formó el ojo en nuestros antepasados','Para descansar la vista','Por falta de luz'],0,'El nervio atraviesa la retina.'],
['base','Las plumas sirvieron antes para abrigar que para volar. ¿Cómo se llama?',['Convergencia','Exaptación','Deriva'],1,'Un rasgo que cambia de uso.'],
['intermedio','¿Por qué se mantiene el alelo de la anemia falciforme?',['Porque es dominante','Porque el portador resiste mejor la malaria','Porque no tiene efectos'],1,'El heterocigoto tiene ventaja.'],
['intermedio','Si desaparece la malaria, el alelo S…',['sube hasta el 100 %','se queda igual para siempre','baja despacio'],2,'Queda solo su desventaja.'],
['intermedio','¿Por qué un ave no pone todos los huevos que puede?',['Porque no podría alimentar a tantos pollos','Porque se quedaría sin espacio para los huevos','Porque le falta calcio'],0,'Hay un número intermedio mejor.'],
['carrera','¿Qué criticaron Gould y Lewontin?',['La existencia de la selección','Las explicaciones adaptativas sin pruebas','El uso de fósiles'],1,'Una historia verosímil no basta.'],
['carrera','¿Cuándo es estable una estrategia?',['Cuando ningún mutante la mejora si todos la siguen','Cuando da el máximo beneficio al grupo entero','Cuando nadie pelea'],0,'Puede no ser lo mejor para el conjunto.'],
['carrera','¿Por qué hay que tener en cuenta el parentesco al comparar especies?',['Porque los parientes viven siempre en el mismo sitio','Porque las especies cercanas no tienen fósiles','Porque un rasgo heredado de un antepasado cuenta una vez'],2,'Cien especies pueden ser un solo caso.']],
resumen:['Una adaptación se extendió por su efecto en la descendencia, y hay que demostrarlo.','La historia, los compromisos, el retraso y la falta de mutaciones limitan la perfección.','La ventaja del heterocigoto mantiene dos alelos y tiene un coste.','Si lo mejor depende de los demás, se busca una estrategia estable.'],
fuentes:[BIO('19.3','Adaptive Evolution','19-3-adaptive-evolution'),BIO('18.1','Understanding Evolution','18-1-understanding-evolution'),wiki('Adaptación biológica','Adaptaci%C3%B3n_biol%C3%B3gica')]
})

ampliar('B05.05',{
minutos:55,
pregunta:'¿Para qué quiere el pavo real una cola que le estorba?',
clave:r`Para tener hijos. Las hembras eligen a los más vistosos, y eso compensa el riesgo. Es la **selección sexual**. Hay otro comportamiento que parece ir contra la selección: ayudar a costa propia. Se entiende al mirar los genes. Una hermana comparte contigo la mitad, y ayudarla puede ser una forma de pasar tus alelos. Es la **selección de parentesco**.`,
objetivos:['Distinguir competencia entre rivales y elección de pareja.','Explicar señales costosas.','Calcular parentescos y aplicar la regla de Hamilton.','Explicar la cooperación entre no parientes.'],
requiere:['B05.04'],
abre:['B09.10','B14.03'],
matematicas:[
{t:'Mitades encadenadas',p:[
r`Cada paso de padre a hijo pasa la mitad de los genes. De abuelo a nieto son dos pasos: $\frac12\cdot\frac12=\frac14$. Si hay dos caminos, se suman: entre hermanos, por la madre $\frac14$ y por el padre $\frac14$, en total $\frac12$.`]},
{nivel:'intermedio',t:'Una desigualdad como regla',p:[
r`$rB>C$ quiere decir que el beneficio, rebajado por el parentesco, supera al coste. Con $r=\frac12$, hace falta un beneficio mayor que el doble del coste.`]}],
niveles:{
base:[
{t:'Dos maneras de conseguir pareja',p:[
'**Pelear con los rivales.** De ahí las cuernas del ciervo y el tamaño del elefante marino macho, tres o cuatro veces más pesado que la hembra. Unos pocos se quedan con casi todas.',
'**Gustar.** De ahí los colores, cantos y bailes. El pergolero construye una caseta y la decora con objetos azules.',
'Por lo general compiten más los machos y eligen más las hembras, porque un óvulo, un embarazo o una nidada cuestan mucho más que un espermatozoide. Cuando cuida el macho, se invierte: en los caballitos de mar y en las jacanas compiten más ellas.']},
{t:'Ayudar a la familia',p:[
'Una abeja obrera muere al picar para defender la colmena. No tiene hijos. Pero la reina es su madre, y las futuras reinas, sus hermanas. Al protegerlas pasan copias de sus genes.',
{tabla:{cab:['Parentesco','Parte de genes compartida por herencia'],filas:[['Gemelo idéntico','1'],['Madre, padre, hijo, hermano','1/2'],['Abuelo, tío, medio hermano','1/4'],['Primo hermano','1/8']]}},
'Se dice que el biólogo Haldane bromeaba con que daría la vida por dos hermanos o por ocho primos.']}],
intermedio:[
{t:'¿Por qué fiarse de una cola?',p:[
'Hay tres explicaciones, y no se excluyen.',
{lista:['**Señal costosa.** Solo un macho sano puede permitirse ese lastre. Amotz Zahavi lo llamó **hándicap**.','**Bola de nieve.** Si a las hembras les gusta una cola larga, sus hijos tendrán colas largas y gustarán, y sus hijas preferirán colas largas. Gusto y cola crecen juntos hasta que el coste los frena. Lo propuso Ronald Fisher.','**Gusto previo.** La preferencia ya existía por otro motivo. En peces guppy, el naranja recuerda a una fruta que comen.']},
r`La diferencia de éxito se mide. En una colonia de elefantes marinos, el 4 % de los machos fue padre del 88 % de las crías en un estudio clásico.`]},
{t:'La regla de Hamilton',p:[
{f:r`rB>C`},
r`$C$ son los hijos que pierde quien ayuda, $B$ los que gana quien recibe y $r$ su parentesco. William Hamilton la publicó en 1964.`,
r`Se ve en la práctica. En las ardillas de Belding, dan la alarma sobre todo las hembras con hijas y hermanas cerca, y corren más riesgo por ello. Los machos, que viven lejos de su familia, casi no avisan.`]}],
carrera:[
{t:'Sociedades de insectos',p:[
r`En abejas, avispas y hormigas los machos nacen de huevos sin fecundar y tienen un solo juego de genes. Dos hermanas reciben del padre exactamente lo mismo y de la madre la mitad:`,
{f:r`r=\tfrac12\cdot1+\tfrac12\cdot\tfrac12=\tfrac34`},
r`Se pensó que esto explicaba las obreras estériles. Hoy se le da menos peso. Con sus hermanos comparten solo $\frac14$, y la media es $\frac12$. Además, los termitas, con dos juegos en los dos sexos, también tienen obreras. Pesa más que las reinas ancestrales se aparearan **una sola vez**: así $r$ con los hermanos es tan alta como con los hijos propios. Lo confirma la comparación entre 267 especies publicada en 2008.`,
r`La reina de la abeja melífera se aparea con una docena de machos. El parentesco entre obreras baja a casi $0,3$, y las obreras **vigilan**: destruyen los huevos que ponen otras.`]},
{t:'Conflictos en la familia',p:[
r`Robert Trivers aplicó la misma cuenta a padres e hijos. Una madre está igual de emparentada con todos sus hijos. Cada hijo está emparentado consigo mismo al doble que con su hermano, y quiere más de lo que a la madre le conviene dar. En el embarazo, genes de la placenta heredados del padre empujan a sacar más recursos, y los de la madre frenan. Es una explicación de la impronta genómica ([[B04.03]]).`,
r`Fisher explicó por qué suele nacer la misma cantidad de machos y hembras. Si escasea un sexo, cada individuo de ese sexo tiene de media más hijos, y conviene producirlo. El equilibrio es gastar lo mismo en los dos.`]},
{t:'Cooperar con extraños',p:[
r`Entre no parientes funciona la **reciprocidad**: hoy por ti y mañana por mí. Exige encontrarse a menudo y recordar. Si la probabilidad de volver a verse es $w$, el toma y daca es estable cuando $wB>C$. Los vampiros comparten sangre con quien la compartió antes con ellos.`,
r`En los humanos añaden fuerza la reputación, las normas y el castigo. La selección entre **grupos** es posible en teoría, y su cuenta equivale a la de parentesco si se define bien $r$. Cuánto ha pesado en la naturaleza sigue en discusión.`]}]},
formulas:[
{n:'Parentesco',f:r`r=\sum\left(\tfrac12\right)^{L}`,d:r`Se suma por cada camino a través de un antepasado común, con $L$ pasos.`},
{n:'Regla de Hamilton',f:r`rB>C`,d:'Beneficio y coste en número de descendientes.'},
{n:'Hermanas en abejas con k padres',f:r`r=\frac14+\frac1{2k}`,d:'Con un solo padre, 3/4. Con muchos, se acerca a 1/4.'},
{n:'Reciprocidad',f:r`wB>C`,d:r`$w$ es la probabilidad de un nuevo encuentro.`}],
ejemplo:{t:'¿Criar o ayudar?',p:[
r`Un ave joven puede intentar criar por su cuenta y sacar de media $0,6$ pollos, o quedarse a ayudar a sus padres. Con su ayuda, ellos sacan $1,8$ pollos en vez de $1,0$. ¿Qué le conviene?`,
{pasos:[
['Coste de quedarse',r`$C=0,6$ hijos propios.`],
['Beneficio para los padres',r`$B=1,8-1,0=0,8$ pollos más.`],
['Parentesco',r`Los pollos son sus hermanos, igual de emparentados que sus hijos: por cada hermano de más pierde un hijo. En la cuenta, $\frac12\cdot0,8=0,4$ frente a $\frac12\cdot0,6=0,3$.`],
['Decisión','Ayudar pasa más copias de sus genes. Si uno de los padres ha muerto y hay padrastro, los pollos son medio hermanos: $\\frac14\\cdot0,8=0,2$, menor que $0,3$. Entonces conviene irse.']]}],
fin:['Los números son inventados, del orden de los medidos en abejarucos y otras aves con ayudantes. También influye que falte sitio donde criar: si marcharse no lleva a nada, quedarse cuesta poco.'],
comprueba:[['0.5*(1.8-1)',.4,''],['0.5*0.6',.3,''],['0.25*(1.8-1)',.2,'']]},
ejercicios:[
{nivel:'base',p:'¿Qué parte de los genes comparten por herencia dos primos hermanos?',calc:'2*(1/2)^4',r:.125,u:'',pista:'Dos abuelos comunes, y cuatro pasos por cada uno.',sol:r`$2\cdot\left(\frac12\right)^4=\frac18=0,125$.`},
{nivel:'base',p:'Una ardilla pierde de media 0,2 crías al dar la alarma y salva 1 cría de su hermana (parentesco 1/2 con ella). ¿Cuánto vale rB − C?',calc:'0.5*1-0.2',r:.3,u:'',pista:'Sustituye.',sol:r`$0,5\cdot1-0,2=0,3$. Es positivo: compensa avisar.`},
{nivel:'intermedio',p:'¿A cuántos primos hermanos hay que salvar para igualar el coste de perder la propia vida reproductiva entera?',calc:'1/(1/8)',r:8,u:'',pista:r`$rB=C$ con $r=\frac18$.`,sol:r`$B=\frac{1}{1/8}=8$ primos.`},
{nivel:'intermedio',p:'En una playa hay 100 elefantas marinas y 80 machos. El 4 % de los machos es padre del 88 % de las crías, una por hembra. ¿Cuántas crías tiene cada uno, de media?',calc:'88/(0.04*80)',r:27.5,u:'',pista:'Primero cuántos machos son.',sol:r`Son $3,2$ machos y $88$ crías: $\frac{88}{3,2}=27,5$ cada uno. Los otros 77 se reparten 12.`},
{nivel:'carrera',p:'Una reina de abeja se aparea con 10 machos que aportan por igual. ¿Qué parentesco medio tienen dos obreras?',calc:'1/4+1/20',r:.3,u:'',pista:r`$\frac14+\frac1{2k}$.`,sol:r`Por la madre, $\frac14$. Por el padre, $\frac12$ si es el mismo, una vez de cada diez: $0,05$. Total, $0,3$.`},
{nivel:'carrera',p:'Un favor cuesta 1 y beneficia 4. ¿Qué probabilidad mínima de volver a encontrarse hace estable la reciprocidad?',calc:'1/4',r:.25,u:'',pista:r`$wB>C$.`,sol:r`$w>\frac CB=0,25$. En una ciudad con mucho trato anónimo puede no cumplirse.`}],
errores:[
['Creer que el altruismo animal es calculado','Nadie hace cuentas. Los alelos que producen ese comportamiento se han extendido.'],
['Entender r como «porcentaje de ADN igual»','Todos los humanos compartimos más del 99,8 % de letras. r mide lo compartido por encima de la población, por herencia reciente.'],
['Usar estas ideas para justificar conductas humanas','Explicar un origen no dice qué está bien.']],
test:[
['base','¿Qué favorece la cola del pavo real?',['La huida de los depredadores','La elección de las hembras','La búsqueda de comida'],1,'Es selección sexual.'],
['base','¿Cuánto comparten dos hermanos de los mismos padres?',['Todos los genes','Un cuarto','La mitad'],2,'De media, por herencia.'],
['base','En los caballitos de mar cuida el macho. ¿Quién compite más por la pareja?',['Las hembras','Los machos','Los dos sexos por igual'],0,'Compite más quien invierte menos en cada cría.'],
['intermedio','¿Qué afirma la idea del hándicap?',['Que una señal cara es fiable','Que los machos débiles engañan siempre a las hembras','Que las señales no sirven'],0,'Solo un macho sano la soporta.'],
['intermedio','¿Qué ardillas dan más la alarma?',['Los machos recién llegados','Las hembras con parientes cerca','Las más jóvenes'],1,'Encaja con la regla de Hamilton.'],
['intermedio','Con r = 1/4, ¿cuánto beneficio hace falta por cada unidad de coste?',['Más de 2','Más de 1','Más de 4'],2,'rB tiene que superar a C.'],
['carrera','¿Por qué vigilan las obreras de la abeja melífera los huevos de otras?',['Porque están poco emparentadas con esos sobrinos','Porque los huevos de obrera son venenosos para la reina','Porque buscan alimento'],0,'La reina se aparea con muchos machos.'],
['carrera','¿Qué factor apoya más el origen de las obreras estériles?',['Que vivan en climas cálidos','Que el panal tenga celdas hexagonales','Que la reina ancestral se apareara una vez'],2,'El parentesco con hermanos era máximo.'],
['carrera','¿Por qué nace un número parecido de machos y hembras?',['Porque lo impone siempre la meiosis en cualquier especie','El sexo escaso tiene más hijos por individuo','Porque así crece más la especie'],1,'Es el argumento de Fisher.']],
resumen:['La selección sexual actúa por competencia entre rivales y por elección.','Las señales costosas, la bola de nieve y los gustos previos explican los adornos.','Ayudar compensa si el parentesco por el beneficio supera al coste.','La reciprocidad y la reputación sostienen la cooperación entre no parientes.'],
fuentes:[BIO('19.3','Adaptive Evolution','19-3-adaptive-evolution'),BIO('45.7','Behavioral Biology: Proximate and Ultimate Causes of Behavior','45-7-behavioral-biology-proximate-and-ultimate-causes-of-behavior'),wiki('Selección sexual','Selecci%C3%B3n_sexual')]
})

ampliar('B05.06',{
minutos:50,
pregunta:'¿Cómo se convierte una especie en dos?',
clave:r`Casi siempre, separándose. Un río, una isla o un cambio de costumbres corta el paso de genes. Cada lado acumula cambios propios. Cuando vuelven a encontrarse, ya no se cruzan, o sus crías no prosperan. La **especiación** suele durar cientos de miles o millones de años, aunque en las plantas puede ocurrir en una sola generación.`,
objetivos:['Comparar los conceptos de especie.','Clasificar las barreras entre especies.','Explicar la especiación con y sin separación geográfica.','Calcular aislamiento y ritmos de especiación.'],
requiere:['B05.03','B04.06'],
abre:['B05.07','B14.09'],
matematicas:[
{t:'Barreras en serie',p:[
r`Si la primera barrera deja pasar el $40\ud{\%}$ y la segunda, la mitad de lo que llega, pasa $0,4\cdot0,5=0,2$. Se han frenado los $0,8$ restantes. Se multiplica lo que pasa, no lo que se frena.`]},
{nivel:'intermedio',t:'Contar parejas',p:[
r`Con $K$ elementos se pueden formar $\frac{K(K-1)}{2}$ parejas. Con $20$ son $190$ y con $40$, $780$. Al doblar los elementos, las parejas casi se cuadruplican.`]}],
niveles:{
base:[
{t:'¿Qué es una especie?',p:[
'La definición más usada: un grupo de poblaciones que se cruzan entre ellas y dan crías fértiles, y no lo hacen con otros grupos. El caballo y el burro tienen crías, las mulas, casi siempre estériles. Son dos especies.',
'No sirve para todo. Las bacterias no se cruzan así, y de un fósil no se puede saber. Por eso hay más definiciones: por la forma, por el papel en el ambiente o por la historia que cuentan sus genes.',
'Que los bordes sean borrosos es lo esperable si unas especies salen de otras poco a poco.']},
{t:'Lo que las mantiene separadas',p:[
{tabla:{cab:['Barrera','Ejemplo'],filas:[['Lugar','Una vive en el agua y otra en los árboles'],['Época','Dos plantas que florecen en meses distintos'],['Comportamiento','Cada grillo canta a su manera'],['Mecánica','Las piezas no encajan'],['Gametos','El espermatozoide no reconoce el óvulo'],['Híbrido que no vive','El embrión muere'],['Híbrido estéril','La mula']],pie:'Las cinco primeras actúan antes de la fecundación. Las dos últimas, después.'}},
'Lo más corriente es la especiación **alopátrica**: una barrera geográfica separa dos poblaciones. Al cerrarse el istmo de Panamá, hace unos 3 millones de años, muchas gambas quedaron repartidas en dos mares. Hoy hay parejas de especies hermanas, una a cada lado.']}],
intermedio:[
{t:'Sin separarse del todo',p:[
'En la **simpátrica** no hay barrera geográfica. Una mosca americana ponía sus huevos en el espino. En el siglo XIX, algunas pasaron a los manzanos que habían llevado los colonos. Las manzanas maduran antes, cada mosca se aparea sobre su fruto, y los dos grupos ya son distintos en genes y calendario.',
'En la **parapátrica** las poblaciones se tocan. En la franja donde se mezclan hay híbridos, a veces durante milenios. En Europa, la corneja negra y la cenicienta tienen una de esas franjas.',
'Si los híbridos salen mal, conviene distinguir a los propios. La selección aumenta entonces las diferencias de canto o color justo donde conviven: es el **refuerzo**.']},
{t:'En una generación',p:[
r`La **alopoliploidía** une dos especies y duplica los cromosomas. La colza tiene 38: suma los 20 del nabo y los 18 de la col. Un híbrido corriente tendría 19, sin parejas, y sería estéril. Al duplicarse, cada cromosoma tiene compañero, y la planta ya no puede tener descendencia fértil con ninguno de sus padres.`,
{figura:esquema({alto:200,titulo:'Origen de la colza por alopoliploidía',piezas:[['trazo','M30 30h130v40h-130z',{relleno:'var(--c1)'}],['texto',95,55,'nabo, 2n = 20'],['trazo','M30 120h130v40h-130z',{relleno:'var(--c3)'}],['texto',95,145,'col, 2n = 18'],['flecha',165,55,215,88,''],['flecha',165,140,215,108,''],['trazo','M220 78h130v40h-130z',{relleno:'var(--c4)'}],['texto',285,94,'híbrido, 19'],['texto',285,110,'estéril'],['flecha',355,98,405,98,'duplica'],['trazo','M410 78h130v40h-130z',{relleno:'var(--c2)'}],['texto',475,103,'colza, 38']]}),pie:'Entre un 30 y un 70 % de las plantas con flor tiene alguna poliploidía en su historia, según cómo se cuente.'}]}],
carrera:[
{t:'¿Cómo aparece la incompatibilidad?',p:[
r`Parece imposible: un cambio que esteriliza nunca se extendería. La solución la dieron Bateson, **Dobzhansky** y **Muller**. Una población aabb se divide. En un lado aparece A y se fija; en el otro, B. Cada uno funciona con lo suyo. A y B nunca se han probado juntos hasta que se forma el híbrido, y fallan.`,
r`Con $K$ diferencias entre dos especies hay $\frac{K(K-1)}2$ parejas posibles. Las incompatibilidades crecen con el cuadrado del número de cambios, como una bola de nieve. En moscas y en tomates se ha observado esa aceleración.`,
r`**Regla de Haldane**: si un sexo de los híbridos falla, es el que tiene los dos cromosomas sexuales distintos. En los mamíferos, el macho; en las aves, la hembra. Un alelo recesivo dañino del X se nota si no hay otro X.`]},
{t:'Las fronteras tienen agujeros',p:[
r`Los genomas muestran cruces entre especies buenas. En las mariposas *Heliconius*, los dibujos de alarma han pasado de una especie a otra. Los osos polares y pardos se han cruzado. Nosotros llevamos genes neandertales ([[B05.10]]). Unas zonas del genoma pasan y otras quedan bloqueadas, las llamadas **islas de divergencia**.`,
r`Conviene cuidado al interpretarlas: también aparecen donde se recombina poco, sin que tengan que ver con el aislamiento.`]},
{t:'Radiaciones',p:[
r`Cuando un linaje encuentra muchos oficios vacantes, se multiplica: es una **radiación adaptativa**. En el lago Victoria viven unas 500 especies de cíclidos. El lago se secó hace unos $15\,000$ años y volvió a llenarse. Con un ritmo de especiación $\lambda$,`,
{f:r`N=N_0\,e^{\lambda t}`},
r`salen valores de los más altos conocidos en vertebrados. Los genomas indican que no partieron de cero: descienden de una mezcla de linajes de ríos cercanos, con mucha variación acumulada que se combinó de formas nuevas. Hoy se están perdiendo, por la perca del Nilo y porque en agua turbia las hembras no distinguen los colores.`]}]},
formulas:[
{n:'Aislamiento total',f:r`A=1-(1-A_1)(1-A_2)\cdots`,d:'Cada barrera actúa sobre lo que dejaron pasar las anteriores. De 0, ninguna, a 1, completo.'},
{n:'Incompatibilidades posibles',f:r`\frac{K(K-1)}{2}`,d:r`$K$ es el número de diferencias fijadas entre dos poblaciones.`},
{n:'Ritmo neto de diversificación',f:r`\lambda=\frac{\ln(N/N_0)}{t}`,d:'Especies nuevas menos extinguidas, por especie y millón de años.'},
{n:'Cromosomas de un alopoliploide',f:r`2n=2n_1+2n_2`,d:'Suma los de los dos padres, tras duplicar el híbrido.'}],
ejemplo:{t:'Dos mosquitos que ya casi no se cruzan',p:[
r`Dos formas de un insecto conviven. Por elegir plantas distintas, solo se encuentra el $30\ud{\%}$ de las parejas que cabría esperar. De esos encuentros, el canto distinto frena el $50\ud{\%}$. De los híbridos nacidos, muere el $20\ud{\%}$ más que de los puros. ¿Qué aislamiento total hay y qué barrera pesa más?`,
{pasos:[
['Lugar',r`Frena $0,70$. Pasa $0,30$.`],
['Canto',r`Frena la mitad de lo que llega: $0,15$ más. Pasa $0,15$.`],
['Híbridos',r`Frena el $20\ud{\%}$ de $0,15$: $0,03$. Pasa $0,12$.`],
['Total',r`$1-0,12=0,88$. El lugar aporta $0,70$ de esos $0,88$, el 80 %.`]]}],
fin:['Las barreras tempranas pesan más por actuar primero, aunque las tardías sean fuertes. Los datos son inventados para practicar el método.'],
comprueba:[['1-0.3*0.5*0.8',.88,''],['0.7/0.88',79.5,'%'],['18+20',38,'']]},
ejercicios:[
{nivel:'base',p:'Una especie tiene 2n = 14 y otra 2n = 28. ¿Cuántos cromosomas tendría su híbrido, sin duplicar?',calc:'14/2+28/2',r:21,u:'',pista:'Un gameto de cada una.',sol:r`$7+14=21$ cromosomas. Es impar: no puede emparejarlos todos.`},
{nivel:'base',p:'Si ese híbrido duplica sus cromosomas, ¿cuántos tiene la especie nueva?',calc:'2*21',r:42,u:'',pista:'Dobla.',sol:r`$2\cdot21=42$. Es lo que ocurrió con el trigo de pan.`},
{nivel:'intermedio',p:'Una barrera frena el 60 % de los cruces y la siguiente, el 50 % de los que quedan. ¿Qué aislamiento total hay, en %?',calc:'1-0.4*0.5',r:80,u:'%',pista:'Multiplica lo que pasa.',sol:r`Pasa $0,4\cdot0,5=0,2$. Se frena el $80\ud{\%}$.`},
{nivel:'intermedio',p:'Dos poblaciones de gambas del istmo de Panamá difieren un 4,2 % en un gen que cambia un 1,4 % por millón de años entre dos líneas. ¿Hace cuántos millones de años se separaron?',calc:'4.2/1.4',r:3,u:'',pista:'Divide.',sol:r`$\frac{4,2}{1,4}=3$ millones de años, la edad del istmo.`},
{nivel:'carrera',p:'Dos especies acumulan 20 diferencias. ¿Cuántas parejas de genes podrían ser incompatibles?',calc:'20*19/2',r:190,u:'',pista:r`$\frac{K(K-1)}2$.`,sol:r`$\frac{20\cdot19}2=190$ parejas.`},
{nivel:'carrera',p:'De 2 linajes de cíclidos salieron 500 especies en 15 000 años. ¿Cada cuántos años se doblaba el número de especies?',calc:'15000*ln(2)/ln(250)',r:1883,u:'',pista:'¿Cuántas duplicaciones hay de 2 a 500?',sol:r`$\frac{\ln250}{\ln2}=7,97$ duplicaciones. $\frac{15\,000}{7,97}=1883$ años.`}],
errores:[
['Pensar que hay un día en que nace una especie','Es un proceso gradual. Los casos intermedios no son un fallo de la definición.'],
['Creer que si hay híbridos no son especies distintas','Muchas especies buenas se cruzan de vez en cuando y siguen siendo diferentes.'],
['Decir que la especiación siempre es adaptación','Puede empezar por deriva, por un cambio cromosómico o por gustos de apareamiento.']],
test:[
['base','¿Por qué caballo y burro son especies distintas?',['Porque la mula suele ser estéril','Porque nunca se cruzan','Porque tienen colores distintos'],0,'Sus genes no se mezclan a la larga.'],
['base','¿Qué es la especiación alopátrica?',['La que ocurre en un solo árbol','La causada por poliploidía','La que empieza con una separación geográfica'],2,'La barrera corta el paso de genes.'],
['base','Dos plantas florecen en meses distintos. ¿Qué barrera es?',['Mecánica','De época','De híbrido estéril'],1,'Actúa antes de la fecundación.'],
['intermedio','¿Por qué la poliploidía crea especies tan deprisa?',['Porque aumenta mucho la mutación','Porque el nuevo tiene parejas y no es compatible con sus padres','Porque las plantas viven poco'],1,'Queda aislado de golpe.'],
['intermedio','¿Qué es el refuerzo?',['La mezcla de dos especies en una franja','El aumento de tamaño','Selección que aumenta las diferencias donde conviven'],2,'Evita producir híbridos malos.'],
['intermedio','¿Qué tipo de especiación ilustra la mosca del manzano?',['Simpátrica','Alopátrica por una isla','Por poliploidía'],0,'Vive en el mismo lugar, en otro fruto.'],
['carrera','En el modelo de Dobzhansky y Muller, ¿cuándo aparece el problema?',['Cuando A y B se juntan en el híbrido','En cuanto surge el alelo A','Cuando la población original se extingue'],0,'Nunca se habían probado juntos.'],
['carrera','En las aves, ¿qué sexo híbrido suele fallar?',['El macho','Los dos por igual','La hembra'],2,'Es ZW: la regla de Haldane.'],
['carrera','¿Qué ayudó a la radiación de los cíclidos del lago Victoria?',['Que el lago nunca se secó','La mezcla previa de linajes','La falta total de depredadores en el lago durante milenios'],1,'Aportó mucha variación de partida.']],
resumen:['Una especie es un conjunto con historia y genes propios, y sus límites pueden ser borrosos.','Las barreras actúan antes o después de la fecundación, y las primeras pesan más.','La separación geográfica es lo más común, y la poliploidía, lo más rápido.','Las incompatibilidades aparecen entre genes que nunca convivieron y crecen como una bola de nieve.'],
fuentes:[BIO('18.2','Formation of New Species','18-2-formation-of-new-species'),BIO('18.3','Reconnection and Speciation Rates','18-3-reconnection-and-speciation-rates'),wiki('Especiación','Especiaci%C3%B3n')]
})

ampliar('B05.07',{
minutos:60,
pregunta:'¿Quién es más pariente de un cocodrilo, un lagarto o una gallina?',
clave:r`La gallina. El parentesco se mide por lo reciente que es el antepasado común, no por el parecido. Una **filogenia** es una hipótesis sobre quién desciende de quién, dibujada como un árbol. Se construye con rasgos **nuevos compartidos** o comparando ADN con modelos matemáticos. Y siempre lleva una medida de su incertidumbre.`,
objetivos:['Leer un árbol sin caer en los errores comunes.','Reconocer grupos monofiléticos.','Construir un árbol sencillo por parsimonia o distancias.','Entender la máxima verosimilitud y el apoyo estadístico.'],
requiere:['B05.01'],
abre:['B05.08','B05.10','B08.01','B09.01'],
matematicas:[
{t:'Contar formas de unir',p:[
r`Con 3 especies hay 3 árboles con raíz. Al añadir la cuarta, puede ir en 5 sitios de cada uno: $3\cdot5=15$. La quinta, en 7: $105$. Se multiplican los impares.`]},
{nivel:'intermedio',t:'Verosimilitud',p:[
r`Es la probabilidad de haber obtenido estos datos si el modelo fuera cierto. Son números minúsculos y se usa su logaritmo, que es negativo. $-2490$ es mejor que $-2500$: $e^{10}$ veces, unas $22\,000$.`]}],
niveles:{
base:[
{t:'Cómo se lee',p:[
'Las puntas son especies. Cada unión, un **nodo**, es el último antepasado común de lo que sale de ella. Para comparar parentescos se busca el nodo más cercano, siguiendo las ramas hacia atrás.',
{figura:esquema({alto:230,titulo:'Árbol de cinco vertebrados',piezas:[['linea',40,120,90,120],['linea',90,60,90,200],['linea',90,200,430,200],['linea',90,60,170,60],['linea',170,30,170,105],['linea',170,30,430,30],['linea',170,105,250,105],['linea',250,65,250,145],['linea',250,65,430,65],['linea',250,145,330,145],['linea',330,110,330,165],['linea',330,110,430,110],['linea',330,165,430,165],['texto',475,34,'ratón'],['texto',475,69,'lagarto'],['texto',480,114,'cocodrilo'],['texto',475,169,'gallina'],['texto',475,204,'trucha'],['circulo',330,145,5,{relleno:'var(--c2)'}],['texto',300,190,'antepasado común de cocodrilo y ave']]}),pie:'Cocodrilo y gallina comparten un antepasado más reciente que cualquiera de los dos con el lagarto.'},
'Girar una rama no cambia nada. El orden de las puntas, de arriba abajo, tampoco significa nada. La trucha no es «más primitiva»: su línea lleva evolucionando el mismo tiempo.']},
{t:'Grupos de verdad',p:[
'Un **clado** incluye a un antepasado y a **todos** sus descendientes. Los mamíferos lo son. «Reptiles», si se deja fuera a las aves, no. Tampoco «peces», porque nosotros descendemos de uno.',
'Para formar grupos valen los rasgos **nuevos** compartidos. El pelo une a los mamíferos. Tener columna no sirve para separar a un ratón de una trucha, porque la tienen los dos desde antes.']}],
intermedio:[
{t:'El árbol más sencillo',p:[
'La **parsimonia** elige el árbol que necesita menos cambios. Se apunta en una tabla qué especie tiene cada rasgo, se prueba cada árbol y se cuentan los cambios.',
{tabla:{cab:['Rasgo','Trucha','Rana','Lagarto','Ratón'],filas:[['Cuatro patas','0','1','1','1'],['Huevo con amnios o embarazo','0','0','1','1'],['Pelo','0','0','0','1']],pie:'Con la trucha como referencia externa, el árbol (trucha, (rana, (lagarto, ratón))) explica todo con 3 cambios.'}},
'La especie de referencia, o **grupo externo**, dice qué estado es el antiguo. Sin ella el árbol no tiene raíz.']},
{t:'Con ADN',p:[
r`Se alinean las secuencias y se cuenta qué parte difiere, $p$. Como algunas letras cambian más de una vez, $p$ se queda corto. El modelo de **Jukes y Cantor** lo corrige:`,
{f:r`d=-\tfrac34\ln\left(1-\tfrac43p\right)`},
r`Con $p=0,20$ sale $d=0,23$. Los métodos de distancias unen primero los más cercanos. **Neighbor-joining** permite que unas ramas vayan más deprisa que otras; el método más simple, UPGMA, supone que todas van igual.`]}],
carrera:[
{t:'Verosimilitud y bayesianos',p:[
r`Los métodos actuales prueban árboles y calculan la probabilidad de las secuencias dado cada uno, con un modelo de cambio. La **máxima verosimilitud** se queda con el mejor. La inferencia **bayesiana** recorre muchos árboles y da la probabilidad de cada grupo.`,
r`No se pueden probar todos. Con $n$ especies hay $(2n-3)!!$ árboles con raíz. Con 20, unos $8\cdot10^{21}$. Se usan búsquedas que mejoran el árbol poco a poco, y pueden atascarse en uno bueno que no es el mejor.`,
r`Un modelo con más parámetros siempre ajusta mejor. Para no engañarse se penaliza cada parámetro $k$: $\mathrm{AIC}=2k-2\ln L$. Se elige el menor.`]},
{t:'¿Cuánto fiarse?',p:[
r`El **bootstrap** crea mil alineamientos nuevos sorteando columnas del original, con repetición, y hace el árbol de cada uno. Si un grupo sale en 950, su apoyo es del 95 %. Mide si los datos son coherentes, no si el árbol es verdadero. Un método equivocado puede dar un 100 % a un error.`,
r`Un error clásico es la **atracción de ramas largas**: dos linajes que cambian deprisa coinciden por azar en muchas letras y se unen sin ser parientes. Joseph Felsenstein demostró en 1978 que, en ese caso, añadir datos a la parsimonia aumenta la seguridad en el árbol falso.`]},
{t:'El árbol de los genes no es el de las especies',p:[
r`Los alelos pueden separarse antes que las especies. Si los antepasados estaban muy juntos en el tiempo, cada gen cuenta una historia algo distinta: es la **clasificación incompleta de linajes**. En cerca del 30 % de nuestro genoma, el gorila está más cerca del humano o del chimpancé de lo que ellos lo están entre sí. El árbol de las especies sale de la mayoría y de modelos que tienen esto en cuenta.`,
r`Otras causas son la duplicación de genes, los cruces entre especies y, en los microbios, el paso de genes entre vecinos. La base del árbol de la vida se parece más a una red ([[B06.05]]).`,
r`Las filogenias tienen usos prácticos: seguir un virus en una epidemia, atribuir el marfil decomisado a su zona de origen o decidir qué especies conservar para salvar más historia.`]}]},
formulas:[
{n:'Árboles con raíz',f:r`(2n-3)!!=1\cdot3\cdot5\cdots(2n-3)`,d:r`Para $n$ especies. Sin raíz son $(2n-5)!!$.`},
{n:'Distancia de Jukes y Cantor',f:r`d=-\tfrac34\ln\left(1-\tfrac43p\right)`,d:r`$p$ es la parte de letras distintas y $d$, los cambios por letra que hubo.`},
{n:'Criterio de Akaike',f:r`\mathrm{AIC}=2k-2\ln L`,d:r`$k$ parámetros y verosimilitud $L$. El modelo mejor es el de menor valor.`},
{n:'Error del apoyo bootstrap',f:r`\sqrt{\frac{b(1-b)}{B}}`,d:r`$b$ es el apoyo como fracción y $B$ el número de réplicas.`}],
ejemplo:{t:'Un árbol a mano con distancias',p:[
r`Las distancias entre cuatro especies, en cambios por cada 100 letras, son: A-B 4, A-C 10, B-C 10, A-D 20, B-D 20 y C-D 20. Construye el árbol por UPGMA.`,
{pasos:[
['Une los más cercanos','A y B, a distancia 4. Cada rama mide la mitad: 2.'],
['Nueva tabla','El grupo AB está a $\\frac{10+10}2=10$ de C y a 20 de D.'],
['Une otra vez','AB con C, a 10. El nodo está a 5 de las puntas.'],
['Último','ABC con D, a 20. La raíz está a 10.'],
['Fechar','Si A y B se separaron hace 1 millón de años, el nodo de C está a 2,5 y la raíz a 5.']]}],
fin:['Las distancias encajan perfectas porque todas las líneas van al mismo ritmo. Con datos reales no ocurre, y UPGMA puede dar un árbol equivocado. Neighbor-joining o la verosimilitud son mejores.'],
comprueba:[['(10+10)/2/2',5,''],['5/2*1',2.5,''],['20/2/2',5,''],['-0.75*ln(1-4/3*0.2)',.2326,'']]},
ejercicios:[
{nivel:'base',p:'¿Cuántos árboles con raíz distintos hay para 4 especies?',calc:'1*3*5',r:15,u:'',pista:r`$(2n-3)!!$.`,sol:r`$1\cdot3\cdot5=15$ árboles.`},
{nivel:'base',p:'Dos secuencias de 200 letras difieren en 12. ¿Qué porcentaje es?',calc:'12/200',r:6,u:'%',pista:'Divide.',sol:r`$\frac{12}{200}=6\ud{\%}$.`},
{nivel:'intermedio',p:'¿Cuántos árboles sin raíz hay para 6 especies?',calc:'1*3*5*7',r:105,u:'',pista:r`$(2n-5)!!$.`,sol:r`$1\cdot3\cdot5\cdot7=105$.`},
{nivel:'intermedio',p:'Dos secuencias difieren en el 30 % de las letras. ¿Qué distancia da Jukes y Cantor, en cambios por letra?',calc:'-0.75*ln(1-0.4)',r:.383,u:'',pista:r`$\frac43\cdot0,30=0,4$.`,sol:r`$-\frac34\ln0,6=0,383$. Hubo un 28 % más de cambios de los que se ven.`},
{nivel:'carrera',p:'Un modelo con 3 parámetros da ln L = −2500 y otro con 5 da −2490. ¿En cuánto mejora el AIC el segundo?',calc:'(2*3+5000)-(2*5+4980)',r:16,u:'',pista:'Calcula los dos y resta.',sol:r`$5006-4990=16$. Merece la pena la complejidad añadida.`},
{nivel:'carrera',p:'Un grupo aparece en 950 de 1000 réplicas. ¿Qué error típico tiene ese apoyo, en puntos porcentuales?',calc:'sqrt(0.95*0.05/1000)*100',r:.689,u:'',pista:r`$\sqrt{\frac{b(1-b)}{B}}$.`,sol:r`$\sqrt{\frac{0,0475}{1000}}=0,00689$, es decir, $0,689$ puntos. Más réplicas no arreglan un modelo malo.`}],
errores:[
['Leer un árbol como una escalera de peor a mejor','Todas las puntas actuales han evolucionado el mismo tiempo.'],
['Agrupar por parecido general','Un cocodrilo se parece a un lagarto porque los dos conservan rasgos antiguos. Cuentan los nuevos compartidos.'],
['Tomar un apoyo del 95 % por un 95 % de probabilidad de acertar','Mide la coherencia de los datos con ese método.']],
test:[
['base','¿Qué representa un nodo?',['Una especie extinguida conocida','Un antepasado común','Una fecha exacta'],1,'De él salen dos líneas.'],
['base','¿Qué grupo es un clado?',['Las aves y los cocodrilos con su antepasado y todos sus descendientes','Los reptiles sin las aves','Los animales que vuelan'],0,'Incluye a todos los descendientes.'],
['base','Se gira una rama del árbol alrededor de su nodo. ¿Qué cambia?',['El parentesco','La edad','Nada'],2,'Es el mismo árbol.'],
['intermedio','¿Para qué sirve el grupo externo?',['Para poner la raíz','Para aumentar el número de datos','Para medir el tamaño'],0,'Indica qué estado es el antiguo.'],
['intermedio','¿Qué rasgos sirven para formar grupos?',['Los antiguos que conservan muchos','Los que parecen útiles','Los nuevos compartidos'],2,'Indican un antepasado exclusivo.'],
['intermedio','¿Por qué se corrige la diferencia observada entre secuencias?',['Porque el ADN se degrada','Porque una letra puede cambiar varias veces','Porque se leen mal muchas letras'],1,'Los cambios repetidos se ocultan.'],
['carrera','¿Qué provoca la atracción de ramas largas?',['Coincidencias por azar en linajes rápidos','La falta de ordenadores potentes','Usar demasiadas especies'],0,'Se unen sin ser parientes.'],
['carrera','¿Por qué en parte del genoma el gorila parece más cercano al humano que el chimpancé?',['Porque el árbol de especies está mal','Porque algunos alelos se separaron antes que las especies','Porque humanos y gorilas se cruzaron hace poco tiempo'],1,'Es la clasificación incompleta de linajes.'],
['carrera','¿Qué hace el bootstrap?',['Añade especies nuevas','Borra las columnas dudosas','Sortea columnas y repite el árbol'],2,'Mide si los datos son coherentes.']],
resumen:['El parentesco depende de lo reciente del antepasado común.','Un grupo natural incluye a todos los descendientes de un antepasado.','Parsimonia, distancias y verosimilitud buscan el árbol que mejor explica los datos.','El apoyo estadístico mide coherencia, y cada gen puede tener su propia historia.'],
fuentes:[BIO('20.1','Organizing Life on Earth','20-1-organizing-life-on-earth'),BIO('20.2','Determining Evolutionary Relationships','20-2-determining-evolutionary-relationships'),BIO('20.3','Perspectives on the Phylogenetic Tree','20-3-perspectives-on-the-phylogenetic-tree'),wiki('Árbol filogenético','%C3%81rbol_filogen%C3%A9tico')]
})

ampliar('B05.08',{
minutos:60,
pregunta:'¿Se puede poner fecha a un antepasado del que no hay fósiles?',
clave:r`Sí, con cuidado. Las mutaciones que no afectan a la supervivencia se acumulan a un ritmo bastante regular, como los granos de un reloj de arena. Contando diferencias entre dos especies y calibrando con un fósil fechado se estima cuándo se separaron. La misma comparación revela qué genes ha frenado la selección y cuáles ha empujado.`,
objetivos:['Explicar la teoría neutral.','Fechar una separación con un reloj calibrado.','Interpretar el cociente entre cambios que alteran la proteína y los que no.','Reconocer los límites del reloj.'],
requiere:['B05.03','B05.07'],
abre:['B05.10','B13.03'],
matematicas:[
{t:'Dos líneas que se alejan',p:[
r`Si dos coches salen del mismo punto en sentidos opuestos a la misma velocidad, su distancia crece el doble de rápido. Con dos especies ocurre igual: cada una acumula cambios. Por eso el tiempo es la distancia entre el **doble** del ritmo.`]},
{nivel:'intermedio',t:'Números pequeños por letra y año',p:[
r`Un ritmo típico en mamíferos es $10^{-9}$ cambios por letra y año. En $1000$ millones de letras y un año, de media un cambio. En un gen de $1000$ letras hay que esperar un millón de años.`]}],
niveles:{
base:[
{t:'Un reloj de mutaciones',p:[
'En los años sesenta, Emile Zuckerkandl y Linus Pauling compararon la hemoglobina de varios animales. Las diferencias crecían con el tiempo que llevaban separados según los fósiles. Propusieron que las moléculas llevan un reloj.',
{pasos:[
['Compara','Cuenta las diferencias entre dos especies con una separación fechada por fósiles.'],
['Calcula el ritmo','Diferencias entre el doble del tiempo.'],
['Aplica','Usa ese ritmo con otra pareja de la que no hay fósiles.']]},
'Es un reloj que se retrasa o adelanta. Da un margen, no un día.']},
{t:'Cada gen a su paso',p:[
'Las histonas, que empaquetan el ADN, casi no cambian: la H4 de una vaca y la de un guisante difieren en 2 piezas de 102. Cualquier cambio las estropea. En cambio, los fragmentos que se cortan y se tiran al formar la insulina cambian mucho.',
'La regla es sencilla: **lo importante cambia despacio**. Por eso, buscar zonas iguales entre especies lejanas ayuda a encontrar lo que hace algo.',
'Para estudiar separaciones antiguas se usan genes lentos. Para seguir una epidemia, un virus entero, que cambia en semanas.']}],
intermedio:[
{t:'La teoría neutral',p:[
r`Motoo Kimura propuso en 1968 que la mayoría de los cambios fijados en el ADN no son buenos ni malos. Se imponen por deriva. El razonamiento cabe en una línea: nacen $2N\mu$ mutaciones neutras por generación, y cada una se fija con probabilidad $\frac1{2N}$:`,
{f:r`k=2N\mu\cdot\frac1{2N}=\mu`},
r`El ritmo de sustitución neutra es la tasa de mutación, sea la población grande o pequeña. De ahí la regularidad del reloj.`,
'No niega la selección natural. Dice que actúa sobre todo eliminando lo malo, y que las adaptaciones son una minoría de los cambios del ADN.']},
{t:'Leer la selección en un gen',p:[
r`Algunas mutaciones no cambian el aminoácido, porque el código tiene sinónimos ([[B02.06]]). Son casi neutras y sirven de referencia. Se compara el ritmo de las que lo cambian, $d_N$, con el de las sinónimas, $d_S$:`,
{tabla:{cab:['Cociente','Qué indica'],filas:[['Mucho menor que 1','Selección que elimina cambios. Es lo normal'],['Cerca de 1','El gen ya no sirve, o nadie lo vigila'],['Mayor que 1','Selección a favor del cambio']]}},
r`La media de los genes de mamíferos ronda $0,1$ o $0,2$. Pasan de 1 algunos del sistema inmunitario y del esperma, que compiten contra algo que también cambia.`]}],
carrera:[
{t:'Por qué el reloj no es exacto',p:[
{lista:['**Generaciones.** Los ratones acumulan más cambios por año que los elefantes, porque copian su línea germinal más veces.','**Saturación.** Con mucho tiempo, las letras cambian sobre lo ya cambiado y la diferencia se estanca hacia el 75 %.','**Calibración.** Un fósil da una edad **mínima**: el linaje ya existía.','**Antepasados variados.** Los alelos se separaron antes que las especies.']},
r`El último punto se corrige. En una población de tamaño $N_e$, dos copias elegidas al azar tardan de media $2N_e$ generaciones en encontrar su origen común:`,
{f:r`T_{\text{alelos}}=T_{\text{especies}}+2N_e\,g`},
r`Con $N_e=50\,000$ y generaciones de $g=25$ años, son 2,5 millones de años de más. Pesa mucho entre humanos y chimpancés y nada entre humanos y peces.`,
{figura:grafica({x:[0,3],y:[0,1],ejeX:'cambios reales por letra',ejeY:'parte de letras distintas',titulo:'Saturación: diferencia observada según los cambios reales',series:[{f:d=>.75*(1-Math.exp(-4*d/3)),nombre:'observado'},{f:d=>d<=1?d:NaN,nombre:'sin saturación',raya:true}]}),pie:'Curva de Jukes y Cantor. A la derecha, dos secuencias se parecen lo mismo que dos escritas al azar.'},
r`Los relojes **relajados** permiten que cada rama tenga su ritmo y combinan varios fósiles. Dan intervalos anchos y más honrados.`]},
{t:'La prueba de McDonald y Kreitman',p:[
r`Si todo fuera neutro, la proporción entre cambios que alteran la proteína y sinónimos sería igual **entre** especies y **dentro** de una. En el gen *Adh* de moscas se contaron, entre especies, 7 que alteran y 17 sinónimos; dentro, 2 y 42. Sobran cambios fijados. La parte debida a selección favorable se estima así:`,
{f:r`\alpha=1-\frac{D_S\,P_N}{D_N\,P_S}`},
r`En moscas, con poblaciones enormes, cerca de la mitad de los cambios de proteínas son adaptativos. En humanos, con poblaciones históricamente pequeñas, muchos menos. Encaja con la idea de Tomoko Ohta: las mutaciones **casi neutras** se comportan de una forma u otra según el tamaño de la población.`]},
{t:'Genes nuevos y genes repetidos',p:[
r`Al duplicarse un gen, una copia puede seguir con el trabajo y la otra cambiar. La mayoría se estropea y queda como **pseudogén**. Algunas se reparten la tarea o encuentran una nueva. Nuestros pigmentos del rojo y del verde salieron así, de una duplicación en un antepasado de los monos del Viejo Mundo. Las globinas del feto y del adulto, también.`,
r`Los virus son un reloj acelerado. El SARS-CoV-2 cambia unas $8\cdot10^{-4}$ letras por posición y año. Con miles de genomas fechados se estimó que empezó a circular entre personas a finales de 2019.`]}]},
formulas:[
{n:'Tiempo de separación',f:r`T=\frac{d}{2r}`,d:r`$d$ son los cambios por letra entre las dos especies y $r$, el ritmo de una línea.`},
{n:'Sustitución neutra',f:r`k=\mu`,d:'No depende del tamaño de la población.'},
{n:'Selección sobre una proteína',f:r`\omega=\frac{d_N}{d_S}`,d:'Es una media del gen. Unos pocos sitios con selección favorable pueden quedar tapados.'},
{n:'Parte adaptativa de los cambios',f:r`\alpha=1-\frac{D_SP_N}{D_NP_S}`,d:r`$D$ son diferencias fijadas entre especies y $P$ variantes dentro. N altera la proteína y S no.`}],
ejemplo:{t:'¿Cuándo nos separamos del chimpancé?',p:[
r`El orangután y el humano difieren en un $3,1\ud{\%}$ del ADN y se separaron hace unos 14 millones de años, según los fósiles. Humano y chimpancé difieren en un $1,24\ud{\%}$.`,
{pasos:[
['Ritmo',r`$r=\frac{0,031}{2\cdot14\cdot10^6}=1,1\cdot10^{-9}$ por letra y año.`],
['Separación',r`$T=\frac{0,0124}{2\cdot1,1\cdot10^{-9}}=5,6$ millones de años.`],
['Contrastar',r`Los fósiles más antiguos que se atribuyen a nuestra línea, como Sahelanthropus, tienen unos 7. No encaja del todo.`],
['Revisar','La fecha del orangután es incierta, el ritmo varía entre linajes y los alelos se separan antes que las especies. Los estudios actuales dan entre 5 y 9 millones de años.']]}],
fin:['Midiendo mutaciones en familias actuales sale un ritmo dos veces menor, y fechas más antiguas. Reconciliar los dos relojes sigue siendo un problema abierto.'],
comprueba:[['0.031/(2*14e6)*1e9',1.107,''],['0.0124/(2*0.031/(2*14e6))/1e6',5.6,''],['1-17*2/(7*42)',.884,'']]},
ejercicios:[
{nivel:'base',p:'Dos especies difieren en el 1,2 % de las letras. Cada línea cambia un 0,1 % por millón de años. ¿Hace cuántos millones de años se separaron?',calc:'1.2/(2*0.1)',r:6,u:'',pista:'Las dos líneas acumulan cambios.',sol:r`$\frac{1,2}{2\cdot0,1}=6$ millones de años.`},
{nivel:'base',p:'En un gen, los cambios que alteran la proteína van a 0,02 y los sinónimos a 0,10. ¿Cuánto vale su cociente?',calc:'0.02/0.10',r:.2,u:'',pista:'Divide.',sol:r`$\frac{0,02}{0,10}=0,2$. La selección elimina cuatro de cada cinco cambios.`},
{nivel:'intermedio',p:'Un virus de 30 000 letras cambia 8·10⁻⁴ por letra y año. ¿Cuántos cambios acumula en un año?',calc:'30000*8e-4',r:24,u:'',pista:'Multiplica.',sol:r`$30\,000\cdot8\cdot10^{-4}=24$ cambios, unos dos al mes.`},
{nivel:'intermedio',p:'Dos linajes de ese virus se distinguen en 12 letras. ¿Hace cuántos meses tenían un antepasado común?',calc:'12/(2*24)*12',r:3,u:'',pista:'Cada línea acumula 24 al año.',sol:r`$\frac{12}{2\cdot24}=0,25$ años, $3$ meses.`},
{nivel:'carrera',p:'Dos alelos de especies hermanas se separaron hace 9 millones de años. El antepasado tenía Ne = 50 000 y generaciones de 25 años. ¿Hace cuántos millones de años se separaron las especies?',calc:'9-2*50000*25/1e6',r:6.5,u:'',pista:r`Resta $2N_eg$.`,sol:r`$2\cdot50\,000\cdot25=2,5$ millones. $9-2,5=6,5$ millones de años.`},
{nivel:'carrera',p:'Entre dos especies hay 20 diferencias que alteran la proteína y 40 sinónimas. Dentro de una hay 5 y 50. ¿Cuánto vale α?',calc:'1-40*5/(20*50)',r:.8,u:'',pista:'Aplica la fórmula de McDonald y Kreitman.',sol:r`$1-\frac{40\cdot5}{20\cdot50}=1-0,2=0,8$. Un 80 % de los cambios fijados se debería a selección favorable.`}],
errores:[
['Olvidar el 2 al fechar','Los cambios se acumulan en las dos ramas. Si solo se compara con el antepasado, por ejemplo con ADN antiguo, no se divide entre dos.'],
['Creer que la teoría neutral niega la adaptación','Habla de la mayoría de los cambios del ADN, no de los ojos ni de las alas.'],
['Tomar un cociente menor que 1 como prueba de que no hubo adaptación','Es una media. Unos pocos cambios favorables pueden esconderse entre muchos frenados.']],
test:[
['base','¿Qué hace falta para calibrar un reloj molecular?',['Una fecha de separación conocida','Un fósil con ADN','Dos especies que se crucen'],0,'Suele venir de fósiles o de geología.'],
['base','¿Qué genes cambian más despacio?',['Los que ya no sirven','Los más largos','Los más importantes'],2,'Casi cualquier cambio los estropea.'],
['base','¿Qué se usa para seguir una epidemia?',['Las histonas de los pacientes','El genoma del virus','Los fósiles'],1,'Cambia en semanas.'],
['intermedio','Según Kimura, ¿cómo se fija la mayoría de los cambios del ADN?',['Por selección favorable','Por deriva','Por contagio entre especies'],1,'Son neutros o casi.'],
['intermedio','Un gen tiene un cociente cercano a 1 en todo su largo. ¿Qué es probable?',['Que haya dejado de funcionar','Que sea esencial para la vida','Que sea muy reciente'],0,'Nadie elimina sus cambios.'],
['intermedio','¿Qué genes suelen pasar de 1?',['Los de las histonas','Los de los ribosomas','Los de defensa frente a patógenos'],2,'El rival también cambia.'],
['carrera','¿Por qué las diferencias se estancan con el tiempo?',['Porque la mutación se detiene al cabo de millones de años','Porque las letras cambian varias veces','Porque la selección elimina las especies'],1,'Es la saturación.'],
['carrera','¿Qué da un fósil al calibrar?',['Una edad mínima','Una edad exacta','Una edad máxima'],0,'El linaje ya existía entonces.'],
['carrera','¿Dónde esperas más adaptación en las proteínas?',['En especies con poblaciones pequeñas','En especies que viven mucho','En especies con poblaciones enormes'],2,'La selección vence mejor a la deriva.']],
resumen:['Las sustituciones neutras ocurren al ritmo de la mutación.','El tiempo de separación es la distancia entre el doble del ritmo.','El cociente dN/dS indica si la selección frena, ignora o empuja los cambios.','Generaciones, saturación, fósiles y alelos antiguos obligan a dar intervalos.'],
fuentes:[BIO('20.2','Determining Evolutionary Relationships','20-2-determining-evolutionary-relationships'),wiki('Reloj molecular','Reloj_molecular'),wiki('Teoría neutralista de la evolución molecular','Teor%C3%ADa_neutralista_de_la_evoluci%C3%B3n_molecular')]
})

ampliar('B05.09',{
minutos:55,
pregunta:'¿Qué hubo en la Tierra durante los primeros cuatro mil millones de años?',
clave:r`Sobre todo, microbios. La vida apareció pronto y tardó unos tres mil millones de años en dar animales. Por el camino, unas bacterias llenaron el aire de oxígeno. Cinco grandes **extinciones** borraron buena parte de lo que había y abrieron sitio a otros. Los mamíferos debemos nuestra oportunidad a un asteroide.`,
objetivos:['Ordenar los grandes hitos de la vida.','Explicar cómo se fechan las rocas.','Describir las grandes extinciones y sus causas.','Comparar el ritmo actual de extinción con el normal.'],
requiere:['B05.01'],
abre:['B05.10','B08.01','B09.01','B14.10'],
matematicas:[
{t:'Encoger el tiempo',p:[
r`Si $4540$ millones de años fueran 24 horas, cada hora serían $189$ millones y cada segundo, $52\,500$ años. Se hace una regla de tres.`]},
{nivel:'intermedio',t:'Desintegración como reloj',p:[
r`Un átomo radiactivo se transforma con un ritmo fijo $\lambda$. Si $D$ son los átomos hijos y $P$ los que quedan, $t=\frac1\lambda\ln\left(1+\frac DP\right)$. Se explica en [[F15.02]].`]}],
niveles:{
base:[
{t:'El calendario',p:[
{tabla:{cab:['Hace (millones de años)','Qué pasó'],filas:[['4540','Se forma la Tierra'],['3500 o más','Primeros rastros claros de microbios'],['2400','El oxígeno empieza a acumularse en el aire'],['1800 o antes','Células con núcleo'],['540','Muchos tipos de animales en poco tiempo: la explosión cámbrica'],['470','Plantas en tierra firme'],['375','Vertebrados con patas'],['230','Primeros dinosaurios y, poco después, mamíferos'],['66','Extinción de los dinosaurios, salvo las aves'],['0,3','Homo sapiens']],pie:'Fechas redondeadas. Las más antiguas se revisan con frecuencia.'}},
'Si todo ocupara un día, los animales aparecerían pasadas las nueve de la noche, y nuestra especie, seis segundos antes de las doce.']},
{t:'Cómo se sabe',p:[
'Las capas de abajo suelen ser más antiguas que las de arriba. Los mismos fósiles en dos lugares indican la misma época. Para poner años se usan elementos radiactivos de las rocas volcánicas.',
'Fosilizar es raro. Hace falta un enterramiento rápido y partes duras. Conocemos una parte mínima de lo que vivió, con mucho hueso y concha y poca medusa.',
'Más del 99 % de las especies que han existido ya no están. Extinguirse es lo normal. Lo raro es que ocurra a muchas a la vez.']}],
intermedio:[
{t:'Las cinco grandes',p:[
{tabla:{cab:['Final de','Hace (Ma)','Especies perdidas, estimación','Causa más apoyada'],filas:[['Ordovícico','444','85 %','Glaciación y bajada del mar'],['Devónico','372','75 %','Varias crisis, mares sin oxígeno'],['Pérmico','252','Más del 80 %','Erupciones de Siberia, calor, mares ácidos y sin oxígeno'],['Triásico','201','80 %','Erupciones al abrirse el Atlántico'],['Cretácico','66','75 %','Asteroide de Chicxulub, en Yucatán']]}},
'Tras cada una, la diversidad tarda millones de años en volver, con protagonistas distintos.']},
{t:'El oxígeno',p:[
'Las cianobacterias empezaron a soltar oxígeno como desecho. Al principio lo atrapó el hierro disuelto en el mar, que cayó al fondo formando las capas rojas de las que hoy sacamos mineral. Cuando se agotó, el oxígeno pasó al aire. Para muchos microbios fue un veneno.',
'También permitió respirar de forma eficiente, y una capa de ozono. El segundo gran aumento, hace entre 800 y 540 millones de años, coincide con los animales. Si fue la causa o solo una condición sigue en estudio.']}],
carrera:[
{t:'Fechar con circones',p:[
r`El circón es un cristal que al formarse admite uranio y rechaza plomo. Todo el plomo que contiene viene del uranio:`,
{f:r`t=\frac{1}{\lambda_{238}}\ln\left(1+\frac{^{206}\mathrm{Pb}}{^{238}\mathrm U}\right)`},
r`Con $\lambda_{238}=1,551\cdot10^{-10}$ por año. Hay un segundo reloj independiente en el mismo cristal, el uranio 235. Si los dos coinciden, el cristal no ha perdido plomo. Así se ha fechado el final del Pérmico en $251,9$ millones de años, con un error de unas decenas de miles, y se sabe que la extinción principal duró menos de cien mil.`,
r`Los primeros indicios de vida se discuten. Hay estromatolitos convincentes de 3480 millones de años en Australia. Los grafitos de 3700 a 4100 con un exceso de carbono ligero podrían ser biológicos o no.`]},
{t:'¿Fue tan súbita la explosión cámbrica?',p:[
r`En unos 20 o 25 millones de años aparecen casi todos los grandes planes corporales con partes duras. Los relojes moleculares sitúan el origen de los animales antes, hace entre 650 y 800. Hubo quizá una larga mecha de animales pequeños y blandos, y después una carrera entre depredadores y presas. La fauna de Ediacara, de hace 570 a 540, muestra seres grandes y extraños. En *Dickinsonia* se han encontrado restos de colesterol, propio de animales.`,
r`Los yacimientos con partes blandas, como Burgess Shale en Canadá o Chengjiang en China, son los que permiten contarlo.`]},
{t:'¿Una sexta?',p:[
r`El ritmo se mide en extinciones por millón de especies y año (E/MSY):`,
{f:r`E=\frac{\text{extinciones}}{\text{especies}\cdot\text{años}}\cdot10^6`},
r`El ritmo de fondo se calcula entre $0,1$ y $2$ para mamíferos. El del último siglo en vertebrados es de decenas a cien veces mayor. En porcentaje de especies perdidas aún estamos lejos de las cinco grandes. Lo preocupante es la velocidad y el número de especies con poblaciones muy reducidas ([[B14.10]]).`,
r`La selectividad importa. Las extinciones de fondo castigan a especies con área pequeña. En las masivas, incluso las muy extendidas pueden caer, y lo que era ventaja en tiempos normales deja de servir.`]}]},
formulas:[
{n:'Edad con uranio y plomo',f:r`t=\frac1\lambda\ln\left(1+\frac DP\right)`,d:r`$D$ hijo, $P$ padre. Supone que el cristal empezó sin plomo y no ha perdido nada.`},
{n:'Ritmo de extinción',f:r`E=\frac{\text{extinciones}}{\text{especies}\cdot\text{años}}\cdot10^6`,d:'En E/MSY.'},
{n:'Géneros que desaparecen',f:r`P_g=e^n`,d:r`$e$ es la fracción de especies perdidas y $n$ las especies por género, si mueren al azar.`},
{n:'Diámetro del asteroide',f:r`D=\left(\frac{6M}{\pi\rho}\right)^{1/3}`,d:r`Esfera de masa $M$ y densidad $\rho$.`}],
ejemplo:{t:'Pesar un asteroide con una capa de polvo',p:[
r`En 1980, el grupo de Luis y Walter Álvarez midió en todo el mundo una capa de hace 66 millones de años con $8\cdot10^{-9}\ud{g}$ de iridio por centímetro cuadrado. El iridio es raro en la corteza y abunda en los meteoritos, a $0,5$ partes por millón. Supusieron que el 22 % del asteroide quedó en el polvo. ¿Qué tamaño tenía?`,
{pasos:[
['Iridio total',r`La Tierra tiene $5,1\cdot10^{18}\ud{cm^2}$. $8\cdot10^{-9}\cdot5,1\cdot10^{18}=4,1\cdot10^{10}\ud{g}$.`],
['Masa del asteroide',r`$\frac{4,1\cdot10^{10}}{0,22\cdot0,5\cdot10^{-6}}=3,7\cdot10^{17}\ud{g}$.`],
['Volumen',r`Con $2,2\ud{g/cm^3}$: $1,7\cdot10^{17}\ud{cm^3}$.`],
['Diámetro',r`$\left(\frac{6\cdot1,7\cdot10^{17}}{\pi}\right)^{1/3}=6,9\cdot10^5\ud{cm}$, unos 7 kilómetros.`]]}],
fin:['Ellos dieron 10 kilómetros, con un margen de 4, combinando varios métodos. En 1991 se identificó el cráter de Chicxulub, de unos 180 kilómetros, que encaja con un cuerpo de 10 a 14.'],
comprueba:[['8e-9[g/cm^2]*5.1e18[cm^2]/(0.22*0.5e-6)/1e14',3.709,'kg'],['(6*8e-9[g/cm^2]*5.1e18[cm^2]/(0.22*0.5e-6)/(pi*2.2[g/cm^3]))^(1/3)',6.85,'km']]},
ejercicios:[
{nivel:'base',p:'Si la historia de la Tierra (4540 millones de años) durase 24 horas, ¿cuántos minutos antes de medianoche caería el asteroide de hace 66 millones?',calc:'66/4540*24*60',r:20.9,u:'',pista:'Regla de tres con 1440 minutos.',sol:r`$\frac{66}{4540}\cdot1440=20,9$ minutos.`},
{nivel:'base',p:'En esa misma escala, ¿cuántos segundos lleva existiendo Homo sapiens, con 0,3 millones de años?',calc:'0.3/4540*24*3600',r:5.71,u:'',pista:'Un día son 86 400 segundos.',sol:r`$\frac{0,3}{4540}\cdot86\,400=5,71$ segundos.`},
{nivel:'intermedio',p:'Un grupo de 10 000 especies pierde 100 en 100 años. ¿Cuál es su ritmo en E/MSY?',calc:'100/(10000*100)*1e6',r:100,u:'',pista:'Divide entre especies por años.',sol:r`$\frac{100}{10\,000\cdot100}\cdot10^6=100$ E/MSY, muy por encima del fondo.`},
{nivel:'intermedio',p:'Un asteroide de 1,57·10¹⁵ kg choca a 20 km/s. ¿Cuánta energía libera, en unidades de 10²³ J?',calc:'0.5*1.57e15[kg]*(20[km/s])^2/1e23',r:3.14,u:'J',pista:r`$\frac12mv^2$.`,sol:r`$\frac12\cdot1,57\cdot10^{15}\cdot(2\cdot10^4)^2=3,14\cdot10^{23}\ud{J}$, miles de millones de bombas de Hiroshima.`},
{nivel:'carrera',p:'En un circón, el cociente entre plomo 206 y uranio 238 es 0,0398. ¿Cuántos millones de años tiene? (λ = 1,551·10⁻⁴ por millón de años)',calc:'ln(1.0398)/1.551e-4',r:251.6,u:'',tol:.003,pista:'Aplica la fórmula del uranio y el plomo.',sol:r`$\frac{\ln1,0398}{1,551\cdot10^{-4}}=\frac{0,03903}{1,551\cdot10^{-4}}=251,6$ millones de años: el final del Pérmico.`},
{nivel:'carrera',p:'Se extingue al azar el 96 % de las especies. ¿Qué porcentaje de los géneros con 10 especies desaparece entero?',calc:'0.96^10',r:66.5,u:'%',pista:'Tienen que caer las diez.',sol:r`$0,96^{10}=0,665$: un $66,5\ud{\%}$. Como los géneros resisten más que las especies, a partir de los géneros perdidos se estiman las especies.`}],
errores:[
['Creer que los dinosaurios y los humanos convivieron','Nos separan 66 millones de años. Las aves sí son dinosaurios, y con ellas convivimos.'],
['Pensar que los mamíferos aparecieron tras el asteroide','Existían desde hacía más de 150 millones de años. Después se diversificaron y crecieron.'],
['Suponer que la falta de fósiles prueba que algo no existió','Los seres blandos y pequeños casi nunca dejan rastro.']],
test:[
['base','¿Qué vivió en la Tierra durante la mayor parte de su historia?',['Solo microbios','Dinosaurios','Plantas y peces'],0,'Los animales son recientes.'],
['base','¿Qué animales actuales son dinosaurios?',['Los cocodrilos','Las aves','Las tortugas'],1,'Descienden de dinosaurios carnívoros pequeños.'],
['base','¿Quién llenó el aire de oxígeno?',['Los primeros árboles','Los volcanes','Las cianobacterias'],2,'Lo soltaban al hacer la fotosíntesis.'],
['intermedio','¿Cuál fue la mayor extinción conocida?',['La del Cretácico','La del Pérmico','La del Triásico'],1,'Hace 252 millones de años.'],
['intermedio','¿Qué delató el choque de hace 66 millones de años?',['Una capa rica en iridio','Un aumento del oxígeno','La falta de rocas de esa edad'],0,'Es raro en la corteza y común en meteoritos.'],
['intermedio','¿De dónde sale gran parte del mineral de hierro?',['De meteoritos caídos en el mar','De restos de dinosaurios','De hierro oxidado que cayó al fondo de mares antiguos'],2,'Lo precipitó el oxígeno de las cianobacterias.'],
['carrera','¿Por qué es tan bueno el circón para fechar?',['Porque es blando','Porque solo se forma en el mar','Porque al formarse no admite plomo'],2,'El plomo que tiene viene del uranio.'],
['carrera','¿Qué indican los relojes moleculares sobre los animales?',['Que son anteriores a la explosión cámbrica','Que aparecieron todos en un millón de años exactos','Que son posteriores al Cámbrico'],0,'Quedaron pocos fósiles de los primeros.'],
['carrera','¿Qué distingue a una extinción masiva de la de fondo, además del número?',['Que solo afecta al mar','Que las ventajas habituales dejan de proteger','Que dura siempre un solo año'],1,'Incluso especies muy extendidas pueden caer.']],
resumen:['La vida fue microscópica durante la mayor parte de la historia de la Tierra.','El oxígeno de las cianobacterias cambió el planeta y a sus habitantes.','Cinco grandes extinciones reiniciaron la diversidad, con causas distintas.','El ritmo actual de extinción supera con mucho al de fondo.'],
fuentes:[BIO('27.4','The Evolutionary History of the Animal Kingdom','27-4-the-evolutionary-history-of-the-animal-kingdom'),BIO('47.1','The Biodiversity Crisis','47-1-the-biodiversity-crisis'),wiki('Extinción masiva','Extinci%C3%B3n_masiva'),wiki('Explosión cámbrica','Explosi%C3%B3n_c%C3%A1mbrica')]
})

ampliar('B05.10',{
minutos:60,
pregunta:'¿Qué nos hizo humanos, el cerebro o los pies?',
clave:r`Los pies fueron antes. Nuestros antepasados caminaban erguidos hace más de cuatro millones de años con un cerebro como el de un chimpancé. El cerebro grande llegó mucho después. Nuestra especie apareció en África hace unos 300 000 años, salió al resto del mundo y se cruzó con neandertales y denisovanos. Aún llevamos parte de sus genes.`,
objetivos:['Situar los principales homininos.','Ordenar bipedismo, herramientas y cerebro.','Interpretar los datos del ADN antiguo.','Reconocer la evolución humana reciente y la falta de base biológica de las razas.'],
requiere:['B05.07','B05.09'],
abre:['B12.05','B14.09'],
matematicas:[
{t:'Volverse atrás en generaciones',p:[
r`Si una generación son 25 años, en $300\,000$ años hay $\frac{300\,000}{25}=12\,000$. Escribir una línea por generación ocuparía un libro de 400 páginas.`]},
{nivel:'intermedio',t:'Comparar cerebros de cuerpos distintos',p:[
r`El cerebro crece menos deprisa que el cuerpo: va con la potencia $\frac23$ del peso. Si un animal pesa 8 veces más, se espera que su cerebro sea $8^{2/3}=4$ veces mayor. Lo que supere eso es cerebro «de más».`]}],
niveles:{
base:[
{t:'La familia',p:[
{tabla:{cab:['Quién','Hace (millones de años)','Cerebro (cm³)','Rasgo'],filas:[['Australopithecus afarensis','3,9 a 2,9','450','Andaba erguido y trepaba. Lucy'],['Homo habilis','2,4 a 1,6','600','Piedras talladas'],['Homo erectus','1,9 a 0,1','900','Proporciones como las nuestras, salió de África'],['Neandertales','0,4 a 0,04','1450','Europa y oeste de Asia, frío, enterramientos'],['Homo sapiens','0,3 a hoy','1350','Barbilla, frente alta, cráneo redondo']],pie:'Fechas y volúmenes aproximados.'}},
'No es una fila de monos que se levantan. Es un arbusto. Durante mucho tiempo convivieron varias especies. Que hoy quede una es la excepción.']},
{t:'Primero, andar',p:[
'En Laetoli, Tanzania, unas huellas de hace 3,66 millones de años muestran pasos casi como los nuestros en ceniza volcánica. Las herramientas de piedra conocidas más antiguas tienen unos 3,3 millones y el cerebro grande es de los últimos dos.',
'En Atapuerca, Burgos, la Sima de los Huesos ha dado restos de cerca de treinta personas de hace unos 430 000 años, antepasados o parientes tempranos de los neandertales. Y en la Gran Dolina se halló *Homo antecessor*, de unos 850 000.',
'No descendemos del chimpancé. Compartimos con él un antepasado de hace entre 5 y 9 millones de años.']}],
intermedio:[
{t:'Salir de África',p:[
'La diversidad genética es máxima en África y va bajando con la distancia, como si cada grupo que seguía adelante llevase solo parte de los alelos. Es lo que se espera de una cadena de efectos fundadores.',
{pasos:[
['300 000 años','Restos de Jebel Irhoud, en Marruecos, con cara moderna.'],
['Entre 200 000 y 100 000','Primeras salidas a Oriente Próximo, sin mucho rastro genético.'],
['60 000 a 50 000','La gran salida, de la que descienden todos los pueblos no africanos.'],
['Unos 50 000','Llegada a Australia.'],
['Más de 15 000','Llegada a América.']]}]},
{t:'Los otros en nosotros',p:[
'En 2010, el equipo de Svante Pääbo publicó el genoma neandertal. Las personas cuyos antepasados son de fuera de África llevan cerca de un 2 % de ADN neandertal. Los melanesios llevan además entre un 2 y un 5 % de **denisovanos**, un grupo conocido sobre todo por su ADN, sacado de un hueso de dedo.',
'Algunos de esos genes ayudaron. Una variante denisovana de *EPAS1* permite a los tibetanos vivir a gran altura sin espesar la sangre. Otras perjudican: un grupo de variantes neandertales del cromosoma 3 aumenta el riesgo de COVID-19 grave.',
'Con Pääbo empezó una disciplina, la paleogenómica, premiada con el Nobel en 2022.']}],
carrera:[
{t:'Leer la fecha del cruce',p:[
r`Al principio, un hijo de neandertal y sapiens lleva cromosomas enteros. Cada generación, la recombinación los corta. Tras $t$ generaciones, los trozos miden de media`,
{f:r`L\approx\frac{100}{t}\ud{cM}`},
r`En los europeos actuales miden alrededor de $0,05$ centimorgan, unas $50\,000$ letras. Salen cerca de dos mil generaciones. El fémur de Ust'-Ishim, un hombre que vivió en Siberia hace $45\,000$ años, tiene trozos mucho más largos: el cruce era reciente. Los cálculos actuales lo sitúan entre hace $50\,000$ y $43\,000$.`,
r`Hay «desiertos» sin ADN neandertal, sobre todo en el cromosoma X y cerca de genes activos en testículos. Indican que parte de esa herencia perjudicaba. Entre todos los humanos actuales se conserva cerca del 40 % del genoma neandertal, repartido a trocitos.`]},
{t:'El precio del cerebro',p:[
r`Se compara el cerebro con el esperado para el cuerpo, con la fórmula de Harry Jerison:`,
{f:r`\mathrm{EQ}=\frac{E}{0,12\,P^{2/3}}`},
r`$E$ y $P$ en gramos. Nosotros estamos en torno a 7, el chimpancé en 2,5 y algunos delfines cerca de 4. El cerebro es el 2 % del peso y gasta el 20 % de la energía en reposo. Pagar eso exigió comida más concentrada: carne, tubérculos, cocinar. Cuándo empezó a dominarse el fuego se discute; las pruebas son sólidas desde hace unos $400\,000$ años.`,
r`Otras hipótesis destacan la vida social compleja o los cambios del clima. Es probable que se reforzaran. El gen *ARHGAP11B*, exclusivo de nuestra línea, multiplica las células madre de la corteza en ratones y titíes de laboratorio.`]},
{t:'Seguimos evolucionando',p:[
r`La **persistencia de la lactasa** permite digerir leche de adulto. Surgió por mutaciones distintas en Europa y en África oriental, tras domesticar ganado. En Europa pasó de casi nada a ser mayoritaria en pocos miles de años, con una ventaja de uno a varios puntos por ciento, de las mayores medidas en nuestra especie.`,
r`¿Hay **razas** humanas? Las diferencias existen, pero son graduales y no coinciden unas con otras: el color de la piel sigue al sol, y los grupos sanguíneos, a otra cosa. No hay fronteras genéticas netas, y dos africanos de regiones distintas pueden diferir entre sí más que un europeo y un asiático. Las categorías raciales son sociales. Tienen efectos muy reales en la vida de la gente, y no describen bien nuestra biología.`]}]},
formulas:[
{n:'Cociente de encefalización',f:r`\mathrm{EQ}=\frac{E}{0,12\,P^{2/3}}`,d:'Cerebro real entre esperado para un mamífero de ese peso. Masas en gramos.'},
{n:'Longitud de los segmentos heredados',f:r`L\approx\frac{100}{t}`,d:r`En centimorgan, $t$ generaciones después de un cruce único.`},
{n:'Antepasados hace n generaciones',f:r`2^n`,d:'Es el número de puestos del árbol. Muchos los ocupa la misma persona.'},
{n:'Selección a partir de dos frecuencias',f:r`s\approx\frac1t\ln\frac{p_t(1-p_0)}{p_0(1-p_t)}`,d:'Ventaja por copia, con efecto intermedio en el heterocigoto.'}],
ejemplo:{t:'¿Cuánto cerebro nos sobra?',p:[
r`Un humano de $65\ud{kg}$ tiene $1350\ud{g}$ de cerebro. Un chimpancé de $45\ud{kg}$, $390$. Un elefante de $5000\ud{kg}$, $4800$. Compara sus cocientes.`,
{pasos:[
['Humano',r`Esperado: $0,12\cdot65\,000^{2/3}=194\ud{g}$. $\mathrm{EQ}=\frac{1350}{194}=7,0$.`],
['Chimpancé',r`$0,12\cdot45\,000^{2/3}=152\ud{g}$. $\mathrm{EQ}=2,6$.`],
['Elefante',r`$0,12\cdot(5\cdot10^6)^{2/3}=3509\ud{g}$. $\mathrm{EQ}=1,4$.`],
['Interpretar','El elefante tiene el cerebro más grande. El nuestro es el que más sobresale para su cuerpo.']]}],
fin:['El cociente no mide la inteligencia. Dentro de nuestra especie, el tamaño del cerebro apenas la predice, y los neandertales lo tenían tan grande como el nuestro.'],
comprueba:[['1350/(0.12*65000^(2/3))',6.96,''],['390/(0.12*45000^(2/3))',2.57,''],['4800/(0.12*5e6^(2/3))',1.368,'']]},
ejercicios:[
{nivel:'base',p:'Un australopiteco tenía 450 cm³ de cerebro y tú, unos 1350. ¿Cuántas veces mayor es el tuyo?',calc:'1350/450',r:3,u:'',pista:'Divide.',sol:r`$\frac{1350}{450}=3$ veces.`},
{nivel:'base',p:'El 2 % de un genoma de 3100 millones de letras es neandertal. ¿Cuántos millones de letras son?',calc:'0.02*3100',r:62,u:'',pista:'Es un porcentaje.',sol:r`$0,02\cdot3100=62$ millones de letras.`},
{nivel:'intermedio',p:'Hace 30 generaciones, unos 750 años, ¿cuántos miles de millones de puestos tenía tu árbol genealógico?',calc:'2^30/1e9',r:1.07,u:'',pista:r`$2^{30}$.`,sol:r`$2^{30}=1,07$ miles de millones. En el mundo vivían unos 400 millones: tus antepasados se repiten muchas veces, y son también los de tus vecinos.`},
{nivel:'intermedio',p:'¿Cuántos miles de generaciones de 25 años lleva existiendo Homo sapiens, con 300 000 años?',calc:'300000/25/1000',r:12,u:'',pista:'Divide.',sol:r`$\frac{300\,000}{25}=12\,000$: $12$ mil generaciones.`},
{nivel:'carrera',p:'Los segmentos neandertales de una persona antigua miden de media 0,4 cM. ¿Cuántas generaciones antes de ella ocurrió el cruce?',calc:'100/0.4',r:250,u:'',pista:r`$L\approx\frac{100}t$.`,sol:r`$t=\frac{100}{0,4}=250$ generaciones, unos 7000 años.`},
{nivel:'carrera',p:'El alelo de la lactasa pasó del 1 al 70 % en 300 generaciones. ¿Qué ventaja por copia tuvo, en %?',calc:'ln(0.7*0.99/(0.01*0.3))/300',r:1.81,u:'%',pista:'Usa la fórmula de las dos frecuencias.',sol:r`$\frac{1}{300}\ln\frac{0,7\cdot0,99}{0,01\cdot0,3}=\frac{\ln231}{300}=0,0181$: un $1,81\ud{\%}$.`}],
errores:[
['Dibujar la evolución humana como una fila','Fue un arbusto con muchas ramas, y varias coincidieron en el tiempo.'],
['Pensar que los neandertales eran torpes','Cazaban, usaban fuego y pigmentos, y cuidaban a sus heridos. Sus genes siguen en nosotros.'],
['Creer que ya no evolucionamos','Las frecuencias de los alelos siguen cambiando. La cultura cambia la presión, no la elimina.']],
test:[
['base','¿Qué apareció antes?',['El cerebro grande','Caminar erguido','La escritura'],1,'Por al menos dos millones de años.'],
['base','¿Dónde surgió nuestra especie?',['En África','En Asia','En Europa'],0,'Allí está la mayor diversidad genética.'],
['base','¿Qué relación tenemos con el chimpancé actual?',['Descendemos de él','Ninguna','Compartimos un antepasado'],2,'Vivió hace entre 5 y 9 millones de años.'],
['intermedio','¿Quién tiene cerca de un 2 % de ADN neandertal?',['Todos los humanos por igual','Solo los europeos del norte','Las personas con antepasados de fuera de África'],2,'El cruce ocurrió después de la salida.'],
['intermedio','¿Cómo se conoce sobre todo a los denisovanos?',['Por su ADN','Por sus esqueletos completos','Por sus pinturas'],0,'Hay muy pocos restos.'],
['intermedio','¿Por qué baja la diversidad al alejarse de África?',['Porque el frío frena la mutación','Porque cada grupo fundador llevó parte de los alelos','Porque hubo menos generaciones fuera de África'],1,'Es una cadena de efectos fundadores.'],
['carrera','Los segmentos neandertales de un individuo son muy largos. ¿Qué indica?',['Que era neandertal puro','Que el cruce era reciente para él','Que su ADN está contaminado'],1,'La recombinación aún no los había cortado.'],
['carrera','¿Qué son los «desiertos» de ADN neandertal?',['Zonas donde se eliminó porque perjudicaba','Regiones geográficas sin fósiles','Trozos del genoma que nadie ha leído'],0,'Abundan en el cromosoma X.'],
['carrera','¿Por qué no hay razas humanas en sentido biológico?',['Porque todos somos genéticamente idénticos en cada letra','Porque está prohibido estudiarlo','Porque la variación es gradual y no forma grupos netos'],2,'Cada rasgo varía a su manera.']],
resumen:['El bipedismo precedió en millones de años al cerebro grande.','Nuestra especie surgió en África y se extendió hace unos 60 000 años.','Nos cruzamos con neandertales y denisovanos, y quedan genes suyos.','La variación humana es gradual, y seguimos evolucionando.'],
fuentes:[BIO('29.7','The Evolution of Primates','29-7-the-evolution-of-primates'),wiki('Evolución humana','Evoluci%C3%B3n_humana')]
})
