<script lang="ts">
	import BlogList from '#lib/components/BlogList.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const failedNames = $derived(
		data.sources.filter((source) => data.failedSources.includes(source.id)).map((s) => s.name)
	);
</script>

<Seo
	title="Blog"
	description="RiceZero が書いた記事のまとめ。Qiita・Note・はてなブログの最新記事を新しい順に表示しています。"
/>

<PageHeader
	en="Journal"
	title="書いたもの / 活動記録。"
	lead="Qiita・Note・はてなブログに書いた記事を、新しい順にまとめています。読んだ記事の続きや、作りながら考えたことを残しています。"
	accent="var(--color-accent-blue)"
/>

<section class="section" aria-labelledby="posts-heading">
	<div class="container">
		<h2 id="posts-heading" class="sr-only">記事一覧</h2>

		<ul class="sources" aria-label="記事を探す">
			{#each data.sources as source (source.id)}
				<li>
					<a href={source.url} target="_blank" rel="external noopener noreferrer">
						<span class="source-name">{source.name}</span>
						<span class="source-handle">{source.url.replace('https://', '')}</span>
						<span aria-hidden="true">↗</span>
					</a>
				</li>
			{/each}
		</ul>

		{#if failedNames.length > 0}
			<p class="notice">
				{failedNames.join('・')} の記事をいま取得できませんでした。ほかのブログの記事は表示しています。
			</p>
		{/if}

		<BlogList posts={data.posts} />

		<p class="updated">
			最終取得: {new Date(data.fetchedAt).toLocaleString('ja-JP', {
				timeZone: 'Asia/Tokyo',
				dateStyle: 'medium',
				timeStyle: 'short'
			})}（1時間キャッシュ）
		</p>
	</div>
</section>

<style>
	.sources {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
		gap: var(--p-space-3);
		margin-bottom: var(--p-space-5);
	}

	.sources a {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 0.1rem var(--p-space-2);
		padding: var(--p-space-3) var(--p-space-4);
		background: var(--color-surface);
		border: 1px solid var(--color-border-strong);
		border-radius: var(--p-radius-md);
		text-decoration: none;
	}

	.sources a:hover {
		background: var(--color-accent-yellow);
	}

	.source-name {
		font-family: var(--font-heading);
		font-size: var(--text-sm);
		font-weight: 800;
	}

	.source-handle {
		font-family: var(--font-mono);
		font-size: 0.62rem;
		color: var(--color-text-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.sources a span:last-child {
		grid-column: 2;
		grid-row: 1 / span 2;
		align-self: center;
	}

	.notice {
		margin-bottom: var(--p-space-4);
		padding: var(--p-space-3) var(--p-space-4);
		border: 1px dashed var(--color-accent);
		border-radius: var(--p-radius-md);
		font-size: var(--text-xs);
		color: var(--color-accent-strong);
	}

	.updated {
		margin-top: var(--p-space-4);
		font-family: var(--font-mono);
		font-size: 0.65rem;
		color: var(--color-text-subtle);
	}
</style>
