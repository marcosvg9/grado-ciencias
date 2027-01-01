# Física, Química y Biología · Grado autodidacta

485 temas en 46 bloques, repartidos en tres secciones: Física (17 bloques, 177 temas), Química (13 bloques, 139 temas) y Biología (16 bloques, 169 temas). Cada bloque tiene entre 10 y 12 fichas. `build.mjs` lee este archivo, así que el formato de los títulos y de las listas importa.

## Códigos

Cada tema tiene un código estable formado por la letra de su sección, el número del bloque y el número del tema. F02.06 es el sexto tema del segundo bloque de Física. Los códigos no se reutilizan ni se renumeran. Un tema nuevo va al final de su bloque y un bloque nuevo, al final de su sección, sin mover los de las otras dos.

## Tres niveles en cada tema

- **Base.** La idea, con los conocimientos de secundaria. Basta para entender el fenómeno y resolver casos directos.
- **Intermedio.** El tratamiento de bachillerato y de un primer curso universitario, con deducciones y problemas de varios pasos.
- **Carrera.** El tratamiento de un curso específico del grado, con el cálculo que haga falta y los límites del modelo.

Cada nivel tiene su desarrollo, sus ejercicios y sus preguntas de test. Se elige hasta qué nivel estudiar y la ficha se completa en ese nivel.

## Matemáticas

No hay bloques de matemáticas ni de informática. Cuando un tema necesita una herramienta (una derivada, un producto vectorial, una ecuación diferencial), la ficha la explica en un apartado propio, justo antes de usarla. La bioestadística sí tiene bloque porque está en el temario de Biología.

## Dónde se trata cada cosa

Algunos contenidos podrían ir en varios bloques. Cada uno se desarrolla en un solo sitio y los demás lo enlazan.

| Contenido | Se desarrolla en | Se enlaza desde |
|---|---|---|
| Leyes de la termodinámica | F07 | Q06, que las aplica a las reacciones |
| Átomo de hidrógeno con la ecuación de Schrödinger | F13 | Q01, que usa los orbitales |
| Teoría de bandas | F14 | Q03 |
| Estructura y función de las biomoléculas | B01 | Q12 |
| Mecanismos, cinética enzimática y rutas metabólicas | Q12 | B03, que explica dónde ocurren en la célula |
| Radiactividad y dosis | F15 | Q01 y B13 |
| Potenciales de membrana y sinapsis | B12 | B03 y B11 |
| Incertidumbre de las medidas | F01 | Q11 y B16 |

## Física

### F01. Magnitudes y medida

- [x] F01.01 Magnitudes físicas y Sistema Internacional
- [x] F01.02 Cambios de unidades, notación científica y órdenes de magnitud
- [x] F01.03 Análisis dimensional
- [x] F01.04 Exactitud, precisión y cifras significativas
- [x] F01.05 Incertidumbre y su propagación
- [x] F01.06 Medidas repetidas: media, desviación típica y error de la media
- [x] F01.07 Gráficas y ajuste de una recta a los datos
- [x] F01.08 Magnitudes escalares y vectoriales
- [x] F01.09 Modelos físicos, leyes y límites de validez
- [x] F01.10 Constantes fundamentales y definición actual de las unidades

### F02. Cinemática

- [x] F02.01 Posición, desplazamiento y trayectoria
- [x] F02.02 Velocidad media e instantánea
- [x] F02.03 Aceleración
- [x] F02.04 Movimiento rectilíneo uniforme y uniformemente acelerado
- [x] F02.05 Caída libre y tiro vertical
- [x] F02.06 Movimiento parabólico
- [x] F02.07 Movimiento circular
- [x] F02.08 Componentes intrínsecas de la aceleración
- [x] F02.09 Movimiento relativo y transformaciones de Galileo
- [x] F02.10 Coordenadas polares y sistemas en rotación

### F03. Dinámica y gravitación

- [x] F03.01 Leyes de Newton
- [x] F03.02 Diagramas de fuerzas: peso, normal y tensión
- [x] F03.03 Rozamiento y fuerzas de arrastre
- [x] F03.04 Dinámica del movimiento circular
- [x] F03.05 Fuerzas de inercia
- [x] F03.06 Momento lineal, choques y centro de masas
- [x] F03.07 Momento angular y momento de una fuerza
- [x] F03.08 Rotación del sólido rígido
- [x] F03.09 Equilibrio y estática
- [x] F03.10 Gravitación universal y campo gravitatorio
- [x] F03.11 Leyes de Kepler y órbitas
- [x] F03.12 Mareas, trompos y tensor de inercia

