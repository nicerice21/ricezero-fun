<script lang="ts">
	import type { ContributionCalendar } from '#lib/types.js';
	import { formatDate } from '#lib/utils/date.js';

	interface Props {
		calendar: ContributionCalendar | null;
		username: string;
	}

	let { calendar, username }: Props = $props();

	const profileUrl = $derived(`https://github.com/${username}`);

	interface Cell {
		key: string;
		date: string;
		count: number;
		level: number;
	}

	const cells = $derived.by<Cell[]>(() => {
		if (!calendar) return [];

		const days = calendar.days;
		if (days.length === 0) return [];

		const first = new Date(`${days[0].date}T00:00:00Z`);
		const leading = first.getUTCDay();
		const result: Cell[] = [];

		for (let i = 0; i < leading; i++) {
			result.push({ key: `blank-${i}`, date: '', count: 0, level: -1 });
		}

		for (const day of days) {
			result.push({ key: day.date, date: day.date, count: day.count, level: day.level });
		}

		return result;
	});

	const total = $derived(calendar?.total ?? 0);
	const range = $derived(
		calendar && calendar.days.length > 0
			? `${formatDate(calendar.days[0].date)} – ${formatDate(calendar.days[calendar.days.length - 1].date)}`
			: ''
	);
</script>

<figure class="graph">
	{#if calendar}
		<div
			class="grid"
			role="img"
			aria-label={`GitHub の直近1年のコントリビューション。合計 ${total} 回。`}
		>
			{#each cells as cell (cell.key)}
				{#if cell.level < 0}
					<span class="cell blank" aria-hidden="true"></span>
				{:else}
					<span
						class="cell"
						class:level-1={cell.level === 1}
						class:level-2={cell.level === 2}
						class:level-3={cell.level === 3}
						class:level-4={cell.level === 4}
						title={`${cell.date}: ${cell.count} contributions`}
					></span>
				{/if}
			{/each}
		</div>

		<figcaption class="caption">
			<span class="total"><strong>{total}</strong> contributions / last year</span>
			<span class="range">{range}</span>
			<span class="swipe" aria-hidden="true">← 横にスクロール →</span>
			<span class="legend" aria-hidden="true">
				Less
				<span class="cell level-0"></span>
				<span class="cell level-1"></span>
				<span class="cell level-2"></span>
				<span class="cell level-3"></span>
				<span class="cell level-4"></span>
				More
			</span>
		</figcaption>

		<a class="more" href={profileUrl} target="_blank" rel="external noopener noreferrer">
			@{username} の GitHub プロフィールへ ↗
		</a>
	{:else}
		<div class="fallback">
			<p>コントリビューション グラフを読み込めませんでした。</p>
			<a class="more" href={profileUrl} target="_blank" rel="external noopener noreferrer">
				GitHub で活動を見る ↗
			</a>
		</div>
	{/if}
</figure>

<style>
	.graph {
		margin: 0;
		min-width: 0;
	}

	.grid {
		display: grid;
		grid-template-rows: repeat(7, 1fr);
		grid-auto-flow: column;
		grid-auto-columns: 1fr;
		gap: 3px;
		padding: var(--p-space-4);
		background: var(--color-surface);
		border: 2px solid var(--color-border-strong);
		border-radius: var(--p-radius-md);
		box-shadow: var(--shadow-hard-sm);
		overflow-x: auto;
		min-width: 0;
	}

	.cell {
		display: block;
		width: 100%;
		aspect-ratio: 1;
		min-width: 6px;
		border-radius: 2px;
		background: color-mix(in srgb, var(--p-ink-900) 8%, transparent);
	}

	.cell.level-0 {
		background: color-mix(in srgb, var(--p-ink-900) 8%, transparent);
	}

	.cell.level-1 {
		background: color-mix(in srgb, var(--color-accent-green) 28%, var(--p-paper-100));
	}

	.cell.level-2 {
		background: color-mix(in srgb, var(--color-accent-green) 50%, var(--p-paper-100));
	}

	.cell.level-3 {
		background: color-mix(in srgb, var(--color-accent-green) 75%, var(--p-paper-100));
	}

	.cell.level-4 {
		background: var(--color-accent-green);
	}

	.blank {
		background: transparent;
	}

	.caption {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--p-space-3);
		margin-top: var(--p-space-3);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--color-text-muted);
	}

	.total strong {
		font-family: var(--font-heading);
		font-size: var(--text-lg);
		color: var(--color-accent-green);
	}

	.range {
		font-family: var(--font-mono);
		font-size: 0.65rem;
		color: var(--color-text-subtle);
	}

	.swipe {
		display: none;
		font-family: var(--font-heading);
		font-size: 0.6rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		color: var(--color-text-subtle);
	}

	@media (max-width: 40rem) {
		.swipe {
			display: inline;
		}
	}

	.legend {
		display: inline-flex;
		align-items: center;
		gap: 4px;
	}

	.legend .cell {
		width: 10px;
		min-width: 10px;
	}

	.more {
		display: inline-block;
		margin-top: var(--p-space-3);
		font-family: var(--font-heading);
		font-size: var(--text-xs);
		font-weight: 700;
		letter-spacing: 0.06em;
		color: var(--color-text-muted);
		text-decoration: none;
	}

	.more:hover {
		color: var(--color-accent-strong);
	}

	.fallback {
		padding: var(--p-space-5);
		border: 2px dashed var(--color-border);
		border-radius: var(--p-radius-md);
		color: var(--color-text-muted);
	}
</style>
