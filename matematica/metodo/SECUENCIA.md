# La secuencia: 54 lecciones en 16 semanas

*Documento para docentes, sacado de `METODO.md` §5 y de `web/src/contenido/mapa.ts` (`SECUENCIA`, `DOMINA`, `usoEnTema`, topes). Las suites 1 y 2 comprueban que el código y este orden coinciden.*

## Las reglas

1. **Una lección = una habilidad.** Son 54, en cinco troncos: tiempo y frecuencia; potencias, logaritmos y decibelios; círculo, senoide y sumas; sumatorias; exponencial y constante de tiempo.
2. **Justo a tiempo.** Cada habilidad se enseña la semana en que el curso la necesita de verdad. Antes de esa semana solo aparece como **idea**: una tarjeta de un minuto, con calculadora y anclas.
3. **Con tope.** La semana 1 es de nivelación: sus 14 lecciones se pueden empezar sin tope, porque el diagnóstico deja saltar lo que ya se sabe. Desde la semana 2 hay como máximo **6 lecciones nuevas por semana** (`TOPE_LECCIONES_SEMANA = 6`, `TOPE_NUEVAS_POR_SEMANA = 6`).
4. **Prerrequisitos primero.** Toda habilidad se enseña después de sus prerrequisitos (suite 2). U07 se enseña en dos partes: la parte 1 en la semana 6 (−3 dB, Q = f₀/B, dB/oct) y la parte 2 en la semana 13, con U01 (biquad y H(e^jω)).
5. **Uso en cada tema.** Cada habilidad lleva un uso en cada tema de Audio Digital donde aparece:
   - **idea**, si la habilidad se enseña después de la semana del tema;
   - **domina**, si el cálculo central del tema depende de ella (tabla `DOMINA`, que el profesor revisa en la fase 0);
   - **aplica**, en los demás casos: el estudiante ejecuta el procedimiento con ayuda.
   Hay 375 enlaces tema–habilidad.
6. **Tema hogar.** Es el primer tema (por semana) donde la habilidad «domina», o donde «aplica» si no domina en ninguno. El ejemplo resuelto de la lección usa los números del video de ese tema (B07 → 3.1). La suite 10 lo comprueba.
7. **Integradores.** Cada uno de los 56 temas tiene su página puente (`#/tema/<id>`) con un problema en cadena que usa los números de su video. Cada paso declara su habilidad, y los pasos de habilidades ya dominadas se colapsan.

## Semana por semana

