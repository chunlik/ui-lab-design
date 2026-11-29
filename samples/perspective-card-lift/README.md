# Perspective Card Lift — 卡片抬升與立體光影

## Agent Brief

**Product intent:** Motion. **Gallery kind:** motion.

- **Problem:** A flat lift may not communicate a purposeful depth cue.
- **Apply / Avoid:** Occasional card emphasis such as tickets; avoid constant 3D effects on ordinary lists.
- **Change:** Combine restrained lift, perspective, lighting and separated shadow to imply depth.
- **Preserve:** Card content, hit area, selection, contrast and motion preferences.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Text and controls remain readable and reachable; reduced motion can use a stable flat emphasis. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 2400 ms. Observed animation durations (ms): 2400. These are demonstration observations, not product requirements.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

兩張會員卡同步抬升；右側加入透視傾斜、光澤及分離陰影，讓卡片像是從平面浮起，而非單純向上位移。

## 產品移植指引
會員卡、票券、卡片預覽的短暫強調；一般列表不需要立體特效，減少動態時維持可讀平面。

## 來源
19 rules that make apps feel expensive（私人參考：19-expensive-app-rules-reference，未隨附），30fps，零起始 frame 1900–1990（約略章節窗口）。參數是教學重製估計，不是原片量測。

## 時序與設計
T=2400ms。0–400ms 兩側平面；400–800ms 同步 translateY(0→−8px)，ease-in-out。After 同時 rotateX(0→14deg)、rotateY(0→−20deg)，父層 perspective 360px，光澤及陰影 opacity 0→1。800–1400ms 保持；1400–1800ms 同步回原狀；1800–2400ms 靜止。不是游標追蹤；原片的卡片有透視與光影，新版加入同步抬升作為教學重製。正式產品可使用 180–300ms、較小角度；非必要勿讓整個頁面傾斜。

## 對幀
`?embed=1&t=<ms>&pause=1`：0, 400, 600, 800, 1000, 1400, 1600, 1800, 2400, 2401, 4800。驗證循環及第二輪 live，reduced motion 定格 1000ms。

## 版面
678×226 embed；兩面板各 310×190，stage top38/bottom4；244×136 視窗；窄版直排。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
