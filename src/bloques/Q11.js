// Bloque Q11 · Analítica e instrumental
// Formato de las fichas en PLANTILLA.md. r evita duplicar las barras de LaTeX.
const r=String.raw
// Fuentes que se repiten en el bloque. Las direcciones están comprobadas.
const OS='https://openstax.org/books/qu%C3%ADmica-2ed/pages/'
const wiki=t=>'https://es.wikipedia.org/wiki/'+encodeURIComponent(t.replaceAll(' ','_'))

ampliar('Q11.01',{
minutos:45,
pregunta:'¿Cómo se sabe si un camión con veinte toneladas de cacahuetes es seguro analizando una cucharada?',
clave:r`El análisis empieza mucho antes de encender un aparato. Hay que decidir **qué se quiere saber**, coger una **muestra** que represente a todo el lote, prepararla sin perder ni añadir nada, medir y decir con qué duda. Casi siempre el mayor error está en la muestra. El mejor instrumento del mundo no arregla una cucharada mal elegida.`,
objetivos:['Ordenar los pasos de un análisis.','Calcular el error debido al muestreo.','Diseñar blancos, controles y recuperaciones.','Elegir una extracción eficaz.'],
requiere:['F01.06','Q04.07','Q05.06'],
abre:['Q11.02','Q11.03','Q11.08'],
matematicas:[
{t:'Las varianzas se suman',p:[
r`Dos errores independientes no se suman tal cual, sino sus cuadrados: $s^2=s_m^2+s_a^2$. Si el muestreo desvía un $10\ud{\%}$ y el aparato un $2\ud{\%}$: $\sqrt{100+4}=10,2$. Cambiar el aparato por uno perfecto solo baja a $10$. Por eso conviene atacar primero el error mayor.`]},
{t:'Contar cosas al azar',p:[
r`Si en una muestra caben de media $n$ granos contaminados, su número varía en torno a $\sqrt n$. El error relativo es $\frac{1}{\sqrt n}$: con $4$ granos, el $50\ud{\%}$; con $100$, el $10$; con $10\,000$, el $1$.`]}],
niveles:{
base:[
{t:'Siete pasos',p:[
{pasos:[
['Pregunta','¿Hay plomo en esta agua? ¿Más de lo permitido? No es lo mismo que «analizar el agua».'],
['Método','Según cuánto se espera, cuánto error se admite, tiempo y dinero.'],
['Toma de muestra','Que represente al conjunto.'],
['Preparación','Secar, moler, disolver, separar lo que estorba.'],
['Medida','Con patrones al lado.'],
['Cálculo','Con su incertidumbre y sus unidades.'],
['Conclusión','Responder a la pregunta del principio.']]},
r`Lo que se busca se llama **analito**. Todo lo demás es la **matriz**: la sangre, el suelo, el yogur. **Cualitativo** es saber si está; **cuantitativo**, cuánto.`]},
{t:'Una buena cucharada',p:[
r`En una bolsa de frutos secos las migas caen al fondo. Si coges solo de arriba, te equivocas. Una muestra sólida se hace por partes:`,
{lista:['Se toman muchas porciones pequeñas de sitios elegidos al **azar**.','Se juntan y se **muelen**: cuanto más fino, más representativo cada gramo.','Se hace un montón, se parte en cuatro, se tiran dos cuartos opuestos y se repite (**cuarteo**).']},
r`Con un líquido bien agitado es fácil. En un río hay que pensar en la hora, la profundidad y la orilla. Y todo se apunta: quién la cogió, cuándo y quién la ha tocado desde entonces. En un juicio, esa **cadena de custodia** vale tanto como el resultado. Muchos casos se han perdido por una etiqueta mal puesta.`]}],
intermedio:[
{t:'Guardar sin estropear',p:[
r`La muestra sigue viva después de cogerla. Los metales se pegan al vidrio y por eso se añade ácido nítrico y se usa plástico. Los pesticidas se pegan al plástico y por eso van en vidrio. Las bacterias se comen los nitratos: frío y oscuridad. Los gases se escapan: frasco lleno hasta arriba.`]},
{t:'Limpiar y concentrar',p:[
{tabla:{cab:['Técnica','Cómo','Para qué'],filas:[['Digestión','Ácido y microondas a 200 °C','Destruir la materia orgánica y medir metales'],['Líquido-líquido','Repartir entre agua y disolvente','Pasar lo graso al disolvente'],['Fase sólida','Un cartucho retiene el analito; luego se lava','Concentrar mil veces un contaminante'],['Espacio de cabeza','Medir el aire de encima','Alcohol en sangre, aromas']]}},
r`En una extracción, el reparto sigue un coeficiente $D=\frac{[A]_{org}}{[A]_{agua}}$. Varias pequeñas rinden más que una grande ([[Q11.08]] lo lleva al extremo):`,
{f:r`q^n=\left(\frac{V_a}{V_a+D\,V_o}\right)^n`}]},
{t:'Comprobar que no te engañas',p:[
{lista:['**Blanco**: se hace todo el proceso sin muestra. Lo que salga es contaminación.','**Patrón de control**: una muestra de valor conocido, mezclada con las demás.','**Recuperación**: se añade una cantidad conocida y se mira cuánta aparece. Entre el 80 y el 110 % suele aceptarse.','**Duplicados**: la misma muestra dos veces, sin decírselo al analista.']}]}],
carrera:[
{t:'Cuánta muestra hace falta',p:[
r`Con una contaminación repartida en granos sueltos, manda la estadística. Las **aflatoxinas** son el peor caso: un cacahuete de cada mil puede llevar toda la toxina del lote, y es un cancerígeno muy potente. Por eso la norma europea pide unos $20\ud{kg}$ de muestra para un lote grande, molidos enteros.`,
r`Para una mezcla de dos tipos de grano, con una fracción $p$ de uno, el error relativo es $\sqrt{\frac{1-p}{np}}$. La receta práctica de **Ingamells**, $mR^2=K$, dice que la masa necesaria crece con el cuadrado de la precisión que se pida. Moler a la mitad de diámetro hace ocho veces más granos por gramo.`]},
{t:'La trompeta de Horwitz',p:[
r`William Horwitz reunió miles de ensayos en los que varios laboratorios midieron lo mismo. La dispersión entre ellos casi no depende del método ni de la sustancia, solo de la **concentración**:`,
{f:r`RSD(\%)=2^{\,1-0,5\log_{10}C}`},
{figura:grafica({x:[-9,0],y:[0,50],ejeX:'log₁₀ de la concentración (fracción en masa)',ejeY:'dispersión entre laboratorios (%)',titulo:'Curva de Horwitz',series:[{f:x=>2**(1-.5*x)}],marcas:[{x:-2,y:4,texto:'1 %'},{x:-6,y:16,texto:'1 ppm'},{x:-9,y:45.3,texto:'1 ppb'}]}),pie:'Cada vez que la concentración baja cien veces, la dispersión se dobla.'},
r`Con $C=10^{-9}$ se admite un $45\ud{\%}$. Ver un resultado de «$1,234\ud{ppb}$» debería hacer sospechar.`]},
{t:'Un fraude que pasó los controles',p:[
r`La proteína de la leche se mide por su **nitrógeno** (método Kjeldahl, [[Q11.03]]), multiplicando por $6,38$. En 2008, en China, se aguó leche y se le añadió melamina, con un $67\ud{\%}$ de nitrógeno. El análisis daba bien. Enfermaron unos trescientos mil niños. El método era correcto, pero respondía a otra pregunta: cuánto nitrógeno hay, no cuánta proteína. La **selectividad** importa tanto como la precisión.`]},
{t:'Medir donde está el problema',p:[
r`Llevar el laboratorio al campo ahorra errores de transporte: sondas de oxígeno en un río, un espectrómetro de mano para aleaciones, sensores en línea en una fábrica de medicamentos que miden cada segundo sin abrir el reactor. Se pierde algo de exactitud y se ganan miles de datos. También cuenta el residuo: un método con $500\ud{mL}$ de disolvente por muestra puede pasar a $5$ sin perder calidad. Es la **química analítica verde**.`]}]},
formulas:[
{n:'Error total',f:r`s^2=s_{muestreo}^2+s_{an\acute alisis}^2`,d:'Las varianzas de causas independientes se suman.'},
{n:'Muestreo de dos tipos de grano',f:r`\frac{s}{p}=\sqrt{\frac{1-p}{np}}`,d:r`$n$ granos, fracción $p$ del que interesa.`},
{n:'Extracción repetida',f:r`q^n=\left(\frac{V_a}{V_a+DV_o}\right)^n`,d:'Fracción que queda en el agua.'},
{n:'Recuperación',f:r`R=\frac{C_{con}-C_{sin}}{C_{a\tilde nadida}}\cdot100`,d:'Con y sin adición.'}],
ejemplo:{t:'¿Vale la pena comprar un aparato mejor?',p:[
r`Un suelo se analiza con $1,0\ud{g}$ de muestra. El muestreo desvía un $8,0\ud{\%}$ y el aparato, un $3,0$. Se proponen dos mejoras: un aparato del $1,0\ud{\%}$ por $60\,000$ euros, o tomar $10\ud{g}$. ¿Cuál elegir?`,
{pasos:[
['Ahora',r`$\sqrt{8,0^2+3,0^2}=8,5\ud{\%}$.`],
['Aparato nuevo',r`$\sqrt{8,0^2+1,0^2}=8,1\ud{\%}$.`],
['Diez veces más muestra',r`El error baja $\sqrt{10}$: $2,53\ud{\%}$.`],
['Total',r`$\sqrt{2,53^2+3,0^2}=3,9\ud{\%}$.`]]}],
fin:[r`Nueve gramos más de suelo valen más que sesenta mil euros. Regla práctica: si el error de medida es ya un tercio del de muestreo, mejorar el aparato no sirve.`],
comprueba:[['sqrt(8.0^2+1.0^2)',8.062,''],['sqrt(8.0^2/10+3.0^2)',3.924,'']]},
ejercicios:[
{nivel:'base',p:r`Una muestra lleva de media $25$ granos contaminados. ¿Qué error relativo de muestreo cabe esperar, en %?`,calc:'100/sqrt(25)',r:20,u:'',pista:r`$\frac{1}{\sqrt n}$.`,sol:r`$\frac{1}{5}=20\ud{\%}$.`},
{nivel:'base',p:r`Un agua da $12\ud{\mu g/L}$. Se le añaden $20$ y da $30$. ¿Qué recuperación hay, en %?`,calc:'100*(30-12)/20',r:90,u:'',pista:'Lo que aparece entre lo añadido.',sol:r`$\frac{18}{20}=90\ud{\%}$.`},
{nivel:'intermedio',p:r`Con $D=5,0$, $100\ud{mL}$ de agua y una sola extracción con $60\ud{mL}$, ¿qué porcentaje queda en el agua?`,calc:'100*100/(100+5.0*60)',r:25,u:'',pista:'Una vez.',sol:r`$\frac{100}{400}=25\ud{\%}$.`},
{nivel:'intermedio',p:r`¿Y con tres extracciones de $20\ud{mL}$?`,calc:'100*(100/(100+5.0*20))^3',r:12.5,u:'',pista:'Al cubo.',sol:r`$\left(\frac{100}{200}\right)^3=12,5\ud{\%}$: la mitad, con el mismo disolvente.`},
{nivel:'carrera',p:r`¿Qué dispersión entre laboratorios, en %, predice Horwitz para $10\ud{\mu g/kg}$ ($C=10^{-8}$)?`,calc:'2^(1-0.5*(-8))',r:32,u:'',pista:r`$2^{1+4}$.`,sol:r`$2^5=32\ud{\%}$.`},
{nivel:'carrera',p:r`¿Cuántos granos hay que tomar para un error del $5,0\ud{\%}$ si el $2,0\ud{\%}$ son del tipo buscado?`,calc:'(1-0.02)/(0.02*0.05^2)',r:19600,u:'',pista:r`$n=\frac{1-p}{p\,e^2}$.`,sol:r`$\frac{0,98}{0,02\cdot0,0025}=19\,600$ granos.`}],
errores:[
['Mejorar el aparato cuando falla la muestra','Calcula primero qué error manda.'],
['Repetir la medida de la misma disolución y creer que se ha repetido el análisis','Solo se comprueba el aparato. Hay que repetir desde la muestra.'],
['Olvidar el blanco','El guante, el agua y el polvo también llevan metales.']],
test:[
['base','En un análisis de plomo en agua, el plomo es…',['la matriz','el analito','el blanco'],1,'Lo que se busca.'],
['base','Se muele una muestra sólida para…',['que cada gramo represente al conjunto','que pese menos','quitarle el agua por completo'],0,'Muchos más granos por gramo.'],
['base','Un blanco es…',['una muestra de color claro','el promedio de los resultados','todo el proceso sin muestra'],2,'Descubre la contaminación.'],
['intermedio','Para guardar agua y medir metales se añade…',['azúcar','ácido nítrico','lejía en exceso'],1,'Evita que se peguen a la pared.'],
['intermedio','Con el mismo volumen de disolvente, rinde más…',['una sola extracción grande','no extraer y evaporar','varias pequeñas'],2,'Cada vez queda una fracción.'],
['intermedio','Una recuperación del 60 % indica que…',['se pierde analito en el camino','la muestra está contaminada','todo ha ido bien'],0,'Hay que revisar la preparación.'],
['carrera','Según Horwitz, la dispersión entre laboratorios depende sobre todo de…',['la marca del aparato','el país','la concentración'],2,'Se dobla al bajar cien veces.'],
['carrera','La melamina engañó al análisis porque el método medía…',['nitrógeno total','grasa de la leche','bacterias vivas'],0,'No distingue de dónde viene.'],
['carrera','Si el muestreo desvía un 9 % y el aparato un 2 %, conviene…',['comprar otro aparato','tomar más muestra','repetir la lectura diez veces'],1,'Manda el error mayor.']],
resumen:['Un análisis va de la pregunta a la conclusión.','El muestreo suele ser la mayor fuente de error.','Blancos, controles y recuperaciones descubren los fallos.','Un método exacto puede responder a la pregunta equivocada.'],
fuentes:[['Wikipedia · Química analítica',wiki('Química analítica')],['Wikipedia · Muestreo (estadística)',wiki('Muestreo (estadística)')],['OpenStax · Química 2ed, 1.5 Incertidumbre, exactitud y precisión de las mediciones',OS+'1-5-incertidumbre-exactitud-y-precision-de-las-mediciones']]
})

