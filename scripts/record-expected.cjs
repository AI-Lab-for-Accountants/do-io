#!/usr/bin/env node
// Annual-rollover helper: re-record scenario expected values against a build.
//
//   node scripts/record-expected.cjs <calculator.html> <source-scenarios.json> <out.json>
//
// Runs every scenario in the source file against the given calculator using the
// same drivers as do-io-test-harness.cjs, then writes a new scenarios file whose
// expected values are what that build actually computed.
//
// IMPORTANT: the values this produces are COMPUTED, not validated. They lock in
// the build's current behavior so a later regression is visible, but they prove
// nothing about whether the build is right. Replace them with figures from
// professional tax software before treating a suite as authoritative, and clear
// the "validated": false flag when you do.

const { JSDOM } = require('jsdom');
const fs = require('fs');

const htmlPath = process.argv[2];
const srcPath = process.argv[3];
const outPath = process.argv[4];

if (!htmlPath || !srcPath || !outPath) {
  console.error('Usage: node scripts/record-expected.cjs <calculator.html> <source-scenarios.json> <out.json>');
  process.exit(2);
}

const html = fs.readFileSync(htmlPath, 'utf8');
const src = JSON.parse(fs.readFileSync(srcPath, 'utf8'));
const money = s => parseFloat(String(s).replace(/[$,()]/g, '')) || 0;

function dom() {
  const d = new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true });
  const errs = [];
  d.window.addEventListener('error', e => errs.push(e.message));
  return { w: d.window, d: d.window.document, errs };
}

// ── Federal ──────────────────────────────────────────────────────────────────
function runFederal(sc) {
  const { w, d, errs } = dom();
  const entries = Object.entries(sc.inputs);
  entries.sort(([a], [b]) => (a === 'status' ? -1 : b === 'status' ? 1 : 0));
  for (const [id, val] of entries) {
    const el = d.getElementById(id);
    if (!el) { errs.push('missing input #' + id); continue; }
    el.value = String(val);
  }
  w.calcAll();
  return { value: money(d.getElementById('r-total').textContent), errs };
}

// ── Wage Wizard HSA ──────────────────────────────────────────────────────────
function runWwHsa(sc) {
  const { w, d, errs } = dom();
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
  return { value: Math.round((tpHsa + spHsa) * 100) / 100, errs };
}

// ── Massachusetts ────────────────────────────────────────────────────────────
function runMA(sc) {
  const { w, d, errs } = dom();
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
  const balText = txt('st-r-balance');
  const balance = /refund/i.test(balText) ? -Math.abs(money(balText)) : Math.abs(money(balText));
  return { value: sc.check === 'balance' ? balance : money(txt('st-r-tax')), errs };
}

// ── Record ───────────────────────────────────────────────────────────────────
let problems = 0;

function record(list, runner, label) {
  if (!Array.isArray(list)) return list;
  console.log('\n' + label);
  console.log('-'.repeat(72));
  return list.map(sc => {
    const r = runner(sc);
    if (r.errs.length) { problems++; console.log('  ' + sc.name + '  ERRORS: ' + r.errs.join('; ')); }
    const was = sc.expected;
    console.log(
      '  ' + String(sc.name).padEnd(38) +
      String(was).padStart(12) + ' ->' + String(r.value).padStart(12)
    );
    const out = Object.assign({}, sc, { expected: r.value, validated: false });
    // known_delta is calibrated against the prior year's reference figures and
    // means nothing once expected values are re-recorded from this build.
    delete out.known_delta;
    out.prior_year_expected = was;
    return out;
  });
}

const out = Object.assign({}, src);
out._comment =
  'EXPECTED VALUES ARE COMPUTED, NOT VALIDATED. Recorded from ' + htmlPath +
  ' by scripts/record-expected.cjs. They lock in this build behavior so later ' +
  'regressions show up, but they have not been checked against professional tax ' +
  'software. prior_year_expected is the previous year figure, kept for reference ' +
  'only: it is not a target. Replace expected with vendor-confirmed figures and ' +
  'set validated to true as each scenario is checked.';

out.scenarios = record(src.scenarios, runFederal, 'Federal (r-total)');
if (src.ww_scenarios) out.ww_scenarios = record(src.ww_scenarios, runWwHsa, 'Wage Wizard HSA (combined)');
if (src.ma_scenarios) out.ma_scenarios = record(src.ma_scenarios, runMA, 'Massachusetts');

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n');
console.log('\nWrote ' + outPath);
if (problems) {
  console.log(problems + ' scenario(s) reported page errors. Fix those before trusting the output.');
  process.exitCode = 1;
}
