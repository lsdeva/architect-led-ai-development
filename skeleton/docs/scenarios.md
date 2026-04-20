# Scenarios — {{ PROJECT NAME }}

> Fill this in during Phase 3. These are the concrete input/output pairs the validator checks.

Target: 10–20 scenarios. More is fine. Fewer means the validator is too narrow.

Each scenario must be concrete enough that a reader can determine "pass/fail" without ambiguity.

---

## Scenario 1 — {{ short name }}

**Input:**

```
{{ concrete input }}
```

**Expected output:**

```
{{ concrete expected output }}
```

**Why this scenario matters:**

{{ one sentence: what invariant or edge case does this exercise? }}

---

## Scenario 2 — {{ short name }}

**Input:**

```
{{ concrete input }}
```

**Expected output:**

```
{{ concrete expected output }}
```

**Why this scenario matters:**

{{ ... }}

---

<!-- Repeat for 10–20 scenarios. -->

## Scenario inventory checklist

Before Phase 3 is done, verify:

- [ ] Every invariant from Phase 1 has at least one scenario
- [ ] At least one scenario tests the "negative" case (off-book, invalid input, etc.)
- [ ] At least one scenario tests equivalence (two different inputs that should produce identical output)
- [ ] Scenarios are specific enough that `validate.js` can assert them mechanically
