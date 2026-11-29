# Origin Awareness — 從觸發位置展開

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** An overlay expanding from the center can feel detached from its trigger.
- **Apply / Avoid:** Menus with a meaningful trigger anchor; avoid assuming a fixed screen center or ignoring edge constraints.
- **Change:** Set expansion origin relative to the actual trigger and available placement.
- **Preserve:** Menu content, final position, focus, dismissal and accessible trigger.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Origin matches real anchor; menu stays within usable bounds; focus restores on close. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同一個選單從中央放大，或從加號觸發點附近向上展開；後者讓操作與內容有更清楚的空間關聯。

## 產品移植指引（先讀）

- 核心行為：以真實觸發元件決定 transform-origin，選單翻轉時更新 origin；不強制所有浮層從左下角展開。
- 適用情境：選單、浮層、工具按鈕。
- 保留真實資料、事件、焦點、取消與錯誤處理。展示用樣式、假游標、按鍵與循環不是正式產品功能。

## 來源觀察

- 來源影片（私人參考：19-ux-animation-principles-reference，未隨附），30fps，零起始 inclusive frame-range 40–70，約略章節區間。
- 約 1.5–2.1s：原片對比從中央放大與從按鈕展開；未明示 scale 或 easing。
- 以下為重製設計值，不冒稱來源精確 easing、尺寸或時序。

## 時序表與動畫規格

| 時間 | 行為 |
|---|---|
| 0–400ms | scale .55 / opacity 0 |
| 400–680ms | 兩側 ease-out，scale .55→1、opacity 0→1；Before 中央、After 左下 (12px, 100%) |
| 680–1400ms | 相同完成畫面 |
| 1400–1600ms | ease-in 收合 |
| 1600–2000ms | 關閉 |

## 版面與驗收

- Embed 678×226；Before x22、After x346；y16；兩 panel 310×190。Stage top38 bottom4；近距內容 244px，窄版可縮。
- Standalone 375px 直排，768/1280/1920 橫排；不可有文字裁切或水平溢出。
- `?embed=1&t=毫秒&pause=1`：[0, 400, 480, 680, 900, 1400, 1600, 2000, 2001, 4000]；preview=900。
- 本 Demo 的驗收場景。對幀及第二輪 live 狀態必須通過。

## 正式產品的實作邊界

以真實觸發元件決定 transform-origin，選單翻轉時更新 origin；不強制所有浮層從左下角展開。 不複製這個示範的循環、假資料或假按鍵。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 2 項（約 9–13s）。影片示範：從新增按鈕展開 Notes 選單。現有實作及時序不變。


> 補充來源：bottom-navigation-designs-reference.mp4，約 110–132s，More 入口附近展開工具清單；不覆寫核准參數。
> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
