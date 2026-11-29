<script lang="ts">
	import { resolve } from '$app/paths';
	import { dev } from '$app/env';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import WorkRow from '#lib/components/WorkRow.svelte';
	import { workCategories } from '#lib/data/profile.js';
	import type { WorkCategory } from '#lib/types.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const validCategory = $derived(
		data.category && Object.hasOwn(workCategories, data.category)
			? (data.category as WorkCategory)
			: null
	);

	const filters = $derived([
		{ id: null, label: 'すべて', count: data.counts.all },
		...Object.entries(workCategories).map(([id, meta]) => ({
			id: id as WorkCategory,
			label: meta.label,
			count: data.counts[id as WorkCategory]
		}))
	]);
</script>

<Seo
	title="Works"
	description="RiceZero がこれまでに作った、AI・Web・電子工作の作品一覧。研究・個人開発の制作物をまとめています。"
/>

<PageHeader
	en="Works"
	title="これまでに作ったもの。"
	lead="AI の研究、Web アプリ、ハンダごて。思いついたものを、動く形になるまで手を動かしています。"
/>

<section class="section list-section" aria-labelledby="works-list-heading">
	<div class="container">
		<h2 id="works-list-heading" class="sr-only">作品一覧</h2>

		{#if dev && data.source === 'local'}
			<p class="dev-note">
				開発メモ: MicroCMS が未設定のため、ローカルの移行データを表示しています。
			</p>
		{/if}

		<nav class="filters" aria-label="カテゴリで絞り込む">
			{#each filters as filter (filter.id ?? 'all')}
				{#if filter.id}
					<a
						href={resolve(`/works?category=${filter.id}`)}
						class="filter"
						class:active={validCategory === filter.id}
						aria-current={validCategory === filter.id ? 'true' : undefined}
					>
						{filter.label}
						<span class="count">{filter.count}</span>
					</a>
				{:else}
					<a
						href={resolve('/works')}
						class="filter"
						class:active={!validCategory}
						aria-current={!validCategory ? 'true' : undefined}
					>
						{filter.label}
						<span class="count">{filter.count}</span>
					</a>
				{/if}
			{/each}
		</nav>

		{#if data.works.length > 0}
			<div class="works">
				{#each data.works as work, index (work.slug)}
					<WorkRow {work} {index} />
				{/each}
			</div>
		{:else}
			<p class="empty">このカテゴリの作品はまだありません。</p>
		{/if}
	</div>
</section>

<style>
	.list-section {
		padding-top: clamp(2rem, 5vw, 3.5rem);
	}

	.dev-note {
		margin-bottom: var(--p-space-4);
		padding: var(--p-space-3) var(--p-space-4);
		background: color-mix(in srgb, var(--color-accent-yellow) 35%, transparent);
		border: 1px dashed var(--color-border-strong);
		border-radius: var(--p-radius-md);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: var(--p-space-2);
		margin-bottom: var(--p-space-5);
	}

	.filter {
		display: inline-flex;
		align-items: baseline;
		gap: 0.4rem;
		padding: 0.3rem 0.9rem;
		background: var(--color-surface);
		border: 1.5px solid var(--color-border-strong);
		border-radius: var(--p-radius-pill);
		font-family: var(--font-heading);
		font-size: var(--text-sm);
		font-weight: 700;
		text-decoration: none;
		transition:
			background-color var(--duration-base) ease,
			color var(--duration-base) ease;
	}

	.filter:hover,
	.filter.active {
		background: var(--color-accent-strong);
		color: var(--color-text-inverse);
	}

	.count {
		font-family: var(--font-mono);
		font-size: 0.65rem;
		opacity: 0.7;
	}

	.empty {
		padding: var(--p-space-6);
		border: 2px dashed var(--color-border);
		border-radius: var(--p-radius-md);
		color: var(--color-text-muted);
		text-align: center;
	}
</style>
