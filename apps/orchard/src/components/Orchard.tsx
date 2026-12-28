import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BIOMES, type BiomeKey } from "../game/biomes.ts";
import { clock, dayNumber, isWeekend, months, shortDate, untilTomorrow } from "../game/calendar.ts";
import type { Puzzle } from "../game/generator.ts";
import {
  analyzeBoard,
  autoPegTargets,
  type BoardState,
  type CellValue,
  cloneBoard,
  emptyBoard,
  findHint,
  shareText,
} from "../game/rules.ts";
import {
  bestStreak,
  flattenBoard,
  inflateBoard,
  loadSave,
  type Save,
  streak,
  totalSolved,
  writeSave,
} from "../game/save.ts";
import { puzzleForDay } from "../game/seeds.ts";
import {
  buildTerrain,
  canvasSizeFor,
  type CellAnim,
  PAD,
  type Particle,
  renderBoard,
  spawnParticles,
  tileSizeFor,
} from "../world/board.ts";
import { clearFruitCache, fruitSprite } from "../world/fruit.ts";
import { col, dress } from "../world/ink.ts";
import { setSoundEnabled, sfxConflict, sfxErase, sfxHint, sfxPeg, sfxPlant, sfxWin } from "../world/notes.ts";

interface Props {
  inks: Record<string, string>;
}

/** Small crisp pixel fruit icon for each patch pill in the legend. */
function FruitIcon({ biome }: { biome: BiomeKey }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const g = c.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, 14, 14);
    const sp = fruitSprite(biome);
    g.drawImage(sp, Math.floor((14 - sp.width) / 2), Math.floor((14 - sp.height) / 2));
  }, [biome]);
  return <canvas ref={ref} width={14} height={14} aria-hidden="true" />;
}

function initialDay(today: number): number {
  if (typeof window === "undefined") return today;
  if (import.meta.env.DEV) {
    const param = Number(new URLSearchParams(window.location.search).get("day"));
    if (Number.isInteger(param) && param >= 1) return param;
  }
  return today;
}

