<script lang="ts">
  import Header from "./Header.svelte";
	import Unit from "./Unit.svelte";
	import Elarion from "./units/elarion.ts";

	let unit = $state(new Elarion());
	unit.items.back = {
		name: "Patchwork Rat Fur Cape",
		white: [
			{ type: "stat", name: "armor", amount: 30},
			{ type: "stat", name: "stamina", amount: 13},
			{ type: "stat", name: "primary", amount: 8},
			{ type: "stat", name: "spirit", amount: 10},
		],
		blue: [
			{ type: "stat", name: "expertise", amount: 8},
			{ type: "stat", name: "spirit", amount: 8},
		],
		slot1: { type: "stat", name: "stamina", amount: 5 },
		slot2: { type: "gem", name: "sapphire", amount: 100 },
	};
</script>

<div>
	<Header />
	<main>
		<Unit {unit} />
	</main>
</div>

<style>
div {
}
</style>