ampliar('Q11.02',{
minutos:50,
pregunta:'Un aparato da una señal de 0,437. ¿Cuánto hay, y cómo sé que no es ruido?',
clave:r`Un instrumento no mide concentraciones: da una **señal**. Para traducirla se miden patrones de concentración conocida y se traza una recta, la **calibración**. Después se lee al revés. Y para saber si una señal pequeña es de verdad se compara con lo que baila el aparato cuando no hay nada: el **límite de detección**.`,
objetivos:['Ajustar y usar una recta de calibrado.','Calcular límites de detección y cuantificación.','Usar adición estándar y patrón interno.','Distinguir exactitud y precisión.'],
requiere:['Q11.01','F01.04','F01.07'],
abre:['Q11.04','Q11.08','Q11.09','Q11.10'],
matematicas:[
{t:'La recta que menos se equivoca',p:[
r`Con puntos $(x,y)$, la pendiente es $m=\frac{\sum(x-\bar x)(y-\bar y)}{\sum(x-\bar x)^2}$ y la ordenada, $b=\bar y-m\bar x$. Para $(0;\,0,01)$, $(1;\,0,21)$ y $(2;\,0,41)$: $\bar x=1$, $\bar y=0,21$, $m=\frac{0,20+0+0,20}{2}=0,20$ y $b=0,01$. Para leer una muestra se despeja: $x=\frac{y-b}{m}$.`]}],
niveles:{
base:[
{t:'Poner nombre a una señal',p:[
r`Es como una báscula sin números. Pones $1$, $2$ y $3\ud{kg}$ de harina, marcas dónde llega la aguja y luego pesas lo que quieras entre esas marcas.`,
{figura:grafica({x:[0,10],y:[0,.9],ejeX:'concentración (mg/L)',ejeY:'señal',titulo:'Recta de calibrado',series:[{f:x=>.012+.0850*x,nombre:'recta ajustada'},{puntos:[[0,.437],[5,.437],[5,0]],nombre:'lectura de la muestra',raya:true}],marcas:[{x:0,y:.011},{x:2,y:.184},{x:4,y:.350},{x:6,y:.521},{x:8,y:.694},{x:10,y:.861},{x:5,y:.437,texto:'muestra: 5,0',color:'var(--c2)'}]}),pie:'Se entra por la señal, se llega a la recta y se baja a la concentración.'},
{lista:['Al menos cinco patrones, más el blanco, repartidos por todo el intervalo.','La muestra debe caer **dentro**. Si se sale por arriba, se diluye.','No se alarga la recta más allá del último patrón.','Los patrones se miden mezclados y no del menor al mayor: así, una deriva del aparato no se disfraza de pendiente.']}]},
{t:'Exacto y preciso',p:[
r`**Preciso**: las repeticiones salen juntas. **Exacto**: la media cae en el valor verdadero. Una báscula que siempre marca $2\ud{kg}$ de más es muy precisa y nada exacta. Repetir muchas veces arregla la falta de precisión, pero no un fallo constante: para eso hay que medir algo de valor conocido ([[F01.04]]).`,
r`Un resultado sin su incertidumbre está a medias. «$5,0\pm0,2\ud{mg/L}$» permite decidir; «$5\ud{mg/L}$», no. Si el máximo legal son $5,1$, con la primera frase se ve que no está claro; con la segunda parecería que se cumple.`]}],
intermedio:[
{t:'¿Hay algo o no?',p:[
r`Se mide el blanco unas diez veces y se calcula su desviación $s$. Con la pendiente $m$:`,
{f:r`LOD=\frac{3,3\,s}{m}\qquad LOQ=\frac{10\,s}{m}`},
r`Por debajo del primero (**detección**) no se puede asegurar que haya algo. Entre los dos se puede decir «hay, pero poco». Solo por encima del segundo (**cuantificación**) se da un número. «No detectado» nunca significa «cero»: hay que poner el límite al lado.`]},
{t:'Cuando la matriz estorba',p:[
r`La sangre o el agua de mar pueden frenar o aumentar la señal. Los patrones en agua pura darían un resultado falso. Dos soluciones:`,
{lista:['**Adición estándar**: se reparte la muestra en varios matraces y se añaden cantidades crecientes de analito. La recta, alargada hasta señal cero, corta el eje en −C. Cada muestra lleva su propia calibración.','**Patrón interno**: se añade a todo la misma cantidad de una sustancia parecida, y se usa el cociente de señales. Corrige pérdidas y volúmenes de inyección irregulares. El mejor es el propio analito con deuterio o ^{13}C ([[Q11.07]]).']}]},
{t:'Lo que r² no cuenta',p:[
r`Un $r^2=0,999$ no demuestra que la relación sea recta. Una curva suave también lo da. Hay que dibujar los **residuos**, lo que se aparta cada punto. Si forman una sonrisa, es una curva. Si crecen con la concentración, los patrones altos mandan demasiado y conviene ponderar: dar más peso a los puntos que menos bailan. Otro síntoma es una ordenada lejos de cero sin que el blanco lo explique. Suele indicar contaminación o una sustancia de la matriz que también da señal.`]}],
carrera:[
{t:'La incertidumbre de una lectura',p:[
r`Con $N$ patrones, $k$ lecturas de la muestra y $s_y$ la dispersión en torno a la recta:`,
{f:r`s_x=\frac{s_y}{m}\sqrt{\frac1k+\frac1N+\frac{(y_0-\bar y)^2}{m^2\sum(x_i-\bar x)^2}}`},
r`Se lee mejor de lo que parece. El primer término baja repitiendo la muestra; el segundo, con más patrones; el tercero es cero en el **centro** de la recta y crece hacia los extremos. Conviene colocar los patrones de modo que la muestra caiga en medio. Para dar un intervalo del $95\ud{\%}$ se multiplica por la $t$ de Student con $N-2$ grados de libertad: $2,78$ con seis patrones.`]},
{t:'Dos maneras de equivocarse',p:[
r`Al decidir si hay algo se puede dar una falsa alarma ($\alpha$) o dejar escapar lo que sí está ($\beta$). El $3,3$ no es mágico: es $1,645+1,645$, y reduce los dos riesgos al $5\ud{\%}$. En un control antidopaje se busca un $\alpha$ mucho menor, porque una falsa alarma arruina una carrera. En un cribado de una enfermedad grave se hace al revés: se acepta más falsa alarma a cambio de no perder casos.`]},
{t:'Exacto respecto a qué',p:[
r`Un resultado es **trazable** si se puede seguir una cadena de comparaciones hasta una unidad del SI. En medio están los **materiales de referencia certificados**: leche, suelo o hígado con su contenido medido por varios métodos. Se analizan como una muestra más. Si el resultado difiere del certificado más de lo que permiten las dos incertidumbres juntas, hay un error sistemático.`,
{f:r`|x-x_{cert}|>2\sqrt{u_x^2+u_{cert}^2}`}]},
{t:'Validar',p:[
r`Antes de usar un método se demuestra que sirve: selectividad, intervalo lineal, exactitud, precisión en un mismo día y entre días, límites y **robustez**, que es aguantar pequeños cambios de temperatura o de pH. Después se vigila con una carta de control: se mide un patrón cada día y se dibuja. Un punto fuera de $3s$, o siete seguidos del mismo lado, obligan a parar. Muchos laboratorios participan además en ensayos a ciegas: reciben la misma muestra que otros cincuenta y comparan resultados. Es la prueba más honrada que hay, porque nadie sabe de antemano qué debe salir.`]}]},
formulas:[
{n:'Lectura inversa',f:r`C=\frac{y-b}{m}`,d:'Dentro del intervalo de los patrones.'},
{n:'Límites',f:r`LOD=\frac{3,3s}{m}\qquad LOQ=\frac{10s}{m}`,d:r`$s$: desviación del blanco.`},
{n:'Adición estándar',f:r`C_x=\frac{b}{m}`,d:'Ordenada entre pendiente, si el volumen final es el mismo.'},
{n:'Patrón interno',f:r`\frac{S_A}{S_{PI}}=F\,\frac{C_A}{C_{PI}}`,d:r`$F$: factor de respuesta, medido con una mezcla conocida.`}],
ejemplo:{t:'Plomo en vino por adición estándar',p:[
r`Se ponen $10,0\ud{mL}$ de vino en cuatro matraces de $25,0\ud{mL}$. Se añade plomo para tener $0$, $10$, $20$ y $30\ud{\mu g/L}$ de más en el matraz. Señales: $0,125$; $0,227$; $0,324$ y $0,428$. ¿Cuánto plomo tiene el vino?`,
{pasos:[
['Medias',r`$\bar x=15$ y $\bar y=0,276$.`],
['Pendiente',r`$\frac{(-15)(-0,151)+(-5)(-0,049)+5\cdot0,048+15\cdot0,152}{500}=0,01006$.`],
['Ordenada',r`$0,276-0,1509=0,1251$.`],
['En el matraz',r`$\frac{0,1251}{0,01006}=12,4\ud{\mu g/L}$.`],
['En el vino',r`$12,4\cdot\frac{25,0}{10,0}=31\ud{\mu g/L}$.`]]}],
fin:[r`Con patrones en agua, la pendiente habría sido mayor y el resultado, falso por abajo: el alcohol y los azúcares cambian la señal.`],
comprueba:[['(15*0.151+5*0.049+5*0.048+15*0.152)/500*1000',10.06,''],['(0.276-0.01006*15)/0.01006*2.5',31.09,'']]},
ejercicios:[
{nivel:'base',p:r`Una recta es $y=0,012+0,085x$. ¿Qué concentración da una señal de $0,352$?`,calc:'(0.352-0.012)/0.085',r:4,u:'',pista:'Resta la ordenada y divide.',sol:r`$\frac{0,340}{0,085}=4$.`},
{nivel:'base',p:r`Una muestra se diluyó de $5,0$ a $50\ud{mL}$ y dio $3,2\ud{mg/L}$. ¿Cuánto tenía la original, en mg/L?`,calc:'3.2*50/5.0',r:32,u:'',pista:'Factor diez.',sol:r`$3,2\cdot10=32\ud{mg/L}$.`},
{nivel:'intermedio',p:r`El blanco tiene $s=0,0020$ y la pendiente es $0,060$ por mg/L. ¿Cuál es el LOD, en mg/L?`,calc:'3.3*0.0020/0.060',r:.11,u:'',pista:r`$\frac{3,3s}{m}$.`,sol:r`$\frac{0,0066}{0,060}=0,11\ud{mg/L}$.`},
{nivel:'intermedio',p:r`En una adición estándar, la recta es $y=0,240+0,0300x$ (x en μg/L). ¿Cuánto hay en el matraz?`,calc:'0.240/0.0300',r:8,u:'',pista:'Ordenada entre pendiente.',sol:r`$\frac{0,240}{0,0300}=8\ud{\mu g/L}$.`},
{nivel:'carrera',p:r`Con $s_y=0,0040$, $m=0,085$, seis patrones, tres lecturas y la muestra en el centro, ¿cuánto vale $s_x$?`,calc:'0.0040/0.085*sqrt(1/3+1/6)',r:.0333,u:'',pista:'El tercer término es cero.',sol:r`$0,0471\cdot\sqrt{0,5}=0,0333$.`},
{nivel:'carrera',p:r`Un material certificado tiene $50,0\pm1,0$ ($u$) y se miden $46,0\pm1,5$ ($u$). ¿Cuánto vale la diferencia entre su incertidumbre combinada?`,calc:'4.0/sqrt(1.0^2+1.5^2)',r:2.22,u:'',pista:r`$\frac{|x-x_c|}{\sqrt{u^2+u_c^2}}$.`,sol:r`$\frac{4,0}{1,803}=2,22$: más de dos. Hay un error sistemático.`}],
errores:[
['Alargar la recta hasta donde cae la muestra','Fuera de los patrones nadie garantiza que siga recta. Diluye.'],
['Fiarse de r²','Mira los residuos.'],
['Escribir «0» cuando no se detecta','Lo correcto es «menor que» el límite.']],
test:[
['base','Una recta de calibrado relaciona…',['dos aparatos de distinta marca','señal y concentración','tiempo y precio'],1,'Se hace con patrones.'],
['base','Si las repeticiones salen juntas y lejos del valor real, el método es…',['preciso y no exacto','exacto y no preciso','exacto y también preciso'],0,'Hay un error constante.'],
['base','Si la muestra supera al último patrón, hay que…',['alargar la recta a mano','repetirla hasta que baje','diluirla'],2,'Para que caiga dentro.'],
['intermedio','«No detectado» significa…',['que la concentración es cero','que el aparato falla','que está por debajo del límite'],2,'Y hay que decir cuál es.'],
['intermedio','La adición estándar se usa cuando…',['la matriz cambia la señal','sobra tiempo','no hay blanco disponible'],0,'Cada muestra se calibra a sí misma.'],
['intermedio','Unos residuos en forma de sonrisa indican que…',['todo está bien','la relación no es una recta','falta un blanco'],1,'Aunque r² sea altísimo.'],
['carrera','La lectura inversa tiene menos incertidumbre…',['en el centro de la recta','en el patrón más alto','cerca del cero'],0,'El tercer término se anula.'],
['carrera','En antidopaje se reduce sobre todo el riesgo de…',['no usar suficientes patrones','gastar muestra','falsa alarma'],2,'Acusar a un inocente.'],
['carrera','Para descubrir un error sistemático lo mejor es…',['repetir cien veces la medida','analizar un material certificado','usar más decimales'],1,'De valor conocido.']],
resumen:['La calibración traduce señal a concentración.','LOD y LOQ dicen desde cuándo hay algo y desde cuándo se puede dar un número.','Adición estándar y patrón interno corrigen la matriz y las pérdidas.','Un método se valida y se vigila con materiales de referencia.'],
fuentes:[['Wikipedia · Curva de calibración',wiki('Curva de calibración')],['Wikipedia · Límite de detección',wiki('Límite de detección')],['Wikipedia · Precisión y exactitud',wiki('Precisión y exactitud')]]
})

ampliar('Q11.03',{
minutos:45,
pregunta:'¿Cómo se analizaba antes de los ordenadores, y por qué se sigue haciendo?',
clave:r`Con una **balanza** y una **bureta**. En la **gravimetría** se convierte lo que se busca en un sólido puro y se pesa. En la **volumetría** se cuenta cuánto reactivo hace falta para gastarlo. Son lentas y no ven trazas, pero aciertan al $0,1\ud{\%}$ con material barato. Y no necesitan patrones del analito: basta con la masa. Muchos patrones modernos se certifican así.`,
objetivos:['Elegir el tipo de valoración.','Calcular con valoraciones directas, por retroceso y por desplazamiento.','Usar factores gravimétricos.','Explicar cómo se consigue un precipitado puro.'],
requiere:['Q11.01','Q05.08','Q07.09','Q07.10','Q09.07'],
abre:['Q11.11','Q13.10'],
matematicas:[
{t:'El factor gravimétrico',p:[
r`Es la fracción de lo pesado que corresponde a lo buscado. Si se pesa Fe_{2}O_{3} ($159,69$) y se busca Fe ($55,85$): $\frac{2\cdot55,85}{159,69}=0,6994$. Se cuentan los átomos que se corresponden. Con $0,500\ud{g}$ de óxido hay $0,350\ud{g}$ de hierro.`]}],
niveles:{
base:[
{t:'Contar gotas',p:[
r`En una bureta hay un reactivo de concentración conocida. Se deja caer sobre la muestra hasta que algo cambia de color. En ese momento se han igualado los moles, y el volumen gastado dice cuánto había.`,
{tabla:{cab:['Tipo','Reacción','Para medir'],filas:[['Ácido-base','H^{+} + OH^{−}','Acidez del aceite, del vino, de la leche'],['Redox','Cambio de electrones','Lejía, agua oxigenada, vitamina C'],['Precipitación','Ag^{+} + Cl^{−}','Sal en el jamón o en el agua'],['Con EDTA','Metal y quelato','Dureza del agua']]}},
r`Hacen falta tres cosas: una reacción rápida, completa y con una proporción conocida. Y una forma de ver el final. Puede ser un indicador, o un electrodo que vigile el pH o el voltaje y dibuje la curva solo. Las máquinas actuales lo hacen sin nadie delante, cien muestras por noche. Conviene repetir tres veces y desechar la primera, que solo sirve para saber por dónde va.`]},
{t:'Pesar el resultado',p:[
r`Para saber cuánto sulfato hay en un agua se añade BaCl_{2}. Cae un polvo blanco de BaSO_{4}, que se filtra, se seca y se pesa. Con la masa y una regla de tres sale el sulfato. Theodore Richards midió así las masas atómicas de veinticinco elementos y recibió el Nobel de 1914.`,
r`Lo más corriente hoy es la **humedad**: se pesa un alimento, se seca a $105$ °C hasta que deja de perder y se vuelve a pesar.`]}],
intermedio:[
{t:'Cuando no se puede ir de frente',p:[
{lista:['**Por retroceso**: se añade un exceso conocido de reactivo y se mide lo que sobra. Sirve si la reacción es lenta o el analito es un sólido, como el carbonato de una cáscara de huevo.','**Por desplazamiento**: el analito libera otra cosa, y se valora esa. La lejía libera yodo del yoduro, y el yodo se valora con tiosulfato. El almidón da un azul que desaparece de golpe.','**Indirecta**: se mide un acompañante. El sulfato, por el bario que queda.']},
{f:r`ClO^-+2I^-+2H^+\to Cl^-+I_2+H_2O\qquad I_2+2S_2O_3^{2-}\to2I^-+S_4O_6^{2-}`}]},
{t:'Dureza con EDTA',p:[
r`Se fija el pH en $10$ con un tampón de amoniaco. El indicador, negro de eriocromo T, es rojo cuando lleva magnesio y azul cuando está libre. El EDTA coge primero el Ca^{2+} y el Mg^{2+} sueltos y al final arranca el magnesio del indicador: rojo a azul. Proporción siempre $1:1$ ([[Q09.07]]). A pH $12$, el magnesio precipita y se mide solo el calcio.`]},
{t:'Un indicador debe acertar',p:[
r`El color cambia en un punto (**final**) que no es exactamente el de igualdad de moles (**equivalencia**). En el método de Mohr, el cromato debe precipitar en rojo justo cuando se acaba el cloruro. Se ajusta su concentración, y se trabaja entre pH $6,5$ y $9$: si es más ácido, el cromato se protona; si es más básico, precipita Ag_{2}O.`]}],
carrera:[
{t:'Kjeldahl: proteína en la comida',p:[
{pasos:[
['Digerir','Ácido sulfúrico a 380 °C. Todo el nitrógeno de las proteínas queda como NH_{4}^{+}.'],
['Destilar','Con sosa pasa a NH_{3}, que se recoge en ácido bórico.'],
['Valorar','El borato formado, con HCl.'],
['Convertir',r`Nitrógeno por $6,25$: una proteína media tiene un $16\ud{\%}$.`]]},
r`Johan Kjeldahl lo inventó en 1883 en la cervecera Carlsberg, y sigue siendo método oficial. En la leche el factor es $6,38$ y en el trigo, $5,7$.`]},
{t:'Hacer un buen precipitado',p:[
r`Un sólido de grano grueso se filtra bien y arrastra pocas impurezas. El tamaño depende de la **sobresaturación relativa**, $\frac{Q-s}{s}$. Si es grande, nacen millones de núcleos diminutos y sale un coloide. Si es pequeña, unos pocos crecen. Por eso se precipita con disoluciones diluidas, en caliente, despacio y agitando.`,
{lista:['**Digestión**: dejar el sólido caliente unas horas. Los granos pequeños se disuelven y crecen los grandes.','**Precipitación homogénea**: el reactivo se genera dentro. La urea, al hervir, suelta OH^{−} poco a poco y por igual en todo el vaso.','**Lavar con un electrolito volátil**, como NH_{4}NO_{3}. Con agua pura, el AgCl vuelve a ser coloide y atraviesa el filtro.','**Volver a precipitar** si han quedado iones extraños atrapados dentro.']}]},
{t:'Pesar mientras se calienta',p:[
r`En la **termogravimetría**, una balanza sigue la masa al subir la temperatura. El oxalato de calcio hidratado pierde agua hacia $150$ °C, CO hacia $480$ y CO_{2} hacia $720$. Tres escalones con masas conocidas: se usa para comprobar el aparato. Con un cemento dice cuánta cal se ha carbonatado; con un medicamento, si lleva agua en el cristal.`]},
{t:'Cuánto error lleva una bureta',p:[
r`Una lectura tiene $\pm0,02\ud{mL}$ y son dos lecturas, así que $0,028$. En $25\ud{mL}$ es un $0,11\ud{\%}$; en $3\ud{mL}$, casi un $1$. Conviene ajustar la cantidad de muestra para gastar entre $20$ y $40\ud{mL}$. El reactivo se contrasta con un **patrón primario**: puro, estable y de masa molar alta, como el hidrogenoftalato de potasio ($204,2$). El NaOH no lo es, porque coge agua y CO_{2} del aire.`]}]},
formulas:[
{n:'Valoración directa',f:r`\frac{C_AV_A}{a}=\frac{C_RV_R}{r}`,d:r`$a$ y $r$: coeficientes de la reacción ajustada.`},
{n:'Por retroceso',f:r`n_A=\frac{a}{r}\left(n_{a\tilde nadido}-n_{sobrante}\right)`,d:'Primero el exceso; después, lo que sobra.'},
{n:'Gravimetría',f:r`m_A=m_{pp}\cdot\frac{a\,M_A}{b\,M_{pp}}`,d:'Factor gravimétrico.'},
{n:'Kjeldahl',f:r`\%P=\frac{1,4007\,C\,V\,f}{m}`,d:r`$C$ en mol/L, $V$ en mL y $m$ en g. $f=6,25$ si no se dice otra cosa.`}],
ejemplo:{t:'¿Cuánta proteína tiene esta pasta?',p:[
r`Se digieren $1,000\ud{g}$ de pasta. El amoniaco destilado gasta $18,6\ud{mL}$ de HCl $0,1000\ud{M}$; un blanco, $0,2\ud{mL}$. Factor $5,70$. ¿Qué porcentaje de proteína hay?`,
{pasos:[
['Volumen neto',r`$18,6-0,2=18,4\ud{mL}$.`],
['Nitrógeno',r`$18,4\cdot0,1000=1,84\ud{mmol}$, que son $25,8\ud{mg}$.`],
['Porcentaje de N',r`$2,58\ud{\%}$.`],
['Proteína',r`$2,58\cdot5,70=14,7\ud{\%}$.`]]}],
fin:[r`Es una buena pasta: por debajo del $12\ud{\%}$ se pega. Si alguien añadiera urea, el resultado subiría sin más proteína.`],
comprueba:[['18.4*0.1000*14.007/1000*100',2.577,''],['2.577*5.70',14.69,'']]},
ejercicios:[
{nivel:'base',p:r`$25,0\ud{mL}$ de vinagre diluido gastan $20,0\ud{mL}$ de NaOH $0,100\ud{M}$. ¿Qué concentración tienen, en mol/L?`,calc:'20.0*0.100/25.0',r:.08,u:'',pista:'Uno a uno.',sol:r`$\frac{2,00}{25,0}=0,08\ud{M}$.`},
{nivel:'base',p:r`Un pan pasa de $5,00$ a $3,20\ud{g}$ al secarlo. ¿Qué humedad tiene, en %?`,calc:'100*(5.00-3.20)/5.00',r:36,u:'',pista:'Lo perdido entre lo inicial.',sol:r`$\frac{1,80}{5,00}=36\ud{\%}$.`},
{nivel:'intermedio',p:r`$0,500\ud{g}$ de muestra dan $0,420\ud{g}$ de BaSO_{4} ($233,4$). ¿Qué porcentaje de sulfato ($96,06$) tiene?`,calc:'100*0.420*96.06/233.4/0.500',r:34.6,u:'',pista:'Factor gravimétrico.',sol:r`$0,420\cdot0,4116=0,1729\ud{g}$: $34,6\ud{\%}$.`},
{nivel:'intermedio',p:r`A $0,500\ud{g}$ de cáscara de huevo se añaden $50,0\ud{mL}$ de HCl $0,250\ud{M}$. Sobra ácido, que gasta $30,0\ud{mL}$ de NaOH $0,100\ud{M}$. ¿Qué porcentaje de CaCO_{3} ($100,1$) tiene?`,calc:'100*(50.0*0.250-30.0*0.100)/2/1000*100.1/0.500',r:95.1,u:'',pista:'Dos HCl por carbonato.',sol:r`$12,5-3,0=9,5\ud{mmol}$; $4,75$ de carbonato: $0,475\ud{g}$, $95,1\ud{\%}$.`},
{nivel:'carrera',p:r`$5,00\ud{mL}$ de lejía con yoduro gastan $36,0\ud{mL}$ de tiosulfato $0,200\ud{M}$. ¿Cuántos g/L de NaClO ($74,44$) tiene?`,calc:'36.0*0.200/2/5.00*74.44',r:53.6,u:'',pista:'Dos tiosulfatos por hipoclorito.',sol:r`$3,60\ud{mmol}$ en $5,00\ud{mL}$: $0,720\ud{M}$, $53,6\ud{g/L}$.`},
{nivel:'carrera',p:r`$0,2000\ud{g}$ de CaC_{2}O_{4}·H_{2}O ($146,1$) se calientan hasta CaO ($56,08$). ¿Cuántos mg quedan?`,calc:'200.0*56.08/146.1',r:76.8,u:'',pista:'Uno a uno.',sol:r`$200,0\cdot0,3838=76,8\ud{mg}$.`}],
errores:[
['Usar NaOH como patrón primario','Coge agua y CO_{2}. Se contrasta cada día.'],
['Olvidar la proporción de la reacción','Dos tiosulfatos por yodo, dos ácidos por carbonato.'],
['Gastar dos mililitros de bureta','El error relativo se dispara. Toma más muestra o diluye el reactivo.']],
test:[
['base','En una valoración se mide…',['el volumen gastado','la temperatura al final','el tiempo que tarda'],0,'De concentración conocida.'],
['base','En una gravimetría, el resultado sale de…',['un color','una corriente eléctrica','una pesada'],2,'De un sólido puro.'],
['base','La dureza del agua se valora con…',['permanganato','EDTA','nitrato de plata'],1,'Atrapa calcio y magnesio.'],
['intermedio','Una valoración por retroceso conviene cuando…',['la reacción directa es lenta','no hay ninguna balanza a mano','el analito es un gas noble'],0,'Se añade exceso y se mide lo que sobra.'],
['intermedio','En la yodometría, el final se ve porque…',['aparece un gas','desaparece el azul del almidón','precipita plata'],1,'Se acaba el yodo.'],
['intermedio','El factor 6,25 convierte…',['gramos de sal en moles de sal','volumen en masa','nitrógeno en proteína'],2,'El 16 % de una proteína es N.'],
['carrera','Para obtener cristales grandes conviene precipitar…',['rápido y en frío','con reactivos muy concentrados','despacio y en caliente'],2,'Poca sobresaturación.'],
['carrera','El AgCl se lava con ácido nítrico diluido y no con agua pura para que…',['no vuelva a ser un coloide','se disuelva un poco','cambie de color'],0,'Sin electrolito se dispersa y atraviesa el filtro.'],
['carrera','Un patrón primario debe ser…',['un ácido fuerte y muy concentrado','puro, estable y pesado','muy soluble en grasa'],1,'Como el hidrogenoftalato de potasio.']],
resumen:['La volumetría cuenta reactivo y la gravimetría pesa un sólido puro.','Hay valoraciones directas, por retroceso y por desplazamiento.','Un buen precipitado se hace despacio, diluido y en caliente.','Gastar de 20 a 40 mL mantiene el error cerca del 0,1 %.'],
fuentes:[['OpenStax · Química 2ed, 4.5 Análisis químico cuantitativo',OS+'4-5-analisis-quimico-cuantitativo'],['Wikipedia · Análisis volumétrico',wiki('Análisis volumétrico')],['Wikipedia · Análisis gravimétrico',wiki('Análisis gravimétrico')],['Wikipedia · Método Kjeldahl',wiki('Método Kjeldahl')]]
})

