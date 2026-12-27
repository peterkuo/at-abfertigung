'use strict';

const LAW_META = Object.freeze({
  region: 'AT',
  taxYear: '2025-2026',
  effectiveFrom: '2025-01-01',
  reviewDue: '2027-01-01',
  authority: 'BMAW / USP Austria (BMSVG § 6, § 14, § 17 & § 67 Abs. 3 EStG)',
  officialUrl: 'https://www.usp.gv.at/themen/mitarbeiter/arbeitsrecht/abfertigung-neu.html'
});

const CONTRIBUTION_RATE_BP = 153; // 1.53% = 153 basis points
const PAYOUT_TAX_RATE_PCT = 6;    // 6% flat Lohnsteuer (§ 67 Abs. 3 EStG)
const MIN_ELIGIBLE_MONTHS = 36;   // 3 Einzahlungsjahre (§ 14 Abs. 2 BMSVG)

const EXIT_REASONS = Object.freeze([
  { id: 'employer_termination', qualifiesIf36: true, alwaysQualifies: false },
  { id: 'mutual', qualifiesIf36: true, alwaysQualifies: false },
  { id: 'fixed_term', qualifiesIf36: true, alwaysQualifies: false },
  { id: 'employee_resignation', qualifiesIf36: false, alwaysQualifies: false },
  { id: 'retirement', qualifiesIf36: true, alwaysQualifies: true },
  { id: 'justified_dismissal', qualifiesIf36: false, alwaysQualifies: false }
]);

const PRESETS = Object.freeze({
  standard: {
    grossMonthlyCents: 340000,
    salariesPerYear: 14,
    startDate: '2021-04-01',
    endDate: '2026-03-31',
    priorMonths: 0,
    priorBalanceCents: 0,
    annualReturnBps: 0,
    exitReason: 'employer_termination',
    firstMonthExempt: true,
    parentalPartTime: false,
    fiveYearDormant: false
  },
  shortTenure: {
    grossMonthlyCents: 295000,
    salariesPerYear: 14,
    startDate: '2024-06-01',
    endDate: '2026-03-31',
    priorMonths: 6,
    priorBalanceCents: 65000,
    annualReturnBps: 150,
    exitReason: 'employer_termination',
    firstMonthExempt: true,
    parentalPartTime: false,
    fiveYearDormant: false
  },
  resignation: {
    grossMonthlyCents: 410000,
    salariesPerYear: 14,
    startDate: '2020-01-01',
    endDate: '2026-03-31',
    priorMonths: 0,
    priorBalanceCents: 0,
    annualReturnBps: 200,
    exitReason: 'employee_resignation',
    firstMonthExempt: true,
    parentalPartTime: false,
    fiveYearDormant: false
  }
});

function defaultState() {
  return { ...PRESETS.standard };
}

function emptyState() {
  return {
    grossMonthlyCents: 0,
    salariesPerYear: 14,
    startDate: '2023-01-01',
    endDate: '2026-03-31',
    priorMonths: 0,
    priorBalanceCents: 0,
    annualReturnBps: 0,
    exitReason: 'employer_termination',
    firstMonthExempt: true,
    parentalPartTime: false,
    fiveYearDormant: false
  };
}

