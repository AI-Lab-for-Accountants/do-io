#!/usr/bin/env node
// Do-io seven-scenario regression harness.
// Usage: node do-io-test-harness.cjs <path-to-do-io-html> [path-to-scenarios.json]
// Loads the calculator in jsdom, applies each scenario's inputs, runs calcAll(),
// and compares the computed total federal tax against reference values validated
// in professional tax software.

const { JSDOM } = require('jsdom');
const fs = require('fs');

const htmlPath = process.argv[2] || './do-io-2026.html';
const scenPath = process.argv[3] || './do-io-test-scenarios.json';
const html = fs.readFileSync(htmlPath, 'utf8');
const { scenarios } = JSON.parse(fs.readFileSync(scenPath, 'utf8'));

const money = s => parseFloat(String(s).replace(/[$,]/g, '')) || 0;

function runScenario(sc) {
  const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true });
  const w = dom.window, d = w.document;
  const errs = [];
  w.addEventListener('error', e => errs.push(e.message));

  // Set status first so MFJ-conditional fields are live, then everything else.
  const entries = Object.entries(sc.inputs);
  entries.sort(([a], [b]) => (a === 'status' ? -1 : b === 'status' ? 1 : 0));
  for (const [id, val] of entries) {
    const el = d.getElementById(id);
    if (!el) { errs.push('missing input #' + id); continue; }
    el.value = String(val);
  }
  w.calcAll();

  return {
    total: money(d.getElementById('r-total').textContent),
    lastFedTax: w._lastFedTax,
    errs
  };
}

let pass = 0, fail = 0;
const TOLERANCE = 5; // dollars
console.log(`File: ${htmlPath}\n`);
console.log(`${'Scenario'.padEnd(20)} ${'Expected'.padStart(12)} ${'Do-io'.padStart(12)} ${'Delta'.padStart(9)}  Result`);
console.log('-'.repeat(68));
for (const sc of scenarios) {
  const r = runScenario(sc);
  const delta = r.total - sc.expected;
  const known = sc.known_delta || 0;
  const ok = Math.abs(delta - known) <= TOLERANCE && r.errs.length === 0;
  ok ? pass++ : fail++;
  console.log(
    `${sc.name.padEnd(20)} ${sc.expected.toLocaleString().padStart(12)} ${r.total.toLocaleString().padStart(12)} ${(delta >= 0 ? '+' : '') + delta.toLocaleString().padStart(8)}  ${ok ? 'PASS' : 'FAIL'}`
    + (sc.known_delta ? '  (known delta ' + sc.known_delta + ': see scenarios.json note)' : '')
    + (r.errs.length ? '   errors: ' + r.errs.join('; ') : '')
  );
}
console.log('-'.repeat(68));
console.log(`${pass} pass, ${fail} fail (tolerance +/- $${TOLERANCE})`);

// ── Wage Wizard HSA limits (IRC 223(b)(5) married shared family limit) ──────────
// These drive the Wage Wizard rather than calcAll(), so they check the combined
// HSA exclusion instead of total federal tax. Added after the 8/2026 finding that
// each spouse was capped independently, allowing up to twice the legal amount.
function runWwHsa(sc) {
  const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true });
  const w = dom.window, d = w.document;
  const errs = [];
  w.addEventListener('error', e => errs.push(e.message));
  const set = (id, v) => {
    const el = d.getElementById(id);
    if (!el) { errs.push('missing input #' + id); return; }
    el.value = String(v);
  };
  set('ww-married-gate', sc.married ? 'yes' : 'no');
  [['tp', sc.tp], ['sp', sc.sp]].forEach(([who, cfg]) => {
    if (!cfg) return;
    const card = d.getElementById('ww-' + who + '1-card');
    if (card) card.style.display = '';
    set('ww-' + who + '1-wages-ytd', 90000);
    set('ww-' + who + '1-wages-pp', 0);
    set('ww-' + who + '1-hsa-ytd', cfg.hsa);
    set('ww-' + who + '1-hsa-pp', 0);
    set('ww-' + who + '-hsacov', cfg.coverage);
    set('ww-' + who + '-age55', cfg.age55 ? 'Y' : 'N');
  });
  w.wwCalc();
  const r = w._wwResult || {};
  const tpHsa = r.tp ? r.tp.hsa : 0;
  const spHsa = (sc.sp && r.sp) ? r.sp.hsa : 0;
  return { total: Math.round((tpHsa + spHsa) * 100) / 100, tpHsa, spHsa, errs };
}