### F04. Trabajo y energía

- [x] F04.01 Trabajo de una fuerza
- [x] F04.02 Energía cinética y teorema del trabajo y la energía
- [x] F04.03 Fuerzas conservativas y energía potencial
- [x] F04.04 Conservación de la energía mecánica
- [x] F04.05 Rozamiento y disipación
- [x] F04.06 Potencia y rendimiento
- [x] F04.07 Diagramas de energía y estabilidad
- [x] F04.08 Energía en los choques
- [x] F04.09 Energía de rotación y rodadura
- [x] F04.10 Energía potencial gravitatoria y velocidad de escape

### F05. Mecánica analítica

- [x] F05.01 Ligaduras y coordenadas generalizadas
- [x] F05.02 Principio de D'Alembert
- [x] F05.03 Ecuaciones de Lagrange
- [x] F05.04 Principio de mínima acción
- [x] F05.05 Simetrías y teorema de Noether
- [x] F05.06 Fuerzas centrales y problema de dos cuerpos
- [x] F05.07 Pequeñas oscilaciones y modos normales
- [x] F05.08 Ecuaciones de Hamilton y espacio de fases
- [x] F05.09 Transformaciones canónicas y corchetes de Poisson
- [x] F05.10 Sistemas no lineales y caos

### F06. Fluidos

- [x] F06.01 Densidad, presión y principio de Pascal
- [x] F06.02 Presión hidrostática y manómetros
- [x] F06.03 Empuje y principio de Arquímedes
- [x] F06.04 Tensión superficial y capilaridad
- [x] F06.05 Caudal y ecuación de continuidad
- [x] F06.06 Ecuación de Bernoulli
- [x] F06.07 Viscosidad y ley de Poiseuille
- [x] F06.08 Número de Reynolds y turbulencia
- [x] F06.09 Ecuaciones de Euler y de Navier-Stokes
- [x] F06.10 Capa límite, arrastre y sustentación

### F07. Termodinámica

- [x] F07.01 Temperatura, equilibrio térmico y termómetros
- [x] F07.02 Dilatación y ecuación de estado del gas ideal
- [x] F07.03 Calor, calor específico y cambios de fase
- [x] F07.04 Conducción, convección y radiación
- [x] F07.05 Primer principio y energía interna
- [x] F07.06 Procesos de un gas ideal
- [x] F07.07 Segundo principio y máquinas térmicas
- [x] F07.08 Ciclo de Carnot y ciclos reales
- [x] F07.09 Entropía
- [x] F07.10 Potenciales termodinámicos y relaciones de Maxwell
- [x] F07.11 Gases reales, transiciones de fase y tercer principio

### F08. Física estadística

- [x] F08.01 Teoría cinética de los gases
- [x] F08.02 Distribución de velocidades de Maxwell-Boltzmann
- [x] F08.03 Microestados, macroestados y entropía
- [x] F08.04 Colectividad microcanónica
- [x] F08.05 Colectividad canónica y función de partición
- [x] F08.06 Equipartición y capacidades caloríficas
- [x] F08.07 Colectividad gran canónica
- [x] F08.08 Estadísticas de Fermi-Dirac y Bose-Einstein
- [x] F08.09 Radiación del cuerpo negro y gas de fotones
- [x] F08.10 Fluctuaciones, movimiento browniano y transiciones de fase

### F09. Ondas y acústica

- [x] F09.01 Movimiento armónico simple
- [x] F09.02 Oscilaciones amortiguadas y forzadas
- [x] F09.03 Resonancia
- [x] F09.04 Ondas viajeras y ecuación de onda
- [x] F09.05 Energía e intensidad de una onda
- [x] F09.06 Superposición, interferencias y pulsaciones
- [x] F09.07 Ondas estacionarias
- [x] F09.08 Análisis de Fourier, paquetes de ondas y dispersión
- [x] F09.09 Sonido: velocidad, nivel sonoro y audición
- [x] F09.10 Efecto Doppler y ondas de choque

### F10. Óptica

