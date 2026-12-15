<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>DeepSeek Harness の同じ画面でデザインの違いを比べましょう。</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>日本語</strong> · <a href="../README.md">简体中文</a> · <a href="README.en.md">English</a>　|　<a href="#クイックスタート">クイックスタート</a> · <a href="#表示例">プレビュー</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">問題を報告</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## プロジェクト概要

「デザイン参考集」は [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)（DSH）用のプラグインです。12 言語に対応したギャラリーで、134 件のデザイン資料をオフラインで検索できます。Web ページやアプリ、スライドの配色や文字サイズ、余白を見比べて、必要な値を JSON 形式でコピーできます。

## クイックスタート

### エージェントにインストールを依頼する

端末を操作できるエージェントに次の一文を送ってください。

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### 手動でインストールする

Node.js 24 と、ツール、スキル、Web サーバーが有効な DSH デスクトップ版または Web 版のプロファイルを用意します。

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

[最新リリース](https://github.com/AiranFS/dsh-design-reference/releases/latest)の **Assets** から `.tgz` ファイルをダウンロードし、名前を `dsh-design-reference.tgz` に変更します。別のプロファイルを使う場合は `desktop` をその名前に置き換え、ダウンロード先のフォルダーで次のコマンドを実行します。

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

手動での有効化が必要な場合は、プラグイン管理画面で有効にしてから DSH を再読み込みします。サイドバーから「デザイン参考集」を開きます。表示位置はインストールしたバージョンによって異なります。

## 表示例

![ギャラリーの検索結果、カラーパレット、レイアウト例](gallery.png)

[Linear](linear.png) · [Airbnb](airbnb.png) · [すりガラス効果](glass.png)

1. ブランド名の `Linear` やカラーコードの `#5e6ad2` で検索します。カードを選ぶと、そのスタイルでギャラリー全体をプレビューできます。
2. テーマは DSH に合わせるか、ライトとダークを手動で切り替えます。背景は標準で半透明です。自動、すりガラス、単色も選べます。ページの切り替えにはサイドバーを使います。
3. 比較したいときだけ、グラフやフォーム、リストの例を展開します。章を開くと、まずキャッシュが参照されます。原文の読み込みを選んだときだけ、プラグインが対象の文書をダウンロードして検証します。

次回の検索で選んだ資料を優先するには、プロジェクトフォルダーの絶対パスを入力して設定を保存します。設定は検索順位だけに影響し、いつでも解除できます。

## 設定とクイックリーディング

**設定 → デザインリファレンス**で、サイドバー、メッセージバー、または両方を選択できます。メッセージバーのリーダーは入力中の下書きを保持します。マウスホイール、ドラッグ、スライダー、上下方向キーで参照を切り替え、ライト／ダークのフィルターで候補を絞り込めます。[メッセージバーの表示例](composer.png)も参照してください。

`/design Linear` で最初のページ、`/design linear.app --sections` で章の一覧、`/design linear.app #colors` で色の章を表示します。`--offline` を付けるとキャッシュだけを読みます。それ以外でキャッシュにない場合は固定されたソースを取得します。次の 3,000 文字は、返されたコマンドで続きを読めます。

## ローカルでの検証

Node.js 24、Chrome、[package.json](../package.json) の `packageManager` で指定されたバージョンの pnpm を用意し、リポジトリのルートで次のコマンドを順に実行します。

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

ターミナルに表示されたローカル URL を Chrome で開きます。カードを 2 枚順に選び、ギャラリーのスタイルが切り替わることを確認します。`Ctrl+C` でプレビューを停止したら、次のコマンドでパッケージを作成します。

~~~sh
npm pack
~~~

## ディレクトリ構成

| パス | 内容 |
| --- | --- |
| [src/client/](../src/client/)、[src/locales/](../src/locales/) | ギャラリーの画面と各言語の表示文言 |
| [src/core/](../src/core/)、[src/host/](../src/host/) | 索引、検索、キャッシュ、DSH との連携 |
| [data/](../data/)、[skills/](../skills/) | 同梱の索引、出典情報、エージェント用スキル |
| [scripts/](../scripts/)、[tests/](../tests/) | プレビュー、パッケージの検証、自動テスト |

## 参照元と変更点

索引の作成には [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) のコミット [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc) を使用しています。134 件の `DESIGN.md` からデザインの値、出典へのリンク、4,827 件の章の位置情報を抽出しました。原文は上流リポジトリにあり、本プロジェクトではローカル検索、多言語ギャラリー、DSH 連携を独自に実装しています。

プラグインのコードには [MIT ライセンス](../LICENSE) が適用されます。VoltAgent の著作権表示と MIT ライセンスの全文は[第三者に関する表記](../THIRD-PARTY.txt)に収録しています。各資料にはそれぞれの利用条件が適用され、ブランド名は各権利者に帰属します。

[貢献ガイド](../CONTRIBUTING.md) · [変更履歴](../CHANGELOG.md) · [問題を報告](https://github.com/AiranFS/dsh-design-reference/issues)
