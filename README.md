# Do-io — 2026 Tax Planning Calculator

A free tax planning tool from do-io.tax. It is not approved or endorsed by any CPA or
licensed tax professional.

A federal and state tax projection tool for the 2026 tax year. One self-contained HTML
file: no build step, no dependencies, no accounts, nothing to install. Every calculation
runs in your browser, and the file makes **no network calls of any kind**.

**Run it:** [open the calculator](https://ai-lab-for-accountants.github.io/do-io/)

**Author and lead maintainer:** Denise Yelvington ([do-io.tax](https://do-io.tax))
**Version:** 2026.1.0 · **Tax year:** 2026

> Do-io is a planning and estimation tool, not tax advice. It does not replace filing a
> return with any federal or state tax authority. Provided as is, without warranty of any
> kind. Confirm results with a tax professional before anyone relies on them.

## What it does

- **Federal 2026 engine** (post-OBBBA, Pub. L. 119-21). All four bracket schedules,
  LTCG and qualified dividend stacking, AMT, NIIT, additional Medicare, SE tax, SEP and
  SEHI ordering, IRA deduction with MAGI phase-outs, HSA limits including the married
  shared family limit, Social Security taxability, §469 and §1211(b) limits, CTC/ACTC,
  EITC, dependent care credit, QBI with the §199A(a)(2) ceiling, and the OBBBA senior,
  tips, overtime, auto-loan, non-itemizer charitable, SALT cap and §68 provisions.
- **Wage Wizard.** Paystub-based year-end W-2 projection, with 401(k)/HSA/FSA limits,
  Box 1 versus Box 5 handling, and SECURE 2.0 Roth catch-up logic.
- **Estimated quarterly payments** with the §6654 current-year and prior-year safe harbors.
- **State modules.** Massachusetts is validated. Twelve others are scaffolds; see below.

## How reliable is it, honestly

That question deserves a real answer, so there is a whole page for it:
**[COVERAGE.md](COVERAGE.md)** lists what the engine covers, what it does not model, the
one known difference, and the approximations that are still open.

The short version:

- Every hardcoded 2026 figure was verified against primary authority (Rev. Proc. 2025-32,
  IRS Notice 2025-67, SSA, and the OBBBA statutory text).
- The federal engine went through an independent line-by-line code review. Findings were
  fixed, not disclosed away.
- A regression harness of 31 scenarios, all built on invented figures, runs automatically
  on every commit and every pull request. If it fails, the change does not merge.

## State status

Only Massachusetts has been built by someone licensed in that state and tested against
professional tax software.
**The other twelve are scaffolds**: a starting point for a state builder, not a reliable
calculation. In the app they are hidden until you tick "show states that are not yet
validated," and once selected they carry a warning on screen and on printed output.

| State | Status | Built by |
|---|---|---|
| Massachusetts | **Validated** | Someone licensed in Massachusetts |
| California | Scaffold | unclaimed |
| Colorado | Scaffold | unclaimed |
| Connecticut | Scaffold | unclaimed |
| Illinois | Scaffold | unclaimed |
| Maryland | Scaffold | unclaimed |
| Michigan | Scaffold | unclaimed |
| New Jersey | Scaffold | unclaimed |
| New York | Scaffold | unclaimed |
| North Carolina | Scaffold | unclaimed |
| Oklahoma | Scaffold | unclaimed |
| Pennsylvania | Scaffold | unclaimed |
| Virginia | Scaffold | unclaimed |

## Claim your state

If you know one of those states well, that scaffold is yours to take. Every state has
an open issue on this repository. Comment on it to claim it, and read
[CONTRIBUTING.md](CONTRIBUTING.md) first: state modules ship with test scenarios validated
in professional tax software, using invented figures only. You can be credited by name or, like the Massachusetts module,
anonymously.

Massachusetts is the worked example. Read that module and its fourteen test scenarios to
see the shape of a finished state.

## Privacy

Financial figures only. No name, no Social Security number, no identifier of any kind is
requested or stored. Nothing leaves your browser. There are no scripts, fonts, analytics,
or beacons fetched from anywhere: fonts are embedded in the file itself. The only outbound
traffic is a link you click.

## Working in this repository

- **The filename stays stable.** `do-io-2026.html` is the application. Git history tracks
  versions, so there are no more `v10.18.1`-style filenames. Say what changed in the commit
  message.
- **Version and disclaimer live in one place.** `DOIO_META` near the top of the script
  carries the version, tax year, attribution, disclaimer and per-state status, and the
  footer and printed output read from it. Change it there, not in the markup.
- **Never commit client data.** The tool is deliberately PII-free and stays that way. Test
  scenarios use invented figures only.
- **Run the tests:** `npm install && npm test`.

## License

MIT. See [LICENSE](LICENSE). The embedded DM Sans font is licensed separately under the
SIL Open Font License 1.1; see [licenses/OFL-DM-Sans.txt](licenses/OFL-DM-Sans.txt).

Copyright (c) 2026 Denise Yelvington.

Hosted by [AI Lab for Accountants](https://github.com/AI-Lab-for-Accountants) as a
community build. The author retains authorship and remains lead maintainer.
