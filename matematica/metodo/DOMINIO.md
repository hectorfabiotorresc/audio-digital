# El dominio: cuándo una habilidad queda aprendida

*Documento para docentes y tutores. Sale de `METODO.md` §4.5–§4.7 y de lo que hace el código: `web/src/modelo/estudiante.ts`, `web/src/motor_pasos/andamiaje.ts` y `web/src/modelo/hoy.ts`. La suite 12 prueba cada regla.*

## Las cuatro condiciones

Una habilidad queda **dominada** cuando se cumplen las cuatro a la vez (`cumpleDominio`):

1. **Probabilidad:** P(L) ≥ **0,85** (`UMBRAL`) en el seguimiento por habilidad, contando solo la evidencia de los niveles N3 y N4.
2. **Dos sesiones:** esa cifra se alcanza en dos sesiones separadas al menos **20 h** (`SEPARACION_SESIONES_MS`).
3. **Racha limpia:** los últimos **3** problemas independientes (N3 o N4) se resolvieron bien, sin pistas y sin repetir un mismo código de error (`RACHA_DOMINIO`, `rachaLimpia`).
4. **Mezcla:** hay al menos un acierto en la mezcla intercalada de «Hoy», donde el estudiante tuvo que **elegir** el procedimiento.

La pantalla 9 muestra el progreso: «B07: 1 de 2 sesiones · racha 2 de 3. Vuelve dentro de 20 h o más para confirmar».

## El seguimiento por habilidad (BKT)

Cada problema actualiza la probabilidad de que la habilidad esté aprendida con el modelo de Corbett y Anderson, con evidencia ponderada (`bkt`). Los parámetros son los de «construcción» de Teoría Musical, porque el estudiante escribe números y adivinar es difícil:

| Parámetro | Valor | Significado |
|---|---|---|
| L0 | 0,1 | Probabilidad inicial |
| T | 0,1 | Aprendizaje por oportunidad |
| G | 0,05 | Acertar sin saber |
| S | 0,1 | Fallar sabiendo |

**Peso de cada evidencia** (`pesoEvidencia`, `pesoNivel`):

| Nivel | Nombre | Peso | ¿Cuenta para la condición 1? |
|---|---|---|---|
| N0 | Mira | 0 | No |
| N1 | Completa | 0 | No |
| N2 | Guiado | 0,3 | No (sube P(L), no P(L) de dominio) |
| N3 | Solo | 1 | Sí |
| N4 | Transferencia | 1 | Sí |

Cada pista usada resta **0,25** al peso de un acierto (`PESO_PISTA`), como en Teoría Musical. «Ver el paso» cuenta el paso como no logrado.

**Cada paso aporta a su habilidad.** La conversión de mV a V dentro de un problema de B07 aporta evidencia a P03 (`registrarPaso`), aunque no cuente como un problema de P03.

## Andamiaje: subir y bajar de nivel

`siguienteNivel` mira solo la racha final del nivel actual:
- **Sube** un nivel con **2 aciertos seguidos** sin pistas y sin «Ver el paso».
- **Baja** un nivel con **2 problemas fallidos seguidos**, o si los dos últimos repiten un mismo código de error.
- De N0 se pasa a N1 después de mirar un ejemplo. N4 es el tope y N0 el piso.
- Practicar en un nivel más bajo que el guardado no lo baja: la lección fija el nivel por pantalla (N1–N2 en la 6, N3 en la 7, N4 en la 8).

**Pasos colapsados.** Dentro de un procedimiento mayor, un paso de una habilidad ya dominada se muestra colapsado y solo pide el valor final (`vistaProcedimiento`, campo `colapsable`). Así B07 no se vuelve a enseñar en los 31 temas donde aparece.

**Prerrequisito que falla.** Si un mismo error con prerrequisito aparece 2 veces (por ejemplo E-MS, que apunta a S01), se ofrece la lección de ese prerrequisito en un panel (`prerrequisitoQueFalla`). Al cerrarlo, el estudiante vuelve al punto donde estaba.

## Niveles de números

El generador de cada procedimiento sortea números de tres niveles. El modelo elige el nivel con P(L) (`nivelNumerosPara`): por debajo de 0,35, nivel 0 (redondos); por debajo de 0,7, nivel 1 (típicos del curso); si no, nivel 2 (del mundo real).

## Lo presunto: «¿Ya lo sabes?» y el diagnóstico

Quien acierta los tres problemas de la pantalla 0, o aprueba una habilidad en el diagnóstico de entrada, la deja **presunta** (`registrarDiagnostico`): cuenta como la primera sesión de dominio y P(L) sube al umbral. Se confirma con un acierto limpio independiente (N3 o N4, sin pistas) **en otra sesión, 20 h o más después**. Un fallo independiente la anula.

## Repaso espaciado y pérdida del dominio

- **Calendario:** FSRS simplificado (`repasar`), el mismo de Teoría Musical. El primer repaso llega **2 días** después de dominar (`PRIMER_REPASO_DIAS`). La calificación de un repaso es 1 si falló, 2 si acertó con pistas y 3 si acertó limpio.
- **Se puede perder:** a diferencia de Teoría Musical, aquí **2 fallos seguidos en el repaso** (`FALLOS_PARA_PERDER`) devuelven la habilidad a «por repasar» (`perderDominio`). Se borran las sesiones y la racha, y la P(L) de dominio queda en 0,6 como máximo: hay que reunir de nuevo las cuatro condiciones.
- **«Hoy»:** abre cada sesión con un repaso de **3 a 6 problemas** (`REPASO_MIN`, `REPASO_MAX`; unos 4 a 8 minutos) que mezcla las habilidades vencidas o perdidas con sus vecinas del árbol. En la mezcla, el estudiante elige primero el procedimiento. Después viene la lección recomendada, con un tope de 6 lecciones nuevas por semana (14 en la nivelación).

## El paso débil

Un segundo seguimiento, **por tipo de paso**, junta la evidencia en seis categorías: anotar los datos con unidades, convertir unidades, armar o despejar la fórmula, sustituir los números, operar, y estimar y comprobar (`CATEGORIA_DE_TIPO`). El paso débil es la categoría con menor P(L) entre las que tienen al menos 3 intentos y están bajo el umbral (`categoriaDebil`). Así el tablero puede decir: «tu paso débil es convertir unidades».

## Estados que ve el estudiante

| Estado | Cuándo |
|---|---|
| idea | La habilidad es de una semana futura |
| bloqueada | Le faltan prerrequisitos listos |
| disponible | Sus prerrequisitos están listos |
| en curso | Ya tiene intentos |
| presunta | La aprobó en la pantalla 0 o en el diagnóstico y falta confirmarla |
| dominada | Cumple las cuatro condiciones |
| por repasar | Le toca el repaso, o la perdió por 2 fallos de repaso |

Un prerrequisito cuenta como listo si está dominado, presunto, por repasar o con P(L) ≥ 0,85.

## Lo que el dominio no es

- No es una nota: el método es formativo y no cambia el PIAA.
- No se gana mirando: N0 y N1 no cuentan, y N2 cuenta poco.
- No es para siempre: se pierde con 2 fallos seguidos en el repaso.
