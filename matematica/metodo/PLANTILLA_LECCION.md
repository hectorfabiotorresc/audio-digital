# La plantilla de una lección

*Documento para quien escribe lecciones e integradores, sacado de `METODO.md` §3, §4 y §7.4, de `web/src/tipos.ts` y de lo que prueban las suites. La lección modelo es B07 (`web/src/contenido/ejemplo_contrato.ts` y `muestra_b07.ts`).*

## 1. Las 10 pantallas

Todas las lecciones tienen las mismas pantallas, en el mismo orden (`PANTALLAS` en `tipos.ts`; ruta `#/habilidad/<id>/<n>`). La suite 15 lo exige.

| # | Pantalla (`PANTALLAS`) | Qué ve el estudiante | De dónde sale |
|---|---|---|---|
| 0 | ¿Ya lo sabes? (`ya_lo_sabes`) | Tres problemas sin pistas. Con los tres bien, la habilidad queda «presunta» y salta al cierre. | Procedimientos (los fijos que pida METODO.md, si los pide) |
| 1 | La pregunta del sonido (`pregunta_sonido`) | Dos sonidos A y B y una pregunta; se guarda la predicción sin corregir. | `leccion.pregunta`, `sonidoAB`, `opcionesPrediccion` |
| 2 | Animación (`animacion`) | Primero **juega** con un objeto; después **mira** 6 tramos con subtítulo y una pausa para predecir. 60–120 s. | `leccion.escena` (de `ESCENA_DE_HABILIDAD`), `leccion.juego` |
| 3 | La idea en palabras (`idea`) | La regla en una frase, luego en símbolos con color, las anclas y «Dónde se rompe la metáfora». | `reglaPalabras`, `reglaSimbolos`, `reglaVoz`, `anclas`, `seRompe` |
| 4 | El procedimiento en pasos (`procedimiento`) | La receta madre de 7 pasos y la tarjeta de pasos de la habilidad. | `procedimientos[0].pasos` |
| 5 | Ejemplo resuelto (`ejemplo_resuelto`, N0) | Los pasos uno a uno con los números del video; «¿por qué este paso?» y predicción del último. | `procedimientos[0].video`, `resuelto`, `porQue` |
| 6 | Pasos con huecos (`pasos_huecos`, N1–N2) | Números nuevos; falta el último paso, luego los dos últimos… Después, guiado y «¿Dónde está el error?». | `generar`, `errores` |
| 7 | Práctica sola (`practica_sola`, N3) | Solo el enunciado: arma la fórmula con fichas, elige el orden y escribe cada valor. | Paso `armar` (o el que se arma desde `reglaSimbolos`) |
| 8 | Conexión con el sonido real (`sonido_real`, N4) | Un problema de audio; el número del estudiante se convierte en sonido. Enlaces a Audio Digital. | `oido`, `temas` |
| 9 | Cierre y dominio (`cierre`) | «Lo que aprendí», «Esto NO es / SÍ es», la predicción retomada, el estado de dominio, «Mi hoja» y «Mi código». | `loQueAprendi`, `noEsSiEs`, `prediccionRetomada`, `definicion` |

Duración orientativa: 8–10 min las de primaria, 10–15 las de secundaria, 15–20 las de bachillerato y 20–25 las universitarias.

## 2. La receta madre

Es el esqueleto común (`RECETA_MADRE`): 1 ¿Qué me piden? · 2 Datos con unidades · 3 Regla (y despeje) · 4 Ancla: estimar antes de operar · 5 Sustituir, entre paréntesis · 6 Operar, anotando cada parcial · 7 Comprobar. Cada paso de una habilidad dice a cuál pertenece (`receta`). Se pueden fundir pasos o dejar uno fuera: no se fuerza un número fijo de pasos.

**Tipos de paso** (`tipo`): `datos`, `convertir` (exige su unidad con `exigeUnidad`), `despejar`, `sustituir` (exige los números del enunciado con `debeContener`), `operar`, `redondear`, `ancla` (estimación, tolerancia del 25 %), `marcar` (en una gráfica), `celda` (de una tabla), `armar` (la fórmula con fichas), `elegir` y `comprobar` (los únicos con opciones, y sus opciones son nombres).

## 3. Cómo se escribe un paso

Cada paso numérico declara:
- `id` único, `etiqueta` (ES/EN), `unidad` de la casilla y `depende` (los pasos previos que usa; define los órdenes válidos en N3);
- `habilidad` a la que aporta evidencia (por defecto, la de la lección: la conversión mV → V dentro de B07 aporta a P03) y, si conviene, `colapsable` (la habilidad que, ya dominada, lo colapsa);
- `esperado(d, p)`, calculado con los valores previos `p` del estudiante (error arrastrado);
- `resuelto(d, p)`: el texto del ejemplo resuelto, que muestra su valor y el de cada paso del que depende (suite 3);
- **exactamente 3 pistas**, en este orden: la idea (con la metáfora), la regla con huecos y los números puestos sin el resultado. Solo la tercera puede contener el valor, en ningún idioma (suite 8);
- `errores`: cada uno con un código del catálogo (`motor_pasos/diagnostico.ts`) y una función que calcula **el valor de quien comete ese error**. Si el código no está en el catálogo, el error trae su propio qué, por qué y qué hacer en los dos idiomas.

