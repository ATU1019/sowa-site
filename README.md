# SOWA税理士法人 ホームページ リニューアル版

https://gooddrive.tkcnf.com/ の内容をもとに、デザインと動きを作り直した静的サイトです。
2026年11月、海外事業部（インド・シンガポール／ASEAN）のページを追加しました。

## 見かた

- 閲覧用URL（GitHub Pages）でそのままご覧いただけます。
- または「Code → Download ZIP」でダウンロードし、フォルダ内の `index.html` をブラウザで開いてください（画像はインターネット経由で読み込みます）。

## ページ一覧（2026年11月 要望書v2.0に合わせて再構成）

| 区分 | ページ | ファイル |
|---|---|---|
| トップ | ホーム（入口4つ） | index.html |
| 事業・サービス | 事業・サービス（4分類の一覧） | service.html |
| | 税務・会計・相続 | tax.html |
| | 専門法人支援 | specialized.html |
| | 経営・AI・DX（SOWA OSの紹介図を含む） | management-dx.html |
| | 会計事務所向け AI・DX支援 | ai-dx-accounting.html |
| | 一般企業向け AI・DX支援 | ai-dx-business.html |
| | 海外進出支援 | overseas.html |
| ナビ | SOWAネットワーク | network.html |
| | 専門家チーム | team.html |
| | お役立ち情報（お知らせ・コラム） | info.html |
| | お問い合わせ | contact.html |
| 詳細・既存 | 相続税・資産税／顧問契約の流れ／オンライン相談／宗教法人／企業防衛／事業案内／その他／法人案内／私たちについて／選ばれる理由／採用情報／アイル監査法人 | inheritance.html ほか |

## 承認前の原稿（GitHubには載せません）

インド進出支援（india-business-support.html）、シンガポール・ASEAN進出支援（singapore-asean-business-support.html）は、提携先の確認とSOWA税理士法人の最終承認が済むまで非公開です。

- `src/pages` の front matter に `"draft"` があるページは、ビルド時に `.gitignore` へ自動で追加され、GitHub（閲覧用URL）には上がりません。
- 承認後は `"draft"` を外してビルドし直すと公開対象になります。

## 文章を直すとき（制作者向け）

1. `src/pages/` 内の各ページを編集します。
2. 次のコマンドで、ルートの `*.html` に反映されます（Node.js が必要です）。

```bash
node build.mjs
```

- 共通部分（ヘッダー・フッター・お問い合わせ欄）は `build.mjs`
- デザインは `assets/style.css`・`assets/overseas.css`、動きは `assets/main.js`
- 画像・PDFは現行サイト（gooddrive.tkcnf.com）のものを読み込んでいます。正式公開時は手元に保存して差し替えます。