ampliar('Q11.04',{
minutos:50,
pregunta:'¿Cómo mide un dedal de plástico en el dedo el oxígeno de la sangre?',
clave:r`Con dos luces. Una sustancia absorbe unos colores y deja pasar otros, y absorbe **más cuanta más hay**. La hemoglobina con oxígeno deja pasar mejor el rojo; sin él, mejor el infrarrojo. Comparando las dos se sabe la proporción. La **ley de Lambert y Beer** dice cuánta luz se pierde, y convierte un color en un número.`,
objetivos:['Aplicar la ley de Lambert y Beer.','Analizar mezclas de dos sustancias.','Reconocer las causas de desviación.','Comparar absorción y fluorescencia.'],
requiere:['Q11.02','Q01.08','Q09.10'],
abre:['Q11.09','Q12.06','Q13.09'],
matematicas:[
{t:'Por qué un logaritmo',p:[
r`Cada milímetro quita la misma **fracción** de luz. Si uno deja el $50\ud{\%}$, dos dejan el $25$ y tres, el $12,5$: una exponencial. Su logaritmo crece en línea recta. $A=-\log_{10}T$: con $T=0,10$, $A=1$; con $0,01$, $A=2$. Con $0,50$, $0,301$.`]}],
niveles:{
base:[
{t:'Transmitancia y absorbancia',p:[
r`Se hace pasar luz de un solo color por la muestra. La **transmitancia** es la parte que sale: $T=\frac{I}{I_0}$. La **absorbancia** es su logaritmo cambiado de signo:`,
{f:r`A=-\log_{10}T=\varepsilon\,\ell\,c`},
{lista:['$\\varepsilon$: lo que absorbe cada mol, a ese color.','$\\ell$: el grosor que cruza la luz, casi siempre 1 cm.','$c$: la concentración.']},
r`El doble de té en la taza da el doble de absorbancia. El doble de taza, también. Es lo mismo que pasa con las gafas de sol puestas una sobre otra.`,
{tabla:{cab:['A','Luz que pasa'],filas:[['0','100 %'],['0,3','50 %'],['1','10 %'],['2','1 %'],['3','0,1 %']]}}]},
{t:'Elegir el color',p:[
r`Se barre la luz de $200$ a $800\ud{nm}$ y se dibuja el **espectro**. Se trabaja en el máximo, donde hay más señal y un pequeño error de longitud de onda apenas cambia nada. El color de la luz es el complementario del que se ve: para una disolución azul de cobre, luz roja. Dentro del aparato, una rejilla separa la luz blanca en colores y una rendija deja pasar solo uno. Cuanto más estrecha, mejor se ven los picos finos y menos luz llega.`,
r`Antes de medir se pone a cero con el **blanco**: la misma cubeta, el mismo disolvente, sin la sustancia. Por debajo de $350\ud{nm}$ la cubeta debe ser de cuarzo: el vidrio y el plástico absorben el ultravioleta.`]}],
intermedio:[
{t:'Si no tiene color, se le da',p:[
r`El hierro del agua no se ve. Con fenantrolina forma un complejo naranja ($\varepsilon=11\,100$ a $510\ud{nm}$) y se mide hasta $0,05\ud{mg/L}$. El fosfato da un azul de molibdeno. La glucosa, con una enzima, un rosa. Son miles de métodos, y están en los análisis de sangre de cada mañana. El reactivo ha de ir en exceso, y hay que esperar el tiempo justo: el color tarda en formarse y a veces luego se apaga.`,
r`El **ADN** se mide a $260\ud{nm}$ sin añadir nada: $A=1$ son $50\ud{\mu g/mL}$. Las proteínas, a $280$. El cociente de las dos dice si el ADN está limpio: cerca de $1,8$.`]},
{t:'Dos sustancias a la vez',p:[
r`Las absorbancias se suman. Con dos sustancias se mide a dos longitudes de onda y se resuelve un sistema:`,
{f:r`A_1=\varepsilon_{x1}c_x+\varepsilon_{y1}c_y\qquad A_2=\varepsilon_{x2}c_x+\varepsilon_{y2}c_y`},
r`El **pulsioxímetro** hace eso a $660$ y $940\ud{nm}$, y se fija solo en la parte que late, que es la sangre arterial. Tiene fallos conocidos: el monóxido de carbono lo engaña, porque la carboxihemoglobina parece oxigenada, y en pieles oscuras tiende a dar valores algo altos.`]},
{t:'Cuándo deja de ser recta',p:[
{lista:['**Demasiado concentrada**: por encima de 0,01 M las moléculas se estorban.','**Reacción**: el cromato y el dicromato se convierten uno en otro al diluir. Se fija el pH.','**Luz parásita**: un poco de luz que no atraviesa la muestra aplana la curva por arriba.','**Turbidez**: las partículas desvían la luz y parece que absorben.']},
r`El intervalo bueno de absorbancia va de $0,1$ a $1,5$. Por debajo, la señal se confunde con el ruido; por encima, llega tan poca luz que el detector apenas la distingue. Si la muestra se sale, se diluye un número exacto de veces y se multiplica al final. Y las cubetas se cogen por las caras mates: una huella de dedo también absorbe luz, y se cuenta como si fuera analito.`]}],
carrera:[
{t:'Luz parásita y error',p:[
r`Si llega una fracción $s$ de luz que no debía, lo que se lee es $A_{obs}=-\log_{10}\frac{T+s}{1+s}$. Con $s=0,001$, una absorbancia real de $3$ se lee como $2,7$, y por mucho que se concentre nunca se pasa de $3$.`,
{figura:grafica({x:[0,5],y:[0,5],ejeX:'absorbancia real',ejeY:'absorbancia leída',titulo:'Efecto de la luz parásita',series:[{f:a=>a,nombre:'sin luz parásita',raya:true},{f:a=>-Math.log10((10**-a+.001)/1.001),nombre:'0,1 %'},{f:a=>-Math.log10((10**-a+.01)/1.01),nombre:'1 %'}]}),pie:'Por eso los resultados con absorbancias de 2 o más dan poca confianza en un aparato sencillo.'}]},
{t:'Puntos isosbésticos',p:[
r`Si dos formas de la misma sustancia se convierten una en otra, sus espectros se cruzan donde tienen igual $\varepsilon$. En ese punto la absorbancia no cambia durante la reacción. Un cruce nítido indica que solo hay **dos** especies. Si el cruce se mueve, hay una tercera.`,
r`Con el espectro a varios pH se saca el pKa de un indicador; con proporciones distintas de metal y ligando, la fórmula de un complejo (método de **Job**: el máximo cae en la proporción justa).`]},
{t:'Fluorescencia',p:[
r`Unas pocas moléculas devuelven la luz con menos energía. Se mide a $90$° del haz, sobre fondo **negro**. Ahí está la ventaja: en absorción hay que notar una pequeña diferencia entre dos luces grandes; en fluorescencia, una lucecita en la oscuridad. Se detecta de cien a mil veces menos, y se ha llegado a ver moléculas de una en una.`,
{f:r`F=k\,I_0\,\Phi\,\varepsilon\ell c`},
r`Solo es recta si $A<0,05$. Con más, las primeras capas se quedan la luz y las del fondo no ven nada. El O_{2} disuelto la apaga (**Stern y Volmer**), y eso mismo sirve para medir oxígeno.`]},
{t:'Muchos colores a la vez',p:[
r`Con un espectro completo se pueden separar diez componentes con estadística (mínimos cuadrados parciales). Así se mide en segundos, con infrarrojo cercano, la proteína y la humedad de un remolque de trigo. El peligro es que el modelo no entiende de química. Si llega una muestra distinta de las que usó para aprender, da un número con toda tranquilidad.`]}]},
formulas:[
{n:'Lambert-Beer',f:r`A=\log_{10}\frac{I_0}{I}=\varepsilon\ell c`,d:r`$\varepsilon$ en $\ud{L/(mol\,cm)}$. Las absorbancias se suman.`},
{n:'Luz parásita',f:r`A_{obs}=-\log_{10}\frac{T+s}{1+s}`,d:r`$s$: fracción de luz que no atraviesa la muestra.`},
{n:'Stern-Volmer',f:r`\frac{F_0}{F}=1+K_{SV}[Q]`,d:r`$Q$: la sustancia que apaga.`},
{n:'Fluorescencia',f:r`F=kI_0\Phi\varepsilon\ell c`,d:'Para absorbancias pequeñas.'}],
ejemplo:{t:'Cobalto y níquel en la misma disolución',p:[
r`En cubeta de $1\ud{cm}$, a $510\ud{nm}$: $\varepsilon_{Co}=36,4$ y $\varepsilon_{Ni}=5,5$. A $656\ud{nm}$: $1,2$ y $17,5$. Se lee $A_{510}=0,520$ y $A_{656}=0,280$. ¿Cuánto hay de cada uno?`,
{pasos:[
['Sistema',r`$36,4x+5,5y=0,520$ y $1,2x+17,5y=0,280$.`],
['Determinante',r`$36,4\cdot17,5-5,5\cdot1,2=630,4$.`],
['Cobalto',r`$\frac{0,520\cdot17,5-5,5\cdot0,280}{630,4}=0,0120\ud{M}$.`],
['Níquel',r`$\frac{36,4\cdot0,280-1,2\cdot0,520}{630,4}=0,0152\ud{M}$.`]]}],
fin:[r`Sale bien porque cada uno domina en su longitud de onda. Si los dos espectros fueran casi iguales, el determinante sería casi cero y un error pequeño en la lectura daría un disparate.`],
comprueba:[['(0.520*17.5-5.5*0.280)/630.4*1000',11.99,''],['(36.4*0.280-1.2*0.520)/630.4*1000',15.18,'']]},
ejercicios:[
{nivel:'base',p:r`Una muestra deja pasar el $20\ud{\%}$ de la luz. ¿Qué absorbancia tiene?`,calc:'-ln(0.20)/ln(10)',r:.699,u:'',pista:r`$-\log_{10}0,20$.`,sol:r`$0,699$.`},
{nivel:'base',p:r`Una disolución $2,0\cdot10^{-5}\ud{M}$ tiene $A=0,30$ en $1\ud{cm}$. ¿Cuánto vale $\varepsilon$?`,calc:'0.30/2.0e-5',r:15000,u:'',pista:r`$\frac{A}{\ell c}$.`,sol:r`$\frac{0,30}{2,0\cdot10^{-5}}=15\,000$.`},
{nivel:'intermedio',p:r`Un complejo de hierro ($\varepsilon=11\,100$) da $A=0,333$. ¿Cuántos mg/L de Fe ($55,85$) hay?`,calc:'0.333/11100*55.85*1000',r:1.68,u:'',pista:'Halla mol/L y pasa a mg.',sol:r`$3,00\cdot10^{-5}\ud{M}$, que son $1,68\ud{mg/L}$.`},
{nivel:'intermedio',p:r`Un ADN diluido $40$ veces da $A_{260}=0,45$. ¿Cuántos μg/mL tenía?`,calc:'0.45*50*40',r:900,u:'',pista:r`$50\ud{\mu g/mL}$ por unidad.`,sol:r`$0,45\cdot50\cdot40=900\ud{\mu g/mL}$.`},
{nivel:'carrera',p:r`¿Qué absorbancia se lee si la real es $2,50$ y hay un $0,50\ud{\%}$ de luz parásita?`,calc:'-ln((10^(-2.50)+0.005)/1.005)/ln(10)',r:2.09,u:'',pista:r`$T=0,00316$.`,sol:r`$-\log_{10}\frac{0,00816}{1,005}=2,09$: un error del $16\ud{\%}$.`},
{nivel:'carrera',p:r`El oxígeno reduce la fluorescencia de un colorante a la mitad con $0,27\ud{mM}$. ¿Cuánto vale $K_{SV}$, en L/mmol?`,calc:'(2-1)/0.27',r:3.7,u:'',pista:r`$\frac{F_0}{F}=2$.`,sol:r`$\frac{1}{0,27}=3,7\ud{L/mmol}$.`}],
errores:[
['Promediar transmitancias','La que es proporcional a la concentración es la absorbancia.'],
['Medir con A = 3','Casi no llega luz. Diluye.'],
['Usar cubetas de plástico en el ultravioleta','Absorben ellas. Cuarzo.']],
test:[
['base','Si se dobla la concentración, la absorbancia…',['baja a la mitad','se dobla','no cambia'],1,'Es proporcional.'],
['base','Con A = 1 pasa…',['el 10 % de la luz','el 1 % de la luz','la mitad de la luz'],0,r`$10^{-1}$.`],
['base','El blanco sirve para…',['limpiar la lámpara','calentar el aparato','descontar cubeta y disolvente'],2,'Se pone a cero con él.'],
['intermedio','Una disolución azul se mide mejor con luz…',['azul','blanca sin filtrar','roja'],2,'Es la que absorbe.'],
['intermedio','Para medir dos sustancias mezcladas hacen falta…',['dos longitudes de onda','dos aparatos distintos','dos temperaturas'],0,'Dos ecuaciones.'],
['intermedio','El monóxido de carbono engaña al pulsioxímetro porque…',['tapa la luz del todo','su hemoglobina parece oxigenada','enfría el dedo'],1,'Absorbe de forma parecida.'],
['carrera','Un punto isosbéstico nítido indica…',['que la reacción ha terminado','que hay luz parásita','que solo hay dos especies'],2,'Que se convierten una en otra.'],
['carrera','La fluorescencia detecta menos cantidad porque…',['mide sobre fondo oscuro','usa más muestra','no necesita lámpara'],0,'No compara dos luces grandes.'],
['carrera','Con un 1 % de luz parásita, la absorbancia leída no pasa de unos…',['10','2','0,5'],1,r`$-\log_{10}0,01$.`]],
resumen:['La absorbancia es proporcional a concentración y recorrido.','Se mide en el máximo, con blanco y entre 0,1 y 1,5.','Las absorbancias se suman: dos ondas para dos sustancias.','La fluorescencia es más sensible; la luz parásita limita por arriba.'],
fuentes:[['Wikipedia · Ley de Beer-Lambert',wiki('Ley de Beer-Lambert')],['Wikipedia · Espectrofotometría',wiki('Espectrofotometría')],['Wikipedia · Espectroscopia ultravioleta-visible',wiki('Espectroscopia ultravioleta-visible')]]
})

