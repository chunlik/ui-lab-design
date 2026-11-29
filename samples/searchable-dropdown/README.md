# Searchable Dropdown — 可搜尋下拉選單

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Long options lists make selection require excessive scrolling.
- **Apply / Avoid:** Long searchable choice lists; avoid adding search to short obvious lists.
- **Change:** Filter the actual options with a useful query field and clear/no-result behavior.
- **Preserve:** Option IDs, selected value, permissions, keyboard navigation and accessibility.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Search returns correct options; clear and no-result states work; keyboard selection retains true value. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2600 ms. Observed animation durations (ms): 2600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

較長的選項清單提供搜尋欄，輸入後縮小結果，避免只能不斷捲動。

## 產品移植指引（先讀）

- 核心行為：以真實輸入更新篩選結果，保留鍵盤、清除與無結果狀態；100+ 項可評估虛擬化，視實際效能與可存取性決定。這個示範為時間軸模擬，不是可操作 combobox。
- 適用情境：國家、地區、專案、成員等較長清單；項目少且易辨識時不用硬加搜尋。
- 保留真實資料、事件、焦點、取消與錯誤處理。展示用樣式、假游標、按鍵與循環不是正式產品功能。

## 來源觀察

- 來源影片（私人參考：perfect-dropdown-reference，未隨附），30fps，零起始 inclusive frame-range 955–1230，約略章節區間。
- 原片 Rule 4 稱 10+ items = search；100 以上建議 virtualize，屬經驗法則。
- 以下為重製設計值，不冒稱來源精確 easing、尺寸或時序。

## 時序表與動畫規格

T=2600ms，初始兩側顯示同一組 12 個國家的可見區段（示意資料：Argentina, Australia, Austria, Belgium, Brazil, Canada, Chile, China, Denmark, France, Germany, Japan）；700ms After 模擬輸入 Fra 並顯示 France；1500ms Before 捲到 France；2300ms 同步還原。沒有聲稱模擬時間等於實測查找效率。

## 版面與驗收

- Embed 678×226；Before x22、After x346；y16；兩 panel 310×190。Stage top38 bottom4；近距內容 244px，窄版可縮。
- Standalone 375px 直排，768/1280/1920 橫排；不可有文字裁切或水平溢出。
- `?embed=1&t=毫秒&pause=1`：[0, 700, 800, 1100, 1500, 1700, 2400, 2600, 2601, 5200]；preview=1100。
- 本 Demo 的驗收場景。對幀及第二輪 live 狀態必須通過。

## 正式產品的實作邊界

以真實輸入更新篩選結果，保留鍵盤、清除與無結果狀態；100+ 項可評估虛擬化，視實際效能與可存取性決定。這個示範為時間軸模擬，不是可操作 combobox。 不複製這個示範的循環、假資料或假按鍵。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
