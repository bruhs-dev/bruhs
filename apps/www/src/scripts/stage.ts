import { bruhDots, drawDots, shade } from "@bruhs/theme/dither";
import { bruhGeometry } from "@bruhs/theme/logo";

const stage = document.getElementById("stage")!;
const worlds = new Map([...stage.querySelectorAll<HTMLElement>(".world")].map((world) => [world.dataset.world!, world]));
const links = [...document.querySelectorAll<HTMLElement>("[data-to]")];
const still = matchMedia("(prefers-reduced-motion: reduce)");
/** Where there's nothing to point with, scrolling through the words changes the world. So it does where the stage is above them. */
const pointing = matchMedia("(hover: hover) and (min-width: 40rem) and (min-aspect-ratio: 1/1)");
const ink = (name: string) => getComputedStyle(stage).getPropertyValue(name);

let current = "home";
let top = 0;

/** A scene with a night of its own goes by the visitor's clock. Night is from six in the evening until seven, as it is on bruhs.ai. */
function dayOrNight() {
	const hour = new Date().getHours();
	const time = hour >= 18 || hour < 7 ? "night" : "day";
	for (const picture of stage.querySelectorAll<HTMLImageElement>("[data-night]")) {
		const src = picture.dataset[time]!;
		if (!picture.src) picture.src = src;
		else if (picture.getAttribute("src") !== src) {
			// The one that's up stays until the next is ready. If that can't be had, the next look at the clock asks again.
			const next = new Image();
			next.src = src;
			next.decode().then(() => { picture.src = src; }, () => {});
		}
	}
}
dayOrNight();
// For a page that's left open.
setInterval(dayOrNight, 60_000);
document.addEventListener("visibilitychange", dayOrNight);

async function show(id: string) {
	const next = worlds.get(id);
	if (!next || id === current) return;
	current = id;
	for (const link of links) link.toggleAttribute("data-here", link.dataset.to === id);
	if (id === "skills") type(next);
	// A world that's still loading waits, and is dropped if another is asked for first.
	const loading = [...next.querySelectorAll("img")].filter((picture) => !picture.complete);
	if (loading.length) await Promise.allSettled(loading.map((picture) => picture.decode()));
	if (current !== id) return;
	next.style.zIndex = String(++top);
	next.removeAttribute("data-arriving");
	void next.offsetWidth;
	next.setAttribute("data-on", "");
	next.setAttribute("data-arriving", "");
	await Promise.allSettled(next.getAnimations().map(({ finished }) => finished));
	if (current !== id) return;
	next.removeAttribute("data-arriving");
	for (const [name, world] of worlds) if (name !== id) for (const mark of ["data-on", "data-arriving"]) world.removeAttribute(mark);
}

for (const link of links) {
	const go = () => void show(link.dataset.to!);
	link.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") go(); });
	link.addEventListener("focusin", (event) => { if ((event.target as Element).matches(":focus-visible")) go(); });
}

// Sweep across the face to see how the same look renders in OG and pixel styles.
const compare = stage.querySelector<HTMLElement>(".compare")!;
stage.addEventListener("pointermove", (event) => {
	if (current !== "create" || still.matches || event.pointerType !== "mouse") return;
	const { left, width } = compare.getBoundingClientRect();
	const split = Math.max(0, Math.min(100, (event.clientX - left) * 100 / width));
	compare.style.setProperty("--split", `${split}%`);
	compare.toggleAttribute("data-whole", split < 21 || split > 79);
});
stage.addEventListener("pointerleave", () => {
	compare.style.removeProperty("--split");
	compare.removeAttribute("data-whole");
});

// Poking the Bruh takes him to the next world. A tablet on its side has nothing to scroll, so there it's the way to see them.
stage.addEventListener("click", () => {
	const all = [...worlds.keys()];
	void show(all[(all.indexOf(current) + 1) % all.length]!);
});

/** Which words the reader has come to: a line that goes from the top of them to the bottom as the page does. */
function read() {
	const far = document.documentElement.scrollHeight - innerHeight;
	if (pointing.matches || far < 120 || document.activeElement?.matches(".product > a:focus-visible")) return;
	const along = Math.min(1, Math.max(0, scrollY / far));
	const [first, last] = [links[0]!.getBoundingClientRect(), links.at(-1)!.getBoundingClientRect()];
	const line = first.top + (last.bottom - first.top) * along;
	const here = links.findLast((link) => link.getBoundingClientRect().top <= line) ?? links[0]!;
	void show(here.dataset.to!);
}
addEventListener("scroll", read, { passive: true });

