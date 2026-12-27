# at-abfertigung 專案知識庫

> 最後壓縮日期：2026-12-28
> 本檔為 `at-abfertigung` 專案專屬知識（純標準 Markdown、隨專案 Git 保存；壓縮後建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 讓在奧地利工作的員工與外籍人士一秒算出 **BMSVG Abfertigung Neu**（1.53% × 14 薪）累積資遣基金、跨雇主累計 36 個月領取資格，以及「現金領取扣 6% 固定稅」與「免稅轉存新 BV-Kasse / Pensionskasse」的實際差額，完全本機離線、零上傳。

### 🏛️ 不可動憲法原則
- **雙階段精確法規邏輯**：`calc.js` 採整數歐分（Euro cents）與 `Date.UTC()` 日期運算，確保 `taxCents + netPayoutCents === grossCapitalCents` 零尾差，並區分「年資是否滿 36 繳費月」與「離職原因是否合於 § 14 BMSVG」。
- **`(A)` 類跨年度安全設計**：`LAW_META` 固定於 `calc.js`，跨過 `reviewDue` 僅顯示低調黃條提示而不封鎖試算（方便追溯舊年度）。
- **極簡與隱私底線**：`#language` 與 `#share` 均收進「？」彈窗（`R127` / `R053`），分享網址不夾帶薪資或日期參數；`#moreApps` 只放「？」底部（`R110`）。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- **2026-12-28｜14 薪等效月提撥採 `gross × 14 × 1.53% / 12`**：奧地利實務上 13/14 薪（Urlaubs-/Weihnachtsgeld）通常於 6 月、11 月雙倍入帳，本工具以全年等比例均攤顯示每月平均提撥（`Ø €/Monat`）與年提撥總額，若任職未滿整年且跨過發薪月，實際 BV-Kasse 帳單可能依合約發放時點略有差異，已在免責聲明中註明以 BV-Kasse 帳單為準。
- **2026-12-28｜Beta 期採 `[de, en]` 雙語**：依 `languages.md` `(A)` 類豁免省 Token，待摘除 `Beta` 轉正前須補齊全 18 語 UI，讓奧地利各國籍移工／學生都能以母語讀懂。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- **2026-12-28｜手機摘要條 `#mobileBar` 採一般流排版而非 `position: fixed`**：原本置底 `fixed` 條會在手機捲動至底部展開 `<details>` 時遮住 `#parentalPartTime`（被 `stability-smoke` 第 5 關攔截）；改放 `.tabs` 下方一般流後完全零遮擋且輸入頁一打開即可見即時淨額。
- **2026-12-28｜預設載入 5 年資遣真實範例**：考量無名氏薪資與日期非敏感個資（無姓名、稅號、IBAN），開箱帶入 `3.400 € × 14` 5 年範例搭配 3 個情境膠囊與 Undo Toast，兼具首屏 1 秒可用與一鍵清空體驗。

### 踩坑與解法（防重踩）
- **2026-12-28｜Windows Edge headless CDP 啟用 `DevToolsActivePort`**：Edge launcher 在 Windows 上可能將任務轉交子進程並提早退出，單靠 `stderr` 監聽會逾時；改為同時輪詢 `userDataDir/DevToolsActivePort` 並帶 `--disable-features=msEdgeStartupBoost` 即可穩定取得 CDP endpoint。`[promote:global]`（`stability-smoke.mjs` 已採此模式，自建截圖腳本亦須比照）

### 🚫 故意不做／已否決方案（Anti-Patterns）
- **2026-12-28｜不做 Abfertigung Alt（2003 年前舊制）混合計算**：舊制按單一雇主年資階梯（2–12 個月薪）且自願離職全額歸零，邏輯與稅制完全不同，強行合併會混淆使用者；聚焦 2003 年後全面適用的 Abfertigung Neu（BMSVG）。

## 📥 第四層：近期討論收件區（待壓縮）

（v001 Beta 初版已完成初次整理）