ampliar('Q11.05',{
minutos:50,
pregunta:'¿Cómo se puede saber qué plástico es una botella en dos segundos y sin tocarla?',
clave:r`Con luz **infrarroja**. Los enlaces son como muelles: cada uno vibra a su ritmo y absorbe la luz que lleva ese mismo ritmo. Un C=O siempre lo hace hacia $1700\ud{cm^{-1}}$ y un O–H, hacia $3400$. El espectro es un código de barras de los grupos de la molécula. Las plantas de reciclaje lo usan para separar botellas sobre una cinta en marcha.`,
objetivos:['Calcular la frecuencia de una vibración.','Reconocer los grupos en un espectro.','Explicar qué desplaza una banda.','Comparar infrarrojo y Raman.'],
requiere:['Q03.05','Q10.01','Q11.01'],
abre:['Q11.11','Q13.09'],
matematicas:[
{t:'Número de onda',p:[
r`En infrarrojo se usa $\tilde\nu=\frac1\lambda$, en $\ud{cm^{-1}}$: cuántas ondas caben en un centímetro. Crece con la energía. Con $\lambda=5,0\ud{\mu m}=5,0\cdot10^{-4}\ud{cm}$, $\tilde\nu=2000\ud{cm^{-1}}$. La conversión rápida es $\frac{10\,000}{\lambda}$ con $\lambda$ en micras.`]},
{t:'Masa reducida',p:[
r`Cuando dos masas vibran unidas, cuenta $\mu=\frac{m_1m_2}{m_1+m_2}$. Para C–H: $\frac{12\cdot1}{13}=0,92$. Casi la del hidrógeno: el ligero es el que se mueve. Para C–O, $\frac{12\cdot16}{28}=6,86$.`]}],
niveles:{
base:[
{t:'Muelles y bolas',p:[
r`Cuelga una bola de un muelle. Si el muelle es más fuerte, oscila más deprisa. Si la bola pesa más, más despacio. Con los enlaces pasa igual:`,
{lista:['Triple > doble > sencillo: C≡C hacia 2150, C=C hacia 1650, C–C hacia 1000.','Con hidrógeno, que no pesa nada, muy arriba: de 2800 a 3600.']},
r`Una molécula absorbe infrarrojo solo si al vibrar cambia su **dipolo**. El N_{2} y el O_{2} no lo hacen: por eso el aire es transparente al calor de la Tierra, y el CO_{2} y el agua, no ([[Q13.09]]).`]},
{t:'El mapa',p:[
{tabla:{cab:['Zona (cm⁻¹)','Grupo','Aspecto'],filas:[['3200 a 3550','O–H de alcohol','Ancha y redonda'],['2500 a 3300','O–H de ácido','Anchísima, como una barba'],['3300 a 3500','N–H','Una punta (NH) o dos (NH_{2})'],['2850 a 3100','C–H','Varias finas'],['2100 a 2260','C≡N, C≡C','Fina y solitaria'],['1650 a 1820','C=O','Fuerte; la más fácil de ver'],['1600 y 1500','Anillo de benceno','Dos finas'],['1000 a 1300','C–O','Fuerte']]}},
r`Por debajo de $1500$ está la **huella dactilar**: cientos de bandas que nadie interpreta una a una, pero que son únicas de cada sustancia. Se compara con una biblioteca. La policía identifica así una droga, una pintura de coche o una fibra.`]}],
intermedio:[
{t:'Qué mueve la banda del C=O',p:[
{tabla:{cab:['Compuesto','C=O (cm⁻¹)','Por qué'],filas:[['Cloruro de ácido','1800','El Cl tira: enlace más fuerte'],['Éster','1740','El O tira más de lo que cede'],['Aldehído','1730','—'],['Cetona','1715','Referencia'],['Ácido (en parejas)','1710','Enlaces de hidrógeno'],['Conjugada con C=C','1685','La resonancia lo debilita'],['Amida','1650','El N cede mucho'],['Cetona en anillo de 5; de 4','1745; 1780','Tensión']]}},
r`Es la misma escala de reactividad del [[Q10.10]]. El C=O que más vibra es el que mejor se deja atacar.`]},
{t:'Cómo se hace',p:[
r`Un aparato moderno no va color por color. Manda todos a la vez por un **interferómetro** con un espejo que se mueve, y una transformada de Fourier separa los ritmos, como tu oído separa las notas de un acorde. Tarda un segundo y se pueden sumar cientos de barridos.`,
r`Con el accesorio **ATR** no hay que preparar nada: se aprieta la muestra contra un cristal de diamante, y la luz, que se refleja por dentro, asoma una o dos micras. Vale para un polvo, una gota de aceite o un dedo.`]},
{t:'Ver enlaces de hidrógeno',p:[
r`Un O–H libre da una punta fina a $3600$. Enganchado a otro, el enlace se debilita, baja a $3300$ y se ensancha, porque hay muchas distancias distintas. Si al diluir en un disolvente la banda ancha encoge y crece la fina, el enlace era **entre** moléculas. Si no cambia, es dentro de una misma.`]}],
carrera:[
{t:'Calcular la posición',p:[
{f:r`\tilde\nu=\frac{1}{2\pi c}\sqrt{\frac k\mu}=130,3\sqrt{\frac{k}{\mu}}`},
r`con $k$ en N/m y $\mu$ en g/mol. Valores típicos: $500$ para un enlace sencillo, $1000$ para uno doble y $1500$ para uno triple. Para C–H: $130,3\sqrt{\frac{500}{0,923}}=3030\ud{cm^{-1}}$. Cambiar H por D divide entre $1,36$: aparece a $2225$, donde no suele haber nada. Es la manera de marcar un enlace y seguirlo.`,
r`El muelle real no es perfecto. Con más energía los escalones se juntan, hasta que se rompe ([[Q03.01]]). Por eso el primer **sobretono** cae un poco por debajo del doble. Los sobretonos de O–H y C–H, débiles, forman el **infrarrojo cercano**: atraviesa un saco de grano y permite medir sin moler.`]},
{t:'Contar vibraciones',p:[
r`$N$ átomos tienen $3N$ movimientos. Tres son desplazarse y tres, girar (dos si es lineal). Quedan $3N-6$ vibraciones, o $3N-5$. El agua, $3$; el CO_{2}, $4$; el benceno, $30$, de las que se ven $4$ en el infrarrojo. El resto son simétricas o coinciden.`,
r`En el CO_{2}, el estiramiento simétrico no cambia el dipolo y no absorbe. El antisimétrico ($2349$) y el doblado ($667$), sí. El de $667$ cae justo donde la Tierra emite más calor.`]},
{t:'Raman: el otro lado',p:[
r`Se ilumina con un láser. Casi toda la luz rebota igual, pero una parte en diez millones sale con algo menos de energía: la que se ha quedado la vibración. Aquí lo que debe cambiar es la **polarizabilidad**, lo que se deforma la nube. En una molécula con centro de simetría, lo que se ve en uno no se ve en el otro (**exclusión mutua**).`,
{tabla:{cab:['','Infrarrojo','Raman'],filas:[['Mejor para','C=O, O–H, N–H','C=C, S–S, anillos'],['Agua','Lo tapa todo','Casi no molesta'],['A través de vidrio','No','Sí'],['Enemigo','El agua','La fluorescencia']]}},
r`Raman lee una pastilla sin sacarla del blíster y un pigmento sin tocar el cuadro. En *Perseverance*, en Marte, van los dos. Sobre una superficie de plata rugosa, la señal crece un millón de veces y se ha llegado a ver una sola molécula.`]},
{t:'Medir cantidades',p:[
r`Lambert y Beer también valen aquí. En una gasolinera se mide el etanol; en urgencias, el CO_{2} que exhala un paciente; en un satélite, el metano de un vertedero. Un detector de CO_{2} de aula lleva una lámpara, un tubo y un filtro a $4,26\ud{\mu m}$.`]}]},
formulas:[
{n:'Frecuencia de un enlace',f:r`\tilde\nu=130,3\sqrt{\frac k\mu}`,d:r`En $\ud{cm^{-1}}$, con $k$ en N/m y $\mu$ en g/mol.`},
{n:'Masa reducida',f:r`\mu=\frac{m_1m_2}{m_1+m_2}`,d:'Domina el átomo ligero.'},
{n:'Número de vibraciones',f:r`3N-6`,d:r`$3N-5$ si la molécula es lineal.`},
{n:'Efecto isotópico',f:r`\frac{\tilde\nu_H}{\tilde\nu_D}=\sqrt{\frac{\mu_D}{\mu_H}}`,d:r`Cerca de $1,36$ para C–H.`}],
ejemplo:{t:'¿Cuál de los tres es?',p:[
r`Un líquido C_{3}H_{6}O tiene bandas a $2990$, $1715$ y $1220\ud{cm^{-1}}$. No hay nada por encima de $3100$ ni dos puntas cerca de $2720$ y $2820$. Candidatos: acetona, propanal y prop-2-en-1-ol. ¿Cuánto vale la $k$ de su C=O?`,
{pasos:[
['Sin O–H','No hay banda ancha a 3300: no es el alcohol.'],
['Con C=O',r`$1715$: cetona o aldehído.`],
['Aldehído o cetona','El H del aldehído da dos puntas hacia 2720 y 2820. No están: acetona.'],
['Constante',r`$k=\mu\left(\frac{\tilde\nu}{130,3}\right)^2=6,857\cdot173,2=1188\ud{N/m}$.`]]}],
fin:[r`Lo que **falta** en un espectro informa tanto como lo que hay. Sin banda a $1700$, no hay C=O, y punto.`],
comprueba:[['6.857*(1715/130.3)^2',1188,''],['12.00*16.00/28.00',6.857,'']]},
ejercicios:[
{nivel:'base',p:r`¿Qué número de onda, en $\ud{cm^{-1}}$, tiene una luz de $4,0\ud{\mu m}$?`,calc:'10000/4.0',r:2500,u:'',pista:r`$\frac{10\,000}{\lambda}$.`,sol:r`$2500\ud{cm^{-1}}$.`},
{nivel:'base',p:r`¿Cuántas vibraciones tiene el metano, CH_{4}?`,calc:'3*5-6',r:9,u:'',pista:r`$3N-6$.`,sol:r`$15-6=9$.`},
{nivel:'intermedio',p:r`Calcula la posición del enlace C≡N con $k=1750\ud{N/m}$ y masas $12$ y $14$.`,calc:'130.3*sqrt(1750/(12*14/26))',r:2144,u:'',pista:r`$\mu=6,46$.`,sol:r`$130,3\sqrt{270,8}=2144\ud{cm^{-1}}$.`},
{nivel:'intermedio',p:r`Un C–H vibra a $2950\ud{cm^{-1}}$. ¿Dónde aparecerá el C–D? ($\mu$: $0,923$ y $1,714$.)`,calc:'2950*sqrt(0.923/1.714)',r:2165,u:'',pista:'Raíz del cociente.',sol:r`$2950\cdot0,7338=2165\ud{cm^{-1}}$.`},
{nivel:'carrera',p:r`¿Qué fracción de moléculas, en %, está en el primer estado excitado de una vibración de $667\ud{cm^{-1}}$ a $288\ud{K}$? Usa $e^{-1,4388\tilde\nu/T}$.`,calc:'100*exp(-1.4388*667/288)',r:3.57,u:'',pista:'Boltzmann.',sol:r`$e^{-3,332}=0,0357$: $3,57\ud{\%}$ por cada dirección de doblado.`},
{nivel:'carrera',p:r`Con un láser de $785\ud{nm}$ se ve una banda Raman a $1000\ud{cm^{-1}}$. ¿A qué longitud de onda sale la luz, en nm?`,calc:'1e7/(1e7/785-1000)',r:851.9,u:'',pista:'Resta números de onda.',sol:r`$12\,739-1000=11\,739\ud{cm^{-1}}$: $851,9\ud{nm}$.`}],
errores:[
['Interpretar todas las bandas','Mira primero 1700, luego 3000 a 3600 y luego 2200. Casi siempre basta.'],
['Confundir el agua de la muestra con un alcohol','Una banda a 3400 y otra a 1640 puede ser humedad.'],
['Creer que una molécula sin bandas no vibra','Puede vibrar sin cambiar el dipolo.']],
test:[
['base','Una banda fuerte cerca de 1700 indica…',['un O–H','un C=O','un C–H'],1,'La más fácil de reconocer.'],
['base','Vibra más deprisa un enlace…',['fuerte y con átomos ligeros','débil y con átomos pesados','entre dos metales'],0,'Como un muelle duro con una bola pequeña.'],
['base','El N_{2} no absorbe infrarrojo porque…',['es un gas muy ligero','no vibra nunca','su vibración no cambia el dipolo'],2,'Dos átomos iguales.'],
['intermedio','Una amida tiene el C=O más bajo que un éster porque…',['pesa más','el N cede electrones','tiene menos enlaces'],1,'Debilita el doble enlace.'],
['intermedio','Una banda O–H muy ancha se debe a…',['enlaces de hidrógeno','un error del aparato','que hay muchos carbonos'],0,'Hay muchas distancias distintas.'],
['intermedio','El accesorio ATR permite…',['medir en el vacío','ver el color visible','analizar sin preparar la muestra'],2,'Basta apretarla contra el cristal.'],
['carrera','En una molécula con centro de simetría, una vibración activa en infrarrojo…',['también lo es en Raman','no existe','no lo es en Raman'],2,'Exclusión mutua.'],
['carrera','Para analizar una disolución en agua va mejor…',['Raman','el infrarrojo de transmisión','el ultravioleta lejano'],0,'El agua casi no da señal.'],
['carrera','Al cambiar H por D, la banda de un C–H…',['sube un 36 %','baja de unos 2950 a 2150','desaparece del todo'],1,'La masa reducida casi se dobla.']],
resumen:['Cada enlace vibra a un ritmo según su fuerza y sus masas.','Hay que buscar C=O, O–H, N–H y triples enlaces.','La resonancia baja el C=O; la electronegatividad y la tensión lo suben.','Infrarrojo exige cambio de dipolo; Raman, de polarizabilidad.'],
fuentes:[['Wikipedia · Espectroscopía infrarroja',wiki('Espectroscopía infrarroja')],['Wikipedia · Espectroscopia Raman',wiki('Espectroscopia Raman')],['Wikipedia · Número de onda',wiki('Número de onda')]]
})

ampliar('Q11.06',{
minutos:60,
pregunta:'¿Cómo se averigua el plano de una molécula sin verla?',
clave:r`Escuchando a sus núcleos. Un protón es un pequeño imán. Dentro de un campo magnético puede apuntar a favor o en contra, y pasa de uno a otro con ondas de radio de una frecuencia exacta. Esa frecuencia cambia un poquito según los átomos que lo rodean. La **resonancia magnética nuclear** mide esas diferencias, y con ellas dice cuántos hidrógenos hay de cada tipo y quién es vecino de quién.`,
objetivos:['Interpretar desplazamiento, integral y multiplicidad.','Calcular frecuencias y constantes de acoplamiento.','Leer un espectro de carbono.','Entender qué aportan dos dimensiones.'],
requiere:['Q01.07','Q10.01','Q11.05'],
abre:['Q11.11','Q12.03'],
matematicas:[
{t:'Partes por millón',p:[
r`Las diferencias son de unos cientos de hercios entre cientos de millones. Se dan como $\delta=\frac{\nu-\nu_{ref}}{\nu_{aparato}}\cdot10^6$. A $400\ud{MHz}$, $1\ud{ppm}$ son $400\ud{Hz}$. Así el número no depende del imán: $2,1\ud{ppm}$ son $2,1$ en cualquier laboratorio del mundo.`]},
{t:'El triángulo de Pascal',p:[
r`Con $n$ vecinos iguales, cada uno arriba o abajo, las combinaciones se cuentan así: $1:1$; $1:2:1$; $1:3:3:1$; $1:4:6:4:1$. Cada número es la suma de los dos de encima.`]}],
niveles:{
base:[
{t:'Tres preguntas a un espectro',p:[
{tabla:{cab:['Se mira','Qué dice'],filas:[['Cuántas señales','Cuántos tipos de H hay'],['Dónde están (ppm)','Qué tienen cerca'],['Qué área tienen','Cuántos H de cada tipo'],['En cuántas puntas se parten','Cuántos H tienen los vecinos']]}},
r`El etanol, CH_{3}–CH_{2}–OH, da tres señales de áreas $3$, $2$ y $1$.`,
{figura:(()=>{const pico=(c,h,w=.012)=>x=>h*w*w/((x-c)**2+w*w),g=[[1.13,1],[1.2,2],[1.27,1]].map(([c,h])=>pico(c,h*.42)).concat([[3.55,1],[3.62,3],[3.69,3],[3.76,1]].map(([c,h])=>pico(c,h*.14)),[pico(2.6,.5)]);const p=Array.from({length:1001},(_,i)=>{const d=5-i*.005;return [5-d,g.reduce((a,f)=>a+f(d),0)]});return grafica({x:[0,5],y:[0,1],ejeX:'5 menos el desplazamiento (ppm)',ejeY:'señal',titulo:'Espectro de protón del etanol',series:[{puntos:p}],marcas:[{x:3.8,y:.86,texto:'CH₃: 3'},{x:1.38,y:.44,texto:'CH₂: 4'},{x:2.4,y:.51,texto:'OH'}]})})(),pie:'Junto a cada grupo, su número de puntas. En los espectros, las ppm crecen hacia la izquierda: el CH₂ está a 3,65 y el CH₃, a 1,2.'},
r`El CH_{3} tiene dos vecinos: tres puntas. El CH_{2}, tres vecinos: cuatro puntas. Es la regla **n + 1**.`]},
{t:'En el hospital',p:[
r`La resonancia que te hacen en la rodilla es lo mismo, con el agua de tu cuerpo. Se usa un campo un poco distinto en cada punto: la frecuencia dice **dónde** está cada protón. Se quitó la palabra «nuclear» porque asustaba, pero no hay radiactividad. Los imanes, enfriados con helio, están siempre encendidos: nada de hierro cerca.`]}],
intermedio:[
{t:'Dónde sale cada uno',p:[
r`Los electrones protegen al núcleo del imán. Si un vecino se los lleva, el núcleo queda más al descubierto y su señal va hacia más ppm:`,
{tabla:{cab:['Protón','δ (ppm)'],filas:[['CH_{3}, CH_{2} de cadena','0,9 a 1,5'],['Junto a C=O o a un anillo','2,0 a 2,7'],['Junto a O o halógeno','3,3 a 4,5'],['En un C=C','4,5 a 6,5'],['En un benceno','6,5 a 8,5'],['Aldehído','9 a 10'],['Ácido, –COOH','10 a 12'],['OH, NH','Cualquier sitio; se borran con D_{2}O']]}},
r`El cero es el **tetrametilsilano**. Se disuelve en cloroformo con deuterio, CDCl_{3}, que no da señal de H.`]},
{t:'Hablar con los vecinos',p:[
r`La separación entre puntas es la constante de **acoplamiento** $J$, en hercios. No depende del imán, y es la misma en los dos vecinos: así se sabe quién habla con quién.`,
{tabla:{cab:['Relación','J (Hz)'],filas:[['CH–CH que gira','7'],['C=C, trans','12 a 18'],['C=C, cis','6 a 12'],['Anillo, orto','7 a 9'],['Anillo, meta','1 a 3']]}},
r`Una $J$ de $16$ no deja dudas: el doble enlace es *trans*. Los H equivalentes entre sí no se parten: el CH_{4} da una sola raya.`]},
{t:'Carbono',p:[
r`Solo el $1,1\ud{\%}$ del carbono es ^{13}C, el que tiene espín. Hacen falta más barridos. A cambio, el espectro es limpio: una raya por cada tipo de carbono, de $0$ a $220\ud{ppm}$. C–O hacia $60$; C=C y anillos, de $110$ a $150$; éster o ácido, $170$; cetona, $205$.`]}],
carrera:[
{t:'Por qué es tan poco sensible',p:[
r`$\Delta E=\frac{\gamma h B}{2\pi}$. Para el protón, $42,58\ud{MHz}$ por tesla. A $9,4\ud{T}$ son $400\ud{MHz}$: una energía ridícula al lado del calor. El exceso de núcleos en el nivel bajo es $\frac{h\nu}{2kT}$: unos $32$ de cada millón. Solo esos dan señal. De ahí la carrera por imanes más fuertes, hasta $28\ud{T}$, y por sondas frías.`,
r`Con imán mayor también se separan mejor las señales: las ppm valen más hercios y las $J$ siguen igual. Lo que a $60\ud{MHz}$ era una maraña, a $600$ se lee. Cuando $\Delta\nu$ no es mucho mayor que $J$ aparece el **efecto tejado**: las puntas que se miran crecen.`]},
{t:'Pulso y Fourier',p:[
r`Se da un golpe de radio de unos microsegundos que excita todo. Los núcleos vuelven girando y emiten una señal que se apaga, la **FID**. Su transformada de Fourier es el espectro. La señal vuelve con dos tiempos: $T_1$, lo que tarda en alinearse otra vez, y $T_2$, lo que tarda en desordenarse. Si no se espera unas cinco veces $T_1$ entre golpes, las áreas salen mal. El contraste de una imagen médica nace de que grasa, agua y tumor tienen distintos tiempos.`]},
{t:'Ángulos y distancias',p:[
r`La $J$ entre H de carbonos vecinos depende del ángulo entre ellos. Martin **Karplus** lo calculó en 1959: unos $8$ a $10\ud{Hz}$ a $180$°, cerca de cero a $90$° y unos $8$ a $0$°. En un ciclohexano distingue axial-axial ($10$) de las demás ($3$).`,
r`El efecto **Overhauser** (NOE) hace que un núcleo note a otro cercano en el **espacio**, aunque no haya enlaces en medio. Cae con la sexta potencia de la distancia y se ve por debajo de $5$ ångströms. Con cientos de esas distancias Kurt Wüthrich dibujó proteínas en disolución, y ganó el Nobel de 2002.`]},
{t:'Dos dimensiones',p:[
{tabla:{cab:['Experimento','Une','Pregunta'],filas:[['COSY','H con H vecinos','¿Quién está al lado?'],['HSQC','H con su C','¿De qué carbono cuelga?'],['HMBC','H con C a dos o tres enlaces','¿Cómo se unen los trozos?'],['NOESY','H cercanos en el espacio','¿Qué forma tiene?']]}},
r`Con esos cuatro y una masa exacta se resuelve casi cualquier molécula pequeña en una tarde. Con cristales o polvos, las señales se ensanchan, y se hace girar el tubo a un ángulo de $54,7$° (**ángulo mágico**) hasta cien mil veces por segundo.`]}]},
formulas:[
{n:'Frecuencia de Larmor',f:r`\nu=\frac{\gamma B}{2\pi}`,d:r`$42,58\ud{MHz/T}$ para ^{1}H; $10,71$ para ^{13}C.`},
{n:'Desplazamiento',f:r`\delta=\frac{\nu-\nu_{ref}}{\nu_0}\cdot10^6`,d:'En ppm. No depende del imán.'},
{n:'Multiplicidad',f:r`n+1`,d:r`Con $n$ vecinos equivalentes.`},
{n:'Exceso de población',f:r`\frac{N_\alpha-N_\beta}{N}\approx\frac{h\nu}{2kT}`,d:r`$3\cdot10^{-5}$ a $400\ud{MHz}$.`}],
ejemplo:{t:'¿Qué éster es C₄H₈O₂?',p:[
r`Un líquido de olor a pegamento tiene tres señales: $4,12\ud{ppm}$ (cuatro puntas, $2$ H), $2,04$ (una, $3$ H) y $1,26$ (tres, $3$ H). A $400\ud{MHz}$, las puntas del triplete están a $1,2778$, $1,2600$ y $1,2422$. Identifícalo y halla $J$.`,
{pasos:[
['Cuatro y tres puntas','Un etilo, CH_{3}–CH_{2}–.'],
[r`A $4,12$`,'Ese CH_{2} está unido a oxígeno.'],
['Una sola punta a 2,04','Un CH_{3} sin vecinos, junto a un C=O.'],
['Montar','CH_{3}–CO–O–CH_{2}–CH_{3}: acetato de etilo.'],
['Acoplamiento',r`$(1,2778-1,2600)\cdot400=7,1\ud{Hz}$.`]]}],
fin:[r`Si fuera propanoato de metilo, el CH_{3} sin vecinos estaría a $3,7$, junto al oxígeno, y el CH_{2}, a $2,3$. Mismas puntas y áreas, distinto sitio.`],
comprueba:[['(1.2778-1.2600)*400',7.12,''],['(2*4+2-8)/2',1,'']]},
ejercicios:[
{nivel:'base',p:r`¿En cuántas puntas se parte la señal del CH de (CH_{3})_{2}CH–Cl?`,calc:'6+1',r:7,u:'',pista:'Seis vecinos iguales.',sol:r`$6+1=7$.`},
{nivel:'base',p:r`¿Cuántas señales de protón da la acetona?`,calc:'1',r:1,u:'',pista:'Mira si los CH_{3} son iguales.',sol:r`$1$: los seis H son equivalentes.`},
{nivel:'intermedio',p:r`¿A qué frecuencia resuena el protón en un imán de $11,74\ud{T}$, en MHz?`,calc:'42.58*11.74',r:500,u:'',pista:r`$42,58\ud{MHz/T}$.`,sol:r`$42,58\cdot11,74=500\ud{MHz}$.`},
{nivel:'intermedio',p:r`Dos señales están a $3,40$ y $3,65\ud{ppm}$ en un aparato de $300\ud{MHz}$. ¿Cuántos Hz las separan?`,calc:'(3.65-3.40)*300',r:75,u:'',pista:r`$1\ud{ppm}$ son $300\ud{Hz}$.`,sol:r`$0,25\cdot300=75\ud{Hz}$.`},
{nivel:'carrera',p:r`¿Cuántos núcleos de exceso por millón hay a $600\ud{MHz}$ y $298\ud{K}$?`,calc:'6.626e-34*600e6/(2*1.381e-23*298)*1e6',r:48.3,u:'',pista:r`$\frac{h\nu}{2kT}$.`,sol:r`$\frac{3,976\cdot10^{-25}}{8,231\cdot10^{-21}}=4,83\cdot10^{-5}$: $48,3$ por millón.`},
{nivel:'carrera',p:r`La relación señal ruido crece como la raíz de los barridos. Si con $16$ es $20$, ¿cuántos hacen falta para $100$?`,calc:'16*(100/20)^2',r:400,u:'',pista:'Cinco veces más pide veinticinco.',sol:r`$16\cdot25=400$.`}],
errores:[
['Contar los H del propio carbono como vecinos','Cuentan los de los carbonos de al lado.'],
['Medir el área por la altura','Es la superficie: una señal de siete puntas es baja y puede valer mucho.'],
['Confiar en la posición de un OH','Cambia con la concentración y la humedad.']],
test:[
['base','El área de una señal de protón indica…',['la masa molecular','cuántos H la producen','la distancia entre átomos'],1,'En proporción.'],
['base','El CH_{3} del etanol da tres puntas porque…',['tiene tres H','tiene tres carbonos','al lado hay un CH_{2}'],2,'Dos vecinos más uno.'],
['base','La resonancia de un hospital detecta sobre todo…',['el agua del cuerpo','los huesos por su calcio','la radiactividad natural'],0,'Sus protones.'],
['intermedio','Un H a 9,7 ppm suele ser de…',['un aldehído','un CH_{3} de cadena','un alcohol'],0,'Muy al descubierto.'],
['intermedio',r`Una $J$ de $16\ud{Hz}$ entre dos H de C=C indica…`,['que es cis','que es un anillo','que es trans'],2,'De 12 a 18.'],
['intermedio','Se usa CDCl_{3} porque…',['es más barato que el agua','no da señal de protón','reacciona con la muestra'],1,'Lleva deuterio.'],
['carrera','Con un imán más fuerte, medidas en Hz, las constantes J…',['crecen igual que las ppm','no cambian','disminuyen'],1,'Son propias de la molécula.'],
['carrera','El efecto Overhauser da información sobre…',['distancias en el espacio','la masa exacta','los enlaces C–O'],0,'Hasta unos 5 ångströms.'],
['carrera','Para saber qué H cuelga de qué C se usa…',['COSY','NOESY','HSQC'],2,'Une cada H con su carbono.']],
resumen:['Cada tipo de núcleo resuena según su entorno.','Posición, área y puntas dicen qué hay cerca, cuántos H y cuántos vecinos.','El carbono da una raya por cada tipo.','NOE y dos dimensiones dan distancias y conexiones.'],
fuentes:[['Wikipedia · Espectroscopía de resonancia magnética nuclear',wiki('Espectroscopía de resonancia magnética nuclear')],['Wikipedia · Desplazamiento químico',wiki('Desplazamiento químico')],['Wikipedia · Acoplamiento J',wiki('Acoplamiento J')]]
})