function parseIsoDateUtc(str) {
  if (typeof str !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const ms = Date.UTC(y, mo - 1, d);
  const dt = new Date(ms);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return { y, m: mo, d, ms };
}

function daysInMonthUtc(year, month1to12) {
  return new Date(Date.UTC(year, month1to12, 0)).getUTCDate();
}

function isLawReviewDue(nowDate = new Date()) {
  const due = parseIsoDateUtc(LAW_META.reviewDue);
  if (!due) return false;
  const todayUtc = Date.UTC(nowDate.getUTCFullYear(), nowDate.getUTCMonth(), nowDate.getUTCDate());
  return todayUtc > due.ms;
}

/**
 * Computes inclusive calendar months and pro-rata contribution basis points (10000 = 1 month)
 * purely via Date.UTC() to avoid DST +/-1 day drift.
 */
function utcDateSpan(startStr, endStr) {
  const s = parseIsoDateUtc(startStr);
  const e = parseIsoDateUtc(endStr);
  if (!s || !e || e.ms < s.ms) {
    return { valid: false, calendarDays: 0, calendarMonths: 0, exactMonthsBp: 0, firstMonthBp: 0 };
  }
  const calendarDays = Math.floor((e.ms - s.ms) / 86400000) + 1;
  const calendarMonths = (e.y - s.y) * 12 + (e.m - s.m) + 1;
  const sDays = daysInMonthUtc(s.y, s.m);
  const eDays = daysInMonthUtc(e.y, e.m);

  let exactMonthsBp = 0;
  let firstMonthBp = 0;
  if (s.y === e.y && s.m === e.m) {
    exactMonthsBp = Math.round(((e.d - s.d + 1) * 10000) / sDays);
    firstMonthBp = exactMonthsBp;
  } else {
    firstMonthBp = Math.round(((sDays - s.d + 1) * 10000) / sDays);
    const lastMonthBp = Math.round((e.d * 10000) / eDays);
    const fullMiddle = Math.max(0, calendarMonths - 2);
    exactMonthsBp = firstMonthBp + fullMiddle * 10000 + lastMonthBp;
  }
  return { valid: true, calendarDays, calendarMonths, exactMonthsBp, firstMonthBp };
}

function parseEuroToCents(raw) {
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw) || raw < 0) return 0;
    return Math.round(raw * 100);
  }
  if (typeof raw !== 'string') return 0;
  let s = raw.replace(/[^\d.,]/g, '').trim();
  if (!s) return 0;
  const lastComma = s.lastIndexOf(',');
  const lastDot = s.lastIndexOf('.');
  if (lastComma !== -1 && lastDot !== -1) {
    if (lastComma > lastDot) {
      s = s.replace(/\./g, '').replace(',', '.');
    } else {
      s = s.replace(/,/g, '');
    }
  } else if (lastComma !== -1) {
    const after = s.length - lastComma - 1;
    s = after <= 2 ? s.replace(',', '.') : s.replace(/,/g, '');
  } else if (lastDot !== -1) {
    const dots = (s.match(/\./g) || []).length;
    const after = s.length - lastDot - 1;
    if (dots > 1 || after === 3) {
      s = s.replace(/\./g, '');
    }
  }
  const num = Number(s);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.min(Math.round(num * 100), 99999999999);
}

function formatEuroCents(cents, lang = 'de') {
  const safe = Number.isFinite(cents) ? Math.round(cents) : 0;
  const abs = Math.abs(safe);
  const euros = Math.floor(abs / 100);
  const rem = String(abs % 100).padStart(2, '0');
  const sepThousands = lang === 'de' ? '.' : ',';
  const sepDecimal = lang === 'de' ? ',' : '.';
  const intStr = String(euros).replace(/\B(?=(\d{3})+(?!\d))/g, sepThousands);
  const sign = safe < 0 ? '−' : '';
  return `${sign}${intStr}${sepDecimal}${rem} €`;
}

