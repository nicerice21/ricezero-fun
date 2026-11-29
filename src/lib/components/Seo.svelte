<script lang="ts">
	import { page } from '$app/state';
	import { profile, site, snsLinks } from '#lib/data/profile.js';

	interface Props {
		/** ページ固有のタイトル。省略時はサイトタイトル */
		title?: string;
		description?: string;
		/** 正規URLのパス（既定: 現在のパス） */
		path?: string;
		/** OGP 画像（絶対URLまたはサイト内パス） */
		image?: string;
		type?: 'website' | 'article';
		noindex?: boolean;
		/** トップページのみ Person の構造化データを出す */
		person?: boolean;
	}

	let {
		title,
		description = site.description,
		path,
		image,
		type = 'website',
		noindex = false,
		person = false
	}: Props = $props();

	const fullTitle = $derived(title ? `${title} – ${site.name}` : site.title);
	const pathname = $derived(path ?? page.url.pathname);
	const canonical = $derived(new URL(pathname, site.url).href);
	const ogImage = $derived(new URL(image ?? site.ogImage, site.url).href);

	const personJsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: profile.name,
			url: site.url,
			jobTitle: profile.role,
			description: site.description,
			email: profile.email,
			sameAs: snsLinks.map((link) => link.url),
			knowsAbout: [
				'Artificial Intelligence',
				'Natural Language Processing',
				'Web Development',
				'Electronics'
			]
		})
	);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{/if}

	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content={site.locale} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={ogImage} />
	{#if !image}
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta property="og:image:alt" content={`${site.name} – ${profile.tagline}`} />
	{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content="@ricezero21" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />

	{#if person}
		<!-- JSON.stringify 由来の固定データのみ。ユーザー入力は含まない -->
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html `<script type="application/ld+json">${personJsonLd.replace(/</g, '\\u003c')}</script>`}
	{/if}
</svelte:head>
