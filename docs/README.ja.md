[简体中文](../README.md) · [English](README.en.md)

# DSH デザイン参考集

DeepSeek Harness（DSH）で、Web ページやアプリ、スライドの配色や文字サイズ、余白を検討できます。134 件の資料をオフラインで検索し、デザインの数値や色を JSON でコピーできます。背景を詳しく知りたいときは、必要な章だけ原文を開けます。

![検索結果、カラーパレット、レイアウト例を表示したギャラリー](gallery.png)

## クイックスタート

### リリース版をインストールする

Node.js 24 と、ツール、スキル、Web サーバーが有効な DSH デスクトップ版または Web 版のプロファイルを用意します。[最新リリース](https://github.com/AiranFS/dsh-design-reference/releases/latest)の **Assets** から `.tgz` ファイルをダウンロードし、保存先で次のコマンドを実行します。例は 0.2.0 です。実際のファイル名に合わせてバージョンを、使用するプロファイル名に合わせて `desktop` を変更してください。

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

手動での有効化が必要な場合は、プラグイン管理画面で有効にしてから画面を再読み込みします。

### 開発版 0.3.0 を試す

先に下記の手順でソースからビルドしてインストールします。

1. ワークスペースの上にある DSH のナビゲーションで「デザイン参考集」を選びます。メイン領域（`main`）にギャラリーが独立したページとして開きます。
2. `Linear`、`#5e6ad2`、「ダーク系のテックダッシュボード」などで検索します。カードを選ぶと、ギャラリーのページ全体にそのデザインが自動で反映されます。DSH のテーマに合わせることも、ライトとダークを手動で切り替えることもできます。
3. 最初はシンプルなサンプルが表示されます。必要に応じてグラフ、フォーム、リストの例を展開します。壁紙モードでは DSH に背景が設定されている場合に限り、半透明のすりガラス効果が現れます。単色の背景にも戻せます。チャット、サイドバー、DSH 全体のテーマはそのままです。
4. 色、文字サイズ、余白、角丸を確認して JSON をコピーします。章を開くとまずキャッシュを確認します。原文の読み込みを選んだときに、その文書をダウンロードして検証します。

次回の検索で優先したい資料は、プロジェクトフォルダーの絶対パスを入力して保存します。設定は検索順位だけに影響し、いつでも解除できます。

## ローカルでの検証とパッケージ作成

Node.js 24、pnpm 11.28.5、Chrome を用意し、リポジトリのルートで実行します。

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

ターミナルに表示されたローカル URL を Chrome で開きます。カードを 2 枚順に選び、ギャラリー全体のスタイルが切り替わることを確認します。その後、Ctrl+C でプレビューを停止し、開発版をパッケージ化してインストールします。

~~~sh
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

## ディレクトリ構成

| パス | 内容 |
| --- | --- |
| [src/client/](../src/client/)、[src/locales/](../src/locales/) | ギャラリーの画面と各言語の表示文言 |
| [src/core/](../src/core/)、[src/host/](../src/host/) | 索引、検索、キャッシュ、DSH との連携 |
| [data/](../data/)、[skills/](../skills/) | 同梱の索引、出典情報、エージェント用スキル |
| [scripts/](../scripts/)、[tests/](../tests/) | プレビュー、パッケージの検証、自動テスト |

## 参照元、変更点、ライセンス

索引の作成には [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) のコミット [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc) を使用しています。134 件の `DESIGN.md` からデザインの値、出典へのリンク、4,827 件の章の位置情報を抽出しました。原文は上流リポジトリにあり、本プロジェクトではローカル検索、多言語ギャラリー、DSH 連携を独自に実装しています。

プラグインのコードには [MIT ライセンス](../LICENSE) が適用されます。VoltAgent の著作権表示と MIT ライセンスの全文は[第三者に関する表記](../THIRD-PARTY.txt)に収録しています。各資料にはそれぞれの利用条件が適用され、ブランド名は各権利者に帰属します。

[貢献ガイド](../CONTRIBUTING.md) · [変更履歴](../CHANGELOG.md) · [問題を報告](https://github.com/AiranFS/dsh-design-reference/issues)
