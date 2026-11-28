# Principles of the method

*Audio Math, Step by Step · Digital Audio · TSPM, Universidad de Caldas. A document for teachers, drawn from `METODO.md` §2 and from what the site’s code (`web/src`) actually does. The `#/metodo` page shows these same 12 principles.*

The method teaches the course’s maths in plain terms, without talking down. The unit of teaching is the **math skill**, not the audio topic: 54 skills, in the order of the 16 weeks, each with the same 10-screen template. Every step is checked.

## The 12 principles

### 1. The idea before the formula
We go from the concrete to the drawing and from the drawing to the symbol. The symbol comes last, already meaningful.
- **Basis:** Bruner and the Singapore method.
- **In the code:** screen 2 (animation) comes before screen 3 (the rule in words, then in symbols), and the formula is built from tiles only in practice (the `armar` step).

### 2. Animation builds the idea
It comes in short segments, one colour per quantity and nothing decorative.
- **Basis:** Mayer’s multimedia principles (segmenting, signalling, coherence).
- **In the code:** each scene has 6 segments (object, handling, drawing, rule, symbols, prediction) with subtitles always on; colours come from `COLOR_MAGNITUD` (amplitude and frequency blue, time and period orange, samples green, counts purple).

### 3. Sound opens and closes every lesson
The lesson starts with a question you hear and ends with a number you check by ear.
- **Basis:** The course’s identity: sound gives the arithmetic its meaning.
- **In the code:** screen 1 plays two sounds (A and B) with the C++ core copied from Digital Audio; screen 8 turns the student’s number into sound and compares it with the reference (`sonido/oido.ts`).

### 4. Predict before you see
Before a result is revealed there is a pause to predict, and the first prediction is revisited at the end.
- **Basis:** Self-explanation (Chi) and the generation effect.
- **In the code:** the screen 1 prediction is stored without grading; the scene’s last segment stops with a countdown; the worked example asks for a prediction of the last step; screen 9 revisits the prediction (`prediccionRetomada`).

### 5. Worked example first; then the scaffolding fades
Students move from watching to filling gaps (from the last step backwards), then to guided work and finally on their own.
- **Basis:** Worked-example effect (Sweller) and backward fading (Renkl and Atkinson).
- **In the code:** levels N0 Watch, N1 Complete, N2 Guided, N3 On your own and N4 Transfer (`motor_pasos/andamiaje.ts`). In N1 the last step is missing first, then the last two, and so on until all are.

### 6. Every step is practised and checked
A wrong step is caught where it happens, and rounding doesn’t cost you the following steps.
- **Basis:** Step-based tutoring (VanLehn, 2011).
- **In the code:** each step’s expected value is recomputed from the values the student wrote (carried error). The base tolerance is 0.5% relative, 0.05 dB in dB steps or 3 significant figures, plus what their rounding propagates. If rounding moves the result more than 3% away, the step is accepted with the note “keep three figures”.

### 7. Feedback is immediate and names the error
It has three parts: what happened, why it doesn’t work and what to do. It never gives the value away.
- **Basis:** Hattie and Timperley; “buggy rules” diagnosis (Brown and Burton).
- **In the code:** the catalogue in `motor_pasos/diagnostico.ts` (see `CATALOGO_ERRORES_EN.md`). If two errors explain the same value, no diagnosis is given. If none matches, there is a magnitude fallback or “Not yet”.

### 8. Master before moving on, measured per skill
A skill is mastered when it is solved without help, in two separate sessions.
- **Basis:** Mastery learning (Bloom) and knowledge tracing (Corbett and Anderson).
- **In the code:** four conditions (P(L) ≥ 0.85 with N3 and N4 evidence, two sessions at least 20 h apart, a clean streak of 3 and one correct answer in the mix). Details in `DOMINIO_EN.md`.

### 9. Spaced and interleaved review
Each session starts with a short review that mixes skills, and the student chooses which procedure to use.
- **Basis:** Spacing; interleaving (Rohrer and Taylor, 2007).
- **In the code:** the “Today” page builds a 3-to-6-problem review from due skills and their neighbours in the tree; in the mix, the student first picks the procedure from named tiles.

### 10. Just in time, with a cap
Each skill is taught in the week the course really needs it. Before that it only appears as an “idea”, and there is a weekly cap on new lessons.
- **Basis:** Cognitive load, and students who work and study remotely.
- **In the code:** 14 levelling lessons in week 1 and a cap of 6 new lessons per week from week 2. A skill from a future week shows as an “idea”. Details in `SECUENCIA_EN.md`.

### 11. Plain language for adults, with a calculator and rigour at the end
Short sentences and everyday metaphors, no cartoons. Each metaphor says where it stops working, and each lesson ends with the exact definition.
- **Basis:** The student profile: first-semester technical students with no maths course.
- **In the code:** suite 14 measures sentences (15 words or fewer, cap 20) and readability (Fernández-Huerta and Flesch ≥ 60), requires the “Where the metaphor breaks” box, and checks that no technical word appears before its definition. Details in `GUIA_DE_LENGUAJE_EN.md`.

### 12. Do, don’t choose
Students write numbers and expressions and handle graphs. They only choose when what they choose is a name.
- **Basis:** “Learning by doing”, the teacher’s preference.
- **In the code:** nearly every step is a box that reads numbers, expressions and units (no `eval`). Only `elegir` and `comprobar` steps offer options, and those options are names (positive or negative, metres or seconds).

## What these principles rule out

- Lessons with a different number of screens or in another order: a test enforces the template (suite 15).
- Hints that give the result away: only the third hint may contain the value (suite 8).
- An ambiguous diagnosis: if an answer matches two errors, neither is named (suite 7).
- The browser’s synthetic voice: version 1 has no narration, only subtitles.
- Graded components: the method is formative and doesn’t change the course plan (PIAA).

## Related documents

`SECUENCIA_EN.md` (what is taught each week), `PLANTILLA_LECCION_EN.md` (how a lesson is written), `GUIA_DE_LENGUAJE_EN.md` (tone and text rules), `DOMINIO_EN.md` (when a skill counts as mastered) and `CATALOGO_ERRORES_EN.md` (the errors the engine recognises, generated from the code).
