# Dropdown Keyboard Navigation — 下拉選單鍵盤導覽

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A pointer-only menu excludes efficient keyboard operation.
- **Apply / Avoid:** Desktop menus or selectable dropdowns; use the native or appropriate accessible pattern, not arbitrary key rules.
- **Change:** Implement focus movement, confirmation and dismissal according to the chosen control semantics.
- **Preserve:** Options, selected value, focus return, accessible name and existing native behavior.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Applicable arrows, Enter and Escape work; focus returns correctly; pointer and keyboard selection agree. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3600 ms. Observed animation durations (ms): 3600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

用方向鍵在下拉選單移動焦點，Enter 確認選項；提供 Esc 關閉及返回觸發元件的行為。

## 產品移植指引（先讀）

- 核心行為：方向鍵在已開啟選單導覽，Enter 選取，Esc 關閉未確認的選單並還原焦點；遵循選擇元件實際模式，避免攔截瀏覽器所有鍵。示範為自動按鍵演示，不是真正互動元件。
- 適用情境：桌面下拉選單、表單選擇、鍵盤操作；使用平台原生控制或依對應 ARIA pattern。
- 保留真實資料、事件、焦點、取消與錯誤處理。展示用樣式、假游標、按鍵與循環不是正式產品功能。

## 來源觀察

- 來源影片（私人參考：perfect-dropdown-reference，未隨附），30fps，零起始 inclusive frame-range 655–950，約略章節區間。
- 原片 Rule 3 明示方向鍵、Enter 及 Esc。
- 以下為重製設計值，不冒稱來源精確 easing、尺寸或時序。

## 時序表與動畫規格

T=3600ms。400ms 開選單；700ms 第一個 ↓，1000ms 第二個 ↓；1400ms Enter，After 選取 Settings 並關閉，Before 無反應。2300ms After 再次開啟（焦點維持 Settings），2900ms Esc 關閉而不改變選取，3300ms 兩側重置。

## 版面與驗收

- Embed 678×226；Before x22、After x346；y16；兩 panel 310×190。Stage top38 bottom4；近距內容 244px，窄版可縮。
- Standalone 375px 直排，768/1280/1920 橫排；不可有文字裁切或水平溢出。
- `?embed=1&t=毫秒&pause=1`：[0, 500, 800, 1150, 1400, 1600, 1900, 2500, 3000, 3400, 3600, 3601, 7200]；preview=1900。
- 本 Demo 的驗收場景。對幀及第二輪 live 狀態必須通過。

## 正式產品的實作邊界

方向鍵在已開啟選單導覽，Enter 選取，Esc 關閉未確認的選單並還原焦點；遵循選擇元件實際模式，避免攔截瀏覽器所有鍵。示範為自動按鍵演示，不是真正互動元件。 不複製這個示範的循環、假資料或假按鍵。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
