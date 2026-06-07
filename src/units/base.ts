import type { Item } from "../items/base.ts";
import type { Stats } from "./stats.ts";

type Base = Stats & { hp: number, stamScalar: number; };

export const defaultBase: Base = {
	hp: 1000,
	stamina: 100,
	stamScalar: 10,

	primary: 100,

	crit: 0,
	expertise: 0,
	haste: 0,
	spirit: 0,

	armor: 0,
	dodge: 0,
	block: 0,
	parry: 0,

	movement: 1,
};

type Slot = "head" | "shoulders" | "back" | "chest" | "hands" | "legs" | "feet" | "necklace" | "wrists" | "ring1" | "ring2" | "relic1" | "relic2" | "weapon";

export abstract class Unit implements Stats {
	name: string;
	base: Base = { ...defaultBase };

	stamina!: number;
	primary!: number;
	armor!: number;
	dodge!: number;
	block!: number;
	parry!: number;
	movement!: number;
	crit!: number;
	expertise!: number;
	haste!: number;
	spirit!: number;

	items: {
		[k in Slot]: Item | undefined
	} = {
		"head": undefined,
		"shoulders": undefined,
		"back": undefined,
		"chest": undefined,
		"hands": undefined,
		"legs": undefined,
		"feet": undefined,
		"necklace": undefined,
		"wrists": undefined,
		"ring1": undefined,
		"ring2": undefined,
		"relic1": undefined,
		"relic2": undefined,
		"weapon": undefined,
	};
	sets = {
		deathsGrasp: 0,
		tuzGrace: 0,
		drakheim: 0,
		darkProphecy: 0,
	};
	talents = new Set<string>();
	majors = {
		vog: 0,
		aura: 0,
		emerad: 0,
		martial: 0,
		brave: 0,
	};
	heroics = {
		huntersFocus: 0,
		navigatorsIntuition: 0,
		patientSoul: 0,
		willfulMomentum: 0,
		inspiredAllegiance: 0,
	};
	blessings = {
		intrepid: 0,
		monarch: 0,
	};
	defensives = {
		divine: 0,
		stalwart: 0,
		latent: 0,
	};
	gems = {
		ruby: 0,
		amethyst: 0,
		topaz: 0,
		emerald: 0,
		sapphire: 0,
		diamond: 0,
	};

	constructor(name: string, base: Partial<Base>) {
		this.name = name;
		this.base = { ...defaultBase, ...base };
		Object.assign(this, base);
	}

	get maxHealth(): number {
		return this.base.hp + this.stamina * this.base.stamScalar;
	}
}

