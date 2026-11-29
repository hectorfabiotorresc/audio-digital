# Mastery: when a skill counts as learned

*A document for teachers and tutors. Drawn from `METODO.md` §4.5–§4.7 and from what the code does: `web/src/modelo/estudiante.ts`, `web/src/motor_pasos/andamiaje.ts` and `web/src/modelo/hoy.ts`. Suite 12 tests every rule.*

## The four conditions

A skill is **mastered** when all four hold at once (`cumpleDominio`):

1. **Probability:** P(L) ≥ **0.85** (`UMBRAL`) in per-skill tracing, counting only evidence from levels N3 and N4.
2. **Two sessions:** that figure is reached in two sessions at least **20 h** apart (`SEPARACION_SESIONES_MS`).
3. **Clean streak:** the last **3** independent problems (N3 or N4) were solved correctly, with no hints and no repeated error code (`RACHA_DOMINIO`, `rachaLimpia`).
4. **Mix:** there is at least one correct answer in the interleaved mix on “Today”, where the student had to **choose** the procedure.

Screen 9 shows the progress: “B07: 1 of 2 sessions · streak 2 of 3. Come back in 20 h or more to confirm”.

## Per-skill tracing (BKT)

Each problem updates the probability that the skill is learned, with Corbett and Anderson’s model and weighted evidence (`bkt`). The parameters are Music Theory’s “construction” ones, because students write numbers and guessing is hard:

| Parameter | Value | Meaning |
|---|---|---|
| L0 | 0.1 | Initial probability |
| T | 0.1 | Learning per opportunity |
| G | 0.05 | Correct without knowing (guess) |
| S | 0.1 | Wrong while knowing (slip) |

**Weight of each piece of evidence** (`pesoEvidencia`, `pesoNivel`):

| Level | Name | Weight | Counts for condition 1? |
|---|---|---|---|
| N0 | Watch | 0 | No |
| N1 | Complete | 0 | No |
| N2 | Guided | 0.3 | No (raises P(L), not mastery P(L)) |
| N3 | On your own | 1 | Yes |
| N4 | Transfer | 1 | Yes |

Each hint used takes **0.25** off the weight of a correct answer (`PESO_PISTA`), as in Music Theory. “Show the step” counts the step as not achieved.

**Each step feeds its own skill.** The mV to V conversion inside a B07 problem gives evidence to P03 (`registrarPaso`), even though it doesn’t count as a P03 problem.

## Scaffolding: moving up and down

`siguienteNivel` looks only at the final streak at the current level:
- **Up** one level after **2 correct in a row** with no hints and no “Show the step”.
- **Down** one level after **2 failed problems in a row**, or if the last two repeat the same error code.
- From N0 you move to N1 after watching an example. N4 is the ceiling and N0 the floor.
- Practising at a lower level than the stored one doesn’t lower it: the lesson sets the level per screen (N1–N2 on 6, N3 on 7, N4 on 8).

**Collapsed steps.** Inside a larger procedure, a step from an already-mastered skill shows collapsed and only asks for the final value (`vistaProcedimiento`, field `colapsable`). That way B07 isn’t taught again in the 31 topics where it appears.

**Failing prerequisite.** If the same error with a prerequisite appears twice (for example E-MS, which points to S01), that prerequisite’s lesson is offered in a panel (`prerrequisitoQueFalla`). On closing it, the student returns to where they were.

## Number levels

Each procedure’s generator draws numbers at three levels. The model picks the level from P(L) (`nivelNumerosPara`): below 0.35, level 0 (round); below 0.7, level 1 (typical of the course); otherwise, level 2 (real-world).

## Presumed: “Already know it?” and the diagnostic

Getting all three screen 0 problems right, or passing a skill in the entry diagnostic, makes it **presumed** (`registrarDiagnostico`): it counts as the first mastery session and P(L) rises to the threshold. It is confirmed by a clean independent success (N3 or N4, no hints) **in another session, 20 h or more later**. An independent failure cancels it.

## Spaced review and losing mastery

- **Schedule:** simplified FSRS (`repasar`), the same as in Music Theory. The first review comes **2 days** after mastering (`PRIMER_REPASO_DIAS`). A review is rated 1 if failed, 2 if correct with hints and 3 if correct and clean.
- **It can be lost:** unlike Music Theory, here **2 failures in a row in review** (`FALLOS_PARA_PERDER`) send the skill back to “to review” (`perderDominio`). Sessions and streak are cleared, and mastery P(L) is capped at 0.6: all four conditions must be met again.
- **“Today”:** opens each session with a **3-to-6-problem** review (`REPASO_MIN`, `REPASO_MAX`; about 4 to 8 minutes) mixing due or lost skills with their neighbours in the tree. In the mix, the student first picks the procedure. Then comes the recommended lesson, with a cap of 6 new lessons per week (14 in the levelling week).

## The weak step

A second tracing, **by step type**, groups evidence into six categories: writing down the data with units, converting units, building or rearranging the formula, substituting the numbers, calculating, and estimating and checking (`CATEGORIA_DE_TIPO`). The weak step is the category with the lowest P(L) among those with at least 3 attempts and below the threshold (`categoriaDebil`). That lets the dashboard say: “your weak step is converting units”.

## States the student sees

| State | When |
|---|---|
| idea | The skill belongs to a future week |
| locked | Its prerequisites aren’t ready |
| available | Its prerequisites are ready |
| in progress | It already has attempts |
| presumed | Passed on screen 0 or in the diagnostic, still to be confirmed |
| mastered | All four conditions hold |
| to review | Review is due, or it was lost after 2 review failures |

A prerequisite counts as ready if it is mastered, presumed, to review, or has P(L) ≥ 0.85.

## What mastery is not

- It isn’t a grade: the method is formative and doesn’t change the course plan (PIAA).
- It isn’t earned by watching: N0 and N1 don’t count, and N2 counts little.
- It isn’t forever: it is lost after 2 failures in a row in review.