| Semana | Temas de Audio Digital | Lecciones nuevas (tema hogar) |
|---|---|---|
| 1 · Nivelación | 1.1, 1.2, 1.3 | P01 Fracciones (4.2) · P02 Decimales (1.1) · P03 Prefijos m, µ, k, M (1.4) · P04 Porcentajes (1.3) · P05 Negativos y recta numérica (3.3) · P06 Múltiplos y MCD (1.5) · P07 Área y volumen de una caja (1.3) · P08 Sucesiones (4.1) · S01 Unidades y análisis dimensional (2.1) · S02 Razones y regla de tres (3.1) · S03 Recíprocos: período y tempo (1.1) · S04 Despejar (1.1) · S05 Velocidad, distancia y tiempo (1.1) · S16 Jerarquía de operaciones (1.3) |
| 2 | 1.4, 1.5, 2.1, 2.2 | S07 Potencias de 2 y de 10 (1.4) · S09 Raíz cuadrada (3.2) · S10 Plano cartesiano y gráficas (2.1) · S11 Función lineal (6.5) · S13 Ángulos y fracción de vuelta (2.5) · B04 Señal discreta e índice de muestra (2.1) |
| 3 | 2.3, 2.4, 2.5, 2.6 | S06 Valor absoluto (5.2) · S12 Media (2.3) · B01 Radianes y π (2.3) · B02 Seno y coseno (9.5) · B03 Senoide A·sen(2πft + φ) + C (2.3) · B13 Suma de senoides (2.6) |
| 4 | 3.1, 3.2, 3.3, 3.4 | S08 Notación científica (3.1) · B05 Exponentes negativos y fraccionarios (3.1) · B06 Logaritmo decimal (3.1) · B07 Decibelios (3.1) · B08 Aritmética de niveles en dB (3.3) · B12 RMS, pico y factor de cresta (3.2) |
| 5 | 3.5, 3.6, 4.1, 4.2 | B15 Funciones por tramos (3.5) · B16 Sumatorias y series (3.5) |
| 6 | 4.3, 4.4, 4.5, 4.6 | B09 log₂: octavas y cents (4.3) · B10 Escala logarítmica y media geométrica (4.3) · U05 DFT y FFT (4.4) · U06 Densidad espectral (4.5) · U07 Respuesta en frecuencia, parte 1 (4.6) |
| 7 | 5.1, 5.2, 5.3, 5.4 | S14 Binario y enteros con signo (5.3) · S15 Tasa de datos (5.1) · B18 Módulo y plegado (5.2) · B19 Interpolación lineal (5.4) · U03 Muestreo y Nyquist (5.2) · U04 Cuantificación y ruido (5.3) |
| 8 · Parcial | — | Simulacro paso a paso con los integradores de 1.1–5.4, sin pistas, y repaso de lo vencido |
| 9 | 5.5, 5.6, 6.1, 6.2 | Sin lecciones nuevas: integradores y repaso |
| 10 | 6.3, 6.4, 6.5, 6.6 | B11 Exponencial y constante de tiempo (6.6) · B20 Derivada como tasa de cambio (6.3) · U02 Ecuaciones en diferencias (6.6) |
| 11 | 7.1, 7.2, 7.3, 7.4 | B14 Identidades producto–suma (7.5) · U08 Modulación AM, anillo y FM (7.4) |
| 12 | 7.5, 7.6, 7.7 | U09 Funciones de Bessel, en tabla (7.6) |
| 13 | 8.1, 8.2, 8.3, 8.4 | U01 Complejos y fasores (9.2), con U07 parte 2 |
| 14 | 8.5–8.7, 9.1, 9.2 | Sin lecciones nuevas: integradores de la curva del compresor y del peine |
| 15 | 9.3–9.7 | B17 Progresión geométrica y realimentación (9.3) · U10 Convolución y respuesta al impulso (9.7) |
| 16 | — | Repaso final intercalado y controles sin nota |

**Resultado:** 45 lecciones antes del parcial y 9 después.

## El piloto (fase F2)

El piloto trae **P03, S03, B04, B06 y B07**: estas cinco ya tocan 47 de los 56 temas. Trae también los integradores de **2.1, 2.2 y 3.1**:

| Integrador | Situación del video | Habilidades de sus pasos |
|---|---|---|
| 2.1 | Una senoide de 100 Hz en una ventana de 20 ms, leída en segundos, en ciclos, en la gráfica y en muestras a 8000 Hz y a 48 000 Hz | P03, S01, S10, B04, S04, S02 |
| 2.2 | Una senoide de 250 Hz: período (4 ms), muestras por ciclo a 48 000 Hz (192), longitud de onda en el aire (1,372 m) y lo que pasa al duplicar la frecuencia | S03, P03, B04, S05, P01, S01 |
| 3.1 | Un tono que baja en escalones de media amplitud (−6,02 dB por escalón, −12,04 dB por dos), un medidor en −12 dBFS (amplitud 0,251) y 1 Pa en dB SPL (94 dB) | S02, B06, B07, B08, B05, S08, P05 |

## Encaje en las horas del curso

El método no suma carga: usa las ≈ 2 h semanales de prácticas en la plataforma y ≈ 1 h de autoevaluación que ya existen, en microsesiones de 15 a 20 min. Las semanas 3 y 4 son las más pesadas (6 lecciones cada una); la segunda sesión que confirma el dominio puede caer en la semana 5 o en la 8, que están livianas.

## Cómo se comprueba

- **Suite 1 (mapa):** 54 habilidades, prerrequisitos sin ciclos, cada habilidad con tema y cada tema con habilidad.
- **Suite 2 (secuencia):** toda habilidad se enseña después de sus prerrequisitos y antes de que un tema la pida como «aplica» o «domina»; el tope semanal se cumple.
- **Suite 15 (cobertura):** las 54 lecciones y los 56 integradores están previstos, y el regreso a Audio Digital es exacto (`#/tema` solo en 1.1–4.6, `#/practicas` en los 56, nunca `#/video`; relativo y en la misma pestaña).
