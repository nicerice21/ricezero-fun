<script lang="ts">
	import HandLine from './HandLine.svelte';

	interface Props {
		id?: string;
		index?: string;
		en: string;
		title: string;
		description?: string;
		accent?: string;
	}

	let { id, index, en, title, description, accent = 'var(--color-accent)' }: Props = $props();
</script>

<div class="heading">
	<p class="meta">
		{#if index}
			<span class="index" style:color={accent} aria-hidden="true">{index}</span>
		{/if}
		<span class="en">{en}</span>
	</p>
	<h2 {id}>{title}</h2>
	<div class="line"><HandLine color={accent} /></div>
	{#if description}
		<p class="description">{description}</p>
	{/if}
</div>

<style>
	.heading {
		margin-bottom: clamp(2rem, 5vw, 3.25rem);
	}

	.meta {
		display: flex;
		align-items: baseline;
		gap: var(--p-space-3);
		margin-bottom: var(--p-space-2);
	}

	.index {
		font-family: var(--font-heading);
		font-size: var(--text-lg);
		font-weight: 800;
		letter-spacing: 0.08em;
	}

	.en {
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 700;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	h2 {
		font-size: var(--text-3xl);
		letter-spacing: 0.02em;
	}

	.line {
		width: min(100%, 22rem);
		margin-top: var(--p-space-2);
		opacity: 0.7;
	}

	.description {
		max-width: 42rem;
		margin-top: var(--p-space-4);
		color: var(--color-text-muted);
		font-size: var(--text-sm);
	}
</style>
