# DSH 設計參考

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [Bahasa Indonesia](README.id.md)

在 DeepSeek Harness 裡為獨立網頁、應用程式和簡報挑選配色、字級與間距。離線搜尋 134 筆設計資料，預覽色票與排版，複製 JSON 參數，必要時再按章節讀取原文。

![圖庫與設計參數](gallery.png)

切換概覽、表單與動態，試用指標圖、輸入狀態與清單篩選。範例依參考配色、間距、圓角和字級呈現。儲存只影響當前預覽。對比度以主要按鈕的文字和底色計算。關閉或按 Esc 返回對話。

## 安裝與移除

需要 Node.js 24 及具備工具、技能與 Web 服務的 DSH 桌面或網頁設定檔。目標版本為 0.2.2-rc.5。從 [v0.3.0 發行頁](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0) 下載 .tgz，於下載目錄執行下列命令。其他設定檔請將 desktop 換成實際名稱。

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

從側欄工作區上方開啟「設計參考」。若尚未出現，請重新整理頁面，視需要在外掛頁啟用。移除命令為 **dsh plugin --profile desktop remove dsh-design-reference**，本機快取和偏好會保留。

## 使用方式

1. 輸入「深色科技感儀表板」「紫色加密貨幣」、品牌或色碼。檢視符合理由，複製含來源的 JSON。配色預覽使用統一的示例文字。
2. 選擇章節，先查快取，需要時再連線取得原文。品牌名、標題和原文沿用來源語言。
3. 欲記住選擇，請填入專案絕對路徑並明確儲存，隨時可清除。偏好僅用於微調符合條件的排序。單次使用只影響本次工作。
4. 手動檢查索引更新，核對差異後套用，可回復舊版索引。外掛另行更新。

design-reference 技能由代理視需求選用。design_reference_search 預設傳回三項，design_reference_read 依準確 slug 讀取章節與分頁，design_reference_preference 可檢視、儲存或清除偏好。現有設計規範和本次需求優先。GenUI 可選用於比較，宿主佈景主題維持原樣。

## 語言、資料與來源

圖庫依序採用 DSH、頁面與瀏覽器的語言，最後回退英文。可手選上方 12 種語言，選自動即可恢復跟隨。工具說明和技能以載入時的程序語言為準。設定項 language 可用以下代碼。

`en`, `zh-CN`, `zh-TW`, `ja`, `ko`, `de`, `fr`, `es`, `pt-BR`, `ru`, `it`, `id`

搜尋在本機執行。資料存放在 DSH_HOME/dsh-design-reference，偏好以專案路徑雜湊區分。請在可信任的本機設定檔使用。取得原文和更新時透過 DSH Web 服務或 Node 連線到 GitHub。沒有背景更新或統計回報。

[固定來源](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc) 收錄 4,827 個章節位置。安裝包只含擷取資訊與來源記錄。初始 84 項可儲存磁碟快取，另 50 項附有聲明或條款待確認，僅使用記憶體快取。請遵循各來源的聲明。外掛程式碼採用 [MIT](../LICENSE)，另見[第三方說明](../THIRD-PARTY.txt)。本專案獨立開發。

## 從原始碼建置

使用 pnpm 11.28.5 在儲存庫根目錄執行。產出的 .tgz 可依上述方式安裝。

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
npm pack
~~~

[貢獻指南](../CONTRIBUTING.md) · [回報問題](https://github.com/AiranFS/dsh-design-reference/issues)