- [x] F10.01 Naturaleza de la luz e índice de refracción
- [x] F10.02 Reflexión y refracción
- [x] F10.03 Espejos y lentes delgadas
- [x] F10.04 Instrumentos ópticos y el ojo
- [x] F10.05 Aberraciones y sistemas de lentes
- [x] F10.06 Interferencia de la luz
- [x] F10.07 Difracción y poder de resolución
- [x] F10.08 Polarización
- [x] F10.09 Dispersión y color
- [x] F10.10 Láser, fibra y óptica moderna

### F11. Electromagnetismo

- [x] F11.01 Carga eléctrica y ley de Coulomb
- [x] F11.02 Campo eléctrico y ley de Gauss
- [x] F11.03 Potencial eléctrico
- [x] F11.04 Conductores, condensadores y dieléctricos
- [x] F11.05 Corriente, resistencia y circuitos de corriente continua
- [x] F11.06 Campo magnético y fuerza de Lorentz
- [x] F11.07 Fuentes del campo magnético y ley de Ampère
- [x] F11.08 Inducción electromagnética
- [x] F11.09 Circuitos de corriente alterna
- [x] F11.10 Magnetismo en la materia
- [x] F11.11 Ecuaciones de Maxwell
- [x] F11.12 Ondas electromagnéticas y radiación

### F12. Relatividad

- [ ] F12.01 Postulados y experimento de Michelson-Morley
- [ ] F12.02 Simultaneidad, dilatación del tiempo y contracción de longitudes
- [ ] F12.03 Transformaciones de Lorentz
- [ ] F12.04 Diagramas de espacio-tiempo
- [ ] F12.05 Velocidades y efecto Doppler relativista
- [ ] F12.06 Momento y energía relativistas
- [ ] F12.07 Cuadrivectores y electromagnetismo
- [ ] F12.08 Principio de equivalencia
- [ ] F12.09 Curvatura y ecuaciones de Einstein
- [ ] F12.10 Pruebas y aplicaciones de la relatividad general

### F13. Física cuántica

- [ ] F13.01 Efecto fotoeléctrico y fotones
- [ ] F13.02 Dualidad onda-partícula
- [ ] F13.03 Principio de incertidumbre
- [ ] F13.04 Ecuación de Schrödinger
- [ ] F13.05 Pozos, barreras y efecto túnel
- [ ] F13.06 Oscilador armónico cuántico
- [ ] F13.07 Operadores, estados y medida
- [ ] F13.08 Momento angular y espín
- [ ] F13.09 Átomo de hidrógeno
- [ ] F13.10 Partículas idénticas y principio de exclusión
- [ ] F13.11 Métodos aproximados: perturbaciones y variaciones
- [ ] F13.12 Entrelazamiento y desigualdades de Bell

### F14. Estado sólido

- [ ] F14.01 Redes cristalinas y celda unidad
- [ ] F14.02 Red recíproca y difracción de rayos X
- [ ] F14.03 Enlace y defectos en los sólidos
- [ ] F14.04 Vibraciones de la red y fonones
- [ ] F14.05 Electrones libres en metales
- [ ] F14.06 Teoría de bandas
- [ ] F14.07 Semiconductores
- [ ] F14.08 Unión p-n, diodos y transistores
- [ ] F14.09 Magnetismo en sólidos
- [ ] F14.10 Superconductividad

### F15. Física nuclear y de partículas

- [ ] F15.01 El núcleo: tamaño, masa y energía de enlace
- [ ] F15.02 Radiactividad y ley de desintegración
- [ ] F15.03 Desintegraciones alfa, beta y gamma
- [ ] F15.04 Modelos nucleares
- [ ] F15.05 Reacciones nucleares y sección eficaz
- [ ] F15.06 Fisión, fusión y reactores
- [ ] F15.07 Radiación, dosis y protección
- [ ] F15.08 Aceleradores y detectores
- [ ] F15.09 Modelo estándar: quarks y leptones
- [ ] F15.10 Interacciones, simetrías y bosón de Higgs

### F16. Astrofísica y cosmología

- [ ] F16.01 Distancias, magnitudes y coordenadas en el cielo
- [ ] F16.02 Radiación estelar y diagrama de Hertzsprung-Russell
- [ ] F16.03 Estructura y energía de las estrellas
- [ ] F16.04 Nacimiento y evolución estelar
- [ ] F16.05 Enanas blancas, estrellas de neutrones y agujeros negros
- [ ] F16.06 Sistema solar y exoplanetas
- [ ] F16.07 La Vía Láctea y las galaxias
- [ ] F16.08 Expansión del universo y ley de Hubble-Lemaître
- [ ] F16.09 Big Bang, nucleosíntesis y fondo de microondas
- [ ] F16.10 Materia oscura y energía oscura

