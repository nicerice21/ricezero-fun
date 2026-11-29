<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { navItems } from '#lib/data/profile.js';
	import HandLine from './HandLine.svelte';

	let open = $state(false);
	const pathname = $derived(page.url.pathname);

	function isActive(href: string): boolean {
		return href === '/' ? pathname === '/' : pathname.startsWith(href);
	}

	// ページ遷移したらモバイルメニューを閉じる
	$effect(() => {
		if (pathname) open = false;
	});

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') open = false;
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<header class="header">
	<div class="container bar">
		<a class="logo" href={resolve('/')}>
			<span class="mark" aria-hidden="true">R</span>
			<span class="wordmark">
				<span class="name">RiceZero</span>
				<span class="sub">Portfolio</span>
			</span>
		</a>

		<button
			class="menu"
			type="button"
			aria-expanded={open}
			aria-controls="site-nav"
			onclick={() => (open = !open)}
		>
			<span class="lines" class:open aria-hidden="true"></span>
			<span class="sr-only">{open ? 'メニューを閉じる' : 'メニューを開く'}</span>
		</button>

		<nav id="site-nav" class="nav" class:open aria-label="メインナビゲーション">
			<ul>
				{#each navItems as item (item.href)}
					<li>
						<a
							href={resolve(item.href)}
							class="nav-link"
							class:active={isActive(item.href)}
							aria-current={isActive(item.href) ? 'page' : undefined}
							onclick={() => (open = false)}
						>
							<span class="jp">{item.label}</span>
							<span class="en" aria-hidden="true">{item.en}</span>
						</a>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
	<div class="rule"><HandLine color="var(--color-accent)" strokeWidth={2} /></div>
</header>

<style>
	.header {
		position: sticky;
		top: 0;
		z-index: 50;
		background: color-mix(in srgb, var(--color-bg) 92%, transparent);
		backdrop-filter: blur(8px);
	}

	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--p-space-5);
		min-height: var(--header-height);
	}

	.logo {
		display: inline-flex;
		align-items: center;
		gap: var(--p-space-3);
		text-decoration: none;
	}

	.mark {
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		background: var(--color-accent);
		color: var(--color-text-inverse);
		font-family: var(--font-heading);
		font-size: 1.35rem;
		font-weight: 800;
		border: 2px solid var(--color-border-strong);
		border-radius: 8px 10px 7px 11px;
		transform: rotate(-6deg);
		box-shadow: var(--shadow-hard-sm);
		transition: transform var(--duration-base) var(--ease-bounce);
	}

	.logo:hover .mark {
		transform: rotate(4deg) scale(1.06);
	}

	.wordmark {
		display: grid;
		line-height: 1;
	}

	.name {
		font-family: var(--font-heading);
		font-size: 1.15rem;
		font-weight: 800;
		letter-spacing: 0.02em;
	}

	.sub {
		margin-top: 0.25rem;
		font-family: var(--font-heading);
		font-size: 0.6rem;
		font-weight: 700;
		letter-spacing: 0.3em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	.menu {
		display: none;
		width: 2.75rem;
		height: 2.75rem;
		padding: 0;
		background: var(--color-surface);
		border: 2px solid var(--color-border-strong);
		border-radius: var(--p-radius-pill);
		box-shadow: var(--shadow-hard-sm);
	}

	.lines,
	.lines::before,
	.lines::after {
		display: block;
		width: 1.1rem;
		height: 2px;
		margin-inline: auto;
		background: var(--color-text);
		transition: transform var(--duration-base) var(--ease-bounce);
	}

	.lines {
		position: relative;
	}

	.lines::before,
	.lines::after {
		content: '';
		position: absolute;
		left: 0;
	}

	.lines::before {
		top: -6px;
	}

	.lines::after {
		top: 6px;
	}

	.lines.open {
		background: transparent;
	}

	.lines.open::before {
		transform: translateY(6px) rotate(45deg);
	}

	.lines.open::after {
		transform: translateY(-6px) rotate(-45deg);
	}

	.nav ul {
		display: flex;
		align-items: center;
		gap: clamp(0.75rem, 2.5vw, 2rem);
	}

	.nav-link {
		display: grid;
		gap: 0.1rem;
		padding-block: 0.25rem;
		text-decoration: none;
		position: relative;
	}

	.jp {
		font-family: var(--font-heading);
		font-size: var(--text-sm);
		font-weight: 700;
		letter-spacing: 0.06em;
	}

	.en {
		font-family: var(--font-heading);
		font-size: 0.6rem;
		font-weight: 700;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--color-text-subtle);
	}

	.nav-link::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: -0.35rem;
		height: 3px;
		background: var(--color-accent);
		border-radius: 4px 2px 5px 3px;
		transform: scaleX(0) rotate(-1deg);
		transform-origin: left;
		transition: transform var(--duration-base) var(--ease-bounce);
	}

	.nav-link:hover::after,
	.nav-link.active::after {
		transform: scaleX(1) rotate(-1deg);
	}

	.nav-link:hover .jp,
	.nav-link.active .jp {
		color: var(--color-accent-strong);
	}

	.rule {
		position: absolute;
		inset-inline: 0;
		bottom: -4px;
		opacity: 0.45;
	}

	@media (max-width: 48rem) {
		.menu {
			display: block;
		}

		.nav {
			position: absolute;
			top: 100%;
			inset-inline: 0;
			display: none;
			padding: var(--p-space-4) var(--layout-gutter) var(--p-space-6);
			background: var(--color-surface);
			border-bottom: 2px solid var(--color-border-strong);
			box-shadow: 0 12px 24px color-mix(in srgb, var(--p-ink-900) 14%, transparent);
		}

		.nav.open {
			display: block;
			animation: rise-in var(--duration-base) ease-out;
		}

		.nav ul {
			display: grid;
			gap: 0;
		}

		.nav li + li {
			border-top: var(--hairline);
		}

		.nav-link {
			display: flex;
			align-items: baseline;
			justify-content: space-between;
			gap: var(--p-space-4);
			padding-block: var(--p-space-3);
		}

		.jp {
			font-size: var(--text-lg);
		}

		.en {
			font-size: var(--text-xs);
		}

		.nav-link::after {
			display: none;
		}
	}
</style>
