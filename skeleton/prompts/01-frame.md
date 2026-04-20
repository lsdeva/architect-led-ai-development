# Prompt Template — Phase 1: FRAME

**Purpose:** convert a vague feature request into a set of invariants and scoped requirements before any design or code exists.

**When to use:** at the very start of any non-trivial project, or whenever a feature request is larger than 50 lines of code.

---

## How to use

1. Open a fresh Claude conversation (do not continue from vibe-code history).
2. Paste the prompt below, filling in the `{{ PLACEHOLDERS }}`.
3. Do not accept code as the response. If Claude returns code, reply: "No code. Return the frame document."

---

## The prompt

```
You are acting as a senior solution architect. I have a feature request
and I need you to FRAME it — not design it, not implement it.

The request is:

{{ PASTE THE RAW REQUEST HERE. One paragraph is fine. }}

Your task has four parts. Produce them in this exact order as a written
document. Do not produce code. Do not produce diagrams.

1. HARD PROBLEM
   In one sentence, what is the single hard problem that, if solved,
   makes everything else fall out? Distinguish this from features, which
   are consequences of solving the hard problem.

2. INVARIANTS (not features)
   List every requirement as an invariant — a property a computer could
   enforce. Use the form: "Property X must hold, regardless of Y."
   Reject feature-style phrasing ("the system should show...") and
   replace with invariant-style phrasing ("for any two inputs producing
   the same Z, the output must be identical").

3. OUT OF SCOPE
   List at least 5 things you are NOT solving. Be specific. "No auth"
   is too vague. "No multi-user session management, no password reset,
   no SSO" is specific. The out-of-scope list eliminates the majority
   of wasted design discussion.

4. CLARIFYING QUESTIONS
   Before the design can begin, you must answer 3–7 questions that
   eliminate decision-space. Ask them as a numbered list. Each question
   must eliminate a whole class of designs depending on the answer.
   Do not ask questions whose answer is obvious from the request.

End your response after the questions. Do not propose a design yet.
Wait for the answers.
```

---

## Expected output

A document with four sections and a numbered question list. No code. No implementation hints.

## Exit criteria (what to check before moving on)

- [ ] Hard problem is a single clear sentence
- [ ] Every invariant is computer-enforceable
- [ ] Out-of-scope list has at least 5 specific exclusions
- [ ] Questions, when answered, would genuinely narrow the design space

## If Claude returns code

Reply exactly: `No code. Return the frame document with the four sections I requested.` Do not argue. Do not accept partial code.

## If Claude returns features instead of invariants

Reply: `These are features, not invariants. Restate each as "Property X must hold regardless of Y" — a property a computer could check.`

---

## Example from the chess trainer project

**Request:** "Build me a chess opening trainer for the Italian and Caro-Kann."

**Hard problem (after framing):** "Recognise which documented variation the current board position represents, across all possible move orders."

**Invariant example:** "For any two move sequences producing the same chess position, the trainer must report the same variation name."

**Out of scope:** "No bot opponent. No engine evaluation. No move-quality scoring. No user accounts. No saved game history. No 'test me' mode."

**Question that saved a week:** "Do you move both sides yourself, or does a bot play one side?"
