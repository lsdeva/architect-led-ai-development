# Checklist — Regression check

Run this monthly, or after any 2-week sprint, to detect drift back into vibe-coding.

---

## Drift indicators

If you check any of these boxes, you are drifting back toward vibe-coding:

- [ ] A recent bug was fixed without adding a validator assertion
- [ ] A recent feature was added without updating `docs/01-frame.md` or `docs/02-design.md`
- [ ] A recent PR includes new code in `runtime/` that parses authored data
- [ ] A recent PR adds a library not in the design's solved-problems inventory
- [ ] The validator has assertions that are commented out or marked "skip"
- [ ] The design document has sections marked "TODO" or "TBD" for more than a month
- [ ] Someone on the team said "let me just ask Claude to fix it" in the last week
- [ ] A teammate asked "how does X work" and the answer wasn't in the docs
- [ ] The build step has been bypassed ("I edited runtime/ directly for a quick test")
- [ ] The size of `runtime/` has grown faster than `authoring/`

## Remediation

For each drift indicator that's true, do the action:

| Drift | Action |
|-------|--------|
| Bug fix without validator assertion | Write the missing assertion now |
| Feature without design update | Run the drift-check prompt from `prompts/05-review.md` |
| Runtime parsing authored data | Move the parsing into `build/` |
| Unlisted library | Either justify adding it to the design, or remove it |
| Skipped assertion | Re-enable or delete it — no in-between |
| Stale TODO in design | Resolve the decision or delete the section |
| Ad-hoc fix prompts | Reset: paste the design + failing assertion next time |
| Undocumented mechanism | Document in `docs/` this week |
| Bypassed build | Revert, commit the change properly through the build |
| Runtime bigger than authoring | Look for logic that belongs in `build/` |

## The meta-check

Once a quarter, ask yourself:

- [ ] Can I hand this project to a new teammate who has only read `PROCESS.md` and let them extend it?
- [ ] Would I be embarrassed for another senior architect to look at this codebase?
- [ ] Is the design document still accurate, or has the code become the authoritative source?

If any of these is "no," schedule a cleanup. The process is only as useful as the discipline of maintaining it.

## The only excuse

There is exactly one excuse for bypassing any of the above: the project is genuinely throwaway (lifetime < 1 week, < 100 lines of code). If you use this excuse more than once per quarter, you're lying to yourself.