ampliar('Q11.07',{
minutos:55,
pregunta:'¿Cómo se pesa una molécula, si no cabe en ninguna báscula?',
clave:r`Dándole una carga y viendo cuánto cuesta desviarla. A igual empujón, un camión gira menos que una bicicleta. Un **espectrómetro de masas** convierte moléculas en iones, los lanza en el vacío y los separa por su relación masa/carga. Da la masa con cinco cifras, y los trozos en que se rompen cuentan cómo estaban unidos. Basta una billonésima de gramo. Ningún otro método saca tanto de tan poca muestra, aunque la destruye.`,
objetivos:['Interpretar el ion molecular y los fragmentos.','Reconocer cloro y bromo por sus isótopos.','Calcular la masa de una proteína a partir de sus cargas.','Comparar fuentes y analizadores.'],
requiere:['Q01.02','Q10.01','Q11.01'],
abre:['Q11.08','Q11.09','Q11.11','Q12.03'],
matematicas:[
{t:'Patrones de isótopos',p:[
r`El cloro es $75,8\ud{\%}$ de ^{35}Cl y $24,2$ de ^{37}Cl. Con dos cloros: ninguno pesado, $0,758^2=0,575$; uno, $2\cdot0,758\cdot0,242=0,367$; dos, $0,0586$. Son picos separados dos unidades, con alturas $10:6,4:1$. Es la misma cuenta que lanzar dos monedas trucadas.`]}],
niveles:{
base:[
{t:'Ionizar, separar, contar',p:[
{pasos:[
['Ionizar','Se golpea la molécula con electrones, o se le pega un protón.'],
['Separar','Un campo eléctrico o magnético desvía más a los ligeros.'],
['Contar','Un detector cuenta cuántos llegan de cada masa.']]},
r`El resultado es una gráfica de barras: en horizontal, **m/z**, masa entre carga; en vertical, cantidad. Todo pasa en el vacío, para que los iones no choquen con el aire.`,
r`Lo usan en los aeropuertos para oler explosivos en una maleta, en los controles antidopaje y en los recién nacidos: con una gota de sangre del talón se descubren decenas de enfermedades. Un robot en Marte lleva uno, y con él encontró moléculas orgánicas en un barro de hace tres mil millones de años.`]},
{t:'El pico de la molécula y los trozos',p:[
r`Si la molécula pierde un solo electrón, aparece a su masa: es el **ion molecular**, M. Muchas se rompen, y cada trozo cargado da otra barra. Restando se sabe qué ha perdido:`,
{tabla:{cab:['Pérdida','Trozo','Sugiere'],filas:[['15','CH_{3}','Un metilo'],['18','H_{2}O','Un alcohol'],['28','CO o C_{2}H_{4}','Un C=O, un anillo'],['29','C_{2}H_{5} o CHO','Un etilo, un aldehído'],['31','OCH_{3}','Un éster de metilo'],['45','OC_{2}H_{5} o COOH','Un éster, un ácido']]}},
r`La acetona ($58$) da un pico enorme a $43$: ha perdido un CH_{3}. El $77$ delata un anillo de benceno, y el $91$, un anillo con un CH_{2}. Las moléculas se rompen por donde queda el trozo más estable, con las mismas reglas que ordenan los carbocationes ([[Q10.05]]). Por eso las cadenas ramificadas se parten justo en la rama, y a veces el ion molecular ni aparece.`]}],
intermedio:[
{t:'Los isótopos se ven',p:[
r`El aparato no da la masa media de la tabla periódica: separa cada isótopo.`,
{figura:esquema({alto:200,titulo:'Patrones de cloro y bromo',piezas:[
...[[40,[[0,120],[1,39]],'un Cl'],[180,[[0,120],[1,117]],'un Br'],[320,[[0,120],[1,77],[2,12]],'dos Cl'],[460,[[0,61],[1,120],[2,58]],'dos Br']].flatMap(([x,b,n])=>[['linea',x-15,150,x+75,150,{}],...b.map(([k,h])=>['linea',x+k*28,150,x+k*28,150-h,{color:'var(--c1)',grosor:8}]),['texto',x+28,182,n],['texto',x,167,'M'],['texto',x+28,167,'+2']])]}),pie:'Dos picos iguales separados dos unidades: un bromo. Tres a uno: un cloro.'},
r`El ^{13}C ($1,1\ud{\%}$) da un pequeño pico en M+1. Dividiendo su altura entre $1,1$ se estima cuántos carbonos hay. Con la **regla del nitrógeno**, una M impar indica un número impar de N.`]},
{t:'Formas de ionizar',p:[
{tabla:{cab:['Fuente','Cómo','Para qué'],filas:[['Impacto electrónico (EI)','Electrones de 70 eV','Moléculas pequeñas y volátiles; muchos trozos; bibliotecas'],['Electrospray (ESI)','Gotas cargadas que se secan','Proteínas, fármacos; casi sin romper'],['MALDI','Un láser sobre un cristal','Proteínas, polímeros'],['Plasma (ICP)','8000 K','Metales ([[Q11.09]])']]}},
r`Con ESI se suele ver M+H (una unidad más). John Fenn, su inventor, lo llamó «hacer volar elefantes». Compartió el Nobel de 2002. Con ESI también se ven M+Na (23 más) y M+K (39 más): basta la sal del vidrio. Conviene conocerlos, para no tomarlos por otra sustancia.`]}],
carrera:[
{t:'Una proteína, muchas cargas',p:[
r`En electrospray, una proteína coge muchos protones y sale a la vez con $15$, $16$, $17$ cargas. Dos picos vecinos bastan para hallar la masa. Si $a$ es el de menor m/z (carga $z$) y $b$ el siguiente (carga $z-1$):`,
{f:r`z=\frac{b-1,007}{b-a}\qquad M=z\,(a-1,007)`},
r`Como m/z queda por debajo de $2000$, sirve un aparato corriente aunque la proteína pese cien mil.`]},
{t:'Masa exacta',p:[
r`CO, N_{2} y C_{2}H_{4} pesan «$28$». Con más cifras, $27,9949$; $28,0061$ y $28,0313$. Un aparato de alta resolución los distingue, y de la masa exacta sale la **fórmula**. Un error de $5\ud{ppm}$ a masa $300$ son $0,0015$: quedan pocos candidatos, y los isótopos eliminan el resto.`,
{tabla:{cab:['Analizador','Resolución','Rasgo'],filas:[['Cuadrupolo','Unidad','Barato y rápido; filtra una masa'],['Tiempo de vuelo','20 000 a 60 000','Mide lo que tardan; sin límite de masa'],['Orbitrap','Hasta 500 000','Iones girando en torno a un huso'],['Ciclotrón (FT-ICR)','Millones','Lleva un imán superconductor']]}},
r`La resolución es $\frac{m}{\Delta m}$. Para separar CO de N_{2} basta $\frac{28}{0,0112}=2500$.`]},
{t:'Dos en fila',p:[
r`En un **triple cuadrupolo**, el primero deja pasar solo la masa buscada, el segundo la rompe contra un gas y el tercero deja pasar solo un trozo. Dos llaves seguidas: así se miden nanogramos de un fármaco en un litro de sangre sin que moleste nada más.`,
r`Las proteínas se cortan con tripsina y se rompen por los enlaces peptídicos. Las diferencias entre trozos son las masas de los aminoácidos, y se lee la secuencia. Un ordenador la compara con el genoma e identifica miles de proteínas en una hora. Solo leucina e isoleucina, de igual masa, no se distinguen así. Los fosfatos y azúcares añadidos también se ven, como un peso de más en un trozo concreto.`]},
{t:'El patrón perfecto',p:[
r`Se añade a la muestra el mismo analito con varios ^{13}C. Pesa más, y por lo demás se comporta igual: si se pierde la mitad en el camino, se pierde la mitad de los dos. El **cociente** no cambia. Es la **dilución isotópica**, el método con el que se certifican los materiales de referencia. También sirve para seguir caminos: se da de comer glucosa marcada a una célula y se mira en qué moléculas aparece el peso de más.`]}]},
formulas:[
{n:'Tiempo de vuelo',f:r`t=L\sqrt{\frac{m}{2zeV}}`,d:r`$L$: longitud del tubo; $V$: voltaje.`},
{n:'Radio en un imán',f:r`\frac mz=\frac{eB^2r^2}{2V}`,d:'Sector magnético.'},
{n:'Carga por dos picos',f:r`z=\frac{b-1,007}{b-a}`,d:r`$a<b$, picos vecinos de la misma proteína.`},
{n:'Resolución',f:r`R=\frac{m}{\Delta m}`,d:'Para separar dos masas vecinas.'}],
ejemplo:{t:'¿Cuánto pesa esta proteína?',p:[
r`Un espectro de electrospray tiene dos picos vecinos a $942,68$ y $998,07$. Halla la carga del primero y la masa.`,
{pasos:[
['Carga',r`$\frac{998,07-1,007}{998,07-942,68}=\frac{997,06}{55,39}=18,0$.`],
['Masa con el primero',r`$18\cdot(942,68-1,007)=16\,950$.`],
['Con el segundo',r`$17\cdot(998,07-1,007)=16\,950$.`],
['Comparar','Las dos coinciden.']]}],
fin:[r`Es la **mioglobina** de caballo sin su hemo, de $16\,951$. Con el hemo serían $616$ más. Si faltara un solo aminoácido o llevara un fosfato ($80$), se notaría.`],
comprueba:[['(998.07-1.007)/(998.07-942.68)',18,''],['18*(942.68-1.007)',16950,'']]},
ejercicios:[
{nivel:'base',p:r`Un compuesto tiene M a $74$ y un trozo a $43$. ¿Qué masa ha perdido?`,calc:'74-43',r:31,u:'',pista:'Resta.',sol:r`$74-43=31$: OCH_{3}. Encaja con acetato de metilo.`},
{nivel:'base',p:r`¿Qué m/z tiene una molécula de $1200$ con dos protones añadidos ($1,007$ cada uno)?`,calc:'(1200+2*1.007)/2',r:601,u:'',pista:'Masa total entre carga.',sol:r`$\frac{1202,0}{2}=601$.`},
{nivel:'intermedio',p:r`El pico M+1 es un $11\ud{\%}$ de M. ¿Cuántos carbonos tiene, aproximadamente?`,calc:'11/1.1',r:10,u:'',pista:r`$1,1\ud{\%}$ por carbono.`,sol:r`$\frac{11}{1,1}=10$.`},
{nivel:'intermedio',p:r`¿Qué resolución hace falta para separar $120,0575$ (C_{8}H_{8}O) de $120,0939$ (C_{9}H_{12})?`,calc:'120.0575/(120.0939-120.0575)',r:3298,u:'',pista:r`$\frac{m}{\Delta m}$.`,sol:r`$\frac{120,06}{0,0364}=3298$.`},
{nivel:'carrera',p:r`¿Cuánto tarda un ion de $1000\ud{g/mol}$ y una carga en recorrer $1,50\ud{m}$ tras $20\,000\ud{V}$?`,calc:'1.50[m]*sqrt(1000*1.6605e-27[kg]/(2*1.602e-19[C]*20000[V]))',r:24.1,u:'μs',pista:r`$L\sqrt{\frac{m}{2zeV}}$.`,sol:r`$1,50\cdot1,610\cdot10^{-5}=24,1\ud{\mu s}$.`},
{nivel:'carrera',p:r`Una molécula con tres cloros ($0,758$ de ^{35}Cl): ¿qué altura tiene M+2 respecto a M, en %?`,calc:'100*3*0.242/0.758',r:95.8,u:'',pista:r`$\frac{3p^2q}{p^3}$.`,sol:r`$3\cdot\frac{0,242}{0,758}=95,8\ud{\%}$.`}],
errores:[
['Usar la masa media en lugar de la del isótopo','El bromobenceno sale a 156 y 158, no a 157.'],
['Tomar el pico mayor por el molecular','El mayor suele ser un trozo. El molecular está a la derecha y puede ser pequeñísimo.'],
['Olvidar el protón en electrospray','La masa es una unidad menos que el pico.']],
test:[
['base','Un espectrómetro de masas separa iones por su…',['color','masa entre carga','temperatura'],1,'m/z.'],
['base','Dos picos iguales separados dos unidades indican…',['un bromo','dos cloros','un nitrógeno'],0,'Sus isótopos 79 y 81 abundan igual.'],
['base','El interior está en vacío para que los iones…',['no se enfríen','pesen menos','no choquen con el aire'],2,'Se desviarían.'],
['intermedio','Una pérdida de 18 sugiere…',['un alcohol','un éster de metilo','un bromo'],0,'Agua.'],
['intermedio','Para una proteína se usa…',['impacto de electrones a 70 eV','una llama','electrospray'],2,'Casi no la rompe.'],
['intermedio','Un ion molecular de masa impar indica…',['un número par de oxígenos en la fórmula','un número impar de nitrógenos','que hay un metal'],1,'Regla del nitrógeno.'],
['carrera','Una misma proteína da muchos picos en electrospray porque…',['se rompe por todos los enlaces a la vez','coge distinto número de protones','hay impurezas siempre'],1,'Cambia z.'],
['carrera','La masa exacta permite conocer…',['la fórmula molecular','la temperatura de fusión','la mano de la molécula'],0,'CO y N_{2} no pesan igual.'],
['carrera','En dilución isotópica, perder parte de la muestra…',['invalida el análisis','dobla el error','no cambia el resultado'],2,'Se pierde igual de las dos formas.']],
resumen:['Se ioniza, se separa por m/z y se cuenta.','El ion molecular da la masa; los trozos, la estructura.','Cl y Br se reconocen por sus isótopos.','Masa exacta da la fórmula; dos analizadores en fila, selectividad.'],
fuentes:[['Wikipedia · Espectrometría de masas',wiki('Espectrometría de masas')],['Wikipedia · Ionización por electrospray',wiki('Ionización por electrospray')],['OpenStax · Química 2ed, 1.5 Incertidumbre, exactitud y precisión de las mediciones',OS+'1-5-incertidumbre-exactitud-y-precision-de-las-mediciones']]
})

