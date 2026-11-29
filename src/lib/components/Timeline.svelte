<script lang="ts">
	import { careerKinds } from '#lib/data/profile.js';
	import type { CareerEntry } from '#lib/types.js';

	interface Props {
		entries: CareerEntry[];
		/** トップページ用に説明文を省略する */
		compact?: boolean;
	}

	let { entries, compact = false }: Props = $props();
</script>

<ol class="timeline">
	{#each entries as entry (entry.sortKey + entry.title)}
		{@const kind = careerKinds[entry.kind]}
		<li class="entry">
			<div class="date">
				<time>{entry.date}</time>
				<span class="kind" style:--kind={kind.color}>{kind.label}</span>
			</div>
			<div class="content">
				<h3>{entry.title}</h3>
				{#if entry.organization}
					<p class="organization">{entry.organization}</p>
				{/if}
				{#if !compact && entry.description}
					<p class="description">{entry.description}</p>
				{/if}
				{#if entry.link}
					<a class="link" href={entry.link} target="_blank" rel="external noopener noreferrer">
						詳細を見る ↗
					</a>
				{/if}
			</div>
			<span class="dot" style:--kind={kind.color} aria-hidden="true"></span>
		</li>
	{/each}
</ol>

<style>
	.timeline {
		position: relative;
		display: grid;
		gap: 0;
	}

	.timeline::before {
		content: '';
		position: absolute;
		top: 0.4rem;
		bottom: 0.4rem;
		left: 8.5rem;
		width: 2px;
		background: repeating-linear-gradient(
			to bottom,
			var(--color-border-strong) 0 6px,
			transparent 6px 10px
		);
		opacity: 0.35;
	}

	.entry {
		display: grid;
		grid-template-columns: 7.5rem minmax(0, 1fr);
		gap: var(--p-space-5);
		padding-block: var(--p-space-4);
		position: relative;
	}

	.date {
		text-align: right;
		display: grid;
		justify-items: end;
		align-content: start;
		gap: 0.35rem;
	}

	.date time {
		font-family: var(--font-heading);
		font-size: var(--text-sm);
		font-weight: 800;
		letter-spacing: 0.04em;
	}

	.kind {
		padding: 0.05rem 0.5rem;
		border-radius: var(--p-radius-pill);
		background: color-mix(in srgb, var(--kind) 13%, transparent);
		color: var(--kind);
		border: 1px solid color-mix(in srgb, var(--kind) 40%, transparent);
		font-family: var(--font-heading);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.06em;
	}

	.content {
		padding-left: var(--p-space-5);
	}

	h3 {
		font-size: var(--text-lg);
		line-height: 1.5;
	}

	.organization {
		margin-top: 0.2rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--color-text-muted);
	}

	.description {
		margin-top: 0.4rem;
		font-size: var(--text-sm);
		line-height: 1.9;
		color: var(--color-text-muted);
	}

	.link {
		display: inline-block;
		margin-top: var(--p-space-2);
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 700;
	}

	.dot {
		position: absolute;
		left: 8.5rem;
		top: 1.45rem;
		width: 0.7rem;
		height: 0.7rem;
		transform: translateX(-50%) rotate(45deg);
		background: var(--kind);
		border: 2px solid var(--color-bg);
	}

	@media (max-width: 40rem) {
		.timeline::before {
			left: 0.35rem;
		}

		.entry {
			grid-template-columns: 1fr;
			gap: var(--p-space-2);
			padding-left: var(--p-space-5);
		}

		.date {
			justify-items: start;
			grid-auto-flow: column;
			justify-content: start;
			align-items: center;
			gap: var(--p-space-2);
		}

		.content {
			padding-left: 0;
		}

		.dot {
			left: 0.35rem;
			top: 0.45rem;
		}
	}
</style>
