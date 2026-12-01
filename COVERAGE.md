# What Do-io covers, and what it does not

Do-io is a planning and estimation tool for the 2026 tax year. It is not tax advice, it
does not prepare or file a return, and it carries no warranty. This page says plainly what
is inside the calculation and what is outside it, including the items that are still open.

Version 2026.1.0 · Tax year 2026

## What the federal engine covers

All four bracket schedules; long-term capital gain and qualified dividend stacking; AMT;
net investment income tax; additional Medicare tax; self-employment tax; SEP and
self-employed health insurance ordering; the IRA deduction with MAGI phase-outs and
age-based limits; HSA contribution limits including the married shared family limit under
§223(b)(5); Social Security taxability; the §469 passive activity loss limit and the
§1211(b) capital loss limit; the child tax credit and additional child tax credit; earned
income credit; dependent care credit; QBI with the §199A(a)(2) overall ceiling; and the
OBBBA provisions, meaning the senior, tips, overtime and auto-loan deductions, the
non-itemizer charitable deduction, the SALT cap with its phase-out, and the §68 itemized
limitation. Estimated quarterly payments use the §6654 safe harbors on both the
current-year and prior-year bases.

The Wage Wizard projects a year-end W-2 from a paystub, enforces the 401(k), HSA and FSA
limits, distinguishes Box 1 from Box 5, and applies the SECURE 2.0 Roth catch-up rule.

Every hardcoded 2026 figure was verified against primary authority: Rev. Proc. 2025-32,
IRS Notice 2025-67, the Social Security Administration wage base, and the OBBBA statutory
text.

## What the federal engine does not model

A preparer may reasonably expect these, and they are not here:

- Solo 401(k) employee elective deferral. Only the employer and SEP piece is modeled, so a
  solo 401(k) filer's contribution room is understated.
- Kiddie tax (§1(g)).
- Education credits (AOTC and LLC), saver's credit, residential energy credit, adoption
  credit, and the premium tax credit / APTC.
- Capital loss carry-**in**. The tool computes a §1211(b) carryforward going out but does
  not accept one coming in.
- Excess Social Security withholding credit.
- Form 5329 penalties and household employment tax.

## Known differences

- **Medicare wages on manual entry.** The manual wage field is Box 1 only. Form 8959
  (additional Medicare tax) is computed from Box 5, so a filer whose Box 5 differs from
  Box 1 can be off. The Wage Wizard path computes Box 5 correctly; only direct manual
  entry is affected. One regression scenario carries a documented delta of $220 for this
  reason.

## Disclosed approximations

These are deliberate, and they stay listed here while they remain open:

- **QBI in the §68 phasedown base.** The phasedown base reads the QBI figure as entered
  rather than the capped value, because capping it creates a circular calculation
  (phasedown to itemized to deduction taken to taxable income to cap). The residual error
  runs in the taxpayer's favor, is bounded at 2% of the excess of entered QBI over the
  cap, and only arises when the cap binds, the filer itemizes, and they are in the 37%
  bracket.
- **Prior-year AGI for the §6654 safe harbor.** §6654(d)(1)(C) tests prior-year AGI. The
  tool offers a prior-year AGI override; if it is left blank, the current-year figure
  stands in as a proxy.
- **Effective rate.** Two figures are shown and labelled: income tax over AGI, and total
  federal tax over AGI. Neither is a marginal rate.

## State modules

Only Massachusetts has been built by someone licensed in that state and tested against
professional tax software,
with test scenarios behind it that run on every change. The other twelve states are
scaffolds: a starting point for a state builder, not a reliable calculation. They are
hidden in the app until you ask to see them, and they carry a warning on screen and on
printed output when selected.

| State | Status | Built by |
|---|---|---|
| Massachusetts | **Validated** | Someone licensed in Massachusetts |
| California, Colorado, Connecticut, Illinois, Maryland, Michigan, New Jersey, New York, North Carolina, Oklahoma, Pennsylvania, Virginia | Scaffold | none yet |

### Massachusetts: not modeled

From the author's own build notes:

- Collectibles, taxed at 12% within Part A, and pre-1996 installment sales.
- The build carries a single taxable income figure rather than three separate Parts, so
  for the surtax the Parts are not floored individually. DOR treats a negative Part as
  zero and does not allow it to reduce another Part. This is much closer than the prior
  AGI base but is still an approximation.
- The DOR worksheet that enforces the $2,000 aggregate capital loss offset is not
  published separately. The Schedule B and Schedule D faces each say "not more than
  $2,000" without mentioning the aggregate; the aggregate lives in G.L. c. 62 §2(c)(4) and
  is what this build implements. Worth obtaining the worksheet before relying on the case
  where a taxpayer has both a Part A and a Part C loss in the same year.
- All form and schedule line references are to the 2025 forms. DOR had not released 2026
  Massachusetts personal income tax forms as of August 14, 2026. The dollar amounts used
  are statutory and unindexed, except the surtax threshold, which DOR has published for
  2026.

## Privacy

The tool takes financial figures only. It asks for no name, Social Security number, or
other identifier. Every calculation runs in your browser. The file makes no network calls
of any kind: no scripts, fonts, analytics, or beacons are fetched, and nothing is sent
anywhere. The only outbound traffic is a link you click yourself.

## A note on downloaded copies

Only the hosted version is maintained. A downloaded or embedded copy stops receiving
corrections the day you save it.
