[简体中文](../README.md) · [English](README.en.md)

# DSH 設計參考

在 DeepSeek Harness（DSH）裡離線搜尋 134 筆設計參考，為網頁、應用程式或簡報挑選配色、字級與間距。你可以直接複製 JSON 格式的設計參數，需要了解設計脈絡時再按章節讀取原文。

![圖庫中的搜尋結果、色票與版面範例](gallery.png)

## 快速開始

### 安裝發行版

使用 Node.js 24，並選擇已啟用工具、技能與 Web 服務的 DSH 桌面版或網頁版設定檔。從[最新發行頁](https://github.com/AiranFS/dsh-design-reference/releases/latest)的 **Assets** 下載副檔名為 `.tgz` 的套件。在下載目錄執行下列指令，將版本號換成實際檔名中的版本，並將 `desktop` 換成你的設定檔名稱。以下以 0.2.0 為例。

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

若設定檔需要手動啟用，請到外掛管理頁啟用套件，再重新整理介面。

### 試用開發版 0.3.0

請先依下方步驟從原始碼建置並安裝。

1. 在「工作區」上方的 DSH 導覽列選取「設計參考」，圖庫會在主畫面（`main`）開啟獨立頁面。
2. 搜尋 `Linear`、`#5e6ad2` 或「深色科技感儀表板」。選取卡片後，整個圖庫頁面會自動套用該設計風格。你也可以改為跟隨 DSH 佈景主題，或手動切換亮色與暗色。
3. 預設先顯示精簡範例。想比較更多元件時，展開圖表、表單和清單。桌布模式只有在 DSH 已設定背景時才會呈現半透明的霧面玻璃效果，隨時可切回純色背景。這些設定只影響圖庫，聊天室、側邊欄和全域佈景主題都維持原樣。
4. 核對色票、字級、間距與圓角，複製 JSON。讀取章節時會先查快取，選擇載入原文後才會下載並驗證該份文件。

若要保留選擇，請輸入專案資料夾的絕對路徑並儲存偏好。偏好只會提高相符結果的排名，隨時可清除。

## 本機驗證與打包

準備 Node.js 24、pnpm 11.28.5 和 Chrome，在專案根目錄執行下列指令。

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

在 Chrome 開啟終端機顯示的本機網址。依序選取兩張卡片，確認整個圖庫頁面會隨之變換風格。預覽完畢後按 Ctrl+C 停止服務，再打包並安裝開發版。

~~~sh
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

## 目錄結構

| 路徑 | 內容 |
| --- | --- |
| [src/client/](../src/client/)、[src/locales/](../src/locales/) | 圖庫介面與多語系文字 |
| [src/core/](../src/core/)、[src/host/](../src/host/) | 索引、搜尋、快取與 DSH 整合 |
| [data/](../data/)、[skills/](../skills/) | 內建索引、來源記錄與代理程式技能 |
| [scripts/](../scripts/)、[tests/](../tests/) | 預覽、套件檢查與自動化測試 |

## 上游來源、修改與授權

索引取自 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)，固定使用提交 [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc)。本專案從 134 份 `DESIGN.md` 擷取設計參數、來源連結及 4,827 個章節位置，另行實作本機搜尋、多語系圖庫與 DSH 整合。完整文件留在上游。

外掛程式碼採用 [MIT 授權](../LICENSE)。[第三方聲明](../THIRD-PARTY.txt)保留 VoltAgent 的著作權與 MIT 授權文字。各份原始文件適用各自的條款，品牌名稱歸原權利人所有。

[貢獻指南](../CONTRIBUTING.md) · [更新記錄](../CHANGELOG.md) · [回報問題](https://github.com/AiranFS/dsh-design-reference/issues)
