#!/usr/bin/env node
// Extracts every <script> block from the single-file build and runs it through
// node --check. A syntax error anywhere in the file breaks the whole calculator
// silently in the browser, so this runs before the scenario suite.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const os = require('os');

const htmlPath = process.argv[2] || 'do-io-2026.html';
const src = fs.readFileSync(htmlPath, 'utf8');
// Group 1 is the opening tag's attributes, group 2 the body. Only the ATTRIBUTES are
// tested, never the body: the calculator builds HTML strings internally, so a body
// containing type="text" would otherwise look like a non-JavaScript block.
const blocks = [...src.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
  // Skip JSON-LD, templates, and anything loaded from an external src.
  .filter(m => !/\btype\s*=\s*["'](?!text\/javascript|application\/javascript)/i.test(m[1]))
  .filter(m => !/\bsrc\s*=/i.test(m[1]))
  .map(m => m[2]);

if (!blocks.length) {
  console.error(`No inline script blocks found in ${htmlPath}`);
  process.exit(1);
}

const tmp = path.join(os.tmpdir(), 'do-io-syntax-check.js');
fs.writeFileSync(tmp, blocks.join('\n;\n'));
try {
  execFileSync(process.execPath, ['--check', tmp], { stdio: 'inherit' });
  console.log(`Syntax OK (${blocks.length} script block${blocks.length === 1 ? '' : 's'}) in ${htmlPath}`);
} catch {
  console.error(`Syntax check FAILED for ${htmlPath}`);
  process.exit(1);
} finally {
  fs.unlinkSync(tmp);
}
