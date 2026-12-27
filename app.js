'use strict';

const el = id => document.getElementById(id);
const STORAGE_KEY = 'at-abfertigung.state';
const LANG_STORAGE_KEY = 'at-abfertigung.language';

const languageSelect = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const toastUndo = el('toastUndo');

let toastTimer = 0;
let undoSnapshot = null;
let activeTab = 'inputs';
let activePreset = 'standard';

function getLang() {
  return document.documentElement.lang === 'de' ? 'de' : 'en';
}

function tMsg(key, vars = null) {
  const dict = messages[getLang()] || messages.en;
  let text = dict[key] ?? messages.en[key] ?? '';
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}

function showToast(message, undoState = null, durationMs = 2600) {
  if (!toast) return;
  clearTimeout(toastTimer);
  if (toastText) toastText.textContent = String(message ?? '');
  undoSnapshot = undoState ? { ...undoState } : null;
  if (toastUndo) toastUndo.hidden = !undoSnapshot;
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
    undoSnapshot = null;
    if (toastUndo) toastUndo.hidden = true;
  }, undoSnapshot ? 4500 : durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaultState();
    return {
      ...defaultState(),
      grossMonthlyCents: Math.max(0, Math.round(Number(parsed.grossMonthlyCents) || 0)),
      salariesPerYear: parsed.salariesPerYear === 12 ? 12 : 14,
      startDate: typeof parsed.startDate === 'string' ? parsed.startDate : defaultState().startDate,
      endDate: typeof parsed.endDate === 'string' ? parsed.endDate : defaultState().endDate,
      priorMonths: Math.max(0, Math.min(600, Math.round(Number(parsed.priorMonths) || 0))),
      priorBalanceCents: Math.max(0, Math.round(Number(parsed.priorBalanceCents) || 0)),
      annualReturnBps: Math.max(0, Math.min(1500, Math.round(Number(parsed.annualReturnBps) || 0))),
      exitReason: EXIT_REASONS.some(r => r.id === parsed.exitReason) ? parsed.exitReason : 'employer_termination',
      firstMonthExempt: parsed.firstMonthExempt !== false,
      parentalPartTime: Boolean(parsed.parentalPartTime),
      fiveYearDormant: Boolean(parsed.fiveYearDormant)
    };
  } catch {
    return defaultState();
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function formatInputMoney(cents, lang) {
  if (!cents) return '';
  const euros = (cents / 100).toFixed(2);
  return lang === 'de' ? euros.replace('.', ',') : euros;
}

function formatInputPct(bps, lang) {
  if (!bps) return '';
  const pct = (bps / 100).toFixed(1);
  return lang === 'de' ? pct.replace('.', ',') : pct;
}

function parsePctToBps(raw) {
  const normalized = String(raw ?? '').replace(',', '.').replace(/[^\d.]/g, '');
  const val = Number(normalized);
  if (!Number.isFinite(val) || val < 0) return 0;
  return Math.min(1500, Math.round(val * 100));
}

function syncInputsFromState() {
  const lang = getLang();
  el('grossMonthly').value = formatInputMoney(state.grossMonthlyCents, lang);
  el('startDate').value = state.startDate;
  el('endDate').value = state.endDate;
  el('priorMonths').value = state.priorMonths ? String(state.priorMonths) : '';
  el('priorBalance').value = formatInputMoney(state.priorBalanceCents, lang);
  el('annualReturn').value = formatInputPct(state.annualReturnBps, lang);
  el('exitReason').value = state.exitReason;
  el('firstMonthExempt').checked = Boolean(state.firstMonthExempt);
  el('parentalPartTime').checked = Boolean(state.parentalPartTime);
  el('fiveYearDormant').checked = Boolean(state.fiveYearDormant);
  el('sal14Btn').classList.toggle('is-selected', state.salariesPerYear === 14);
  el('sal12Btn').classList.toggle('is-selected', state.salariesPerYear === 12);
}

function updatePresetPills() {
  const map = {
    standard: el('presetStandard'),
    shortTenure: el('presetShort'),
    resignation: el('presetResign')
  };
  for (const [key, btn] of Object.entries(map)) {
    if (btn) btn.classList.toggle('is-active', activePreset === key);
  }
}

function render() {
  const lang = getLang();
  const res = calculateAbfertigung(state);

  // Check LAW_META.reviewDue cross-year warning (R130 / R196)
  const reviewBanner = el('lawReviewBanner');
  const reviewText = el('lawReviewText');
  const duePassed = isLawReviewDue(new Date());
  if (reviewBanner && reviewText) {
    reviewBanner.hidden = !duePassed;
    if (duePassed) {
      reviewText.textContent = tMsg('lawReviewWarn', { due: LAW_META.reviewDue });
    }
  }

  // Span summary
  const spanEl = el('spanSummary');
  if (res.dateValid) {
    spanEl.classList.remove('is-error');
    spanEl.textContent = tMsg('spanSummary', {
      cal: res.calendarMonths,
      contrib: res.contribMonthsCurrent
    });
  } else {
    spanEl.classList.add('is-error');
    spanEl.textContent = tMsg('spanInvalid');
  }

  // Hero gross capital & rate
  el('grossCapitalValue').textContent = formatEuroCents(res.grossCapitalCents, lang);
  el('monthlyRateMeta').textContent = tMsg('monthlyRateMeta', {
    monthly: formatEuroCents(res.monthlyEffectiveContribCents, lang),
    annual: formatEuroCents(res.annualContribCents, lang)
  });

  // Eligibility badge & 36-month meter
  const badge = el('eligibilityBadge');
  badge.textContent = tMsg(res.isPayoutEligible ? 'badgeEligible' : 'badgeLocked');
  badge.classList.toggle('is-ok', res.isPayoutEligible);
  badge.classList.toggle('is-warn', !res.isPayoutEligible);

  el('meterProgress').textContent = tMsg('meterProgress', { total: res.totalContribMonths });
  const bar = el('meterBar');
  const pct = Math.min(100, Math.round((res.totalContribMonths / 36) * 100));
  bar.style.width = `${pct}%`;
  bar.classList.toggle('is-warn', !res.isPayoutEligible);

  let verdictKey = 'verdictEligible36';
  if (res.isPayoutEligible && res.statutoryImmediate) verdictKey = 'verdictEligibleStatutory';
  else if (!res.isPayoutEligible && res.lockReason === 'both_missing') verdictKey = 'verdictLockedBoth';
  else if (!res.isPayoutEligible && res.lockReason === 'under_36_months') verdictKey = 'verdictLockedMonths';
  else if (!res.isPayoutEligible && res.lockReason === 'non_qualifying_exit') verdictKey = 'verdictLockedExit';
  el('eligibilityVerdict').textContent = tMsg(verdictKey, {
    total: res.totalContribMonths,
    missing: res.monthsRemaining
  });

  // Breakdown
  el('contribSumValue').textContent = formatEuroCents(res.employerContribCents, lang);
  el('priorSumValue').textContent = formatEuroCents(res.priorBalanceCents, lang);
  el('gainSumValue').textContent = formatEuroCents(res.investmentGainCents, lang);

  // Cash vs Transfer comparison
  const cashBox = el('cashOptionBox');
  const cashTag = el('cashTag');
  cashBox.classList.toggle('is-locked', !res.isPayoutEligible);
  cashTag.textContent = tMsg(res.isPayoutEligible ? 'optCashTag' : 'optCashLocked');
  el('netPayoutValue').textContent = formatEuroCents(res.netPayoutCents, lang);
  el('taxAmountValue').textContent = `− ${formatEuroCents(res.taxCents, lang)}`;
  el('cashOptionNote').textContent = tMsg(res.isPayoutEligible ? 'optCashNoteOpen' : 'optCashNoteLocked');

  el('transferValue').textContent = formatEuroCents(res.transferCents, lang);
  el('taxSavedValue').textContent = `+ ${formatEuroCents(res.taxSavedCents, lang)}`;

  // Disclaimers & print header
  const disclaimer = tMsg('disclaimerText', { taxYear: LAW_META.taxYear });
  el('mainDisclaimer').textContent = disclaimer;
  el('dialogDisclaimer').textContent = disclaimer;
  el('printSub').textContent = tMsg('printSub', { taxYear: LAW_META.taxYear });

  // Mobile sticky bar
  el('mobileBarBadge').textContent = `${tMsg(res.isPayoutEligible ? 'badgeEligible' : 'badgeLocked')} · ${res.totalContribMonths}/36`;
  el('mobileBarAmount').textContent = res.isPayoutEligible
    ? `${formatEuroCents(res.netPayoutCents, lang)} / ${formatEuroCents(res.transferCents, lang)}`
    : formatEuroCents(res.transferCents, lang);

  updatePresetPills();
}

function setTab(name) {
  activeTab = name === 'results' ? 'results' : 'inputs';
  const showInputs = activeTab === 'inputs';
  el('tabInputs').setAttribute('aria-selected', String(showInputs));
  el('tabResults').setAttribute('aria-selected', String(!showInputs));
  el('panelInputs').classList.toggle('is-active', showInputs);
  el('panelResults').classList.toggle('is-active', !showInputs);
  el('mobileBar').classList.toggle('is-hidden-bar', !showInputs);
}

// Language initialization (R127: inside dialog)
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(LANG_STORAGE_KEY)); } catch {}
el('version').textContent = RELEASE;
languageSelect.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) {
  languageSelect.add(new Option(text.name, code));
}

