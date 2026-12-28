import type { Days } from "bruhs-accounts/longidude";
import { type ComponentProps, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { dateHere, dateOf, dayNumber } from "../game/calendar.ts";
import { fileOf } from "../game/round.ts";
import { occasionOn } from "../game/holidays.ts";
import { Tally, countsOf, playerOf } from "../game/counts.ts";
import { CALLS, COURSE, GOALS, NAMES, QUESTIONS, type Way, WAYS, bearing, degreesOf, landOf } from "../game/lands.ts";
import { size } from "../game/letters.ts";
import { sendMiss } from "../game/misses.ts";
import type { Questions } from "../game/question.ts";
import { read } from "../game/read.ts";
import { type Round, SECONDS, answer, isFinished, pointsOf, rate } from "../game/rules.ts";
import { KEY, type Save, counts, emptySave, keep, movedOn, playOf, readSave, streak, takeIn } from "../game/save.ts";
import { dress } from "../world/ink.ts";
import { type Drawn, drawnFor, floats, grown, pixel } from "../world/size.ts";
import { hatFor } from "../world/secrets.ts";
import { celebrate, celebrated } from "../world/trim.ts";
import { lift } from "../world/veil.ts";
import type { Stage } from "../world/dock.ts";
import type { Voyage } from "../world/voyage.ts";
import { useCountdown, useRoom, useTomorrow } from "./hooks.ts";
import Guard from "./Guard.tsx";
import Over from "./Over.tsx";
import Past from "./Past.tsx";
import Planet, { reach } from "./Planet.tsx";
import Rafts from "./Rafts.tsx";
import Start from "./Start.tsx";
import Told from "./Told.tsx";
import Waiting, { cover, prepare } from "./Waiting.tsx";
import Sheet from "./Sheet.tsx";
import { useAccount } from "./useAccount.ts";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** The API running on this computer in development, and otherwise the live one. */
const API = `${import.meta.env.DEV ? "http://127.0.0.1:3211" : "https://earnest-wren-707.convex.site"}/longidude`;
/** Where a word we may have missed goes. */
const MISSES = `${API}/misses`;
/** How voyages go, with nothing about who sailed them. A build being tried out anywhere but the real address isn't counted. */
const COUNTS = import.meta.env.DEV || (typeof location !== "undefined" && location.hostname === "bruhs.io") ? `${API}/counts` : null;

/** `?day=3` opens any day while the game is being built. */
function today(): number {
	const asked = import.meta.env.DEV ? Number(new URLSearchParams(location.search).get("day")) : 0;
	return asked > 0 ? asked : dayNumber(new Date());
}
/** Milliseconds the game waits for a holiday's decorations. After that it starts without them, and they go up when they come. */
const PATIENCE = 1500;
/** Puts up what goes with today's date, or takes down what no longer does. */
const decorate = () => celebrate(occasionOn(dateHere(today())));

function loadSave(): Save {
	try {
		return readSave(localStorage.getItem(KEY));
	} catch {
		return emptySave();
	}
}

type Loaded = { state: "loading" | "none" | "failed" } | { state: "ready"; questions: Questions };

/** What there is to ask: how many days of questions, and which of those a holiday would give away. */
interface Asks {
	total: number;
	festive: readonly number[];
}

async function loadDay(day: number, { total, festive }: Asks): Promise<Loaded> {
	if (day < 1) return { state: "none" };
	try {
		const response = await fetch(`${base}/days/${fileOf(day, total, festive)}.json`);
		if (response.status === 404) return { state: "none" };
		if (!response.ok) return { state: "failed" };
		return { state: "ready", questions: (await response.json()) as Questions };
	} catch {
		return { state: "failed" };
	}
}

/** The least water between the raft and what's below it, in CSS pixels. */
const CLEAR = 44;
/** How much sea is drawn under the frame, as a share of its height, for the picture to slide up over. */
const SPARE = 0.36;

const other = (way: Way): Way => (way === "east" ? "west" : "east");
/** The way to offer first: one that's under way, or else one that isn't finished. */
const wayToGo = (save: Save, day: number): Way =>
	WAYS.find((way) => { const { rounds } = playOf(save, day, way); return rounds.length > 0 && !isFinished(rounds); }) ?? WAYS.find((way) => !isFinished(playOf(save, day, way).rounds)) ?? "east";

/** How far along each way's raft is as it lies at the jetty. */
const moorings = (save: Save, day: number): Record<Way, Stage> => {
	const stage = (way: Way): Stage => {
		const { rounds } = playOf(save, day, way);
		return isFinished(rounds) ? "done" : rounds.length > 0 ? "begun" : "new";
	};
	return { east: stage("east"), west: stage("west") };
};
/** What a past day is called. */
const dated = (day: number): string => dateOf(day).toLocaleDateString("en", { month: "long", day: "numeric", timeZone: "UTC" });
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Keeps the answer box focused, and a phone's keyboard up, when a button is pressed. */
const holdFocus = (event: { preventDefault: () => void }) => event.preventDefault();

/**
 * The start, a question, the raft under way, how the answer did, and the end of a voyage. An answer is saved before the
 * raft moves, so leaving part way can't undo it.
 */
type Phase = "start" | "ask" | "sail" | "told" | "over";
/** What the game says about a word it didn't take. `missed` is the word, if it may be a fair answer that the list lacks. */
type Note = { text: string; missed?: string | undefined; sent?: "sending" | "yes" | "no" | undefined };
/** Milliseconds from setting out, once the Bruh is on its raft, to everything being in its place. The clock waits for it. `global.css` keeps to it too. */
const SETTING = 700;

export default function Game({ inks, asks }: { inks: Record<string, string>; asks: Asks }) {
	const [day, setDay] = useState<number | null>(null);
	/** The day was over before it was opened, so it can't count for the streak. */
	const [late, setLate] = useState(false);
	const [save, setSave] = useState<Save>(emptySave);
	const [loaded, setLoaded] = useState<Loaded>({ state: "loading" });
	const [scene, setScene] = useState<"loading" | "ready" | "none">("loading");
	/** The loading screen is still up. */
	const [dark, setDark] = useState(true);
	const [way, setWay] = useState<Way>("east");
	const [phase, setPhase] = useState<Phase>("start");
	/** The question on screen, or the last one there was. */
	const [index, setIndex] = useState(0);
	const [ranOut, setRanOut] = useState(false);
	const [text, setText] = useState("");
	const [note, setNote] = useState<Note>({ text: "" });
	/** What is said over the scene for a moment: which way wins as a voyage is set out on, and then each land's name. */
	const [herald, setHerald] = useState<{ text: string; key: number; call?: Way }>({ text: "", key: 0 });
	/** Setting out one way, and what was on the screen before. */
	const [setting, setSetting] = useState<{ way: Way; from: Phase } | null>(null);
	const [sheet, setSheet] = useState<"map" | "past" | null>(null);
	const account = useAccount(scene !== "loading", useCallback(() => setSheet("map"), []));
	const room = useRoom();
	const tomorrow = useTomorrow();

	const canvas = useRef<HTMLCanvasElement>(null);
	const veil = useRef<HTMLCanvasElement>(null);
	const waiting = useRef<HTMLDivElement>(null);
	const voyage = useRef<Voyage | null>(null);
	const box = useRef<HTMLDivElement>(null);
	const head = useRef<HTMLElement>(null);
	const foot = useRef<HTMLDivElement>(null);
	const where = useRef<HTMLParagraphElement>(null);
	const bar = useRef<HTMLDivElement>(null);
	const input = useRef<HTMLTextAreaElement>(null);
	const next = useRef<HTMLButtonElement>(null);
	const result = useRef<HTMLElement>(null);
	const arrivedAt = useRef(0);
	/** What stops the old picture coming apart, and the wait for the new one to be in its place. */
	const lifting = useRef<() => void>(() => {});
	const settling = useRef<ReturnType<typeof setTimeout>>(undefined);
	/** The frame the picture was drawn for, and how much more sea there is under that. */
	const drawn = useRef<Drawn & { below: number }>({ width: 0, tall: 0, height: 0, below: 0 });
	/** Words already sent for us to check, so typing one again doesn't ask again. */
	const noted = useRef(new Set<string>());
	const [tally] = useState(() => new Tally(COUNTS));
	/** False once a save fails, when what is in memory is ahead of what is stored. */
	const readable = useRef(true);
	/** What the scene calls back with. It is set up once, and these change with every render. */
	const heard = useRef({ at: (_points: number) => {}, arrived: () => {}, leaving: () => {}, seen: (_on: boolean) => {} });
	/** The day that's open, for a scene that loads after another was picked. */
	const opened = useRef(0);

	const play = playOf(save, day ?? 1, way);
	const questions = loaded.state === "ready" ? loaded.questions : null;
	const question = questions?.[way][index];
	const round: Round | undefined = play.rounds[index];
	/** The points that have been sailed. An answer's own come once the raft has got there. */
	const sailed = pointsOf(play.rounds.slice(0, phase === "sail" ? index : QUESTIONS));
	const far = degreesOf(sailed);

	/** The save as it is in the browser now, or in memory once that's ahead of it. */
	const current = () => (readable.current ? loadSave() : save);
	/** Changes the save as it is in the browser now, since another tab may have written to it. */
	const store = (change: (now: Save) => Save): Save => {
		const now = current();
		const changed = change(now);
		setSave(changed);
		if (changed === now) return changed;
		try {
			localStorage.setItem(KEY, JSON.stringify(changed));
		} catch {
			// Storage is full or blocked. The day can still be played, from memory.
			readable.current = false;
		}
		return changed;
	};

	const open = useCallback(async (number: number, saved = loadSave()) => {
		const to = wayToGo(saved, number);
		opened.current = number;
		setSave(saved);
		setDay(number);
		setLate(number < today());
		setLoaded({ state: "loading" });
		setNote({ text: "" });
		setText("");
		setWay(to);
		clearTimeout(settling.current);
		setSetting(null);
		setHerald(({ key }) => ({ text: "", key }));
		setPhase("start");
		if (voyage.current) voyage.current.sound.on = !saved.muted;
		voyage.current?.dock(moorings(saved, number));
		if (voyage.current && occasionOn(dateHere(today())) !== celebrated()) void decorate().then(() => voyage.current?.wear(hatFor(celebrated())));
		const got = await loadDay(number, asks);
		// Another day may have been opened while this one was on its way.
		if (opened.current === number) setLoaded(got);
	}, []);

	useEffect(() => {
		let gone = false;
		void open(today());
		prepare();
		// The art is drawn from the theme's colors as its files load, so they have to be there first.
		dress(inks);
		const decorated = decorate();
		const soon = Promise.race([decorated, new Promise<void>((done) => { setTimeout(done, PATIENCE); })]);
		Promise.all([import("../world/voyage.ts"), soon])
			.then(([{ launch }]) => {
				if (gone || !canvas.current) return;
				const saved = loadSave();
				const made = launch(canvas.current, {
					at: (points) => heard.current.at(points),
					entered: (name) => setHerald(({ key }) => ({ text: NAMES[name], key: key + 1 })),
					arrived: () => heard.current.arrived(),
					leaving: () => heard.current.leaving(),
					seen: (on) => heard.current.seen(on),
				});
				made.dock(moorings(saved, opened.current));
				const dressUp = () => made.wear(hatFor(celebrated()));
				dressUp();
				made.sound.on = !saved.muted;
				voyage.current = made;
				setScene("ready");
				void decorated.then(() => { if (voyage.current === made) dressUp(); });
			})
			.catch((error: unknown) => {
				// Without WebGL there's no sea to look at. The questions and the points are all still there.
				console.error(error);
				if (!gone) setScene("none");
			});
		return () => {
			gone = true;
			clearTimeout(settling.current);
			lifting.current();
			voyage.current?.destroy();
			voyage.current = null;
		};
	}, [inks, open]);

	// A phone may never come back to a page that's been put away, so whatever has been counted goes then.
	useEffect(() => {
		const leave = () => { if (document.hidden) void tally.flush(); };
		const gone = () => void tally.flush();
		document.addEventListener("visibilitychange", leave);
		window.addEventListener("pagehide", gone);
		return () => {
			document.removeEventListener("visibilitychange", leave);
			window.removeEventListener("pagehide", gone);
		};
	}, [tally]);

	/** The save changed somewhere other than in this game. It only matters to a voyage under way if it has moved this same one on, or taken it away. */
	const catchUp = (changed: Save) => {
		if (day === null) return;
		const [further, gone] = [movedOn(save, changed, day, way), movedOn(changed, save, day, way)];
		if (phase === "start" || gone || (further && phase !== "over")) void open(late ? day : today(), changed);
		else setSave(changed);
	};

	/** Joins an account's voyages to the ones here. It's called often, and does nothing at all when there's nothing new. */
	const take = (days: Days) => {
		const now = current();
		if (takeIn(now, days) !== now) catchUp(store((then) => takeIn(then, days)));
	};
	/** Takes every voyage out of this browser. */
	const clear = () => void open(today(), store((now) => ({ ...now, days: {} })));

	// A page still at the jetty at midnight, or a tab left open since yesterday. A voyage under way, or its result, stays until the player moves on.
	useEffect(() => {
		if (phase !== "start" || late || day === null) return;
		const refresh = () => {
			if (!document.hidden && today() !== day) void open(today());
		};
		// One timer set for midnight would run late on a computer that slept through part of the wait.
		const timer = setInterval(refresh, 1000);
		document.addEventListener("visibilitychange", refresh);
		return () => {
			clearInterval(timer);
			document.removeEventListener("visibilitychange", refresh);
		};
	}, [day, late, open, phase]);

	// Another tab saved something.
	useEffect(() => {
		const follow = (event: StorageEvent) => {
			if (event.key === KEY) catchUp(loadSave());
		};
		window.addEventListener("storage", follow);
		return () => window.removeEventListener("storage", follow);
	});

	// How big everything is drawn. It doesn't wait for the scene, so nothing changes size once that's here.
	useLayoutEffect(() => {
		const frame = box.current;
		if (!frame) return;
		const scale = () => {
			const big = grown(pixel(frame.clientWidth, frame.clientHeight, devicePixelRatio || 1));
			frame.toggleAttribute("data-big", big > 1);
			frame.style.setProperty("--big", `${big}`);
			// The scene's own pixel, for the buttons over its rafts.
			frame.style.setProperty("--px", `${pixel(frame.clientWidth, frame.clientHeight, devicePixelRatio || 1)}px`);
			// What's drawn for the shelf comes out in whole screen pixels.
			const step = big * (devicePixelRatio || 1);
			frame.style.setProperty("--dot", `${Math.max(1, Math.floor((frame.clientHeight / big < 420 ? 1 : 1.5) * step)) / step}px`);
		};
		const watch = new ResizeObserver(scale);
		watch.observe(frame);
		scale();
		return () => watch.disconnect();
	}, []);

	// The scene fits around the text, which changes height with the question. A tall card pushes the raft up into view.
	useLayoutEffect(() => {
		const [frame, top, bottom, paper] = [box.current, head.current, foot.current, canvas.current];
		if (!frame || !paper || scene !== "ready") return;
		const fit = () => {
			const sea = voyage.current;
			if (!sea) return;
			const was = drawn.current;
			const [width, height, ratio] = [frame.clientWidth, frame.clientHeight, devicePixelRatio || 1];
			const px = pixel(width, height, ratio);
			const big = grown(px);
			const above = (top?.offsetHeight ?? 0) * big;
			const tall = drawnFor(was, width, height, ratio, document.activeElement === input.current && input.current !== null);
			const same = was.width === width && was.tall === tall;
			const size = { width, height: tall, head: above };
			// Changing the picture's size takes long enough to see, so there's always spare sea under it, and more is only added.
			const spare = (by: number) => Math.max(by, Math.round(tall * SPARE), same ? was.below : 0);
			let below = spare(0);
			sea.fit({ ...size, below });
			// Where the raft floats in what a keyboard has left, and then over a card.
			const line = tall === height ? sea.waterline() : floats(height, above, px) * px;
			const covered = phase === "ask" || phase === "sail" ? 0 : line + CLEAR * big - (height - (bottom?.offsetHeight ?? 0) * big);
			const by = Math.round(sea.waterline() - line + Math.max(0, Math.min(covered, line - above - 90 * big)));
			if (by + height - tall > below) sea.fit({ ...size, below: (below = spare(by + height - tall)) });
			drawn.current = { width, tall, height, below };
			frame.style.setProperty("--afloat", `${sea.waterline() - by}px`);
			frame.toggleAttribute("data-under", tall > height);
			// It slides, unless it has been drawn again for another window.
			for (const each of [paper, veil.current]) {
				each?.toggleAttribute("data-slides", same);
				if (each) each.style.translate = `0 ${-by}px`;
			}
		};
		const watch = new ResizeObserver(fit);
		for (const part of [frame, top, bottom]) if (part) watch.observe(part);
		fit();
		return () => watch.disconnect();
	}, [phase, scene]);

	// With its keyboard up, an iPhone moves the whole page under a finger. The stylesheet stops that everywhere but in the answer
	// box, which a long answer has to scroll in. Safari doesn't notice `touch-action` changing there as the answer grows.
	useEffect(() => {
		const answer = input.current;
		if (phase !== "ask" || !answer) return;
		const hold = (event: TouchEvent) => {
			// On its side the box is a few pixels too short for its line, which is nothing to scroll to. Half a line, 12, is.
			const scrolls = answer.scrollHeight - answer.clientHeight >= 12;
			if (event.cancelable && event.touches.length === 1 && !scrolls) event.preventDefault();
		};
		answer.addEventListener("touchmove", hold, { passive: false });
		return () => answer.removeEventListener("touchmove", hold);
	}, [phase]);

	// The dark that was there while it loaded comes apart over the bay. This has to follow the fit, which gives the scene its size.
	useLayoutEffect(() => {
		if (scene === "loading" || !dark) return;
		if (scene === "none" || calm()) return setDark(false);
		// Drawing the bay held the page up while the raft went on moving, and only in the next frame does the page know where that has got to.
		const frame = requestAnimationFrame(() => {
			if (waiting.current && veil.current && voyage.current) {
				voyage.current.copy(veil.current);
				cover(veil.current, waiting.current);
				lifting.current = lift(veil.current, "east", SETTING);
			}
			flushSync(() => setDark(false));
		});
		return () => cancelAnimationFrame(frame);
	}, [dark, scene]);

	/** `set` tells the scene, which begins the question unless it's told otherwise. */
	const ask = (to: Way, at: number, set = () => voyage.current?.ask(at)) => {
		const first = questions?.[to][at];
		if (!first) return;
		// Focusing inside the press is what lets a phone bring up its keyboard.
		flushSync(() => {
			setWay(to);
			setIndex(at);
			setRanOut(false);
			setText("");
			setNote({ text: "" });
			setPhase("ask");
		});
		input.current?.focus({ preventScroll: true });
		set();
	};

	/** Leaves the picture as it is now on top of the scene, to come apart the way it's heading while the next one goes in behind. */
	const part = (to: Way) => {
		lifting.current();
		clearTimeout(settling.current);
		settling.current = setTimeout(() => setSetting(null), SETTING);
		if (!veil.current || !voyage.current || calm()) return;
		voyage.current.copy(veil.current);
		lifting.current = lift(veil.current, to, SETTING);
	};
	const call = (to: Way) => setHerald(({ key }) => ({ text: CALLS[to], key: key + 1, call: to }));

	const begin = (to: Way) => {
		if (phase !== "start" && phase !== "over") return;
		// Midnight can pass between the last look at the date and the press.
		if (phase === "start" && !late && today() !== play.day) return void open(today());
		const { rounds } = playOf(save, play.day, to);
		const points = pointsOf(rounds);
		const [sea, done] = [voyage.current, isFinished(rounds)];
		sea?.sound.start();
		if (rounds.length === 0) tally.add({ kind: "start", day: play.day, way: to, late });
		if (sea && !calm()) setSetting({ way: to, from: phase });
		// From the jetty the Bruh jumps, and `leaving` has the rest once it's down.
		if (sea && phase === "start" && !done) return ask(to, rounds.length, () => sea.board(to, points, COURSE, rounds.length));
		part(to);
		sea?.lay(to, points, COURSE);
		if (done) return finish(to, false);
		call(to);
		ask(to, rounds.length);
	};

	/** Back to the jetty from a result. */
	const home = () => {
		part(way);
		voyage.current?.dock(moorings(save, play.day));
		setPhase("start");
	};

	const finish = (to: Way, cheer: boolean) => {
		flushSync(() => {
			setWay(to);
			setPhase("over");
		});
		// The result is read out.
		result.current?.focus({ preventScroll: true });
		if (cheer) voyage.current?.cheer();
	};

	/** The question is over. With an answer the raft sets sail, and without one it stays where it is. */
	const settle = (name: string | null, timeUp = false) => {
		if (!question || phase !== "ask") return;
		// Anything decided while the Bruh is still in the air waits for it to be down.
		voyage.current?.land();
		const played = answer(play, question, name);
		tally.add(...countsOf(played, question.id, { late, ranOut: timeUp, player: playerOf(save.days, play.day, late) }));
		if (isFinished(played.rounds)) void tally.flush();
		store((now) => keep(now, played, late));
		setText("");
		setNote({ text: "" });
		setRanOut(timeUp);
		setHerald(({ key }) => ({ text: "", key }));
		const points = played.rounds.at(-1)?.points ?? 0;
		if (name !== null && voyage.current && scene === "ready") {
			setPhase("sail");
			voyage.current.sail(name, points);
			return;
		}
		voyage.current?.pass();
		if (timeUp) voyage.current?.sound.play([{ kind: "out" }]);
		arrive();
	};

	const arrive = () => {
		arrivedAt.current = performance.now();
		flushSync(() => setPhase("told"));
		next.current?.focus({ preventScroll: true });
	};

	useLayoutEffect(() => {
		heard.current = {
			at: (points) => {
				if (where.current) where.current.textContent = `${NAMES[landOf(way, degreesOf(points))]}, ${bearing(way, degreesOf(points))}`;
			},
			arrived: arrive,
			leaving: () => {
				part(way);
				call(way);
			},
			seen: (on) => {
				if (on === (scene === "ready")) return;
				setScene(on ? "ready" : "none");
				// Nothing is left to bring the raft in.
				if (!on && phase === "sail") arrive();
				if (!on || phase === "start") return;
				// The voyage went on without it, so it catches up.
				voyage.current?.lay(way, pointsOf(play.rounds), COURSE);
				if (phase === "ask") {
					voyage.current?.ask(index);
					voyage.current?.type(text);
				}
			},
		};
	});

	const goOn = () => {
		// A key held down, or pressed twice by accident, shouldn't skip what the answer came to.
		if (performance.now() - arrivedAt.current < 400) return;
		if (isFinished(play.rounds)) return finish(way, true);
		ask(way, play.rounds.length);
	};

	const submit = (event: { preventDefault: () => void }) => {
		event.preventDefault();
		voyage.current?.sound.start();
		if (!question || phase !== "ask") return;
		const reading = read(question, text);
		if (reading.kind === "empty") return;
		if (reading.kind === "lay") return settle(reading.name);
		const missed = reading.missing ? text.trim() : undefined;
		setNote({ text: reading.text, missed, sent: missed && noted.current.has(`${question.id} ${missed.toLowerCase()}`) ? "yes" : undefined });
		if (reading.sinks) {
			voyage.current?.refuse();
			setText("");
		}
	};

	/** The player says a word we refused is right. The clock is running, so it takes one tap and typing goes on. */
	const contest = async (word: string) => {
		if (!question) return;
		input.current?.focus({ preventScroll: true });
		// By the time it's sent there may be another word's note up, or none.
		const mark = (sent: Note["sent"]) => setNote((now) => (now.missed === word ? { ...now, sent } : now));
		mark("sending");
		const saved = await sendMiss(MISSES, { question: question.id, word, day: play.day });
		if (saved) noted.current.add(`${question.id} ${word.toLowerCase()}`);
		mark(saved ? "yes" : "no");
	};

	useCountdown(
		phase === "ask" && question && !setting ? `${play.day} ${question.id}` : null,
		SECONDS,
		(left) => {
			bar.current?.style.setProperty("--left", String(left / SECONDS));
			bar.current?.toggleAttribute("data-low", left < 8);
			voyage.current?.sound.count(left);
		},
		() => {
			// Something typed and not sent still counts, if it's an answer.
			const reading = question ? read(question, text) : null;
			settle(reading?.kind === "lay" ? reading.name : null, true);
		},
	);

	// Enter while the raft is under way gets it there sooner.
	useEffect(() => {
		if (phase !== "sail") return;
		const press = (event: KeyboardEvent) => {
			if (event.key === "Enter" && !event.repeat) voyage.current?.hurry();
		};
		window.addEventListener("keydown", press);
		return () => window.removeEventListener("keydown", press);
	}, [phase]);

	const toggleSound = () => {
		const muted = !save.muted;
		store((now) => ({ ...now, muted }));
		if (!voyage.current) return;
		voyage.current.sound.on = !muted;
		voyage.current.sound.start();
	};

	const height = room?.height ?? 900;
	const typed = size(text);
	const run = streak(save.days, play.day);
	const done = WAYS.every((each) => isFinished(playOf(save, play.day, each).rounds));
	const ready = loaded.state === "ready" && scene !== "loading";
	const under = phase === "ask" || phase === "sail" || phase === "told";
	const rafts = loaded.state === "ready" || loaded.state === "loading";
	const passed = day !== null && phase === "over" && !late && tomorrow !== "" && today() > day;

	return (
		<div className="game" data-phase={phase} data-short={height < 560 || undefined} data-tiny={height < 330 || undefined} data-slim={height < 220 || undefined} data-flat={height < 96 || undefined} style={room ? { height: room.height, transform: `translateY(${room.top}px)` } : undefined}>
			<div ref={box} className="frame">
				<canvas ref={canvas} aria-hidden="true" />
				<canvas ref={veil} className="veil" width={0} height={0} aria-hidden="true" />
				{dark && <Waiting ref={waiting} />}

				{setting?.from === "start" && phase !== "start" && (
					<div className="hud" data-start data-leaving aria-hidden="true">
						<h1>{late && day !== null ? dated(day) : "Longidude"}</h1>
						<Intro late={late} />
					</div>
				)}
				<header ref={head} className="hud" data-start={phase === "start" || undefined} data-enter={setting && phase !== "start" ? setting.from : undefined}>
					<h1 id="question">{phase === "start" ? (late && day !== null ? dated(day) : "Longidude") : phase === "over" ? NAMES[landOf(way, far)] : question?.title}</h1>
					{phase === "start" && <Intro late={late} />}
					{/* While the raft is under way the scene writes this itself, many times a second. */}
					{under && (
						<p key={`${phase} ${index}`} ref={where} id="goal" data-goal={phase === "ask" ? way : undefined} data-waits={(phase === "ask" && (herald.call !== undefined || setting?.from === "start")) || undefined}>
							{phase === "ask" ? GOALS[way] : `${NAMES[landOf(way, far)]}, ${bearing(way, far)}`}
						</p>
					)}
					<div className="side">
						{phase !== "start" && (
							<p className="pips">
								{under && <span className="sr-only">{`Question ${index + 1} of ${QUESTIONS}`}</span>}
								{Array.from({ length: QUESTIONS }, (_, at) => {
									const each = play.rounds[at];
									const told = at < index || phase === "told" || phase === "over";
									return <i key={at} data-kind={each && told ? (each.name === null ? "none" : rate(each.points).kind) : at === index && under ? "now" : undefined} />;
								})}
							</p>
						)}
						{under && (
							<p className="score">
								<span className="sr-only">Points</span> {sailed}
							</p>
						)}
						<button type="button" className="sound" aria-label={save.muted ? "Turn on sound" : "Turn off sound"} onPointerDown={holdFocus} onMouseDown={holdFocus} onClick={toggleSound}>
							<span className={save.muted ? "icon-speaker-slash/24" : "icon-speaker-high/24"} />
						</button>
					</div>
					{phase === "ask" && <div ref={bar} className="time" aria-hidden="true" />}
				</header>

				{under && herald.text && (
					<p key={herald.key} className="herald" data-call={herald.call} aria-hidden="true" onAnimationEnd={() => setHerald(({ key }) => ({ text: "", key }))}>
						{herald.text}
					</p>
				)}
				{/* Focus is in the answer box, so a new question has to be read out. */}
				<p role="status" className="sr-only">
					{phase === "ask" && question ? `Question ${index + 1} of ${QUESTIONS}. ${question.title}. ${GOALS[way]}. ${SECONDS} seconds.` : phase === "start" && late && day !== null ? dated(day) : ""}
				</p>

				{rafts && (phase === "start" || setting?.from === "start") && (
					<Rafts
						rounds={{ east: playOf(save, play.day, "east").rounds, west: playOf(save, play.day, "west").rounds }}
						ready={ready}
						plain={scene === "none"}
						leaving={phase !== "start"}
						onSail={begin}
						onBlow={(to) => voyage.current?.blow(to)}
						onDip={(to) => voyage.current?.dip(to)}
					/>
				)}
				{(phase === "start" || setting?.from === "start") && (
					<div ref={phase === "start" ? foot : undefined} className="foot" data-leaving={phase !== "start" || undefined} inert={phase !== "start"}>
						{scene === "none" && <p className="note">This browser can't draw the sea because WebGL is off. You can still play.</p>}
						{loaded.state === "none" && <p className="note">There's no game for this day.</p>}
						{loaded.state === "failed" && (
							<>
								<p className="note">{`${late && day !== null ? dated(day) : "Today's game"} didn't load. Check your connection.`}</p>
								<Key onClick={() => void open(late && day !== null ? day : today())}>Try again</Key>
							</>
						)}
						<Start
							far={reach(save)}
							covered={sheet === "map"}
							late={late}
							past={day !== null && (late || day > 1)}
							streak={run > 0 ? { days: run, lit: counts(save.days, play.day) } : null}
							next={done ? `Next voyages in ${tomorrow}` : ""}
							onToday={() => void open(today())}
							onMap={() => setSheet("map")}
							onPast={() => setSheet("past")}
						/>
						<p className="by">
							by <a href="https://bruhs.dev">bruhs</a>{" "}
							<a href="/">Games</a>{" "}
							<a href={`${base}/credits`}>Credits</a>
						</p>
					</div>
				)}
				{phase !== "start" && (
					<div ref={foot} className="foot" data-enter={setting?.from}>
						{phase === "ask" && question && (
							<>
								<div className="line">
									<div role="status">
										{note.text && (
											<p className="note">
												{note.text}
												{note.missed && <Missed sent={note.sent} onSend={() => void contest(note.missed ?? "")} />}
											</p>
										)}
										{!note.text && typed > 0 && <p className="count" aria-hidden="true">{`${typed} ${typed === 1 ? "letter" : "letters"}`}</p>}
									</div>
									<button type="button" className="key dark skip" onPointerDown={holdFocus} onMouseDown={holdFocus} onClick={() => settle(null)}>
										Skip
									</button>
								</div>
								<form onSubmit={submit}>
									{/* It grows with a long answer, so all of it can be read. The copy of the text in `data-text` gives it its height. */}
									<div className="box" data-text={text}>
										<textarea
											ref={input}
											name="answer"
											rows={1}
											aria-label="Your answer"
											aria-describedby="question goal"
											placeholder="Your answer"
											value={text}
											onChange={(event) => {
												// Some phones' keyboards put in a new line without ever pressing Enter.
												if ((event.nativeEvent as InputEvent).inputType === "insertLineBreak") return submit(event);
												const typing = event.target.value.replace(/[\r\n]+/g, " ");
												setText(typing);
												if (note.text) setNote({ text: "" });
												voyage.current?.type(typing);
											}}
											onKeyDown={(event) => {
												// It's one answer and not lines of text. Enter that picks a word from an input method isn't the end of it.
												if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
												event.preventDefault();
												// The raft sets sail before the press gets to the window, where the same Enter would hurry it.
												event.stopPropagation();
												if (!event.repeat) submit(event);
											}}
											maxLength={80}
											autoComplete="off"
											autoCapitalize="off"
											autoCorrect="off"
											spellCheck={false}
											enterKeyHint="go"
										/>
									</div>
									<Key type="submit" onPointerDown={holdFocus} onMouseDown={holdFocus}>
										Set sail
									</Key>
								</form>
							</>
						)}

						{phase === "told" && question && round && (
							<>
								<Told question={question} round={round} late={ranOut} />
								<Key ref={next} onClick={goOn}>
									{isFinished(play.rounds) ? "Finish" : "Next"}
								</Key>
							</>
						)}

						{phase === "over" && (
							<>
								<Over key={`${play.day} ${way}`} ref={result} play={play} save={save} late={late} address={`bruhs.io${base}`} onShared={() => tally.add({ kind: "share", day: play.day, way, late })} onMap={() => setSheet("map")} onPast={() => setSheet("past")} />
								{passed ? (
									<Key onClick={() => void open(today())}>Play the new day</Key>
								) : done || !ready ? (
									<Key onClick={() => (late ? void open(today()) : home())}>{late ? "Back to today" : "Done"}</Key>
								) : (
									<Key className={other(way)} onClick={() => begin(other(way))}>{`${playOf(save, play.day, other(way)).rounds.length > 0 ? "Continue" : "Sail"} ${other(way)}`}</Key>
								)}
							</>
						)}
					</div>
				)}
			</div>
			<Planet open={sheet === "map"} onClose={() => setSheet(null)} save={save} account={account.door} />
			{account.address && (
				<>
					{/* It shuts before the account's own panel opens, so the focus can still find its way back to the map. */}
					<Sheet title="Account" open={account.open && !account.Account} onClose={() => !account.Account && account.onClose()}>
						<p role="status">{account.words}</p>
					</Sheet>
					{account.Account && (
						<Guard onBreak={account.onBreak}>
							<account.Account
								address={account.address}
								open={account.open}
								onClose={account.onClose}
								save={save}
								days={() => current().days}
								onTake={take}
								onClear={clear}
								onSigned={account.onSigned}
							/>
						</Guard>
					)}
				</>
			)}
			<Past
				open={sheet === "past"}
				onClose={() => setSheet(null)}
				onPick={(to) => {
					setSheet(null);
					void open(to);
				}}
				save={save}
				today={day === null ? 1 : Math.max(day, today())}
			/>
		</div>
	);
}

/** What the two ways are, or what a past day doesn't do. */
function Intro({ late }: { late: boolean }) {
	if (late) return <p>A past day, so your streak stays as it is.</p>;
	return (
		<p>
			<span>Going east, every letter is a sail.</span> <span>Going west, every letter is weight.</span>
		</p>
	);
}

/** Lets the player say that a word we refused is right, and then what came of it. */
function Missed({ sent, onSend }: { sent: Note["sent"]; onSend: () => void }) {
	if (sent === "yes") return " Noted, we'll check it.";
	if (sent === "sending") return " Sending it.";
	return (
		<>
			{sent === "no" && " That didn't send."}{" "}
			<button type="button" onPointerDown={holdFocus} onMouseDown={holdFocus} onClick={onSend}>
				{sent === "no" ? "Try again" : "Did we miss one?"}
			</button>
		</>
	);
}

/** A button cut from the same wood as everything else here. */
function Key({ className = "", type = "button", ...rest }: ComponentProps<"button">) {
	return <button type={type} className={`key ${className}`} {...rest} />;
}
