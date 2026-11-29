# AGENTS.md

学生ポートフォリオサイト。既存 https://ricezero.fun をリプレイスする。要件定義は完了済みだが、**アプリコードはまだ存在しない**（package.json・src/ なし）。実装前に `docs/requirements.md` を必ず読む（全決定事項のソース・オブ・トゥルース）。

## 実装について

- バージョン管理を行う．
  - 適切な粒度でブランチを作成．実装後PRを作成する．
  - コミットについても適切な粒度で行う．
  - デプロイ設定後はmainにマージ=公開
- CI/CD
  - Github actionで回す
- テスト
  - 適切にテストを設計する
  - 大きな変更ではスクリーンショットを保管・PRに添付（可能であれば）．

- セキュリティ
  - 適切に対応する
- ドキュメント
  - 実装にあたってドキュメントを適切に管理する．実装状態を適宜記録する
  - 図を用いる
- 情報
  - 各要素のドキュメント等の信頼できるソースを参照する

## 絶対に外せない決定（間違いやすい点）

- **Tailwind や CSS フレームワークは使わない**。Svelte scoped CSS ＋ CSS カスタムプロパティ（デザイントークン、プリミティブ→セマンティックの2層）。`.opencode/skills/` の `ui-styling`／`design-system` は Tailwind/shadcn 寄りなので、その Tailwind 系の手順は**このプロジェクトでは踏まない**。
- **sakuga-vfx は作風の参考のみ**。ライブラリ自体は導入しない。squash & stretch や効果音レタリングの演出は Svelte の spring/transition ＋ インライン SVG で軽量に自前実装する。
- **問い合わせフォームは作らない**。メール・SNS のリンク表示のみ（既存サイトにはフォームがあるが、新サイトでは廃止）。
- **日本語のみ**。i18n は行わない。
- **「軽量」はコアNFR**。クライアントJSを最小化し、外部データ（ブログ・MicroCMS・GitHub）は SvelteKit の edge エンドポイントで取得・キャッシュ。
- 解析は **Cloudflare Web Analytics**（クッキーレス・サーバー側方式。クライアントに解析スクリプトを足さない）。

## スタック

- SvelteKit ＋ `@sveltejs/adapter-cloudflare`（Cloudflare Workers Static Assets）
- 作品: MicroCMS / 経歴: Markdown・JSON / ブログ: Qiita・Note・はてな のフィードを `/api/blog.json`（edge）で `feed` パーサで統合・キャッシュ（フィードURLは動作確認済み、`requirements.md` §6 参照）
- フォント: 丸ゴ見出し × 明朝本文

## アカウント（SNS・リンク用）

GitHub `nicerice21` / X `ricezero21` / Qiita `RiceZero` / Note `ricezero21` / はてなブログ `nicerice21`（NiceNaライス）

## リポジトリの見方

`.opencode/skills/` と `.agents/` はインストール済みスキル（gitignore 対象）で、**プロジェクトのソースコードではない**。`docs/` が現在の成果物で、ルートはまだ実装前。
