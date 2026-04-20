# Checklist — Before shipping

Run through this before declaring a project done.

---

## Validator health

- [ ] `node build/validate.js` exits 0 against authored data
- [ ] Validator runs against the built runtime artifacts (not just authoring)
- [ ] All 10–20 scenarios pass
- [ ] Every invariant from `docs/01-frame.md` has an assertion

## Architecture integrity

- [ ] Runtime code does NOT import parsing libraries (parsing belongs in build)
- [ ] Runtime code does NOT re-implement anything a library provides
- [ ] No library is used at runtime that isn't listed in `docs/02-design.md`
- [ ] Total custom code matches the estimate in the design to within 50%
- [ ] Runtime is smaller than the build script + authored data combined

## Documentation integrity

- [ ] `docs/01-frame.md` describes the CURRENT system, not an earlier version
- [ ] `docs/02-design.md` matches the actual code (run the drift check from `prompts/05-review.md`)
- [ ] `docs/scenarios.md` covers every feature
- [ ] README explains: how to run the build, how to run the validator, how to run the runtime

## Usability

- [ ] A teammate who wasn't on the project can clone the repo and run the build with one command
- [ ] That teammate can find the "how do I add a new feature" answer in `PROCESS.md`
- [ ] That teammate does NOT need to ask you questions to extend the system

## Process hygiene

- [ ] No committed code was written via a "fix this bug" vibe-prompt (every bug fix came with a validator assertion)
- [ ] No committed library was added without being in the design's solved-problems inventory
- [ ] No committed feature exists that isn't described in the frame

## If any checkbox fails

Do not ship. Fix it first. The discipline is what makes the next project as cheap as this one was.

## If all pass

Ship it. Then update `PROCESS.md` if this project taught you anything that extends the methodology.