### F17. Técnicas experimentales

- [ ] F17.01 Diseñar un experimento de física
- [ ] F17.02 Cuaderno de laboratorio e informe científico
- [ ] F17.03 Instrumentos de medida eléctrica
- [ ] F17.04 Osciloscopio y señales
- [ ] F17.05 Sensores y calibración
- [ ] F17.06 Ruido, filtrado y amplificación
- [ ] F17.07 Vacío y bajas temperaturas
- [ ] F17.08 Espectroscopia y detección de luz
- [ ] F17.09 Detección de radiación y estadística de recuento
- [ ] F17.10 Ajuste de modelos y evaluación de resultados

## Química

### Q01. Estructura atómica

- [x] Q01.01 Del átomo de Dalton al núcleo de Rutherford
- [x] Q01.02 Número atómico, isótopos y masa atómica
- [x] Q01.03 Espectros y modelo de Bohr
- [x] Q01.04 Orbitales y números cuánticos
- [x] Q01.05 Configuración electrónica
- [x] Q01.06 Carga nuclear efectiva y apantallamiento
- [x] Q01.07 Espines, multiplicidad y términos espectroscópicos
- [x] Q01.08 Espectroscopia atómica y fotoelectrónica
- [x] Q01.09 Radioisótopos y sus usos en química
- [x] Q01.10 Origen y abundancia de los elementos

### Q02. Tabla periódica

- [x] Q02.01 Historia y organización de la tabla
- [x] Q02.02 Bloques, grupos y periodos
- [x] Q02.03 Radio atómico y radio iónico
- [x] Q02.04 Energía de ionización
- [x] Q02.05 Afinidad electrónica y electronegatividad
- [x] Q02.06 Metales, no metales y semimetales
- [x] Q02.07 Estados de oxidación y tendencias químicas
- [x] Q02.08 Formulación y nomenclatura inorgánica
- [x] Q02.09 Efectos relativistas y elementos superpesados
- [x] Q02.10 Escasez y ciclo de vida de los elementos

### Q03. Enlace químico

- [x] Q03.01 Por qué se enlazan los átomos
- [x] Q03.02 Enlace iónico y energía de red
- [x] Q03.03 Enlace covalente y estructuras de Lewis
- [x] Q03.04 Geometría molecular y modelo RPECV
- [x] Q03.05 Polaridad y momento dipolar
- [x] Q03.06 Enlace de valencia e hibridación
- [x] Q03.07 Orbitales moleculares
- [x] Q03.08 Resonancia y deslocalización
- [x] Q03.09 Enlace metálico y teoría de bandas
- [x] Q03.10 Fuerzas intermoleculares y enlace de hidrógeno

### Q04. Estados de agregación y disoluciones

- [x] Q04.01 Sólidos, líquidos y gases
- [x] Q04.02 Leyes de los gases y mezclas
- [x] Q04.03 Gases reales
- [x] Q04.04 Líquidos: viscosidad, tensión superficial y presión de vapor
- [x] Q04.05 Sólidos cristalinos y amorfos
- [x] Q04.06 Diagramas de fases
- [x] Q04.07 Concentración de una disolución
- [x] Q04.08 Solubilidad
- [x] Q04.09 Propiedades coligativas
- [x] Q04.10 Mezclas líquidas, destilación y azeótropos
- [x] Q04.11 Coloides y tensioactivos

### Q05. Estequiometría

- [x] Q05.01 Cantidad de sustancia y masa molar
- [x] Q05.02 Composición centesimal y fórmula empírica
- [x] Q05.03 Ecuaciones químicas y ajuste
- [x] Q05.04 Cálculos con masas, volúmenes y disoluciones
- [x] Q05.05 Reactivo limitante
- [x] Q05.06 Rendimiento y pureza
- [x] Q05.07 Reacciones de precipitación
- [x] Q05.08 Reacciones ácido-base y valoraciones
- [x] Q05.09 Reacciones consecutivas y mezclas
- [x] Q05.10 Economía atómica y química verde

### Q06. Química física

