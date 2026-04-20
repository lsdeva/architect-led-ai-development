# The Architect-Led AI Development Process

*A repeatable method for getting production-quality software out of AI, based on the lessons from real projects where vibe-coding failed and design-first succeeded.*

---

## Why this exists

AI-assisted development has two modes:

- **Vibe-code mode:** describe a feature, get code, run it, describe the bug, get a patch, repeat. Produces working-looking code with hidden architectural defects. Scales badly with problem complexity.
- **Architect-led mode:** force the AI to analyse before implementing. Decide the data model and invariants in prose. Write validators before implementations. Generate code last.

This document turns architect-led mode into a reusable process. Follow the phases in order. Each phase has entry criteria (what must be true before you start it) and exit criteria (what must be true before you move on).

---

## The five phases

```
Phase 1: FRAME       → state the problem as invariants
Phase 2: DESIGN      → agree on a data model and stack (in prose)
Phase 3: VALIDATE    → write the test that the finished system must pass
Phase 4: IMPLEMENT   → generate code against the validated design
Phase 5: REVIEW      → check the result against the design, not against the prompt
```

The critical property: **nothing executable gets written until phase 4.** Phases 1–3 produce documents. If you catch yourself generating code in phase 1, 2, or 3, you are vibe-coding. Stop.

---

## Phase 1 — Frame

**Goal:** convert a feature request into a set of invariants a computer could enforce.

**Entry criteria:** a request exists ("build me X"). It may be vague.

**Activities:**

1. Identify the hard problem. Features are easy to list. The hard problem is the thing that, if solved, makes everything else fall out. For the chess trainer, the hard problem was *"recognise book moves even across transpositions"* — not "draw a chessboard."

2. Restate every requirement as an invariant. Features drift; invariants don't.
   - Feature: "trainer should recognise book moves"
   - Invariant: "same chess position → same recognition, regardless of how it was reached"

3. List what you are explicitly *not* solving. Out-of-scope items are the most important thing you write in this phase.

4. Ask the clarifying questions *before* designing. The chess trainer project would have wasted a week without the five-question interrogation ("you move both sides or a bot does?", "explanations or just identification?", etc.). Answers to these questions eliminate the majority of the design space in five minutes.

**Exit criteria:**
- [ ] A written one-page frame document exists
- [ ] It lists the hard problem, the invariants, and what's out of scope
- [ ] The clarifying questions have been answered
- [ ] No code has been written

**Prompt template:** see `prompts/01-frame.md`.

---

## Phase 2 — Design

**Goal:** pick a data model and a stack that make the invariants trivially true.

**Entry criteria:** Phase 1 is complete.

**Activities:**

1. Pick the central data structure. For every invariant, ask: what data model makes this invariant not require code to enforce? For the chess trainer, "same position → same recognition" demanded position-keyed lookup, not move-sequence matching.

2. Separate authored data from generated data. Humans should edit one thing (the source), not three (source + cache + index). A build step connects them.

3. Enumerate solved problems and claim libraries for each. Chess legality, PDF generation, PGN parsing, OAuth — all solved. If you find yourself writing parsing code, stop and search npm first.

4. Write the three-layer architecture: **authoring → build → runtime**. Each layer has one job.
   - Authoring: what a human edits, in a standard format
   - Build: a small script that validates authored data and emits runtime artifacts
   - Runtime: the actual application, consuming only the build outputs

5. Write the design as prose. Not a diagram, not pseudocode. Complete sentences describing how each component talks to the next. A reader should be able to argue with it without running anything.

**Exit criteria:**
- [ ] Written design document (1–3 pages)
- [ ] Each invariant is traced to the data model that makes it hold
- [ ] Every library dependency is named and justified
- [ ] No custom code has been written where a library exists
- [ ] The design separates authored data from generated data

**Prompt template:** see `prompts/02-design.md`.

---

## Phase 3 — Validate

**Goal:** write the acceptance test before the system exists.

**Entry criteria:** Phase 2 is complete.

**Activities:**

1. List 10–20 concrete inputs and their expected outputs. For the chess trainer this was "after moves X Y Z, the variation should resolve to name W." For an invoice system it might be "given invoice.json, the generated PDF has these specific line items and this specific total."

2. Write a validator that runs against those inputs. This is the *only* code you write in phase 3. The validator should exit non-zero if any check fails and point at the exact input that broke.