export default function Orchard({ inks }: Props) {
  // Dress the pixel ink system synchronously before any sprite or terrain is drawn.
  useMemo(() => {
    dress(inks);
    clearFruitCache();
  }, [inks]);

  const [today, setToday] = useState<number>(() => Math.max(1, dayNumber(new Date())));
  const [day, setDay] = useState<number>(() => initialDay(Math.max(1, dayNumber(new Date()))));
  const [save, setSave] = useState<Save>(() => loadSave());
  const puzzle: Puzzle = useMemo(() => puzzleForDay(day), [day]);

  const [board, setBoard] = useState<BoardState>(() => {
    const rec = save.days[String(day)];
    return (rec ? inflateBoard(rec.cells, puzzle.n) : null) ?? emptyBoard(puzzle.n);
  });
  const [history, setHistory] = useState<BoardState[]>([]);
  const [solved, setSolved] = useState<boolean>(() => Boolean(save.days[String(day)]?.solved));
  const [elapsedMs, setElapsedMs] = useState<number>(() => save.days[String(day)]?.elapsedMs ?? 0);
  const [hintsUsed, setHintsUsed] = useState<number>(() => save.days[String(day)]?.hints ?? 0);
  const [statusNote, setStatusNote] = useState<{ text: string; tone: "" | "err" | "ok" | "hint" } | null>(null);
  const [highlightPatch, setHighlightPatch] = useState<number>(-1);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [nextIn, setNextIn] = useState<string>(() => clock(untilTomorrow(new Date())));

  const soundOn = save.prefs.sound;
  const autoMark = save.prefs.autoMark;
  const tapMode = save.prefs.tapMode;

  useEffect(() => {
    setSoundEnabled(soundOn);
  }, [soundOn]);

  // Refs for the 60fps canvas animation loop and pointer drag gestures.
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const terrainRef = useRef<HTMLCanvasElement | null>(null);
  const boardRef = useRef(board);
  const puzzleRef = useRef(puzzle);
  const solvedRef = useRef(solved);
  const hoverRef = useRef<[number, number] | null>(null);
  const focusRef = useRef<[number, number]>([0, 0]);
  const highlightRef = useRef(highlightPatch);
  const hintCellRef = useRef<{ r: number; c: number; until: number } | null>(null);
  const animsRef = useRef<Map<string, CellAnim>>(new Map());
  const particlesRef = useRef<Particle[]>([]);
  const winTimeRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);
  const sessionStartRef = useRef<number>(0);
  const baseElapsedRef = useRef<number>(elapsedMs);

  // Drag state
  const dragRef = useRef<{
    active: boolean;
    action: CellValue;
    startCell: [number, number] | null;
    moved: boolean;
    pushedUndo: boolean;
  }>({ active: false, action: 1, startCell: null, moved: false, pushedUndo: false });

  boardRef.current = board;
  puzzleRef.current = puzzle;
  solvedRef.current = solved;
  highlightRef.current = highlightPatch;

  const analysis = useMemo(() => analyzeBoard(puzzle, board), [puzzle, board]);
  const analysisRef = useRef(analysis);
  analysisRef.current = analysis;

  // Rebuild static pixel terrain when switching days.
  useEffect(() => {
    terrainRef.current = buildTerrain(puzzle);
  }, [puzzle]);

  // Load saved state whenever `day` changes.
  useEffect(() => {
    const currentSave = loadSave();
    setSave(currentSave);
    const rec = currentSave.days[String(day)];
    const restored = (rec ? inflateBoard(rec.cells, puzzle.n) : null) ?? emptyBoard(puzzle.n);
    setBoard(restored);
    setHistory([]);
    setSolved(Boolean(rec?.solved));
    setElapsedMs(rec?.elapsedMs ?? 0);
    setHintsUsed(rec?.hints ?? 0);
    setStatusNote(null);
    setCopied(false);
    setHighlightPatch(-1);
    hintCellRef.current = null;
    animsRef.current.clear();
    particlesRef.current = [];
    focusRef.current = [0, 0];
    baseElapsedRef.current = rec?.elapsedMs ?? 0;
    sessionStartRef.current = 0;
    winTimeRef.current = rec?.solved ? performance.now() - 2000 : 0;
  }, [day, puzzle.n]);

  // Midnight rollover check and countdown timer.
  useEffect(() => {
    const id = window.setInterval(() => {
      const now = new Date();
      const currentToday = Math.max(1, dayNumber(now));
      if (currentToday !== today) {
        setToday(currentToday);
      }
      setNextIn(clock(untilTomorrow(now)));
    }, 1000);
    return () => window.clearInterval(id);
  }, [today]);

  // Live solve timer while playing.
  useEffect(() => {
    if (solved) return;
    const id = window.setInterval(() => {
      if (sessionStartRef.current > 0 && !document.hidden) {
        setElapsedMs(baseElapsedRef.current + (performance.now() - sessionStartRef.current));
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [solved]);

  // Pause clock cleanly when tab is hidden.
  useEffect(() => {
    const onVis = () => {
      if (document.hidden && sessionStartRef.current > 0 && !solvedRef.current) {
        baseElapsedRef.current += performance.now() - sessionStartRef.current;
        sessionStartRef.current = 0;
        setElapsedMs(baseElapsedRef.current);
      } else if (!document.hidden && !solvedRef.current && baseElapsedRef.current > 0) {
        sessionStartRef.current = performance.now();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Main pixel-art render loop.
  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const loop = (now: number) => {
      const canvas = canvasRef.current;
      const terrain = terrainRef.current;
      if (canvas && terrain) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const cursor = hoverRef.current ?? (document.activeElement === canvas ? focusRef.current : null);
          renderBoard(ctx, {
            puzzle: puzzleRef.current,
            board: boardRef.current,
            analysis: analysisRef.current,
            terrain,
            now,
            solved: solvedRef.current,
            winTime: winTimeRef.current,
            reducedMotion: reducedMotionRef.current,
            cursor,
            highlightPatch: highlightRef.current,
            hintCell: hintCellRef.current,
            anims: animsRef.current,
            particles: particlesRef.current,
          });
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const persistDay = useCallback(
    (nextBoard: BoardState, nextSolved: boolean, nextElapsed: number, nextHints: number, nextPrefs?: Save["prefs"]) => {
      setSave((prev) => {
        const next: Save = {
          v: 1,
          prefs: nextPrefs ?? prev.prefs,
          days: {
            ...prev.days,
            [String(day)]: {
              cells: flattenBoard(nextBoard),
              elapsedMs: Math.round(nextElapsed),
              hints: nextHints,
              solved: nextSolved,
              late: day < today,
            },
          },
        };
        writeSave(next);
        return next;
      });
    },
    [day, today],
  );

  const updatePref = useCallback(<K extends keyof Save["prefs"]>(key: K, value: Save["prefs"][K]) => {
    setSave((prev) => {
      const next: Save = { ...prev, prefs: { ...prev.prefs, [key]: value } };
      writeSave(next);
      return next;
    });
  }, []);

  const applyCell = useCallback(
    (r: number, c: number, val: CellValue, { recordUndo = true, playSound = true } = {}) => {
      if (solvedRef.current) return;
      const current = boardRef.current;
      if (current[r]![c] === val) return;

      if (sessionStartRef.current === 0) sessionStartRef.current = performance.now();
      if (recordUndo) {
        setHistory((h) => [...h.slice(-79), cloneBoard(current)]);
      }

      const next = cloneBoard(current);
      next[r]![c] = val;
      hintCellRef.current = null;
      setStatusNote(null);

      const p = puzzleRef.current;
      const reg = p.grid[r]![c]!;
      const now = performance.now();
      if (val === 2) {
        animsRef.current.set(`${r},${c}`, { kind: "plant", t0: now });
        if (autoMark) {
          for (const [ar, ac] of autoPegTargets(p, next, r, c)) {
            next[ar]![ac] = 1;
          }
        }
        if (!reducedMotionRef.current) {
          spawnParticles(particlesRef.current, p.n, r, c, BIOMES[reg]!.spark, 7, 1);
        }
      } else if (val === 1) {
        animsRef.current.set(`${r},${c}`, { kind: "peg", t0: now });
      }

      const nextInfo = analyzeBoard(p, next);
      const currentElapsed =
        sessionStartRef.current > 0 ? baseElapsedRef.current + (now - sessionStartRef.current) : baseElapsedRef.current;

      boardRef.current = next;
      setBoard(next);

      if (nextInfo.isWin) {
        solvedRef.current = true;
        winTimeRef.current = now;
        baseElapsedRef.current = currentElapsed;
        sessionStartRef.current = 0;
        setSolved(true);
        setElapsedMs(currentElapsed);
        setStatusNote({ text: "Every fruit patch has its Bruh.", tone: "ok" });
        if (playSound) sfxWin();
        if (!reducedMotionRef.current) {
          for (let row = 0; row < p.n; row++) {
            const colIdx = p.solution[row]!;
            spawnParticles(particlesRef.current, p.n, row, colIdx, "durian-200", 8, 1.4);
            spawnParticles(particlesRef.current, p.n, row, colIdx, BIOMES[p.grid[row]![colIdx]!]!.spark, 6, 1.2);
          }
        }
        persistDay(next, true, currentElapsed, hintsUsed);
      } else {
        if (playSound) {
          if (val === 2 && nextInfo.badCells.has(`${r},${c}`)) sfxConflict();
          else if (val === 2) sfxPlant(nextInfo.bruhs.length);
          else if (val === 1) sfxPeg();
          else sfxErase();
        }
        persistDay(next, false, currentElapsed, hintsUsed);
      }
    },
    [autoMark, hintsUsed, persistDay],
  );

  const undo = useCallback(() => {
    if (solvedRef.current) return;
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1]!;
      boardRef.current = last;
      setBoard(last);
      hintCellRef.current = null;
      setStatusNote(null);
      sfxErase();
      persistDay(last, false, elapsedMs, hintsUsed);
      return prev.slice(0, -1);
    });
  }, [elapsedMs, hintsUsed, persistDay]);

  const clearBoard = useCallback(() => {
    const clean = emptyBoard(puzzle.n);
    boardRef.current = clean;
    solvedRef.current = false;
    setBoard(clean);
    setHistory([]);
    setSolved(false);
    setStatusNote(null);
    setCopied(false);
    hintCellRef.current = null;
    animsRef.current.clear();
    particlesRef.current = [];
    if (solved) {
      baseElapsedRef.current = 0;
      sessionStartRef.current = 0;
      setElapsedMs(0);
      setHintsUsed(0);
      persistDay(clean, false, 0, 0);
    } else {
      persistDay(clean, false, elapsedMs, hintsUsed);
    }
    sfxErase();
  }, [elapsedMs, hintsUsed, persistDay, puzzle.n, solved]);

  const triggerHint = useCallback(() => {
    if (solvedRef.current) return;
    const hint = findHint(puzzleRef.current, boardRef.current);
    if (!hint) return;
    const nextHints = hintsUsed + 1;
    setHintsUsed(nextHints);
    hintCellRef.current = { r: hint.r, c: hint.c, until: performance.now() + 2800 };
    setStatusNote({ text: hint.message, tone: "hint" });
    if (hint.kind === "mistake") sfxConflict();
    else sfxHint();
    persistDay(boardRef.current, false, elapsedMs, nextHints);
  }, [elapsedMs, hintsUsed, persistDay]);

  const cellFromPointer = (e: React.PointerEvent<HTMLCanvasElement> | React.MouseEvent<HTMLCanvasElement>): [number, number] | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const size = canvasSizeFor(puzzle.n);
    const tile = tileSizeFor(puzzle.n);
    const px = ((e.clientX - rect.left) / rect.width) * size;
    const py = ((e.clientY - rect.top) / rect.height) * size;
    const c = Math.floor((px - PAD) / tile);
    const r = Math.floor((py - PAD) / tile);
    if (r < 0 || r >= puzzle.n || c < 0 || c >= puzzle.n) return null;
    return [r, c];
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button === 2 || solvedRef.current) return;
    const cell = cellFromPointer(e);
    if (!cell) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const [r, c] = cell;
    focusRef.current = [r, c];
    hoverRef.current = [r, c];
    dragRef.current = {
      active: true,
      action: boardRef.current[r]![c] === 1 ? 0 : 1,
      startCell: [r, c],
      moved: false,
      pushedUndo: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cell = cellFromPointer(e);
    hoverRef.current = cell;
    const drag = dragRef.current;
    if (!drag.active || !cell || solvedRef.current) return;
    const [r, c] = cell;
    if (drag.startCell && r === drag.startCell[0] && c === drag.startCell[1]) return;

    if (!drag.moved) {
      drag.moved = true;
      const [sr, sc] = drag.startCell!;
      if (boardRef.current[sr]![sc] !== 2 && boardRef.current[sr]![sc] !== drag.action) {
        setHistory((h) => [...h.slice(-79), cloneBoard(boardRef.current)]);
        drag.pushedUndo = true;
        applyCell(sr, sc, drag.action, { recordUndo: false, playSound: true });
      }
    }
    if (boardRef.current[r]![c] !== 2 && boardRef.current[r]![c] !== drag.action) {
      if (!drag.pushedUndo) {
        setHistory((h) => [...h.slice(-79), cloneBoard(boardRef.current)]);
        drag.pushedUndo = true;
      }
      applyCell(r, c, drag.action, { recordUndo: false, playSound: true });
    }
  };

  const onPointerUp = () => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    if (drag.moved || solvedRef.current || !drag.startCell) return;
    const [r, c] = drag.startCell;
    const cur = boardRef.current[r]![c]!;
    if (tapMode === "plant") {
      applyCell(r, c, cur === 2 ? 0 : 2);
    } else {
      applyCell(r, c, ((cur + 1) % 3) as CellValue);
    }
  };

  const onContextMenu = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (solvedRef.current) return;
    const cell = cellFromPointer(e);
    if (!cell) return;
    const [r, c] = cell;
    applyCell(r, c, boardRef.current[r]![c] === 2 ? 0 : 2);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    const n = puzzle.n;
    let [r, c] = focusRef.current;
    if (e.key === "ArrowUp") {
      r = (r + n - 1) % n;
      e.preventDefault();
    } else if (e.key === "ArrowDown") {
      r = (r + 1) % n;
      e.preventDefault();
    } else if (e.key === "ArrowLeft") {
      c = (c + n - 1) % n;
      e.preventDefault();
    } else if (e.key === "ArrowRight") {
      c = (c + 1) % n;
      e.preventDefault();
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!solvedRef.current) {
        const cur = boardRef.current[r]![c]!;
        applyCell(r, c, tapMode === "plant" ? (cur === 2 ? 0 : 2) : (((cur + 1) % 3) as CellValue));
      }
    } else if (e.key.toLowerCase() === "x") {
      if (!solvedRef.current) applyCell(r, c, boardRef.current[r]![c] === 1 ? 0 : 1);
    } else if (e.key.toLowerCase() === "b") {
      if (!solvedRef.current) applyCell(r, c, boardRef.current[r]![c] === 2 ? 0 : 2);
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      undo();
    }
    focusRef.current = [r, c];
  };

  const currentStreakCount = useMemo(() => streak(save, today), [save, today]);
  const bestStreakCount = useMemo(() => bestStreak(save), [save]);
  const solvedTotal = useMemo(() => totalSolved(save), [save]);
  const shareBody = useMemo(() => shareText(day, puzzle.n, elapsedMs, hintsUsed), [day, puzzle.n, elapsedMs, hintsUsed]);
  const monthList = useMemo(() => months(Math.max(today, day)), [today, day]);

  const copyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareBody);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const derivedStatus = useMemo((): { text: string; tone: "" | "err" | "ok" | "hint" } => {
    if (statusNote) return statusNote;
    if (solved) return { text: "Every fruit patch has its Bruh.", tone: "ok" };
    if (analysis.reason) return { text: analysis.reason, tone: "err" };
    if (analysis.bruhs.length === 0) {
      return { text: "Tap to mark a peg, tap again to plant a Bruh. Drag to mark fast.", tone: "" };
    }
    const left = puzzle.n - analysis.bruhs.length;
    return { text: left === 1 ? "1 Bruh left to plant." : `${left} Bruhs left to plant.`, tone: "" };
  }, [analysis.bruhs.length, analysis.reason, puzzle.n, solved, statusNote]);

  const size = canvasSizeFor(puzzle.n);
  const weekend = isWeekend(day);
  const isPast = day < today;

  return (
    <div className="orchard-shell">
      <header className="orchard-top">
        <div>
          <h1 className="orchard-title">Orchard</h1>
          <p className="orchard-sub">One Bruh per row, column, and patch. Never touching.</p>
        </div>
        <div className="orchard-stats">
          <div className="orchard-chip" data-kind="count" aria-label={`${analysis.bruhs.length} of ${puzzle.n} Bruhs planted`}>
            {analysis.bruhs.length}/{puzzle.n}
          </div>
          <div className="orchard-chip" aria-label={`Elapsed time ${clock(elapsedMs)}`}>
            {clock(elapsedMs)}
          </div>
          <button
            type="button"
            className="orchard-icon-btn"
            aria-pressed={soundOn}
            aria-label={soundOn ? "Mute sound" : "Turn on sound"}
            title={soundOn ? "Sound on" : "Sound off"}
            onClick={() => updatePref("sound", !soundOn)}
          >
            {soundOn ? "♪" : "×"}
          </button>
        </div>
      </header>

      <div className="orchard-bar">
        <div className="orchard-bar-group">
          <span>{isPast ? shortDate(day) : `Day ${day}`}</span>
          <span>
            {puzzle.n}×{puzzle.n} {weekend ? "Full Grove" : "Daily"}
          </span>
        </div>
        <div className="orchard-bar-group">
          {currentStreakCount > 0 && <span>{currentStreakCount}d streak</span>}
          {isPast ? (
            <button type="button" className="orchard-link-btn" onClick={() => setDay(today)}>
              Today
            </button>
          ) : null}
          {Math.max(today, day) > 1 && (
            <button type="button" className="orchard-link-btn" onClick={() => setDrawerOpen(true)}>
              Past days
            </button>
          )}
        </div>
      </div>

      <div className="orchard-stage">
        <canvas
          ref={canvasRef}
          className="orchard-board"
          width={size}
          height={size}
          tabIndex={0}
          aria-label={`Orchard day ${day}, ${puzzle.n} by ${puzzle.n} board. Arrow keys move, Space cycles empty, peg, and Bruh.`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={() => {
            hoverRef.current = null;
          }}
          onContextMenu={onContextMenu}
          onKeyDown={onKeyDown}
        />
      </div>

      <div className="orchard-legend" aria-label="Fruit patches">
        {BIOMES.slice(0, puzzle.n).map((b, reg) => {
          const state = analysis.badPatches.has(reg)
            ? "bad"
            : analysis.donePatches.has(reg)
              ? "done"
              : "idle";
          return (
            <button
              key={b.key}
              type="button"
              className="orchard-pill"
              data-state={state}
              data-lit={highlightPatch === reg}
              style={{ ["--patch-col" as string]: col(b.mid) }}
              aria-label={`Highlight ${b.name} patch`}
              onPointerEnter={() => setHighlightPatch(reg)}
              onPointerLeave={() => setHighlightPatch(-1)}
              onClick={() => setHighlightPatch((cur) => (cur === reg ? -1 : reg))}
            >
              <span className="orchard-swatch" aria-hidden="true" />
              <FruitIcon biome={b.key} />
              <span>{b.name}</span>
            </button>
          );
        })}
      </div>

      <p className="orchard-status" data-tone={derivedStatus.tone} role="status" aria-live="polite">
        {derivedStatus.text}
      </p>

      {solved && (
        <section className="orchard-win" aria-live="polite">
          <div className="orchard-win-head">
            <strong>Orchard in bloom</strong>
            <span>
              {clock(elapsedMs)}, {hintsUsed === 0 ? "no hints" : hintsUsed === 1 ? "1 hint" : `${hintsUsed} hints`}
            </span>
          </div>
          <pre className="orchard-share-box">{shareBody}</pre>
          <div className="orchard-win-actions" data-single={!isPast && Math.max(today, day) <= 1}>
            <button type="button" className="orchard-btn" data-tone="primary" onClick={copyShare}>
              {copied ? "Copied" : "Copy result"}
            </button>
            {(isPast || Math.max(today, day) > 1) && (
              <button type="button" className="orchard-btn" onClick={() => (isPast ? setDay(today) : setDrawerOpen(true))}>
                {isPast ? "Today" : "Past days"}
              </button>
            )}
          </div>
          {!isPast && <p className="orchard-win-next">Next orchard in {nextIn}</p>}
        </section>
      )}

      <div className="orchard-controls">
        <div className="orchard-mode" role="group" aria-label="Tap action">
          <button
            type="button"
            className="orchard-mode-btn"
            aria-pressed={tapMode === "cycle"}
            onClick={() => updatePref("tapMode", "cycle")}
          >
            Cycle
          </button>
          <button
            type="button"
            className="orchard-mode-btn"
            aria-pressed={tapMode === "plant"}
            onClick={() => updatePref("tapMode", "plant")}
          >
            Plant
          </button>
        </div>

        <div className="orchard-actions">
          <button type="button" className="orchard-btn" disabled={history.length === 0 || solved} onClick={undo}>
            Undo
          </button>
          <button type="button" className="orchard-btn" disabled={solved} onClick={triggerHint}>
            Hint
          </button>
          <button type="button" className="orchard-btn" onClick={clearBoard}>
            Clear
          </button>
        </div>
      </div>

      <footer className="orchard-foot">
        <label>
          <input
            type="checkbox"
            checked={autoMark}
            onChange={(e) => updatePref("autoMark", e.currentTarget.checked)}
          />
          Auto-peg around Bruhs
        </label>
        <div className="orchard-foot-links">
          <a href="/">Games</a>
          <span>
            by <a href="https://bruhs.dev">bruhs</a>
          </span>
        </div>
      </footer>

      {drawerOpen && (
        <div
          className="orchard-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Past orchards"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="orchard-drawer">
            <div className="orchard-drawer-head">
              <h2>Past days</h2>
              <button type="button" className="orchard-btn" onClick={() => setDrawerOpen(false)}>
                Close
              </button>
            </div>
            <div className="orchard-bar-group orchard-sub">
              <span>{solvedTotal} solved</span>
              <span>streak {currentStreakCount}</span>
              <span>best {bestStreakCount}</span>
            </div>
            {monthList.map((m) => (
              <div key={m.name} className="orchard-month">
                <h3>{m.name}</h3>
                <div className="orchard-day-grid">
                  {m.days.map((d) => {
                    const rec = save.days[String(d)];
                    return (
                      <button
                        key={d}
                        type="button"
                        className="orchard-day-btn"
                        data-solved={Boolean(rec?.solved)}
                        data-active={d === day}
                        onClick={() => {
                          setDay(d);
                          setDrawerOpen(false);
                        }}
                      >
                        <span>#{d}</span>
                        <small>{rec?.solved ? clock(rec.elapsedMs) : isWeekend(d) ? "8×8" : "7×7"}</small>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
