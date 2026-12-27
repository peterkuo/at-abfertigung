# at-abfertigung 專案規則

此為獨立的 GitHub Pages Web App（**AT Abfertigung Neu Calc / 奧地利離職金 Abfertigung Neu**）。開工前必讀相鄰 `../webapp-kit/NEW-APP-PLAYBOOK.md`、`../webapp-kit/languages.md` 與 `../webapp-kit/docs/KNOWLEDGE-CALC-FINANCE.md`；無法存取時讀 [完整規則快照](docs/WEBAPP-RULES.md)。用繁體中文溝通。

## 本專案特有需求與地區分類

- **地區分類**：**(A) 類硬法規／硬格式地區限定**，ISO 3166-1 alpha-2 `data-region="AT"`（Austria）。
- **核心法規依據**：奧地利 **BMSVG**（Betriebliches Mitarbeiter- und Selbständigenvorsorgegesetz）§ 6、§ 14、§ 17 與 **§ 67 Abs. 3 EStG**：
  1. 雇主每月提撥 **1.53 %** 總薪資（含第 13、14 個月 Sonderzahlungen，首月依 § 6 Abs. 1 免提撥，可於進階例外關閉）。
  2. **3 年（36 繳費月）**跨雇主累計領取資格檢查，搭配離職原因判定（雇主資遣／合意解約／到期／退休／育嬰留停／5 年未提撥）。
  3. 現金領取（**6 % 固定薪資稅**）vs. 免稅轉存（新 BV-Kasse 或 Pensionskasse /  Zusatzpension **0 % 稅**）並列試算，整數歐分零尾差守恆（`taxCents + netPayoutCents === grossCapitalCents`）。
- **語系政策**：依 `webapp-kit/languages.md` `(A)` 類 Beta 期豁免，產品 UI 採雙語 `[de, en]`（首選不支援時自動回退 `en`，`de-*` 映射 `de`）；`#language` 依 `R127` 收折於「？」彈窗頂端。摘除 `Beta` 轉正式版前必補齊全 18 語 UI 與通過 `PERSONA-QA.md`。
- **法規元資料**：`calc.js` 導出 `LAW_META`（`region: 'AT'`, `taxYear: '2025-2026'`, `reviewDue: '2027-01-01'`）；系統日期超過 `reviewDue` 時自動顯示 `#lawReviewBanner` 低調黃條並保持開放試算。
- **導流與隱私**：`#moreApps` 只放「？」底部（`R110`）；本 App 屬純個人薪資／離職金試算，依 `R053` 將 `#share` 放「？」頂端且不夾帶個人參數；零外部 CDN、零上傳。

## 標準交付與驗收指令

```powershell
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ../webapp-kit/tools/stability-lint.mjs . --strict
node ../webapp-kit/tools/stability-smoke.mjs .
```
