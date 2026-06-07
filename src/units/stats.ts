export type Defensive = {
	armor: number;
	dodge: number;
	block: number;
	parry: number;
};
export type Primary = {
	stamina: number;
	/* strength, agility, or intellect */
	primary: number;
};
export type Secondary = {
	crit: number;
	expertise: number;
	haste: number;
	spirit: number;
};
export type Utility = {
	movement: number;
};
export type Stats = Defensive & Primary & Secondary & Utility;

// 830 -> 14.40
// 932 -> 16.00
// 1119 -> 18.7
// 1219 -> 20.17
// 1680 -> 28.83
export function diminishingReturn(secondary: number) {
	const base = 0.017;
	const tiers = [
		[0, 1],
		[Math.ceil(10 / base), 0.95],
		[Math.ceil(15 / base), 0.95 * 0.9],
		[Math.ceil(20 / base), 0.95 * 0.9 * 0.85],
		[Math.ceil(25 / base), 0.95 * 0.9 * 0.85 * 0.8],
	];

	let res = 0;
	for (let i = 0; i < tiers.length; i++) {
		const nInTier =
			Math.min(tiers[i + 1]?.[0] ?? secondary, secondary) - tiers[i][0];
		if (nInTier <= 0) break;

		const addend = 0.00017 * nInTier * tiers[i][1];
		res += addend;
	}

	return res;
}