- [x] Q06.01 Calor de reacción, entalpía y ley de Hess
- [x] Q06.02 Entropía y energía de Gibbs
- [x] Q06.03 Potencial químico y actividad
- [x] Q06.04 Velocidad de reacción y orden
- [x] Q06.05 Dependencia con la temperatura y ecuación de Arrhenius
- [x] Q06.06 Mecanismos de reacción
- [x] Q06.07 Catálisis
- [x] Q06.08 Teoría del estado de transición
- [x] Q06.09 Superficies y adsorción
- [x] Q06.10 Fotoquímica
- [x] Q06.11 Química cuántica y métodos computacionales

### Q07. Equilibrio, ácidos y bases

- [x] Q07.01 Equilibrio químico y constante de equilibrio
- [x] Q07.02 Cociente de reacción y principio de Le Châtelier
- [x] Q07.03 Equilibrio y energía de Gibbs
- [x] Q07.04 Ácidos y bases: Arrhenius, Brønsted-Lowry y Lewis
- [x] Q07.05 Escala de pH y autoionización del agua
- [x] Q07.06 Ácidos y bases débiles
- [x] Q07.07 Hidrólisis de sales
- [x] Q07.08 Disoluciones reguladoras
- [x] Q07.09 Curvas de valoración e indicadores
- [x] Q07.10 Equilibrio de solubilidad y equilibrios simultáneos

### Q08. Redox y electroquímica

- [x] Q08.01 Oxidación, reducción y número de oxidación
- [x] Q08.02 Ajuste de ecuaciones redox
- [x] Q08.03 Pilas galvánicas
- [x] Q08.04 Potenciales estándar
- [x] Q08.05 Ecuación de Nernst
- [x] Q08.06 Electrólisis y leyes de Faraday
- [x] Q08.07 Baterías y pilas de combustible
- [x] Q08.08 Corrosión y protección
- [x] Q08.09 Diagramas de Latimer, Frost y Pourbaix
- [x] Q08.10 Cinética electroquímica y voltamperometría

### Q09. Inorgánica y coordinación

- [x] Q09.01 Hidrógeno y gases nobles
- [x] Q09.02 Metales alcalinos y alcalinotérreos
- [x] Q09.03 Boro, carbono y silicio
- [x] Q09.04 Nitrógeno, fósforo, oxígeno y azufre
- [x] Q09.05 Halógenos
- [x] Q09.06 Metales de transición
- [x] Q09.07 Compuestos de coordinación y nomenclatura
- [x] Q09.08 Isomería de los complejos
- [x] Q09.09 Campo cristalino y campo de ligandos
- [x] Q09.10 Color, magnetismo y espectros electrónicos
- [x] Q09.11 Organometálicos y catálisis homogénea
- [x] Q09.12 Química bioinorgánica

### Q10. Orgánica y polímeros

- [ ] Q10.01 El carbono, los grupos funcionales y la nomenclatura
- [ ] Q10.02 Conformaciones de alcanos y cicloalcanos
- [ ] Q10.03 Estereoquímica
- [ ] Q10.04 Efectos electrónicos y mecanismos
- [ ] Q10.05 Sustitución y eliminación
- [ ] Q10.06 Alquenos y alquinos: adiciones
- [ ] Q10.07 Aromaticidad y sustitución aromática
- [ ] Q10.08 Alcoholes, éteres y epóxidos
- [ ] Q10.09 Aldehídos y cetonas
- [ ] Q10.10 Ácidos carboxílicos y derivados
- [ ] Q10.11 Enolatos y formación de enlaces carbono-carbono
- [ ] Q10.12 Polímeros

### Q11. Analítica e instrumental

- [ ] Q11.01 El proceso analítico y la toma de muestra
- [ ] Q11.02 Calibración, exactitud y límite de detección
- [ ] Q11.03 Volumetrías y gravimetrías
- [ ] Q11.04 Espectrofotometría y ley de Lambert-Beer
- [ ] Q11.05 Espectroscopia infrarroja
- [ ] Q11.06 Resonancia magnética nuclear
- [ ] Q11.07 Espectrometría de masas
- [ ] Q11.08 Cromatografía
- [ ] Q11.09 Absorción y emisión atómicas
- [ ] Q11.10 Métodos electroanalíticos
- [ ] Q11.11 Elucidación de estructuras

### Q12. Bioquímica

