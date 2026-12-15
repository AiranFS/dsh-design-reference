<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>在 DeepSeek Harness 裡，用同一個介面比較不同設計風格。</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>繁體中文</strong> · <a href="../README.md">简体中文</a> · <a href="README.en.md">English</a>　|　<a href="#快速開始">快速開始</a> · <a href="#效果瀏覽">效果預覽</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">回報問題</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## 專案簡介

「設計參考」是 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）的外掛，介面支援 12 種語言。製作網頁、應用程式或簡報時，你可以離線搜尋 134 筆設計參考，比較配色、字級和間距，再將需要的設計參數複製為 JSON。

## 快速開始

### 一句話請 Agent 安裝

將這句提示詞交給可操作本機的 Agent。

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### 手動安裝

準備 Node.js 24，並選用已啟用工具、技能與 Web 伺服器的 DSH 桌面版或網頁版設定檔。

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

從[最新發行版](https://github.com/AiranFS/dsh-design-reference/releases/latest)的 **Assets** 下載 `.tgz` 套件，將檔名改為 `dsh-design-reference.tgz`。若使用其他設定檔，請將 `desktop` 換成該設定檔的名稱。在下載資料夾執行下列指令。

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

若需手動啟用，請到外掛管理頁啟用外掛，再重新整理 DSH。從側欄開啟「設計參考」。入口位置依安裝的版本而定。

## 效果瀏覽

![圖庫中的搜尋結果、色票與版面範例](gallery.png)

[Linear](linear.png) · [Airbnb](airbnb.png) · [霧面玻璃效果](glass.png)

1. 搜尋品牌名稱 `Linear` 或色碼 `#5e6ad2`，點選卡片即可預覽整頁套用該風格的效果。
2. 圖庫可跟隨 DSH 佈景主題，也可手動切換亮色或暗色。背景預設為半透明，也可選擇自動、霧面玻璃或實色。使用側邊欄切換頁面。
3. 需要比較元件時，再展開圖表、表單或清單。選取章節時，外掛會先查詢快取，只有在你選擇載入原文時，才會下載並驗證該份文件。

若想在下次搜尋時優先顯示這筆參考，請輸入專案資料夾的絕對路徑並儲存偏好。偏好只影響搜尋結果的排序，隨時可清除。

## 設定與快速閱讀

在 **設定 → 設計參考** 選擇側欄、訊息列或兩者。訊息列閱讀器保留目前的草稿，可用滾輪、拖曳、滑桿或上下方向鍵切換參考，並以淺色／深色篩選候選。[訊息列畫面](composer.png)展示這些操作。

使用 `/design Linear` 閱讀第一頁，`/design linear.app --sections` 查看章節，`/design linear.app #colors` 讀取顏色章節。加入 `--offline` 僅讀取快取；否則快取缺失時會從固定來源取得。依返回的命令繼續讀取接下來的 3,000 個字元。

## 本機驗證

準備 Node.js 24、Chrome，以及 [package.json](../package.json) 的 `packageManager` 欄位指定的 pnpm 版本。在專案根目錄依序執行下列指令。

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

用 Chrome 開啟終端機顯示的本機網址，依序選取兩張卡片，確認圖庫風格隨之切換。按 `Ctrl+C` 停止預覽後，執行下列指令打包外掛。

~~~sh
npm pack
~~~

## 目錄結構

| 路徑 | 內容 |
| --- | --- |
| [src/client/](../src/client/)、[src/locales/](../src/locales/) | 圖庫介面與多語系文字 |
| [src/core/](../src/core/)、[src/host/](../src/host/) | 索引、搜尋、快取與 DSH 整合 |
| [data/](../data/)、[skills/](../skills/) | 內建索引、來源記錄與代理程式技能 |
| [scripts/](../scripts/)、[tests/](../tests/) | 預覽、套件檢查與自動化測試 |

## 上游來源與修改

索引取自 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)，固定使用提交 [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc)。本專案從 134 份 `DESIGN.md` 擷取設計參數、來源連結及 4,827 個章節位置，另行實作本機搜尋、多語系圖庫與 DSH 整合。完整文件留在上游。

外掛程式碼採用 [MIT 授權](../LICENSE)。[第三方聲明](../THIRD-PARTY.txt)保留 VoltAgent 的著作權與 MIT 授權文字。各份原始文件適用各自的條款，品牌名稱歸原權利人所有。

[貢獻指南](../CONTRIBUTING.md) · [更新記錄](../CHANGELOG.md) · [回報問題](https://github.com/AiranFS/dsh-design-reference/issues)
