# Shared Element — 共享元素轉場

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** Replacing a shared image can break visual continuity between list and detail.
- **Apply / Avoid:** Same data item present on both screens; avoid matching unrelated images just because they look similar.
- **Change:** Animate the same identifiable element between its actual source and destination bounds.
- **Preserve:** Data ID, list scroll, navigation state, image content and focus.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Shared identity and destination match; missing source and cancelled transitions have a usable fallback. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2000 ms. Observed animation durations (ms): 2000. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

## 設計目的

讓兩個畫面中的同一個元素保持視覺連續，例如清單圖片自然展開成詳情頁主圖，幫助使用者理解目前所在的位置。

適用情境：適合商品、文章、相簿及卡片詳情；確保是同一筆資料、同一個視覺元素。

## 產品移植指引（先讀）

- 由實際導覽／開合狀態觸發；不複製固定展示框、固定循環、假資料或 Before/After。
- After 只有一個 .shared-hero；x=10→0、y=32→0、w=86→242、h=58→78、radius 6→0。Explore 其餘內容先淡出，Detail 文字稍後淡入；返回反向。
- 返回、取消、重複觸發及系統減少動態效果須由目標框架處理。減少動態時可直接切換或採短淡化。
- Demo 的尺寸、色彩及時序為重製設定，不是原作者精確參數。

## 本版展示情境

住宿圖片 → 詳情主圖（旅遊 · 暖沙色）。這是為提高可讀性而設計的原創示範介面，並非來源影片的視覺還原。Before 與 After 使用同一主題、資料及最終狀態，只比較轉場。

## 來源與逐幀觀察

原始檔 `transition-styles-reference（私人參考，未隨附）`。30fps、720×1280、360 decoded video frames。原片標題 Transition Styles。

- 參考區間 n0=120–n1=149（零起算、含兩端，近似聚焦段）。
- 參考幀：141, 144, 149。n141–149：約 267ms，Explore 的藍色卡片向上及左右擴張成 Detail hero，其他內容之後出現。
- 原片 easing、精確尺寸及回彈不可唯一反推；以下為 UI-Lab 重製規格，過衝 0px。

## 觸發與現行 Demo 時序

T=2000ms，Before 在 400ms/1300ms 直接切換，After 平滑進出。

| 區間 | 狀態 | 時長 | easing |
|---|---|---:|---|
| 0–400 | Explore | 400ms | hold |
| 400–720 | 進場 | 320ms | `cubic-bezier(.4,0,.2,1)` |
| 720–1300 | Detail | 580ms | hold |
| 1300–1620 | 返回 | 320ms | `cubic-bezier(.4,0,.2,1)` |
| 1620–2000 | Explore | 380ms | hold |

After 只有一個 .shared-hero；x=10→0、y=32→0、w=86→242、h=58→78、radius 6→0。Explore 其餘內容先淡出，Detail 文字稍後淡入；返回反向。

共享元素子時序：Explore 其餘內容 400–500ms 淡出；住宿詳情與 CTA 580–720ms 淡入。返回 Detail 1300–1400ms 淡出，Explore 1520–1620ms 淡回；共享圖片持續移動 1300–1620ms。

## 版面與驗收

依 `本 Demo 版面契約`：embed 678×226；兩 panel 310×190；stage 148px 高；局部介面框 244×136，內容區 242×134。375px 直排，桌面橫排。介面框內揭露、出入畫為有意裁切，面板文字不可裁切。

對幀：0, 399, 400, 480, 560, 720, 900, 1300, 1460, 1620, 1999, 2000, 2001, 4000ms（`?embed=1&t=...&pause=1`）。

本 Demo 的驗收場景；原開發驗收紀錄（未隨附） 驗證進場、回程、循環及第二輪 live 狀態。截圖另須人工檢查。

## 框架移植

CSS 可參考本頁 keyframes；React Motion 可使用現有 animate / transition，React Native 可用現有 Reanimated 或原生導航 API 實作等效狀態及曲線。以上不是跨框架已測試程式碼，勿增加不必要依賴。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
