<script lang="ts">
	interface Props {
		items?: string[];
		/** 1周の秒数 */
		speed?: number;
	}

	let {
		items = ['DATA / AI', 'WEB DEVELOPMENT', 'HARDWARE', 'OMOSHIROI WO KATACHI NI'],
		speed = 38
	}: Props = $props();
</script>

<div class="marquee" aria-hidden="true">
	<div class="track" style:animation-duration={`${speed}s`}>
		{#each [0, 1] as copy (copy)}
			<span class="group">
				{#each items as item (item)}
					<span class="item">{item}</span>
					<span class="dot">✳</span>
				{/each}
			</span>
		{/each}
	</div>
</div>

<style>
	.marquee {
		position: relative;
		overflow: hidden;
		padding-block: 0.55rem;
		background: var(--p-ink-900);
		color: var(--p-paper-50);
		border-block: 2px solid var(--p-ink-900);
		transform: rotate(-0.6deg) scale(1.02);
	}

	.track {
		display: flex;
		width: max-content;
		animation: marquee linear infinite;
	}

	.group {
		display: flex;
		align-items: center;
		flex-shrink: 0;
	}

	.item {
		padding-inline: 0.9rem;
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 800;
		letter-spacing: 0.22em;
		white-space: nowrap;
	}

	.dot {
		color: var(--color-accent-yellow);
		font-size: 0.7rem;
	}

	@media (prefers-reduced-motion: reduce) {
		.track {
			animation: none;
		}
	}
</style>
