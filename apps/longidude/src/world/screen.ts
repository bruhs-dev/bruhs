/** Puts the picture together on the graphics chip, one low-res pixel at a time: the sky, the sea and what it mirrors, the islands, the raft and the loose pixels, all under the same lights. Light falls in dithered steps, not smooth fades. */
import { Ripples } from "./ripples.ts";

export interface Light { x: number; y: number; r: number; power: number; ink: string; /** It's only for looks, and goes without when there are more lights than the sea can show. */ spare?: boolean }
export interface Scene {
	horizon: number; deep: number; foot: number; line: number; time: number; slide: number; sunX: number; side: number;
	sea: string[]; water: string[]; sun: string; ambient: [number, number, number]; lights: Light[]; flash: number;
}
const LIGHTS = 24;
const SHADER = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D back, land, front, loose, wave;
uniform ivec2 size;
uniform float horizon, deep, foot, line, time, slide, sunX, side, flash;
uniform vec3 sea[6], crest, under, shoal, shelf, sun, ambient;
uniform int many;
uniform vec4 lamp[${LIGHTS}];
uniform vec3 lampInk[${LIGHTS}];
out vec4 color;
const float GRID[16] = float[16](0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.);
float bayer(ivec2 p) { return (GRID[(p.y & 3) * 4 + (p.x & 3)] + .5) / 16.; }
float rnd(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
/** Slow noise, for things that come in patches. */
float slow(vec2 p) {
	vec2 i = floor(p), f = fract(p);
	f = f * f * (3. - 2. * f);
	return mix(mix(rnd(i), rnd(i + vec2(1, 0)), f.x), mix(rnd(i + vec2(0, 1)), rnd(i + 1.), f.x), f.y);
}
vec4 pick(sampler2D t, ivec2 p) { return any(lessThan(p, ivec2(0))) || any(greaterThanEqual(p, size)) ? vec4(0) : texelFetch(t, p, 0); }
vec4 pickX(sampler2D t, ivec2 p) { p = clamp(p, ivec2(0), size - 1); return texelFetch(t, p, 0); }
float steps(float v, float n, ivec2 p) { return floor(v * n + bayer(p)) / n; }
vec3 lamps(ivec2 p, float reach) {
	vec3 sum = vec3(0);
	for (int i = 0; i < many; i++) {
		float d = length(vec2(p) + .5 - lamp[i].xy) / (lamp[i].z * reach);
		if (d < 1.) sum += lampInk[i] * steps((1. - d) * (1. - d), 7., p) * lamp[i].w;
	}
	return sum;
}
/** A sprite's pixel under the land's light and the lamps, with the edge that faces the sun picked out. */
vec3 lit(sampler2D t, ivec2 p, vec3 c, float shade, float rim, float take) {
	float bright = dot(c, vec3(.3, .55, .15));
	if (rim > 0. && bright > .12) {
		bool open = pick(t, p + ivec2(int(side), 0)).a < .5 || pick(t, p + ivec2(int(side), -1)).a < .5;
		bool away = pick(t, p - ivec2(int(side), 0)).a < .5 || pick(t, p + ivec2(-int(side), 1)).a < .5;
		if (open) c = mix(c, sun, rim);
		else if (away) c *= 1. - rim * .55;
	}
	vec3 near = lamps(p, 1.) * take;
	return c * mix(vec3(1), ambient, shade) + c * near * 2. + near * .08;
}
float cellAt(ivec2 cell) { return texelFetch(wave, clamp(cell, ivec2(0), textureSize(wave, 0) - 1), 0).r; }
/** Between four cells, so a ring is round however coarse the grid under it. */
float heightAt(vec2 at) {
	ivec2 a = ivec2(floor(at));
	vec2 f = at - floor(at);
	return mix(mix(cellAt(a), cellAt(a + ivec2(1, 0)), f.x), mix(cellAt(a + ivec2(0, 1)), cellAt(a + 1), f.x), f.y);
}
vec3 water(ivec2 p) {
	float d = float(p.y) - horizon;
	float tall = deep - horizon;
	float near = d / tall;
	float beat = floor(time * 10.) / 10.;
	float scale = .3 + near * 1.5;
	float wx = float(p.x) + slide * (.42 + .58 * d / (line - horizon));
	float band = floor(pow(near, .7) * 46.);
	float swell = sin(wx * .055 / scale + beat * 1.1 + band * 1.7) + .6 * sin(wx * .13 / scale - beat * 1.6 + band * 2.9);
	vec2 cell = vec2(float(p.x) / ${Ripples.CELL}., pow(near, .8) * float(textureSize(wave, 0).y - 1));
	float dx = heightAt(cell + vec2(1, 0)) - heightAt(cell - vec2(1, 0));
	float dy = heightAt(cell + vec2(0, 1)) - heightAt(cell - vec2(0, 1));
	float tilt = (dx + dy * .8) * 1.3;
	int bend = int(round(swell * (.4 + near * 3.2) + dx * 9.));
	// Deep color, in bands that break where they meet.
	float v = clamp(pow(near, .55) * 5. + swell * .16 + tilt * .8, 0., 4.999);
	int i = int(v);
	vec3 c = fract(v) > .5 + (bayer(p) - .5) * .8 ? sea[i + 1] : sea[i];
	// Shallows around whatever stands in the water.
	float out_ = float(p.y) - foot;
	if (out_ > -6. && out_ < 20.) {
		float close = 99.;
		for (int k = 0; k <= 5; k++) {
			int reach = k * 4;
			if (pickX(land, ivec2(p.x + reach, int(foot))).a > .5 || pickX(land, ivec2(p.x - reach, int(foot))).a > .5) { close = float(k) / 5.; break; }
		}
		float far = length(vec2(close, max(0., out_) / 18.)) + swell * .05;
		if (far < .5 + bayer(p) * .16) c = shoal;
		else if (far < .86 + bayer(p) * .2) c = shelf;
	}
	// The sky and the far shore, upside down and drawn out.
	vec3 above = pickX(back, ivec2(p.x + bend, int(horizon - 1. - d * 1.15 + swell * 1.6 + dy * 14.))).rgb;
	c = mix(c, above, clamp(.58 - near * .72, .1, .58));
	// Islands, then the raft, each about its own line.
	int down = p.y - int(foot) - 2;
	if (down > 0 && down < 78) {
		vec4 m = pick(land, ivec2(p.x + bend, int(foot) + 2 - down + int(round(swell * .8 + dy * 10.))));
		if (m.a > .5 && bayer(p) > float(down) / 88. - .1) c = mix(c, m.rgb * mix(vec3(1), ambient, .8), .5);
	}
	down = p.y - int(line) - 1;
	if (down > 0 && down < 74) {
		vec4 m = pick(front, ivec2(p.x + bend, int(line) + 1 - down + int(round(swell * .8 + dy * 10.))));
		if (m.a > .5 && bayer(p) > float(down) / 84. - .1) c = mix(c, m.rgb * mix(vec3(1), ambient, .5), .52);
	}
	// Short crests that swell and go.
	float gap = 3. + floor(near * 5.);
	float row = floor(d / gap);
	if (mod(floor(d), gap) < 1.) {
		float wide = 17. + near * 54.;
		float at = wx / wide + rnd(vec2(row, 3.)) * 7.;
		float k = floor(at);
		float life = fract(beat * (.13 + rnd(vec2(row, k)) * .1) + rnd(vec2(k, row + 7.)));
		float up = sin(life * 3.1416);
		// They come in patches with calm water between, mostly a shade lighter than the sea. Only a few catch the light.
		float busy = slow(vec2(wx / (46. + near * 150.), row * .34 + beat * .09));
		float reach = (1. + near * 7. * rnd(vec2(k, row + 2.))) * up;
		if (busy > .6 && up > .55 && abs(fract(at) - .5) * wide < reach) c = rnd(vec2(k + 5., row)) > .86 && up > .8 ? mix(c, crest, .9) : mix(c, sea[max(0, i - 1)], .8);
	}
	// The ripples themselves: a bright side and a dark one.
	float edge = .16 + bayer(p) * .1;
	if (tilt > edge) c = mix(c, crest, tilt > edge * 2.6 ? .8 : .4);
	else if (tilt < -edge) c = mix(c, under, .6);
	// The sun's path, broken by the same swell.
	float path = 4. + near * 20.;
	float off = abs(float(p.x) - sunX + swell * (1. + near * 6.));
	if (off < path * (.35 + .65 * rnd(vec2(band, floor(beat * 4.)))) && mod(floor(d), 2. + floor(near * 2.)) < 1. && d < tall * .72 && rnd(vec2(floor(wx / 3.), band + floor(beat * 5.))) > .45 + near * .3) c = mix(c, sun, .8 - near * .35);
	// Lamps leave a long wobbling streak below them.
	for (int n = 0; n < many; n++) {
		float below = float(p.y) - foot;
		if (below < 1. || lamp[n].y > foot + 30.) continue;
		float reach = lamp[n].z * 1.5;
		float across = abs(float(p.x + bend) - lamp[n].x) / (2. + lamp[n].z * .13 + below * .06);
		float f = max(0., 1. - across) * max(0., 1. - below / reach) * lamp[n].w;
		c += lampInk[n] * steps(clamp(f, 0., 1.), 5., p) * .75;
	}
	return c;
}
void main() {
	ivec2 p = ivec2(int(gl_FragCoord.x), size.y - 1 - int(gl_FragCoord.y));
	vec3 c = float(p.y) < horizon ? pick(back, p).rgb : water(p);
	c += lamps(p, 1.7) * .3;
	vec4 m = pick(land, p);
	if (m.a > .5) c = lit(land, p, m.rgb, 1., .34, 1.);
	// Loose pixels carry how they're drawn in their alpha: in front or behind the raft, lit by the scene or by themselves, or behind the islands too.
	vec4 bit = pick(loose, p);
	vec4 raft = pick(front, p);
	if (raft.a > .5) c = lit(front, p, raft.rgb, .5, .2, .45);
	if (bit.a > .9 || (bit.a > .5 && bit.a < .7 && raft.a < .5)) c = bit.rgb * mix(vec3(1), ambient, .6) + bit.rgb * lamps(p, 1.) * 1.2;
	else if (bit.a > .7 || (bit.a > .3 && raft.a < .5)) c = bit.rgb;
	else if (bit.a > .05 && bit.a < .1 && raft.a < .5 && m.a < .5) c = bit.rgb;
	else if (bit.a > .1 && raft.a < .5) c = mix(c, bit.rgb * mix(vec3(1), ambient, .8) + lamps(p, 1.2) * .4, .6);
	c = mix(c, vec3(1, .97, .86), steps(flash, 6., p));
	color = vec4(c, 1);
}`;
const parts = (hex: string) => [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255);

export class Screen {
	readonly #gl: WebGL2RenderingContext;
	readonly #program: WebGLProgram;
	readonly #textures: WebGLTexture[];
	#at = new Map<string, WebGLUniformLocation | null>();
	constructor(canvas: HTMLCanvasElement) {
		const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
		if (!gl) throw new Error("The sea needs WebGL 2.");
		this.#gl = gl;
		const program = gl.createProgram();
		for (const [kind, source] of [[gl.VERTEX_SHADER, "#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID % 2 * 4 - 1, gl_VertexID / 2 * 4 - 1), 0, 1); }"], [gl.FRAGMENT_SHADER, SHADER]] as const) {
			const shader = gl.createShader(kind)!;
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "The shader didn't compile.");
			gl.attachShader(program, shader);
		}
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "The program didn't link.");
		gl.useProgram(program);
		this.#program = program;
		this.#textures = ["back", "land", "front", "loose", "wave"].map((name, i) => {
			const texture = gl.createTexture();
			gl.activeTexture(gl.TEXTURE0 + i);
			gl.bindTexture(gl.TEXTURE_2D, texture);
			for (const [key, value] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, key, value);
			gl.uniform1i(gl.getUniformLocation(program, name), i);
			return texture;
		});
		gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
	}
	#u(name: string) {
		if (!this.#at.has(name)) this.#at.set(name, this.#gl.getUniformLocation(this.#program, name));
		return this.#at.get(name)!;
	}
	draw(w: number, h: number, back: HTMLCanvasElement, land: HTMLCanvasElement, front: HTMLCanvasElement, loose: Uint8Array, ripples: Ripples, s: Scene) {
		const gl = this.#gl;
		gl.viewport(0, 0, w, h);
		for (const [i, art] of [back, land, front].entries()) {
			gl.activeTexture(gl.TEXTURE0 + i);
			gl.bindTexture(gl.TEXTURE_2D, this.#textures[i]!);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art);
		}
		gl.activeTexture(gl.TEXTURE3);
		gl.bindTexture(gl.TEXTURE_2D, this.#textures[3]!);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, loose);
		gl.activeTexture(gl.TEXTURE4);
		gl.bindTexture(gl.TEXTURE_2D, this.#textures[4]!);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, ripples.w, ripples.h, 0, gl.RED, gl.FLOAT, ripples.height);
		gl.uniform2i(this.#u("size"), w, h);
		for (const name of ["horizon", "deep", "foot", "line", "time", "slide", "sunX", "side", "flash"] as const) gl.uniform1f(this.#u(name), s[name]);
		gl.uniform3fv(this.#u("sea"), s.sea.flatMap(parts));
		gl.uniform3fv(this.#u("crest"), parts(s.water[0]!));
		gl.uniform3fv(this.#u("under"), parts(s.water[1]!));
		gl.uniform3fv(this.#u("shoal"), parts(s.water[2]!));
		gl.uniform3fv(this.#u("shelf"), parts(s.water[3]!));
		gl.uniform3fv(this.#u("sun"), parts(s.sun));
		gl.uniform3fv(this.#u("ambient"), s.ambient);
		const lights = s.lights.filter(({ x, r }) => x + r * 1.6 > 0 && x - r * 1.6 < w).sort((a, b) => Number(a.spare ?? false) - Number(b.spare ?? false) || b.power * b.r - a.power * a.r).slice(0, LIGHTS);
		gl.uniform1i(this.#u("many"), lights.length);
		if (lights.length) {
			gl.uniform4fv(this.#u("lamp"), lights.flatMap(({ x, y, r, power }) => [x, y, r, power]));
			gl.uniform3fv(this.#u("lampInk"), lights.flatMap(({ ink }) => parts(ink)));
		}
		gl.drawArrays(gl.TRIANGLES, 0, 3);
	}
}
