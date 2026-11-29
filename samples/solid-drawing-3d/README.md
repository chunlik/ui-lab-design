---
tags: [3d, perspective, flip, card, depth]
source-reference: clip-solid-drawing-3d (not distributed)
source-origin: Instagram reel "20 Principles of UX & Animation" — 原則 11(20-principles-ux-animation（私人參考，未隨附）,0:14.6–0:16.6)
frame-fps: 30
---

# Solid Drawing — 給平面體積

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A flat flip may not communicate front/back spatial relationships.
- **Apply / Avoid:** Meaningful two-sided cards; avoid adding 3D motion to ordinary content replacement.
- **Change:** Use perspective on the complete flip scene with correct front/back orientation and backface behavior.
- **Preserve:** Card content, final sides, accessibility, hit areas and original flip intent.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Both faces are oriented correctly; hidden face does not receive input; text remains clear and reduced motion can switch directly. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Legacy: no registered cycle; seek not certified. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements. V08: scene top 106.5px, scale(.72), original 208×128px internal dimensions and 700px perspective. Both rotations use cubic-bezier(.45,.05,.55,.95); original 2400ms cycle retained.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

同一張卡做 rotateY 翻面:Before 沒有 perspective,翻面變成「壓扁」(無滅點,假 3D);After 加 `perspective: 700px`,卡片真實轉出側邊厚度與近大遠小。

## 產品移植指引（先讀）

- **應移植的行為：**卡片翻面須保留正背面、透視及可存取語義；用目標平台支援的 3D API。
- **現行 Demo 時序：**T=2400ms；240–1241ms 翻到背面，約 1999–2400ms 翻回（約 401ms）；After perspective 700px，曲線 cubic-bezier(.45,.05,.55,.95)。
- **產品驗收：**背面文字方向正確，隱藏面不攔截輸入；減少動態時可直接切換。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件:自動循環(翻面)
- 可中斷:否

## 時序表

demo 為 2400ms 循環。翻面 ~1000ms(來源 f_0013–f_0043 讀數)。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | delay | 備註 |
|---|------|------|----|----|------|--------|-------|------|
| 1 | 卡(Before/After) | rotateY | 0° | 180° | 1000ms | `cubic-bezier(.45,.05,.55,.95)` | 240ms | 翻到背面 |
| 2 | 場景(After) | perspective | — | 700px | — | — | — | 常駐 |
| 3 | 場景(Before) | perspective | — | none | — | — | — | 常駐 |
| 4 | 卡 | rotateY | 180° | 0° | 約 401ms | cubic-bezier(.45,.05,.55,.95) | 約 1999ms | 循環尾翻回 |

- 卡面:正面 = 晶片+卡號;背面 = 磁條+簽名條(123)

## 逐幀觀察(原始參考幀（未隨附） @30fps,幀 n = (n-1)/30 秒)

- f_0001–f_0012(0–0.4s):兩張卡正面靜止
- f_0013–f_0043(0.4–1.4s):翻面。Before 卡寬度塌縮(平面伸縮);After 卡轉出透視側邊
- f_0044–f_0072(1.47–2.4s):背面 hold;循環尾翻回

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | 外層 `perspective: 700px`;卡 `transform-style: preserve-3d` + `rotateY(180deg)` 1s |
| Motion (React) | `animate={{ rotateY: 180 }}` 外層包 `style={{ perspective: 700 }}` |
| Reanimated | `withTiming(180,{duration:1000})` + container `perspective: 700` |

## 可複用的部分

- 卡片翻面、3D 元件展示、flip board、下拉選單的立體層
- 公式:任何 rotateX/Y 都要有 perspective(600–1000px);距離越近透視越強
- 對幀驗證:`index.html?t=740&pause=1` After 應見側邊透視、Before 應是壓扁

> 補充來源（非本 Demo 參數）：19 Principles of UX & Animation（私人參考：19-ux-animation-principles-reference，未隨附），第 17 項。唱片封面隨游標傾斜，增加深度；不同於本 Demo 翻面。 原有 Demo 時序及實作不變。


> 補充來源（非現行 Demo 參數）：19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），第 17 項（約 63–67s）。影片示範：Wallet 會員卡透視與光影。本次另外收錄 #84 Perspective Card Lift，既有翻面 Demo 不變。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
