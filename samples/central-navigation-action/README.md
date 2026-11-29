# Central Navigation Action — 中央主操作與導航分離

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A central create action can be mistaken for a navigation destination.
- **Apply / Avoid:** Frequent creation in a tab-based app; avoid changing tab selection for a transient action.
- **Change:** Distinguish the create trigger from destinations and open its real editor near the trigger when appropriate.
- **Preserve:** Current tab, all destinations, editor state, dismissal and focus.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Create does not change selected tab; editor opens/closes correctly and focus returns. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 3000 ms. Observed animation durations (ms): 3000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 原理
同一發文操作與導航狀態；After 將中央新增按鈕和分頁明確區分，編輯面板從操作位置附近展開。

## 產品移植指引
適合高頻創建操作，如新增紀錄或發文。主操作不是目的地，不應改變目前分頁；需提供關閉、焦點管理及可及名稱。

## Before / After
- Before：主操作與分頁同級。
- After：主操作突出並就地展開。

## Motion spec
400–700ms 開啟相同發文面板，1800–2100ms 關閉。Before 平面＋圖示、面板在畫面中部；After 中央獨立圓形主操作、面板由底部觸發位置附近滑入。兩側 Home 選取保持不變，不模擬成功送出。

完整循環 3000ms。`?embed=1&t=1400&pause=1` 為預覽；`?t=&pause=1` 設置真實時間軸。Reduced Motion 預設定格於 1400ms。由單一 CSS 時間軸驅動 SVG 幾何及讀值，無外部依賴。

所有數值、文案及數據為教學示意；時序為重製參數，不是原片精確量測。SVG 是固定教學圖像，非可互動產品元件。正式產品使用真實資料與事件、維持一致狀態，提供可及性與合理 reduced-motion 替代方案。

## 版面契約
embed 678×226、兩面板 310×190、場景 244×136；standalone ≤677px 疊排。

## 驗收
本 Demo 的驗收場景。檢查時間：0, 1, 400, 500, 700, 1100, 1400, 1800, 1950, 2100, 2500, 3000, 3001, 6000ms。需實際目視 Gallery 縮圖及 Modal。

## 來源
`bottom-navigation-designs-reference.mp4`（私人參考：bottom-navigation-designs-reference，未隨附），frame-range 1020–1739（零起算、含兩端、約略章節窗口）。保留原始影片，未宣稱作者、授權或精確切鏡。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
