'use strict';

const messages = {
  de: {
    title: 'Abfertigung Neu & Alt Rechner Österreich (2026)',
    skipToMain: 'Zum Rechner springen',
    appName: 'Abfertigung Neu & Alt 2026',
    appSub: 'Österreich · BMSVG 1,53 % (Neu) & AngG § 23 (Alt: 2–12 Monate) · 6 % Steuer',
    langLabel: 'Sprache',
    offlineSave: 'Offline-Version',
    offlineTitle: 'Eigenständige Offline-HTML-Datei herunterladen',
    about: 'Info',
    close: 'Schließen',
    lawBadge: 'BMSVG Neu (1,53 % ab 2. Monat · 36 Monate · 0 % Übertrag) & AngG § 23 Alt (2–12 Monate · 0 € Selbstkündigung) · 6 % § 67 EStG',
    msGross: 'Brutto',
    msNet: 'Netto (6 %)',
    msMeta: 'Beitrag / Mon.',
    inputsHeading: 'System, Beendigung & Gehalt (2026)',
    resetBtn: 'Zurücksetzen',
    presetNeu10y: 'Neu 10 J. (AG-Künd.)',
    presetAlt10y: 'Alt 10 J. (4 Mon.)',
    presetAlt25y: 'Alt 25 J. (12 Mon.)',
    presetAltResign: 'Alt Selbstkündigung',
    lblRegime: 'Abfertigungssystem',
    regNeu: 'Abfertigung Neu (BMSVG)',
    regAlt: 'Abfertigung Alt (AngG §23)',
    hintRegime: 'Neu: Dienstverträge ab 01.01.2003 (1,53 % BV-Kasse). Alt: Verträge vor 01.01.2003 (2–12 Monatsentgelte).',
    lblTermination: 'Beendigungsart',
    termEmployer: 'Arbeitgeberkündigung',
    termMutual: 'Einvernehmliche Lösung',
    termResign: 'Selbstkündigung',
    hintTermination: 'Alt: Selbstkündigung führt zu 0 € Anspruch (§ 23 Abs. 7 AngG). Neu: Kapital bleibt in der BV-Kasse erhalten.',
    lblSalaries: 'Gehälter pro Jahr (BMSVG)',
    sal14: '14× Gehälter (AT Standard)',
    sal12: '12× Gehälter (ohne SZ)',
    hintSalaries: 'Gilt für Abfertigung Neu: 1,53 % Beitrag auf laufendes Gehalt inkl. 13./14. Sonderzahlung (Standard 14×).',
    lblMonthlyGross: 'Monatsbrutto (EUR)',
    hintMonthlyGross: 'Reguläres Bruttomonatsgehalt (0–1.000.000 EUR, ohne Tausenderpunkte). Bei Alt inkl. anteiliger SZ eintragbar.',
    lblServiceYears: 'Dienstjahre (0–50)',
    hintServiceYears: 'Vollendete Dienstjahre beim aktuellen Arbeitgeber. Neu: 1. Monat beitragsfrei (§ 6 BMSVG); Alt: Staffel ab 3 J.',
    lblPriorFund: 'Vorhandenes BV-Kapital (EUR)',
    hintPriorFund: 'Optionales übernommenes BV-Kassen-Guthaben aus früheren Dienstverhältnissen (nur Abfertigung Neu).',
    saveToggle: 'In diesem Browser speichern',
    clearSaved: 'Gespeicherte Daten löschen',
    confirmClear: 'Löschen bestätigen?',
    cancelBtn: 'Abbrechen',
    resultsHeading: 'Abfertigung Berechnung (2026)',
    copyBtn: 'Kopieren',
    csvBtn: 'CSV-Export',
    shareBtn: 'Teilen',
    printBtn: 'A4 drucken',
    kpiGross: 'Brutto-Abfertigung / Kapital',
    kpiNet: 'Netto-Auszahlung (nach 6 %)',
    kpiTax: '6 % Lohnsteuer (§ 67 EStG)',
    kpiSecondaryNeu: 'BMSVG Jahresbeitrag (1,53 %)',
    kpiSecondaryAlt: 'Anspruch (Alt-Monatsentgelte)',
    breakdownHeading: 'Gesetzliche Berechnungsdetails (BMSVG / AngG § 23 / § 67 EStG)',
    rowRegime: 'Angewandtes System',
    rowTermination: 'Beendigungsart',
    rowAnnualBmsvg: 'Jährlicher AG-Beitrag (1,53 % BMSVG)',
    rowAccruedNeu: 'Angesparte BMSVG-Beiträge (ab 2. Monat)',
    rowAltMonths: 'Abfertigung Alt Staffel (AngG § 23)',
    rowGross: 'Brutto-Auszahlung / Kapital',
    rowTax: '6 % feste Lohnsteuer (§ 67 EStG)',
    rowNet: 'Netto bei Barauszahlung',
    rowTransfer: 'Steuerfreie Veranlagung / Übertrag (0 %)',
    rowEligibility: 'Sofortige Barauszahlung',
    valEligibleYes: 'Anspruch besteht',
    valEligibleNo: 'Kein sofortiger Baranspruch',
    valNotApplicable: 'Nicht anwendbar',
    unitMonths: 'Monatsentgelte',
    stNeuEligible: 'Abfertigung Neu (BMSVG): Barauszahlung möglich (≥ 36 Beitragsmonate & anspruchsbegründende Beendigung) oder 0 % steuerfrei weiterveranlagen.',
    stNeuResign: 'Abfertigung Neu (Selbstkündigung): Kein sofortiger Baranspruch — Ihr BV-Kassen-Kapital bleibt 100 % erhalten (Rucksackprinzip, 0 % Steuer).',
    stNeuUnder36: 'Abfertigung Neu (< 36 Beitragsmonate): 1. Monat ist beitragsfrei (§ 6 BMSVG), daher noch keine Barauszahlung — Kapital bleibt in der BV-Kasse.',
    stAltEligible: 'Abfertigung Alt (AngG § 23): Direkter gesetzlicher Anspruch gegenüber dem Arbeitgeber, begünstigt mit 6 % fester Lohnsteuer (§ 67 EStG).',
    stAltForfeit: 'Abfertigung Alt (Selbstkündigung): Kein gesetzlicher Abfertigungsanspruch (0,00 € gemäß § 23 Abs. 7 AngG).',
    stAltUnder3y: 'Abfertigung Alt (< 3 Dienstjahre): Noch kein gesetzlicher Anspruch (Staffel startet ab 3 vollendeten Dienstjahren mit 2 Monatsentgelten).',
    stZero: 'Kein Bruttobetrag: Geben Sie ein Bruttogehalt oder BV-Guthaben über 0,00 € ein.',
    errInvalidInput: 'Bitte markiertes Feld prüfen (nicht-negative Zahlen ohne Tausendertrennzeichen im gültigen Bereich).',
    sourcesHeading: 'Rechtsgrundlagen (2026) & Grenzen',
    caveatText: 'Offline-Richtwertrechner gemäß BMSVG (Abfertigung Neu: 1,53 % ab 2. Monat, 36 Beitragsmonate, 6 % Steuer vs. 0 % Übertrag) und AngG § 23 (Abfertigung Alt: 2/3/4/6/9/12 Monatsentgelte, Verlust bei Selbstkündigung, 6 % Steuer nach § 67 EStG). Ohne BV-Kassen-Veranlagungserträge, Gebühren oder Sonderfälle wie Pensionsantritt/Elternkarenz.',
    aboutBody: '100 % lokaler Offline-Rechner für Österreich: Abfertigung Neu (BMSVG 1,53 %) und Abfertigung Alt (AngG § 23) inkl. 6 % fester Lohnsteuer. Alle Daten bleiben auf Ihrem Gerät.',
    fixedVersion: 'Offline-Einzeldatei (ohne automatische Online-Updates).',
    manualCopyLabel: 'Zwischenablage blockiert — Text unten markieren und kopieren:',
    copied: 'Zusammenfassung kopiert.',
    shared: 'Link kopiert.',
    copyFailed: 'Manuelles Kopierfeld geöffnet.',
    csvDone: 'CSV-Datei exportiert.',
    undoNotice: 'Änderung angewendet. Rückgängig möglich.',
    undoBtn: 'Rückgängig',
    browserUpdates: 'Automatische Online-Updates',
    checkUpdate: 'Nach Updates suchen',
    checking: 'Prüfe…',
    latest: 'Aktuell',
    updated: 'Update bereit',
    updateFailed: 'Update-Prüfung fehlgeschlagen',
    conflictNotice: 'Gespeicherte Daten wurden in einem anderen Tab geändert.',
    reloadLatest: 'Neu laden',
    overwriteSaved: 'Überschreiben',
    corruptNotice: 'Beschädigter lokaler Speicher erkannt.',
    recoverDefaults: 'Wiederherstellen',
    clearCorruptOnly: 'Nur Speicher löschen',
    resetInputsToo: 'Speicher & Felder zurücksetzen',
    clearFailedNotice: 'Browser-Speicher konnte nicht gelöscht werden.',
    retryClear: 'Erneut versuchen',
    shareApp: "Diese App teilen"
  },
  en: {
    title: 'Austria Abfertigung Neu & Alt Severance Calculator (2026)',
    skipToMain: 'Skip to calculator',
    appName: 'AT Abfertigung Neu & Alt 2026',
    appSub: 'Austria · BMSVG 1.53% (Neu) & AngG § 23 (Alt: 2–12 Months) · 6% Flat Tax',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML file',
    about: 'About',
    close: 'Close',
    lawBadge: 'BMSVG Neu (1.53% from Month 2 · 36m Payout · 0% Transfer) & AngG § 23 Alt (2–12 Months · €0 Resignation) · 6% § 67 EStG',
    msGross: 'Gross',
    msNet: 'Net (6%)',
    msMeta: 'Contrib / Mo.',
    inputsHeading: 'Regime, Exit Type & Salary (2026)',
    resetBtn: 'Reset',
    presetNeu10y: 'Neu 10y (Dismissal)',
    presetAlt10y: 'Alt 10y (4 Months)',
    presetAlt25y: 'Alt 25y (12 Months)',
    presetAltResign: 'Alt Resignation',
    lblRegime: 'Severance Regime',
    regNeu: 'Abfertigung Neu (BMSVG)',
    regAlt: 'Abfertigung Alt (AngG §23)',
    hintRegime: 'Neu: Contracts starting >= 2003-01-01 (1.53% BV-Kasse). Alt: Pre-2003 contracts (2–12 monthly salaries).',
    lblTermination: 'Termination Type',
    termEmployer: 'Employer Dismissal',
    termMutual: 'Mutual Agreement',
    termResign: 'Employee Resignation',
    hintTermination: 'Alt: Employee resignation forfeits severance (€0, AngG § 23(7)). Neu: Capital remains preserved in BV-Kasse.',
    lblSalaries: 'Salaries per Year (BMSVG)',
    sal14: '14× Salaries (AT Standard)',
    sal12: '12× Salaries (No Bonus)',
    hintSalaries: 'Applies to Abfertigung Neu: 1.53% employer contribution on gross pay incl. 13th/14th special payments (14× standard).',
    lblMonthlyGross: 'Monthly Gross Salary (EUR)',
    hintMonthlyGross: 'Regular monthly gross salary (0–1,000,000 EUR, ungrouped). For Alt, you may include pro-rata 13th/14th pay.',
    lblServiceYears: 'Completed Service Years (0–50)',
    hintServiceYears: 'Full years of continuous service. Neu: Month 1 exempt (§ 6 BMSVG); Alt: scale starts at 3 completed years.',
    lblPriorFund: 'Prior BV-Kasse Balance (EUR)',
    hintPriorFund: 'Optional existing BV-Kasse fund balance carried over from earlier jobs (Abfertigung Neu only).',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Severance Estimate (2026)',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiGross: 'Gross Severance / Capital',
    kpiNet: 'Net Cash Payout (after 6%)',
    kpiTax: '6% Flat Wage Tax (§ 67 EStG)',
    kpiSecondaryNeu: 'Annual BMSVG Contrib (1.53%)',
    kpiSecondaryAlt: 'Alt Entitlement (Months)',
    breakdownHeading: 'Statutory Calculation Breakdown (BMSVG / AngG § 23 / § 67 EStG)',
    rowRegime: 'Applied Regime',
    rowTermination: 'Termination Type',
    rowAnnualBmsvg: 'Annual Employer BMSVG (1.53%)',
    rowAccruedNeu: 'Accrued BMSVG Contrib (from Month 2)',
    rowAltMonths: 'Abfertigung Alt Scale (AngG § 23)',
    rowGross: 'Gross Severance / BV-Kasse Capital',
    rowTax: '6% Flat Wage Tax (§ 67 EStG)',
    rowNet: 'Net Cash Payout',
    rowTransfer: 'Tax-Free Transfer / Preservation (0%)',
    rowEligibility: 'Immediate Cash Payout',
    valEligibleYes: 'Eligible',
    valEligibleNo: 'Not immediately cash-eligible',
    valNotApplicable: 'Not applicable',
    unitMonths: 'monthly salaries',
    stNeuEligible: 'Abfertigung Neu (BMSVG): Eligible for cash payout (>= 36 contributory months & qualifying exit) or 0% tax-free retention/transfer.',
    stNeuResign: 'Abfertigung Neu (Resignation): No immediate cash payout — 100% of your BV-Kasse capital remains preserved tax-free (Rucksackprinzip).',
    stNeuUnder36: 'Abfertigung Neu (< 36 contributory months): Month 1 is exempt (§ 6 BMSVG), so cash payout is not yet unlocked — capital stays in BV-Kasse.',
    stAltEligible: 'Abfertigung Alt (AngG § 23): Direct statutory employer severance payout, taxed at 6% flat wage tax (§ 67 EStG).',
    stAltForfeit: 'Abfertigung Alt (Resignation): Statutory severance is forfeited (€0.00 under AngG § 23(7)).',
    stAltUnder3y: 'Abfertigung Alt (< 3 years): No statutory severance yet (scale starts at 3 completed years with 2 monthly salaries).',
    stZero: 'Zero Gross Amount: Enter a monthly gross salary or prior BV-Kasse balance above €0.00.',
    errInvalidInput: 'Check the highlighted input (ungrouped non-negative numbers within valid range).',
    sourcesHeading: 'Legal Basis (2026) & Scope Limits',
    caveatText: 'Offline indicative calculator based on Austrian BMSVG (Abfertigung Neu: 1.53% from Month 2, 36 contributory months, 6% tax vs. 0% transfer) and AngG § 23 (Abfertigung Alt: 2/3/4/6/9/12 monthly salaries, €0 on resignation, 6% flat tax under § 67 EStG). Excludes BV-Kasse investment returns, fees, and statutory retirement/parental resignation exceptions.',
    aboutBody: '100% local offline calculator for Austria Abfertigung Neu (BMSVG 1.53%) and Abfertigung Alt (AngG § 23) with 6% flat tax. No data leaves your device.',
    fixedVersion: 'Standalone offline HTML snapshot (no automatic online updates).',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    copied: 'Summary copied.',
    shared: 'Link copied.',
    copyFailed: 'Manual copy box opened.',
    csvDone: 'CSV exported.',
    undoNotice: 'Change applied. You can undo.',
    undoBtn: 'Undo',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Up to date',
    updated: 'Update ready',
    updateFailed: 'Update check failed',
    conflictNotice: 'Saved data was updated in another tab.',
    reloadLatest: 'Reload latest',
    overwriteSaved: 'Overwrite',
    corruptNotice: 'Corrupted local storage detected.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear storage only',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Unable to clear browser storage.',
    retryClear: 'Retry',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '奧地利離職金 Abfertigung Neu／Alt 試算 (2026)',
    skipToMain: '跳至試算表',
    appName: '奧地利離職金 2026',
    appSub: '奧地利 · 新制 BMSVG 1.53% & 舊制 AngG § 23（2–12 個月）· 6% 單一稅',
    langLabel: '語言',
    offlineSave: '離線版本',
    offlineTitle: '下載可完全離線使用的單檔 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '新制 BMSVG（第 2 月起 1.53% · 滿 36 月領現 · 0% 續存）& 舊制 AngG § 23（2–12 個月 · 自願離職 0 €）· 6% 單一稅',
    msGross: '稅前總額',
    msNet: '稅後淨額',
    msMeta: '年提撥／月數',
    inputsHeading: '制度、離職原因與月薪 (2026)',
    resetBtn: '重設',
    presetNeu10y: '新制 10 年（資遣）',
    presetAlt10y: '舊制 10 年（4 個月）',
    presetAlt25y: '舊制 25 年（12 個月）',
    presetAltResign: '舊制自願離職',
    lblRegime: '離職金制度',
    regNeu: '新制 Neu (BMSVG)',
    regAlt: '舊制 Alt (AngG §23)',
    hintRegime: '新制：2003-01-01 起受僱（雇主每月提撥 1.53% 至 BV-Kasse）。舊制：2003 年前受僱（2–12 個月資遣費）。',
    lblTermination: '離職／終止類型',
    termEmployer: '雇主資遣',
    termMutual: '合意離職',
    termResign: '自願離職',
    hintTermination: '舊制：自願離職依法歸零（0 €，AngG § 23(7)）。新制：資本保留於 BV-Kasse（背包原則，不沒收）。',
    lblSalaries: '年薪月數（新制 BMSVG）',
    sal14: '14 個月（奧地利標準）',
    sal12: '12 個月（不含 13/14 薪）',
    hintSalaries: '適用於新制 BMSVG：雇主按 1.53% 提撥含第 13／14 個月獎金之全年總薪資（奧地利標準為 14 薪）。',
    lblMonthlyGross: '月薪稅前金額 (EUR)',
    hintMonthlyGross: '每月經常性稅前薪資（0–1,000,000 EUR，勿加千分位逗號）。舊制可自行計入 1/12 特別獎金。',
    lblServiceYears: '完整服務年資 (0–50 年)',
    hintServiceYears: '連續任職完整年資。新制首月免提撥（§ 6 BMSVG）；舊制滿 3 年起算 2–12 個月級距。',
    lblPriorFund: '既有 BV-Kasse 帳戶餘額 (EUR)',
    hintPriorFund: '選填：前雇主累積結轉之 BV-Kasse 基金餘額（僅適用於新制 Abfertigung Neu）。',
    saveToggle: '儲存在此瀏覽器',
    clearSaved: '清除已存資料',
    confirmClear: '確定清除？',
    cancelBtn: '取消',
    resultsHeading: '離職金試算結果 (2026)',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享連結',
    printBtn: '列印 A4',
    kpiGross: '稅前離職金／帳戶總額',
    kpiNet: '6% 單一稅後淨額',
    kpiTax: '6% 單一所得稅 (§ 67 EStG)',
    kpiSecondaryNeu: '新制年提撥額 (1.53%)',
    kpiSecondaryAlt: '舊制法定月數 (AngG § 23)',
    breakdownHeading: '法定計算明細（BMSVG / AngG § 23 / § 67 EStG）',
    rowRegime: '適用離職金制度',
    rowTermination: '離職／終止類型',
    rowAnnualBmsvg: '雇主每年提撥 (1.53% BMSVG)',
    rowAccruedNeu: '本職累積提撥（第 2 個月起）',
    rowAltMonths: '舊制法定月數級距 (AngG § 23)',
    rowGross: '稅前離職金／基金總額',
    rowTax: '6% 單一薪資稅 (§ 67 EStG)',
    rowNet: '領現稅後實拿淨額',
    rowTransfer: '0% 免稅續存／轉入退休金',
    rowEligibility: '立即領現資格',
    valEligibleYes: '符合領現資格',
    valEligibleNo: '暫不得立即領現',
    valNotApplicable: '不適用',
    unitMonths: '個月薪資',
    stNeuEligible: '新制 Abfertigung Neu：符合領現資格（滿 36 個提撥月且非自願離職），可扣 6% 領現或 0% 免稅續存。',
    stNeuResign: '新制自願離職：暫不可領現，但 BV-Kasse 帳戶餘額 100% 保留免稅（Rucksackprinzip 背包原則）。',
    stNeuUnder36: '新制未滿 36 提撥月：依 § 6 BMSVG 首月免提撥，尚未達 36 個提撥月門檻，資本續存於 BV-Kasse。',
    stAltEligible: '舊制 Abfertigung Alt (AngG § 23)：雇主直接發放法定資遣費，適用 6% 單一優惠稅率 (§ 67 EStG)。',
    stAltForfeit: '舊制自願離職：依 AngG § 23(7) 喪失法定資遣費請求權（0.00 €）。',
    stAltUnder3y: '舊制未滿 3 年：尚未達法定門檻（須滿 3 完整年資起享 2 個月薪資）。',
    stZero: '試算金額為 0：請輸入大於 0.00 € 之月薪或既有基金餘額。',
    errInvalidInput: '請檢查標示欄位（請輸入有效範圍內、無千分位逗號之非負數值）。',
    sourcesHeading: '法規依據 (2026) 與適用範圍說明',
    caveatText: '本工具為離線參考試算器，依據奧地利 BMSVG（新制 1.53% 第 2 月起提撥、36 提撥月門檻、6% 單一稅 vs. 0% 續存）與 AngG § 23（舊制 2/3/4/6/9/12 個月級距、自願離職歸零、§ 67 EStG 6% 單一稅）編製。未計入 BV-Kasse 投資報酬率、管理費，以及退休或育嬰離職等舊制例外條款。',
    aboutBody: '100% 本機離線運作的奧地利離職金試算器，同時支援新制 Abfertigung Neu（BMSVG 1.53%）與舊制 Abfertigung Alt（AngG § 23）及 6% 單一稅。所有資料均不離開您的裝置。',
    fixedVersion: '單檔離線版本（不含自動線上檢查更新）。',
    manualCopyLabel: '剪貼簿存取受限 — 請手動選取並複製下方文字：',
    copied: '已複製試算摘要。',
    shared: '已複製分享連結。',
    copyFailed: '已開啟手動複製視窗。',
    csvDone: '已匯出 CSV 檔案。',
    undoNotice: '已套用變更，可復原。',
    undoBtn: '復原',
    browserUpdates: '線上自動檢查更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版',
    updated: '新版本已就緒',
    updateFailed: '檢查更新失敗',
    conflictNotice: '其他分頁已更新儲存資料。',
    reloadLatest: '重新載入',
    overwriteSaved: '覆蓋儲存',
    corruptNotice: '偵測到本機儲存資料損毀。',
    recoverDefaults: '復原處理',
    clearCorruptOnly: '僅清除儲存資料',
    resetInputsToo: '清除並重設欄位',
    clearFailedNotice: '無法清除瀏覽器儲存資料。',
    retryClear: '重試',
    shareApp: "分享這個 App"
  }
};

function matchLanguage(tag) {
  if (!tag || typeof tag !== 'string') return null;
  const norm = tag.trim().toLowerCase();
  if (norm === 'de' || norm.startsWith('de-')) return 'de';
  if (norm === 'zh-tw' || norm === 'zh-hant' || norm.startsWith('zh-hant-') || norm === 'zh-hk') return 'zh-TW';
  if (norm === 'en' || norm.startsWith('en-')) return 'en';
  return null;
}

function detectLanguage(list) {
  if (Array.isArray(list)) {
    for (const item of list) {
      const m = matchLanguage(item);
      if (m) return m;
    }
  }
  return 'de';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module === 'object' && module.exports) {
  module.exports = { messages, matchLanguage, detectLanguage };
}
