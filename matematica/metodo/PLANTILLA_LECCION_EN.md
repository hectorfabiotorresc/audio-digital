# The lesson template

*A document for whoever writes lessons and chain problems, drawn from `METODO.md` §3, §4 and §7.4, from `web/src/tipos.ts` and from what the suites test. The model lesson is B07 (`web/src/contenido/ejemplo_contrato.ts` and `muestra_b07.ts`).*

## 1. The 10 screens

Every lesson has the same screens, in the same order (`PANTALLAS` in `tipos.ts`; route `#/habilidad/<id>/<n>`). Suite 15 enforces it.

| # | Screen (`PANTALLAS`) | What the student sees | Where it comes from |
|---|---|---|---|
| 0 | Already know it? (`ya_lo_sabes`) | Three problems with no hints. With all three right, the skill becomes “presumed” and jumps to the wrap-up. | Procedures (the fixed ones METODO.md asks for, if any) |
| 1 | The sound question (`pregunta_sonido`) | Two sounds, A and B, and a question; the prediction is stored ungraded. | `leccion.pregunta`, `sonidoAB`, `opcionesPrediccion` |
| 2 | Animation (`animacion`) | First the student **plays** with an object; then **watches** 6 segments with subtitles and a pause to predict. 60–120 s. | `leccion.escena` (from `ESCENA_DE_HABILIDAD`), `leccion.juego` |
| 3 | The idea in words (`idea`) | The rule in one sentence, then in coloured symbols, the anchors and “Where the metaphor breaks”. | `reglaPalabras`, `reglaSimbolos`, `reglaVoz`, `anclas`, `seRompe` |
| 4 | The step-by-step procedure (`procedimiento`) | The 7-step master recipe and the skill’s step card. | `procedimientos[0].pasos` |
| 5 | Worked example (`ejemplo_resuelto`, N0) | The steps one by one with the video’s numbers; “why this step?” and a prediction of the last one. | `procedimientos[0].video`, `resuelto`, `porQue` |
| 6 | Fill in the steps (`pasos_huecos`, N1–N2) | New numbers; the last step is missing, then the last two… Then guided work and “Spot the mistake”. | `generar`, `errores` |
| 7 | On your own (`practica_sola`, N3) | Only the statement: build the formula from tiles, choose the order and write each value. | The `armar` step (or the one built from `reglaSimbolos`) |
| 8 | Connect to real sound (`sonido_real`, N4) | An audio problem; the student’s number becomes sound. Links to Digital Audio. | `oido`, `temas` |
| 9 | Wrap-up and mastery (`cierre`) | “What I learned”, “This is NOT / This IS”, the revisited prediction, the mastery status, “My sheet” and “My code”. | `loQueAprendi`, `noEsSiEs`, `prediccionRetomada`, `definicion` |

Rough length: 8–10 min for primary-level skills, 10–15 for lower secondary, 15–20 for upper secondary and 20–25 for university level.

## 2. The master recipe

It is the common skeleton (`RECETA_MADRE`): 1 What is asked? · 2 Data with units · 3 Rule (and rearranging) · 4 Anchor: estimate first · 5 Substitute, in brackets · 6 Compute, writing each partial · 7 Check. Each step of a skill says which one it belongs to (`receta`). Steps may be merged or left out: no fixed number of steps is forced.

**Step types** (`tipo`): `datos`, `convertir` (requires its unit via `exigeUnidad`), `despejar`, `sustituir` (requires the statement’s numbers via `debeContener`), `operar`, `redondear`, `ancla` (an estimate, 25% tolerance), `marcar` (on a graph), `celda` (in a table), `armar` (the formula from tiles), `elegir` and `comprobar` (the only ones with options, and their options are names).

## 3. How a step is written

Each numeric step declares:
- a unique `id`, a `etiqueta` (label, ES/EN), the box’s `unidad` and `depende` (the earlier steps it uses; it defines the valid orders in N3);
- the `habilidad` it gives evidence to (by default, the lesson’s: the mV → V conversion inside B07 counts for P03) and, if useful, `colapsable` (the skill that collapses it once mastered);
- `esperado(d, p)`, computed from the student’s earlier values `p` (carried error);
- `resuelto(d, p)`: the worked-example text, showing its value and that of every step it depends on (suite 3);
- **exactly 3 hints**, in this order: the idea (with the metaphor), the rule with gaps, and the numbers filled in without the result. Only the third may contain the value, in either language (suite 8);
- `errores`: each with a catalogue code (`motor_pasos/diagnostico.ts`) and a function computing **the value of someone who makes that error**. If the code isn’t in the catalogue, the error brings its own what, why and what-to-do in both languages.

