# Circle Reveal — 圓形揭露

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A theme or visual change can feel disconnected from the action that caused it.
- **Apply / Avoid:** Occasional changes with a meaningful trigger origin; avoid applying reveal to routine navigation.
- **Change:** Reveal the new appearance around the actual trigger position if the platform supports it.
- **Preserve:** Theme state, contrast, content, focus and reduced-motion choice.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Reveal origin tracks the trigger; final theme is correct and legible; no animation is required to complete the change. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 設計目的

新畫面從操作附近以圓形逐步揭露，讓畫面的變化與使用者剛才的動作建立連結。

適用情境：適合少量具有明確觸發位置的轉場或主題切換；不建議套用到每次普通導覽。

## 產品移植指引（先讀）

- 由實際導覽／開合狀態觸發；不複製固定展示框、固定循環、假資料或 Before/After。
- Detail clip-path: circle(0px at 222px 14px)→circle(270px at 222px 14px)。最大半徑需覆蓋四角；返回反向縮回。
- 返回、取消、重複觸發及系統減少動態效果須由目標框架處理。減少動態時可直接切換或採短淡化。
- Demo 的尺寸、色彩及時序為重製設定，不是原作者精確參數。

## 本版展示情境

從主題按鈕切換深色模式（設定 · 淺色／深色）。這是為提高可讀性而設計的原創示範介面，並非來源影片的視覺還原。Before 與 After 使用同一主題、資料及最終狀態，只比較轉場。

## 來源與逐幀觀察

原始檔 `transition-styles-reference（私人參考，未隨附）`。30fps、720×1280、360 decoded video frames。原片標題 Transition Styles。

- 參考區間 n0=210–n1=239（零起算、含兩端，近似聚焦段）。
- 參考幀：214, 216, 219。n214–219：約 167ms，藍色圓形從第一張卡片靠右區域擴張，揭露 Detail；精確中心及曲線無法從縮圖唯一反推。
- 原片 easing、精確尺寸及回彈不可唯一反推；以下為 UI-Lab 重製規格，過衝 0px。

## 觸發與現行 Demo 時序

T=2000ms，Before 在 400ms/1300ms 直接切換，After 平滑進出。

| 區間 | 狀態 | 時長 | easing |
|---|---|---:|---|
| 0–400 | Explore | 400ms | hold |
| 400–620 | 進場 | 220ms | `cubic-bezier(0,0,.2,1)` |
| 620–1300 | Detail | 680ms | hold |
| 1300–1520 | 返回 | 220ms | `cubic-bezier(.4,0,1,1)` |
| 1520–2000 | Explore | 480ms | hold |

Detail clip-path: circle(0px at 222px 14px)→circle(270px at 222px 14px)。最大半徑需覆蓋四角；返回反向縮回。

## 版面與驗收

依 `本 Demo 版面契約`：embed 678×226；兩 panel 310×190；stage 148px 高；局部介面框 244×136，內容區 242×134。375px 直排，桌面橫排。介面框內揭露、出入畫為有意裁切，面板文字不可裁切。

對幀：0, 399, 400, 455, 510, 620, 900, 1300, 1410, 1520, 1999, 2000, 2001, 4000ms（`?embed=1&t=...&pause=1`）。

本 Demo 的驗收場景；原開發驗收紀錄（未隨附） 驗證進場、回程、循環及第二輪 live 狀態。截圖另須人工檢查。

## 框架移植

CSS 可參考本頁 keyframes；React Motion 可使用現有 animate / transition，React Native 可用現有 Reanimated 或原生導航 API 實作等效狀態及曲線。以上不是跨框架已測試程式碼，勿增加不必要依賴。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
