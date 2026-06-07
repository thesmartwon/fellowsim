export default class Helena extends Unit {
	base = {
		hp : 25_565,
		stamScalar : 71.105,
		stamina: 5301,
		primary: 2445,
		armor: 10_936,
		movement: 100,
		dodge: 5,
		crit: 18.39,
		expertise: 25.1,
		haste: 46.82,
		spirit: 16.46,
		tank: {
			block: 5,
			parry: 5,
		},
		// ms: 100%, cdr: 12%
	};
	talents = new Set(["Front Line Defender", "Reinforced Steel", "Guarded Veteran"]);

	get block(): number {
		let res = this.tankStats.block;
		if (this.talents.has("Guarded Veteran")) res += 10;
		return res;
	}

	get parry(): number {
		return this.tankStats.parry;
	}

	get armor(): number {
		let res = this.tankStats.armor;
		if (this.talents.has("Reinforced Steel")) res *= 1.2;
		return res;
	}

	get strength(): number {
		return this.base.primary;
	}

	get crit(): number {
		return this.base.crit;
	}

	get expertise(): number {
		return this.base.expertise;
	}

	get haste(): number {
		return this.base.haste;
	}

	get spirit(): number {
		let res = this.base.spirit;
		if (this.setBonuses.has("Sinthara's Veil")) res += 3;
		return res;
	}

	get baseToughness(): number {
		let res =
			7.7 *
			this.strength *
			(1 + (this.crit + this.expertise + this.haste + this.spirit) * 0.02);
		if (this.talents.has("Front Line Defender")) res *= 1.2;

		return res;
	}

	get physDr(): number {
		return 25 + this.base.armor / (this.base.armor * 0.0123 + 179.5);
	}

	get magicDr(): number {
		let res = (1 - .25);
		if (this.talents.has("Magic ward")) res *= (1 - .1);
		if (this.setBonuses.has("Sinthara's Veil")) res *= (1 - .1);
		return (1 - res) * 100;
	}

	hit(amount: number, type: "magic" | "phys" = "phys", canBlock = true): number {
		let res = amount;
		
		if (type === "phys") {
			// 1. Roll dodge + parry
			let chance = (this.block + this.parry) / 100;
			if (Math.random() < chance) return 0;
			// 2. Apply DR, including toughness
			res *= (this.physDr / 100);
			// 3. Roll block
			if (canBlock) {
				chance = this.block / 100;
				if (Math.random() < chance) {
					res *= 0.8; // 20%
					res -= 0.15 * this.armor;
				}
			}
		} else {
			// 1. Apply DR
			res *= (this.magicDr / 100);
		}

		this.health -= res;
		this.toughness -= res;

		return res;
	}
}

