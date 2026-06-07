import { Unit } from "./base.ts";

export const talents = {
};

export default class Elarion extends Unit {
	constructor() {
		super(
			"Elarion",
			{
			hp: 6598,
			stamScalar: 48.851,
			dodge: 0.05,
		});
	}
};
