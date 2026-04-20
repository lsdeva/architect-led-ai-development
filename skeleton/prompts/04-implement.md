# Prompt Template — Phase 4: IMPLEMENT

**Purpose:** generate the runtime now that the design is validated. This phase is mechanical — the design has already decided the hard things.

**When to use:** after Phase 3 validator passes against authored data.

---

## How to use

1. Same conversation, or fresh conversation with the design document + validator pasted in.
2. Paste the prompt below.
3. Run the validator against the built runtime output. If it fails, report the specific failing assertion — do not prompt vague symptoms.

---

## The prompt

```
The design is locked and the validator passes against authored data.
Now implement the RUNTIME.

Constraints:

1. The runtime consumes only what the BUILD layer produces, as
   specified in the design. It does not re-parse authored data at
   runtime, does not import parsing libraries, and does not contain
   any logic that was already decided at build time.

2. The runtime uses only the libraries listed in the design's
   solved-problems inventory. No new dependencies.

3. The runtime is the smallest code that:
   - Loads the build output
   - Renders the UI described in the frame document
   - Handles user input
   - Re-renders after each input

4. The runtime must pass the validator when the validator is run
   against its output, not just against authored data. Extend the
   validator if it cannot currently do this.

Implementation order:

(a) Glue code that loads build outputs
(b) The minimum render function that shows the current state
(c) Input handling (each event mutates state and re-renders)
(d) Run the validator against the runtime; fix any failures

Produce the runtime code. Reference the design doc where relevant.
Do not re-describe requirements — they are fixed.
```

---

## Expected output

Runtime code, usually split across a few files. For the chess trainer, this was a single self-contained HTML file.

## Exit criteria

- [ ] Runtime exists
- [ ] Validator passes against runtime output
- [ ] Runtime is SMALLER than (build script + authored data)
- [ ] No new libraries were added vs. Phase 2 inventory
- [ ] Runtime contains no parsing logic (parsing belongs in build)

## If the validator fails against the runtime

Do NOT prompt: "It doesn't work, fix it."

Instead, run the validator, copy its failure message, and prompt:

```
Validator assertion X fails:
  Expected: {{ expected }}
  Actual:   {{ actual }}
  Scenario: {{ scenario name }}

The relevant code path is {{ file:line }}. Fix only this failure.
Do not refactor other code.
```

Specific failure + specific code path = specific fix. Vague "it's broken" prompts produce vague regressions.

## If the runtime is bigger than expected

The design is wrong. Go back to Phase 2. Look for logic that should have moved into the data model.

## If Claude wants to add a new dependency in this phase

Reply: `This dependency wasn't in the Phase 2 inventory. Either solve it with an existing dependency, or we need to revisit the design.`

---

## The chess trainer implementation

After validator passed against authored data (Phase 3), the runtime was about 400 lines of browser JS. Drag-and-drop board, one function to compute the position key, one function to look it up in the JSON book, one function to render the sidebar. Every documented scenario worked on first build. The three cosmetic naming-rule iterations happened in the design layer (the book-builder), not in the runtime.

Time from "validator passes" to "shippable HTML": about 20 minutes of prompting.
