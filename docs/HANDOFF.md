# at-abfertigung 接手紀錄

## 施工前查核與適用條件

- **查核日期**：2026-12-28（第三期國家特化 App 產線自動建置 `v001 · Beta`）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App** · 地區代碼（ISO 3166-1 alpha-2）：`data-region="AT"`（Austria）
- **法規範圍**：奧地利 BMSVG（§ 6 首月免提撥與 1.53% × 14 薪、§ 14 跨雇主累計 36 個月與離職原因領取資格、§ 17 六個月處分期）及 § 67 Abs. 3 EStG（現金領取 6% 固定稅率 vs. 轉存 BV-Kasse / Pensionskasse 0% 免稅）。`calc.js` 導出 `LAW_META`（`taxYear: '2025-2026'`, `effectiveFrom: '2025-01-01'`, `reviewDue: '2027-01-01'`）。
- **語系政策**：依 `webapp-kit/languages.md` `(A)` 類 Beta 豁免，產品 UI 採雙語 `[de, en]`（`de-*` 回退 `de`，其餘自動回退 `en`），`#language` 依 `R127` 收折於「？」彈窗頂端；`tools/directory-names.json` 已填齊全部 18 語系名稱。摘除 `Beta` 轉正式版前須補齊全 18 語 UI 並通過 `PERSONA-QA.md`。
- **R053 分享歸類**：純個人薪資與離職金試算工具，將 `#share` 放「？」彈窗頂端（不夾帶薪資或日期參數）；`#moreApps` 依 `R110` 僅放「？」彈窗底部。
- **目標裝置**：桌機 `1280×800` 左右雙欄一屏（`shRatio: 1.02`）、手機 `390×844` 雙語意分頁＋即時摘要條（`shRatio: 1.29 / 1.42`）、`@media print` A4 直出計算表單。不適用 Siri 捷徑與硬體感測器。

## 預覽與發布版本

- **目前版本**：`v001 · Beta`（`version.js` 為 `const RELEASE = 'v001';`）
- **歷史版本**：首發 `v001 · Beta`，`history/index.json` 為 `[]`，`tools/blocked-versions.json` 為 `[]`。
- **Git / GH 發布狀態**：已完成乾淨本機 `git commit`（`main` 分支）與 Local `catalog.mjs` 登記；依 `R181` 單線解耦原則，**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**。

## 評審團 2.1 驗收分數與測試結果

- **獨立唯讀評審團 2.1（第 2 輪最終審查）**：**95 / 100**（零 P0 / P1 / P2；第 1 輪 92/100 提出的 3 項 P2：分段按鈕無截字、負號與 `Mon.` 防斷行、`.chip-btn` 44px 透明熱區＋桌機 1280×800 一屏收斂，已全數修繕複驗通過）。
- `node --test tools/verify.mjs`：**22 / 22 PASS**（含 `de`/`en` 回退、18 語 `directory-names.json`、`offline.html` 白名單與授權、`sw.js` 預快取、GoatCounter、`LAW_META` 與 `reviewDue` 黃條邏輯、BMSVG 1.53%×14 薪整數歐分零尾差守恆、`Date.UTC()` 閏年與 36 月邊界、CSV UTF-8 BOM 與公式注入跳脫、無孤兒控件）。
- `node ../webapp-kit/tools/stability-lint.mjs . --strict`：**PASS（0 error, 0 warn）**。
- `node ../webapp-kit/tools/stability-smoke.mjs .`：**PASS（8 / 8 關）**（clean-load、corrupt-storage、3 viewports overflow + clip、mobile vertical overlap、fixed/sticky occlusion、unreplaced placeholders、offline mode、rapid clicks）。
- 無頭 Edge CDP 實機截圖與量測：
  - 桌機 `1280×800`：`scrollWidth = clientWidth = 1265`、`headerHeight = 44px`、`shRatio = 1.02`、0 console/page errors。
  - 手機 `390×844`（輸入分頁／結果分頁）：`scrollWidth = clientWidth = 390`、`headerHeight = 44px`、`shRatio = 1.29` / `1.42`、0 console/page errors。

## 公開清單 18 語系一句話自然簡介草稿（R040）

