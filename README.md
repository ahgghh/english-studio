# Everyday English Studio — Sean & Kadrian 平板英語訓練室

一套獨立運作、視覺克制、聚焦核心聽說讀寫能力的平板英語學習 PWA，專為 **Sean（7 歲）** 與 **Kadrian（9 歲）** 設計。

---

## 核心特色

1. **12 個循序漸進單元（120+ 核心單字、60+ 生活實用句）**
   - 獨立運作、不綁任何外掛教材，從 `a` vs `e` 精準辨音與 `sh / ch / th` 特殊發音出發，一路延伸到 `wh / ck / ng`、冠詞 `a / an` 與複數、子音群、長母音 Magic E、Be 動詞與問答、母音組合、`can` 能力句型、R 控母音與雙母音。
2. **每關 4 大真實能力模組・全面誠實 1–5 顆星**
   - **01 發音與辨音**：音素拼讀鍛造 ＋ 最小對立辨音聽力（`pan/pen`, `ship/chip/thin`）。
   - **02 單字拼寫**：從一個單字扎實練起，內建**無自動聯想防破梗的畫面字母鍵盤**（可切換精簡干擾鍵盤或完整 A–Z 鍵盤，也支援實體鍵盤），逐字母標示對錯。
   - **03 開口跟讀測驗**：絕不假鼓勵！無 API Key 時採本機逐字比對（紅綠標記每個字），填入 OpenRouter API Key 後啟動多模態 AI 真正用耳朵聽，誠實給 1–5 顆星。
   - **04 日常閱讀與聽力**：內建 **24 篇精選短文（12 篇真實生活日常 ＋ 12 篇恐龍／海洋／太空／動物真實科普小知識）**，附純聽力遮字挑戰、點擊任意單字拆解自然發音、3 題理解測驗，並支援 AI 依同難度生成全新日常或科普短文。
3. **兩台 iPad 各自使用 ＋ 單一 OpenRouter API Key**
   - 兩台平板可各自綁定預設進入 Sean 或 Kadrian，並用同步碼（`ES2-...`）合併兩人的共同星數目標。
   - 填入 OpenRouter Key 後即切換為真人感語音（`openai/gpt-4o-mini-tts`）且自動寫入本機 IndexedDB 快取，重播不重複收費。

---

## 本機預覽（Mac）

```bash
cd /Users/randy/.gemini/antigravity/scratch/story-phonics-quest
python3 -m http.server 8765
```

開啟 `http://localhost:8765` 即可體驗（右上角「設定」預設密碼為 `1234`）。

---

## 部署到 GitHub Pages（讓兩台 iPad 透過 HTTPS 錄音與加入主畫面）

1. 在 GitHub 建立新 Repository（例如 `everyday-english-studio`）。
2. 將本資料夾推上 GitHub `main` 分支，並於 Repo 的 **Settings → Pages** 啟用 `main / (root)`。
3. 在兩台 iPad 的 Safari 開啟該 HTTPS 網址 → 分享鈕 → **「加入主畫面」**。
4. 進入右上角「設定」（密碼 `1234`）貼上設有月上限（建議 US$5）的 OpenRouter 子金鑰，並分別綁定 Sean / Kadrian 即可每天使用。
