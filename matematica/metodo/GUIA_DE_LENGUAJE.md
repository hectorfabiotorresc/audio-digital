# Guía de lenguaje

*Para quien escribe lecciones, integradores, pistas y mensajes. Sale de `METODO.md` §2.11, §4.4 y §7.5, y de lo que mide la suite 14 (`web/pruebas/14_idioma.test.ts` y `14_lenguaje.test.ts`).*

## El tono: como para niños, sin infantilizar

El estudiante es un adulto: estudiante de primer semestre de la maestría, que trabaja y estudia a distancia, a menudo en el celular, sin asignatura de matemática. «Como para niños» quiere decir **claro y concreto**, no infantil.

- **Sí:** frases cortas, objetos cotidianos y del estudio de grabación (una escalera, un collar de cuentas, un edificio con pisos, un columpio, un medidor, una consola), verbos de acción («divide», «cuenta los pisos», «multiplica»), la cuenta escrita con sus números.
- **No:** diminutivos («numerito», «ondita», «rayitas», «pedacito», «golpecitos»: la suite 14 los busca en todo el texto del piloto), exclamaciones de ánimo vacías («¡Muy bien, campeón!»), «fácil» o «sencillo» (si no le resulta fácil, se siente torpe), caricaturas, preguntas retóricas largas.
- **Rigor al final:** cada lección cierra con la definición exacta (`definicion`). La metáfora prepara; la definición manda.

## Metáforas con su límite

Cada metáfora dice **dónde se rompe** (recuadro «Dónde se rompe la metáfora», campo `seRompe`; la suite 14 exige al menos uno por lección). Se exige **por metáfora**, no solo por lección: si la escena usa un objeto (el collar de B04, el columpio de S03), su límite va en el recuadro («las cuentas de un collar tienen tamaño; una muestra es un instante»). Ejemplos de B07:

- Un escalón mide 6,02 dB, no 6.
- 0 dB no es silencio: significa «igual a la referencia».
- +6 dB no es «el doble de fuerte» para el oído.

## Frases y legibilidad

| Regla | Valor | Quién lo mide |
|---|---|---|
| Palabras por frase | 15 o menos; tope 20 | Suite 14: ninguna pasa de 20 y al menos el 90 % tiene 15 o menos |
| Legibilidad en español | Fernández-Huerta ≥ 60 | Suite 14, sobre la prosa de cada lección |
| Legibilidad en inglés | Flesch ≥ 60 | Suite 14 |
| Idiomas | Todo texto visible es `T(es, en)`, sin texto vacío ni sin traducir | Suite 14 |
| Un idioma por página | En inglés no queda español y al revés | Suite 14 |

Una frase se corta en «.», «!», «?», «…» y en los separadores «·», «:» y «;» de las etiquetas.

## Español e inglés: adaptar, no traducir

Las metáforas se **adaptan** al inglés. La noria es una *Ferris wheel*; «los pisos de ×10» son *×10 floors*; «guarda tres cifras» es *keep three figures*. Se escribe el inglés que diría un profesor de audio en inglés, no un calco del español.

## Números

| Caso | Español | Inglés |
|---|---|---|
| Cuatro cifras | 8000 | 8000 |
| Cinco o más | 48 000 | 48,000 |
| Decimales | 0,25 | 0.25 |
| Signo menos | −6,02 | −6.02 |

Se escriben con `D((x, idioma) => …)`, `numTexto(v, dec, idioma)` o `useIdioma().n(v, dec)`. Un enunciado escribe **los datos completos**: 0,0625, no «0,063» (el estudiante calcula con lo que ve).

## Retroalimentación y pistas

- **Mensaje de error en tres partes:** qué pasó, por qué no sirve, qué hacer. Nunca el valor esperado. Ejemplo (E-DB10): «Usaste 10. · El 10 es para potencias; aquí comparas alturas de onda. · Usa 20.»
- **Tres pistas por paso, en este orden:** la idea con la metáfora («¿Comparas alturas de onda o energías?»), la regla con huecos («L = □·log₁₀(razón)») y los números puestos sin el resultado («20 × log₁₀(80) = ?»). Solo la tercera puede tener el valor (suite 8).
- **El eco:** antes de corregir, la casilla dice cómo leyó la entrada («Leí: 0,004 s»). Un problema de formato no gasta intento.

