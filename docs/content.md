# コンテンツ更新ガイド

コードを書かずに更新できる範囲と、その手順をまとめます。

## 1. 作品（MicroCMS）

### 1.1 接続設定

`works` API を **リスト形式** で作成し、以下の環境変数を設定します。

| 変数                      | 例                                                          |
| ------------------------- | ----------------------------------------------------------- |
| `MICROCMS_SERVICE_DOMAIN` | `your-service`（`https://your-service.microcms.io` の部分） |
| `MICROCMS_API_KEY`        | MicroCMS の API キー                                        |

ローカルでは `.env`、本番では `wrangler secret put` で設定します。未設定の場合は
`src/lib/data/works.fallback.json`（旧サイトから移行した 6 作品）が表示されます。

### 1.2 フィールド定義

| フィールド ID | 種類               | 必須 | 内容                                                       |
| ------------- | ------------------ | ---- | ---------------------------------------------------------- |
| `title`       | テキストフィールド | ✅   | 作品名                                                     |
| `summary`     | テキストエリア     | ✅   | 一覧・OGP に使う 1〜2 文の概要                             |
| `category`    | セレクトフィールド | ✅   | `research` / `web` / `hardware` のいずれか                 |
| `tags`        | テキストフィールド |      | カンマ区切り（例: `デスクトップアプリ, システムモニター`） |
| `tech`        | テキストフィールド |      | カンマ区切り（例: `Tauri v2, Rust, Svelte`）               |
| `thumbnail`   | 画像フィールド     |      | 16:10 推奨。一覧では 1200px 幅で表示                       |
| `body`        | リッチエディタ     |      | 詳細ページの本文                                           |
| `links`       | 繰り返しフィールド |      | `label`（テキスト）/ `url`（テキスト）                     |
| `repoUrl`     | テキストフィールド |      | `links` を使わない場合の簡易指定                           |
| `demoUrl`     | テキストフィールド |      | 同上（デモサイト）                                         |
| `articleUrl`  | テキストフィールド |      | 同上（記事）                                               |
| `publishedAt` | 日時フィールド     |      | 一覧の並び順に使用。未設定なら `createdAt`                 |

- **slug はコンテンツ ID** です。旧サイトの `/works/{id}` をそのまま維持したい場合は、既存の ID を
  引き継いでください。
- `category` の表示名・色は `src/lib/data/profile.ts` の `workCategories` で定義しています。
- カテゴリを増やす場合は `src/lib/types.ts` の `WorkCategory`、`workCategories`、MicroCMS の
  セレクト値、`/works` の絞り込み UI をあわせて更新します。

### 1.3 反映タイミング

作品一覧は 10 分間キャッシュされます（`src/lib/server/works.ts` の `CACHE_TTL_SECONDS`）。
即時反映が必要な場合は数値を下げるか、デプロイでキャッシュを破棄してください。

## 2. 経歴（`src/lib/data/career.json`）

```json
{
	"entries": [
		{
			"date": "2026.11",
			"sortKey": "2026-11",
			"kind": "activity",
			"title": "ポートフォリオサイト v3 を公開",
			"organization": "任意",
			"description": "任意の補足",
			"link": "https://example.com"
		}
	]
}
```

| キー           | 必須 | 内容                                                           |
| -------------- | ---- | -------------------------------------------------------------- |
| `date`         | ✅   | 表示用の年月（例: `2026.11`、`現在`）                          |
| `sortKey`      | ✅   | 並び替え用。`YYYY-MM` 形式。現在は `9999-12`                   |
| `kind`         | ✅   | `education`（学び）/ `award`（受賞・採択）/ `activity`（活動） |
| `title`        | ✅   | 見出し                                                         |
| `organization` |      | 団体・作品名                                                   |
| `description`  |      | 補足説明                                                       |
| `link`         |      | 関連リンク                                                     |

新しい順に自動で並びます。トップページは先頭 4 件を表示します。

## 3. プロフィール・SNS（`src/lib/data/profile.ts`）

- `site`: サイト名・説明・OGP 画像パス
- `profile`: 名前・肩書き・キャッチコピー・自己紹介・メール・GitHub ユーザー名・アイコン
- `snsLinks`: フッター・コンタクトに出す SNS
- `axes`: トップの「3つのつくる」
- `skillGroups`: About のスキル一覧

## 4. 画像

| ファイル                | 用途                 | 差し替え                                                             |
| ----------------------- | -------------------- | -------------------------------------------------------------------- |
| `static/avatar.svg`     | ヒーローのアイコン   | 顔写真（WebP / AVIF 推奨）に差し替える場合は `profile.avatar` を変更 |
| `static/favicon.svg`    | favicon              | そのまま、または PNG/ICO を追加                                      |
| `static/og-default.png` | OGP 画像（1200×630） | 差し替え時は `site.ogImage` を更新                                   |
| MicroCMS の画像         | 作品サムネイル       | MicroCMS 側で差し替え                                                |

画像を追加する場合は、幅・高さを指定して CLS を防ぎ、一覧では `loading="lazy"` を使います。

## 5. ブログ

フィード URL は `src/lib/data/profile.ts` の `blogSources` で管理しています。

| サービス     | URL                                      |
| ------------ | ---------------------------------------- |
| Qiita        | `https://qiita.com/RiceZero/feed`        |
| Note         | `https://note.com/ricezero21/rss`        |
| はてなブログ | `https://nicerice21.hatenablog.com/feed` |

- キャッシュ TTL は 1 時間（`src/lib/server/blog.ts`）。
- 記事の概要は HTML を除去して 140 文字に切り詰めます。
- 1 サービスが落ちても他は表示されます。全滅した場合は空状態のメッセージを表示します。

## 6. デザイントークン

色・余白・文字サイズは `src/lib/styles/tokens.css` に集約しています。

- 生の値は `--p-*`（プリミティブ）にだけ書く。
- コンポーネントからは `--color-*` / `--font-*` / `--p-space-*` などのセマンティックトークンを参照する。
- アクセントカラーを変える場合は `--p-red-500` などを変更する（全体に反映される）。

## 7. 公開前チェックリスト

- [ ] MicroCMS の本番データを移行し、`/works` に反映されることを確認
- [ ] 経歴・プロフィールの事実確認
- [ ] OGP 画像を PNG に差し替え、X / Slack でプレビュー確認
- [ ] `ricezero.fun` のカスタムドメイン割り当てと HTTPS 確認
- [ ] Cloudflare Web Analytics を有効化
- [ ] 旧サイトの主要 URL が 404 にならないか確認（必要ならリダイレクト）
- [ ] Lighthouse（モバイル / デスクトップ）で Accessibility・SEO を確認
