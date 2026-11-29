<script lang="ts">
	import { resolve } from '$app/paths';
	import { workCategories } from '#lib/data/profile.js';
	import type { Work } from '#lib/types.js';
	import { formatDate } from '#lib/utils/date.js';

	interface Props {
		work: Work;
		index?: number;
	}

	let { work, index }: Props = $props();

	const category = $derived(workCategories[work.category]);
	const href = $derived(resolve('/works/[slug]', { slug: work.slug }));
</script>

<article class="row">
	<a class="link squish" {href}>
		<span class="index" aria-hidden="true">{String((index ?? 0) + 1).padStart(2, '0')}</span>

		<span class="body">
			<span class="meta">
				<span class="category" style:--chip={category.color}>{category.label}</span>
				{#if work.publishedAt}
					<time datetime={work.publishedAt.slice(0, 10)}>{formatDate(work.publishedAt)}</time>
				{/if}
			</span>
			<span class="title">{work.title}</span>
			<span class="summary">{work.summary}</span>
			{#if work.tech.length > 0}
				<span class="tech">
					{#each work.tech.slice(0, 4) as item (item)}
						<span class="tech-item">{item}</span>
					{/each}
				</span>
			{/if}
		</span>

		<span class="thumb">
			{#if work.thumbnail}
				<img
					src={work.thumbnail.url}
					alt=""
					width={work.thumbnail.width ?? 640}
					height={work.thumbnail.height ?? 360}
					loading="lazy"
					decoding="async"
				/>
			{:else}
				<span class="thumb-fallback" aria-hidden="true">✳</span>
			{/if}
		</span>

		<span class="arrow" aria-hidden="true">→</span>
	</a>
</article>

<style>
	.row {
		border-top: var(--hairline);
	}

	.row:last-child {
		border-bottom: var(--hairline);
	}

	.link {
		display: grid;
		grid-template-columns: 3rem minmax(0, 1fr) clamp(7rem, 16vw, 13rem) 1.5rem;
		align-items: center;
		gap: clamp(1rem, 3vw, 2.5rem);
		padding-block: clamp(1.5rem, 3vw, 2.25rem);
		text-decoration: none;
		position: relative;
	}

	.link::before {
		content: '';
		position: absolute;
		inset: 0 calc(var(--p-space-4) * -1);
		background: var(--color-accent-yellow);
		opacity: 0;
		transform: scaleY(0.6) rotate(-0.4deg);
		transition:
			opacity var(--duration-base) ease,
			transform var(--duration-base) var(--ease-bounce);
		z-index: -1;
	}

	.link:hover::before {
		opacity: 0.22;
		transform: scaleY(1) rotate(-0.4deg);
	}

	.index {
		font-family: var(--font-heading);
		font-size: var(--text-sm);
		font-weight: 800;
		letter-spacing: 0.1em;
		color: var(--color-text-subtle);
	}

	.body {
		display: grid;
		gap: 0.4rem;
		min-width: 0;
	}

	.meta {
		display: flex;
		align-items: center;
		gap: var(--p-space-3);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--color-text-muted);
	}

	.category {
		padding: 0.1rem 0.55rem;
		background: color-mix(in srgb, var(--chip) 14%, transparent);
		color: var(--chip);
		border: 1px solid color-mix(in srgb, var(--chip) 45%, transparent);
		border-radius: var(--p-radius-pill);
		font-family: var(--font-heading);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.08em;
	}

	.title {
		font-family: var(--font-heading);
		font-size: clamp(1.15rem, 1rem + 1vw, 1.6rem);
		font-weight: 800;
		line-height: 1.35;
	}

	.summary {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
		font-size: var(--text-sm);
		line-height: 1.8;
		color: var(--color-text-muted);
	}

	.tech {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-top: 0.2rem;
	}

	.tech-item {
		font-family: var(--font-mono);
		font-size: 0.65rem;
		color: var(--color-text-muted);
	}

	.tech-item + .tech-item::before {
		content: '/ ';
		color: var(--color-text-subtle);
	}

	.thumb {
		display: block;
		overflow: hidden;
		border: 2px solid var(--color-border-strong);
		border-radius: 14px 8px 12px 6px;
		background: var(--color-surface-sunken);
		aspect-ratio: 16 / 10;
		box-shadow: var(--shadow-hard-sm);
		transform: rotate(1.2deg);
		transition: transform var(--duration-slow) var(--ease-bounce);
	}

	.link:hover .thumb {
		transform: rotate(-1.4deg) scale(1.03);
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.thumb-fallback {
		display: grid;
		place-items: center;
		height: 100%;
		font-size: 2rem;
		color: var(--color-text-subtle);
	}

	.arrow {
		font-family: var(--font-heading);
		font-size: 1.1rem;
		transition: transform var(--duration-base) var(--ease-bounce);
	}

	.link:hover .arrow {
		transform: translateX(5px);
	}

	@media (max-width: 40rem) {
		.link {
			grid-template-columns: minmax(0, 1fr) 5.5rem;
			gap: var(--p-space-3);
		}

		.index {
			display: none;
		}

		.arrow {
			display: none;
		}

		.summary {
			-webkit-line-clamp: 3;
			line-clamp: 3;
		}
	}
</style>
