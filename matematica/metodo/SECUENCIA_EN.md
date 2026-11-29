# The sequence: 54 lessons in 16 weeks

*A document for teachers, drawn from `METODO.md` §5 and from `web/src/contenido/mapa.ts` (`SECUENCIA`, `DOMINA`, `usoEnTema`, caps). Suites 1 and 2 check that the code and this order agree.*

## The rules

1. **One lesson = one skill.** There are 54, in five trunks: time and frequency; powers, logarithms and decibels; circle, sine and sums; summations; exponentials and time constants.
2. **Just in time.** Each skill is taught in the week the course really needs it. Before that week it only shows up as an **idea**: a one-minute card, with a calculator and anchors.
3. **With a cap.** Week 1 is for levelling: its 14 lessons can be started with no cap, because the diagnostic lets students skip what they already know. From week 2 there are at most **6 new lessons per week** (`TOPE_LECCIONES_SEMANA = 6`, `TOPE_NUEVAS_POR_SEMANA = 6`).
4. **Prerequisites first.** Every skill is taught after its prerequisites (suite 2). U07 is taught in two parts: part 1 in week 6 (−3 dB, Q = f₀/B, dB/oct) and part 2 in week 13, with U01 (biquads and H(e^jω)).
5. **Use in each topic.** Each skill has a use in every Digital Audio topic where it appears:
   - **idea**, if the skill is taught after the topic’s week;
   - **masters** (*domina*), if the topic’s central calculation depends on it (the `DOMINA` table, which the teacher reviews in phase 0);
   - **applies** (*aplica*), otherwise: the student carries out the procedure with help.
   There are 375 topic–skill links.
6. **Home topic.** The first topic (by week) where the skill “masters”, or where it “applies” if it masters nowhere. The lesson’s worked example uses the numbers from that topic’s video (B07 → 3.1). Suite 10 checks this.
7. **Chain problems.** Each of the 56 topics has its bridge page (`#/tema/<id>`) with a chain problem using its video’s numbers. Each step declares its skill, and steps of already-mastered skills collapse.

## Week by week

| Week | Digital Audio topics | New lessons (home topic) |
|---|---|---|
| 1 · Levelling | 1.1, 1.2, 1.3 | P01 Fractions (4.2) · P02 Decimals (1.1) · P03 Prefixes m, µ, k, M (1.4) · P04 Percentages (1.3) · P05 Negatives and the number line (3.3) · P06 Multiples and GCD (1.5) · P07 Area and volume of a box (1.3) · P08 Sequences (4.1) · S01 Units and dimensional analysis (2.1) · S02 Ratios and the rule of three (3.1) · S03 Reciprocals: period and tempo (1.1) · S04 Rearranging (1.1) · S05 Speed, distance and time (1.1) · S16 Order of operations (1.3) |
| 2 | 1.4, 1.5, 2.1, 2.2 | S07 Powers of 2 and 10 (1.4) · S09 Square root (3.2) · S10 Cartesian plane and graphs (2.1) · S11 Linear functions (6.5) · S13 Angles and fractions of a turn (2.5) · B04 Discrete signals and the sample index (2.1) |
| 3 | 2.3, 2.4, 2.5, 2.6 | S06 Absolute value (5.2) · S12 Mean (2.3) · B01 Radians and π (2.3) · B02 Sine and cosine (9.5) · B03 Sinusoid A·sin(2πft + φ) + C (2.3) · B13 Adding sinusoids (2.6) |
| 4 | 3.1, 3.2, 3.3, 3.4 | S08 Scientific notation (3.1) · B05 Negative and fractional exponents (3.1) · B06 Base-10 logarithm (3.1) · B07 Decibels (3.1) · B08 dB level arithmetic (3.3) · B12 RMS, peak and crest factor (3.2) |
| 5 | 3.5, 3.6, 4.1, 4.2 | B15 Piecewise functions (3.5) · B16 Summations and series (3.5) |
| 6 | 4.3, 4.4, 4.5, 4.6 | B09 log₂: octaves and cents (4.3) · B10 Log scales and the geometric mean (4.3) · U05 DFT and FFT (4.4) · U06 Spectral density (4.5) · U07 Frequency response, part 1 (4.6) |
| 7 | 5.1, 5.2, 5.3, 5.4 | S14 Binary and signed integers (5.3) · S15 Data rate (5.1) · B18 Modulo and folding (5.2) · B19 Linear interpolation (5.4) · U03 Sampling and Nyquist (5.2) · U04 Quantization and noise (5.3) |
| 8 · Midterm | — | Step-by-step mock exam with the chain problems of 1.1–5.4, no hints, plus review of what is due |
| 9 | 5.5, 5.6, 6.1, 6.2 | No new lessons: chain problems and review |
| 10 | 6.3, 6.4, 6.5, 6.6 | B11 Exponentials and time constants (6.6) · B20 The derivative as a rate of change (6.3) · U02 Difference equations (6.6) |
| 11 | 7.1, 7.2, 7.3, 7.4 | B14 Product-to-sum identities (7.5) · U08 AM, ring and FM modulation (7.4) |
| 12 | 7.5, 7.6, 7.7 | U09 Bessel functions, from a table (7.6) |
| 13 | 8.1, 8.2, 8.3, 8.4 | U01 Complex numbers and phasors (9.2), with U07 part 2 |
| 14 | 8.5–8.7, 9.1, 9.2 | No new lessons: chain problems on the compressor curve and the comb filter |
| 15 | 9.3–9.7 | B17 Geometric progressions and feedback (9.3) · U10 Convolution and impulse response (9.7) |
| 16 | — | Final interleaved review and ungraded checks |

**Result:** 45 lessons before the midterm and 9 after.

## The pilot (phase F2)

The pilot brings **P03, S03, B04, B06 and B07**: these five already reach 47 of the 56 topics. It also brings the chain problems for **2.1, 2.2 and 3.1**:

| Chain problem | The video’s situation | Skills of its steps |
|---|---|---|
| 2.1 | A 100 Hz sine wave in a 20 ms window, read in seconds, in cycles, on the graph and in samples at 8000 Hz and 48,000 Hz | P03, S01, S10, B04, S04, S02 |
| 2.2 | A 250 Hz sine wave: period (4 ms), samples per cycle at 48,000 Hz (192), wavelength in air (1.372 m) and what happens when the frequency doubles | S03, P03, B04, S05, P01, S01 |
| 3.1 | A tone dropping in half-amplitude steps (−6.02 dB per step, −12.04 dB for two), a meter at −12 dBFS (amplitude 0.251) and 1 Pa in dB SPL (94 dB) | S02, B06, B07, B08, B05, S08, P05 |

## Fitting into course hours

The method adds no workload: it uses the ≈ 2 h a week of platform practice and ≈ 1 h of self-assessment that already exist, in 15-to-20-minute micro-sessions. Weeks 3 and 4 are the heaviest (6 lessons each); the second session that confirms mastery can fall in week 5 or week 8, which are light.

## How it is checked

- **Suite 1 (map):** 54 skills, prerequisites without cycles, every skill with a topic and every topic with a skill.
- **Suite 2 (sequence):** every skill is taught after its prerequisites and before a topic asks for it as “applies” or “masters”; the weekly cap holds.
- **Suite 15 (coverage):** the 54 lessons and 56 chain problems are planned, and the return to Digital Audio is exact (`#/tema` only for 1.1–4.6, `#/practicas` for all 56, never `#/video`; relative and in the same tab).
