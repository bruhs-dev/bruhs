import { useEffect, useRef, useState } from "react";
import { dayNumber, label, read, KEY, empty, type Days, type Roll } from "../game/roll.ts";
import type { Inks } from "../world/hotel.ts";
import { Album } from "./Album.tsx";
import { Camera } from "./Camera.tsx";

function todayNumber() {
  if (import.meta.env.DEV) {
    const d = Number(new URLSearchParams(location.search).get("day"));
    if (Number.isInteger(d) && d > 0 && d <= 10000) return d;
  }
  return dayNumber();
}

function load() {
  try {
    return read(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export default function RollCall({ inks }: { inks: Inks }) {
  const [today, setToday] = useState(todayNumber);
  const [day, setDay] = useState(today);
  const [book, setBook] = useState<Days | null>(load);
  const [offline, setOffline] = useState(book === null);
  const days = book ?? {};
  const roll = days[day] ?? empty;
  const dialog = useRef<HTMLDialogElement>(null);
  const [album, setAlbum] = useState(false);

  useEffect(() => {
    const update = () => setToday(todayNumber());
    const sync = (event: StorageEvent) => {
      if (!offline && (event.key === KEY || event.key === null)) setBook(load());
    };
    const next = new Date();
    next.setHours(24, 0, 0, 0);
    const timer = setTimeout(update, next.getTime() - Date.now() + 50);
    window.addEventListener("storage", sync);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("storage", sync);
      document.removeEventListener("visibilitychange", update);
    };
  }, [offline, today]);

  function save(next: Roll) {
    const stored = offline ? null : load();
    // Don't replace another tab's newer roll with a shot from a stale screen.
    if (stored && JSON.stringify(stored[day] ?? empty) !== JSON.stringify(roll)) {
      setBook(stored);
      return;
    }
    const updated = { ...(stored ?? days), [day]: next };
    setBook(updated);
    if (!stored) {
      setOffline(true);
      return;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 1, days: updated }));
    } catch {
      setOffline(true);
    }
  }
  function open(d: number) {
    setDay(d);
    dialog.current?.close();
  }
  function show(isAlbum: boolean) {
    setAlbum(isAlbum);
    dialog.current?.showModal();
  }
  return (
    <>
      <nav className="row" aria-label="Game navigation">
        <a href="/">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M7 3 2 8l5 5M2 8h12" />
          </svg>
          All games
        </a>
        <button onClick={() => show(true)}>Album</button>
        <button onClick={() => show(false)}>How to play</button>
      </nav>
      <header className="row">
        <h1>Roll Call</h1>
        <span>
          #{day} / {label(day)}
        </span>
      </header>
      {day !== today && (
        <button className="today" onClick={() => open(today)}>
          Play today’s puzzle
        </button>
      )}
      {offline && <p role="status">Browser storage unavailable. Progress lasts until you leave.</p>}
      <Camera key={day} day={day} today={todayNumber} inks={inks} roll={roll} save={save} />
      <dialog ref={dialog} aria-labelledby="panel-title">
        <div className="row">
          <h2 id="panel-title">{album ? "Album" : "How to play"}</h2>
          <button onClick={() => dialog.current?.close()}>Close</button>
        </div>
        {album ? (
          <Album inks={inks} days={days} today={today} open={open} />
        ) : (
          <>
            <p>
              Each Bruh has a window. They appear at different moments. Get all 12 in three photos to unlock a
              group portrait.
            </p>
            <ol role="list">
              <li>Drag the slider or use the arrows to look through 12 moments.</li>
              <li>Take three photos. Each Bruh counts once. Checks mark the ones you’ve caught.</li>
              <li>Missing someone? Choose a photo to replace, find a better moment and take another shot.</li>
            </ol>
            <p>
              Your first three shots set your score and count toward your streak. Retake as often as you like.
              Hints count as help on shared results.
            </p>
            <p>
              Everyone gets the same puzzle each day. A new one arrives at local midnight. Your album stays in this
              browser.
            </p>
          </>
        )}
      </dialog>
    </>
  );
}
