# Korean Learning Hub

每日 30 分鐘的互動韓文學習網站，為「想聽懂 YUJU 的歌、訪談與直播在說什麼」而設計。純 HTML / CSS / JavaScript，無建置步驟、無外部相依，學習紀錄保存在瀏覽器 localStorage（key：`klh-v1`），不收集個人資料、不含任何 API Key。

## 功能

- **總覽 Dashboard**：今日進度、連續天數、累積學習時間、文型正確率、單字掌握度、弱點分析、最近 7 天圖表與歷史紀錄。
- **聽力診斷**：首次使用先做 8 題聽力選擇題，依表現設定起始難度（Lv.1–5），可在設定中重測。
- **今日 30 分鐘計畫**：文型 8 分鐘、單字 7 分鐘、聽力 7 分鐘、口說 5 分鐘、複習 3 分鐘，完成自動打勾。
- **文型訓練**：四選一選擇題（助詞、句尾語氣、時制、敬語與半말、連接語尾等），立即解析、依表現動態調整難度、弱點類型加強出題、已熟悉題目不重複。
- **每日單字**：每日 10 個單字，韓文＋羅馬拼音＋繁中意思＋自然例句＋搭配片語，翻卡學習、熟悉度標記與單字測驗。
- **聽力練習**：訪談／直播／日常／旅遊情境對話，韓語語音播放（ko-KR）、慢速播放、逐句跟讀、逐字稿（韓文＋羅馬拼音＋繁中翻譯）、重點片語與理解題。
- **口說跟讀**：粉絲互動、日常、旅遊、聽歌／直播反應情境，選最佳回應、參考答案播放、句型框架、常見錯誤，支援語音辨識（瀏覽器支援時）。
- **聽懂 YUJU 專區**：10 課拆解訪談開場、直播互動、談新歌、情緒表達、敬語與半말、句尾語氣、連音聽力、粉絲應援用語、日常閒聊與旅遊韓文；每課含關鍵片語、情境範例與小測驗。內容為原創通用表達，非實際歌詞或逐字稿。
- **錯題追蹤**：自動記錄錯題、分類常犯錯誤、1／3／7／14 天間隔複習、最近 7 天正確率趨勢。
- **羅馬拼音開關**：預設顯示，可在設定中隱藏，訓練直接讀韓文。
- **進度匯出／匯入／重置**：JSON 備份，換裝置前先匯出。
- 響應式排版（手機／桌面）、深色模式跟隨系統。

## 本地執行

直接用瀏覽器開啟 `index.html` 即可，或啟動簡單伺服器：

```bash
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

聽力與跟讀使用瀏覽器內建語音（speechSynthesis，ko-KR），聲音品質依裝置而異；建議使用 Chrome / Edge / Safari 最新版。

## 部署到 GitHub Pages

專案已包含 `.github/workflows/pages.yml`（GitHub Actions 部署）。

1. 將專案推送到 GitHub repository 的 `main` 分支。
2. 到 repo 的 **Settings → Pages**，Source 選擇 **GitHub Actions**（workflow 內的 `configure-pages` 亦會嘗試自動啟用）。
3. 推送後 Actions 會自動建置並部署，網站網址為 `https://<你的帳號>.github.io/<repo 名稱>/`。

## 專案結構

```
index.html                  入口頁面
assets/css/styles.css       設計系統（簡約編輯風、深色模式、手機版）
assets/js/app.js            應用邏輯（狀態、導覽、各練習模組）
assets/js/data-patterns.js  文型題庫
assets/js/data-vocab.js     單字庫
assets/js/data-listening.js 聽力教材
assets/js/data-speaking.js  口說情境
assets/js/data-yuju.js      聽懂 YUJU 專區課程
.github/workflows/pages.yml GitHub Pages 部署
```

## 學習紀錄說明

所有紀錄（答題、錯題庫、單字熟悉度、學習天數、難度、羅馬拼音偏好）只存在你使用的瀏覽器裡。清除瀏覽器資料或換裝置前，請先在「設定」匯出 JSON 備份。