const wwScenarios = JSON.parse(fs.readFileSync(scenPath, 'utf8')).ww_scenarios || [];
if (wwScenarios.length) {
  let wwPass = 0, wwFail = 0;
  console.log('\nWage Wizard HSA limits (combined excludable HSA contributions)\n');
  console.log(`${'Case'.padEnd(36)} ${'Allowed'.padStart(10)} ${'Do-io'.padStart(10)} ${'Delta'.padStart(9)}  Result`);
  console.log('-'.repeat(78));
  for (const sc of wwScenarios) {
    const r = runWwHsa(sc);
    const delta = r.total - sc.expected;
    const ok = Math.abs(delta) <= 1 && r.errs.length === 0;
    ok ? wwPass++ : wwFail++;
    console.log(
      `${sc.name.padEnd(36)} ${sc.expected.toLocaleString().padStart(10)} ${r.total.toLocaleString().padStart(10)} ${((delta >= 0 ? '+' : '') + delta.toLocaleString()).padStart(9)}  ${ok ? 'PASS' : 'FAIL'}`
      + (r.errs.length ? '   errors: ' + r.errs.join('; ') : '')
      + (ok ? '' : `   [tp ${r.tpHsa} / sp ${r.spHsa}]`)
    );
  }
  console.log('-'.repeat(78));
  console.log(`${wwPass} pass, ${wwFail} fail`);
  fail += wwFail;
}

// ── Massachusetts state build ──────────────────────────────────────────────────
// Drives the state calculator rather than calcAll(), and checks MA tax and balance.
// Selecting MA runs prefillMAFromFederal(), which clears the user-edited flags, so
// federal inputs are applied first and the MA overrides go on afterwards.
// All figures invented. Authority for each expected value is in the scenarios file.
function runMA(sc) {
  const dom = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true });
  const w = dom.window, d = w.document;
  const errs = [];
  w.addEventListener('error', e => errs.push(e.message));
  const set = (id, v) => {
    const el = d.getElementById(id);
    if (!el) { errs.push('missing input #' + id); return; }
    el.value = String(v);
    if (el.dataset) el.dataset.userEdited = '1';
  };
  const fed = sc.federal || {};
  set('status', fed.status || 'single');
  Object.keys(fed).forEach(k => { if (k !== 'status') set(k, fed[k]); });
  w.calcAll();
  d.getElementById('state-select').value = 'MA';
  w.goToStateCalc();
  const ma = sc.ma || {};
  Object.keys(ma).forEach(k => set(k, ma[k]));
  w.stCalcAll();
  const txt = id => { const el = d.getElementById(id); return el ? el.textContent.trim() : ''; };
  const money = s => parseFloat(String(s).replace(/[$,()]/g, '')) || 0;
  const balText = txt('st-r-balance');
  return {
    tax: money(txt('st-r-tax')),
    // The metric already carries its own minus sign on a refund, so take the
    // magnitude and re-apply the sign from the word rather than multiplying.
    balance: /refund/i.test(balText) ? -Math.abs(money(balText)) : Math.abs(money(balText)),
    errs
  };
}

const maScenarios = JSON.parse(fs.readFileSync(scenPath, 'utf8')).ma_scenarios || [];
if (maScenarios.length) {
  let maPass = 0, maFail = 0;
  const MA_TOL = 2;
  console.log('\nMassachusetts state build\n');
  console.log(`${'Case'.padEnd(38)} ${'Expected'.padStart(10)} ${'Do-io'.padStart(10)} ${'Delta'.padStart(8)}  Result`);
  console.log('-'.repeat(80));
  for (const sc of maScenarios) {
    const r = runMA(sc);
    const actual = sc.check === 'balance' ? r.balance : r.tax;
    const delta = actual - sc.expected;
    const ok = Math.abs(delta) <= MA_TOL && r.errs.length === 0;
    ok ? maPass++ : maFail++;
    console.log(
      `${sc.name.padEnd(38)} ${sc.expected.toLocaleString().padStart(10)} ${actual.toLocaleString().padStart(10)} ${((delta >= 0 ? '+' : '') + delta.toLocaleString()).padStart(8)}  ${ok ? 'PASS' : 'FAIL'}`
      + (r.errs.length ? '   errors: ' + r.errs.join('; ') : '')
    );
  }
  console.log('-'.repeat(80));
  console.log(`${maPass} pass, ${maFail} fail (tolerance +/- $${MA_TOL})`);
  fail += maFail;
}

process.exitCode = fail ? 1 : 0;
