# Do-io 2027: parameter sources

Every federal figure changed for the 2027 build, with its authority. Written so a
reviewer can check each number against a primary source rather than taking the
build's word for it.

Baseline: commit `7be220f` (the 2026 build). `do-io-2026.html` is unchanged by
this work apart from the separate CSS divider fix.

## Primary sources used

| Source | Covers |
|---|---|
| [Rev. Proc. 2026-35](https://www.irs.gov/pub/irs-drop/rp-26-35.pdf) | Brackets, LTCG breakpoints, AMT, standard deduction, §63(f) additional amounts, EITC, §32(i) investment income limit, §199A thresholds |
| [Notice 2026-66](https://www.irs.gov/pub/irs-drop/n-26-66.pdf) | IRA limits and phase-outs, §415(c), §402(g), catch-ups |
| [Rev. Proc. 2026-24](https://www.irs.gov/pub/irs-drop/rp-26-24.pdf) | HSA contribution limits, HDHP deductible and out-of-pocket |
| [SSA Contribution and Benefit Base](https://www.ssa.gov/oact/cola/cbb.html) | Social Security wage base |
| [IR-2026-133](https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts) | Child tax credit, health FSA salary-reduction limit |
| IRC §164(b)(6) as amended by OBBBA | SALT cap and phase-out threshold (statutory escalator, not an inflation adjustment) |

## Federal figures changed

| Item | 2026 | 2027 | Authority |
|---|---|---|---|
| Standard deduction MFJ / single / MFS / HOH | 32,200 / 16,100 / 16,100 / 24,150 | 33,200 / 16,600 / 16,600 / 24,925 | Rev. Proc. 2026-35 §3.15(1) |
| Additional std. deduction age 65 (unmarried / other) | 2,050 / 1,650 | 2,100 / 1,700 | Rev. Proc. 2026-35 §3.15(3) |
| Ordinary brackets, all four statuses | 2026 table | 2027 table | Rev. Proc. 2026-35 §3.01 |
| LTCG 0% ceiling MFJ / single / MFS / HOH | 98,900 / 49,450 / 49,450 / 66,200 | 102,100 / 51,050 / 51,050 / 68,350 | Rev. Proc. 2026-35 §3.03 |
| LTCG 15% ceiling MFJ / single / MFS / HOH | 613,700 / 545,500 / 306,850 / 579,600 | 633,600 / 563,200 / 316,800 / 598,400 | Rev. Proc. 2026-35 §3.03 |
| AMT exemption MFJ / unmarried / MFS | 140,200 / 90,100 / 70,100 | 144,700 / 93,000 / 72,350 | Rev. Proc. 2026-35 §3.11 |
| AMT phase-out start MFJ / other | 1,000,000 / 500,000 | 1,031,900 / 515,950 | Rev. Proc. 2026-35 §3.11 |
| AMT phase-out end MFJ / unmarried / MFS | 1,280,400 / 680,200 / 640,200 | 1,321,300 / 701,950 / 660,650 | Rev. Proc. 2026-35 §3.11 |
| AMT 28% bracket (§55(b)(1)) | 244,500 | 252,500 | Rev. Proc. 2026-35 §3.11 |
| Child tax credit / refundable portion | 2,200 / 1,700 | 2,300 / 1,800 | IR-2026-133 |
| Social Security wage base | 184,500 | 192,300 | SSA |
| SEP / §415(c) dollar limit | 72,000 | 75,000 | Notice 2026-66 |
| SALT cap (MFS) | 40,400 (20,200) | 40,804 (20,402) | IRC §164(b)(6), 1% statutory escalator |
| SALT phase-out threshold (MFS) | 505,000 (252,500) | 510,050 (255,025) | IRC §164(b)(6) |
| IRA phase-out single / MFJ | 81,000–91,000 / 129,000–149,000 | 83,000–93,000 / 133,000–153,000 | Notice 2026-66 |
| IRA phase-out, spouse covered | 242,000–252,000 | 250,000–260,000 | Notice 2026-66 |
| EITC, all tables | 2026 table | 2027 table | Rev. Proc. 2026-35 §3.06 |
| EITC investment income limit | 12,200 | 12,600 | Rev. Proc. 2026-35 §3.06(2) |
| HSA self-only / family | 4,400 / 8,750 | 4,500 / 9,000 | Rev. Proc. 2026-24 §3.01 |
| Health FSA salary-reduction limit | 3,400 | 3,500 | IR-2026-133 |
| 401(k) elective deferral | 24,500 | 25,500 | Notice 2026-66, §402(g) |
| 401(k) age-50 catch-up | 8,000 | 8,500 | Notice 2026-66, §414(v)(2)(B)(i) |
| 401(k) age 60–63 catch-up | 11,250 | 11,750 | Notice 2026-66, §414(v)(2)(E)(i) |

## Federal figures deliberately unchanged

These are statutory, not indexed, so they carry forward:

- NIIT and Additional Medicare thresholds (200,000 / 250,000 / 125,000). IRC §§1411, 3101(b)(2); the per-employer withholding test under §3102(f)(1) stays at 200,000.
- Child tax credit phase-out thresholds (200,000 / 400,000).
- Passive activity loss special allowance (25,000, phasing 100,000 to 150,000).
- OBBBA senior deduction: 6,000 per qualifying filer, phase-out starting 75,000 / 150,000 at 6% per dollar.
- OBBBA tips (25,000), overtime (12,500 / 25,000), and auto loan interest (10,000) deductions, with their 150,000 / 300,000 and 100,000 / 200,000 thresholds.
- OBBBA non-itemizer charitable deduction (1,000 / 2,000).
- §68 itemized limitation at 2/37, per OBBBA §70111.
- HSA age-55 catch-up (1,000), IRC §223(b)(3)(B).

Rev. Proc. 2026-35 does not list §§224, 225, 163(h)(4), 164(b)(6), or the senior
deduction anywhere in its table of contents or text, which is the basis for
treating all of them as not inflation-indexed for 2027. SALT moves only because
its own statute provides a 1% annual step.

## Estimated tax due dates

Q1 Apr 15, 2027. Q2 Jun 15, 2027. Q3 Sep 15, 2027. Q4 **Jan 18, 2028**.

Q4 is not the usual January 15 because January 15, 2028 falls on a Saturday and
Monday January 17 is Martin Luther King Jr. Day, so IRC §7503 moves it to Tuesday
January 18. Return due dates in the Massachusetts and federal balance-due notes
likewise read April 18, 2028, since April 15, 2028 is a Saturday and Emancipation
Day is observed Monday April 17.

## State figures: 2026 amounts, flagged

No state had published 2027 inflation adjustments when this was built. All 13
state modules carry 2026 brackets, exemptions, standard deductions and thresholds,
including the Massachusetts surtax threshold of $1,107,750.

Statutory rates do not move with inflation, so those remain correct for 2027: the
MA 5% flat rate, its 8.5% short-term capital gain rate, the 4% surtax rate, and
the flat rates in IL, PA, NC, MI and CO.

`STATE_FIGURES_PENDING` in `do-io-2027.html` appends a visible notice to every
state's info box saying the 2027 figures are not published and the amounts shown
are 2026. To clear a state once it publishes, update its numbers and set
`published2027: true` on it; the notice then drops off automatically.

The graduated-rate states are where stale brackets actually distort a projection:
CA, NY, NJ, VA, MD, CT and OK. The flat-rate states are affected only through
their exemptions and standard deductions.

## Validation against professional tax software

The vendor projection report dated 01-Dec-26 ran all ten federal scenarios for
both 2026 and 2027, so the federal suite is validated rather than self-recorded.
`do-io-test-scenarios-2027.json` carries those figures with `validated: true`.

The first comparison run surfaced two real defects in this build. Both were the
same mistake: a parameter restated as a literal outside the `P` object, which the
rollover updated in `P` and missed at the duplicate.

**IRC §68 phasedown used the 2026 bracket threshold.** `itemPhaseThresh37` held a
second hard-coded copy of the 37% bracket thresholds. §68(a)(2) measures the
excess over the dollar amount at which the 37% bracket begins, so the phasedown
ran from $768,700 (MFJ 2026) instead of $793,650, over-reducing itemized
deductions by 2/37 × $24,950 = $1,349. Fixed by deriving the thresholds from
`P.brackets` rather than restating them. After the fix the two QBI scenarios match
the vendor's taxable income to the dollar.

**IRC §219(g) phase-out used the 2026 ranges.** `calcIRADed` hard-coded
81,000/91,000, 129,000/149,000 and 242,000/252,000 rather than reading `P.iraFull`,
`P.iraNone`, `P.iraSpFull` and `P.iraSpNone`. Fixed to read from `P`. This moved
the single scenario from $251 off to $1 off.

Two stale fallback literals were also cleaned up (`|| 640600` and `|| 1700`). They
could not fire, but they would have misled the next reader.

### Where do-io and the vendor still differ

| Scenario | do-io − vendor | Status |
|---|---|---|
| QBI test MFJ | +86 | Pre-existing, identical to the 2026 suite |
| QBI test Single | +98 | Pre-existing, identical to the 2026 suite |
| 2026 HOH | −867 | New; decomposed below |
| 2026 single | +1 | MAGI rounding in the §219(g) phase-out |

The HOH difference has three parts.

1. **The vendor's 2027 self-employment tax is wrong.** It reports $2,976 where
   do-io reports $2,009. W-2 wages of $225,500 exceed the entire 2027 OASDI base
   of $192,300, so IRC §1402(b)(1) leaves zero base for self-employment earnings
   and the correct tax is the Medicare portion only, 2.9% × $69,262.50 = $2,009.
   The $967 excess is exactly 12.4% × $7,800, the year-over-year increase in the
   wage base. The vendor's own 2026 column computes this correctly, so this
   appears to be new to its 2027 module. do-io is right.
2. **The §199A(i) minimum deduction.** The vendor allows $415; do-io allows
   nothing, because the floor was removed after it wrongly bumped a REIT-sourced
   deduction. Rev. Proc. 2026-35 §3.28(2) sets the §199A(i)(1)(B) minimum at $415
   for 2027 and the §199A(i)(2)(A) qualifying QBI threshold at $1,030. This
   scenario has $75,000 of active self-employment income, so the floor legitimately
   applies and **do-io under-deducts here**. See open items.
3. The balance is the −220 difference already recorded against the 2026 suite.

### Scenario 11: §68 and the §199A cap together

Added from the vendor detail report of 01-Dec-26. Inputs are identical to
`QBI test MFJ` except `qbi`, which carries the §199A(b) qualified business income
component of $140,000 (the lesser of 20% × $700,000 of QBI and 50% × $400,000 of
W-2 wages) instead of the §199A(i) floor. That makes the §199A(a)(2) overall cap
bind, so the §68 phasedown and the QBI cap interact. No other scenario in the
suite does that, which is why the stale §68 threshold was only caught indirectly.

do-io reports $131,887; the vendor reports $130,468. The entire difference is the
taxable income used for the §199A(a)(2) cap.

IRC §199A(e)(1), as amended by OBBBA §70111(b)(1), computes that taxable income
"without regard to section 68". §68 *reduces* itemized deductions, so disregarding
it means the deductions go in unreduced and taxable income comes out **lower**:

```
AGI                                      1,100,000
less itemized before §68                  (349,500)   10,000 SALT + 45,000 interest
                                                      + 294,500 charity
taxable income without regard to §68       750,500
less net capital gain                     (250,000)
                                           500,500  × 20% = 100,100 cap
```

do-io computes exactly that: `_taxableFor199A` of 750,500 and a cap of 100,100,
which binds against the $140,000 component.

The vendor worksheet (detail report page 15) shows taxable income before the QBI
deduction of $772,326. That is $1,100,000 less $327,674, and $327,674 is the
allowed itemized figure of $338,587 less the §68 reduction of $10,913 a second
time. In other words it **adds** the §68 reduction back to taxable income where
the statute requires it to be taken out. The sign is inverted, so the error is
twice the reduction, $21,826 of taxable income and $4,365 of QBI deduction.

This is the same defect observed earlier in the 2026 QBI worksheet, now pinned
down exactly. It runs in the taxpayer's favor, so the vendor understates tax by
$1,419 on these facts and do-io is both the conservative and, on this reading,
the correct figure.

Where a preparer could reasonably differ: this turns entirely on reading "without
regard to section 68" as directing that the unreduced itemized deductions be used.
That reading seems plain, since §68 operates only to reduce, but the figure is
large enough to be worth confirming before it is relied on.

### Wage Wizard and Massachusetts

Those two suites are still self-recorded against the 2027 build and carry
`validated: false`. The vendor report did not cover them.

### Year-specific scenario inputs

Two inputs in the federal scenarios are year-specific and were updated:
`iratp` (the IRA contribution, which was carrying the 2026 deductible amount) and
`qbi` ($400 to $415). Watch for these on the next rollover; they are inputs, not
parameters, so no sweep of the calculator will catch them.

## Open items

- **Revisit the §199A(i) removal.** Taking the floor out was right for the REIT
  case, since REIT dividends are a §199A(b)(1)(B) component rather than QBI from a
  trade or business, but it also removed the legitimate case. A taxpayer with
  active business income above the $1,030 threshold is entitled to the $415
  minimum and do-io now gives nothing. The planned QBI rework, an SSTB checkbox
  per spouse driving §199A off self-employment income, is what would let the
  calculator tell the two apart and apply the floor only where it belongs. This is
  now the highest-value item on that list.
- Confirm the OBBBA tips, overtime, auto loan and senior deduction amounts and
  thresholds against statute for 2027. Absence from Rev. Proc. 2026-35 is strong
  evidence they are unindexed, but it is inference rather than a positive cite.
- Audit the 2026 build for the same duplicated-literal pattern. Its copies happen
  to hold the correct 2026 figures so it computes correctly today, but the same
  two spots are fragile and should be derived from `P` there too.
- `amtBracket` is a single value (252,500). Married filing separately is actually
  half that, $126,250. Carried over from the 2026 build rather than introduced
  here; it understates AMT for an MFS filer above the threshold.
- Replace 2027 state figures as each state publishes, then clear its notice.
