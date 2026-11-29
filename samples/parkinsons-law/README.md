---
tags: [parkinsons-law, parkinson, otp, code, automation, design-law]
source-reference: 20-design-laws-motion-reference (not distributed)
source-origin: Instagram reel "20 Design Laws to Give Claude (In under 25 seconds)" — 15 Parkinson's law (18.15–18.43s)
frame-fps: 30
---

# Parkinson's law — 帕金森定律

## Agent Brief

**Product intent:** Interaction. **Gallery kind:** motion.

- **Problem:** Manual repetition of an OTP adds avoidable work.
- **Apply / Avoid:** Platform-supported OTP autofill; avoid bypassing verification or assuming autofill is always available.
- **Change:** Offer authorized autofill/paste for the same code. The demo illustrates reducing repeated work, not experimental proof of Parkinson's law.
- **Preserve:** Verification, security, manual entry, consent and failure paths.
- **Implementation:** Inspect the target first, use its existing architecture, and apply only this local change. Use real events and state; handle cancellation and reduced motion where applicable. Do not copy the demo loop, fake data or fixed presentation dimensions.
- **Acceptance:** Valid autofill/paste works; manual correction and invalid-code handling remain; E02 demo change is separate. Verify on the target; these are proposed checks, not executed product tests.
- **Reference:** Registered demo cycle: 1600 ms. Observed animation durations (ms): 1600. These are demonstration observations, not product requirements. Animation illustrates the principle; do not add animation unless the target interaction needs it. E02 remains deferred: OTP autofill is an illustrative reduction in manual work, not an empirical validation of Parkinson’s law.

Evidence: [`index.html`](index.html); detailed specification below. Source observations and reconstruction estimates are not measured product parameters. If a remaining detail conflicts with the current demo, report the discrepancy before implementation; do not guess.

Enter Code 畫面：Before 手動輸入 5、2；After 顯示 From Messages 526134，六格自動填入 526134，建議列消失。自動化把工作時間壓縮到可用的最短；本 demo 只模擬可見鍵盤前兩列，不讀真實簡訊、不索取驗證碼。


> 原始參考影片及抽幀不隨本版提供；歷史觀察僅作參考。來源描述見發行根目錄 ATTRIBUTION.md。

## 產品移植指引（先讀）

- **應移植的行為：**以平台支援的驗證碼自動填寫減少輸入；本示範是法則的延伸應用，不表示已驗證原法則。
- **現行 Demo 時序：**T=1600ms；400–520ms 六碼同步淡入、SMS 文字淡出；520–1200 停留 680ms；1200–1400 reset 200ms；灰色建議容器一直保留。
- **產品驗收：**不讀未授權簡訊、不使用展示驗證碼；真實輸入支援貼上、修改及安全驗證。
- 來源觀察保留原出處；現行時序依本版 CSS/JS 靜態核對，百分比換算可能四捨五入。下方框架片段是局部示例，未經完整框架測試；有差異時核對 Demo，不把估計值當精確量測。展示循環、固定尺寸及重置不代表產品需求。

## 觸發

- 事件：自動循環（Before 52 → 自動填入 → After 526134 → 還原）
- 可中斷：否

## 時序表

demo 為 1600ms 循環。來源影片以 30fps 抽幀（33ms 量化）；填入時間見「逐幀觀察」，實作採參考檔的 120ms。

| # | 元素 | 屬性 | 起 | 終 | 時長 | easing | keyframe % | 備註 |
|---|------|------|----|----|------|--------|------------|------|
| 1 | `.digit` (×6) | opacity | 0 | 1 | 120ms | `cubic-bezier(0, 0, 0.2, 1)` | 25 → 32.5 | 六碼同時自動填入 |
| 2 | `.sms` | opacity | 1 | 0 | 120ms | 同上 | 25 → 32.5 | 建議列消失 |
| 3 | 全部 | hold | — | — | 680ms | — | 32.5 → 75 | After 停留 |
| 4 | `.digit` (×6) | opacity | 1 | 0 | 200ms | `cubic-bezier(0.4, 0, 0.2, 1)` | 75 → 87.5 | 還原 |
| 5 | `.sms` | opacity | 0 | 1 | 200ms | 同上 | 75 → 87.5 | SMS 文字回來，容器保持 |
| 6 | 全部 | hold | — | — | 200ms | — | 87.5 → 100 | Before 停留 |