ampliar('Q11.08',{
minutos:55,
pregunta:'¿Por qué la tinta de un rotulador negro se separa en colores al mojar el papel?',
clave:r`Porque cada colorante reparte su tiempo de otra manera entre el **papel**, que lo agarra, y el **agua**, que lo arrastra. El que prefiere el agua llega lejos; el que prefiere el papel se queda atrás. Eso es la **cromatografía**. Repetir ese reparto miles de veces en una columna separa cosas que difieren en casi nada: cien componentes de un perfume en media hora.`,
objetivos:['Calcular retención, platos y resolución.','Explicar la ecuación de van Deemter.','Elegir entre gases y líquidos.','Mejorar una separación mala.'],
requiere:['Q11.02','Q11.07','Q03.10'],
abre:['Q11.11','Q12.02','Q13.07'],
matematicas:[
{t:'Una campana y su ancho',p:[
r`Un pico tiene forma de campana, con desviación $\sigma$. La anchura en la base es $4\sigma$ y a media altura, $2,355\sigma$. De ahí salen las dos fórmulas de los platos: $16\left(\frac tw\right)^2$ y $5,54\left(\frac{t}{w_{1/2}}\right)^2$, porque $2,355^2=5,54$.`]},
{t:'El mínimo de A + B/u + Cu',p:[
r`Un término baja al ir deprisa y otro sube. El mínimo está donde se igualan: $\frac Bu=Cu$, $u=\sqrt{\frac BC}$. Con $B=0,40$ y $C=0,10$: $u=2$ y el valor mínimo es $A+2\sqrt{BC}$.`]}],
niveles:{
base:[
{t:'Un río con remansos',p:[
r`Suelta varios troncos en un río. Los que se paran en las orillas tardan más. Aquí el río es la **fase móvil** (un gas o un líquido) y la orilla, la **fase estacionaria** (un sólido o una película).`,
{tabla:{cab:['Tipo','Móvil','Estacionaria','Ejemplo'],filas:[['Papel o capa fina','Disolvente que sube','Papel, sílice','Seguir una reacción'],['De gases','Helio, hidrógeno','Película en un tubo de 30 m','Alcohol en sangre, perfumes'],['Líquida a presión (HPLC)','Agua y acetonitrilo','Bolitas de sílice con cadenas grasas','Medicamentos'],['Iónica','Agua con sal','Resina con carga','Nitratos en agua'],['Por tamaños','Agua','Gel con poros','Proteínas, polímeros']]}},
r`En el papel se usa el $R_f$: lo que ha subido la mancha entre lo que ha subido el disolvente. Mijaíl Tsvet la inventó en 1903 para separar los pigmentos de las hojas: por eso se llama «escritura de colores». Tú puedes hacerla con un filtro de café, un rotulador negro y un vaso con un dedo de agua: en diez minutos salen el azul, el rosa y el amarillo que había dentro.`]},
{t:'Leer un cromatograma',p:[
r`A la salida hay un detector. Cada sustancia da un **pico**. El **tiempo** en que aparece ayuda a saber qué es, comparando con un patrón. El **área** dice cuánto hay, con una recta de calibrado.`,
r`Mismo tiempo no es prueba de que sea la misma sustancia: dos cosas pueden salir juntas. Por eso se pone detrás un espectrómetro de masas. El tiempo y el espectro a la vez sí convencen a un juez. También ayuda un **patrón interno**: una sustancia que se añade siempre en la misma cantidad. Si la inyección ha sido un poco menor, baja igual que el analito, y el cociente de áreas no se entera.`]}],
intermedio:[
{t:'Medir una separación',p:[
{f:r`k=\frac{t_R-t_0}{t_0}\qquad\alpha=\frac{k_2}{k_1}\qquad N=16\left(\frac{t_R}{w}\right)^2`},
{lista:['$k$, **retención**: cuánto tiempo pasa parada respecto al que pasa moviéndose. Bien entre 1 y 10.','$\\alpha$, **selectividad**: cuánto se diferencian dos sustancias.','$N$, **platos**: lo finos que son los picos. Una columna de gases tiene 100 000.']},
r`La **resolución** lo junta todo: $R_s=\frac{2(t_2-t_1)}{w_1+w_2}$. Con $1,0$ los picos se tocan un $2\ud{\%}$; con $1,5$ están separados del todo.`]},
{t:'Gases o líquidos',p:[
r`La de **gases** es la más fina, pero la muestra debe hervir sin romperse, por debajo de unos $350$ °C. Se sube la temperatura poco a poco para que salgan también los pesados. La de **líquidos** sirve para casi todo lo demás. Lo habitual es la **fase inversa**: bolitas grasas y agua con disolvente. Lo polar sale antes. Aumentando el disolvente durante el análisis (**gradiente**) se sueltan los grasos. Una sustancia con carga pasa de largo por la columna grasa. Por eso el pH del agua importa tanto: un ácido débil se retiene bien por debajo de su $\mathrm{p}K_a$ y casi nada por encima.`]},
{t:'Arreglar un cromatograma',p:[
{tabla:{cab:['Problema','Causa probable','Qué hacer'],filas:[['Todo sale junto al principio','Poca retención','Menos disolvente orgánico'],['Dos picos pegados','Poca selectividad','Cambiar pH, disolvente o columna'],['Picos con cola','Sitios que agarran de más','Ajustar el pH; columna nueva'],['Picos anchos','Pocos platos','Partículas más finas'],['Presión que sube','Columna sucia','Filtrar las muestras']]}}]}],
carrera:[
{t:'Van Deemter: la velocidad justa',p:[
r`La altura de un plato, $H=\frac LN$, debe ser pequeña. Tres cosas ensanchan una banda:`,
{f:r`H=A+\frac Bu+Cu`},
{lista:['**A**: caminos de distinta longitud entre las bolitas.','**B**: difusión a lo largo del tubo. Molesta si se va despacio.','**C**: tiempo que tarda en entrar y salir. Molesta si se va deprisa.']},
{figura:grafica({x:[.2,8],y:[0,12],ejeX:'velocidad (mm/s)',ejeY:'altura de plato (µm)',titulo:'Curvas de van Deemter en HPLC',series:[{f:u=>4+4/u+.7*u,nombre:'bolitas de 5 µm'},{f:u=>2.6+2.6/u+.26*u,nombre:'de 3 µm'},{f:u=>1.5+1.6/u+.08*u,nombre:'de 1,7 µm'}]}),pie:'Con partículas finas se puede ir deprisa sin perder calidad. Valores orientativos.'},
r`Las bolitas de menos de $2\ud{\mu m}$ dan curvas casi planas, pero piden presiones de mil atmósferas: es la **UHPLC**. En gases, un tubo capilar vacío no tiene término $A$. Con hidrógeno en lugar de helio se va el doble de rápido.`]},
{t:'Qué palanca mover',p:[
{f:r`R_s=\frac{\sqrt N}{4}\cdot\frac{\alpha-1}{\alpha}\cdot\frac{k}{1+k}`},
r`Doblar la columna solo mejora $\sqrt2$, y dobla el tiempo. Pasar $\alpha$ de $1,05$ a $1,10$ casi dobla la resolución. Por eso lo primero es buscar **selectividad**: otro disolvente, otro pH u otra columna. Subir $k$ de $5$ a $10$ apenas da un $9\ud{\%}$.`]},
{t:'De dónde sale la retención',p:[
r`$k=K\,\frac{V_s}{V_m}$, con $K$ la constante de reparto, así que $\ln k=-\frac{\Delta G^\circ}{RT}+\ln\frac{V_s}{V_m}$. Dos sustancias con $\alpha=1,05$ difieren en $RT\ln1,05=0,12\ud{kJ/mol}$. Es una energía cincuenta veces menor que $RT\ln10$, y aun así se separan. Por eso la cromatografía distingue los dos espejos de una molécula si la columna tiene mano ([[Q10.03]]).`]},
{t:'Separar con voltaje',p:[
r`En la **electroforesis**, un campo eléctrico mueve iones por un gel o un capilar. Con un detergente cargado (SDS), las proteínas se ordenan por tamaño. El ADN, también. Un capilar llega a un millón de platos, porque el líquido avanza en bloque. Así se leyó el primer genoma humano y así se comparan perfiles genéticos.`,
r`Para mezclas endiabladas se combinan dos columnas distintas (**cromatografía bidimensional**). En un gasóleo aparecen diez mil picos.`]}]},
formulas:[
{n:'Retención y selectividad',f:r`k=\frac{t_R-t_0}{t_0}\qquad\alpha=\frac{k_2}{k_1}`,d:r`$t_0$: lo que tarda lo que no se retiene.`},
{n:'Platos',f:r`N=16\left(\frac{t_R}{w}\right)^2=5,54\left(\frac{t_R}{w_{1/2}}\right)^2`,d:r`$w$ en la base; $w_{1/2}$ a media altura.`},
{n:'Van Deemter',f:r`H=A+\frac Bu+Cu`,d:r`Mínimo en $u=\sqrt{\frac BC}$.`},
{n:'Resolución',f:r`R_s=\frac{\sqrt N}{4}\,\frac{\alpha-1}{\alpha}\,\frac{k}{1+k}`,d:r`Separación completa desde $1,5$.`}],
ejemplo:{t:'Cafeína y teobromina en un cacao',p:[
r`En una columna de $150\ud{mm}$, lo no retenido sale a $1,20\ud{min}$; la teobromina, a $3,00$, y la cafeína, a $4,20$. Anchuras en la base: $0,16$ y $0,22\ud{min}$. Calcula $k$, $\alpha$, $R_s$, los platos y $H$ con la cafeína.`,
{pasos:[
['Retención',r`$\frac{1,80}{1,20}=1,50$ y $\frac{3,00}{1,20}=2,50$.`],
['Selectividad',r`$\frac{2,50}{1,50}=1,67$.`],
['Resolución',r`$\frac{2\cdot1,20}{0,38}=6,3$.`],
['Platos',r`$16\left(\frac{4,20}{0,22}\right)^2=5830$.`],
['Altura',r`$\frac{150}{5830}=0,0257\ud{mm}=26\ud{\mu m}$.`]]}],
fin:[r`Sobra muchísima resolución. Se puede usar una columna de $50\ud{mm}$: $R_s$ baja a $6,3\cdot\sqrt{\frac13}=3,6$ y el análisis dura $1,4$ minutos en lugar de $4,2$.`],
comprueba:[['2*(4.20-3.00)/(0.16+0.22)',6.316,''],['16*(4.20/0.22)^2',5831,'']]},
ejercicios:[
{nivel:'base',p:r`Una mancha sube $4,2\ud{cm}$ y el disolvente, $7,0$. ¿Cuál es su $R_f$?`,calc:'4.2/7.0',r:.6,u:'',pista:'Divide.',sol:r`$\frac{4,2}{7,0}=0,6$.`},
{nivel:'base',p:r`Con $t_0=1,5\ud{min}$ y $t_R=6,0$, ¿cuánto vale $k$?`,calc:'(6.0-1.5)/1.5',r:3,u:'',pista:r`$\frac{t_R-t_0}{t_0}$.`,sol:r`$\frac{4,5}{1,5}=3$.`},
{nivel:'intermedio',p:r`Un pico sale a $8,0\ud{min}$ con anchura a media altura de $0,10\ud{min}$. ¿Cuántos platos hay?`,calc:'5.54*(8.0/0.10)^2',r:35456,u:'',pista:r`$5,54\left(\frac{t}{w_{1/2}}\right)^2$.`,sol:r`$5,54\cdot6400=35\,456$.`},
{nivel:'intermedio',p:r`Con $A=3,0\ud{\mu m}$, $B=8,0\ud{\mu m\,mm/s}$ y $C=0,50\ud{\mu m\,s/mm}$, ¿cuál es la velocidad óptima, en mm/s?`,calc:'sqrt(8.0/0.50)',r:4,u:'',pista:r`$\sqrt{\frac BC}$.`,sol:r`$\sqrt{16}=4\ud{mm/s}$, con $H=7,0\ud{\mu m}$.`},
{nivel:'carrera',p:r`¿Cuántos platos hacen falta para $R_s=1,5$ con $\alpha=1,10$ y $k=4,0$?`,calc:'(4*1.5*1.10/0.10*5/4)^2',r:6806,u:'',pista:'Despeja N.',sol:r`$\sqrt N=6\cdot11\cdot1,25=82,5$: $N=6806$.`},
{nivel:'carrera',p:r`¿Qué diferencia de energía de retención, en J/mol, corresponde a $\alpha=1,20$ a $313\ud{K}$?`,calc:'8.314*313*ln(1.20)',r:474,u:'',pista:r`$RT\ln\alpha$.`,sol:r`$2602\cdot0,1823=474\ud{J/mol}$.`}],
errores:[
['Identificar solo por el tiempo','Dos sustancias pueden coincidir. Hace falta una segunda prueba.'],
['Alargar la columna ante todo problema','Doblarla mejora 1,4 veces. Cambiar la selectividad rinde más.'],
['Comparar alturas de pico','Lo proporcional a la cantidad es el área.']],
test:[
['base','En cromatografía, lo que más se retiene sale…',['antes','después','siempre en el centro'],1,'Pasa más tiempo parado.'],
['base','El área de un pico indica…',['la cantidad','la masa molecular','el color'],0,'Con una recta de calibrado.'],
['base','El papel, en la cromatografía de una tinta, es la fase…',['móvil','gaseosa','estacionaria'],2,'El agua es la que se mueve.'],
['intermedio','Para medir el alcohol de la sangre va bien la cromatografía…',['de gases','por tamaños','iónica'],0,'El etanol es volátil.'],
['intermedio','En fase inversa, lo más polar sale…',['al final','nunca','al principio'],2,'La columna es grasa.'],
['intermedio','Una resolución de 1,5 indica que los picos están…',['montados uno en otro','separados del todo','en orden contrario'],1,'Casi sin solape.'],
['carrera','Ir demasiado despacio ensancha los picos por…',['los caminos múltiples','la difusión a lo largo','la presión'],1,'Término B.'],
['carrera','La forma más eficaz de separar dos picos pegados es…',['cambiar la selectividad','doblar la muestra','subir k de 5 a 10'],0,r`Por el factor $\frac{\alpha-1}{\alpha}$.`],
['carrera','Las partículas de menos de 2 µm exigen…',['menos tiempo de espera','temperaturas de 500 °C','presiones muy altas'],2,'UHPLC.']],
resumen:['Se separa por el reparto entre una fase quieta y otra que se mueve.','Tiempo para identificar y área para medir.','Resolución depende de platos, selectividad y retención.','Hay una velocidad óptima: ni muy despacio ni muy deprisa.'],
fuentes:[['Wikipedia · Cromatografía',wiki('Cromatografía')],['Wikipedia · Cromatografía de gases',wiki('Cromatografía de gases')],['Wikipedia · Cromatografía líquida de alta eficacia',wiki('Cromatografía líquida de alta eficacia')],['Wikipedia · Electroforesis',wiki('Electroforesis')]]
})

