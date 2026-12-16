# Principios del método

*Matemática del Audio, paso a paso · Audio Digital · MPSD, Universidad de Caldas. Documento para docentes, sacado de `METODO.md` §2 y de lo que hace el código del sitio (`web/src`). La página `#/metodo` muestra estos mismos 12 principios.*

El método enseña la matemática del curso como para niños, sin infantilizar. La unidad de enseñanza es la **habilidad matemática**, no el tema de audio: 54 habilidades, en el orden de las 16 semanas, cada una con la misma plantilla de 10 pantallas. Cada paso se corrige.

## Los 12 principios

### 1. La idea antes de la fórmula
Se va de lo concreto al dibujo y del dibujo al símbolo. El símbolo llega al final, ya con significado.
- **Fundamento:** Bruner y el método Singapur.
- **En el código:** la pantalla 2 (animación) va antes de la 3 (la regla en palabras y luego en símbolos), y la fórmula se arma con fichas solo en la práctica (paso `armar`).

### 2. La animación construye la idea
Va en tramos cortos, un color por magnitud y nada decorativo.
- **Fundamento:** Principios multimedia de Mayer (segmentar, señalar, coherencia).
- **En el código:** cada escena tiene 6 tramos (objeto, manipulación, dibujo, regla, símbolos, predicción) con subtítulo siempre visible; los colores salen de `COLOR_MAGNITUD` (amplitud y frecuencia azul, tiempo y período naranja, muestras verde, conteos morado).

### 3. El sonido abre y cierra cada lección
La lección empieza con una pregunta que se oye y termina con un número que se comprueba con el oído.
- **Fundamento:** La identidad del curso: el sonido le da sentido a la cuenta.
- **En el código:** la pantalla 1 toca dos sonidos (A y B) con el núcleo C++ copiado de Audio Digital; la pantalla 8 convierte el número del estudiante en sonido y lo compara con la referencia (`sonido/oido.ts`).

### 4. Predecir antes de ver
Antes de revelar un resultado hay una pausa para predecir, y al cierre se retoma la predicción inicial.
- **Fundamento:** Autoexplicación (Chi) y efecto de la generación.
- **En el código:** la predicción de la pantalla 1 se guarda sin corregir; el último tramo de la escena se detiene con cuenta regresiva; el ejemplo resuelto pide predecir el último paso; la pantalla 9 retoma la predicción (`prediccionRetomada`).

### 5. Primero el ejemplo resuelto; después el andamiaje se retira
Se pasa de mirar a completar huecos (desde el último paso hacia atrás), luego a hacerlo guiado y por último solo.
- **Fundamento:** Efecto del ejemplo resuelto (Sweller) y desvanecimiento hacia atrás (Renkl y Atkinson).
- **En el código:** niveles N0 Mira, N1 Completa, N2 Guiado, N3 Solo y N4 Transferencia (`motor_pasos/andamiaje.ts`). En N1 faltan primero el último paso, luego los dos últimos, y así hasta todos.

### 6. Se practica y se corrige cada paso
Un paso mal hecho se detecta donde ocurre, y quien redondea no pierde los pasos siguientes.
- **Fundamento:** Tutoría por pasos (VanLehn, 2011).
- **En el código:** el esperado de cada paso se recalcula con los valores que escribió el estudiante (error arrastrado). La tolerancia base es 0,5 % relativa, 0,05 dB en pasos de dB o 3 cifras significativas, más lo que propaga su redondeo. Si el redondeo aleja el resultado más de un 3 %, el paso se acepta con la nota «guarda tres cifras».

### 7. La retroalimentación es inmediata y nombra el error
Tiene tres partes: qué pasó, por qué no sirve y qué hacer. Nunca regala el valor.
- **Fundamento:** Hattie y Timperley; diagnóstico de «reglas defectuosas» (Brown y Burton).
- **En el código:** el catálogo de `motor_pasos/diagnostico.ts` (ver `CATALOGO_ERRORES.md`). Si dos errores explican el mismo valor, no se diagnostica. Si ninguno coincide, hay respaldo por magnitud o «Todavía no».

### 8. Se domina antes de avanzar, y el dominio se mide por habilidad
Una habilidad queda dominada cuando se resuelve sin ayuda, en dos sesiones distintas.
- **Fundamento:** Aprendizaje para el dominio (Bloom) y seguimiento del conocimiento (Corbett y Anderson).
- **En el código:** cuatro condiciones (P(L) ≥ 0,85 con evidencia de N3 y N4, dos sesiones separadas al menos 20 h, racha limpia de 3 y un acierto en la mezcla). Detalle en `DOMINIO.md`.

### 9. Repaso espaciado e intercalado
Cada sesión empieza con un repaso corto que mezcla habilidades, y el estudiante elige qué procedimiento usar.
- **Fundamento:** Espaciado; intercalado (Rohrer y Taylor, 2007).
- **En el código:** la página «Hoy» arma un repaso de 3 a 6 problemas con las habilidades vencidas y sus vecinas del árbol; en la mezcla, el estudiante elige primero el procedimiento entre fichas con nombres.

### 10. Justo a tiempo y con tope
Cada habilidad se enseña la semana en que el curso la necesita. Antes solo aparece como «idea», y hay un máximo de lecciones nuevas por semana.
- **Fundamento:** Carga cognitiva, y estudiantes que trabajan y estudian a distancia.
- **En el código:** 14 lecciones de nivelación en la semana 1 y un tope de 6 lecciones nuevas por semana desde la 2. Una habilidad de una semana futura se ve como «idea». Detalle en `SECUENCIA.md`.

### 11. Lenguaje llano para adultos, con calculadora y con rigor al final
Frases cortas y metáforas de la vida diaria, sin caricaturas. Cada metáfora dice dónde deja de funcionar, y cada lección cierra con la definición exacta.
- **Fundamento:** El perfil del estudiante: estudiante de primer semestre de la maestría sin asignatura de matemática.
- **En el código:** la suite 14 mide las frases (15 palabras o menos, tope 20), la legibilidad (Fernández-Huerta y Flesch ≥ 60), exige el recuadro «Dónde se rompe la metáfora» y que ninguna palabra técnica aparezca antes de su definición. Detalle en `GUIA_DE_LENGUAJE.md`.

### 12. Hacer, no elegir
El estudiante escribe números y expresiones y manipula gráficas. Solo elige cuando lo que elige es un nombre.
- **Fundamento:** «Aprender haciendo», una preferencia del profesor.
- **En el código:** casi todos los pasos son casillas que leen números, expresiones y unidades (sin `eval`). Solo los pasos `elegir` y `comprobar` tienen opciones, y sus opciones son nombres (positivo o negativo, metros o segundos).

## Lo que estos principios descartan

- Lecciones con distinto número de pantallas o en otro orden: una prueba exige la plantilla (suite 15).
- Pistas que delatan el resultado: solo la tercera pista puede tener el valor (suite 8).
- Un diagnóstico ambiguo: si la respuesta coincide con dos errores, no se nombra ninguno (suite 7).
- Voz sintética del navegador: la versión 1 va sin narración, con subtítulos.
- Componentes calificados: el método es formativo y no cambia el PIAA.

## Documentos relacionados

`SECUENCIA.md` (qué se enseña cada semana), `PLANTILLA_LECCION.md` (cómo se escribe una lección), `GUIA_DE_LENGUAJE.md` (el tono y las reglas del texto), `DOMINIO.md` (cuándo una habilidad queda dominada) y `CATALOGO_ERRORES.md` (los errores que el motor reconoce, generado desde el código).
