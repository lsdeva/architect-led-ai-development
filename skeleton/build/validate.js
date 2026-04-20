#!/usr/bin/env node
/**
 * validate.js — stub for architect-led projects
 *
 * This is the most important file in the project. It encodes every
 * invariant and every scenario the system must handle. It runs
 * BEFORE the runtime is built (against authored data) AND against
 * runtime artifacts after build.
 *
 * Rules:
 *   1. Every Phase 1 invariant has a check here.
 *   2. Every scenario from docs/scenarios.md has an assertion here.
 *   3. Assertions fail loudly with enough context to find the bug.
 *   4. The validator uses only the libraries named in the Phase 2
 *      solved-problems inventory.
 *
 * When you find a bug in review (Phase 5), add its assertion here
 * FIRST, then fix the code. A bug without a validator assertion
 * will come back.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const AUTHORING = path.join(ROOT, 'authoring');
const DIST = path.join(ROOT, 'dist');

const failures = [];

function assert(label, cond, details){
  if(!cond){
    failures.push({ label, details });
    console.error(`  ✗ ${label}`);
    if(details) console.error(`    ${details}`);
  } else {
    console.log(`  ✓ ${label}`);
  }
}

// ── Invariant checks (fill in per project) ───────────────────────

function checkInvariants(){
  console.log('\nInvariants:');
  // Example pattern:
  // assert('Invariant 1: authoring data is valid',
  //   typeof authoring === 'object',
  //   `got: ${typeof authoring}`);

  assert('Stub invariant (always passes)', true);
}

// ── Scenario checks (fill in per project from docs/scenarios.md) ─

function checkScenarios(){
  console.log('\nScenarios:');
  // Example pattern:
  // assert('Scenario: "main line Fried Liver"',
  //   lookup(scenario.input) === scenario.expected,
  //   `expected ${scenario.expected}, got ${actual}`);

  assert('Stub scenario (always passes)', true);
}

// ── Run ──────────────────────────────────────────────────────────

function main(){
  console.log('Validator running...');
  checkInvariants();
  checkScenarios();

  console.log('');
  if(failures.length){
    console.error(`FAILED: ${failures.length} assertion(s)`);
    process.exit(1);
  }
  console.log('PASSED');
}

// Allow being required by build.js without re-running on every require
if(require.main === module) main();

module.exports = { assert, checkInvariants, checkScenarios };
