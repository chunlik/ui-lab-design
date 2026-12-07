# UI-Lab

[English](README.md) · **繁體中文**

本機優先（local-first）的設計、動態效果與互動參考函式庫，適用於開發者與既有的 coding agent。探索可直接執行的動態與靜態比較（最新清單與數量請見 [samples/INDEX.md](samples/INDEX.md)），閱讀對應規格，或使用可攜式 Skill 來審查真實產品。

## 探索

直接在瀏覽器開啟 [index.html](index.html)，或透過本機 HTTP 提供此目錄的服務。以名稱、問題、標籤或樣本編號搜尋。開啟一張卡片可檢視 Demo 並複製 AI brief。瀏覽[樣本索引](samples/INDEX.md)可查看詳細規格。這些 Demo 是教學用的示意，不是產品環境的要求。

## 使用 Skill

請參閱[安裝與使用方式](docs/UI-LAB-SKILL.md)。Skill 會與你既有的 agent 搭配運作；它不會啟動模型，也不需要 API key。先讀實際產品。One Issue · One Comparison · One Decision。未經核准不得編輯產品程式碼。NO_MATCH、NO_CHANGE 與 NEED_EVIDENCE 都是有效的結果。

你不需要指定模式：Skill 會自動為「what can be better?」或「review this UI」這類開放式需求選擇 **Proactive Audit**，並為特定 bug、缺陷或單一元件的需求選擇 **Focused Review**。

### 安裝或更新 — 兩種方式

1. **詢問你的 coding agent** — 貼上一段類似以下的提示：

   ```text
   Clone 或 pull ui-lab-design，在儲存庫外部建立一個新的、尚不存在的子資料夾作為建置目標（在 POSIX 上，例如 `OUT=$(mktemp -d)`，並以 `$OUT/ui-lab` 作為 `<new-external-dir>/ui-lab`；在其他 shell 上，請使用等效的唯一暫存資料夾再加上 `/ui-lab`），從 ui-lab-design 根目錄執行 `node tools/build-skill.cjs <new-external-dir>/ui-lab`，以 `node <new-external-dir>/ui-lab/scripts/knowledge.cjs check` 驗證建置完成的 bundle（或在建置完成的 bundle 目錄內執行 `node scripts/knowledge.cjs check`），然後將完整 bundle 安裝或取代到你選擇的 skill 目錄（.agents/skills/ui-lab/、.claude/skills/ui-lab/，或 .opencode/skills/ui-lab/）— 絕對不要只複製 SKILL.md。
   ```

2. **手動建置與安裝** — 依照[安裝與使用方式](docs/UI-LAB-SKILL.md)的建置與安裝步驟：從來源根目錄執行 `node tools/knowledge.cjs check` 與 `node tools/build-skill.cjs <new-external-dir>/ui-lab`，其中 `<new-external-dir>/ui-lab` 是來源 checkout 外部一個新的、尚不存在的資料夾（其父目錄必須存在），以 `node <new-external-dir>/ui-lab/scripts/knowledge.cjs check` 驗證建置完成的 bundle，然後將完整 bundle（不只是 `SKILL.md`）安裝到你的 agent 支援的 `ui-lab/` skill 目錄。

## 本機建置與驗證

從已提交的快照建置需要 Node.js 18+ 與 Git；不需要安裝任何依賴。從來源根目錄執行：

```sh
node tools/agent-briefs.cjs check
node tools/registry-tools.cjs check
node tools/agent-briefs.test.cjs
node tools/gallery-core.test.cjs
node tools/knowledge.test.cjs
node tools/skill.test.cjs
node tools/build-skill.cjs <new-external-output-directory>
```

在刻意更新規格或 Demo 時，重新產生 `node tools/agent-briefs.cjs generate` 與 `node tools/registry-tools.cjs generate`，在建置前先審查並提交實際來源。歷史的私人 Git 物件並不需要。產生的 Skill 可自行驗證其 manifest 與檔案，不需要 Git。

`node tools/knowledge.cjs checklist --list` 會列出用於 checklist 探索的元件、標籤、主題與意圖維度，供元件範圍的查詢使用，這是在查詢之前進行探索的步驟。`node tools/site-probe.cjs <url-or-html>` 是選用的 Playwright DOM/CSS 啟發式探針，不是通過／失敗的認證；如果未安裝 Playwright/Chromium，請設定 `CHROME_PATH`，或將 `playwright-core` 安裝到 `.tmp/pw`。

## 限制與權利

檢索是確定性的詞彙匹配，不是語意評估或適用性判斷。既有的已知篩選遺漏會保留；沒有獨立的語意準確度、WCAG、原生 iOS 或跨用戶端相容性認證。Demo 與教學規格由專案擁有者依說明以 AI 輔助獨立建立。引用屬於描述性引用；不包含原始來源影片與畫面。請參閱 [LICENSE](LICENSE)、[ATTRIBUTION](ATTRIBUTION.md) 與 [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES.md)。

版本 1.0.0 — 畫廊、設計知識與可攜式 Skill。AI 輔助開發的來源，以及其餘服務條款與權利限制，記錄於 THIRD_PARTY_NOTICES.md。
