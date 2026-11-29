<script lang="ts">
	import type { Snippet } from 'svelte';
	import '../app.css';
	import Footer from '#lib/components/Footer.svelte';
	import Header from '#lib/components/Header.svelte';

	let { children }: { children: Snippet } = $props();
</script>

<a class="skip-link" href="#main">本文へスキップ</a>

<Header />

<main id="main">
	{@render children()}
</main>

<Footer />
