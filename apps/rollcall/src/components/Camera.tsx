import { useRef, useState } from "react";
import { covered, hint, puzzle, shareText, shoot, type Roll } from "../game/roll.ts";
import { ALL, count } from "../game/schedule.ts";
import { locationName, type Inks } from "../world/hotel.ts";
import { download, Picture } from "./Picture.tsx";

interface Props {
  day: number;
  today: () => number;
  inks: Inks;
  roll: Roll;
  save: (roll: Roll) => void;
}

function windows(mask: number) {
  return (
    Array.from({ length: 12 }, (_, i) => (mask & (1 << i) ? i + 1 : 0))
      .filter(Boolean)
      .join(", ") || "none"
  );
}

function Result({ day, roll }: { day: number; roll: Roll }) {
  const [status, setStatus] = useState("");
  async function share() {
    const text = shareText(day, roll);
    try {
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setStatus("Copied result");
    } catch (err) {
      if (!(err instanceof DOMException && err.name === "AbortError")) setStatus(text);
    }
  }
  return (
    <div className="share">
      <button onClick={share}>Share result</button>
      <p role="status">{status}</p>
    </div>
  );
}

export function Camera({ inks, day, today, roll, save }: Props) {
  const [moment, setMoment] = useState(0);
  const [replace, setReplace] = useState<number | null>(null);
  const [suggestion, setSuggestion] = useState(false);
  const slider = useRef<HTMLInputElement>(null);
  const slotOne = useRef<HTMLButtonElement>(null);
  const saveButton = useRef<HTMLButtonElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const frames = puzzle(day);
  const { shots, first, retakes } = roll;
  const mask = covered(frames, shots);
  const won = mask === ALL;
  const full = shots.length === 3;
  const slot = full ? replace : shots.length;
  const held = covered(
    frames,
    shots.filter((_, i) => i !== slot),
  );
  const frame = frames[moment]!;
  const gain = count(frame & ~held);
  const projected = count(frame | held);
  const duplicate = shots.includes(moment);

  function move(t: number) {
    setSuggestion(false);
    setMoment((t + 12) % 12);
  }
  function suggest() {
    const step = hint(frames, shots);
    if (!step) return;
    if (!roll.hinted) save({ ...roll, hinted: true });
    setMoment(step.moment);
    if (full) setReplace(step.slot);
    setSuggestion(true);
  }
  function capture() {
    if (slot === null || duplicate || won) return;
    const next = shoot(day, today(), roll, moment, slot);
    save(next);
    setSuggestion(false);
    setReplace(null);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      view.current?.animate([{ opacity: 0.45 }, { opacity: 1 }], { duration: 150 });
    }
    requestAnimationFrame(() => {
      const target = covered(frames, next.shots) === ALL ? saveButton : next.shots.length === 3 ? slotOne : slider;
      target.current?.focus({ preventScroll: true });
    });
  }
  const message = won
    ? "Everyone’s here!"
    : suggestion
      ? "Try this moment."
      : slot === null
        ? "Choose a photo below to replace."
        : full
          ? "Checks show who stays in the other two photos."
          : shots.length
            ? "Each Bruh counts once. Checks mark who you’ve got."
            : "Slide through time to see who’s at the window.";
  return (
    <>
      <p className="rule">{won ? "Your group portrait is in the album." : "Get all 12 Bruhs in three photos."}</p>
      <div className="finder" ref={view}>
        <Picture
          inks={inks}
          day={day}
          moment={won ? 0 : moment}
          mask={won ? ALL : frame}
          marked={won ? 0 : held}
          label={
            won
              ? "Group portrait at " + locationName(day)
              : "Windows numbered left to right, top to bottom. In view " +
                windows(frame) +
                ". Already covered " +
                windows(held) +
                "."
          }
        />
        {!won && (
          <div className="corners" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
        )}
      </div>
      <div className="row readout" aria-live="polite">
        <strong>{count(mask)}/12 Bruhs</strong>
        <span>{won ? locationName(day) : "Moment " + (moment + 1) + " of 12"}</span>
      </div>
      {!won && (
        <div className="timeline">
          <button aria-label="Previous moment" onClick={() => move(moment - 1)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M13 4 7 10l6 6" />
            </svg>
          </button>
          <div className="track">
            <div className="ticks" aria-hidden="true">
              {frames.map((_, i) => (
                <i key={i} data-taken={shots.includes(i)} />
              ))}
            </div>
            <input
              type="range"
              min={0}
              max={11}
              value={moment}
              ref={slider}
              aria-label="Moment"
              aria-valuetext={moment + 1 + " of 12, windows " + windows(frame) + ", " + gain + " new"}
              onChange={(e) => move(Number(e.target.value))}
            />
          </div>
          <button aria-label="Next moment" onClick={() => move(moment + 1)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="m7 4 6 6-6 6" />
            </svg>
          </button>
        </div>
      )}
      {won ? (
        <button ref={saveButton} className="shutter" onClick={() => download(inks, day)}>
          Save portrait
        </button>
      ) : (
        <button className="shutter" disabled={duplicate || slot === null || gain === 0} onClick={capture}>
          <svg viewBox="0 0 24 22" aria-hidden="true">
            <path d="M2 6h5l2-3h6l2 3h5v14H2z" />
            <circle cx="12" cy="12.5" r="4" />
          </svg>
          {slot === null
            ? "Select a photo"
            : duplicate
              ? "Pick a new moment"
              : gain === 0
                ? "No new faces"
                : full
                  ? "Retake for " + projected + "/12"
                  : "Take photo (+" + gain + ")"}
        </button>
      )}
      <p className="tip" role="status">
        {message}
      </p>
      <div className="grid-three" aria-label="Your three photos">
        {[0, 1, 2].map((i) => {
          const t = shots[i];
          if (t === undefined)
            return (
              <div key={i} className="slot blank">
                {i + 1}
              </div>
            );
          const photo = (
            <>
              <Picture inks={inks} day={day} moment={t} mask={frames[t]!} />
              <span>{t + 1}</span>
            </>
          );
          if (!full || won)
            return (
              <div className="slot" key={i} role="img" aria-label={"Photo " + (i + 1) + ", moment " + (t + 1)}>
                {photo}
              </div>
            );
          return (
            <button
              key={i}
              className="slot"
              ref={i === 0 ? slotOne : null}
              aria-pressed={replace === i}
              aria-label={"Replace photo " + (i + 1) + ", moment " + (t + 1) + ", windows " + windows(frames[t]!)}
              onClick={() => {
                setReplace(replace === i ? null : i);
                setSuggestion(false);
                slider.current?.focus({ preventScroll: true });
              }}
            >
              {photo}
            </button>
          );
        })}
      </div>
      <div className="row tools">
        <span>
          {first === null ? shots.length + " of 3 photos" : "First score " + first + "/12"}
          {retakes > 0 && " / " + retakes + (retakes === 1 ? " retake" : " retakes")}
        </span>
        {!won && <button onClick={suggest}>Hint</button>}
        {first !== null && <Result day={day} roll={roll} key={retakes} />}
      </div>
    </>
  );
}
