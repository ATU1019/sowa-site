# SOWA税理士法人 ホームページ リニューアル版

https://gooddrive.tkcnf.com/ の内容をもとに、デザインと動きを作り直した静的サイトです。
2026年11月、海外事業部（インド・シンガポール／ASEAN）のページを追加しました。

## 見かた

- 閲覧用URL（GitHub Pages）でそのままご覧いただけます。
- または「Code → Download ZIP」でダウンロードし、フォルダ内の `index.html` をブラウザで開いてください（画像はインターネット経由で読み込みます）。

## ページ一覧

| ページ | ファイル |
|---|---|
| ホーム | index.html |
| 私たちについて | about-us.html |
| アイル監査法人 | illaudit.html |
| 選ばれる理由 | features.html |
| サービス案内 | service.html |
| 事業案内 | business-information.html |
| 顧問契約の流れ | flow.html |
| オンライン相談 | online.html |
| 相続税・資産税について | inheritance.html |
| 企業防衛・リスクマネジメント | risk-management.html |
| 宗教法人の方へ | religious-corporation.html |
| **海外事業部（新設・確認用ドラフト）** | overseas.html |
| **インド進出支援（新設・確認用ドラフト）** | india-business-support.html |
| **シンガポール・ASEAN進出支援（新設・確認用ドラフト）** | singapore-asean-business-support.html |
| その他 | others.html |
| 法人案内 | about.html |
| 採用情報 | recruit.html |

## 海外事業部ページについて（確認用ドラフト）

海外事業部の3ページは、提携先（HKSK & Associates／MEDIA JAPAN PTE LTD）による記載確認と、SOWA税理士法人の最終承認が済むまでの確認用原稿です。

- 画面左下に「確認用ドラフト」と表示しています。
- 検索エンジンに載らない設定（noindex）にしています。
- 承認後、この表示と設定を外して正式版にします。

## 文章を直すとき（制作者向け）

1. `src/pages/` 内の各ページを編集します。
2. 次のコマンドで、ルートの `*.html` に反映されます（Node.js が必要です）。

```bash
node build.mjs
```

- 共通部分（ヘッダー・フッター・お問い合わせ欄）は `build.mjs`
- デザインは `assets/style.css`・`assets/overseas.css`、動きは `assets/main.js`
- 画像・PDFは現行サイト（gooddrive.tkcnf.com）のものを読み込んでいます。正式公開時は手元に保存して差し替えます。