- [ ] Q12.01 Agua, pH y reguladores biológicos
- [ ] Q12.02 Aminoácidos, péptidos y su química
- [ ] Q12.03 Plegamiento y estabilidad de proteínas
- [ ] Q12.04 Unión de ligandos y cooperatividad
- [ ] Q12.05 Enzimas y mecanismos catalíticos
- [ ] Q12.06 Cinética enzimática e inhibición
- [ ] Q12.07 Bioenergética y ATP
- [ ] Q12.08 Glucólisis y gluconeogénesis
- [ ] Q12.09 Ciclo de Krebs y fosforilación oxidativa
- [ ] Q12.10 Metabolismo de lípidos y de compuestos nitrogenados
- [ ] Q12.11 Regulación e integración de las rutas

### Q13. Materiales, ingeniería química y medio ambiente

- [ ] Q13.01 Relación entre estructura y propiedades de los materiales
- [ ] Q13.02 Cerámicas, vidrios y cementos
- [ ] Q13.03 Metales y aleaciones
- [ ] Q13.04 Nanomateriales
- [ ] Q13.05 Balances de materia y energía
- [ ] Q13.06 Reactores químicos
- [ ] Q13.07 Operaciones de separación
- [ ] Q13.08 Procesos industriales: amoniaco, ácido sulfúrico y refino
- [ ] Q13.09 Química de la atmósfera
- [ ] Q13.10 Química del agua y del suelo
- [ ] Q13.11 Toxicidad, seguridad y química sostenible

## Biología

### B01. Biomoléculas

- [x] B01.01 El agua y las sales minerales
- [x] B01.02 Glúcidos
- [x] B01.03 Lípidos
- [x] B01.04 Aminoácidos y proteínas
- [x] B01.05 Niveles de estructura de las proteínas
- [x] B01.06 Enzimas y vitaminas
- [x] B01.07 Nucleótidos y ácidos nucleicos
- [x] B01.08 Estructura del ADN y del ARN
- [x] B01.09 Interacciones débiles y reconocimiento molecular
- [x] B01.10 Origen químico de la vida

### B02. Biología molecular

- [x] B02.01 El flujo de la información genética
- [x] B02.02 Replicación del ADN
- [x] B02.03 Mutación y reparación del ADN
- [x] B02.04 Transcripción
- [x] B02.05 Maduración del ARN
- [x] B02.06 Código genético y traducción
- [x] B02.07 Plegamiento, modificación y degradación de proteínas
- [x] B02.08 Regulación génica en procariotas
- [x] B02.09 Regulación génica en eucariotas
- [x] B02.10 Epigenética y ARN no codificante
- [x] B02.11 Técnicas de biología molecular

### B03. Célula, metabolismo e histología

- [x] B03.01 Teoría celular y microscopía
- [x] B03.02 Célula procariota y célula eucariota
- [x] B03.03 Membrana y transporte
- [x] B03.04 Núcleo y cromatina
- [x] B03.05 Sistema de endomembranas y tráfico de vesículas
- [x] B03.06 Mitocondrias y respiración celular
- [x] B03.07 Cloroplastos y fotosíntesis
- [x] B03.08 Citoesqueleto y movimiento
- [x] B03.09 Señalización celular
- [x] B03.10 Ciclo celular, mitosis y muerte celular
- [x] B03.11 Tejidos animales
- [x] B03.12 Tejidos vegetales

### B04. Genética y genómica

- [x] B04.01 Meiosis y reproducción sexual
- [x] B04.02 Leyes de Mendel
- [x] B04.03 Extensiones del mendelismo
- [x] B04.04 Herencia ligada al sexo y árboles genealógicos
- [x] B04.05 Ligamiento y mapas genéticos
- [x] B04.06 Alteraciones cromosómicas
- [x] B04.07 Genética cuantitativa
- [x] B04.08 Genética de poblaciones
- [x] B04.09 Genomas y secuenciación
- [x] B04.10 Genómica funcional y estudios de asociación

### B05. Evolución

- [x] B05.01 Pruebas de la evolución
- [x] B05.02 Selección natural y eficacia biológica
- [x] B05.03 Deriva, mutación y flujo génico
- [x] B05.04 Adaptación y sus límites
- [x] B05.05 Selección sexual y de parentesco
- [x] B05.06 Especiación
- [x] B05.07 Filogenias
- [x] B05.08 Evolución molecular y reloj molecular
- [x] B05.09 Historia de la vida y extinciones
- [x] B05.10 Evolución humana

### B06. Microbiología