- `en`: Calculate Austria BMSVG Abfertigung Neu (1.53% on 14 salaries), 3-year payout eligibility, and 6% tax vs. tax-free transfer.
- `zh-TW`: 試算奧地利 BMSVG 離職金提撥（1.53%×14 薪）、3 年領取資格，以及 6% 領現稅負與免稅轉存差額。
- `zh-CN`: 测算奥地利 BMSVG 离职金缴存（1.53%×14 薪）、3 年领取资格，以及 6% 领现税负与免税转存差额。
- `ja`: オーストリア BMSVG 退職金（14 ヶ月給与×1.53%）、3 年受給要件、6% 課税と非課税移管を比較試算します。
- `ko`: 오스트리아 BMSVG 퇴직금(14회 급여 1.53%), 3년 수령 요건, 6% 세금과 비과세 이전을 비교 계산합니다.
- `es`: Calcula la indemnización austriaca BMSVG (1,53 % sobre 14 pagas), los 3 años de requisito y el 6 % frente al traspaso sin impuestos.
- `pt`: Calcule a indenização austríaca BMSVG (1,53% em 14 salários), a regra dos 3 anos e os 6% de imposto vs. transferência isenta.
- `fr`: Calculez l'indemnité autrichienne BMSVG (1,53 % sur 14 mois), l'éligibilité à 3 ans et la taxe de 6 % face au transfert exonéré.
- `de`: Berechnet österreichische Abfertigung Neu (1,53 % auf 14 Gehälter), 3-Jahres-Frist und 6 % Auszahlung gegen steuerfreie Übertragung.
- `it`: Calcola l'indennità austriaca BMSVG (1,53% su 14 mensilità), il requisito di 3 anni e il confronto tra tassa al 6% e trasferimento esente.
- `ru`: Расчёт австрийского выходного пособия BMSVG (1,53% с 14 окладов), права через 3 года и налога 6% против безналогового перевода.
- `tr`: Avusturya BMSVG kıdem fonunu (14 maaşta %1,53), 3 yıl hak ediş koşulunu ve %6 vergili ödeme ile vergisiz aktarımı karşılaştırın.
- `ar`: احسب مكافأة نهاية الخدمة النمساوية BMSVG (1.53% على 14 راتباً) وشروط استحقاق 3 سنوات ومقارنة ضريبة 6% بالتحويل المعفى.
- `hi`: ऑस्ट्रिया BMSVG विदाई राशि (14 वेतन पर 1.53%), 3 साल की पात्रता और 6% कर बनाम कर-मुक्त ट्रांसफर की गणना करें।
- `bn`: অস্ট্রিয়ার BMSVG বিদায়ী ভাতা (১৪ বেতনে ১.৫৩%), ৩ বছরের যোগ্যতা এবং ৬% কর বনাম করমুক্ত স্থানান্তর হিসাব করুন।
- `id`: Hitung dana pesangon Austria BMSVG (1,53% dari 14 gaji), syarat 3 tahun, serta pajak 6% vs. transfer bebas pajak.
- `vi`: Tính quỹ trợ cấp thôi việc Áo BMSVG (1,53% trên 14 tháng lương), điều kiện 3 năm và so sánh thuế 6% với chuyển quỹ miễn thuế.
- `th`: คำนวณเงินชดเชย BMSVG ออสเตรีย (1.53% จาก 14 เดือน), เกณฑ์ 3 ปี และเทียบภาษี 6% กับการโอนปลอดภาษี

## 已知限制與下一步

- 本批依產線規範僅完成本機建置與提交；由 **GH 發布員** 接手建倉、推送 `main`、啟用 GitHub Pages、驗證線上服務並投遞 `directory-queue`。
- 實機待測：iPhone Safari / Android Chrome 主畫面安裝、實體手機 A4 列印預覽。
- 轉正前必做：依 `webapp-kit/docs/PERSONA-QA.md` 完成假人驗貨並補齊全 18 語系 UI。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T17:32:12.933Z
- **GitHub 儲存庫**：https://github.com/peterkuo/at-abfertigung（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/at-abfertigung/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs at-abfertigung --sync --queue` 投遞至 `webApps` 待合批收錄。

## v002 回歸檢查

讓長標題及署名自動換行，避免窄螢幕遮住說明鍵。
