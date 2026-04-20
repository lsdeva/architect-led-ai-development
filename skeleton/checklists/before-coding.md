# Checklist — Before writing any code

Print this. Tape it to your monitor. Run through it before Phase 4.

---

## Hard requirements (all must be true)

- [ ] `docs/01-frame.md` is filled in, not a stub
- [ ] Hard problem is stated in one sentence
- [ ] Every requirement is phrased as an invariant, not a feature
- [ ] Out-of-scope list has at least 5 specific items
- [ ] `docs/02-design.md` is filled in, not a stub
- [ ] Central data model is named and justified
- [ ] Every invariant traces to a property of the data model
- [ ] Solved-problems inventory lists the libraries
- [ ] Custom code inventory has size estimates
- [ ] `docs/scenarios.md` has at least 10 scenarios
- [ ] `build/validate.js` runs and passes against authored data
- [ ] You cannot answer "will this bug appear?" for any scenario without running the validator (if you can, the validator isn't representative)

## Red flags (any of these? stop and regress)

- [ ] Can't trace invariant N to a data-model property → the data model is wrong
- [ ] "Let me just skip to the implementation" → you will waste a week, like attempts 1–7
- [ ] Validator doesn't actually run yet → Phase 3 is not complete
- [ ] Scenarios list is vague ("should handle edge cases") → rewrite scenarios to be concrete
- [ ] Custom code estimate is over 500 lines → likely missed a library; search first
- [ ] You're in the same Claude conversation as previous vibe-code attempts → open a fresh one

## Prompt-readiness check

Before sending the Phase 4 prompt:

- [ ] You are starting a fresh Claude conversation OR have pasted the design doc fresh
- [ ] You have the design document in the prompt context
- [ ] You have the validator file in the prompt context
- [ ] You have the scenarios list in the prompt context
- [ ] You know what "done" looks like (validator passes + manual UI spot-check)

## If all checkboxes pass

You are ready for Phase 4. The implementation is now mechanical. If it takes more than one pass of prompting, the design is probably wrong — stop and fix the design, don't patch the code.

## If any checkbox fails

Do not proceed. Regress to the phase that handles the failing item.
