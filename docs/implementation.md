# 実装ノート

| 項目     | 内容                                        |
| -------- | ------------------------------------------- |
| 版       | 0.1.0（初期実装）                           |
| 最終更新 | 2026-11-30                                  |
| 参照要件 | [`requirements.md`](./requirements.md) v1.8 |

## 1. ステータス

初期実装として、サイトの主要画面・外部データ連携・テスト・CI までを実装済み。本番公開に必要な
Cloudflare 側の設定（ドメイン割り当て・シークレット・Web Analytics）と MicroCMS の本番データ移行は
未実施。

| 領域                            | 状態        | 備考                                      |
| ------------------------------- | ----------- | ----------------------------------------- |
| トップ / プロフィール / 3つの軸 | ✅ 実装済み | 旧サイトの文言を引き継ぎ                  |
| 作品一覧・カテゴリ絞り込み      | ✅ 実装済み | URL クエリで絞り込み（JS 不要）           |
| 作品詳細                        | ✅ 実装済み | 旧サイトの URL（`/works/{id}`）を維持     |
| 経歴タイムライン                | ✅ 実装済み | `career.json` で管理                      |
| ブログ統合                      | ✅ 実装済み | Qiita / Note / はてな を 1 時間キャッシュ |
| GitHub コントリビューション     | ✅ 実装済み | 6 時間キャッシュ + 失敗時フォールバック   |
| コンタクト（リンクのみ）        | ✅ 実装済み | フォームなし                              |
| プライバシーポリシー            | ✅ 実装済み | フォーム廃止・クッキーレス解析を反映      |
| sitemap.xml / robots.txt        | ✅ 実装済み | 作品詳細も動的生成                        |
| OGP / 構造化データ              | ✅ 実装済み | `static/og-default.png`（1200×630）       |
| セキュリティヘッダー            | ✅ 実装済み | CSP は未設定（TODO）                      |
| 本番ビルドの動作確認            | ✅ 確認済み | `wrangler dev` で全ページ / API を確認    |
| MicroCMS 本番接続               | ⏳ 未実施   | 環境変数とスキーマ定義が必要              |
| Cloudflare へのデプロイ         | ⏳ 未実施   | 手順は §9                                 |
| Cloudflare Web Analytics        | ⏳ 未実施   | ダッシュボードで有効化                    |
| E2E テスト                      | ⏳ 未実装   | ユニットテストのみ                        |

## 2. アーキテクチャ

```mermaid
flowchart LR
    subgraph Browser["ブラウザ"]
        HTML["SSR された HTML"]
        NAV["Svelte によるページ遷移"]
    end

    subgraph CF["Cloudflare Workers"]
        W["SvelteKit サーバー"]
        ASSETS["Static Assets<br/>(CSS / SVG / robots)"]
        CACHE[("Cache API<br/>+ isolate memory")]
        API["/api/blog.json"]
    end

    subgraph External["外部サービス"]
        MC["MicroCMS"]
        QI["Qiita / Note / はてな"]
        GH["GitHub Contributions API"]
    end

    HTML --> W
    NAV --> W
    W --> ASSETS
    W --> CACHE
    CACHE -->|miss| MC
    CACHE -->|miss| QI
    CACHE -->|miss| GH
    API --> QI
```

- ページは **SSR**（`prerender` は使わない）。外部データはサーバー側で取得するため、クライアントに
  API キーも CORS 回避のための追加 JS も不要。
- 外部取得は `src/lib/server/cache.ts` の `cached()` を経由し、**isolate メモリ + Cache API** の
  2 段でキャッシュする。Cloudflare のデータセンターをまたいでキャッシュが共有される。
- Static Assets は `@sveltejs/adapter-cloudflare` が Worker から配信する。

### 2.1 ブログ取得の流れ

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as SvelteKit (Worker)
    participant C as Cache API
    participant F as 3 feeds

    B->>S: GET /blog
    S->>C: blog:feed:v1
    alt キャッシュあり
        C-->>S: posts / failedSources
    else キャッシュなし
        par 並列取得（8 秒タイムアウト）
            S->>F: Qiita Atom
            S->>F: Note RSS
            S->>F: はてな Atom
        end
        S->>S: 正規化・重複除去・新着順ソート
        S->>C: put (TTL 1h)
    end
    S-->>B: HTML（失敗したフィードは注記）
