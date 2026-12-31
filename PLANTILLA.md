# Plantilla de ficha

Cada bloque es un archivo de `src/bloques/`, por ejemplo `F02.js`, con una llamada a `ampliar` por ficha. `check.mjs` rechaza una ficha a la que le falte algo de lo que se pide aquí.

## Qué lleva una ficha

| Apartado | Qué contiene | Mínimo que se exige |
|---|---|---|
| Cabecera | Pregunta de partida, idea clave, objetivos y tiempo | 3 objetivos |
| Prerrequisitos | Fichas que conviene saber antes y para qué servirá esta | Sin círculos entre fichas |
| Matemáticas | Las herramientas que usa la ficha, explicadas con un caso | 1 herramienta |
| Desarrollo | Tres niveles: base, intermedio y carrera | 2 apartados por nivel |
| Formulario | Cada fórmula con el significado, las unidades y cuándo vale | 3 fórmulas |
| Ejemplo resuelto | Un problema completo por pasos, con comprobación final | 3 pasos y sus cálculos verificados |
| Laboratorio | Simulación interactiva, solo donde ayude | Opcional |
| Ejercicios | Respuesta numérica, pista y solución razonada | 6, dos por nivel |
| Errores típicos | Qué se suele confundir y por qué | 3 |
| Test | Preguntas con explicación | 9, tres por nivel |
| Resumen y fuentes | Lo esencial y lecturas enlazadas | 3 ideas y 2 fuentes |

## Formato

```js
const r=String.raw                     // evita duplicar las barras de LaTeX
ampliar('F02.04',{
  minutos:60,
  pregunta:'¿Cuánta distancia necesita un coche para parar?',
  clave:r`Con aceleración constante, la velocidad cambia lo mismo cada segundo…`,
  objetivos:['Deducir…','Calcular…','Reconocer…'],
  requiere:['F02.03'],                 // fichas previas
  abre:['F02.05'],                     // fichas que se apoyan en esta
  matematicas:[{t:'Área bajo una recta',p:['…']}],
  niveles:{
    base:[{t:'Título del apartado',p:['Texto con $v=v_0+at$ en línea.',{f:r`x=x_0+v_0t+\tfrac12at^2`}]}],
    intermedio:[/* … */],
    carrera:[/* … */]
  },
  formulas:[{n:'Velocidad',f:r`v=v_0+at`,d:'Qué es cada letra, sus unidades y cuándo vale.'}],
  ejemplo:{
    t:'Frenada de un coche',
    p:['Enunciado.',{pasos:[['Datos','…'],['Planteamiento','…'],['Resultado','…']]}],
    fin:['Comprobación: ¿es razonable?'],
    comprueba:[['(25[m/s])^2/(2*6[m/s^2])',52.1,'m']]     // cálculo, valor y unidad
  },
  ejercicios:[{
    nivel:'base',
    p:'Enunciado.',
    calc:'90[km/h]*4[s]',              // la cuenta, con las unidades de cada dato
    r:100,u:'m',                       // respuesta y unidad
    pista:'…',sol:'… 100 m …'
  }],
  errores:[['Error','Por qué lo es']],
  test:[['base','Pregunta',['Opción','Opción','Opción'],0,'Por qué']],
  resumen:['…'],
  fuentes:[['Autor · Título','https://…']]
})
```

## Reglas

- **Los cálculos se comprueban solos.** `calc` y `comprueba` se evalúan con sus unidades. Si el valor no coincide o las dimensiones no cuadran, la construcción falla. Por ejemplo, sumar metros y segundos da error.
- **Las fórmulas se escriben en LaTeX** entre `$…$` o en `{f:…}`. KaTeX, incluido en `vendor/`, las dibuja sin conexión. Una fórmula mal escrita hace fallar la comprobación. La coma decimal se escribe tal cual, `$9,81$`.
- **Unidades en redonda** con `\ud{m/s^2}`, separadas del número. Vectores con `\vec`. Seno y tangente, `\sen` y `\tg`.
- **Fuentes reales.** Se abre cada enlace antes de citarlo. Al menos dos por ficha. No se cita de memoria una página concreta de un libro.
- **Datos que caducan**, con `revisada:'AAAA-MM-DD'`.
- **Enlaces entre fichas** con `[[F02.06]]`. Si la ficha todavía no existe, sale en gris.
- **Test sin pistas.** La respuesta correcta no puede ser casi siempre la más larga ni estar siempre en el mismo sitio.
