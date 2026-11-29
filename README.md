# ricezero-fun

RiceZero の学生ポートフォリオサイト（v3）。既存の `https://ricezero.fun` をリプレイスするプロジェクトです。

- 軽量・高速（SvelteKit + Cloudflare Workers Static Assets）
- アニメ公式サイト的なポップさ × 紙の本のような読みやすさ
- 作品・経歴・ブログをコード修正なしで更新できる運用

要件定義は [`docs/requirements.md`](docs/requirements.md)、実装の詳細は
[`docs/implementation.md`](docs/implementation.md) を参照してください。

## 技術スタック

| レイヤ         | 採用                                                            |
| -------------- | --------------------------------------------------------------- |
| フレームワーク | SvelteKit 3 / Svelte 5（runes）                                 |
| ホスティング   | Cloudflare Workers（Static Assets）                             |
| スタイリング   | Svelte scoped CSS + CSS カスタムプロパティ（Tailwind 不使用）   |
| 作品管理       | MicroCMS（未設定時はローカル移行データ）                        |
| ブログ         | Qiita / Note / はてなブログのフィードを `/api/blog.json` で統合 |
| 解析           | Cloudflare Web Analytics（クッキーレス）                        |

## クイックスタート

```bash
npm install
npm run dev
```

<http://localhost:5173> で確認できます。MicroCMS の設定がなくても、`src/lib/data/works.fallback.json`
の移行データで動作します。

### 環境変数

`.env.example` をコピーして `.env` を作成します。

```bash
cp .env.example .env
```

| 変数                      | 説明                                                                        |
| ------------------------- | --------------------------------------------------------------------------- |
| `MICROCMS_SERVICE_DOMAIN` | MicroCMS のサービスドメイン（`https://<domain>.microcms.io` の `<domain>`） |
| `MICROCMS_API_KEY`        | MicroCMS の API キー。**クライアントには公開されません**                    |

本番では `wrangler secret put MICROCMS_API_KEY` などで Worker のシークレットとして設定します。

## スクリプト

| コマンド          | 内容                                            |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | 開発サーバー（Cloudflare のローカルランタイム） |
| `npm run build`   | 本番ビルド                                      |
| `npm run preview` | ビルド成果物を wrangler でプレビュー            |
| `npm run check`   | 型チェック（svelte-check）                      |
| `npm run lint`    | Prettier + ESLint                               |
| `npm run format`  | 自動整形                                        |
| `npm test`        | ユニットテスト（Vitest）                        |
| `npm run gen`     | Cloudflare の型を生成（`wrangler types`）       |

## ディレクトリ構成

```
src/
├─ app.css                 # グローバルスタイル（リセット・ユーティリティ）
├─ app.html                # HTML シェル（フォント読み込み）
├─ env.ts                  # 環境変数の型定義
├─ lib/
│  ├─ components/          # Header / Footer / WorkRow / Timeline など
│  ├─ data/                # プロフィール・経歴 JSON・作品フォールバック
│  ├─ server/              # MicroCMS・ブログ・GitHub・キャッシュ（server-only）
│  ├─ styles/tokens.css    # デザイントークン（プリミティブ → セマンティック）
│  └─ utils/               # 日付・経歴ソート
└─ routes/
   ├─ +page.svelte         # トップ
   ├─ works/               # 作品一覧・詳細
   ├─ career/              # 経歴
   ├─ blog/                # 記事一覧
   ├─ contact/             # 連絡先（フォームなし）
   ├─ privacy/             # プライバシーポリシー
   ├─ api/blog.json/       # 統合フィード API（edge）
   └─ sitemap.xml/         # サイトマップ
```

## コンテンツ更新

- **作品**: MicroCMS の `works` エンドポイントを編集（フィールド定義は
  [`docs/content.md`](docs/content.md)）
- **経歴**: [`src/lib/data/career.json`](src/lib/data/career.json) を編集
- **プロフィール・SNS**: [`src/lib/data/profile.ts`](src/lib/data/profile.ts) を編集
- **画像**: `static/avatar.svg` / `static/og-default.png`（SVG 原稿は `static/og-default.svg`）

## デプロイ

Cloudflare 側の初回設定（アカウント・ドメイン・MicroCMS シークレット・Web Analytics）は
[`docs/implementation.md`](docs/implementation.md) の「デプロイ」を参照してください。
設定後は `main` へのマージで公開する運用を想定しています。

## テスト

```bash
npm test          # ユニットテスト
npm run check     # 型・Svelte の静的検査
npm run lint      # 整形・Lint
```

大きな変更では `docs/screenshots/` にスクリーンショットを保存し、PR に添付します。