**Tolerancias** (`motor_pasos/tolerancia.ts`): 0,5 % relativa, 0,05 dB en pasos de dB o 3 cifras significativas (vale la más amplia); 25 % en un paso «ancla». A eso se suma lo que propaga el redondeo del estudiante. Si el redondeo acumulado aleja el resultado más de un 3 %, el paso se acepta con la nota «guarda tres cifras».

## 4. Un procedimiento

Cada lección trae de 2 a 4 procedimientos que cubren la descripción de la habilidad en el mapa. Cada uno tiene:
- `generar(azar, nivel)`: un sorteo reproducible con semilla, en tres niveles de números: **0** redondos (las anclas: ×2, ×10, 1000 Hz), **1** típicos del curso (440 Hz, 48 000 Hz) y **2** del mundo real (decimales, 3 cifras). El modelo elige el nivel según P(L): menos de 0,35 → 0; menos de 0,7 → 1; si no, 2.
- Datos que **siempre distinguen** el valor correcto del de cada error: más de 3 tolerancias entre cada par (suite 7). Si un sorteo no lo cumple, se repite.
- `enunciado(d)` en español y en inglés, situado en el audio, que escribe **los datos completos** (nunca «0,063» por 0,0625; suite 3).
- `final(d, f)`: la triple referencia con el núcleo C++ copiado, cuando el núcleo tiene la fórmula (`periodo`, `amplitud_a_db`, `muestras_por_ciclo`, `presion_a_dbspl`…). Sin núcleo, la fórmula en TypeScript se verifica con numpy y scipy.
- `video`: los datos del ejemplo del video de Audio Digital. La suite 10 exige que estén en las filas del guion de un tema que use la habilidad.
- `oido`: la prueba del oído (constructores en `sonido/oido.ts`: `oidoNivel`, `oidoFrecuencia`, `oidoPeriodo`, `oidoRetardo`, `oidoMuestras`, `oidoDuracion`).

## 5. El texto de la lección

Todo texto visible es `T(es, en)`; los números van con `D()` o `numTexto` (8000 sin separador, 48 000 / 48,000, coma decimal en español y punto en inglés, signo −). Las reglas del tono están en `GUIA_DE_LENGUAJE.md`. En resumen: frases de 15 palabras o menos (tope 20), metáforas de objetos cotidianos y del estudio con su «dónde se rompe», ninguna palabra técnica antes de su definición, sin diminutivos.

## 6. Cómo se registra

- **Lección:** un archivo `web/src/contenido/habilidades/<ID>.ts` que exporte `export const <ID>: Habilidad`. Queda registrado solo.
- **Integrador:** un archivo `web/src/contenido/temas/<n>_<k>.ts` que exporte `export const TEMA_<n>_<k>: TemaIntegrador`, con `tema`, `semana`, `titulo`, `contexto` (la situación del video en una o dos frases), `procedimiento` (cada paso con su `habilidad`) y `enlaces` (los de `enlacesAD(tema)`, el regreso a Audio Digital: `#/tema/<id>` solo para 1.1–4.6 y `#/practicas/<id>` para los 56, nunca `#/video/<id>`; dentro del sitio son relativos, `../?lang=<idioma>#/…`). En `contenido/temas` no puede haber otros archivos.

Al registrarla, la lección queda probada sola: las suites 3 y 5–9 recorren sus procedimientos; la 10, su video; la 14, su lenguaje; la 15, su plantilla.

## 7. Lista de comprobación antes de entregar

1. `npx tsc -p .` sin errores.
2. `npx vitest run pruebas/03 pruebas/05 pruebas/06 pruebas/07 pruebas/08 pruebas/09 pruebas/10 pruebas/14 pruebas/15` en verde.
3. Para cada error típico, su valor se distingue del correcto en al menos 200 semillas por nivel.
4. Un estudiante que redondea a 3 cifras y sigue con sus propios valores es aceptado en todos los pasos (suite 6).
5. La mayoría de los errores simulados de METODO.md §4.3 quedan reconocidos por un código (meta del piloto: 70 % o más), con cero falsos diagnósticos.
6. `node herramientas/catalogo_errores.mjs` para regenerar el catálogo y `node herramientas/plataforma_intacta.mjs` («Plataforma intacta»).