ampliar('Q11.09',{
minutos:50,
pregunta:'¿Por qué la sal que salta a la llama de la cocina la pone amarilla?',
clave:r`Porque el calor sube un electrón del sodio a un escalón más alto y, al caer, devuelve luz de $589\ud{nm}$: amarilla y solo de ese color. Cada metal tiene los suyos. Si se mira la luz que **emiten** sus átomos calientes, o la que **absorben**, se sabe qué metales hay y cuánto de cada uno. Así se busca plomo en un juguete o hierro en la sangre.`,
objetivos:['Distinguir absorción, emisión y masas con plasma.','Calcular la fracción de átomos excitados.','Reconocer y corregir interferencias.','Elegir la técnica según el límite necesario.'],
requiere:['Q01.08','Q11.03','Q11.04'],
abre:['Q13.10'],
matematicas:[
{t:'Cuántos átomos hay arriba',p:[
r`La ley de Boltzmann da la proporción entre dos niveles: $\frac{N_1}{N_0}=\frac{g_1}{g_0}e^{-\Delta E/kT}$, con $g$ el número de estados iguales de cada nivel. Con $\Delta E=\frac{hc}{\lambda}$, el exponente vale $\frac{14\,388}{\lambda T}$ si $\lambda$ va en micras y $T$ en kelvin. Para $0,589\ud{\mu m}$ y $2500\ud{K}$: $9,77$.`]}],
niveles:{
base:[
{t:'Fuegos artificiales en el laboratorio',p:[
r`Moja un alambre limpio en una sal y acércalo a una llama azul:`,
{tabla:{cab:['Metal','Color de la llama'],filas:[['Litio','Rojo carmín'],['Sodio','Amarillo fuerte'],['Potasio','Lila'],['Calcio','Rojo anaranjado'],['Estroncio','Rojo vivo'],['Bario','Verde manzana'],['Cobre','Verde azulado']]}},
r`Es lo mismo que colorea los cohetes de una verbena. Cada color son unas pocas rayas muy finas, porque en un átomo suelto los escalones están bien marcados ([[Q01.03]]). En una molécula, en cambio, se ven bandas anchas.`]},
{t:'Absorber: la sombra de un metal',p:[
r`También se puede hacer al revés. Se pasa luz del color exacto del plomo por una llama en la que se pulveriza la muestra. Los átomos de plomo de la llama se quedan con parte de esa luz. Cuanta más falta, más plomo hay: es la ley de Lambert y Beer con átomos en lugar de moléculas. Alan Walsh la convirtió en un método de trabajo en los años cincuenta.`,
r`Estas técnicas dicen **cuánto metal** hay en total, pero no en qué forma estaba. Al calentar a miles de grados, todo se rompe en átomos sueltos.`]}],
intermedio:[
{t:'Cuatro aparatos',p:[
{tabla:{cab:['Técnica','Cómo','Límite típico','Cuántos a la vez'],filas:[['Llama (FAAS)','Absorción, 2300 a 3000 K','10 a 100 µg/L','Uno'],['Horno de grafito (GFAAS)','Absorción en un tubito','0,01 a 1 µg/L','Uno'],['Plasma óptico (ICP-OES)','Emisión a unos 8000 K','0,1 a 10 µg/L','Decenas'],['Plasma y masas (ICP-MS)','Cuenta los iones','0,001 µg/L o menos','Casi toda la tabla']]}},
r`En la llama, cada átomo pasa por la luz durante unos milisegundos y nueve de cada diez gotas se pierden por el desagüe. En el **horno**, toda la gota se evapora dentro de un tubo y los átomos se quedan un segundo: por eso detecta cien veces menos.`]},
{t:'Una lámpara del mismo metal',p:[
r`La raya que absorbe un átomo es finísima: unas milésimas de nanómetro. Con una lámpara blanca, aunque faltara esa raya entera, no se notaría. La solución es una **lámpara de cátodo hueco** hecha del metal que se busca: emite justo sus rayas. Para medir plomo, lámpara de plomo.`]},
{t:'Preparar la muestra',p:[
r`Un trozo de atún no se puede pulverizar. Antes se **digiere** con ácido nítrico en un vaso cerrado, dentro de un horno de microondas a $200$ °C. Queda un líquido transparente con todos los metales. Se hace también un blanco con los mismos ácidos y vasos: a nivel de nanogramos, el polvo del aire, el vidrio y los guantes traen cinc, sodio y aluminio.`]}],
carrera:[
{t:'Por qué la emisión necesita tanto calor',p:[
r`A $2500\ud{K}$, para el sodio ($g_1/g_0=2$ en la raya de $589,0$) sale $\frac{N_1}{N_0}=2e^{-9,77}=1,14\cdot10^{-4}$: solo un átomo de cada diez mil está arriba. Los demás pueden absorber. Por eso en una llama la **absorción** es más sensible para casi todos.`,
r`Además, si la llama sube $10\ud{K}$, los excitados aumentan un $4\ud{\%}$ y los de abajo no cambian. La emisión exige una temperatura muy estable. Con el cinc, cuya raya está a $213,9\ud{nm}$, a $2500\ud{K}$ hay del orden de $10^{-11}$ excitados: nada. Hace falta un **plasma**.`]},
{t:'El plasma de argón',p:[
r`Una bobina con corriente de radio, de $27\ud{MHz}$, mueve los electrones de un chorro de argón hasta que se vuelve una bola de gas ionizado. La muestra entra por el centro como niebla. Allí no sobrevive ninguna molécula, hay pocas reacciones que molesten y la recta de calibrado cubre cinco órdenes de magnitud.`,
r`En el **ICP-MS**, el centro del plasma se aspira por un cono de níquel con un agujero de un milímetro hacia el vacío, y los iones se pesan ([[Q11.07]]). La mayoría de los metales están ionizados más del $90\ud{\%}$, porque su energía de ionización queda por debajo de los $15,76\ud{eV}$ del argón.`]},
{t:'Las interferencias',p:[
{tabla:{cab:['Tipo','Ejemplo','Remedio'],filas:[['Química','El fosfato atrapa al calcio en la llama','Añadir lantano, que lo agarra mejor'],['Ionización','El potasio pierde electrones','Añadir cesio de sobra'],['De fondo','Humo que tapa la luz','Lámpara de deuterio o efecto Zeeman'],['Espectral','Dos rayas casi iguales','Elegir otra raya'],['Masas: iones del plasma','⁴⁰Ar³⁵Cl pesa como ⁷⁵As','Celda con helio o con un gas que reaccione'],['Matriz','Mucha sal','Diluir; patrón interno; adición estándar']]}},
r`El caso del **arsénico** es famoso. Solo tiene un isótopo, de masa $75$, y el argón del plasma con el cloro de la sal pesa también $75$. Un agua salada sin arsénico parecía tenerlo. Una celda con helio frena más a los iones gordos de dos átomos, y los separa de los pequeños.`]},
{t:'No solo cuánto: en qué forma',p:[
r`El arsénico de una gamba es casi todo arsenobetaína, que se elimina sin hacer daño. El del agua de un pozo es arsenito, un veneno. El total no basta. Con una columna de líquidos delante del ICP-MS, cada forma llega a su hora: es la **especiación**. Lo mismo vale para el cromo ($\mathrm{III}$ o $\mathrm{VI}$) y para el mercurio.`,
r`Para un sólido que no se puede tocar, como una moneda romana, se usa **fluorescencia de rayos X**: se arranca un electrón interno y, al llenarse el hueco, sale un rayo X propio de cada elemento. Cabe en una pistola de mano.`]}]},
formulas:[
{n:'Fracción excitada',f:r`\frac{N_1}{N_0}=\frac{g_1}{g_0}\,e^{-\frac{hc}{\lambda kT}}`,d:r`$\frac{hc}{k}=14\,388\ud{\mu m\,K}$.`},
{n:'Absorción atómica',f:r`A=k\,c`,d:'Lineal hasta absorbancias de 0,5 o 0,8.'},
{n:'Dilución de la muestra',f:r`w=\frac{c\,V}{m}`,d:r`De la disolución medida a los mg/kg del sólido.`},
{n:'Patrón interno',f:r`\frac{S_x}{S_{pi}}=F\,\frac{c_x}{c_{pi}}`,d:'Corrige las derivas del aparato.'}],
ejemplo:{t:'Mercurio en un atún',p:[
r`Se digieren $0,512\ud{g}$ de atún y se llevan a $50,0\ud{mL}$. El ICP-MS da $5,86\ud{\mu g/L}$ y el blanco, $0,12$. ¿Cuántos mg de mercurio hay por kilo? ¿Cuánto mercurio lleva una ración de $150\ud{g}$?`,
{pasos:[
['Quitar el blanco',r`$5,86-0,12=5,74\ud{\mu g/L}$.`],
['Masa en el matraz',r`$5,74\cdot0,0500=0,287\ud{\mu g}$.`],
['Por gramo de atún',r`$\frac{0,287}{0,512}=0,561\ud{\mu g/g}$, es decir, $0,561\ud{mg/kg}$.`],
['En la ración',r`$0,561\cdot150=84\ud{\mu g}$.`]]}],
fin:[r`Como $\ud{\mu g/g}$ y $\ud{mg/kg}$ son lo mismo, no hay que convertir. El mercurio de un atún es casi todo metilmercurio, que se acumula al subir por la cadena alimentaria. Por eso se aconseja a las embarazadas evitar los peces grandes.`],
comprueba:[['(5.86-0.12)*0.0500/0.512',.5605,''],['(5.86-0.12)*0.0500/0.512*150',84.1,'']]},
ejercicios:[
{nivel:'base',p:r`Un patrón de $2,0\ud{mg/L}$ de cobre da una absorbancia de $0,180$ y una muestra, $0,126$. ¿Qué concentración tiene, en mg/L?`,calc:'2.0*0.126/0.180',r:1.4,u:'',pista:'Proporción.',sol:r`$2,0\cdot0,7=1,4\ud{mg/L}$.`},
{nivel:'base',p:r`¿Qué energía, en eV, tiene un fotón de $589\ud{nm}$? ($hc=1240\ud{eV\,nm}$.)`,calc:'1240/589',r:2.11,u:'',pista:r`$\frac{hc}{\lambda}$.`,sol:r`$\frac{1240}{589}=2,11\ud{eV}$.`},
{nivel:'intermedio',p:r`Se digieren $0,250\ud{g}$ de arroz y se llevan a $25,0\ud{mL}$. Se miden $1,80\ud{\mu g/L}$ de arsénico. ¿Cuántos $\ud{\mu g/kg}$ son?`,calc:'1.80*0.0250/0.250*1000',r:180,u:'',pista:'Masa en el matraz entre kilos de arroz.',sol:r`$\frac{0,0450\ud{\mu g}}{0,000250\ud{kg}}=180\ud{\mu g/kg}$.`},
{nivel:'intermedio',p:r`Un agua da una señal de $0,200$. Al añadirle $3,0\ud{\mu g/L}$ de plomo, sin cambio de volumen, da $0,350$. ¿Cuánto plomo tenía, en $\ud{\mu g/L}$?`,calc:'3.0*0.200/(0.350-0.200)',r:4,u:'',pista:'El aumento corresponde a 3,0.',sol:r`$3,0\cdot\frac{0,200}{0,150}=4\ud{\mu g/L}$.`},
{nivel:'carrera',p:r`¿Por cuánto se multiplican los átomos excitados de sodio ($\lambda=0,589\ud{\mu m}$) al pasar de $2500$ a $3000\ud{K}$?`,calc:'exp(14388/0.589*(1/2500-1/3000))',r:5.1,u:'',pista:r`$e^{\frac{14388}{\lambda}\left(\frac1{T_1}-\frac1{T_2}\right)}$.`,sol:r`$e^{24\,428\cdot6,667\cdot10^{-5}}=e^{1,629}=5,1$.`},
{nivel:'carrera',p:r`La raya del cinc está a $0,2139\ud{\mu m}$ ($g_1/g_0=3$). ¿Qué fracción está excitada a $8000\ud{K}$, en partes por millón?`,calc:'3*exp(-14388/(0.2139*8000))*1e6',r:670,u:'',pista:'Boltzmann en el plasma.',sol:r`$3e^{-8,408}=6,70\cdot10^{-4}$: $670$ por millón.`}],
errores:[
['Creer que el resultado dice qué compuesto había','Solo da el total del elemento. Para la forma hace falta separar antes.'],
['Saltarse el blanco de digestión','Los ácidos y los vasos aportan metales, y a este nivel cuentan.'],
['Medir sodio con las manos sin guantes','El sudor es sal: una huella contamina el vaso.']],
test:[
['base','El sodio pone la llama de color…',['verde','amarillo','azul'],1,'589 nm.'],
['base','En absorción atómica se mide…',['la luz que falta','el peso de la ceniza','el ruido de la llama'],0,'La que se quedan los átomos.'],
['base','Estas técnicas indican sobre todo…',['la forma que tiene la molécula','los grupos funcionales','qué metales hay y cuánto'],2,'Todo acaba en átomos sueltos.'],
['intermedio','La lámpara de cátodo hueco para plomo está hecha de…',['cuarzo','plomo','wolframio'],1,'Emite justo sus rayas.'],
['intermedio','El horno de grafito es más sensible que la llama porque los átomos…',['brillan con más colores','pesan menos','permanecen más tiempo'],2,'Y no se pierde la gota.'],
['intermedio','Para medir treinta metales de una vez conviene…',['un ICP','una llama','una balanza'],0,'Emisión o masas.'],
['carrera','En una llama, los átomos de sodio excitados son…',['uno de cada diez mil','más o menos la mitad','casi todos'],0,r`$1,1\cdot10^{-4}$ a $2500\ud{K}$.`],
['carrera','El cloruro molesta al medir arsénico por ICP-MS porque…',['disuelve el cono de níquel','forma ArCl, de masa 75','absorbe la luz'],1,'La misma masa que el As.'],
['carrera','El lantano se añade al medir calcio para…',['dar color a la disolución','enfriar la llama','atrapar el fosfato'],2,'Así el calcio queda libre.']],
resumen:['Cada elemento absorbe y emite sus propias rayas.','La llama mide uno a uno; el plasma, decenas a la vez.','El ICP-MS llega a nanogramos por litro, pero hay iones que engañan.','El total no dice la forma química.'],
fuentes:[['Wikipedia · Espectroscopia de absorción atómica',wiki('Espectroscopia de absorción atómica')],['Wikipedia · Espectrometría de masas',wiki('Espectrometría de masas')],['OpenStax · Química 2ed, 6.1 Energía electromagnética',OS+'6-1-energia-electromagnetica']]
})

ampliar('Q11.10',{
minutos:55,
pregunta:'¿Cómo mide el azúcar una tira de plástico con una gota de sangre?',
clave:r`La tira lleva una **enzima** que solo reconoce la glucosa. Le quita dos electrones y los entrega a un electrodo. El aparato cuenta esa corriente: más glucosa, más electrones. Un método **electroanalítico** convierte una concentración en un voltaje o en una corriente, que son las cosas más fáciles de medir que hay. Por eso caben en el bolsillo.`,
objetivos:['Calcular concentraciones con la ecuación de Nernst.','Explicar cómo funciona un electrodo de pH y sus errores.','Usar Faraday y Cottrell.','Comparar las técnicas.'],
requiere:['Q08.05','Q08.10','Q11.02'],
abre:['Q13.10'],
matematicas:[
{t:'Una recta con logaritmos',p:[
r`Nernst dice que el voltaje cambia con el **logaritmo** de la concentración: $E=K+S\log a$. A $25$ °C, $S=\frac{59,16}{z}\ud{mV}$: cada vez que se multiplica por diez, sube esa cantidad. Dos patrones dan $S$ y $K$; después, $a=10^{(E-K)/S}$.`,
r`Ojo con los errores: un fallo de $1\ud{mV}$ en un ion de una carga es $10^{1/59,16}=1,040$. Un $4\ud{\%}$, sea cual sea la concentración. Con dos cargas, un $8\ud{\%}$.`]}],
niveles:{
base:[
{t:'Medir voltaje o medir corriente',p:[
{tabla:{cab:['Familia','Qué se mide','Ejemplo'],filas:[['Potenciometría','Voltaje, sin dejar pasar corriente','pH-metro'],['Amperometría','Corriente a un voltaje fijo','Medidor de glucosa'],['Voltametría','Corriente mientras cambia el voltaje','Plomo en agua'],['Culombimetría','Carga total','Agua en un aceite'],['Conductimetría','Cómo conduce','Pureza del agua']]}},
r`Todas necesitan al menos dos electrodos. Uno responde a lo que se busca. El otro, el de **referencia**, mantiene siempre el mismo voltaje, como el nivel del mar al medir montañas. El más usado es un hilo de plata cubierto de cloruro de plata, dentro de una disolución de KCl.`]},
{t:'El pH-metro',p:[
r`La punta es una bolita de vidrio especial, finísima. Por dentro tiene un ácido de pH fijo; por fuera, tu muestra. Los H^{+} se pegan a las dos caras. Si hay distinta cantidad a cada lado aparece un voltaje: $59\ud{mV}$ por unidad de pH.`,
r`Hay que **calibrarlo** cada día con dos o tres disoluciones de pH conocido, porque el vidrio envejece. Y guardarlo mojado: seco, la capa que responde se estropea. Después de cada medida se enjuaga con agua destilada y se seca tocando, sin frotar, porque frotar lo carga de electricidad. Si tarda más de un minuto en estabilizarse, toca limpiarlo o cambiarlo.`]}],
intermedio:[
{t:'Electrodos para otros iones',p:[
r`Cambiando la membrana se responde a otro ion: un cristal de LaF_{3} para el **fluoruro** del agua y la pasta de dientes; un plástico con valinomicina, una jaula a la medida, para el **potasio** de la sangre. Así se mide el ionograma de urgencias en un minuto. El electrodo responde solo al ion **libre**: el calcio sujeto a una proteína no cuenta, y a veces es justo lo que quiere saber el médico.`,
r`Ninguno es perfecto. También nota un poco a los parientes:`,
{f:r`E=K+\frac{59,16}{z_i}\log\left(a_i+\sum_j k_{ij}\,a_j^{z_i/z_j}\right)`},
r`$k_{ij}$ es el **coeficiente de selectividad**. Con $10^{-4}$, el electrodo ve al intruso diez mil veces peor. En el de pH, a pH por encima de $12$ molesta el sodio: marca de menos.`]},
{t:'El glucómetro',p:[
{pasos:[
['La enzima','La glucosa oxidasa o una deshidrogenasa convierte la glucosa en gluconolactona y se queda con dos electrones.'],
['El mediador','Una molécula pequeña, como el ferrocianuro, los lleva hasta el electrodo.'],
['La corriente','A un voltaje fijo, se mide unos segundos después de llenarse la tira.'],
['La cuenta','La corriente es proporcional a la glucosa.']]},
r`Los sensores de parche llevan un hilo bajo la piel y miden cada pocos minutos durante dos semanas. Leen el líquido entre células, que va unos minutos por detrás de la sangre. Leland Clark inventó en los cincuenta el electrodo de oxígeno y en 1962 le puso una enzima delante: fue el primer **biosensor**.`]}],
carrera:[
{t:'Corriente y difusión',p:[
r`Si el electrodo consume todo lo que toca, la corriente depende de lo deprisa que llega más por difusión. En un electrodo plano y quieto cumple la ecuación de **Cottrell**:`,
{f:r`i=nFAc\sqrt{\frac{D}{\pi t}}`},
r`La corriente cae con $\frac{1}{\sqrt t}$ y es proporcional a $c$: por eso el glucómetro mide siempre en el mismo instante. Un **microelectrodo** de unas micras recibe material de todos lados y da una corriente constante. Cabe en una sinapsis y ve salir la dopamina.`]},
{t:'Voltametría cíclica',p:[
r`Se sube el voltaje a ritmo constante y luego se baja, midiendo la corriente. Un par reversible da dos picos, uno a la ida y otro a la vuelta, separados $\frac{57}{n}\ud{mV}$. Su punto medio es el potencial formal. Si falta el de vuelta, el producto ha reaccionado por el camino. La altura sigue a **Randles y Ševčík**:`,
{f:r`i_p=2,69\cdot10^5\,n^{3/2}A\,D^{1/2}c\,v^{1/2}`},
r`con $A$ en $\ud{cm^2}$, $D$ en $\ud{cm^2/s}$, $c$ en $\ud{mol/cm^3}$ y $v$ en V/s. Si el pico crece con $v$ en vez de con su raíz, la sustancia está pegada al electrodo. Es lo primero que se hace con un catalizador o un material de batería.`]},
{t:'Redisolución: esperar y cosechar',p:[
r`Para medir plomo en un agua a una parte por mil millones se pone el electrodo muy negativo durante unos minutos. El plomo se deposita y se **acumula**. Después se sube el voltaje deprisa y todo se disuelve de golpe, con un pico enorme. Cada metal sale a su voltaje: cinc, cadmio, plomo y cobre en un solo barrido. Antes se usaba una gota de mercurio; hoy, una película de bismuto o de oro, que no es tóxica. Cuesta mucho menos que un ICP-MS y se puede llevar en un barco.`]},
{t:'Contar electrones',p:[
r`La **culombimetría** no necesita patrones: $n=\frac{Q}{zF}$. El método de **Karl Fischer** mide agua. El aparato fabrica yodo con corriente, y cada I_{2} gasta una molécula de H_{2}O. Son dos electrones por molécula: $1\ud{mg}$ de agua pide $10,7\ud{C}$. Se usa en mantequilla, medicamentos, gasolina y plásticos.`]}]},
formulas:[
{n:'Respuesta de un electrodo',f:r`E=K+\frac{59,16\ud{mV}}{z}\log a`,d:r`A $25$ °C; $z$ con su signo.`},
{n:'Nikolsky y Eisenman',f:r`E=K+\frac{59,16}{z_i}\log\left(a_i+\sum_jk_{ij}a_j^{z_i/z_j}\right)`,d:'Con interferentes.'},
{n:'Cottrell',f:r`i=nFAc\sqrt{\frac{D}{\pi t}}`,d:'Electrodo plano, sin agitar.'},
{n:'Culombimetría',f:r`n=\frac{It}{zF}`,d:r`$F=96\,485\ud{C/mol}$.`}],
ejemplo:{t:'Flúor en el agua del grifo',p:[
r`Un electrodo de fluoruro ($z=-1$) marca $118,0\ud{mV}$ en un patrón de $1,00\cdot10^{-4}\ud{M}$ y $60,0$ en uno de $1,00\cdot10^{-3}$. Un agua marca $133,0\ud{mV}$. ¿Cuántos mg/L de fluoruro lleva? ($19,0\ud{g/mol}$.)`,
{pasos:[
['Pendiente',r`$60,0-118,0=-58,0\ud{mV}$ por década. Buena: la ideal es $-59,2$.`],
['Diferencia con el patrón',r`$133,0-118,0=15,0\ud{mV}$ más: menos fluoruro.`],
['Concentración',r`$10^{-4}\cdot10^{-15,0/58,0}=5,51\cdot10^{-5}\ud{M}$.`],
['En masa',r`$5,51\cdot10^{-5}\cdot19\,000=1,05\ud{mg/L}$.`]]}],
fin:[r`A patrones y muestra se les añade el mismo tampón con mucha sal. Iguala la actividad, fija el pH (en ácido se formaría HF, que el electrodo no ve) y suelta el fluoruro atrapado por el aluminio.`],
comprueba:[['1.00e-4*exp(-15.0/58.0*ln(10))',5.513e-5,''],['1.00e-4*exp(-15.0/58.0*ln(10))*19000',1.047,'']]},
ejercicios:[
{nivel:'base',p:r`Con una pendiente de $59,2\ud{mV}$ por unidad, ¿cuántos mV cambia un electrodo de pH entre pH $4$ y pH $7$?`,calc:'59.2*3',r:177.6,u:'',pista:'Tres unidades.',sol:r`$59,2\cdot3=177,6\ud{mV}$.`},
{nivel:'base',p:r`¿Cuántos culombios pasan con $20\ud{mA}$ durante $5,0\ud{min}$?`,calc:'0.020[A]*300[s]',r:6,u:'C',pista:r`$Q=It$.`,sol:r`$0,020\cdot300=6\ud{C}$.`},
{nivel:'intermedio',p:r`Un electrodo de Ca^{2+} (pendiente $29,6\ud{mV}$) marca $14,8\ud{mV}$ más en la muestra que en un patrón de $1,0\ud{mM}$. ¿Cuántos mM tiene la muestra?`,calc:'1.0*exp(14.8/29.6*ln(10))',r:3.16,u:'',pista:'Media década.',sol:r`$10^{0,5}=3,16\ud{mM}$.`},
{nivel:'intermedio',p:r`Un Karl Fischer gasta $42,8\ud{C}$. ¿Cuántos mg de agua había? ($18,02\ud{g/mol}$, dos electrones.)`,calc:'42.8/(2*96485)*18.02*1000',r:4,u:'',pista:r`$n=\frac{Q}{2F}$.`,sol:r`$2,218\cdot10^{-4}\cdot18,02=4,00\cdot10^{-3}\ud{g}$: $4\ud{mg}$.`},
{nivel:'carrera',p:r`Un electrodo de K^{+} tiene $k=2\cdot10^{-4}$ frente al Na^{+}. En un suero con $4,0\ud{mM}$ de K^{+} y $140$ de Na^{+}, ¿qué error, en %, añade el sodio?`,calc:'100*2e-4*140/4.0',r:.7,u:'',pista:r`$k\,a_j$ comparado con $a_i$.`,sol:r`$\frac{0,028}{4,0}=0,7\ud{\%}$.`},
{nivel:'carrera',p:r`¿Qué corriente, en μA, da un electrodo de $0,0100\ud{cm^2}$ a los $5,0\ud{s}$ con $5,0\cdot10^{-6}\ud{mol/cm^3}$, $n=2$ y $D=6,7\cdot10^{-6}\ud{cm^2/s}$?`,calc:'2*96485*0.0100*5.0e-6*sqrt(6.7e-6/(pi*5.0))*1e6',r:6.3,u:'',pista:'Cottrell.',sol:r`$9,65\cdot10^{-3}\cdot6,53\cdot10^{-4}=6,3\cdot10^{-6}\ud{A}$: $6,3\ud{\mu A}$.`}],
errores:[
['Fiarse de un pH-metro sin calibrar','Un vidrio viejo da 55 mV por unidad en vez de 59, y se equivoca más cuanto más lejos del 7.'],
['Olvidar el signo de la carga','Con fluoruro, más concentración da menos voltaje.'],
['Comparar actividad con concentración sin más','El electrodo ve actividades. Por eso se iguala la sal en patrones y muestra.']],
test:[
['base','El pH-metro mide en realidad…',['un color','una temperatura','un voltaje'],2,'59 mV por unidad.'],
['base','El glucómetro reconoce la glucosa gracias a…',['una enzima','un imán','una lente'],0,'Solo actúa sobre ella.'],
['base','El electrodo de referencia debe…',['medir lo que se está buscando','mantener un voltaje fijo','calentar la muestra'],1,'Es el nivel cero.'],
['intermedio','Un coeficiente de selectividad pequeño indica que el electrodo…',['apenas nota al interferente','tarda mucho en responder','está agotado'],0,'Conviene que sea mínimo.'],
['intermedio','En potenciometría, la corriente debe ser…',['lo mayor posible','casi nula','alterna'],1,'Para no alterar el equilibrio.'],
['intermedio','El electrodo de vidrio se guarda…',['en alcohol puro','seco y al sol','mojado'],2,'La capa hidratada es la que responde.'],
['carrera','En la redisolución, la espera sirve para…',['acumular el metal','calentar la celda','oxidar el agua del todo'],0,'Después sale todo de golpe.'],
['carrera','En un voltagrama cíclico, si falta el pico de vuelta…',['no ha pasado corriente a la ida','el producto ha reaccionado','el par es reversible'],1,'Ya no queda qué devolver.'],
['carrera','Según Cottrell, al pasar de 1 a 4 s la corriente…',['se dobla','no cambia','baja a la mitad'],2,r`Va como $\frac{1}{\sqrt t}$.`]],
resumen:['La potenciometría da logaritmos; la amperometría, proporciones.','Un electrodo selectivo nota también un poco a otros iones.','La corriente la limita la difusión.','Acumular antes de medir baja mucho el límite de detección.'],
fuentes:[['Wikipedia · Potenciometría',wiki('Potenciometría')],['Wikipedia · Electrodo de vidrio',wiki('Electrodo de vidrio')],['Wikipedia · Biosensor',wiki('Biosensor')],['Wikipedia · Glucómetro',wiki('Glucómetro')]]
})