**Tolerances** (`motor_pasos/tolerancia.ts`): 0.5% relative, 0.05 dB in dB steps or 3 significant figures (the widest wins); 25% in an “anchor” step. What the student’s rounding propagates is added on top. If accumulated rounding moves the result more than 3% away, the step is accepted with the note “keep three figures”.

## 4. A procedure

Each lesson brings 2 to 4 procedures covering the skill’s description in the map. Each has:
- `generar(azar, nivel)`: a reproducible seeded draw, at three number levels: **0** round (the anchors: ×2, ×10, 1000 Hz), **1** typical of the course (440 Hz, 48,000 Hz) and **2** real-world (decimals, 3 figures). The model picks the level from P(L): below 0.35 → 0; below 0.7 → 1; otherwise 2.
- Data that **always tell apart** the correct value and each error’s value: more than 3 tolerances between every pair (suite 7). If a draw fails, it is redrawn.
- `enunciado(d)` in Spanish and English, set in audio, writing **the full data** (never “0.063” for 0.0625; suite 3).
- `final(d, f)`: the triple reference against the copied C++ core, when the core has the formula (`periodo`, `amplitud_a_db`, `muestras_por_ciclo`, `presion_a_dbspl`…). Without the core, the TypeScript formula is checked with numpy and scipy.
- `video`: the data from the Digital Audio video’s example. Suite 10 requires them to be in the script rows of a topic that uses the skill.
- `oido`: the ear test (builders in `sonido/oido.ts`: `oidoNivel`, `oidoFrecuencia`, `oidoPeriodo`, `oidoRetardo`, `oidoMuestras`, `oidoDuracion`).

## 5. The lesson’s text

All visible text is `T(es, en)`; numbers go through `D()` or `numTexto` (8000 with no separator, 48 000 / 48,000, decimal comma in Spanish and point in English, typographic minus −). The tone rules are in `GUIA_DE_LENGUAJE_EN.md`. In short: sentences of 15 words or fewer (cap 20), metaphors from everyday objects and the studio with their “where it breaks”, no technical word before its definition, no baby talk.

## 6. How it is registered

- **Lesson:** a file `web/src/contenido/habilidades/<ID>.ts` exporting `export const <ID>: Habilidad`. It registers itself.
- **Chain problem:** a file `web/src/contenido/temas/<n>_<k>.ts` exporting `export const TEMA_<n>_<k>: TemaIntegrador`, with `tema`, `semana`, `titulo`, `contexto` (the video’s situation in one or two sentences), `procedimiento` (each step with its `habilidad`) and `enlaces` (those of `enlacesAD(tema)`, the return to Digital Audio: `#/tema/<id>` only for 1.1–4.6 and `#/practicas/<id>` for all 56, never `#/video/<id>`; inside the site they are relative, `../?lang=<language>#/…`). No other files may live in `contenido/temas`.

Once registered, the lesson is tested on its own: suites 3 and 5–9 walk its procedures; suite 10, its video; suite 14, its language; suite 15, its template.

## 7. Checklist before handing in

1. `npx tsc -p .` with no errors.
2. `npx vitest run pruebas/03 pruebas/05 pruebas/06 pruebas/07 pruebas/08 pruebas/09 pruebas/10 pruebas/14 pruebas/15` all green.
3. For every typical error, its value is told apart from the correct one in at least 200 seeds per level.
4. A student who rounds to 3 figures and carries on with their own values is accepted at every step (suite 6).
5. Most simulated errors from METODO.md §4.3 are recognised by a code (pilot target: 70% or more), with zero false diagnoses.
6. `node herramientas/catalogo_errores.mjs` to regenerate the catalogue and `node herramientas/plataforma_intacta.mjs` (“Plataforma intacta”).
