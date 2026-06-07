import type { Stats } from "../units/stats.ts";
import type { Unit } from "../units/base.ts";

export type Roll =
{ type: "set", name: string }
| { type: "stat", name: keyof Stats, amount: number }
| { type: "gem", name: Unit["gems"], amount: number }
;

export type Item = {
	name: string;
	socketed: boolean;
	white: Roll[];
	blue: Roll[];
	slot1?: Roll;
	slot2?: Roll;
	slot3?: Roll;
};
