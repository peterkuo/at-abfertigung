# HANDOFF — at-abfertigung

- **Status**: `PUBLISHED_AND_PUSHED` (`origin/main` updated with `v003`, T1-URGENT statutory remediation + `calculator-kit v1.2` upgrade)
- **Updated**: `2026-12-31`
- **Version**: `v003` (`version.js` & `tools/test-profile.json` synced)
- **Shell**: `calculator-kit v1.2` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: `tools/test-profile.json` (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates PASS via `run-all-gates.mjs at-abfertigung` (34/34 independent hand-calculated Oracles, 9 R230 checks, `stability-lint` 0 errors / 0 warnings, all 5 CDP PNGs `validMetrics: true, overflow: false`)
- **Independent Jury 2.2 Audit**: **R1 PASS — `97/100`** (`P0: 0, P1: 0, P2: 2`)

## T1-URGENT Statutory Remediation Summary
- **Fixed**: Legacy `at-abfertigung` previously omitted **Abfertigung Alt (AngG § 23)** completely.
- **Implemented**: Unified single-source-of-truth `tools/calculator-kit/descriptor.json` supporting BOTH:
  - **Abfertigung Neu (BMSVG)**: 1.53% employer contribution from Month 2 on 14× or 12× gross salary, 36-month cash payout eligibility (`§ 14(2) BMSVG`), 6% flat wage tax (`§ 67 EStG`) vs. 0% tax-free BV-Kasse preservation/transfer (`Rucksackprinzip`).
  - **Abfertigung Alt (AngG § 23)**: Pre-2003 statutory scale (`>=3y: 2`, `>=5y: 3`, `>=10y: 4`, `>=15y: 6`, `>=20y: 9`, `>=25y: 12` monthly salaries), `€0` forfeiture on employee resignation (`§ 23 Abs. 7 AngG`), and 6% flat wage tax (`§ 67 EStG`).
- **Upgraded**: Single-engine `calc.js` via `compile-calc.mjs`, 34 hand-calculated Oracles via `expand-oracles.mjs`, trilingual `de` (default) / `en` / `zh-TW` UI on locked `v1.1.0-shell`, and SHA-256 CSP `offline.html`.
