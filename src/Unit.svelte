<script lang="ts">
import Tabs from "./Tabs.svelte";
import Item from "./Item.svelte";
import type { Unit } from "./units/base.ts";

let { unit }: { unit: Unit } = $props();
</script>

{#snippet gearAndStats()}
	<section class="gear">
		<h2>{unit.name}</h2>
		{#each Object.entries(unit.items) as [k, v]}
			<Item slot={k} item={v} />
		{/each}
	</section>
	<section class="stats">
		<h2>base stats</h2>
		{#each Object.entries(unit.base) as [k, v]}
			<span>{k}</span>
			<span>{v}</span>
		{/each}
	</section>
{/snippet}

<Tabs
	items={[
		{ label: "Gear", component: gearAndStats }
	]}
/>
<style>
.gear, .stats {
	display: grid;
	grid-template-columns: auto auto;
	grid-template-rows: repeat(8, auto);
	grid-auto-flow: column;
	> h2 {
		grid-column: 1 / span 2;
	}
}
.stats {
	grid-auto-flow: row;
}
</style>
