<script lang="ts">
	import { profile, snsLinks } from '#lib/data/profile.js';

	interface Props {
		/** メールアドレスも並べる */
		withEmail?: boolean;
	}

	let { withEmail = true }: Props = $props();
</script>

<ul class="links">
	{#each snsLinks as link (link.id)}
		<li>
			<a href={link.url} target="_blank" rel="external noopener noreferrer" class="squish">
				<span class="label">{link.label}</span>
				<span class="handle">{link.handle}</span>
				<span class="arrow" aria-hidden="true">↗</span>
			</a>
		</li>
	{/each}
	{#if withEmail}
		<li>
			<a href={`mailto:${profile.email}`} class="squish">
				<span class="label">Email</span>
				<span class="handle">{profile.email}</span>
				<span class="arrow" aria-hidden="true">↗</span>
			</a>
		</li>
	{/if}
</ul>

<style>
	.links {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
		gap: var(--p-space-3);
	}

	.links a {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 0.15rem var(--p-space-3);
		height: 100%;
		padding: var(--p-space-4);
		background: var(--color-surface);
		border: 2px solid var(--color-border-strong);
		border-radius: 14px 9px 12px 8px;
		box-shadow: var(--shadow-hard-sm);
		text-decoration: none;
	}

	.links a:hover {
		background: var(--color-accent-yellow);
	}

	.label {
		font-family: var(--font-heading);
		font-size: var(--text-base);
		font-weight: 800;
		letter-spacing: 0.04em;
	}

	.handle {
		grid-column: 1;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--color-text-muted);
	}

	.links a:hover .handle {
		color: var(--color-text);
	}

	.arrow {
		grid-column: 2;
		grid-row: 1 / span 2;
		font-family: var(--font-heading);
		transition: transform var(--duration-base) var(--ease-bounce);
	}

	.links a:hover .arrow {
		transform: translate(3px, -3px);
	}
</style>