function translate() {
  const code = choice || detectLanguage(navigator.languages, navigator.language);
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  languageSelect.options[0].textContent = t.auto;
  languageSelect.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (t[key] !== undefined) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'at-abfertigung', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  syncInputsFromState();
  render();
}

languageSelect.onchange = () => {
  choice = matchLanguage(languageSelect.value);
  try {
    if (choice) localStorage.setItem(LANG_STORAGE_KEY, choice);
    else localStorage.removeItem(LANG_STORAGE_KEY);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => {
  if (!choice) translate();
});

// Wire controls
el('help').onclick = () => dialog.showModal();
el('tabInputs').onclick = () => setTab('inputs');
el('tabResults').onclick = () => setTab('results');
el('mobileViewBtn').onclick = () => setTab('results');

el('sal14Btn').onclick = () => {
  state.salariesPerYear = 14;
  activePreset = null;
  saveState();
  syncInputsFromState();
  render();
};

el('sal12Btn').onclick = () => {
  state.salariesPerYear = 12;
  activePreset = null;
  saveState();
  syncInputsFromState();
  render();
};

el('grossMonthly').oninput = () => {
  state.grossMonthlyCents = parseEuroToCents(el('grossMonthly').value);
  activePreset = null;
  saveState();
  render();
};

el('startDate').oninput = () => {
  state.startDate = el('startDate').value;
  activePreset = null;
  saveState();
  render();
};

el('endDate').oninput = () => {
  state.endDate = el('endDate').value;
  activePreset = null;
  saveState();
  render();
};

el('priorMonths').oninput = () => {
  const n = Math.max(0, Math.min(600, Math.round(Number(el('priorMonths').value.replace(/[^\d]/g, '')) || 0)));
  state.priorMonths = n;
  activePreset = null;
  saveState();
  render();
};

el('priorBalance').oninput = () => {
  state.priorBalanceCents = parseEuroToCents(el('priorBalance').value);
  activePreset = null;
  saveState();
  render();
};

el('annualReturn').oninput = () => {
  state.annualReturnBps = parsePctToBps(el('annualReturn').value);
  activePreset = null;
  saveState();
  render();
};

el('exitReason').onchange = () => {
  state.exitReason = el('exitReason').value;
  activePreset = null;
  saveState();
  render();
};

el('firstMonthExempt').onchange = () => {
  state.firstMonthExempt = el('firstMonthExempt').checked;
  activePreset = null;
  saveState();
  render();
};

el('parentalPartTime').onchange = () => {
  state.parentalPartTime = el('parentalPartTime').checked;
  activePreset = null;
  saveState();
  render();
};

el('fiveYearDormant').onchange = () => {
  state.fiveYearDormant = el('fiveYearDormant').checked;
  activePreset = null;
  saveState();
  render();
};

function applyPreset(key) {
  const prev = { ...state };
  state = { ...PRESETS[key] };
  activePreset = key;
  saveState();
  syncInputsFromState();
  render();
  showToast(tMsg('sampleToast'), prev);
}

el('presetStandard').onclick = () => applyPreset('standard');
el('presetShort').onclick = () => applyPreset('shortTenure');
el('presetResign').onclick = () => applyPreset('resignation');
el('loadSampleBtn').onclick = () => applyPreset('standard');

el('resetBtn').onclick = () => {
  const prev = { ...state };
  state = emptyState();
  activePreset = null;
  saveState();
  syncInputsFromState();
  render();
  showToast(tMsg('resetToast'), prev);
};

if (toastUndo) {
  toastUndo.onclick = () => {
    if (!undoSnapshot) return;
    state = { ...undoSnapshot };
    undoSnapshot = null;
    saveState();
    syncInputsFromState();
    render();
    showToast(tMsg('restoredToast'));
  };
}

el('printBtn').onclick = () => {
  window.print();
};

async function copyText(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

el('copyBtn').onclick = async () => {
  const lang = getLang();
  const res = calculateAbfertigung(state);
  const summary = [
    `${tMsg('appTitle')} (AT · BMSVG ${LAW_META.taxYear})`,
    `${tMsg('grossLabel')}: ${formatEuroCents(res.grossMonthlyCents, lang)} (${res.salariesPerYear}×)`,
    `${tMsg('meterLabel')}: ${res.totalContribMonths} / 36`,
    `${tMsg('grossCapitalLabel')}: ${formatEuroCents(res.grossCapitalCents, lang)}`,
    `${tMsg('netPayoutLabel')} (6% Tax): ${formatEuroCents(res.netPayoutCents, lang)}`,
    `${tMsg('optTransferTitle')} (0% Tax): ${formatEuroCents(res.transferCents, lang)}`
  ].join('\n');
  const ok = await copyText(summary);
  showToast(ok ? tMsg('copiedToast') : tMsg('shareFailed'));
};

el('csvBtn').onclick = () => {
  const res = calculateAbfertigung(state);
  const labels = {
    colItem: tMsg('csvColItem'),
    colValue: tMsg('csvColValue'),
    lawYear: tMsg('csvLawYear'),
    grossMonthly: tMsg('csvGrossMonthly'),
    salaries: tMsg('csvSalaries'),
    startDate: tMsg('csvStartDate'),
    endDate: tMsg('csvEndDate'),
    contribMonths: tMsg('csvContribMonths'),
    exitReason: tMsg('csvExitReason'),
    exitLabel: tMsg(`exit_${res.exitReason}`),
    eligibility: tMsg('csvEligibility'),
    eligibilityLabel: tMsg(res.isPayoutEligible ? 'badgeEligible' : 'badgeLocked'),
    employerContrib: tMsg('csvEmployerContrib'),
    priorBalance: tMsg('csvPriorBalance'),
    investmentGain: tMsg('csvInvestmentGain'),
    grossCapital: tMsg('csvGrossCapital'),
    tax6Pct: tMsg('csvTax6Pct'),
    netPayout: tMsg('csvNetPayout'),
    taxFreeTransfer: tMsg('csvTaxFreeTransfer')
  };
  const csv = buildCsvContent(state, res, labels);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('download', `at-abfertigung-${LAW_META.taxYear}.csv`);
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

// Share tool (R053: personal calculator -> inside Help dialog, no salary parameters)
const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    const ok = await copyText(summary);
    showToast(ok ? tMsg('shareCopied') : tMsg('shareFailed'));
  };
}

function isSafeToReload() {
  const active = document.activeElement;
  if (active && (active.tagName === 'INPUT' || active.tagName === 'SELECT')) return false;
  return true;
}

translate();
setTab('inputs');
