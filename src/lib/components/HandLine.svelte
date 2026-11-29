<script lang="ts">
	interface Props {
		class?: string;
		color?: string;
		strokeWidth?: number;
	}

	let { class: className = '', color = 'currentColor', strokeWidth = 2 }: Props = $props();
</script>

<svg
	class="hand-line {className}"
	viewBox="0 0 320 12"
	preserveAspectRatio="none"
	aria-hidden="true"
	focusable="false"
>
	<path
		d="M2 8.4c30-3.6 60 1.1 90-1.5 30-2.6 60 2.2 90-0.9 30-3.1 60 1.6 90-1.8 15-1.7 30-1.4 46 0.8"
		fill="none"
		stroke={color}
		stroke-width={strokeWidth}
		stroke-linecap="round"
		vector-effect="non-scaling-stroke"
	/>
</svg>

<style>
	.hand-line {
		display: block;
		width: 100%;
		height: 10px;
		overflow: visible;
	}
</style>
