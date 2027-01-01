# Física, Química y Biología · Grado autodidacta

Web de estudio en español, con tres secciones y nivel de carrera universitaria. El plan completo está en [PLAN.md](PLAN.md): 485 temas en 46 bloques y once rutas.

## Qué hay

- Bloques terminados: F01, Magnitudes y medida, F02, Cinemática, F04, Trabajo y energía, F05, Mecánica analítica, F06, Fluidos, F08, Física estadística, F09, Ondas y acústica, F10, Óptica, F12, Relatividad, F14, Estado sólido, F15, Física nuclear y de partículas, y F16, Astrofísica y cosmología, con diez fichas cada uno; F07, Termodinámica, con once; y F03, Dinámica y gravitación, F11, Electromagnetismo, y F13, Física cuántica, con doce. El resto del plan aparece en la web como pendiente.
- Bloques de Química terminados: Q01, Estructura atómica; Q02, Tabla periódica; Q03, Enlace químico; Q04, Estados de agregación y disoluciones; Q05, Estequiometría; Q06, Química física; Q07, Equilibrio, ácidos y bases; Q08, Redox y electroquímica; Q09, Inorgánica y coordinación; Q10, Orgánica y polímeros; Q11, Analítica e instrumental, y Q13, Materiales, ingeniería química y medio ambiente.
- Biología, bloques terminados: B01, Biomoléculas, B02, Biología molecular, B04, Genética y genómica, B05, Evolución, B08, Botánica, y B10, Biología del desarrollo, con diez fichas cada uno, B03, Célula, metabolismo e histología, y B11, Fisiología humana, animal y vegetal, con doce, y B07, Inmunología, B09, Zoología, y B12, Neurociencia, con once.
- Tres niveles en cada ficha (base, intermedio y carrera). Se elige hasta cuál estudiar.
- Ejemplo resuelto, ejercicios que se corrigen solos, con pista y solución, y test en cada ficha.
- Laboratorios interactivos.
- Rutas, buscador común, repaso espaciado, exámenes de bloque y de ruta, y copia de seguridad del progreso.

## Uso local

Hace falta Node 22. No hay dependencias que instalar.

```
node build.mjs     # genera index.html y dist/
node check.mjs     # rehace las cuentas con unidades y comprueba fórmulas, fichas y secciones
```

`index.html` es la web completa en un solo archivo y se abre con doble clic. `dist/` es la versión ligera para publicar: carga cada bloque al abrirlo. Para usarla sin conexión hay un botón en «Mi progreso».

## Publicación

GitHub Actions comprueba cada subida a `main`. Si todo pasa y el repositorio es público, publica la web en GitHub Pages.

## Escribir fichas

El formato está en [PLANTILLA.md](PLANTILLA.md). Cada bloque es un archivo de `src/bloques/` y se publica entero o no se publica. Sus laboratorios van en `src/laboratorios/`, con un archivo `comprobar-` que los contrasta con soluciones exactas.

El flujo «Revisar enlaces» prueba las direcciones externas el día 1 de cada mes.

## Licencias de terceros

Las fórmulas se dibujan con [KaTeX](https://katex.org), con licencia MIT. Está copiado en `vendor/katex`.
