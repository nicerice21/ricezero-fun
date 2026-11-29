<script lang="ts">
	import { resolve } from '$app/paths';
	import BlogList from '#lib/components/BlogList.svelte';
	import ContributionGraph from '#lib/components/ContributionGraph.svelte';
	import HandLine from '#lib/components/HandLine.svelte';
	import Marquee from '#lib/components/Marquee.svelte';
	import SectionHeading from '#lib/components/SectionHeading.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import SnsLinks from '#lib/components/SnsLinks.svelte';
	import Timeline from '#lib/components/Timeline.svelte';
	import WorkRow from '#lib/components/WorkRow.svelte';
	import { recentCareerEntries } from '#lib/data/career.js';
	import { axes, profile, skillGroups, snsLinks } from '#lib/data/profile.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Seo person />

<!-- ==================================================================
     Hero
     ================================================================== -->
<section class="hero">
	<div class="container hero-inner">
		<div class="copy">
			<p class="eyebrow">Student Engineer / Portfolio</p>
			<h1 class="title">
				<span class="hi">Hi, I'm</span>
				<span class="name">RiceZero</span>
			</h1>
			<p class="tagline">「{profile.tagline}」</p>
			<p class="lead">
				Python が好きな学生エンジニア。<br />
				AI・自然言語処理・電子工作で、ガラクタをつくっています。
			</p>
			<div class="actions">
				<a class="btn squish" href={resolve('/works')}>
					作品を見る <span class="btn__arrow" aria-hidden="true">→</span>
				</a>
				<a class="btn btn--ghost squish" href={resolve('/contact')}>コンタクト</a>
			</div>
			<ul class="quick" aria-label="SNS リンク">
				{#each snsLinks.slice(0, 3) as link (link.id)}
					<li>
						<a href={link.url} target="_blank" rel="external noopener noreferrer">{link.label} ↗</a>
					</li>
				{/each}
			</ul>
		</div>

		<div class="visual">
			<span class="blob" aria-hidden="true"></span>
			<img
				class="avatar"
				src={profile.avatar}
				alt="RiceZero のアイコン。ごはん茶碗のキャラクター"
				width="400"
				height="400"
				decoding="async"
			/>
			<span class="sfx" aria-hidden="true">ドン!</span>
			<span class="stamp" aria-hidden="true">
				<span>PORT<br />FOLIO</span>
				<span class="stamp-star">✳</span>
			</span>
		</div>
	</div>

	<div class="container scroll-hint" aria-hidden="true">
		<span>Scroll</span>
		<div class="scroll-line"><HandLine /></div>
	</div>

	<Marquee />
</section>

<!-- ==================================================================
     About
     ================================================================== -->
<section class="section about" aria-labelledby="about-heading">
	<div class="container about-grid">
		<div class="about-main">
			<SectionHeading id="about-heading" index="01" en="About" title="つくって、たしかめる。" />
			<div class="about-text">
				<p>{profile.description}</p>
				<p>
					うまくいかない理由を観察して、手を動かして、また試す。その往復そのものが面白いと思っています。
					まずは動くものを、次に心地よいものを。
				</p>
			</div>
			<ul class="facts">
				{#each profile.affiliations as fact (fact)}
					<li>{fact}</li>
				{/each}
				<li>Python / TypeScript</li>
			</ul>
			<a class="more-link" href={resolve('/career')}>
				経歴をくわしく見る <span aria-hidden="true">→</span>
			</a>
		</div>

		<div class="skills" aria-label="スキル">
			{#each skillGroups as group (group.label)}
				<div class="skill-group">
					<p class="skill-label">{group.label}</p>
					<ul>
						{#each group.items as item (item)}
							<li>{item}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
	<p class="vertical-label side-label" aria-hidden="true">OMOSHIROI WO KATACHI NI</p>
</section>

<!-- ==================================================================
     Axes
     ================================================================== -->
<section class="section axes-section" aria-labelledby="axes-heading">
	<div class="container">
		<SectionHeading
			id="axes-heading"
			index="02"
			en="What I Make"
			title="3つの「つくる」"
			description="データ・AI、Web、電子工作。領域は分かれていても、根っこは同じものづくりです。"
		/>

		<ol class="axes">
			{#each axes as axis (axis.id)}
				<li class="axis" style:--axis={axis.color}>
					<span class="axis-index" aria-hidden="true">{axis.index}</span>
					<div class="axis-body">
						<p class="axis-label">{axis.label}</p>
						<h3>{axis.title}</h3>
						<p class="axis-desc">{axis.description}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- ==================================================================
     Works
     ================================================================== -->
<section class="section" aria-labelledby="works-heading">
	<div class="container">
		<div class="section-head-row">
			<SectionHeading
				id="works-heading"
				index="03"
				en="Selected Works"
				title="これまでに作ったもの"
			/>
			<a class="more-link" href={resolve('/works')}>
				すべての作品 <span aria-hidden="true">→</span>
			</a>
		</div>

		<div class="works">
			{#each data.works as work, index (work.slug)}
				<WorkRow {work} {index} />
			{/each}
		</div>
	</div>
</section>

<!-- ==================================================================
     Blog
     ================================================================== -->
<section class="section" aria-labelledby="blog-heading">
	<div class="container">
		<div class="section-head-row">
			<SectionHeading
				id="blog-heading"
				index="04"
				en="Journal"
				title="書いたもの"
				description="Qiita・Note・はてなブログの最新記事と活動記録を、新しい順にまとめています。"
			/>
			<a class="more-link" href={resolve('/blog')}>
				すべての記事 <span aria-hidden="true">→</span>
			</a>
		</div>

		<BlogList posts={data.posts} limit={4} />
	</div>
</section>

<!-- ==================================================================
     Career
     ================================================================== -->
<section class="section career" aria-labelledby="career-heading">
	<div class="container">
		<div class="section-head-row">
			<SectionHeading id="career-heading" index="05" en="Career" title="これまでの歩み" />
			<a class="more-link" href={resolve('/career')}>
				経歴をすべて見る <span aria-hidden="true">→</span>
			</a>
		</div>
		<Timeline entries={recentCareerEntries} compact />
	</div>
</section>

<!-- ==================================================================
     GitHub
     ================================================================== -->
<section class="section github" aria-labelledby="github-heading">
	<div class="container github-grid">
		<div>
			<SectionHeading
				id="github-heading"
				index="06"
				en="GitHub"
				title="日々のコミット"
				description="小さくても、毎日なにかを動かす。直近1年のコントリビューションです。"
			/>
			<p class="github-note">
				個人開発のリポジトリは
				<a
					class="link-underlined"
					href="https://github.com/nicerice21"
					target="_blank"
					rel="external noopener noreferrer"
				>
					GitHub
				</a>
				で公開しています。
			</p>
		</div>
		<div class="github-graph">
			<ContributionGraph calendar={data.contributions} username={profile.githubUsername} />
		</div>
	</div>
</section>

<!-- ==================================================================
     Contact
     ================================================================== -->
<section class="contact-band" aria-labelledby="contact-heading">
	<div class="container band-inner">
		<div>
			<p class="eyebrow">07 / Contact</p>
			<h2 id="contact-heading">話しましょう。</h2>
			<p class="band-lead">
				新しい作品の相談、研究の話、はたまた「それ面白いね」だけでも。<br />
				フォームは置いていません。メールか SNS からどうぞ。
			</p>
		</div>
		<div class="band-actions">
			<a class="btn squish" href={`mailto:${profile.email}`}>
				メールを送る <span class="btn__arrow" aria-hidden="true">→</span>
			</a>
			<a class="btn btn--ghost squish" href={resolve('/contact')}>コンタクトページへ</a>
		</div>
	</div>
	<div class="container">
		<SnsLinks />
	</div>
</section>

<style>
	/* ---------------------------------------------------------------- Hero */
	.hero {
		position: relative;
		padding-top: clamp(2.5rem, 6vw, 5rem);
		overflow: hidden;
	}

	.hero-inner {
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
		align-items: center;
		gap: clamp(2rem, 5vw, 5rem);
		padding-bottom: clamp(2.5rem, 5vw, 4rem);
	}

	.copy > * {
		animation: rise-in 700ms var(--ease-bounce) both;
	}

	.copy > *:nth-child(2) {
		animation-delay: 60ms;
	}
	.copy > *:nth-child(3) {
		animation-delay: 120ms;
	}
	.copy > *:nth-child(4) {
		animation-delay: 180ms;
	}
	.copy > *:nth-child(5) {
		animation-delay: 240ms;
	}
	.copy > *:nth-child(6) {
		animation-delay: 300ms;
	}

	.title {
		margin-top: var(--p-space-2);
	}

	.hi {
		display: block;
		font-family: var(--font-heading);
		font-size: clamp(1rem, 1.5vw, 1.3rem);
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	.name {
		display: block;
		margin-top: -0.1em;
		font-size: var(--text-hero);
		font-weight: 800;
		line-height: 0.92;
		letter-spacing: -0.035em;
	}

	.name::after {
		content: '.';
		color: var(--color-accent);
	}

	.tagline {
		display: inline-block;
		margin-top: var(--p-space-4);
		padding: 0.15em 0.5em;
		background: var(--color-accent-yellow);
		font-family: var(--font-heading);
		font-size: var(--text-xl);
		font-weight: 800;
		letter-spacing: 0.04em;
		transform: rotate(-1.6deg);
		box-shadow: var(--shadow-hard-sm);
	}

	.lead {
		max-width: 34rem;
		margin-top: var(--p-space-5);
		font-size: var(--text-lg);
		line-height: 1.95;
		color: var(--color-text);
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--p-space-3);
		margin-top: var(--p-space-5);
	}

	.quick {
		display: flex;
		flex-wrap: wrap;
		gap: var(--p-space-4);
		margin-top: var(--p-space-5);
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 700;
		letter-spacing: 0.08em;
	}

	.quick a {
		text-decoration: none;
		color: var(--color-text-muted);
	}

	.quick a:hover {
		color: var(--color-accent-strong);
	}

	.visual {
		position: relative;
		justify-self: end;
		width: min(100%, 30rem);
		aspect-ratio: 1;
	}

	.blob {
		position: absolute;
		inset: 4%;
		background: var(--color-accent-yellow);
		border-radius: 46% 54% 58% 42% / 44% 40% 60% 56%;
		transform: rotate(-6deg);
		border: 2px solid var(--color-border-strong);
	}

	.avatar {
		position: relative;
		width: 88%;
		height: auto;
		margin: 6% auto 0;
		animation: bob 7s ease-in-out infinite alternate;
	}

	.sfx {
		position: absolute;
		top: 4%;
		left: -2%;
		font-family: var(--font-heading);
		font-size: clamp(2rem, 5vw, 3.4rem);
		font-weight: 800;
		line-height: 1;
		color: var(--color-accent-pink);
		-webkit-text-stroke: 2px var(--color-border-strong);
		transform: rotate(-12deg);
		animation: stamp-in 800ms 300ms var(--ease-bounce) both;
		white-space: nowrap;
	}

	.stamp {
		position: absolute;
		right: 0;
		bottom: 4%;
		display: grid;
		place-items: center;
		width: clamp(4.5rem, 9vw, 6.5rem);
		aspect-ratio: 1;
		background: var(--color-surface);
		border: 2px solid var(--color-border-strong);
		border-radius: 50%;
		box-shadow: var(--shadow-hard-sm);
		font-family: var(--font-heading);
		font-size: clamp(0.6rem, 1vw, 0.75rem);
		font-weight: 800;
		letter-spacing: 0.12em;
		line-height: 1.25;
		text-align: center;
		transform: rotate(8deg);
		animation: stamp-in 900ms 500ms var(--ease-bounce) both;
	}

	.stamp-star {
		color: var(--color-accent);
		font-size: 0.9em;
	}

	.scroll-hint {
		display: flex;
		align-items: center;
		gap: var(--p-space-3);
		padding-bottom: var(--p-space-4);
		font-family: var(--font-heading);
		font-size: 0.62rem;
		font-weight: 700;
		letter-spacing: 0.28em;
		text-transform: uppercase;
		color: var(--color-text-subtle);
	}

	.scroll-line {
		width: 6rem;
	}

	@keyframes bob {
		from {
			transform: translateY(0);
		}
		to {
			transform: translateY(-10px);
		}
	}

	/* --------------------------------------------------------------- About */
	.about {
		position: relative;
		border-top: 2px solid var(--color-border-strong);
	}

	.about-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 5rem);
	}

	.about-text {
		display: grid;
		gap: var(--p-space-4);
		max-width: 40rem;
		font-size: var(--text-base);
	}

	.facts {
		display: flex;
		flex-wrap: wrap;
		gap: var(--p-space-2);
		margin-top: var(--p-space-5);
	}

	.facts li {
		padding: 0.25rem 0.7rem;
		background: var(--color-surface);
		border: 1px solid var(--color-border-strong);
		border-radius: var(--p-radius-pill);
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 700;
	}

	.more-link {
		display: inline-block;
		margin-top: var(--p-space-4);
		font-family: var(--font-heading);
		font-size: var(--text-sm);
		font-weight: 700;
		letter-spacing: 0.04em;
		white-space: nowrap;
	}

	.more-link span {
		display: inline-block;
		transition: transform var(--duration-base) var(--ease-bounce);
	}

	.more-link:hover span {
		transform: translateX(4px);
	}

	.skills {
		display: grid;
		gap: var(--p-space-4);
		align-content: start;
		padding-top: var(--p-space-4);
	}

	.skill-group {
		display: grid;
		grid-template-columns: 5.5rem minmax(0, 1fr);
		gap: var(--p-space-3);
		padding-bottom: var(--p-space-4);
		border-bottom: var(--hairline);
	}

	.skill-label {
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 700;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	.skill-group ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem 0.9rem;
		font-family: var(--font-mono);
		font-size: var(--text-sm);
	}

	.side-label {
		position: absolute;
		right: max(0.5rem, calc((100vw - var(--layout-width)) / 2 - 2.5rem));
		top: 50%;
		transform: translateY(-50%);
		font-size: 0.6rem;
		color: var(--color-text-subtle);
		opacity: 0.7;
	}

	/* --------------------------------------------------------------- Axes */
	.axes-section {
		background: color-mix(in srgb, var(--color-surface) 65%, transparent);
		border-block: var(--hairline);
	}

	.axes {
		border-top: 2px solid var(--color-border-strong);
	}

	.axis {
		display: grid;
		grid-template-columns: clamp(3.5rem, 8vw, 6rem) minmax(0, 1fr);
		gap: clamp(1rem, 3vw, 2.5rem);
		align-items: start;
		padding-block: clamp(1.5rem, 3.5vw, 2.5rem);
		border-bottom: var(--hairline);
		position: relative;
	}

	.axis::before {
		content: '';
		position: absolute;
		inset: 0.4rem -1rem;
		background: var(--axis);
		opacity: 0;
		transform: scaleX(0.96);
		transition: opacity var(--duration-base) ease;
		z-index: -1;
		border-radius: var(--p-radius-md);
	}

	.axis:hover::before {
		opacity: 0.08;
	}

	.axis-index {
		font-family: var(--font-heading);
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 800;
		line-height: 1;
		color: var(--axis);
		opacity: 0.9;
	}

	.axis-label {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.18em;
		color: var(--color-text-muted);
	}

	.axis h3 {
		margin-top: 0.2rem;
		font-size: var(--text-xl);
	}

	.axis-desc {
		max-width: 44rem;
		margin-top: var(--p-space-2);
		font-size: var(--text-sm);
		color: var(--color-text-muted);
	}

	/* -------------------------------------------------------- Section rows */
	.section-head-row {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--p-space-4);
	}

	.works {
		border-bottom: 0;
	}

	/* ------------------------------------------------------------- Career */
	.career {
		background: color-mix(in srgb, var(--color-surface) 55%, transparent);
		border-block: var(--hairline);
	}

	/* ------------------------------------------------------------- GitHub */
	.github-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		align-items: center;
		gap: clamp(2rem, 5vw, 4rem);
	}

	.github-graph {
		min-width: 0;
	}

	.github-note {
		max-width: 30rem;
		font-size: var(--text-sm);
		color: var(--color-text-muted);
	}

	/* ------------------------------------------------------------ Contact */
	.contact-band {
		padding-block: clamp(3.5rem, 9vw, 6rem);
		background: var(--color-accent-yellow);
		border-top: 2px solid var(--color-border-strong);
	}

	.band-inner {
		display: grid;
		grid-template-columns: minmax(0, 1.4fr) auto;
		align-items: end;
		gap: var(--p-space-5);
		padding-bottom: clamp(2rem, 4vw, 3rem);
	}

	.band-inner .eyebrow {
		color: var(--color-text);
	}

	.band-inner .eyebrow::before {
		background: var(--color-text);
	}

	.contact-band h2 {
		font-size: clamp(2.4rem, 7vw, 5rem);
		letter-spacing: -0.02em;
	}

	.band-lead {
		margin-top: var(--p-space-3);
		font-size: var(--text-sm);
	}

	.band-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--p-space-3);
	}

	.contact-band :global(.links a) {
		background: color-mix(in srgb, var(--color-surface) 85%, transparent);
	}

	/* ----------------------------------------------------------- Responsive */
	@media (max-width: 56rem) {
		.hero-inner {
			grid-template-columns: 1fr;
		}

		.visual {
			justify-self: center;
			width: min(100%, 22rem);
			order: -1;
			margin-top: var(--p-space-4);
		}

		.about-grid,
		.github-grid {
			grid-template-columns: minmax(0, 1fr);
		}

		.side-label {
			display: none;
		}

		.band-inner {
			grid-template-columns: 1fr;
			align-items: start;
		}
	}

	@media (max-width: 40rem) {
		.section-head-row {
			flex-direction: column;
			align-items: flex-start;
		}

		.skill-group {
			grid-template-columns: 1fr;
			gap: var(--p-space-1);
		}

		.axis {
			grid-template-columns: 2.5rem minmax(0, 1fr);
		}
	}
</style>
