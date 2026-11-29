# Language guide

*For whoever writes lessons, chain problems, hints and messages. Drawn from `METODO.md` §2.11, §4.4 and §7.5, and from what suite 14 measures (`web/pruebas/14_idioma.test.ts` and `14_lenguaje.test.ts`).*

## The tone: plain, without talking down

The student is an adult: a first-semester technical student who works and studies remotely, often on a phone, with no maths course. “As if for children” means **clear and concrete**, not childish.

- **Yes:** short sentences, everyday and studio objects (a staircase, a string of beads, a building with floors, a swing, a meter, a mixing desk), action verbs (“divide”, “count the floors”, “multiply”), the calculation written out with its numbers.
- **No:** baby talk or cute diminutives (in Spanish «numerito», «ondita», «rayitas», «pedacito», «golpecitos»: suite 14 searches the whole pilot text for them), empty cheering (“Great job, champ!”), “easy” or “simple” (if it isn’t easy for them, they feel slow), cartoons, long rhetorical questions.
- **Rigour at the end:** every lesson closes with the exact definition (`definicion`). The metaphor prepares; the definition rules.

## Metaphors with their limit

Every metaphor says **where it breaks** (the “Where the metaphor breaks” box, field `seRompe`; suite 14 requires at least one per lesson). It is required **per metaphor**, not only per lesson: if the scene uses an object (B04’s necklace, S03’s swing), its limit goes in the box (“necklace beads have size; a sample is an instant”). Examples from B07:

- One step is 6.02 dB, not 6.
- 0 dB is not silence: it means “equal to the reference”.
- +6 dB is not “twice as loud” to the ear.

## Sentences and readability

| Rule | Value | Who measures it |
|---|---|---|
| Words per sentence | 15 or fewer; cap 20 | Suite 14: none above 20 and at least 90% with 15 or fewer |
| Readability in Spanish | Fernández-Huerta ≥ 60 | Suite 14, on each lesson’s prose |
| Readability in English | Flesch ≥ 60 | Suite 14 |
| Languages | All visible text is `T(es, en)`, none empty or untranslated | Suite 14 |
| One language per page | No Spanish left in English and vice versa | Suite 14 |

A sentence is split at “.”, “!”, “?”, “…” and at the label separators “·”, “:” and “;”.

## Spanish and English: adapt, don’t translate

Metaphors are **adapted** into English. The *noria* is a Ferris wheel; *los pisos de ×10* are ×10 floors; *guarda tres cifras* is “keep three figures”. Write the English an audio teacher would say in English, not a copy of the Spanish.

## Numbers

| Case | Spanish | English |
|---|---|---|
| Four digits | 8000 | 8000 |
| Five or more | 48 000 | 48,000 |
| Decimals | 0,25 | 0.25 |
| Minus sign | −6,02 | −6.02 |

Write them with `D((x, idioma) => …)`, `numTexto(v, dec, idioma)` or `useIdioma().n(v, dec)`. A problem statement writes **the full data**: 0.0625, not “0.063” (students calculate with what they see).

## Feedback and hints

- **Three-part error message:** what happened, why it doesn’t work, what to do. Never the expected value. Example (E-DB10): “You used 10. · 10 is for power; here you compare wave heights. · Use 20.”
- **Three hints per step, in this order:** the idea with the metaphor (“Are you comparing wave heights or energies?”), the rule with gaps (“L = □·log₁₀(ratio)”) and the numbers filled in without the result (“20 × log₁₀(80) = ?”). Only the third may contain the value (suite 8).
- **The echo:** before checking, the box says how it read the entry (“I read: 0.004 s”). A format problem doesn’t use up an attempt.

## No technical word before its definition

A technical word is a word from the maths the method teaches. It may be used in a lesson only if:

1. an **earlier** skill in the sequence teaches it (for example, “logarithm” in B07, because B06 comes first); or
2. it is the lesson’s **own** word and appears in the animation (screen 2) or later; or
3. the **lesson’s glossary** says on which screen the lesson defines it, and it doesn’t appear before.

Screen 0 (“Already know it?”) is left out: it is the test for those who already know. The audio vocabulary the course already uses (frequency, amplitude, sample, period, sine wave) doesn’t count as technical.

### List of technical words

