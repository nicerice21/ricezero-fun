<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Seo from '#lib/components/Seo.svelte';

	const status = $derived(page.status);
	const message = $derived(status === 404 ? '' : (page.error?.message ?? ''));
</script>

<Seo title={status === 404 ? 'ページが見つかりません' : 'エラーが発生しました'} noindex />

<section class="container error">
	<p class="code" aria-hidden="true">{status}</p>
	<h1>{status === 404 ? 'ページが見つかりません' : 'エラーが発生しました'}</h1>
	{#if message}
		<p class="message">{message}</p>
	{/if}
	<p class="lead">URL が変わったか、ページが削除された可能性があります。</p>
	<div class="actions">
		<a class="btn squish" href={resolve('/')}>トップへ戻る <span class="btn__arrow">→</span></a>
		<a class="btn btn--ghost squish" href={resolve('/works')}>作品を見る</a>
	</div>
</section>

<style>
	.error {
		display: grid;
		justify-items: start;
		gap: var(--p-space-3);
		padding-block: clamp(4rem, 12vw, 8rem);
	}

	.code {
		font-family: var(--font-heading);
		font-size: clamp(4rem, 18vw, 10rem);
		font-weight: 800;
		line-height: 0.9;
		color: var(--color-accent-yellow);
		-webkit-text-stroke: 2px var(--color-border-strong);
	}

	h1 {
		font-size: var(--text-2xl);
	}

	.message {
		color: var(--color-text-muted);
	}

	.lead {
		font-size: var(--text-sm);
		color: var(--color-text-muted);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--p-space-3);
		margin-top: var(--p-space-4);
	}
</style>
