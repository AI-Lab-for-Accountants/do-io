# Contributing to Do-io

Do-io's promise is that its tax logic is tested against professional tax software, and
that it says out loud what it does not do. Do-io is not approved or endorsed by any CPA
or licensed tax professional, and nothing in this process changes that. Everything below exists to keep that true.

## The four rules

1. **A state module is built by someone licensed in that state.**
   Not the maintainers, not a general reviewer. Someone who carries a license in the
   jurisdiction the module calculates. Credit can be by name or anonymous, as with
   Massachusetts.
2. **Every tax-logic change cites its authority.** The IRC section, revenue procedure,
   state statute, or the specific form and worksheet, in the code comment next to the
   change and in the pull request.
3. **Every change is reviewed before merge. No exceptions, maintainers included.**
4. **No client data, ever.** Test scenarios use invented figures only.

## Claiming a state

Each state has an open issue. Comment to claim it, so two people do not build the same
module twice.

You are inheriting a scaffold, not a draft. Read the Massachusetts module first: it is the
worked example, and its fourteen test scenarios show the expected shape.

## What a state module ships with

- **The module itself**, in the `STATES` object, with a header comment crediting you as
  author (by name, or anonymously as someone licensed in that state) and citing the controlling authority for each rule.
- **Test scenarios** in `do-io-test-scenarios.json`, validated against professional tax
  software, using invented figures. A module without scenarios cannot be validated and
  will stay a scaffold.
- **A "not modeled" list** in the pull request. Say what you left out. That list goes into
  [COVERAGE.md](COVERAGE.md) verbatim. Omissions are fine. Silent omissions are not.
- **A status entry.** Add your state to `DOIO_META.stateStatus` as `validated` only when the
  module was built by someone licensed in that state and its scenarios pass, and update the table in the README.

## Who built it

Every validated module says it was built by someone licensed in that state, in the module
header and in the README table. You can be named or stay anonymous, as the Massachusetts
module does. That credit says who built it. It is not an approval or endorsement of the
results, and Do-io makes no such claim.

## Federal engine changes

Same rules, plus: run the full harness locally and paste the result in the pull request.
A change that moves a number without a cited authority will not merge.

## Running the tests

```
npm install
npm test
```

The harness loads the actual HTML file in jsdom and drives the real UI, so it tests what
ships. It exits nonzero on failure, and GitHub Actions runs it on every push and pull
request. A red build does not merge.

Scenarios carry a `known_delta` field where a difference is understood and accepted. If you
add one, document why in the scenario and add it to COVERAGE.md.

## Annual parameter update

The big yearly event, each fall for the following tax year. Parameters live in the `P`
object and the state modules; the harness plus the citation comments make this a bounded,
verifiable task rather than a rewrite. Bump `DOIO_META.version` and `DOIO_META.taxYear` in
the same pull request.

## What we will turn down

- Tax logic without a citation.
- A state module from someone not licensed in that state.
- Scenarios built from real taxpayer data. This is not negotiable, and it is why every
  scenario in the repository is invented.
- Anything that adds a network call. The tool fetches nothing, and that claim has to stay
  literally true.
