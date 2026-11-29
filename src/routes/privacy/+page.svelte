<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { profile } from '#lib/data/profile.js';
</script>

<Seo
	title="プライバシーポリシー"
	description="RiceZero のポートフォリオサイトにおける、個人情報とアクセス解析の取り扱いについて。"
	path="/privacy"
/>

<PageHeader
	en="Privacy"
	title="プライバシーポリシー"
	lead="このサイトで扱う情報は、できるだけ少なく。フォームも、Cookie も、置いていません。"
/>

<section class="section" aria-labelledby="policy-heading">
	<div class="container policy">
		<h2 id="policy-heading" class="sr-only">ポリシー本文</h2>

		<section>
			<h2>1. 基本方針</h2>
			<p>
				本サイト（<a href="https://ricezero.fun">
					https://ricezero.fun
				</a>、以下「当サイト」）は、RiceZero
				の個人ポートフォリオです。当サイトでは、お問い合わせフォームを設置しておらず、
				氏名・メールアドレス等の個人情報を入力・送信する機能はありません。
			</p>
		</section>

		<section>
			<h2>2. アクセス解析</h2>
			<p>
				当サイトでは、Cloudflare Web Analytics を利用しています。同サービスは Cookie
				を使用せず、個人を特定する情報を収集しません。訪問者数の把握やページの改善のみを目的として利用しています。
				そのため、Cookie の同意バナーは表示していません。
			</p>
		</section>

		<section>
			<h2>3. 外部サービス</h2>
			<p>
				当サイトは、作品データの配信に MicroCMS、画像の配信に MicroCMS の CDN を利用しています。
				また、GitHub・X・Qiita・Note・はてなブログへのリンクを掲載しています。
				これらの外部サービスにおける情報の取り扱いは、各サービスのプライバシーポリシーに従います。
			</p>
		</section>

		<section>
			<h2>4. お問い合わせ</h2>
			<p>
				当サイトに関するお問い合わせは、
				<a href={`mailto:${profile.email}`}>{profile.email}</a> までお願いします。 メールでいただいた内容は、返信および必要な連絡の目的にのみ使用します。
			</p>
		</section>

		<section>
			<h2>5. 著作権</h2>
			<p>
				当サイトに掲載している文章・画像・コード等の著作権は、特に記載がない限り RiceZero
				に帰属します。引用・転載を希望される場合は、事前にご連絡ください。
			</p>
		</section>

		<section>
			<h2>6. 改定</h2>
			<p>
				本ポリシーの内容は、必要に応じて予告なく変更することがあります。変更後の内容は、当ページに掲載した時点から適用されます。
			</p>
			<p class="date">制定日: 2026年11月29日</p>
		</section>
	</div>
</section>

<style>
	.policy {
		display: grid;
		gap: var(--p-space-7);
		max-width: 48rem;
	}

	.policy section {
		display: grid;
		gap: var(--p-space-3);
	}

	.policy h2 {
		font-size: var(--text-xl);
	}

	.policy p {
		font-size: var(--text-sm);
		line-height: 2;
	}

	.policy a {
		color: var(--color-accent-strong);
	}

	.date {
		margin-top: var(--p-space-3);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--color-text-muted);
	}
</style>