## Ninguna palabra técnica antes de su definición

Una palabra técnica es una palabra de la matemática que el método enseña. Se puede usar en una lección solo si:

1. la enseña una habilidad **anterior** en la secuencia (por ejemplo, «logaritmo» en B07, porque B06 va antes); o
2. es la palabra **propia** de la lección y aparece en la animación (pantalla 2) o después; o
3. el **glosario de la lección** dice en qué pantalla la lección la define, y no aparece antes.

La pantalla 0 («¿Ya lo sabes?») queda fuera: es la prueba para quien ya sabe. El vocabulario del audio que el curso ya usa (frecuencia, amplitud, muestra, período, senoide) no cuenta como palabra técnica.

### Lista de palabras técnicas

| Palabra | Habilidad | Formas que se reconocen |
|---|---|---|
| numerador | P01 | numerador, denominador |
| prefijo | P03 | prefijo, prefijos |
| MCD | P06 | MCD |
| análisis dimensional | S01 | análisis dimensional |
| proporción | S02 | proporción, proporcional, regla de tres |
| recíproco | S03 | recíproco, recíproca |
| despejar | S04 | despejar, despeja, despeje |
| valor absoluto | S06 | valor absoluto |
| exponente | S07 | exponente, exponentes |
| notación científica | S08 | notación científica |
| raíz cuadrada | S09 | raíz cuadrada |
| función lineal | S11 | función lineal |
| radián | B01 | radián, radianes |
| índice de muestra | B04 | índice de muestra |
| logaritmo | B06 | logaritmo, log |
| decibelio | B07 | decibelio, dB |
| dBFS | B07 | dBFS |
| cents | B09 | cents |
| media geométrica | B10 | media geométrica |
| constante de tiempo | B11 | constante de tiempo |
| factor de cresta | B12 | factor de cresta |
| sumatoria | B16 | sumatoria, Σ |
| progresión geométrica | B17 | progresión geométrica |
| módulo | B18 | módulo |
| interpolación | B19 | interpolación |
| derivada | B20 | derivada |
| fasor | U01 | fasor |
| Nyquist | U03 | Nyquist |
| cuantificación | U04 | cuantificación |
| FFT | U05 | FFT, DFT |
| convolución | U10 | convolución |

### El glosario mínimo de cada lección

Va en `web/pruebas/14_lenguaje.test.ts` (`GLOSARIO`): palabra → pantalla donde la lección la define. La prueba comprueba que la palabra aparece de verdad en esa pantalla. Las lecciones del piloto:

| Lección | Glosario |
|---|---|
| P03 | prefijo → 2 |
| S03 | recíproco → 2 |
| B04 | índice de muestra → 6 · interpolación → 9 («Profundizar»: «es la interpolación lineal (B19)») |
| B06 | logaritmo → 2 · decibelio → 9 (cierre: «el logaritmo se vuelve decibelios: L = 20·log₁₀(A₂/A₁)») |
| B07 | decibelio → 2 · dBFS → 2 |

Una lección nueva sin glosario usa la regla por defecto: su palabra propia, desde la pantalla 2; las de habilidades posteriores, en ningún lado.

## Vocabulario de audio de temas posteriores

Las palabras de audio que el curso introduce en un tema posterior no se usan antes de su semana, ni en el texto visible de una lección ni en un integrador. Un procedimiento que las necesita declara su semana (`Procedimiento.semana`) y no sale antes en «¿Ya lo sabes?», en la mezcla de «Hoy» ni en el banco Cloze (el peine de S03 es de la semana 14). Lo comprueba la suite 14 (`14_lenguaje.test.ts`, `AUDIO_POSTERIOR`).

| Palabra | Tema | Semana |
|---|---|---|
| batimiento | 2.6 | 3 |
| fundamental | 4.1 | 5 |
| PCM | 5.1 | 7 |
| conversor | 5.1 | 7 |
| banda limitada | 5.6 | 9 |
| envolvente | 6.5 | 10 |
| muesca | 8.1 | 13 |
| peine | 9.2 | 14 |
| tren de ecos | 9.3 | 15 |
| flanger | 9.6 | 15 |

