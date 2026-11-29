<script lang="ts">
	import { resolve } from '$app/paths';
	import { navItems, profile, site, snsLinks } from '#lib/data/profile.js';
	import HandLine from './HandLine.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="footer">
	<div class="rule"><HandLine color="var(--color-accent-yellow)" strokeWidth={2} /></div>

	<div class="container inner">
		<div class="brand">
			<p class="logo">RiceZero</p>
			<p class="tagline">「{profile.tagline}」</p>
			<p class="note">
				データとコードとハンダごて。<br />
				気になったものは、まずつくってみる。
			</p>
		</div>

		<nav class="nav" aria-label="フッターナビゲーション">
			<p class="label">Site</p>
			<ul>
				{#each navItems as item (item.href)}
					<li><a href={resolve(item.href)}>{item.label}</a></li>
				{/each}
				<li><a href={resolve('/privacy')}>プライバシーポリシー</a></li>
			</ul>
		</nav>

		<div class="social">
			<p class="label">Elsewhere</p>
			<ul>
				{#each snsLinks as link (link.id)}
					<li>
						<a href={link.url} target="_blank" rel="external noopener noreferrer">
							<span>{link.label}</span>
							<span class="handle">{link.handle}</span>
							<span class="arrow" aria-hidden="true">↗</span>
						</a>
					</li>
				{/each}
				<li>
					<a href={`mailto:${profile.email}`}>
						<span>Email</span>
						<span class="handle">{profile.email}</span>
						<span class="arrow" aria-hidden="true">↗</span>
					</a>
				</li>
			</ul>
		</div>
	</div>

	<div class="container bottom">
		<p>© {year} {site.name}. All rights reserved.</p>
		<p class="built">SvelteKit × Cloudflare Workers / No tracking cookies</p>
	</div>
</footer>

<style>
	.footer {
		position: relative;
		padding-block: clamp(3rem, 7vw, 5rem) var(--p-space-6);
		background: var(--p-ink-900);
		color: var(--p-paper-50);
	}

	.rule {
		position: absolute;
		top: -5px;
		inset-inline: 0;
		opacity: 0.9;
	}

	.inner {
		display: grid;
		grid-template-columns: 1.4fr 1fr 1.2fr;
		gap: clamp(2rem, 5vw, 4rem);
	}

	.logo {
		font-family: var(--font-heading);
		font-size: var(--text-2xl);
		font-weight: 800;
		line-height: 1;
	}

	.tagline {
		margin-top: var(--p-space-2);
		font-family: var(--font-heading);
		font-size: var(--text-sm);
		font-weight: 700;
		color: var(--color-accent-yellow);
	}

	.note {
		margin-top: var(--p-space-4);
		font-size: var(--text-sm);
		line-height: 1.9;
		color: var(--p-paper-300);
	}

	.label {
		margin-bottom: var(--p-space-3);
		font-family: var(--font-heading);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.24em;
		text-transform: uppercase;
		color: var(--p-paper-300);
	}

	.nav ul {
		display: grid;
		gap: var(--p-space-2);
	}

	.nav a {
		font-size: var(--text-sm);
		text-decoration: none;
		color: var(--p-paper-100);
	}

	.nav a:hover {
		color: var(--color-accent-yellow);
	}

	.social ul {
		display: grid;
		gap: var(--p-space-2);
	}

	.social a {
		display: flex;
		align-items: baseline;
		gap: var(--p-space-2);
		text-decoration: none;
		font-size: var(--text-sm);
	}

	.social a:hover span:first-child {
		color: var(--color-accent-yellow);
	}

	.handle {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--p-ink-300);
	}

	.arrow {
		margin-left: auto;
		color: var(--p-ink-300);
		transition: transform var(--duration-base) var(--ease-bounce);
	}

	.social a:hover .arrow {
		transform: translate(2px, -2px);
		color: var(--color-accent-yellow);
	}

	.bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: var(--p-space-2);
		margin-top: clamp(2.5rem, 6vw, 4rem);
		padding-top: var(--p-space-4);
		border-top: 1px solid color-mix(in srgb, var(--p-paper-50) 20%, transparent);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--p-ink-300);
	}

	.built {
		letter-spacing: 0.04em;
	}

	@media (max-width: 48rem) {
		.inner {
			grid-template-columns: 1fr;
		}

		.bottom {
			flex-direction: column;
		}
	}
</style>
