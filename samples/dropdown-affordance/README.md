# Dropdown Affordance — 下拉選單操作辨識度

## Agent Brief

**Product intent:** Visual Design. **Gallery kind:** static.

- **Problem:** A dropdown can resemble a noninteractive field or have weak affordance.
- **Apply / Avoid:** Form and settings selection; avoid relying on hover for touch or adding meaningless icons.
- **Change:** Clarify the trigger with appropriate boundary, indicator and focus/hover states.
- **Preserve:** Selected value, actual menu, accessible name, target size and keyboard behavior.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use existing design tokens and semantic structure; no animation is required for this visual rule. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Trigger is recognizable and reachable by touch and keyboard; focus is visible; hover is optional. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Static comparison; no animation observed in the captured states.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

用清楚的選單箭頭、邊界及可辨識的 hover 狀態，搭配較大的操作範圍，讓下拉選單更容易辨識與操作。

## 產品移植指引（先讀）

- 核心行為：正式產品使用原生 select 或正確的可存取自訂選單；整個 trigger 可操作、提供焦點與 hover 狀態。44px 為示範建議，不是所有平台的硬性門檻。
- 適用情境：設定、表單及桌面選單；觸控不可依賴 hover，應有可見焦點及平台適用熱區。
- 保留真實資料、事件、焦點、取消與錯誤處理。展示用樣式、假游標、按鍵與循環不是正式產品功能。

## 來源觀察

- 來源影片（私人參考：perfect-dropdown-reference，未隨附），30fps，零起始 inclusive frame-range 95–380，約略章節區間。
- 原片 Rule 1 明示箭頭、hover state 及 44 pixel click target。
- 以下為重製設計值，不冒稱來源精確 easing、尺寸或時序。

## 比較規格

Before 24px 高、低對比邊界、模糊提示；After 44px 高、清楚向下箭頭、深綠邊界及淡綠 hover 底色。兩邊相同文字；游標為示意。

## 版面與驗收

- Embed 678×226；Before x22、After x346；y16；兩 panel 310×190。Stage top38 bottom4；近距內容 244px，窄版可縮。
- Standalone 375px 直排，768/1280/1920 橫排；不可有文字裁切或水平溢出。
- `?embed=1&t=毫秒&pause=1`：[0, 1, 1000]；preview=0。
- 本 Demo 的驗收場景。零動畫、固定 DOM 與樣式必須通過。

## 正式產品的實作邊界

正式產品使用原生 select 或正確的可存取自訂選單；整個 trigger 可操作、提供焦點與 hover 狀態。44px 為示範建議，不是所有平台的硬性門檻。 不複製這個示範的循環、假資料或假按鍵。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