| Word | Skill | Forms recognised |
|---|---|---|
| numerator | P01 | numerator, denominator |
| prefix | P03 | prefix, prefixes |
| GCD | P06 | GCD |
| dimensional analysis | S01 | dimensional analysis |
| proportion | S02 | proportion, proportional, rule of three |
| reciprocal | S03 | reciprocal |
| rearrange | S04 | rearrange, rearranging |
| absolute value | S06 | absolute value |
| exponent | S07 | exponent, exponents |
| scientific notation | S08 | scientific notation |
| square root | S09 | square root |
| linear function | S11 | linear function |
| radian | B01 | radian, radians |
| sample index | B04 | sample index |
| logarithm | B06 | logarithm, log |
| decibel | B07 | decibel, dB |
| dBFS | B07 | dBFS |
| cents | B09 | cents |
| geometric mean | B10 | geometric mean |
| time constant | B11 | time constant |
| crest factor | B12 | crest factor |
| summation | B16 | summation, Σ |
| geometric progression | B17 | geometric progression |
| modulo | B18 | modulo |
| interpolation | B19 | interpolation |
| derivative | B20 | derivative |
| phasor | U01 | phasor |
| Nyquist | U03 | Nyquist |
| quantization | U04 | quantization, quantisation |
| FFT | U05 | FFT, DFT |
| convolution | U10 | convolution |

### Each lesson’s minimal glossary

It lives in `web/pruebas/14_lenguaje.test.ts` (`GLOSARIO`): word → screen where the lesson defines it. The test checks that the word really appears on that screen. The pilot lessons:

| Lesson | Glossary |
|---|---|
| P03 | prefix → 2 |
| S03 | reciprocal → 2 |
| B04 | sample index → 6 · interpolation → 9 (“Go deeper”: “that is linear interpolation (B19)”) |
| B06 | logarithm → 2 · decibel → 9 (wrap-up: “the logarithm becomes decibels: L = 20·log₁₀(A₂/A₁)”) |
| B07 | decibel → 2 · dBFS → 2 |

A new lesson without a glossary follows the default rule: its own word from screen 2 on; words of later skills, nowhere.

## Audio vocabulary from later topics

Audio words that the course introduces in a later topic are not used before their week, neither in a lesson’s visible text nor in a chain problem. A procedure that needs them declares its week (`Procedimiento.semana`) and does not show up earlier in “Already know it?”, the “Today” mix or the Cloze bank (S03’s comb is from week 14). Suite 14 checks it (`14_lenguaje.test.ts`, `AUDIO_POSTERIOR`).

| Word | Topic | Week |
|---|---|---|
| beating (batimiento) | 2.6 | 3 |
| fundamental | 4.1 | 5 |
| PCM | 5.1 | 7 |
| band-limited (banda limitada) | 5.6 | 9 |
| converter (conversor) | 5.1 | 7 |
| envelope (envolvente) | 6.5 | 10 |
| notch (muesca) | 8.1 | 13 |
| comb (peine) | 9.2 | 14 |
| echo train (tren de ecos) | 9.3 | 15 |
| flanger | 9.6 | 15 |

Until then, say the concrete thing: “uncompressed audio” (not PCM), “a sound’s attack (the time it takes to reach its peak)” (not envelope), “a delayed copy” (not an echo, below 30–50 ms). And a course word keeps one meaning: in Spanish **altura** is pitch (as in Digital Audio) and the size of the wave is **amplitud**; **potencia** is energy, and for exponents you say “raise”; a **step** is B07’s ×2 (6 dB) and a **jump** is the ×1000 of prefixes (P03); in a sequence (P08) each rung is a **step up** (*subida*). In English, Spanish «la cuenta» is *the calculation* (or *the expression*), never *the sum*: *sum* only means an addition. In week 6 each object keeps its meaning: the **slot** (of the pigeonholes) is an FFT bin (U05, 4.4); the **drawer** is an analyser’s octave band (B10, 4.3); the **bucket** collects a band’s rain, its power (U06, 4.5); the **colander** is the filter (U07, 4.6). And the symbols: **f₀** is the fundamental (P06, P08, B16, 4.1); **f_c** is a band-pass filter’s centre or a low-pass or high-pass filter’s cutoff, as in the videos. Spanish «comparar por veces» is *compare ratios* (never *by times*).

In week 7 each object keeps its meaning too: the **closed necklace** of B18 and U03 is a ring of frequencies (one turn is fs); laid flat at its half it folds at fs/2, **the fold**: 0 to fs/2 is the upper strand and fs/2 to fs the lower one, and each bead on the lower strand **lines up with** its alias (never “over” or “above”, and no “mirror”). It is not B04’s sample necklace: in B19 two neighbouring beads (samples) are joined by a **taut thread** and the **loose bead** slides along it. S14’s **code ruler** (one mark per code, from −2^(N−1) to 2^(N−1) − 1) is the same grid as U04’s **tape measure**, labelled in sample values (each mark is code × q): its marks run from −1 to 1 − q, and 1 itself has no mark. q is **the gap between two neighbouring levels**: the 5.1 and 5.3 videos call it Δ or “step”, but here the step is still B07’s ×2 of dB. S14’s **switches** are the bits, and S15’s **data train** carries one sample per car, one bit per seat and one channel per track. “Oversampling” (5.6, week 9) only appears in “Go deeper”, which may announce later topics. In English, write “1 MB” (never “a MB”), and in this course 1 MB = 1,000,000 B.

