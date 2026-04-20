# Prompt Template — Phase 3: VALIDATE

**Purpose:** write a validator that checks the design against concrete scenarios, *before* the runtime exists. If the design is sound, the validator passes against authored data alone.

**When to use:** after Phase 2 design is locked.

---

## How to use

1. Same conversation as Phase 2.
2. Paste the prompt below, supplying 10–20 concrete scenarios you want the finished system to handle correctly.
3. Run the validator. If it fails against the authored data, the design is wrong — go back to Phase 2.

---

## The prompt

```
Now write the VALIDATOR. Not the runtime — the validator.

The validator's job is to prove that our design is sound by running
against the authored data and the build output, without any UI. It
must fail loudly with a specific pointer whenever a claimed property
doesn't hold.

Here are the concrete scenarios the finished system must handle:

{{ PASTE 10-20 CONCRETE INPUT → EXPECTED OUTPUT PAIRS.

Example format:
  Scenario: "Main line Fried Liver"
  Input (moves):    e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7
  Expected output:  variation name contains "Fried Liver"
                    tier is "trap"
                    at least 1 documented next move

  Scenario: "Transposition equivalence"
  Input A (moves):  e4 e5 Nf3 Nc6 Bc4 Bc5
  Input B (moves):  e4 e5 Bc4 Nc6 Nf3 Bc5
  Expected output:  lookup(A) === lookup(B)
}}

Requirements for the validator:

1. It is a small script (Node preferred, or whatever matches the stack).
   It depends only on the libraries from the design's solved-problems
   inventory. No new dependencies.

2. It loads the authored data, runs the build logic, and asserts each
   scenario. Each failure must print:
   - The scenario name
   - The expected output
   - The actual output
   - Enough context to find the root cause

3. It additionally checks the INVARIANTS from Phase 1 as general
   properties, not scenario-specific. For each invariant, write a
   property-style check that runs over all authored entries.

4. It exits non-zero on any failure. Silence = success.

5. It is the acceptance test. Nothing ships until this passes.

Produce the validator code. This is the first code we write in this
project. It's justified because it's what tells us whether the design
is correct — before we commit to building the runtime.
```

---

## Expected output

A single script file. For the chess trainer this was `validate.js` — about 100 lines of Node that parsed the PGN, built the book table, and ran assertions.

## Exit criteria

- [ ] Validator exists as a single script
- [ ] It uses only the libraries named in the Phase 2 inventory
- [ ] Every Phase 1 invariant has a corresponding check in the validator
- [ ] Every scenario in the test list has an assertion
- [ ] Validator passes against authored data

## If the validator fails

**This is a feature, not a bug.** The validator exists to catch design flaws before they become implementation bugs. When it fails:

1. Read the assertion that failed
2. Decide: is this a bad scenario (revise Phase 1) or a bad design (revise Phase 2)?
3. Never "fix" the validator to make the design pass. That inverts the whole process.

## If Claude tries to implement the runtime in this phase

Reply: `Only the validator. The runtime comes after the validator passes.`

---

## The chess trainer validator

After one iteration, it exposed:
- Two chess-illegal moves in the PGN (moves the author thought were legal but chess.js rejected)
- The "Fried Liver" naming collision where the builder picked the wrong game's label as the position's variation name

Both were *design* problems caught before any runtime code existed. Total cost: about 10 minutes each. Compare to the vibe-code version where the equivalent bugs appeared at runtime, were debugged by adding console.log statements, and took hours per fix.

This phase is the biggest ROI step in the process.
