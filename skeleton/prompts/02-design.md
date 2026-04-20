# Prompt Template — Phase 2: DESIGN

**Purpose:** pick a data model and architecture that make the Phase 1 invariants trivially true, and identify every solved problem so it doesn't get re-solved.

**When to use:** after Phase 1 is complete and the clarifying questions have been answered.

---

## How to use

1. Start in the same conversation as Phase 1 (Claude has the frame document in context).
2. Paste the prompt below. Answer any questions Claude asks back.
3. Do NOT accept an implementation. If Claude returns code, reject it.

---

## The prompt

```
Good. Now DESIGN the solution based on the frame we just established
and my answers to your clarifying questions:

{{ PASTE ANSWERS TO THE CLARIFYING QUESTIONS HERE }}

Produce a design document in this exact structure. No code. No
pseudocode. Prose and data structures only.

1. CENTRAL DATA MODEL
   State the single data structure around which the system is organised.
   For each invariant from Phase 1, explain how this data model makes
   that invariant trivially true (i.e. the invariant cannot be violated
   without violating the data model).

   If you cannot trace every invariant to the data model, the data
   model is wrong. Pick a different one.

2. THREE-LAYER ARCHITECTURE
   Specify the three layers explicitly:

   (a) AUTHORING layer: what a human edits, in what standard format
   (b) BUILD layer: the small script that validates + transforms
       authoring artifacts into runtime artifacts
   (c) RUNTIME layer: the application itself, consuming only
       build outputs

   For each layer, name: input, output, and responsibility.

3. SOLVED-PROBLEMS INVENTORY
   Enumerate every solved problem in this system and name the library
   that solves it. "Parsing JSON" is solved — name the library. "Chess
   move legality" is solved — name the library. If you find yourself
   wanting to write custom code for a category, check first whether a
   library exists. For each library, state:

   - What problem it solves
   - Why you picked it (maturity, license, bundle size)
   - Which invariant it enforces

4. CUSTOM CODE INVENTORY
   List only the code you genuinely have to write. For each item:
   - What it does
   - What input it consumes (naming the format)
   - What output it produces (naming the format)
   - Estimated size (10 lines, 100 lines, 500 lines)

   If any custom item is over 200 lines, ask whether a library could
   replace it.

5. FAILURE MODES
   For each layer, name the way things most plausibly go wrong, and
   where that failure becomes visible. Failures should become visible
   as early as possible (authoring > build > runtime).

End with: "Design complete. Should I proceed to Phase 3 (write the
validator)?"
```

---

## Expected output

A design document with five sections, all prose and data structures. No code blocks longer than a data-shape declaration (like a JSON example of the central data model).

## Exit criteria

- [ ] Every invariant from Phase 1 is traced to a property of the data model
- [ ] The three layers are cleanly separated (a human can name "what does the authoring layer produce" in one sentence)
- [ ] Every category of solved problem has a named library, not custom code
- [ ] No custom code item exceeds 200 lines without justification
- [ ] Failure modes are described per layer, with the earliest-possible detection point named

## If Claude returns code

Reply: `No code yet. Return only the design document with the five sections.`

## If the design doesn't tie invariants to the data model

Reply: `Invariant N is not traced to the data model. Either change the data model so this invariant is structurally enforced, or explain why it must be enforced by code.`

## If Claude writes custom parsers, validators, or engines

Reply: `You proposed writing custom code for X. Before accepting this, list the three most popular libraries that solve this problem and justify why they don't fit.`

---

## Example from the chess trainer project

**Central data model:** a flat dictionary keyed by canonical chess position (stripped FEN). Each entry holds the variation name, tier, and list of documented next moves.

**Why it makes the invariant trivially true:** because recognition is a hash-table lookup on position, and two move sequences producing the same position map to the same key, transpositions are structurally equivalent — no code required.

**Solved problems:** chess move legality (chess.js), PGN parsing (@mliebelt/pgn-parser), FEN serialization (chess.js).

**Custom code:** PGN-to-book builder (~80 lines), browser drag-drop UI (~400 lines). Total new code: about 480 lines against three libraries.
