<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import SnsLinks from '#lib/components/SnsLinks.svelte';
	import { profile } from '#lib/data/profile.js';
</script>

<Seo
	title="Contact"
	description="RiceZero への連絡先。メールアドレスと GitHub・X・Qiita・Note・はてなブログへのリンクを掲載しています。"
/>

<PageHeader
	en="Contact"
	title="話しましょう。"
	lead="作品の感想、研究や開発の相談、一緒になにか作りたい、などなど。フォームは置いていないので、メールか SNS から気軽にどうぞ。"
	accent="var(--color-accent-green)"
/>

<section class="section" aria-labelledby="contact-heading">
	<div class="container">
		<h2 id="contact-heading" class="sr-only">連絡先</h2>

		<div class="mail-block">
			<p class="label">Email</p>
			<a class="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
			<div class="note">
				<p>
					24〜48 時間以内の返信を心がけています。返事が遅くなることもありますが、必ず目を通します。
				</p>
			</div>
		</div>

		<p class="sns-label">または SNS で</p>
		<SnsLinks withEmail={false} />
	</div>
</section>

<style>
	.mail-block {
		display: grid;
		gap: var(--p-space-2);
		padding-block: var(--p-space-5);
		border-block: 2px solid var(--color-border-strong);
	}

	.label {
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 700;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	.mail {
		width: fit-content;
		font-family: var(--font-heading);
		font-size: clamp(1.6rem, 5vw, 3rem);
		font-weight: 800;
		letter-spacing: -0.01em;
		text-decoration: none;
		word-break: break-all;
	}

	.mail:hover {
		color: var(--color-accent-strong);
	}

	.note {
		display: grid;
		gap: var(--p-space-2);
		max-width: 40rem;
		margin-top: var(--p-space-2);
		font-size: var(--text-sm);
		color: var(--color-text-muted);
	}

	.sns-label {
		margin-top: var(--p-space-6);
		margin-bottom: var(--p-space-3);
		font-family: var(--font-heading);
		font-size: var(--text-sm);
		font-weight: 700;
	}
</style>