```

1 つのフィードが失敗しても `Promise.allSettled` で残りを表示する（FR-17）。

## 3. ルーティング

| パス             | 種別 | 内容                                                                 |
| ---------------- | ---- | -------------------------------------------------------------------- |
| `/`              | SSR  | ヒーロー / About / 3 軸 / 作品 / ブログ / 経歴 / GitHub / コンタクト |
| `/works`         | SSR  | 作品一覧。`?category=research\|web\|hardware` で絞り込み             |
| `/works/[slug]`  | SSR  | 作品詳細。MicroCMS のコンテンツ ID を slug に使用                    |
| `/career`        | 静的 | 経歴タイムライン                                                     |
| `/blog`          | SSR  | 3 サービスの統合記事一覧                                             |
| `/contact`       | 静的 | メール・SNS リンク（フォームなし）                                   |
| `/privacy`       | 静的 | プライバシーポリシー                                                 |
| `/api/blog.json` | edge | 統合フィードの JSON（1 時間キャッシュ）                              |
| `/sitemap.xml`   | edge | 固定ページ + 作品詳細                                                |

## 4. データソースとキャッシュ

| データ | 取得元                                 | TTL         | 失敗時                        |
| ------ | -------------------------------------- | ----------- | ----------------------------- |
| 作品   | MicroCMS `works`                       | 10 分       | ローカル移行データを表示      |
| ブログ | 3 フィード                             | 1 時間      | 取得できたフィードのみ表示    |
| GitHub | `github-contributions-api.jogruber.de` | 6 時間      | GitHub プロフィールへのリンク |
| HTML   | —                                      | なし（SSR） | —                             |

- キャッシュキーは `works:list:v1` のようにバージョンを含める。データ構造を変えたらキーを上げる。
- MicroCMS が未設定（ローカル開発）の場合は `src/lib/data/works.fallback.json` を使う。開発時のみ
  一覧に注記を表示する。
- GitHub グラフは現行サイトの `ghchart.rshah.org` ではなく、JSON API から取得して自前の SVG/HTML
  で描画する。デザイントークンに合わせられ、画像リクエストも減らせる。

### 4.1 MicroCMS スキーマ

詳細は [`content.md`](./content.md) §2 を参照。

## 5. デザインシステム

- `src/lib/styles/tokens.css` に **プリミティブ（`--p-*`）→ セマンティック（`--color-*` /
  `--font-*` など）** の 2 層で定義。コンポーネントはセマンティックトークンだけを参照する。
- Tailwind などの CSS フレームワークは不使用。Svelte の scoped CSS とグローバルな
  `app.css`（リセット・`.container`・`.btn`・`.prose` など）で構成する。
- 見出しは M PLUS Rounded 1c、本文は Shippori Mincho（Google Fonts / `display=swap`）。
- 手書き風の罫線は `HandLine.svelte` のインライン SVG。画像アセットを増やさずに揺らぎを出す。
- インタラクションは CSS のみで軽量に実装:
  - `.squish`（押下で潰れ、離すとスプリング風に戻る）
  - ヒーローのスタンプ / 効果音レタリングの登場アニメーション
  - マーキー（CSS animation）
  - `prefers-reduced-motion: reduce` で全て無効化
- sakuga-vfx は参考のみでライブラリは導入していない（要件 §7.4 の方針どおり）。

### 5.1 画面

| デスクトップ                                              | モバイル                                             |
| --------------------------------------------------------- | ---------------------------------------------------- |
| ![トップ（デスクトップ）](./screenshots/home-desktop.png) | ![トップ（モバイル）](./screenshots/home-mobile.png) |

![モバイルメニュー](./screenshots/home-mobile-menu.png)

| 作品一覧（モバイル）                        | 作品詳細（デスクトップ）                           |
| ------------------------------------------- | -------------------------------------------------- |
| ![作品一覧](./screenshots/works-mobile.png) | ![作品詳細](./screenshots/work-detail-desktop.png) |

| ブログ                                    | 経歴                                      | コンタクト                                       |
| ----------------------------------------- | ----------------------------------------- | ------------------------------------------------ |
| ![ブログ](./screenshots/blog-desktop.png) | ![経歴](./screenshots/career-desktop.png) | ![コンタクト](./screenshots/contact-desktop.png) |

![404 ページ](./screenshots/404-desktop.png)

## 6. パフォーマンス

- クライアント JS は Svelte ランタイム + ページコードのみ（外部 UI ライブラリなし）。
- 画像は MicroCMS の CDN から `?w=1200&q=80` で取得し、一覧では `loading="lazy"` +
  `decoding="async"`。`width` / `height` を指定して CLS を抑制。
- 外部 API はすべてサーバー側でキャッシュし、クライアントからは直接叩かない。
- フォントは 2 ファミリーのみ。`preconnect` + `display=swap`。
- 解析スクリプトは追加しない（Cloudflare Web Analytics のサーバー側方式）。

> LCP の実測は未実施。デプロイ後に Lighthouse / WebPageTest で 3G 相当を確認する（NFR-02）。
> ローカル確認時点の Lighthouse は、トップと作品一覧で Accessibility / Best Practices / SEO が
> いずれも 100（2026-11-30、Chromium）。

## 7. アクセシビリティ

- ランドマーク（`header` / `nav` / `main` / `footer`）、見出し階層、スキップリンク。
- モバイルメニューは `aria-expanded` / `aria-controls`、Escape で閉じる。
- 現在地は `aria-current="page"`、カテゴリ絞り込みは `aria-current`。
- 画像の `alt`、装飾 SVG の `aria-hidden`、GitHub グラフの `role="img"` + 集計の読み上げ。
- `:focus-visible` のアウトライン、`prefers-reduced-motion` 対応。
- コントラストは紙色 `#fbf6ea` とインク `#1d1a16` を基本に確保。

