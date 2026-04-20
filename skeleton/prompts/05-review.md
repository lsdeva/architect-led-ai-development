# Prompt Template — Phase 5: REVIEW

**Purpose:** verify the built system actually solves the problem from Phase 1, not just the prompt that started Phase 4.

**When to use:** after the validator passes against the runtime output and manual usage has started.

---

## How to use

1. Use the finished system yourself, looking for behaviours the validator doesn't cover.
2. When you find something, use the prompt below to add a validator check, update the design if needed, then fix the code.
3. Also run the prompt as a design-drift check periodically — it compares the built code against the design document.

---

## The prompt (for bugs found in review)

```
I'm reviewing the finished system. I found a behaviour the validator
didn't catch.

Scenario that exposed the bug:

{{ DESCRIBE WHAT YOU DID, STEP BY STEP }}

Expected behaviour:

{{ WHAT YOU EXPECTED }}

Actual behaviour:

{{ WHAT HAPPENED }}

Do these three things in order:

1. Extend the validator with a new assertion that catches this
   scenario. This is the contract: no bug is fixed until it has a
   validator check.

2. Decide whether this bug exposes a flaw in the DESIGN or only in
   the IMPLEMENTATION. A design flaw means our invariants or data
   model don't actually cover this case — fix the design document.
   An implementation bug means the design is correct but the runtime
   code has a defect — just fix the code.

3. Apply the fix (design doc update + code change if needed), and
   confirm the validator now passes for this scenario plus all
   previous ones.

Do not regress any existing check. Do not fix the code without first
writing the validator assertion.
```

---

## The prompt (for design-drift check)

```
Compare the current codebase to the design document at {{ path }}.
List every place where the code has drifted from the design. For each
drift, decide:

(a) The code is correct and the design is stale — update the design
    document to match the code.

(b) The code is wrong and should be refactored to match the design —
    produce a patch.

(c) Both have merit — recommend a synthesis.

Do not silently accept drift. Out-of-sync design and code is the path
back to vibe-coding.
```

---

## Expected output

For bug review: updated validator + updated design doc (if needed) + code patch.

For drift check: a table of drifts, each categorized (a/b/c) with a recommended action.

## Exit criteria

- [ ] Every bug found in review has a corresponding validator assertion
- [ ] Design document and code are aligned (no drift, or drifts are documented)
- [ ] The validator passes
- [ ] No new bugs found in manual testing
- [ ] System ships

---

## Why this phase matters

Validators are checklists. Real usage is open-ended. You *will* find behaviours the validator didn't cover. The question is what you do about them.

The discipline: every new bug upgrades the validator before it upgrades the code. This keeps the validator representative of real use, which keeps future regressions fast to detect. Teams that skip this step accumulate "known weirdness" that lives only in team members' heads — exactly the failure mode that made the chess trainer's early versions unmaintainable.

## The final shipping check

Before you declare the project done, verify:

- [ ] `PROCESS.md` is present in the repo, referencing this methodology
- [ ] All five prompt templates are checked in under `prompts/`
- [ ] Validator is runnable with a single command
- [ ] Build script is runnable with a single command
- [ ] Runtime is runnable without any developer-specific setup
- [ ] Design document describes the current system, not a past one
- [ ] Anyone on the team can pick up the project and extend it using this methodology

The final test: hand the repo to a teammate who wasn't on this project. If they can extend it by following `PROCESS.md`, you've succeeded. If they ask "how does this work?", you still have drift to fix.