Mientras tanto se dice lo concreto: «un audio sin comprimir» (y no PCM), «el ataque de un sonido (lo que tarda en llegar a su máximo)» (y no envolvente), «una copia retrasada» (y no eco, por debajo de 30–50 ms). Y una palabra del curso guarda un solo sentido: **altura** es la frecuencia (como en Audio Digital); el tamaño de la onda es la **amplitud**; **potencia** es energía, y para la exponenciación se dice «elevar»; **escalón** es el ×2 de B07 (6 dB) y **salto** el ×1000 de los prefijos (P03); en una sucesión (P08), cada peldaño es una **subida**. En inglés, «la cuenta» es *the calculation* (o *the expression*), nunca *the sum*: *sum* es solo una suma. En la semana 6 cada objeto tiene su sentido: la **casilla** (del casillero) es un bin de la FFT (U05, 4.4); el **cajón** es una banda de octava del analizador (B10, 4.3); la **cubeta** recoge la lluvia (la potencia) de una banda (U06, 4.5); el **colador** es el filtro (U07, 4.6). Y los símbolos: **f₀** es la fundamental (P06, P08, B16, 4.1); **f_c** es el centro de un pasabanda o el corte de un pasabajos o pasaaltos, como en los videos. En inglés, comparar «por veces» es *compare ratios* (nunca *by times*).

En la semana 7 cada objeto también tiene su sentido: el **collar cerrado** de B18 y U03 es un aro de frecuencias (una vuelta mide fs); aplanado por la mitad, se dobla en fs/2, **el doblez**: de 0 a fs/2 queda el hilo de arriba y de fs/2 a fs el de abajo, y cada cuenta del hilo de abajo queda **frente a** su alias (nunca «sobre» ni «encima»; tampoco «espejo»). No es el collar de muestras de B04: en B19 dos cuentas vecinas (muestras) se unen con un **hilo tenso** y la **cuenta suelta** se desliza por él. La **regla de códigos** de S14 (una marca por código, de −2^(N−1) a 2^(N−1) − 1) es la misma rejilla que la **cinta métrica** de U04, rotulada en valores de muestra (cada marca vale código × q): sus marcas van de −1 a 1 − q, y el 1 no tiene marca. q es **la distancia entre dos niveles vecinos**: los videos 5.1 y 5.3 la llaman Δ o «escalón», pero aquí el escalón sigue siendo el ×2 de los dB. Los **interruptores** de S14 son los bits y el **tren de datos** de S15 lleva una muestra por vagón, un bit por asiento y un canal por vía. «Sobremuestreo» (5.6, semana 9) solo sale en «Profundizar», que puede anunciar temas posteriores. En inglés, 1 MB es «1 MB» (nunca *a MB*), y en el curso 1 MB = 1 000 000 B.

De la semana 9 a la 11 también: el **vaso** de B11 se llena desde un tanque por un tubo delgado; lo que falta se vuelve el 36,8 % de lo que faltaba en cada τ, y en inglés lo que llegó es *the part filled* (nunca *what has arrived*). En B20 el vaso que **alguien mece** da la ola, y la recta que toca la curva es la **varilla** (en inglés *ruler*): «regla» queda para la regla en palabras. La **cinta de eco** de U02 tiene una cabeza que graba, otra que lee D posiciones después y la **perilla g** de la vuelta; τ es el retardo en el peine y la constante de tiempo en el seguidor, y e[n] es la envolvente, no el número e: la lección y el integrador 6.6 lo avisan. En B14 y U08 cada tono puro es una **flecha del analizador** (su lugar, la frecuencia; su largo, la amplitud); en U01 la flecha que gira será el fasor. Toda modulación crea **bandas laterales** a f_m de la portadora: con f_m de menos de unos 20 Hz quedan tan juntas que se oye un vaivén (vibrato o trémolo), y más arriba se separan y se oyen. El índice de la FM es β (como en el video del 7.6). En la semana 9 «salto» sigue siendo el ×1000 de los prefijos: lo que avanza un oscilador por su tabla es el **avance**. El umbral del clic es el mismo en B20 y en el 6.3: menos de 1 ms.

