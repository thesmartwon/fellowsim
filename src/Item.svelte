<script lang="ts">
	import type { Item, Roll } from "./items/base.ts";
	import {computePosition, flip} from "@floating-ui/dom";
	let { slot, item }: { slot: string, item?: Item } = $props();

	let hovering = $state(false);
	let tooltip: HTMLDivElement;

</script>
<button onpointermove={ev => {
	if (!item) return;
	hovering = true;

	computePosition(ev.target as HTMLElement, tooltip, {
		middleware: [flip()],
	}).then(({x, y}) => {
			tooltip.style.left = `${x}px`;
			tooltip.style.top = `${y}px`;
		});
}} onpointerleave={() => {hovering = false}}>
	{#if item}
		{slot.substring(0, 1)}{slot.substring(slot.length - 1)}
	{/if}
</button>
{#snippet roll(r?: Roll)}
	{#if r}
	<div class={`roll ${r.type}`}>
		{#if r.type === "stat"}
			<span>+{r.amount}</span> <span>{r.name}</span>
		{:else if r.type === "set"}
			<span>{r.type}:</span> <span>{r.name}</span>
		{:else if r.type === "gem"}
			<span>+100</span> <span>{r.name}</span>
		{/if}
	</div>
	{/if}
{/snippet}
<div class="tooltip" bind:this={tooltip} style:display={hovering ? null : "none"}>
	{#if item}
		<span>{item.name}</span>
		{#each item.white as w}
			<span style:color="white">{@render roll(w)}</span>
		{/each}
		{#each item.blue as w}
			<span style:color="blue">{@render roll(w)}</span>
		{/each}
		<span style:color="purple">{@render roll(item.slot1)}</span>
		<span style:color="purple">{@render roll(item.slot2)}</span>
		<span style:color="purple">{@render roll(item.slot3)}</span>
	{/if}
</div>
<style>
button {
	width: 32px;
	height: 32px;
	text-align: center;
	justify-content: center;
	border: 2px solid gray;
	background: transparent;
	cursor: pointer;
	color: white;
}
.tooltip {
	width: max-content;
	position: absolute;
	top: 0;
	left: 0;
	background: gray;
}
</style>