## Easing / Spring 參數

- CSS：進場 `cubic-bezier(0, 0, 0.2, 1)`（ease-out）、還原 `cubic-bezier(0.4, 0, 0.2, 1)`（ease-in-out）
- Motion：`cubicBezier(0, 0, 0.2, 1)` / `cubicBezier(0.4, 0, 0.2, 1)`
- Reanimated：`Easing.bezier(0, 0, 0.2, 1)` / `Easing.bezier(0.4, 0, 0.2, 1)`
- 參數來源：參考檔標示 120ms 自動填寫（估計值）；來源 30fps 下只能確認發生在 18.15–18.43s 之間，無法反推精確曲線，故沿用參考檔曲線。
- Reset easing：CSS `animation-timing-function` 掛在 reset 起點 keyframe（75%），不是 100%。

## 逐幀觀察（原始參考幀（未隨附） @30fps，起點 18.07s，n0=542）

- `原始參考幀 f_0004.png（未隨附）`（18.17s）：Before。Enter Code、六格顯示 5、2、其餘空、建議列 From Messages 526134。
- 本 demo 的 Before 為靜態重現（空 suggestion 容器、無 SMS 文字），與原片的「建議列可見」不同；這是刻意的靜態重現，用於對比自動填入前後。
- `原始參考幀 f_0008.png（未隨附）`（18.30s）：自動填入進行中。
- `原始參考幀 f_0020.png（未隨附）`（18.70s）：After。六格 526134、建議列消失。
- `原始參考幀 f_0021.png（未隨附）`–`原始參考幀 f_0026.png（未隨附）`：After 停留。

## 移植對照

| 框架 | 關鍵寫法 |
|------|----------|
| CSS | `@keyframes fillCode { 0%,25% { opacity:0; tf:E } 32.5% { opacity:1 } 75% { opacity:1; tf:S } 87.5%,100% { opacity:0 } }` |
| Motion (React) | `animate={{ opacity: 1 }} transition={{ duration: 0.12, ease: cubicBezier(0,0,0.2,1) }}` |
| Reanimated | `withTiming(1, { duration: 120, easing: Easing.bezier(0, 0, 0.2, 1) })` |

## 版面契約

Legacy-compatible：embed（678×226）與 desktop（≥678px）維持原始 310×190 雙 panel 座標；窄版 standalone（<678px）只把 `.card` 直排並在需要時 `zoom` 縮放。窄版是 compatibility 修復，不改 keyframes、delay、hook 或 embed/desktop。標準樣本契約見 `本 Demo 版面契約`。
## 可複用的部分

- 驗證碼、自動填寫、表單：用自動化壓縮手動輸入時間
- 公式：120ms 同步填入六格 + 建議列淡出；固定外框避免鍵盤跳動
- 不讀真實簡訊、不索取驗證碼、不連接系統

對幀驗證：`?t=0` Before 52、`?t=460` 填入中、`?t=520` After 526134、`?t=900` After 停留、`?t=1300` 還原中、`?t=1400` 回到 Before、`?t=1599` / `?t=1600` / `?t=1601` / `?t=3200` 循環邊界。

> 來源界線：本版只提供獨立重製的教學 Demo 與規格；原始參考影片、抽幀與私人研究紀錄未隨附。歷史觀察不是可重現的原片測試。來源與權利說明見發行根目錄 ATTRIBUTION.md 及 THIRD_PARTY_NOTICES.md。