De la semana 12 a la 15 también: la **tabla de Bessel** de U09 y del integrador 7.6 se lee como una **tabla de tallas** (la fila es β, la columna es la banda k; la casilla es la celda de una fila y una columna). Una casilla negativa es una **flecha invertida**: esa banda sale **en oposición** (desfasada 180°, como en B13) y su largo es |J_k|. En U01 las flechas van **pintadas en un disco que gira** sobre un tocadiscos (el tocadiscos real gira como el reloj; estas flechas, al revés, como se miden los ángulos); la sombra en la pared es la senoide y la flecha que gira es el **fasor**. Dos flechas se suman **punta con cola** (la cola de una en la punta de la otra): «detrás» no se usa para sumar, porque «atrás» es el retraso (una copia «90° atrás»). j marca lo vertical, pero es un número con j·j = −1. El ángulo sale de la tecla **tan⁻¹** con b ÷ a, y si a es negativa se suma 180° cuando b > 0 y se resta cuando b < 0. **H** es la flecha de la respuesta (U01, la parte 2 de U07 y el 8.1); su nivel en dB se llama **L**, y el texto avisa que el video llama H(f) a esos dB (en la parte 1 de U07, semana 6, H sigue siendo el nivel en dB). En B17 vuelve la **cinta de eco** de U02 con su **perilla g de la vuelta**, más un **medidor en dB**: cada vuelta de la cinta es una repetición; N cuenta vueltas (no es el N de la FFT) y a es la amplitud del golpe. En U10 la respuesta al impulso es un **sello de tinta**: cada muestra de h es una **marca**, cada golpe de x deja una **huella** corrida a su **lugar** (en inglés *position*, nunca *slot*), y las huellas que se enciman en una **columna** se suman. «Casilla» no se usa en U10: queda para el bin de la FFT (U05) y la celda de la tabla de Bessel. Una copia de 1 o 2 muestras se sigue llamando eco solo con su «dónde se rompe» (un eco de verdad llega miles de muestras después). En las pistas, «·» es solo la multiplicación: dos cuentas seguidas se separan con «;» o con «frente a».

En los integradores de las semanas 14 y 15 (8.5 a 9.7) también: el enunciado nombra cada letra que usan las pistas y los mensajes (T, R, L, G, f₁, f₂, D), aunque el video no la escriba. La puerta del 8.5 es **puerta (o compuerta)**, como en B15 y S11; un compresor **bombea** cuando el volumen de la mezcla sube y baja con cada golpe de los graves, y el texto lo dice antes de usarlo. La división entre ∞ no se escribe: se dice «con R cada vez más grande, 12 ÷ R se acerca a 0». El edificio de P05 es «el edificio donde 0 dBFS es la azotea» (en inglés, *the building where 0 dBFS is the roof*). La balanza de S16 no pesa en orden: las cajas iguales se cuentan juntas (cajas × kg) y el pie suelto se suma al final. Una muesca del peine **baja** el tono (con g = 0,5, a 0,5, −6,02 dB): solo con g = 1 lo apaga. Lo que crece igual con la frecuencia crece **en línea recta** (la fase lineal del retardo del 9.1), nunca «parejo». La respuesta de una sala es el **sello** (h); la **huella** es lo que deja cada golpe. En el chorus, la que recorre 2π·Δτ en cada vuelta es la **cabina** de la noria; el retardo cambia tan rápido como ella solo al cruzar el centro. Un mensaje «qué pasó» de un criterio nombra lo que se eligió («Dijiste que…»).

## Lista de comprobación del texto

1. ¿Cada frase tiene 15 palabras o menos?
2. ¿Hay un objeto concreto antes del símbolo?
3. ¿Cada metáfora (cada objeto de la escena) dice dónde se rompe?
4. ¿Las palabras técnicas llegan después de su definición?
5. ¿El inglés está adaptado, con sus propios números (punto decimal, 48,000)?
6. ¿Ningún mensaje de error ni pista (salvo la tercera) trae el valor esperado?
7. ¿Hay alguna palabra de audio de un tema posterior, o un diminutivo?
