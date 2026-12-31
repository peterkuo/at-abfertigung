# LAW-SPEC: Austria Abfertigung Neu (1.53% BMSVG) & Abfertigung Alt Severance (`at-abfertigung`)

## 1. Metadata & Effective Window
- **App Slug**: `at-abfertigung`
- **Jurisdiction**: Austria (AT — BMAW / Arbeiterkammer / ÖGK)
- **Statute / Scheme**: BMSVG (Abfertigung Neu: 1.53% Employer Contribution From Month 2 on 14 or 12 Salaries) & AngG § 23 (Abfertigung Alt: 2–12 Monthly Salaries for Pre-2003 Contracts), Both Subject to 6% Flat Tax (§ 67 EStG)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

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
| `terminationType` | enum | `employer_dismissal` \| `mutual_agreement` \| `employee_resignation` | `employer_dismissal` | Under `alt`, `employee_resignation` forfeits statutory severance (`€0`). Under `neu`, capital stays in BV-Kasse (`isCashPayoutEligible = false`). |
| `salariesPerYear` | enum | `14` \| `12` | `14` | Annual salary multiplier for BMSVG contribution base (`14` standard AT incl. 13th/14th; `12` without special payments). |
| `monthlyGrossEur` | number | `0..1000000` | `4000.00` | Regular monthly gross salary in EUR (ungrouped, max 2 decimals). |
| `serviceYears` | integer | `0..50` | `10` | Completed years of continuous service. |
| `priorFundBalanceEur` | number | `0..1000000` | `0.00` | Optional existing BV-Kasse balance carried over (EUR, applies to `neu` only). |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **Abfertigung Neu (BMSVG)**: Employer contributes **`1.53%`** of gross pay (including 13th/14th special payments) from Month 2 onward (`annualBmsvgContribEur = round2(monthlyGrossEur * salariesPerYear * 0.0153)`). Over `serviceYears >= 1`, contributory months = `serviceYears * 12 - 1` (Month 1 exempt per § 6(1) BMSVG). Cash payout requires `>= 36` contributory months and non-resignation exit (§ 14(2) BMSVG); otherwise capital remains tax-free in BV-Kasse (Rucksackprinzip). Cash payout is taxed at flat **`6%`** (§ 67 EStG); transfer to pension fund/BV-Kasse is **`0%`** tax.
2. **Abfertigung Alt Scale (AngG § 23, Eligible Termination)**: `>=3y`: `2`, `>=5y`: `3`, `>=10y`: `4`, `>=15y`: `6`, `>=20y`: `9`, `>=25y`: `12` monthly salaries; employee resignation (`Selbstkündigung`) yields `0` months (`€0`). Payout taxed at flat **`6%`** (§ 67 EStG).

### 3.3 Exact Calculation Algorithm
```text
# Abfertigung Neu (BMSVG)
annualBmsvgContribEur = (regime == 'neu') ? round2(monthlyGrossEur * salariesPerYear * 0.0153) : 0
currentContribMonths = (serviceYears > 0) ? (serviceYears * 12 - 1) : 0
accruedNeuContribEur = (regime == 'neu') ? round2(annualBmsvgContribEur * currentContribMonths / 12) : 0
neuGrossCapitalEur = accruedNeuContribEur + priorFundBalanceEur

# Abfertigung Alt (AngG § 23)
altMonths = (regime != 'alt' || terminationType == 'employee_resignation') ? 0 : (
  serviceYears >= 25 ? 12 : serviceYears >= 20 ? 9 : serviceYears >= 15 ? 6 :
  serviceYears >= 10 ? 4 : serviceYears >= 5 ? 3 : serviceYears >= 3 ? 2 : 0
)
altGrossEur = round2(monthlyGrossEur * altMonths)

# Unified Payout & 6% Flat Tax (§ 67 EStG)
grossPayoutEur = (regime == 'neu') ? neuGrossCapitalEur : altGrossEur
taxEur = round2(grossPayoutEur * 0.06)
netAfter6PctTaxEur = grossPayoutEur - taxEur
taxFreeTransferEur = (regime == 'neu') ? neuGrossCapitalEur : 0
isCashPayoutEligible = (regime == 'neu')
  ? (terminationType != 'employee_resignation' && currentContribMonths >= 36)
  : (altMonths > 0)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Abfertigung Neu, €4,000/mo × 14 salaries -> 1.53% annual BMSVG = €856.80)**: `regime=neu, monthlyGrossEur=4000, salariesPerYear=14 -> annualBmsvgContribEur=856.80` (S1).
2. **Case 2 (Abfertigung Neu payout €10,000 -> 6% flat tax €600 -> net €9,400.00)**: `regime=neu, serviceYears=0, priorFundBalanceEur=10000 -> grossPayoutEur=10000.00, taxEur=600.00, netAfter6PctTaxEur=9400.00` (S1).
3. **Case 3 (Abfertigung Alt, 10 yrs, employer dismissal, €4,000/mo -> 4 months = €16,000 gross, net €15,040.00)**: `regime=alt, serviceYears=10, terminationType=employer_dismissal, monthlyGrossEur=4000 -> altMonths=4, grossPayoutEur=16000.00, taxEur=960.00, netAfter6PctTaxEur=15040.00` (S2).
4. **Case 4 (Abfertigung Alt, 25 yrs, employer dismissal, €4,000/mo -> 12 months = €48,000 gross, net €45,120.00)**: `regime=alt, serviceYears=25, terminationType=employer_dismissal, monthlyGrossEur=4000 -> altMonths=12, grossPayoutEur=48000.00, taxEur=2880.00, netAfter6PctTaxEur=45120.00` (S2).
5. **Case 5 (Abfertigung Alt, 10 yrs, employee resignation -> €0 statutory severance)**: `regime=alt, serviceYears=10, terminationType=employee_resignation -> altMonths=0, grossPayoutEur=0.00, taxEur=0.00, netAfter6PctTaxEur=0.00` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Austria Abfertigung Neu (1.53% BMSVG) and Abfertigung Alt (2-12 months scale, 6% flat tax) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found MISMATCH (HIGH): calc.js matches BMSVG Neu 1.53% and 6% tax (Cases 1-2) but completely omits Abfertigung Alt (AngG § 23 Cases 3-5). | S1, S2 |
| 2026-12-31 | calculator-kit-v1.2-remediation | `verified-enacted-in-force` | Fixed T1-URGENT omission by implementing full Abfertigung Alt (AngG § 23: 2–12 months scale, resignation €0 forfeiture) alongside Abfertigung Neu (BMSVG 1.53% from Month 2, 36-month eligibility, 6% flat tax vs 0% transfer) in single-source-of-truth descriptor.json and 34 hand-calculated Oracles. | S1, S2 |