From week 9 to week 11 as well: B11’s **glass** fills from a tank through a thin tube; in each τ what is missing shrinks to 36.8% of what was missing, and in English the filled share is *the part filled* (never *what has arrived*). In B20 the glass that **someone rocks** gives the wave, and the line touching the curve is the **ruler** (in Spanish *varilla*, because «regla» is kept for the rule in words). U02’s **tape echo** has one head that records, another that reads D slots later and the return **knob g**; τ is the delay in the comb and the time constant in the follower, and e[n] is the envelope, not the number e: the lesson and chain problem 6.6 say so. In B14 and U08 each pure tone is an **analyser arrow** (its place is the frequency, its length the amplitude); in U01 the turning arrow will be the phasor. Every modulation creates **sidebands** f_m away from the carrier: with f_m under about 20 Hz they sit so close that you hear a swing (vibrato or tremolo), and above that they spread out and you hear them. The FM index is β (as in the 7.6 video). In week 9 «salto» is still the ×1000 of the prefixes: in Spanish an oscillator’s move through its table is the **avance**. The click threshold is the same in B20 and in 6.3: under 1 ms.

From week 12 to week 15 as well: the **Bessel table** of U09 and chain problem 7.6 is read like a **size chart** (the row is β, the column is sideband k; the cell sits in one row and one column). A negative cell is a **flipped arrow**: that sideband comes out **in antiphase** (180° shifted, as in B13) and its length is |J_k|. In U01 the arrows are **painted on a spinning record** on a turntable (a real turntable spins clockwise; these arrows spin anticlockwise, the way angles are measured); the shadow on the wall is the sine wave and the spinning arrow is the **phasor**. Two arrows add **tip to tail** (one's tail on the other's tip): in Spanish «detrás» is not used for adding, because «atrás» is the delay (a copy «90° behind»). j marks the vertical, but it is a number with j·j = −1. The angle comes from the **tan⁻¹** key with b ÷ a, and if a is negative you add 180° when b > 0 and subtract it when b < 0. **H** is the response's arrow (U01, part 2 of U07 and 8.1); its level in dB is called **L**, and the text warns that the video calls those dB H(f) (in part 1 of U07, week 6, H is still the level in dB). In B17 U02’s **tape echo** comes back with its **return knob g**, plus a **dB meter**: each pass of the tape is a repeat; N counts passes (not the FFT’s N) and a is the hit’s amplitude. In U10 the impulse response is an **ink stamp**: each sample of h is a **mark**, each hit of x leaves a **print** moved to its **position** (never *slot*), and the prints that overlap in a **column** add up. U10 doesn’t use «casilla»: in Spanish it stays for the FFT bin (U05) and the Bessel table’s cell. A copy 1 or 2 samples late is still called an echo only with its “where it breaks” (a real echo comes thousands of samples later). In hints, «·» is only multiplication: two calculations in a row are separated with «;» or with “versus”.

In the week 14 and 15 chain problems (8.5 to 9.7) as well: the problem names every letter its hints and messages use (T, R, L, G, f₁, f₂, D), even when the video doesn’t write it. 8.5’s gate is a **gate** (in Spanish «puerta (o compuerta)», as in B15 and S11); a compressor **pumps** when the mix’s volume rises and falls with each low hit, and the text says so before using the word. Dividing by ∞ is not written: say “as R grows without end, 12 ÷ R gets closer to 0”. P05’s building is “the building where 0 dBFS is the roof” (never *the meter’s building of basements*). S16’s scale doesn’t weigh in order: identical cases are counted together (cases × kg) and the loose stand is added last. A comb notch **turns the tone down** (with g = 0.5, to 0.5, −6.02 dB): only with g = 1 does it silence it. What grows evenly with frequency grows **in a straight line** (the linear phase of 9.1’s delay). A room’s response is the **stamp** (h); the **print** is what each hit leaves. In the chorus, what travels 2π·Δτ per turn is the wheel’s **cabin**; the delay changes as fast as it does only when crossing the centre. B11’s glass in English is always *the part filled*, never *what has arrived*. A criterion’s “what happened” message names what was chosen (“You said…”).

## Text checklist

1. Does every sentence have 15 words or fewer?
2. Is there a concrete object before the symbol?
3. Does every metaphor (every object in the scene) say where it breaks?
4. Do technical words arrive after their definition?
5. Is the English adapted, with its own numbers (decimal point, 48,000)?
6. Does no error message or hint (except the third) contain the expected value?
7. Is there any audio word from a later topic, or a diminutive?
