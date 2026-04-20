# Starter Skeleton

Copy this directory into any new project to start with the architect-led AI process already wired in.

## Layout

```
your-project/
├── PROCESS.md                     ← methodology (read once, reference forever)
├── prompts/                       ← five prompt templates
│   ├── 01-frame.md
│   ├── 02-design.md
│   ├── 03-validate.md
│   ├── 04-implement.md
│   └── 05-review.md
├── checklists/                    ← printable decision gates
│   ├── before-coding.md
│   ├── before-shipping.md
│   └── regression-check.md
├── authoring/                     ← what humans edit
│   └── .gitkeep
├── build/                         ← build script + validator
│   ├── build.js                   ← stub: consumes authoring/, writes dist/
│   └── validate.js                ← stub: tests authoring/ + dist/
├── runtime/                       ← application code
│   └── .gitkeep
├── dist/                          ← build artifacts (git-ignored)
│   └── .gitkeep
└── docs/
    ├── 01-frame.md                ← stub: fill during Phase 1
    ├── 02-design.md               ← stub: fill during Phase 2
    └── scenarios.md               ← stub: the 10–20 test cases
```

## How to use

1. Copy this directory into a new project repo and rename it.
2. Delete anything in `authoring/`, `runtime/`, `dist/` — they're placeholders.
3. Open `docs/01-frame.md`. Open a fresh Claude conversation. Work through `prompts/01-frame.md`. Save the output to `docs/01-frame.md`.
4. Move through Phases 2–5 the same way.
5. The `checklists/` are printable — tape them to your monitor until they're reflex.

## What NOT to do

- Don't put any authored content in `runtime/`. Authoring lives in `authoring/`, always.
- Don't bypass the build step even for "quick changes." If the runtime reads authored data directly, you've collapsed the three layers and invited the chess-trainer class of bug.
- Don't skip Phase 3. The validator is how you find design problems cheaply. Skipping it moves design bugs into runtime, where they are expensive.

## Testing the starter

Run from the project root:

```
node build/build.js       # runs validator, builds runtime artifacts
node build/validate.js    # runs validator only
```

Both commands should exit 0 on an empty starter (the stub validator passes trivially). Once you add authored data and scenarios, the validator has real work to do.
