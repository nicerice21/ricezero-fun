<script lang="ts">
	import HandLine from './HandLine.svelte';

	interface Props {
		en: string;
		title: string;
		lead?: string;
		accent?: string;
	}

	let { en, title, lead, accent = 'var(--color-accent)' }: Props = $props();
</script>

<header class="page-header" style:--accent={accent}>
	<div class="container inner">
		<p class="ghost" aria-hidden="true">{en}</p>
		<p class="eyebrow">{en}</p>
		<h1>{title}</h1>
		<div class="line"><HandLine color={accent} /></div>
		{#if lead}
			<p class="lead">{lead}</p>
		{/if}
	</div>
</header>

<style>
	.page-header {
		position: relative;
		overflow: hidden;
		padding-block: clamp(2.5rem, 6vw, 4.5rem) clamp(1.5rem, 4vw, 2.5rem);
		border-bottom: 2px solid var(--color-border-strong);
	}

	.inner {
		position: relative;
		isolation: isolate;
	}

	.ghost {
		position: absolute;
		top: -0.6em;
		right: -0.05em;
		z-index: -1;
		font-family: var(--font-heading);
		font-size: clamp(4rem, 16vw, 11rem);
		font-weight: 800;
		line-height: 1;
		letter-spacing: -0.03em;
		color: transparent;
		-webkit-text-stroke: 2px var(--accent);
		opacity: 0.22;
		pointer-events: none;
		user-select: none;
	}

	.eyebrow {
		display: inline-flex;
		align-items: center;
		gap: var(--p-space-2);
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 700;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	.eyebrow::before {
		content: '';
		width: 1.75rem;
		height: 2px;
		background: var(--accent);
	}

	h1 {
		margin-top: var(--p-space-1);
		font-size: clamp(2.4rem, 6vw, 4.2rem);
		letter-spacing: -0.01em;
	}

	.line {
		width: min(100%, 18rem);
		margin-top: var(--p-space-2);
		opacity: 0.75;
	}

	.lead {
		max-width: 42rem;
		margin-top: var(--p-space-4);
		font-size: var(--text-sm);
		color: var(--color-text-muted);
	}
</style>
