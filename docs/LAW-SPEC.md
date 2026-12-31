# LAW-SPEC: Austria Abfertigung Neu (1.53% BMSVG) & Abfertigung Alt Severance (`at-abfertigung`)

## 1. Metadata & Effective Window
- **App Slug**: `at-abfertigung`
- **Jurisdiction**: Austria (AT — BMAW / Arbeiterkammer / ÖGK)
- **Statute / Scheme**: BMSVG (Abfertigung Neu: 1.53% Employer Contribution From Month 2 on 14 Salaries) & AngG § 23 (Abfertigung Alt: 2–12 Monthly Salaries for Pre-2003 Contracts), Both Subject to 6% Flat Tax (§ 67 EStG)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Arbeiterkammer Österreich | Abfertigung Neu (BMSVG 1,53 % Beitrag ab 2. Monat & 6 % Lohnsteuer) | https://www.arbeiterkammer.at/beratung/arbeitundrecht/abfertigung/Abfertigung_Neu.html |
| S2 | Arbeiterkammer Österreich | Abfertigung Alt (2 bis 12 Monatsentgelte nach Dienstjahren & Verlust bei Selbstkündigung) | https://www.arbeiterkammer.at/beratung/arbeitundrecht/abfertigung/Abfertigung_Alt.html |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `regime` | enum | `neu` \| `alt` | `neu` | `neu` for contracts starting `>= 2003-01-01`; `alt` for contracts `< 2003-01-01`. |
| `monthlyGrossEur` | number | `> 0` | `4000` | Regular monthly gross salary in EUR (14 salaries/year for annual BMSVG base). |
| `serviceYears` | integer | `>= 0` | `10` | Completed years of continuous service. |
| `terminationType` | enum | `employer_dismissal` \| `mutual_agreement` \| `employee_resignation` | `employer_dismissal` | Under `alt`, `employee_resignation` forfeits statutory severance (`€0`). |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **Abfertigung Neu (BMSVG)**: Employer contributes **`1.53%`** of gross pay (including 13th/14th special payments) from Month 2 onward (`annualBmsvg = monthlyGrossEur * 14 * 0.0153`). Payout taxed at flat **`6%`**.
2. **Abfertigung Alt Scale (Eligible Termination)**: `>=3y`: `2`, `>=5y`: `3`, `>=10y`: `4`, `>=15y`: `6`, `>=20y`: `9`, `>=25y`: `12` monthly salaries; taxed at flat **`6%`**.

### 3.3 Exact Calculation Algorithm
```text
annualBmsvgContribEur = round2(monthlyGrossEur * 14 * 0.0153)
altMonths = (terminationType == 'employee_resignation') ? 0 : (serviceYears >= 25 ? 12 : serviceYears >= 20 ? 9 : serviceYears >= 15 ? 6 : serviceYears >= 10 ? 4 : serviceYears >= 5 ? 3 : serviceYears >= 3 ? 2 : 0)
altGrossEur = round2(monthlyGrossEur * altMonths)
netAfter6PctTaxEur = round2(grossPayoutEur * 0.94)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Abfertigung Neu, €4,000/mo × 14 salaries -> 1.53% annual BMSVG = €856.80)**: `regime=neu, monthlyGrossEur=4000, annualBmsvgContribEur=856.8` (S1).
2. **Case 2 (Abfertigung Neu payout €10,000 -> 6% flat tax €600 -> net €9,400.00)**: `grossPayoutEur=10000, taxEur=600, netAfter6PctTaxEur=9400` (S1).
3. **Case 3 (Abfertigung Alt, 10 yrs, employer dismissal, €4,000/mo -> 4 months = €16,000 gross, net €15,040.00)**: `regime=alt, serviceYears=10, terminationType=employer_dismissal, monthlyGrossEur=4000, altGrossEur=16000, netAfter6PctTaxEur=15040` (S2).
4. **Case 4 (Abfertigung Alt, 25 yrs, employer dismissal, €4,000/mo -> 12 months = €48,000 gross, net €45,120.00)**: `regime=alt, serviceYears=25, terminationType=employer_dismissal, monthlyGrossEur=4000, altGrossEur=48000, netAfter6PctTaxEur=45120` (S2).
5. **Case 5 (Abfertigung Alt, 10 yrs, employee resignation -> €0 statutory severance)**: `regime=alt, serviceYears=10, terminationType=employee_resignation, altGrossEur=0` (S2).

## 5. Uncertainties & Open Questions
- Runtime audit (`MISMATCH`, `HIGH`): BMSVG Neu `1.53%` (`€856.80/yr` on `€4,000×14`) and `6%` flat tax (`€600` / `€9,400` net on `€10,000`) match in `calc.js` (lines 12-13, 189, 221-222), but Abfertigung Alt (AngG § 23 Cases 3-5: 4m `€16k`, 12m `€48k`, resignation `€0`) is completely absent from `calc.js` and `index.html`.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Austria Abfertigung Neu (1.53% BMSVG) and Abfertigung Alt (2-12 months scale, 6% flat tax) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): calc.js matches BMSVG Neu 1.53% and 6% tax (Cases 1-2) but completely omits Abfertigung Alt (AngG § 23 Cases 3-5). | S1, S2 |
