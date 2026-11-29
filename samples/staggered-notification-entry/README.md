# Staggering — 多元素錯峰進場

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** Simultaneous notification entry can obscure sequence, while large stagger delays important content.
- **Apply / Avoid:** A small batch of ordered notifications; avoid delaying urgent information or inventing an arrival order.
- **Change:** Use a short restrained stagger for visual entry when order matters.
- **Preserve:** Actual notification content, arrival order, accessible announcements and dismissals.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** All notifications appear promptly in correct order; rapid arrivals and dismissal do not lose content. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

多張通知保留相同的個別進場時間，僅錯開開始時間，建立容易辨識的視覺節奏。

## 產品移植指引（先讀）

- 核心行為：用短 stagger 依次顯示有限數量元素，保留內容、可操作性與取消；不要讓大量項目累積長等待。
- 適用情境：通知群組、首次載入的短清單；長清單或頻繁開啟時縮短或取消 stagger。
- 保留真實資料、事件、焦點、取消與錯誤處理。展示用樣式、假游標、按鍵與循環不是正式產品功能。

## 來源觀察

- 來源影片（私人參考：19-ux-animation-principles-reference，未隨附），30fps，零起始 inclusive frame-range 71–94，約略章節區間。
- 約 2.4–3.0s：原片通知卡從上至下依序出現；未明示 delay。
- 以下為重製設計值，不冒稱來源精確 easing、尺寸或時序。

## 時序表與動畫規格

| 元素 | Before | After |
|---|---|---|
| 4 張通知 | 400–600ms 同時進場 | 400/470/540/610ms 開始，各 200ms ease-out |
| 屬性 | opacity 0→1、Y 8→0 | 相同 |
| 停留 | 至 1400ms | 至 1400ms |
| Reset | 1400–1600ms 全部同步 | 同左，無延後 reset |

## 版面與驗收

- Embed 678×226；Before x22、After x346；y16；兩 panel 310×190。Stage top38 bottom4；近距內容 244px，窄版可縮。
- Standalone 375px 直排，768/1280/1920 橫排；不可有文字裁切或水平溢出。
- `?embed=1&t=毫秒&pause=1`：[0, 400, 470, 500, 540, 610, 650, 810, 900, 1400, 1500, 1600, 2000, 2001, 4000]；preview=900。
- 本 Demo 的驗收場景。對幀及第二輪 live 狀態必須通過。

## 正式產品的實作邊界

用短 stagger 依次顯示有限數量元素，保留內容、可操作性與取消；不要讓大量項目累積長等待。 不複製這個示範的循環、假資料或假按鍵。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 3 項（約 13–16s）。影片示範：Inbox 清單錯峰。現有實作及時序不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
