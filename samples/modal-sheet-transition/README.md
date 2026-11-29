# Modal Sheet — 底部彈出面板

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** A temporary task can feel like unrelated navigation.
- **Apply / Avoid:** Filters, selection and short settings tasks; avoid sheets for complex flows requiring a full page.
- **Change:** Present a bottom sheet over retained context with real open/close state.
- **Preserve:** Underlying list, selected filters, focus, dismissal and platform back behavior.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Close and applicable Escape/back work; background interaction is managed; focus restores on dismissal. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 設計目的

讓短暫任務從螢幕底部滑入，關閉後回到原本的畫面，讓使用者知道自己並未離開目前流程。

適用情境：適合快速設定、篩選、選取及暫時性任務；實際產品需支援關閉、焦點管理和適當的手勢。

## 產品移植指引（先讀）

- 由實際導覽／開合狀態觸發；不複製固定展示框、固定循環、假資料或 Before/After。
- Detail translateY 100%→0，獨立 backdrop opacity 0→.30；Explore 不縮放，退出反向。示範採局部 101px 高 sheet（上方保留 33px 背景），產品依內容決定高度。
- 返回、取消、重複觸發及系統減少動態效果須由目標框架處理。減少動態時可直接切換或採短淡化。
- Demo 的尺寸、色彩及時序為重製設定，不是原作者精確參數。

## 本版展示情境

商品清單 → 局部篩選面板（商店 · 淡紫）。這是為提高可讀性而設計的原創示範介面，並非來源影片的視覺還原。Before 與 After 使用同一主題、資料及最終狀態，只比較轉場。

## 來源與逐幀觀察

原始檔 `transition-styles-reference（私人參考，未隨附）`。30fps、720×1280、360 decoded video frames。原片標題 Transition Styles。

- 參考區間 n0=150–n1=179（零起算、含兩端，近似聚焦段）。
- 參考幀：170, 175, 179。n170–179：約 300ms，Detail 從底部退出，露出原畫面；原片選中區間主要展示關閉。
- 原片 easing、精確尺寸及回彈不可唯一反推；以下為 UI-Lab 重製規格，過衝 0px。

## 觸發與現行 Demo 時序

T=2000ms，Before 在 400ms/1300ms 直接切換，After 平滑進出。

| 區間 | 狀態 | 時長 | easing |
|---|---|---:|---|
| 0–400 | Explore | 400ms | hold |
| 400–700 | 進場 | 300ms | `cubic-bezier(0,0,.2,1)` |
| 700–1300 | Detail | 600ms | hold |
| 1300–1600 | 返回 | 300ms | `cubic-bezier(.4,0,1,1)` |
| 1600–2000 | Explore | 400ms | hold |

Detail translateY 100%→0，獨立 backdrop opacity 0→.30；Explore 不縮放，退出反向。示範採局部 101px 高 sheet（上方保留 33px 背景），產品依內容決定高度。

## 版面與驗收

依 `本 Demo 版面契約`：embed 678×226；兩 panel 310×190；stage 148px 高；局部介面框 244×136，內容區 242×134。375px 直排，桌面橫排。介面框內揭露、出入畫為有意裁切，面板文字不可裁切。

對幀：0, 399, 400, 475, 550, 700, 900, 1300, 1450, 1600, 1999, 2000, 2001, 4000ms（`?embed=1&t=...&pause=1`）。

本 Demo 的驗收場景；原開發驗收紀錄（未隨附） 驗證進場、回程、循環及第二輪 live 狀態。截圖另須人工檢查。

## 框架移植

CSS 可參考本頁 keyframes；React Motion 可使用現有 animate / transition，React Native 可用現有 Reanimated 或原生導航 API 實作等效狀態及曲線。以上不是跨框架已測試程式碼，勿增加不必要依賴。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