function calculateAbfertigung(inputState) {
  const st = { ...defaultState(), ...(inputState || {}) };
  const grossMonthlyCents = Math.max(0, Math.round(Number(st.grossMonthlyCents) || 0));
  const salariesPerYear = st.salariesPerYear === 12 ? 12 : 14;
  const priorMonths = Math.max(0, Math.min(600, Math.round(Number(st.priorMonths) || 0)));
  const priorBalanceCents = Math.max(0, Math.round(Number(st.priorBalanceCents) || 0));
  const annualReturnBps = Math.max(0, Math.min(1500, Math.round(Number(st.annualReturnBps) || 0)));
  const firstMonthExempt = Boolean(st.firstMonthExempt);
  const parentalPartTime = Boolean(st.parentalPartTime);
  const fiveYearDormant = Boolean(st.fiveYearDormant);
  const reasonObj = EXIT_REASONS.find(r => r.id === st.exitReason) || EXIT_REASONS[0];

  const span = utcDateSpan(st.startDate, st.endDate);
  const calendarMonths = span.valid ? span.calendarMonths : 0;
  const contribMonthsCurrent = span.valid
    ? Math.max(0, calendarMonths - (firstMonthExempt ? 1 : 0))
    : 0;
  const contribMonthsBp = span.valid
    ? Math.max(0, span.exactMonthsBp - (firstMonthExempt ? span.firstMonthBp : 0))
    : 0;
  const totalContribMonths = priorMonths + contribMonthsCurrent;

  // Monthly effective contribution in integer cents: gross * salaries * 1.53% / 12
  const annualGrossCents = grossMonthlyCents * salariesPerYear;
  const annualContribCents = Math.round((annualGrossCents * CONTRIBUTION_RATE_BP) / 10000);
  const monthlyEffectiveContribCents = Math.round((annualGrossCents * CONTRIBUTION_RATE_BP) / (12 * 10000));

  // Total employer contributions across exact contribution months (pro-rata via basis points)
  const employerContribCents = Math.round((annualGrossCents * CONTRIBUTION_RATE_BP * contribMonthsBp) / (12 * 10000 * 10000));

  // Optional net fund return projection (effective monthly compounding)
  let grossCapitalCents = priorBalanceCents + employerContribCents;
  if (annualReturnBps > 0 && contribMonthsCurrent > 0) {
    const monthlyRate = Math.pow(1 + annualReturnBps / 10000, 1 / 12) - 1;
    let bal = priorBalanceCents;
    const perMonthAvgCents = contribMonthsCurrent > 0
      ? Math.round(employerContribCents / contribMonthsCurrent)
      : 0;
    let allocated = 0;
    for (let i = 0; i < contribMonthsCurrent; i++) {
      const add = i === contribMonthsCurrent - 1
        ? employerContribCents - allocated
        : perMonthAvgCents;
      allocated += add;
      bal += add;
      bal += Math.round(bal * monthlyRate);
    }
    grossCapitalCents = bal;
  }

  const principalCents = priorBalanceCents + employerContribCents;
  const investmentGainCents = grossCapitalCents - principalCents;

  // 6% tax vs tax-free transfer (zero-cent discrepancy: tax + net === gross)
  const taxCents = Math.round((grossCapitalCents * PAYOUT_TAX_RATE_PCT) / 100);
  const netPayoutCents = grossCapitalCents - taxCents;
  const transferCents = grossCapitalCents;
  const taxSavedCents = taxCents;

  // Eligibility check (§ 14 Abs. 2 BMSVG)
  const has36Months = totalContribMonths >= MIN_ELIGIBLE_MONTHS;
  const monthsRemaining = Math.max(0, MIN_ELIGIBLE_MONTHS - totalContribMonths);

  const exitQualifies = reasonObj.qualifiesIf36 ||
    (reasonObj.id === 'employee_resignation' && parentalPartTime);
  const statutoryImmediate = reasonObj.alwaysQualifies || fiveYearDormant;
  const isPayoutEligible = statutoryImmediate || (has36Months && exitQualifies);

  let lockReason = 'eligible';
  if (!isPayoutEligible) {
    if (!has36Months && !exitQualifies) lockReason = 'both_missing';
    else if (!has36Months) lockReason = 'under_36_months';
    else lockReason = 'non_qualifying_exit';
  }

  return {
    dateValid: span.valid,
    calendarDays: span.calendarDays,
    calendarMonths,
    contribMonthsCurrent,
    priorMonths,
    totalContribMonths,
    monthsRemaining,
    has36Months,
    grossMonthlyCents,
    salariesPerYear,
    annualGrossCents,
    annualContribCents,
    monthlyEffectiveContribCents,
    priorBalanceCents,
    employerContribCents,
    principalCents,
    investmentGainCents,
    grossCapitalCents,
    taxCents,
    netPayoutCents,
    transferCents,
    taxSavedCents,
    exitReason: reasonObj.id,
    isPayoutEligible,
    lockReason,
    statutoryImmediate
  };
}

function escapeCsvCell(val) {
  let str = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(str)) str = "'" + str;
  if (/[",\n\r]/.test(str)) return '"' + str.replaceAll('"', '""') + '"';
  return str;
}

function buildCsvContent(state, result, labels) {
  const rows = [
    [labels.colItem, labels.colValue],
    [labels.lawYear, LAW_META.taxYear],
    [labels.grossMonthly, formatEuroCents(result.grossMonthlyCents, 'en')],
    [labels.salaries, String(result.salariesPerYear)],
    [labels.startDate, state.startDate],
    [labels.endDate, state.endDate],
    [labels.contribMonths, String(result.totalContribMonths)],
    [labels.exitReason, labels.exitLabel],
    [labels.eligibility, labels.eligibilityLabel],
    [labels.employerContrib, formatEuroCents(result.employerContribCents, 'en')],
    [labels.priorBalance, formatEuroCents(result.priorBalanceCents, 'en')],
    [labels.investmentGain, formatEuroCents(result.investmentGainCents, 'en')],
    [labels.grossCapital, formatEuroCents(result.grossCapitalCents, 'en')],
    [labels.tax6Pct, formatEuroCents(result.taxCents, 'en')],
    [labels.netPayout, formatEuroCents(result.netPayoutCents, 'en')],
    [labels.taxFreeTransfer, formatEuroCents(result.transferCents, 'en')]
  ];
  return '\uFEFF' + rows.map(r => r.map(escapeCsvCell).join(',')).join('\r\n');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LAW_META,
    CONTRIBUTION_RATE_BP,
    PAYOUT_TAX_RATE_PCT,
    MIN_ELIGIBLE_MONTHS,
    EXIT_REASONS,
    PRESETS,
    defaultState,
    emptyState,
    parseIsoDateUtc,
    isLawReviewDue,
    utcDateSpan,
    parseEuroToCents,
    formatEuroCents,
    calculateAbfertigung,
    escapeCsvCell,
    buildCsvContent
  };
}
