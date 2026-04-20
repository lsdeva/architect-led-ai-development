#!/usr/bin/env node
/**
 * build.js — stub for architect-led projects
 *
 * Responsibilities:
 *   1. Read authored data from ../authoring/
 *   2. Validate it (by calling validate.js or inlining checks)
 *   3. Transform it into runtime artifacts in ../dist/
 *
 * Customize this per project. The shape stays the same; the logic changes.
 *
 * Example for the chess trainer:
 *   - Read italian.pgn and caro-kann.pgn from authoring/
 *   - Parse with @mliebelt/pgn-parser
 *   - Replay moves with chess.js
 *   - Emit italian-book.json and caro-book.json in dist/
 *   - Run validate.js against those outputs
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const AUTHORING = path.join(ROOT, 'authoring');
const DIST = path.join(ROOT, 'dist');

function ensureDist(){
  if(!fs.existsSync(DIST)) fs.mkdirSync(DIST, { recursive: true });
}

function loadAuthoring(){
  // Replace this with logic specific to your project
  if(!fs.existsSync(AUTHORING)){
    throw new Error('Missing authoring/ directory');
  }
  const files = fs.readdirSync(AUTHORING).filter(f => !f.startsWith('.'));
  console.log(`  authoring files: ${files.length}`);
  return files;
}

function transform(files){
  // Replace this with the transformation specific to your project
  console.log('  transform: no-op stub (fill in per-project logic)');
  return {};
}

function writeOutputs(artifacts){
  // Replace this with the emit step
  ensureDist();
  fs.writeFileSync(
    path.join(DIST, 'placeholder.json'),
    JSON.stringify({ note: 'Replace with real outputs' }, null, 2)
  );
  console.log('  wrote: dist/placeholder.json');
}

function runValidator(){
  // Invoke validate.js programmatically so build includes a self-check
  try {
    require('./validate.js');
    console.log('  validator: PASS');
    return true;
  } catch(e){
    console.error('  validator: FAIL');
    console.error(e.message);
    return false;
  }
}

function main(){
  console.log('Build starting...');
  const files = loadAuthoring();
  const artifacts = transform(files);
  writeOutputs(artifacts);
  const ok = runValidator();
  if(!ok){
    console.error('Build failed: validator rejected output.');
    process.exit(1);
  }
  console.log('Build OK.');
}

main();
