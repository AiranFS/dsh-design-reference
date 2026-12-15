# DSH デザイン資料

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [Bahasa Indonesia](README.id.md)

DeepSeek Harness でページ、アプリ、スライドを作るときに配色や文字サイズ、余白の参考を探せます。134 件の資料をオフラインで検索し、色の組み合わせを確認して JSON 形式でコピーできます。背景を知りたい場合は原文を章ごとに開けます。

![ギャラリーとデザインの値](gallery.png)

概要、フォーム、履歴を切り替えて、グラフや入力欄、一覧の絞り込みを試せます。配色、余白、角丸、文字サイズは選んだ資料に合わせます。保存はプレビュー内だけで有効です。コントラストはメインボタンの文字と背景の比率です。閉じるか Esc で会話に戻ります。

## インストールと削除

Node.js 24 と、ツール・スキル・Web サービスを備えた DSH のデスクトップまたは Web プロファイルが必要です。対象は 0.2.2-rc.5 です。[v0.3.0](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0) の .tgz をダウンロードし、保存先で次のコマンドを実行します。別のプロファイルを使う場合は desktop を置き換えます。

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

サイドバーのワークスペース一覧の上にある「デザイン参考集」を開きます。項目が見当たらない場合は画面を再読み込みし、必要に応じてプラグイン一覧で有効にしてください。削除には **dsh plugin --profile desktop remove dsh-design-reference** を使います。キャッシュと設定は端末に残ります。

## 使い方

1. 「ダーク系のテックダッシュボード」、ブランド名、色コードなどで検索します。一致理由を確認し、出典とデザインの値を JSON でコピーできます。配色例は共通の見本文を使用します。
2. 章を選び、まずキャッシュを確認します。必要に応じて原文を取得します。ブランド名、見出し、引用文の言語は原文のままです。
3. 継続的に使う場合はプロジェクトの絶対パスを入力し、明示的に保存します。一致した候補の順位だけを調整し、いつでも解除できます。一度選んだだけでは保存されません。
4. 索引を手動で確認し、変更内容を見てから適用します。過去の索引に戻すこともできます。プラグイン本体の更新は別です。

エージェントは必要に応じて design-reference スキルを選択します。design_reference_search は既定で 3 件を返し、design_reference_read は正確な slug で章を読み込みます。design_reference_preference はプロジェクト設定の確認、保存、解除に使います。既存の仕様と依頼内容を優先します。候補の比較には任意で GenUI を利用できます。DSH のテーマはそのままです。

## 言語とデータ

ギャラリーは DSH、ページ、ブラウザーの順で言語を判定し、該当しなければ英語に戻ります。上記 12 言語の手動選択と自動切り替えに対応しています。ツールの説明とスキルは起動時の言語に従います。設定 language には次のコードを指定できます。

`en`, `zh-CN`, `zh-TW`, `ja`, `ko`, `de`, `fr`, `es`, `pt-BR`, `ru`, `it`, `id`

検索はローカルで行います。データは DSH_HOME/dsh-design-reference に置き、プロジェクトのパスのハッシュで設定を分けます。信頼できるローカル環境向けです。原文の取得と更新には DSH Web サービスまたは Node 経由で GitHub に接続します。自動更新や利用統計の送信はありません。

[参照元の固定版](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc) に基づく 4,827 件の章位置を収録しています。配布物は抽出した情報と出典を含みます。初期状態で 84 件はディスクに保存でき、追加の表示や条件の確認が必要な 50 件はメモリーだけに保持します。各資料の表示条件を参照してください。コードは [MIT](../LICENSE) です。[第三者に関する表記](../THIRD-PARTY.txt) もご覧ください。独立したプロジェクトです。

## ソースからのビルド

pnpm 11.28.5 を使いリポジトリ直下で実行します。生成した .tgz は上記の手順でインストールできます。

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
npm pack
~~~

[開発ガイド](../CONTRIBUTING.md) · [問題を報告](https://github.com/AiranFS/dsh-design-reference/issues)