- [ ] B06.01 Diversidad de los microorganismos
- [ ] B06.02 Estructura de bacterias y arqueas
- [ ] B06.03 Crecimiento y cultivo
- [ ] B06.04 Metabolismo microbiano
- [ ] B06.05 Genética bacteriana
- [ ] B06.06 Virus
- [ ] B06.07 Hongos y protistas
- [ ] B06.08 Microbiomas y ecología microbiana
- [ ] B06.09 Patogenia y transmisión
- [ ] B06.10 Antimicrobianos y resistencia

### B07. Inmunología

- [x] B07.01 Barreras e inmunidad innata
- [x] B07.02 Inflamación y complemento
- [x] B07.03 Órganos y células del sistema inmunitario
- [x] B07.04 Anticuerpos
- [x] B07.05 Generación de la diversidad de receptores
- [x] B07.06 Complejo mayor de histocompatibilidad y presentación de antígenos
- [x] B07.07 Linfocitos T
- [x] B07.08 Linfocitos B y memoria inmunitaria
- [x] B07.09 Vacunas
- [x] B07.10 Alergia, autoinmunidad, inmunodeficiencia y trasplantes
- [x] B07.11 Inmunoterapia y técnicas inmunológicas

### B08. Botánica

- [x] B08.01 Origen y clasificación de las plantas
- [x] B08.02 Algas y briófitos
- [x] B08.03 Helechos y plantas afines
- [x] B08.04 Gimnospermas
- [x] B08.05 Angiospermas
- [x] B08.06 Raíz
- [x] B08.07 Tallo y crecimiento secundario
- [x] B08.08 Hoja
- [x] B08.09 Flor, fruto y semilla
- [x] B08.10 Flora y vegetación de la península ibérica

### B09. Zoología

- [ ] B09.01 Origen y planes corporales de los animales
- [ ] B09.02 Poríferos y cnidarios
- [ ] B09.03 Platelmintos, anélidos y moluscos
- [ ] B09.04 Nematodos y artrópodos
- [ ] B09.05 Equinodermos y origen de los cordados
- [ ] B09.06 Peces
- [ ] B09.07 Anfibios y reptiles
- [ ] B09.08 Aves
- [ ] B09.09 Mamíferos
- [ ] B09.10 Comportamiento animal
- [ ] B09.11 Fauna ibérica y conservación

### B10. Biología del desarrollo

- [ ] B10.01 Gametos y fecundación
- [ ] B10.02 Segmentación y gastrulación
- [ ] B10.03 Ejes corporales y morfógenos
- [ ] B10.04 Genes Hox y segmentación
- [ ] B10.05 Neurulación y cresta neural
- [ ] B10.06 Formación de órganos y extremidades
- [ ] B10.07 Células madre y diferenciación
- [ ] B10.08 Desarrollo vegetal
- [ ] B10.09 Regeneración, metamorfosis y envejecimiento
- [ ] B10.10 Evolución y desarrollo

### B11. Fisiología humana, animal y vegetal

- [ ] B11.01 Homeostasis y medio interno
- [ ] B11.02 Sistema endocrino
- [ ] B11.03 Músculo y movimiento
- [ ] B11.04 Corazón y circulación
- [ ] B11.05 Respiración y transporte de gases
- [ ] B11.06 Riñón y equilibrio hídrico
- [ ] B11.07 Digestión y nutrición
- [ ] B11.08 Reproducción humana
- [ ] B11.09 Fisiología animal comparada
- [ ] B11.10 Agua, transporte y nutrición en las plantas
- [ ] B11.11 Hormonas y respuestas de las plantas
- [ ] B11.12 Fisiología del ejercicio y termorregulación

### B12. Neurociencia

- [ ] B12.01 Neuronas y glía
- [ ] B12.02 Potencial de reposo
- [ ] B12.03 Potencial de acción
- [ ] B12.04 Sinapsis y neurotransmisores
- [ ] B12.05 Anatomía del sistema nervioso
- [ ] B12.06 Sentidos: visión y audición
- [ ] B12.07 Tacto, dolor, olfato y gusto
- [ ] B12.08 Control del movimiento
- [ ] B12.09 Aprendizaje y memoria
- [ ] B12.10 Sueño, emoción y conducta
- [ ] B12.11 Métodos para estudiar el cerebro

### B13. Salud y enfermedad

- [ ] B13.01 Determinantes de la salud y prevención
- [ ] B13.02 Epidemiología y medidas de riesgo
- [ ] B13.03 Enfermedades infecciosas y epidemias
- [ ] B13.04 Cáncer
- [ ] B13.05 Enfermedades cardiovasculares y metabólicas
- [ ] B13.06 Enfermedades genéticas y raras
- [ ] B13.07 Trastornos neurológicos y salud mental
- [ ] B13.08 Farmacología básica
- [ ] B13.09 Ensayos clínicos y evidencia
- [ ] B13.10 Pruebas diagnósticas y cribado

