# Design — {{ PROJECT NAME }}

> Fill this in during Phase 2. Keep it current — this is the spec the AI works against.

## 1. Central data model

{{ What is the single data structure the system revolves around? }}

{{ Example format (JSON or TypeScript-style type): }}

```
{
  key:   "...",
  value: "..."
}
```

## 2. How the data model makes invariants trivially true

For each invariant from `docs/01-frame.md`, explain how the data model structurally enforces it.

| Invariant | How the data model enforces it |
|-----------|-------------------------------|
|           |                               |

## 3. Three-layer architecture

### Authoring layer
- **Input:** {{ what a human edits, e.g. "PGN files" }}
- **Output:** {{ the format consumed by build, e.g. "raw PGN text" }}
- **Responsibility:** {{ single sentence }}

### Build layer
- **Input:** {{ authoring output }}
- **Output:** {{ runtime artifacts, e.g. "book.json" }}
- **Responsibility:** {{ single sentence, usually "validate + transform" }}

### Runtime layer
- **Input:** {{ build output }}
- **Output:** {{ user experience }}
- **Responsibility:** {{ single sentence }}

## 4. Solved-problems inventory (libraries)

| Library | Solves | Why picked | Invariant enforced |
|---------|--------|------------|--------------------|
|         |        |            |                    |

## 5. Custom code inventory

| Item | Input | Output | Estimated size |
|------|-------|--------|----------------|
|      |       |        |                |

If any item >200 lines, justify why no library fits.

## 6. Failure modes

| Layer | Most likely failure | Where it becomes visible |
|-------|---------------------|--------------------------|
| Authoring |                 |                          |
| Build     |                 |                          |
| Runtime   |                 |                          |

## 7. Open questions

{{ Anything still unresolved. Resolve before Phase 3. }}