ampliar('Q11.11',{
minutos:60,
pregunta:'Tienes un polvo blanco sin etiqueta. ¿Cómo averiguas qué es?',
clave:r`Como un detective: cada técnica da una pista y solo una molécula encaja con todas. El **análisis elemental** y la masa dan la fórmula. La fórmula dice cuántos dobles enlaces y anillos hay. El infrarrojo señala los grupos. La resonancia une los trozos. Ninguna basta sola, y el orden ahorra trabajo.`,
objetivos:['Obtener la fórmula con datos de combustión y masa.','Calcular insaturaciones.','Combinar espectros para proponer una estructura.','Comprobar la propuesta y conocer sus límites.'],
requiere:['Q11.05','Q11.06','Q11.07','Q11.08'],
abre:['Q12.02'],
matematicas:[
{t:'Del tanto por ciento a la fórmula',p:[
r`Supón $100\ud{g}$. Divide cada masa entre la atómica y todo entre el menor. Con $60,0\ud{\%}$ de C, $4,48$ de H y $35,5$ de O: $4,996$; $4,44$; $2,219$. Entre $2,219$: $2,25$; $2,00$; $1$. Como $2,25$ no es entero, multiplica por cuatro: C_{9}H_{8}O_{4}.`]}],
niveles:{
base:[
{t:'El plan',p:[
{pasos:[
['¿Es una sola sustancia?','Una cromatografía con un solo pico; un punto de fusión limpio.'],
['¿Qué fórmula tiene?','Análisis elemental y masa exacta.'],
['¿Cuántos anillos y dobles enlaces?','Se cuentan con la fórmula.'],
['¿Qué grupos?','Infrarrojo.'],
['¿Cómo se unen?','Resonancia de protón y de carbono.'],
['¿Seguro?','Comparar con la sustancia auténtica o con una base de datos.']]},
r`El primer paso es el que más se olvida. El espectro de una mezcla es la suma de dos, y puede llevar horas interpretar una molécula que no existe. Si hay mezcla, antes se separa: con una cromatografía, destilando o cristalizando.`]},
{t:'Contar insaturaciones',p:[
r`Una cadena saturada de $n$ carbonos tiene $2n+2$ hidrógenos. Cada doble enlace y cada anillo quita dos. Entonces:`,
{f:r`I=\frac{2C+2+N-H-X}{2}`},
r`con $X$ los halógenos. El oxígeno no cuenta. Un triple enlace vale $2$ y un benceno, $4$ (tres dobles y un anillo). C_{9}H_{8}O_{4}: $\frac{20-8}{2}=6$. Con seis, casi seguro hay un benceno y dos C=O.`]}],
intermedio:[
{t:'Qué pista da cada uno',p:[
{tabla:{cab:['Técnica','Responde a','No responde a'],filas:[['Análisis elemental','Proporción de C, H, N, S','Masa molecular'],['Masas','Masa, fórmula, halógenos, trozos','Casi nada de la posición'],['Infrarrojo','Grupos: C=O, OH, C≡N','Cuántos hay'],['^{13}C','Tipos de carbono, simetría','Cuántos de cada uno'],['^{1}H','Cuántos H y sus vecinos','Zonas sin hidrógeno'],['UV-visible','Conjugación','Lo demás'],['Rayos X','Todo, si hay cristal','Lo que no cristaliza']]}}]},
{t:'Usar la simetría',p:[
r`Si la fórmula tiene ocho carbonos y el espectro, cinco señales, hay grupos iguales. Un benceno con dos sustituyentes lo muestra bien:`,
{tabla:{cab:['Posición','Señales de ¹³C del anillo','Aspecto de los H'],filas:[['Para, distintos','4','Dos dobletes de 2 H'],['Para, iguales','2','Una sola raya'],['Meta, distintos','6','Maraña con un singlete ancho'],['Orto, distintos','6','Dos dobletes y dos tripletes']]}},
r`Dos dobletes simétricos entre $6,8$ y $8$ ppm son la firma más fácil de toda la espectroscopia: un anillo *para*.`]},
{t:'Piezas que encajan',p:[
r`Se apuntan los trozos seguros (un etilo, un C=O, un anillo), se restan de la fórmula y se mira qué queda. Después se dibujan **todas** las formas de unirlos y se tacha la que contradiga un solo dato. Una estructura no se demuestra porque encaje: se demuestra porque las demás no encajan. Conviene escribir la lista en un papel, con un motivo al lado de cada tachadura. Así otra persona puede repasar el razonamiento sin repetirlo.`]}],
carrera:[
{t:'Cuando una dimensión no basta',p:[
r`Con más de unos diez carbonos se usan los mapas del [[Q11.06]]. **HSQC** empareja cada C con sus H. **COSY** sigue la cadena de vecino en vecino. **HMBC** salta a dos o tres enlaces y cruza lo que no tiene hidrógeno, como un C=O o un oxígeno. **NOESY** decide el lado. El espectro **DEPT** separa además CH_{3}, CH_{2} y CH.`]},
{t:'Equivocarse con buenos datos',p:[
r`La **estricnina** costó a Robert Robinson cuarenta años de degradaciones hasta 1946. Hoy es una práctica de una tarde. Aun así, cada año se corrigen decenas de estructuras publicadas. Lo que más falla: el lugar de un nitrógeno o un oxígeno (sin H que lo delate) y la mano de un centro.`,
r`Las defensas son tres. Calcular el espectro de carbono de cada candidato con química cuántica ([[Q06.11]]) y ver cuál se acerca más: un error medio de $2\ud{ppm}$ es bueno. **Sintetizar** la molécula propuesta y comparar. Y los rayos X, el juez final, que con la dispersión anómala dan hasta la mano ([[Q04.05]]).`,
r`Desde 2018, la **difracción de electrones** resuelve cristalitos de una micra: un polvo que antes no servía. Y para las proteínas que no cristalizan está la criomicroscopia.`]},
{t:'Buscar sin saber qué',p:[
r`En un agua de río hay miles de masas desconocidas. Con masa exacta, patrón de isótopos y trozos se compara contra millones de espectros. El resultado se da con un **nivel de confianza**: desde «solo la masa» hasta «comprobado con un patrón auténtico». Decir el nivel es parte de la respuesta, como decir la incertidumbre de una medida. Así se descubrió en 2020 qué mataba a los salmones del Pacífico: un derivado de un aditivo de los neumáticos, arrastrado por la lluvia.`]},
{t:'Pureza',p:[
r`La resonancia también mide cantidad: el área por protón es igual para todas las moléculas. Añadiendo un peso conocido de un patrón se obtiene la **pureza** sin tener antes la sustancia pura (qNMR). Para publicar un compuesto nuevo se pide que el carbono del análisis elemental difiera menos de $0,4$ puntos del calculado.`]}]},
formulas:[
{n:'Insaturaciones',f:r`I=\frac{2C+2+N-H-X}{2}`,d:'Dobles enlaces más anillos.'},
{n:'Carbono por combustión',f:r`\%\mathrm C=\frac{m_{CO_2}}{m}\cdot\frac{12,011}{44,01}\cdot100`,d:'Todo el C acaba en CO₂.'},
{n:'Hidrógeno por combustión',f:r`\%\mathrm H=\frac{m_{H_2O}}{m}\cdot\frac{2,016}{18,015}\cdot100`,d:'Dos H por cada agua.'},
{n:'Pureza por resonancia',f:r`P=\frac{A_x}{A_p}\,\frac{N_p}{N_x}\,\frac{M_x}{M_p}\,\frac{m_p}{m_x}\,P_p`,d:r`$A$: área; $N$: protones de la señal; $p$: patrón.`}],
ejemplo:{t:'El polvo blanco',p:[
r`Arden $5,000\ud{mg}$ y dan $10,99\ud{mg}$ de CO_{2} y $2,00$ de agua. No hay N ni S. Masa molecular: $180$. Infrarrojo: barba de $2500$ a $3200$, $1750$ y $1690\ud{cm^{-1}}$. Protón: $2,35$ (singlete, $3$ H), cuatro H entre $7,1$ y $8,1$ (dos dobletes y dos tripletes) y $11$ (ancho, $1$ H). ¿Qué es?`,
{pasos:[
['Carbono',r`$\frac{10,99}{5,000}\cdot0,2729=59,98\ud{\%}$.`],
['Hidrógeno',r`$\frac{2,00}{5,000}\cdot0,1119=4,48\ud{\%}$. El resto, $35,5$, es O.`],
['Fórmula',r`$\frac{180\cdot0,5998}{12,011}=9$ C; $\frac{180\cdot0,0448}{1,008}=8$ H; $4$ O. C_{9}H_{8}O_{4}.`],
['Insaturaciones',r`$6$: un benceno y dos C=O.`],
['Grupos','Un ácido (barba, 11 ppm, 1690) y un éster (1750).'],
['El singlete a 2,35','Un CH_{3} junto a C=O: un acetato.'],
['El anillo','Dos dobletes y dos tripletes: orto.']]}],
fin:[r`Ácido 2-acetoxibenzoico: **aspirina**. Quedaba la duda de quién lleva el oxígeno. Si fuera el éster metílico de un ácido, el CH_{3} estaría a $3,9$. El punto de fusión, mezclado con aspirina auténtica, no baja: confirmado.`],
comprueba:[['10.99/5.000*12.011/44.01*100',59.98,''],['(2*9+2-8)/2',6,'']]},
ejercicios:[
{nivel:'base',p:r`¿Cuántas insaturaciones tiene C_{6}H_{6}?`,calc:'(2*6+2-6)/2',r:4,u:'',pista:r`$\frac{2C+2-H}{2}$.`,sol:r`$\frac{14-6}{2}=4$: el benceno.`},
{nivel:'base',p:r`¿Cuántas insaturaciones tiene la cafeína, C_{8}H_{10}N_{4}O_{2}?`,calc:'(2*8+2+4-10)/2',r:6,u:'',pista:'El N suma uno; el O no cuenta.',sol:r`$\frac{22-10}{2}=6$: dos anillos y cuatro dobles enlaces.`},
{nivel:'intermedio',p:r`Arden $4,00\ud{mg}$ de un compuesto y dan $8,80\ud{mg}$ de CO_{2}. ¿Qué % de carbono tiene?`,calc:'8.80/4.00*12.011/44.01*100',r:60,u:'',pista:r`$\frac{12,011}{44,01}=0,2729$.`,sol:r`$2,20\cdot0,2729=0,600$: $60\ud{\%}$.`},
{nivel:'intermedio',p:r`La fórmula empírica es C_{2}H_{4}O y el ion molecular está a $88$. ¿Cuántos carbonos tiene la molécula?`,calc:'2*88/(2*12+4+16)',r:4,u:'',pista:r`La unidad pesa $44$.`,sol:r`$\frac{88}{44}=2$ unidades: C_{4}H_{8}O_{2}, con $4$ carbonos.`},
{nivel:'carrera',p:r`En una qNMR: muestra $20,0\ud{mg}$ ($M=180,2$; señal de $3$ H con área $2,85$) y ácido maleico $10,0\ud{mg}$ ($M=116,1$; $2$ H, área $1,55$; pureza $100\ud{\%}$). ¿Qué pureza, en %, tiene la muestra?`,calc:'2.85/1.55*2/3*180.2/116.1*10.0/20.0*100',r:95.1,u:'',pista:'Fórmula de la pureza.',sol:r`$1,839\cdot0,6667\cdot1,552\cdot0,5=0,951$: $95,1\ud{\%}$.`},
{nivel:'carrera',p:r`Se mide $195,0882$ para la cafeína protonada, calculada en $195,0877$. ¿Cuál es el error en ppm?`,calc:'(195.0882-195.0877)/195.0877*1e6',r:2.56,u:'',pista:'Diferencia entre masa, por un millón.',sol:r`$\frac{0,0005}{195,0877}\cdot10^6=2,56\ud{ppm}$.`}],
errores:[
['Interpretar antes de comprobar la pureza','Las señales de un disolvente o de una impureza despistan.'],
['Quedarse con la primera estructura que encaja','Dibuja los isómeros y busca el dato que los descarta.'],
['Contar el oxígeno en las insaturaciones','No cambia el número de H.']],
test:[
['base','Lo primero ante un desconocido es comprobar…',['si es una sola sustancia','su precio','su color al arder'],0,'Una mezcla engaña.'],
['base','Un benceno cuenta como…',['una insaturación','seis insaturaciones','cuatro insaturaciones'],2,'Tres dobles y un anillo.'],
['base','Para ver si hay un C=O se usa…',['la balanza','el infrarrojo','el punto de ebullición'],1,'Hacia 1700.'],
['intermedio','Dos dobletes de 2 H hacia 7 y 8 ppm indican un anillo…',['orto','para','sin sustituir'],1,'Simétrico por los dos lados.'],
['intermedio','Menos señales de carbono que carbonos indica…',['simetría','un error de peso','que hay un metal'],0,'Hay carbonos iguales.'],
['intermedio','El análisis elemental por combustión da…',['la posición de los grupos','la mano','la proporción de C y H'],2,'Midiendo CO₂ y agua.'],
['carrera','Para unir trozos separados por un oxígeno sirve…',['HMBC','COSY','la integral'],0,'Ve a dos o tres enlaces.'],
['carrera','Una identificación es segura del todo cuando…',['coincide la masa nominal','se compara con el patrón auténtico','el programa del aparato da un nombre'],1,'Es el nivel más alto de confianza.'],
['carrera','La resonancia cuantitativa mide purezas porque…',['usa un campo más fuerte','destruye las impurezas','cada protón da la misma área'],2,'No depende de la molécula.']],
resumen:['Primero pureza, luego fórmula, grupos y uniones.','Las insaturaciones dicen cuántos anillos y dobles enlaces hay.','Una estructura se demuestra descartando las demás.','Cálculo, síntesis y rayos X resuelven las dudas.'],
fuentes:[['Wikipedia · Análisis elemental',wiki('Análisis elemental')],['Wikipedia · Espectroscopia',wiki('Espectroscopia')],['OpenStax · Química 2ed, 4.5 Análisis químico cuantitativo',OS+'4-5-analisis-quimico-cuantitativo']]
})