### B14. Ecología

- [ ] B14.01 Organismos, ambiente y nicho
- [ ] B14.02 Dinámica de poblaciones
- [ ] B14.03 Historias de vida y tablas de vida
- [ ] B14.04 Competencia
- [ ] B14.05 Depredación y parasitismo
- [ ] B14.06 Mutualismo y redes ecológicas
- [ ] B14.07 Comunidades y sucesión
- [ ] B14.08 Flujo de energía y ciclos de materia
- [ ] B14.09 Biogeografía y biodiversidad
- [ ] B14.10 Cambio global y conservación

### B15. Biotecnología

- [ ] B15.01 ADN recombinante y clonación
- [ ] B15.02 PCR y diagnóstico molecular
- [ ] B15.03 Edición genética con CRISPR
- [ ] B15.04 Organismos transgénicos
- [ ] B15.05 Cultivos celulares
- [ ] B15.06 Biorreactores y fermentación
- [ ] B15.07 Proteínas recombinantes y anticuerpos monoclonales
- [ ] B15.08 Terapia génica y celular
- [ ] B15.09 Biología sintética
- [ ] B15.10 Bioética, bioseguridad y regulación

### B16. Bioestadística

- [ ] B16.01 Variables, tablas y gráficos en biología
- [ ] B16.02 Medidas de centro y dispersión
- [ ] B16.03 Probabilidad y distribuciones en biología
- [ ] B16.04 Muestreo y error estándar
- [ ] B16.05 Intervalos de confianza
- [ ] B16.06 Contraste de hipótesis y valor p
- [ ] B16.07 Comparar grupos: prueba t y ANOVA
- [ ] B16.08 Tablas de contingencia y ji cuadrado
- [ ] B16.09 Correlación y regresión
- [ ] B16.10 Diseño experimental y tamaño muestral
- [ ] B16.11 Supervivencia, modelos mixtos y reproducibilidad
## Rutas de aprendizaje

| Ruta | Bloques | Trabajo final |
|---|---|---|
| Grado completo | Todos, en el orden del plan | Un informe que explique un mismo fenómeno desde las tres ciencias |
| Física de primero | F01 → F02 → F03 → F04 → F06 → F07 → F09 → F10 → F11 | Medir g con un péndulo y con una caída, y comparar las incertidumbres |
| Física moderna | F05 → F08 → F12 → F13 → F14 → F15 → F16 | Calcular la vida de una estrella a partir de sus reacciones nucleares |
| Química de primero | Q01 → Q02 → Q03 → Q04 → Q05 → Q07 → Q08 | Caracterizar un vinagre comercial con una valoración |
| Química avanzada | Q06 → Q09 → Q10 → Q11 → Q12 → Q13 | Proponer una síntesis y el plan para identificar el producto |
| Biología celular y molecular | B01 → B02 → B03 → B04 → B06 → B07 → B15 | Diseñar la expresión de una proteína recombinante |
| Organismos y ecosistemas | B05 → B08 → B09 → B10 → B14 → B16 | Estudiar la biodiversidad de un lugar cercano con un muestreo propio |
| Cuerpo humano y salud | B01 → B03 → Q12 → B11 → B12 → B07 → B13 → B16 | Leer y evaluar un ensayo clínico |
| Biofísica y bioquímica | F07 → F08 → Q06 → Q12 → B02 → B12 | Modelar el potencial de acción con datos publicados |
| Materiales y energía | F07 → F11 → F14 → Q03 → Q08 → Q13 | Comparar dos tecnologías de batería |
| Laboratorio y datos | F01 → F17 → Q11 → B16 | Un experimento completo, con su cuaderno y su análisis |

## Fases

1. Plan, plantilla y estructura de la web.
2. Bloque piloto: F02, Cinemática. Aquí se para hasta tener el visto bueno.
3. Los demás bloques, por orden de las rutas de primero: Física de primero, Química de primero y Biología celular y molecular.
4. Bloques avanzados y laboratorios que falten.
5. Revisión final de enlaces, cálculos y datos que caducan.

Un bloque se publica entero o no se publica. La casilla de un tema se marca cuando su ficha pasa `check.mjs`.
