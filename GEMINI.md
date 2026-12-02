# Everyday English Studio — Project Context & Rules

## 1. 專案定位與部署
- **產品名稱**：Everyday English Studio（iPad 優先的離線優先 PWA 英語自然發音、拼字、口說與分級閱讀系統）
- **使用對象**：兩位小朋友各自擁有獨立檔案與主題色：
  - **Sean**：Forest Sage 主題
  - **Kadrian**：Starlight Indigo 主題
- **GitHub Repo**：`git@github.com:ahgghh/english-studio.git`（公開 repo，`main` 分支）
- **正式上線網址**：`https://ahgghh.github.io/english-studio/`
- **溝通語言**：一律使用**繁體中文（台灣用語）**，語氣簡潔、溫暖、坦率。

## 2. 產品設計原則與禁忌（務必嚴格遵守）
- **視覺風格（Youth Studio）**：介於兒童 App 與極簡工具之間的「青少年質感學習誌」風格，乾淨、有層次、觸控目標大（iPad 友善）。
- **嚴禁出現的元素**：
  - 不顯示孩子的年齡。
  - 不加連續天數（Streak）壓力機制。
  - 不設兩位孩子共享的星星目標（彼此獨立累積）。
  - **UI 文案不可出現開發討論術語或內部實作字眼**（例如「防破梗」、「三層保護」、「盲聽」、「音素分段提示」等工程語言）；功能名稱與提示文字要簡潔自然，給小朋友看的發音技巧要口語、好懂、避免成人 IPA 音標。
- **雙主軸獨立架構**：
  1. **課程路徑（12 單元 × Lv.1 / Lv.2 / Lv.3）**：每單元三階各自獨立 12 字（共 432 字），獨立計星（每階 `15 ★`）；標頭含小朋友看得懂的發音秘訣卡、放大版 12 字點擊發音牆、以及「AI 換新一批 12 單字」（附批次切換籤與去重機制）；練習固定為 3 步驟：`耳力辨音 (soundEar)` → `單字拼寫 (wordSpelling)` → `開口跟讀測驗 (speakScore)`。
  2. **故事與小百科（獨立分頁，不放進課程 Step 4）**：內建 60 篇分級文章（3 難度 × 5 題材完整覆蓋、嚴格分級不混雜）＋ AI 新寫一篇。
- **時光金庫（Star Vault）**：永久保存孩子歷次累積的星星，與可重設的「本輪星星」分離，讓孩子重玩或改版重設時仍能看到自己的努力被認真保存。

## 3. 安全規範（公開 Repo 紅線）
- **絕對不可**將任何 OpenRouter API Key（`sk-or-v1-...`）或家長鎖明文 4 位數 PIN 寫入任何 Git 追蹤檔案。
- 家長設定頁的 API Key 與 PIN 僅存於裝置端（`localStorage` + `IndexedDB` + `CacheStorage` 鎖定）。

## 4. 關鍵檔案地圖
- `index.html` / `css/styles.css`：主畫面與 Youth Studio 樣式。
- `sw.js`：Service Worker（`CACHE_NAME` 與 `AUDIO_CACHE_NAME`，**每次改版上線必升版號**，確保 iPad PWA 自動清掉舊快取）。
- `js/storage.js`：狀態持久化、孩子檔案、`CHAT_MODEL_OPTIONS`、`DEFAULT_CHAT_MODEL`、`normalizeChatModel()`、`VOICE_PROFILES`。
- `js/openrouter.js`：OpenRouter 呼叫與自動降級鏈 `postChatWithFallback()`（`google/gemini-3.7-flash` → `3.6-flash` → `3.1-flash-lite` → `2.5-flash-lite`），即時 AI 朗讀使用 `openai/gpt-audio`；口說評分含防大吼破音／靜音／過短檢核（違規回傳 `stars: 0`）。
- `js/audio.js`：靜態 MP3 Blob 播放管線（RAM 快取 + iPad Safari 自動重試 1 次 + `AudioContext` 解鎖）。
- `js/parentPanel.js`：家長設定（PIN 解鎖、AI 模型下拉選單、三聲線試聽、每日上限與快取管理）。
- `js/app.js` / `js/vault.js`：主導覽、單元視圖與時光金庫。
- `js/modes/`：`soundEar.js`、`wordSpelling.js`（兩段式自然發音與填字母提示）、`speakScore.js`（`0 ★` 時隱藏下一題並要求重新正常音量錄音）、`dailyReading.js`。
- `js/curriculum/`：`units.js`、`phonics.js`、`readings.js`、`audioManifest.js`。

## 5. 語音庫規格（Azure Neural TTS）
- 全站 5,577 支靜態 MP3（1,859 句/字 × 3 聲線）位於 `assets/audio/`，對應三組聲線槽位：
  - `coral` → `en-US-AvaMultilingualNeural`（Ava・溫潤女老師 / Ava 女聲）
  - `sage` → `en-US-AriaNeural`（Aria・清亮女老師 / Aria 清亮）
  - `ash` → `en-US-AndrewMultilingualNeural`（Andrew・沉穩男老師 / Andrew 男聲）
- 若需重烘或新增靜態音檔，統一經 `ffmpeg` 處理：`100ms` 前置靜音、`80ms` 尾端靜音、`loudnorm=I=-16:TP=-1.5:LRA=11`、`libmp3lame -b:a 40k -ar 24000 -ac 1`，並用 `volumedetect` 檢查無破音與靜音檔，同步更新 `js/curriculum/audioManifest.js` 與 `sw.js` 的 `AUDIO_CACHE_NAME`。

## 6. 改版交付標準流程
1. **重大改版先給規劃**：多步驟修改先簡要確認方案再動工。
2. **驗證**：JS 語法與安全檢查（確認無明文 Key/PIN）→ 本機啟 server 並以 `1024×768` 平板尺寸驗證實際畫面與 console 0 error。
3. **快取更新**：確認已遞增 `sw.js` 的 `CACHE_NAME`（若動到音檔一併遞增 `AUDIO_CACHE_NAME`）。
4. **上線**：commit 並 push 至 `origin main` 後回報已上線，提醒家長在 iPad 重新整理或重開 PWA 測試。
