import { type Ref, useEffect, useRef, useState } from "react";
import { NAMES, landOf } from "../game/lands.ts";
import { type Play, farOf } from "../game/rules.ts";
import Sheet from "./Sheet.tsx";

interface Props {
	open: boolean;
	onClose: () => void;
	play: Play;
	/** What goes with the picture, or on its own. */
	text: string;
	address: string;
	/** The picture or the text has gone somewhere. */
	onShared: () => void;
}
type Picture = { state: "making" } | { state: "failed" } | { state: "ready"; file: File; url: string };
type Sent = "text" | "picture" | "no text" | "no picture" | null;

const touch = () => matchMedia("(pointer: coarse)").matches;
/** The player changed their mind, or pressed again with the phone's own panel already up. */
const stopped = (error: unknown) => error instanceof DOMException && ["AbortError", "InvalidStateError"].includes(error.name);

/**
 * The voyage's picture. It's made ahead of any press, because a browser only lets a page share or copy
 * straight after one.
 */
function usePicture({ day, way, rounds }: Play, address: string): Picture {
	const [picture, setPicture] = useState<Picture>({ state: "making" });
	useEffect(() => {
		let gone = false;
		let url = "";
		setPicture({ state: "making" });
		const make = async () => {
			try {
				const { pictureOf } = await import("../world/picture.ts");
				if (gone) return;
				const font = getComputedStyle(document.documentElement).getPropertyValue("--font-pixel");
				const blob = await pictureOf({ day, way, rounds }, font, { title: `Longidude ${day}`, address });
				if (gone) return;
				url = URL.createObjectURL(blob);
				setPicture({ state: "ready", url, file: new File([blob], `longidude-${day}-${way}.png`, { type: "image/png" }) });
			} catch {
				if (!gone) setPicture({ state: "failed" });
			}
		};
		// Drawing it holds everything up for a moment, so the panel gets on the screen first.
		const soon = setTimeout(() => void make(), 50);
		return () => {
			gone = true;
			clearTimeout(soon);
			if (url) URL.revokeObjectURL(url);
		};
	}, [day, way, rounds, address]);
	return picture;
}

/** The voyage as a picture and as text, and the ways to send them. */
export default function Share({ open, onClose, play, text, address, onShared }: Props) {
	const top = useRef<HTMLDivElement>(null);
	// A dialog goes to its first button that can be pressed, which in a small window is past the picture.
	useEffect(() => {
		if (!open || !top.current) return;
		top.current.focus({ preventScroll: true });
		top.current.closest("dialog")?.scrollTo(0, 0);
	}, [open]);
	return (
		<Sheet title="Share" open={open} onClose={onClose}>
			{open && <Panel ref={top} play={play} text={text} address={address} onShared={onShared} />}
		</Sheet>
	);
}

function Panel({ play: now, text, address, onShared, ref }: Pick<Props, "play" | "text" | "address" | "onShared"> & { ref: Ref<HTMLDivElement> }) {
	// A voyage that's over doesn't change, but a save from another tab makes it anew, which would draw it again.
	const [play] = useState(now);
	const picture = usePicture(play, address);
	const [sent, setSent] = useState<Sent>(null);
	useEffect(() => {
		if (sent !== "text" && sent !== "picture") return;
		const timer = setTimeout(() => setSent(null), 2500);
		return () => clearTimeout(timer);
	}, [sent]);
	const words = useRef<HTMLParagraphElement>(null);
	const ready = picture.state === "ready" ? picture : null;
	const [sends] = useState(() => touch() && Boolean(navigator.share));
	const [copies] = useState(() => typeof ClipboardItem === "function" && Boolean(navigator.clipboard?.write));

	const copyText = async () => {
		try {
			await navigator.clipboard.writeText(text);
			setSent("text");
			onShared();
		} catch {
			if (words.current) getSelection()?.selectAllChildren(words.current);
			setSent("no text");
		}
	};
	const copyPicture = async () => {
		if (!ready) return;
		try {
			await navigator.clipboard.write([new ClipboardItem({ "image/png": ready.file })]);
			setSent("picture");
			onShared();
		} catch {
			setSent("no picture");
		}
	};
	const send = async () => {
		setSent(null);
		const both = ready && { files: [ready.file], text };
		try {
			await navigator.share(both && navigator.canShare?.(both) ? both : { text });
			onShared();
		} catch (error) {
			if (!stopped(error)) await copyText();
		}
	};

	return (
		<div ref={ref} className="post" tabIndex={-1}>
			<div className="shot" data-failed={picture.state === "failed" || undefined}>
				{ready && <img src={ready.url} alt={`The raft at ${NAMES[landOf(play.way, farOf(play.rounds, play.day))]}, with a boat for each answer.`} />}
				{picture.state === "making" && <p role="status">Drawing your picture.</p>}
				{picture.state === "failed" && <p role="alert">The picture couldn't be drawn. You can still share the text.</p>}
			</div>
			<div>
				<p ref={words} className="message">
					{text}
				</p>
				<div className="row">
					{sends && (
						<button type="button" className="key" onClick={send} disabled={picture.state === "making"}>
							Share
						</button>
					)}
					{!sends && copies && picture.state !== "failed" && (
						<button type="button" className="key" onClick={copyPicture} disabled={!ready}>
							{sent === "picture" ? "Copied" : "Copy picture"}
						</button>
					)}
					<button type="button" className="key dark" onClick={copyText}>
						{sent === "text" ? "Copied" : "Copy text"}
					</button>
					{!sends && ready && (
						<a className="key dark" href={ready.url} download={ready.file.name} onClick={onShared}>
							Save picture
						</a>
					)}
				</div>
				<p role="status" className={sent === "no text" || sent === "no picture" ? undefined : "sr-only"}>
					{sent === "no text" ? "Copying didn't work, but the text is selected for you." : sent === "no picture" ? "Copying didn't work. You can save it instead." : sent ? `Copied the ${sent}.` : ""}
				</p>
			</div>
		</div>
	);
}