// The Bruh made of dots looks where the pointer goes, until a world is chosen.
{
	const home = worlds.get("home")!;
	const [drawn, canvas] = [home.querySelector<SVGElement>(".drawn")!, home.querySelector("canvas")!];
	const pen = canvas.getContext("2d")!;
	const colors = { face: ink("--color-bruh-base"), mouth: ink("--color-bruh-mouth") };
	const look = { x: 0, y: 0, toX: 0, toY: 0, last: 0, frame: 0 };
	const draw = (now: number) => {
		look.frame = 0;
		const ease = 1 - Math.exp(-Math.min(64, look.last ? now - look.last : 16) / 110);
		look.last = now;
		look.x += (look.toX - look.x) * ease;
		look.y += (look.toY - look.y) * ease;
		const size = Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio));
		if (canvas.width !== size) canvas.width = canvas.height = size;
		pen.setTransform(size / 400, 0, 0, size / 400, 0, 0);
		drawDots(pen, 400, 400, bruhDots(400, 400, { cx: 200, cy: 200, r: 150, lookX: look.x, lookY: look.y }), colors);
		if (Math.abs(look.toX - look.x) + Math.abs(look.toY - look.y) > 0.002) look.frame = requestAnimationFrame(draw);
		else look.last = 0;
	};
	addEventListener("pointermove", (event) => {
		if (event.pointerType !== "mouse" || still.matches || current !== "home") return;
		canvas.hidden = false;
		drawn.style.display = "none";
		const box = canvas.getBoundingClientRect();
		look.toX = Math.tanh((event.clientX - box.x - box.width / 2) / box.width);
		look.toY = Math.tanh((event.clientY - box.y - box.height / 2) / box.height);
		look.frame ||= requestAnimationFrame(draw);
	}, { passive: true });
}

/** The skills' world is a terminal full of their commands, with the Bruh picked out in the letters. */
function type(world: HTMLElement) {
	const canvas = world.querySelector("canvas")!;
	const scale = Math.min(2, devicePixelRatio);
	const box = canvas.getBoundingClientRect();
	[canvas.width, canvas.height] = [Math.round(box.width * scale), Math.round(box.height * scale)];
	const pen = canvas.getContext("2d")!;
	pen.scale(scale, scale);
	const face = worlds.get("design")!.querySelector(".flat")!.getBoundingClientRect();
	const [r, cx, cy] = [face.width / 2, face.x - box.x + face.width / 2, face.y - box.y + face.height / 2];
	const { base, eye, mouth, faces: { original } } = bruhGeometry;
	const unit = ({ x, y }: { x: number; y: number }) => ({ x: (x - base.cx) / base.r, y: (y - base.cy) / base.r });
	const [left, right, lips] = [unit(original.leftEye), unit(original.rightEye), unit(original.mouth)];
	// The eyes and the mouth each have a line of type to themselves, with three between them.
	const line = ((lips.y - left.y) * r) / 4;
	const eyes = cy + left.y * r;
	pen.font = `600 ${line * 0.9}px ${ink("--font-neon")}, monospace`;
	pen.textBaseline = "middle";
	const step = pen.measureText("m").width;
	const [dim, lit, red] = [ink("--color-longan-800"), ink("--color-bruh-base"), ink("--color-bruh-mouth")];
	const words = "/bruhs:spawn /bruhs:claim /bruhs:cook /bruhs:verify /bruhs:slop /bruhs:yeet /bruhs:walk /bruhs:land /bruhs:peep /bruhs:dip /bruhs:recap ";
	const up = Math.ceil(eyes / line);
	for (let row = -up; eyes + row * line < box.height + line; row++) {
		for (let column = 0; column * step < box.width; column++) {
			const [x, y] = [column * step, eyes + row * line];
			const [dx, dy] = [(x + step / 2 - cx) / r, (y - cy) / r];
			const light = shade(dx, dy);
			const over = (middle: number, half: number) => light !== null && Math.abs(dx - middle) < half / base.r;
			if (row === 0 && (over(left.x, eye.rx * 1.2) || over(right.x, eye.rx * 1.2))) continue;
			const speaks = row === 4 && over(lips.x, mouth.rx);
			const letter = words[((row + up) * 47 + column) % words.length]!;
			pen.fillStyle = speaks ? red : light === null ? dim : lit;
			pen.globalAlpha = light === null || speaks ? 1 : 0.5 + 0.5 * light;
			// The Bruh has no gaps in him: a space in his face is one of the slashes.
			pen.fillText(light !== null && letter === " " ? "/" : letter, x, y);
		}
	}
	pen.globalAlpha = 1;
}

addEventListener("resize", () => { if (current === "skills") type(worlds.get("skills")!); });