3. The validator MUST work against the authored data, not against a finished system. You run it *before* implementing the runtime. It tells you if the design is sound. If your design passes the validator, you can generate the runtime with confidence. If it doesn't, the design is wrong — fix the design, not the runtime.

4. This phase inverts conventional development. Most teams write code, then tests. Architect-led development writes validators first, *against the design*, and implements only what makes the validator pass.

**Exit criteria:**
- [ ] A validator script exists
- [ ] It tests every invariant from Phase 1
- [ ] It tests the 10–20 specific scenarios
- [ ] It runs on the authored data (not on a runtime that doesn't exist yet)
- [ ] All checks pass against the authored data

**Prompt template:** see `prompts/03-validate.md`.

---

## Phase 4 — Implement

**Goal:** generate the runtime. This is now mechanical.

**Entry criteria:** Phase 3 is complete and the validator passes.

**Activities:**

1. Ask the AI to implement the runtime against the design document. Reference the design doc by content. Do not re-describe requirements.

2. The implementation should be the smallest code that consumes the build outputs and renders the UI. If the implementation is large, the design didn't push enough logic into the data model — go back to Phase 2.

3. Run the validator against the built artifacts as well as the authored data. If the validator passes against the authored data but fails against the built artifacts, the implementation has a bug. The validator points at it.

4. Do not fix bugs by prompting "the trainer doesn't work, fix it." Fix bugs by running the validator, reading the specific failing assertion, and prompting "validator assertion X fails with output Y; here's the code path it exercises." Specific bug reports produce specific patches.

**Exit criteria:**
- [ ] Runtime code exists
- [ ] Validator passes against the runtime outputs
- [ ] Runtime is smaller than the build script + data combined (if not, the design is wrong)
- [ ] No runtime code re-implements a solved problem

**Prompt template:** see `prompts/04-implement.md`.

---

## Phase 5 — Review

**Goal:** verify that the built system actually solves the original problem, not just the prompt that described it.

**Entry criteria:** Phase 4 is complete.

**Activities:**

1. Run the system against cases the validator *doesn't* cover. A validator is a checklist; real use is open-ended. You will find bugs here that the validator missed.

2. Each bug found this way updates the validator *first*, then the code. If the validator can't be updated to catch the new bug, the design is weak — add to the design document, extend the validator, then fix the code.

3. Review the design document against the built code. Are they still aligned? If the implementation drifted from the design, either update the design or refactor the code. Don't leave them out of sync — the next developer (or future AI session) will be misled.

4. Ship. The system is ready when the validator passes, manual testing finds no new bugs, and the design document matches the code.

**Exit criteria:**
- [ ] Manual review complete
- [ ] Any new bugs found have been added to the validator
- [ ] Design document and code are in sync
- [ ] System ships

**Prompt template:** see `prompts/05-review.md`.

---

## Anti-patterns to watch for

Even disciplined teams regress. Watch for these:

- **"Let me just ask Claude to fix it."** Any prompt that starts with a symptom ("the login doesn't work") and asks for a fix is a vibe-code prompt. Translate it to a validator assertion first.

- **"The design is obvious, skip to code."** The chess trainer looked obvious in Phase 1. Seven attempts proved it wasn't. If the design feels obvious, write it down — five minutes of writing will show you it's not.

- **"We'll add a test later."** The validator *is* the test, and it exists before the implementation. If you haven't written it yet, you're not in Phase 4.

- **"Just inline it, no build step."** Inlining authored data into runtime code couples authoring to engineering. A non-engineer can edit PGN. A non-engineer cannot edit JavaScript object literals. Always separate authoring from runtime.

- **"Claude's already reading the old prompt."** Conversations accumulate context. Every few turns, open a fresh conversation and paste the design document. Don't carry vibe-code history forward.

---

## When to break the rules

The process above is for projects that will outlive their first commit — anything you'll maintain, extend, or hand off. For throwaway scripts and one-shot data transformations, vibe-coding is fine. The cost of getting it wrong is rewriting fifty lines of code.

The test for "should I use the full process?" is: **will anyone (including future-me) read this code after the task is done?** If yes, Phase 1–5. If no, just ask the AI.

---

## The invariant of this process itself

If you catch yourself or the AI producing executable code before Phase 4, you have regressed to vibe-coding. The process works only when its own invariant holds: **no code before design is locked.**

That's the whole thing.