## 8. セキュリティ

- MicroCMS の API キーは `$app/env/private`（server-only）からのみ参照。クライアントバンドルに含めない。
- `src/hooks.server.ts` で `X-Content-Type-Options` / `X-Frame-Options` /
  `Referrer-Policy` / `Permissions-Policy` を付与。
- MicroCMS のリッチテキストは信頼済みコンテンツとして `{@html}` で描画する。編集権限者を限定する運用が前提。
- フォーム・認証・Cookie を置かないため、CSRF・セッション関連の攻撃面は小さい。

## 9. デプロイ

1. Cloudflare にログインし、Worker を作成できる状態にする。

   ```bash
   npx wrangler login
   ```

2. MicroCMS のシークレットを登録する。

   ```bash
   npx wrangler secret put MICROCMS_SERVICE_DOMAIN
   npx wrangler secret put MICROCMS_API_KEY
   ```

3. ビルドしてデプロイする。

   ```bash
   npm run build
   npx wrangler deploy
   ```

   `npm run preview` は `.wrangler/deploy/config.json` 経由でビルド済み Worker をローカル起動する。
   `wrangler deploy` も同じ設定を読むため、`main` を `wrangler.jsonc` に書く必要はない。

4. `wrangler.jsonc` のコメントを外し、`ricezero.fun` をカスタムドメインとして割り当てる。

   ```jsonc
   "routes": [{ "pattern": "ricezero.fun", "custom_domain": true }]
   ```

5. Cloudflare ダッシュボード → **Web Analytics** で `ricezero.fun` を追加する。Cloudflare の
   プロキシ経由ならスクリプト埋め込みは不要（クッキーなし）。
6. GitHub Actions の `Deploy` ワークフローに `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`
   を登録し、本番運用開始後に `push: branches: [main]` を有効化する。
7. 旧サイトのリダイレクトが必要な URL がないか確認する（作品詳細は同一 ID のため変更なし）。

## 10. テスト

| ファイル                             | 内容                                                                  |
| ------------------------------------ | --------------------------------------------------------------------- |
| `src/lib/server/blog.spec.ts`        | Atom / RSS のパース、HTML 除去、不正日付の除外、要約の切り詰め        |
| `src/lib/server/works.parse.spec.ts` | MicroCMS レコードの正規化、リンク重複除去、カテゴリ絞り込み、並び替え |
| `src/lib/server/github.spec.ts`      | コントリビューション JSON の検証・level の丸め                        |
| `src/lib/utils/date.spec.ts`         | JST 変換（UTC 夜 → 翌日）                                             |
| `src/lib/utils/career.spec.ts`       | 経歴の降順ソート                                                      |

```bash
npm test
```

CI（`.github/workflows/ci.yml`）で lint / 型チェック / テスト / ビルドを実行する。
2026-11-30 時点で 5 ファイル / 21 テストが成功している。

## 11. 既知の制約・TODO

- [ ] **MicroCMS 本番接続**: `works` エンドポイントのフィールド作成と既存データの移行。
- [ ] **経歴データ**: `career.json` の学歴・職歴を本人確認のうえ追記する。
- [ ] **CSP**: SvelteKit の nonce / hash と Google Fonts・MicroCMS 画像の許可リストを設計して導入する。
- [ ] **E2E**: Playwright で主要導線（トップ → 作品 → 詳細、モバイルメニュー、404）を自動化する。
- [ ] **LCP 実測**: デプロイ後に 3G 相当で計測し、必要ならフォントのサブセット化を検討する。
- [ ] **旧 URL の転送**: 旧サイトの `/about` など、404 になる URL のリダイレクト方針を決める。
- [ ] **Cloudflare Cache Rule**: HTML を CDN でキャッシュする場合の TTL・パージ運用を決める。

## 12. 意思決定ログ

| 日付       | 決定                                          | 理由                                                                                                                   |
| ---------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 2026-11-29 | SSR を基本とし、`prerender` を使わない        | 作品・ブログ・GitHub をビルドなしで更新するため                                                                        |
| 2026-11-29 | `feed` ではなく `fast-xml-parser` を採用      | `feed` v6 はフィード生成ライブラリでパーサを提供しない。`fast-xml-parser` は Workers で動作し、RSS/Atom の両方を扱える |
| 2026-11-29 | GitHub グラフを自前描画                       | `ghchart.rshah.org` への依存を減らし、配色をデザイントークンに合わせるため                                             |
| 2026-11-29 | MicroCMS 未設定時は旧サイトの移行データを表示 | 環境変数なしでも開発・レビューできるようにするため                                                                     |
| 2026-11-29 | フォームを置かずメール / SNS リンクのみ       | 要件 §1.4 / FR-20 の確定事項                                                                                           |
