# Quantum Senior Engineer

[![Quantum One-Liner Sprint](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![Rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/lerrboyy/quantum-senior-engineer/rank.svg)](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![Reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/lerrboyy/quantum-senior-engineer/reward.svg)](https://make.fun/c/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

An entry for make.fun's **Quantum One-Liner Sprint**: a program that writes
exactly one funny line, spoken by a quantum computer, to `/output/entry.txt`.

## The line

> Our qubit held superposition for 0.3 seconds, then collapsed the moment the client joined the call — so we promoted it to senior engineer: it now only fails when someone important is watching.

192 characters. The qubit held superposition, collapsed the instant the client
joined, and got promoted for it — because it now only fails when someone
important is watching. Exactly like a senior engineer.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (no trailing newline). The line is a fixed string,
so every run produces byte-identical output. The program clears only the
contents of the output directory, never the directory itself, and refuses to
write anything outside the 1–280 character gate.
