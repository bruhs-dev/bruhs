/** The sea's surface as a grid of heights. Whatever touches the water pushes a cell, and the push spreads on its own. */
export class Ripples {
	w = 1;
	h = 1;
	/** Screen pixels a cell covers across. */
	static readonly CELL = 3;
	height = new Float32Array(1);
	#speed = new Float32Array(1);
	#from = 0;
	#tall = 1;
	#carry = 0;

	fit(width: number, from: number, to: number) {
		const [w, h] = [Math.ceil(width / Ripples.CELL) + 2, 56];
		[this.#from, this.#tall] = [from, Math.max(1, to - from)];
		// Only more or less sea at the bottom, so the ripples that are there carry on.
		if (w === this.w && h === this.h) return;
		[this.w, this.h] = [w, h];
		this.height = new Float32Array(this.w * this.h);
		this.#speed = new Float32Array(this.w * this.h);
	}
	#row(y: number) { return Math.round((Math.max(0, y - this.#from) / this.#tall) ** 0.8 * (this.h - 1)); }
	push(x: number, y: number, much: number, wide = 1) {
		const [cx, cy] = [Math.round(x / Ripples.CELL), this.#row(y)];
		for (let j = -1; j <= 1; j++) for (let i = -wide; i <= wide; i++) {
			const [a, b] = [cx + i, cy + j];
			if (a > 0 && a < this.w - 1 && b > 0 && b < this.h - 1) {
				// A crowded patch of water can only take so much, however many things land in it.
				const k = b * this.w + a;
				const room = Math.max(0, 1 - Math.abs(this.#speed[k]!) / 0.7);
				this.#speed[k]! += much * room * (1 - Math.abs(i) / (wide + 1)) * (j ? 0.5 : 1);
			}
		}
	}
	at(x: number, y: number) {
		const [a, b] = [Math.round(x / Ripples.CELL), this.#row(y)];
		return a < 0 || a >= this.w ? 0 : this.height[b * this.w + a]!;
	}
	/** Slides the surface sideways as the view moves over it. */
	slide(pixels: number) {
		this.#carry += pixels / Ripples.CELL;
		const by = Math.trunc(this.#carry);
		if (!by) return;
		this.#carry -= by;
		for (const grid of [this.height, this.#speed]) for (let r = 0; r < this.h; r++) {
			const start = r * this.w;
			const row = grid.subarray(start, start + this.w);
			if (Math.abs(by) >= this.w) row.fill(0);
			else if (by > 0) { row.copyWithin(0, by); row.fill(0, this.w - by); }
			else { row.copyWithin(-by, 0, this.w + by); row.fill(0, 0, -by); }
		}
	}
	/** Runs faster across than down, because the sea is seen from low over the water. */
	step() {
		const { w, h, height } = this;
		const speed = this.#speed;
		for (let r = 1; r < h - 1; r++) for (let i = r * w + 1, end = r * w + w - 1; i < end; i++) speed[i] = (speed[i]! + ((height[i - 1]! + height[i + 1]!) * 0.43 + (height[i - w]! + height[i + w]!) * 0.07 - height[i]!) * 0.42) * 0.972;
		for (let i = 0; i < height.length; i++) height[i] = Math.max(-1, Math.min(1, (height[i]! + speed[i]!) * 0.996));
	}
}
