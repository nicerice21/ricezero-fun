<script lang="ts">
	import { blogSources } from '#lib/data/profile.js';
	import type { BlogPost } from '#lib/types.js';
	import { formatDate } from '#lib/utils/date.js';

	interface Props {
		posts: BlogPost[];
		limit?: number;
		showSummary?: boolean;
	}

	let { posts, limit, showSummary = true }: Props = $props();

	const sourceMap = new Map(blogSources.map((source) => [source.id, source]));
	const visible = $derived(limit ? posts.slice(0, limit) : posts);
</script>

{#if visible.length === 0}
	<p class="empty">
		記事を取得できませんでした。少し時間をおいてから、または各ブログへ直接アクセスしてください。
	</p>
{:else}
	<ul class="list">
		{#each visible as post (post.id)}
			{@const source = sourceMap.get(post.source)}
			<li class="item">
				<a href={post.url} target="_blank" rel="external noopener noreferrer">
					<span class="meta">
						<span class="source source--{post.source}">{source?.name ?? post.source}</span>
						<time datetime={post.publishedAt.slice(0, 10)}>{formatDate(post.publishedAt)}</time>
					</span>
					<span class="title">{post.title}</span>
					{#if showSummary && post.summary}
						<span class="summary">{post.summary}</span>
					{/if}
					<span class="arrow" aria-hidden="true">↗</span>
				</a>
			</li>
		{/each}
	</ul>
{/if}

<style>
	.list {
		border-top: var(--hairline);
	}

	.item {
		border-bottom: var(--hairline);
	}

	.item a {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		grid-template-areas:
			'meta arrow'
			'title arrow'
			'summary arrow';
		gap: 0.35rem var(--p-space-4);
		align-items: center;
		padding-block: var(--p-space-4);
		padding-inline: var(--p-space-2);
		margin-inline: calc(var(--p-space-2) * -1);
		text-decoration: none;
		transition: background-color var(--duration-base) ease;
	}

	.item a:hover {
		background: color-mix(in srgb, var(--color-accent-yellow) 18%, transparent);
	}

	.meta {
		grid-area: meta;
		display: flex;
		align-items: center;
		gap: var(--p-space-3);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--color-text-muted);
	}

	.source {
		padding: 0.08rem 0.5rem;
		border: 1px solid currentColor;
		border-radius: var(--p-radius-pill);
		font-family: var(--font-heading);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.06em;
	}

	.source--qiita {
		color: var(--color-accent-green);
	}

	.source--note {
		color: var(--color-accent-blue);
	}

	.source--hatena {
		color: var(--color-accent-purple);
	}

	.title {
		grid-area: title;
		font-family: var(--font-heading);
		font-size: var(--text-lg);
		font-weight: 700;
		line-height: 1.5;
	}

	.summary {
		grid-area: summary;
		font-size: var(--text-sm);
		line-height: 1.8;
		color: var(--color-text-muted);
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.arrow {
		grid-area: arrow;
		font-family: var(--font-heading);
		color: var(--color-text-subtle);
		transition: transform var(--duration-base) var(--ease-bounce);
	}

	.item a:hover .arrow {
		transform: translate(3px, -3px);
		color: var(--color-accent-strong);
	}

	.empty {
		padding: var(--p-space-5);
		border: 2px dashed var(--color-border);
		border-radius: var(--p-radius-md);
		color: var(--color-text-muted);
		font-size: var(--text-sm);
	}
</style>
