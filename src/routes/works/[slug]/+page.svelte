<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '#lib/components/Seo.svelte';
	import { workCategories } from '#lib/data/profile.js';
	import { formatDateLong, toDateAttribute } from '#lib/utils/date.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const work = $derived(data.work);
	const category = $derived(workCategories[work.category]);
</script>

<Seo
	title={work.title}
	description={work.summary}
	path={`/works/${work.slug}`}
	image={work.thumbnail?.url}
	type="article"
/>

<article class="work">
	<div class="container">
		<a class="back" href={resolve('/works')}>← 作品一覧へ</a>

		<header class="head">
			<p class="meta">
				<span class="category" style:--chip={category.color}>{category.label}</span>
				{#if work.publishedAt}
					<time datetime={toDateAttribute(work.publishedAt)}>
						{formatDateLong(work.publishedAt)}
					</time>
				{/if}
			</p>
			<h1>{work.title}</h1>
			{#if work.summary}
				<p class="summary">{work.summary}</p>
			{/if}

			{#if work.links.length > 0}
				<div class="links">
					{#each work.links as link (link.url)}
						<a
							class="btn squish"
							href={link.url}
							target="_blank"
							rel="external noopener noreferrer"
						>
							{link.label} <span class="btn__arrow" aria-hidden="true">↗</span>
						</a>
					{/each}
				</div>
			{/if}
		</header>

		{#if work.thumbnail}
			<figure class="hero-image">
				<img
					src={work.thumbnail.url}
					alt={`${work.title} のスクリーンショット`}
					width={work.thumbnail.width ?? 1200}
					height={work.thumbnail.height ?? 675}
				/>
			</figure>
		{/if}

		<div class="detail-grid">
			{#if work.body}
				<div class="prose">
					<!-- MicroCMS で管理している信頼済みのリッチテキスト（編集者はサイト管理者に限定） -->
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					{@html work.body}
				</div>
			{/if}

			<aside class="side" aria-label="作品の詳細情報">
				{#if work.tech.length > 0}
					<section>
						<h2>Tech</h2>
						<ul class="tech">
							{#each work.tech as item (item)}
								<li>{item}</li>
							{/each}
						</ul>
					</section>
				{/if}

				{#if work.tags.length > 0}
					<section>
						<h2>Tags</h2>
						<ul class="tags">
							{#each work.tags as tag (tag)}
								<li>{tag}</li>
							{/each}
						</ul>
					</section>
				{/if}

				{#if work.links.length > 0}
					<section>
						<h2>Links</h2>
						<ul class="side-links">
							{#each work.links as link (link.url)}
								<li>
									<a href={link.url} target="_blank" rel="external noopener noreferrer">
										{link.label} ↗
									</a>
								</li>
							{/each}
						</ul>
					</section>
				{/if}
			</aside>
		</div>

		<footer class="pager">
			<a class="btn btn--ghost squish" href={resolve('/works')}>
				<span aria-hidden="true">←</span> 他の作品を見る
			</a>
		</footer>
	</div>
</article>

<style>
	.work {
		padding-block: clamp(2rem, 5vw, 3.5rem) var(--p-space-8);
	}

	.back {
		display: inline-block;
		margin-bottom: var(--p-space-5);
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 700;
		letter-spacing: 0.06em;
		text-decoration: none;
		color: var(--color-text-muted);
	}

	.back:hover {
		color: var(--color-accent-strong);
	}

	.head {
		max-width: 52rem;
	}

	.meta {
		display: flex;
		align-items: center;
		gap: var(--p-space-3);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--color-text-muted);
	}

	.category {
		padding: 0.1rem 0.6rem;
		background: color-mix(in srgb, var(--chip) 13%, transparent);
		color: var(--chip);
		border: 1px solid color-mix(in srgb, var(--chip) 45%, transparent);
		border-radius: var(--p-radius-pill);
		font-family: var(--font-heading);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.08em;
	}

	h1 {
		margin-top: var(--p-space-3);
		font-size: clamp(2.2rem, 6vw, 4rem);
		line-height: 1.15;
	}

	.summary {
		max-width: 44rem;
		margin-top: var(--p-space-4);
		color: var(--color-text-muted);
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--p-space-3);
		margin-top: var(--p-space-5);
	}

	.hero-image {
		margin-top: clamp(2rem, 5vw, 3.5rem);
	}

	.hero-image img {
		width: 100%;
		border: 2px solid var(--color-border-strong);
		border-radius: 18px 10px 16px 8px;
		box-shadow: var(--shadow-hard);
		background: var(--color-surface-sunken);
	}

	.detail-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 17rem);
		gap: clamp(2rem, 5vw, 4rem);
		margin-top: clamp(2rem, 5vw, 3.5rem);
		align-items: start;
	}

	.side {
		display: grid;
		gap: var(--p-space-5);
		padding: var(--p-space-5);
		background: var(--color-surface);
		border: 1px solid var(--color-border-strong);
		border-radius: var(--p-radius-md);
		position: sticky;
		top: calc(var(--header-height) + var(--p-space-4));
	}

	.side h2 {
		margin-bottom: var(--p-space-2);
		font-family: var(--font-heading);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	.tech {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem 0.8rem;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.tags li {
		padding: 0.15rem 0.5rem;
		border: 1px solid var(--color-border);
		border-radius: var(--p-radius-pill);
		font-size: 0.68rem;
	}

	.side-links {
		display: grid;
		gap: 0.35rem;
		font-size: var(--text-xs);
	}

	.side-links a {
		font-family: var(--font-heading);
		font-weight: 700;
	}

	.pager {
		margin-top: clamp(3rem, 7vw, 5rem);
		padding-top: var(--p-space-5);
		border-top: var(--hairline);
	}

	@media (max-width: 52rem) {
		.detail-grid {
			grid-template-columns: 1fr;
		}

		.side {
			position: static;
		}
	}
</style>
