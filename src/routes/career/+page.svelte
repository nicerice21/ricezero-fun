<script lang="ts">
	import { resolve } from '$app/paths';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Timeline from '#lib/components/Timeline.svelte';
	import { careerEntries } from '#lib/data/career.js';
	import { careerKinds } from '#lib/data/profile.js';

	const counts = $derived(
		Object.entries(careerKinds).map(([kind, meta]) => ({
			kind: kind as keyof typeof careerKinds,
			label: meta.label,
			color: meta.color,
			count: careerEntries.filter((entry) => entry.kind === kind).length
		}))
	);
</script>

<Seo
	title="Career"
	description="RiceZero の学びと活動の記録。受賞・採択、個人開発、登壇・出展などの歩みを時系列でまとめています。"
/>

<PageHeader
	en="Career"
	title="これまでの歩み。"
	lead="受賞や採択、作品の公開、登壇や出展。点でしかない出来事を、あとから線として読めるように残しています。"
/>

<section class="section" aria-labelledby="timeline-heading">
	<div class="container career-grid">
		<div>
			<h2 id="timeline-heading" class="sr-only">経歴のタイムライン</h2>
			<Timeline entries={careerEntries} />
		</div>

		<aside class="side" aria-label="経歴の種類">
			<p class="side-label">Categories</p>
			<ul>
				{#each counts as item (item.kind)}
					<li>
						<span class="dot" style:--kind={item.color} aria-hidden="true"></span>
						<span class="label">{item.label}</span>
						<span class="count">{item.count}</span>
					</li>
				{/each}
			</ul>
			<p class="note">ここに載っていない細かい活動は、ブログや GitHub のほうに流れています。</p>
			<a class="more-link" href={resolve('/blog')}>
				ブログを見る <span aria-hidden="true">→</span>
			</a>
			<a class="more-link" href={resolve('/works')}>作品を見る <span aria-hidden="true">→</span></a>
		</aside>
	</div>
</section>

<style>
	.career-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 15rem);
		gap: clamp(2rem, 6vw, 4rem);
		align-items: start;
	}

	.side {
		position: sticky;
		top: calc(var(--header-height) + var(--p-space-4));
		padding: var(--p-space-5);
		background: var(--color-surface);
		border: 1px solid var(--color-border-strong);
		border-radius: var(--p-radius-md);
	}

	.side-label {
		margin-bottom: var(--p-space-3);
		font-family: var(--font-heading);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	.side ul {
		display: grid;
		gap: var(--p-space-2);
	}

	.side li {
		display: flex;
		align-items: center;
		gap: var(--p-space-2);
		font-size: var(--text-sm);
	}

	.dot {
		width: 0.6rem;
		height: 0.6rem;
		transform: rotate(45deg);
		background: var(--kind);
	}

	.count {
		margin-left: auto;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--color-text-muted);
	}

	.note {
		margin-top: var(--p-space-4);
		padding-top: var(--p-space-4);
		border-top: var(--hairline);
		font-size: var(--text-xs);
		line-height: 1.8;
		color: var(--color-text-muted);
	}

	.more-link {
		display: block;
		margin-top: var(--p-space-3);
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 700;
	}

	@media (max-width: 48rem) {
		.career-grid {
			grid-template-columns: 1fr;
		}

		.side {
			position: static;
		}
	}
</style>
