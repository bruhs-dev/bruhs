import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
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
  createSaveSession,
  type DaySave,
  flattenBoard,
  inflateBoard,
  sameDaySave,
  SAVE_KEY,
  streak,
  totalSolved,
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
import { drawBruh } from "../world/bruh.ts";
import { clearFruitCache, fruitSprite } from "../world/fruit.ts";
import { col, dress } from "../world/ink.ts";
import { setSoundEnabled, sfxConflict, sfxErase, sfxHint, sfxPeg, sfxPlant, sfxWin } from "../world/notes.ts";

interface Props {
  inks: Record<string, string>;
}

const panelTitles = { help: "How to play", settings: "Settings", archive: "Past days" };

function OrchardMark() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current?.getContext("2d");
    if (!g) return;
    drawBruh(g, 9, 21, { turn: 0.5 });
    g.fillStyle = col("pandan-500");
    g.fillRect(8, 3, 2, 4);
    g.fillRect(4, 2, 4, 3);
    g.fillRect(10, 1, 5, 3);
    g.fillStyle = col("pandan-300");
    g.fillRect(3, 2, 4, 1);
    g.fillRect(11, 0, 5, 2);
  }, []);
  return <canvas ref={ref} width={18} height={21} aria-hidden="true" />;
}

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
  const [session] = useState(() => createSaveSession());
  const { updatePref } = session;
  const save = useSyncExternalStore(session.subscribe, session.getSnapshot);
  const puzzle: Puzzle = useMemo(() => puzzleForDay(day), [day]);
  const record = save.days[day];
  const board = useMemo(
    () => (record ? inflateBoard(record.cells, puzzle.n) : null) ?? emptyBoard(puzzle.n),
    [record, puzzle.n],
  );
  const displayed = useRef<{ day: number; record: DaySave | undefined } | null>(null);
  const [history, setHistory] = useState<BoardState[]>([]);
  const solved = Boolean(record?.solved);
  const [elapsedMs, setElapsedMs] = useState<number>(() => record?.elapsedMs ?? 0);
  const hintsUsed = record?.hints ?? 0;
  const [statusNote, setStatusNote] = useState<{ text: string; tone: "" | "err" | "ok" | "hint" } | null>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    // Enlarged text can push a requested hint beyond the visible actions.
    if (statusNote) statusRef.current?.scrollIntoView({ block: "nearest" });
  }, [statusNote]);
  const [highlightPatch, setHighlightPatch] = useState<number>(-1);
  const [previewPatch, setPreviewPatch] = useState(-1);
  const activePatch = previewPatch >= 0 ? previewPatch : highlightPatch;
  const [panel, setPanel] = useState<keyof typeof panelTitles | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (panel) dialogRef.current?.showModal();
  }, [panel]);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const [nextIn, setNextIn] = useState<string>(() => clock(untilTomorrow(new Date())));

  const soundOn = save.prefs.sound;
  const autoMark = save.prefs.autoMark;
  const showFruitGuide = save.prefs.showFruitGuide;
  const tapMode = save.prefs.tapMode;

  useLayoutEffect(() => {
    if (!showFruitGuide) {
      setHighlightPatch(-1);
      setPreviewPatch(-1);
    }
  }, [showFruitGuide]);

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
  const highlightRef = useRef(activePatch);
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
  highlightRef.current = activePatch;

  const analysis = useMemo(() => analyzeBoard(puzzle, board), [puzzle, board]);
  const analysisRef = useRef(analysis);
  analysisRef.current = analysis;

  // Rebuild static pixel terrain when switching days.
  useEffect(() => {
    terrainRef.current = buildTerrain(puzzle);
  }, [puzzle]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === SAVE_KEY || event.key === null) session.refresh();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", session.refresh);
    session.refresh();
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", session.refresh);
    };
  }, [session]);

  // Only switching days or adopting a remote board invalidates local undo and gestures.
  useLayoutEffect(() => {
    if (displayed.current?.day === day && sameDaySave(displayed.current.record, record)) return;
    displayed.current = { day, record };
    dragRef.current.active = false;
    setHistory([]);
    setElapsedMs(record?.elapsedMs ?? 0);
    setStatusNote(null);
    setCopyState("idle");
    setHighlightPatch(-1);
    setPreviewPatch(-1);
    hintCellRef.current = null;
    animsRef.current.clear();
    particlesRef.current = [];
    focusRef.current = [0, 0];
    hoverRef.current = null;
    baseElapsedRef.current = record?.elapsedMs ?? 0;
    sessionStartRef.current = 0;
    winTimeRef.current = record?.solved ? performance.now() - 2000 : 0;
  }, [day, record]);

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
    (nextBoard: BoardState, nextSolved: boolean, nextElapsed: number, nextHints: number) => {
      const next = {
        cells: flattenBoard(nextBoard),
        elapsedMs: Math.round(nextElapsed),
        hints: nextHints,
        solved: nextSolved,
        late: day < today,
      };
      displayed.current = { day, record: next };
      void session.updateDay(day, next);
    },
    [day, today, session],
  );

  const applyCell = useCallback(
    (r: number, c: number, val: CellValue, { recordUndo = true, playSound = true } = {}) => {
      if (solvedRef.current) return;
      setHighlightPatch(-1);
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

      if (nextInfo.isWin) {
        solvedRef.current = true;
        winTimeRef.current = now;
        baseElapsedRef.current = currentElapsed;
        sessionStartRef.current = 0;
        setElapsedMs(currentElapsed);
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
    const last = history.at(-1);
    if (solvedRef.current || !last) return;
    setHighlightPatch(-1);
    setHistory(history.slice(0, -1));
    boardRef.current = last;
    hintCellRef.current = null;
    setStatusNote(null);
    sfxErase();
    persistDay(last, false, elapsedMs, hintsUsed);
  }, [elapsedMs, hintsUsed, history, persistDay]);

  const clearBoard = useCallback(() => {
    if (solvedRef.current) return;
    setHighlightPatch(-1);
    const clean = emptyBoard(puzzle.n);
    boardRef.current = clean;
    setHistory([]);
    setStatusNote(null);
    hintCellRef.current = null;
    animsRef.current.clear();
    particlesRef.current = [];
    persistDay(clean, false, elapsedMs, hintsUsed);
    sfxErase();
  }, [elapsedMs, hintsUsed, persistDay, puzzle.n]);

  const triggerHint = useCallback(() => {
    if (solvedRef.current) return;
    setHighlightPatch(-1);
    const hint = findHint(puzzleRef.current, boardRef.current);
    if (!hint) return;
    const nextHints = hintsUsed + 1;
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
    if (!e.isPrimary || e.button !== 0 || solvedRef.current) return;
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
    if (!e.isPrimary) return;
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
        applyCell(sr, sc, drag.action);
        drag.pushedUndo = true;
      }
    }
    if (boardRef.current[r]![c] !== 2 && boardRef.current[r]![c] !== drag.action) {
      applyCell(r, c, drag.action, { recordUndo: !drag.pushedUndo });
      drag.pushedUndo = true;
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!e.isPrimary) return;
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
    // Start at the visible tile, then keep keyboard focus until the pointer moves again.
    let [r, c] = hoverRef.current ?? focusRef.current;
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
    } else {
      return;
    }
    hoverRef.current = null;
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
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("manual");
    }
  };

  const derivedStatus = useMemo((): { text: string; tone: "" | "err" | "ok" | "hint" } => {
    const patch = BIOMES[activePatch];
    if (patch) {
      if (analysis.badPatches.has(activePatch)) return { text: patch.name + " has multiple Bruhs.", tone: "err" };
      if (analysis.donePatches.has(activePatch)) return { text: patch.name + " has a Bruh.", tone: "ok" };
      return { text: patch.name + " needs a Bruh.", tone: "" };
    }
    if (statusNote) return statusNote;
    if (solved) {
      const hints = hintsUsed === 0 ? "no hints" : hintsUsed === 1 ? "1 hint" : `${hintsUsed} hints`;
      return { text: `Solved in ${clock(elapsedMs)} with ${hints}.`, tone: "ok" };
    }
    if (analysis.reason) return { text: analysis.reason, tone: "err" };
    return { text: "", tone: "" };
  }, [activePatch, analysis, elapsedMs, hintsUsed, solved, statusNote]);

  const size = canvasSizeFor(puzzle.n);
  const hasArchive = Math.max(today, day) > 1;
  const isPast = day < today;
  const hasMarks = board.some((row) => row.some((cell) => cell !== 0));
  const dayLabel = `Day ${day}`;
  const tapDescription = tapMode === "cycle"
    ? "Tap once for a peg, twice for a Bruh and a third time to clear."
    : "Tap to plant or remove a Bruh.";

  return (
    <div className="orchard-shell">
      <div className="orchard-heading">
        <header className="orchard-top">
          <h1 className="orchard-title"><OrchardMark /><span>Orchard</span></h1>
          <div className="orchard-tools">
            <button
              type="button"
              className="btn btn-ghost orchard-help-btn"
              title="How to play"
              aria-haspopup="dialog"
              onClick={() => setPanel("help")}
            >
              <span className="icon-question/20" aria-hidden="true" />
              <span className="orchard-help-label">Help</span>
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              aria-label="Settings"
              title="Settings"
              aria-haspopup="dialog"
              onClick={() => setPanel("settings")}
            >
              <span className="icon-gear/20" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="orchard-bar">
          <div className="orchard-date">
            {hasArchive ? (
              <button
                type="button"
                className="btn btn-ghost orchard-calendar"
                aria-label={`${dayLabel}, ${shortDate(day)}, past days`}
                title="Past days"
                aria-haspopup="dialog"
                onClick={() => setPanel("archive")}
              >
                <span className="icon-calendar-blank/20" aria-hidden="true" />
                {dayLabel}
              </button>
            ) : <span>{dayLabel}</span>}
            {isPast && !solved && <button type="button" className="orchard-today" onClick={() => setDay(today)}>Today</button>}
          </div>
          <div className="orchard-progress">
            <span className="orchard-count" data-conflict={analysis.badCells.size > 0}>
              <span aria-hidden="true">{analysis.bruhs.length}/{puzzle.n} <span className="orchard-planted">planted</span></span>
              <span className="sr-only">{analysis.bruhs.length} of {puzzle.n} Bruhs planted</span>
            </span>
            <span className="orchard-time">
              <span className="icon-timer/20" aria-hidden="true" />
              <span className="sr-only">Elapsed time </span>
              {clock(elapsedMs)}
            </span>
          </div>
        </div>
      </div>

      <div
        className="orchard-bed"
        style={{
          // Scale the canvas up to a 44px tile, cropping only the decorative frame.
          "--ideal-size": `${Math.ceil((44 * size) / tileSizeFor(puzzle.n))}px`,
          "--frameless-size": `${(100 * size) / (size - 2 * PAD)}%`,
        } as React.CSSProperties}
      >
        <canvas
          ref={canvasRef}
          className="orchard-board"
          width={size}
          height={size}
          tabIndex={0}
          aria-label={`Orchard day ${day}, ${puzzle.n} by ${puzzle.n} board. Arrow keys move. Space ${tapMode === "plant" ? "toggles a Bruh" : "cycles empty, peg, and Bruh"}.`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            dragRef.current.active = false;
            hoverRef.current = null;
          }}
          onPointerLeave={() => {
            hoverRef.current = null;
          }}
          onContextMenu={onContextMenu}
          onKeyDown={onKeyDown}
        />
      </div>

      {showFruitGuide && (
        <div className="orchard-legend" role="group" aria-label="Fruit patches">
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
                className="orchard-fruit"
                data-state={state}
                data-lit={activePatch === reg}
                aria-pressed={highlightPatch === reg}
                style={{ ["--patch-col" as string]: col(b.hi) }}
                aria-label={`Highlight ${b.name} patch${state === "done" ? ", planted" : state === "bad" ? ", multiple Bruhs" : ""}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setPreviewPatch(reg);
                }}
                onPointerLeave={() => setPreviewPatch(-1)}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) setPreviewPatch(reg);
                }}
                onBlur={() => setPreviewPatch(-1)}
                onClick={() => {
                  setPreviewPatch(-1);
                  setHighlightPatch((cur) => (cur === reg ? -1 : reg));
                }}
              >
                <FruitIcon biome={b.key} />
                {state !== "idle" && <span className={state === "done" ? "icon-check" : "icon-warning-fill"} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}

      {!solved && (
        <div className="orchard-actions">
          <button type="button" className="btn btn-ghost" disabled={history.length === 0} onClick={undo}>
            <span className="icon-arrow-u-up-left/20" aria-hidden="true" />Undo
          </button>
          <button type="button" className="btn btn-ghost" onClick={triggerHint}>
            <span className="icon-lightbulb/20" aria-hidden="true" />Hint
          </button>
          <button type="button" className="btn btn-ghost" disabled={!hasMarks} onClick={clearBoard}>
            <span className="icon-eraser/20" aria-hidden="true" />Clear
          </button>
        </div>
      )}

      <p ref={statusRef} className="orchard-status" data-tone={derivedStatus.tone} role="status" aria-live="polite">
        {derivedStatus.text}
      </p>

      {solved && (
        <section className="orchard-win" aria-live="polite">
          <div className="orchard-win-actions">
            <button type="button" className="btn btn-primary" onClick={copyShare}>
              {copyState === "copied" ? "Copied" : "Copy result"}
            </button>
            {(isPast || hasArchive) && (
              <button type="button" className="btn btn-outline" onClick={() => (isPast ? setDay(today) : setPanel("archive"))}>
                {isPast ? "Today" : "Past days"}
              </button>
            )}
          </div>
          {copyState === "manual" && (
            <label className="orchard-manual">
              Select and copy your result
              <textarea readOnly rows={4} value={shareBody} onFocus={(e) => e.currentTarget.select()} />
            </label>
          )}
          <div className="orchard-win-next">
            {currentStreakCount > 0 && <span>{currentStreakCount}-day streak</span>}
            {!isPast && <span>Next orchard in {nextIn}</span>}
          </div>
        </section>
      )}

      {panel && (
        <dialog
          className="dialog orchard-dialog"
          ref={dialogRef}
          aria-labelledby="orchard-panel-name"
          onClose={() => setPanel(null)}
          onClick={(e) => {
            if (e.target === e.currentTarget) e.currentTarget.close();
          }}
        >
          <div className="orchard-drawer">
            <div className="orchard-drawer-head">
              <h2 id="orchard-panel-name">{panelTitles[panel]}</h2>
              <button type="button" className="btn btn-ghost btn-icon" aria-label="Close" onClick={() => dialogRef.current?.close()}>
                <span className="icon-x/20" aria-hidden="true" />
              </button>
            </div>
            {panel === "settings" ? (
              <div className="orchard-settings">
                <div>
                  <h3 id="tap-action">Tap action</h3>
                  <div className="segmented orchard-mode" role="group" aria-labelledby="tap-action">
                    <button
                      type="button"
                      className="segmented-item orchard-mode-btn"
                      aria-pressed={tapMode === "cycle"}
                      onClick={() => updatePref("tapMode", "cycle")}
                    >
                      Cycle
                    </button>
                    <button
                      type="button"
                      className="segmented-item orchard-mode-btn"
                      aria-pressed={tapMode === "plant"}
                      onClick={() => updatePref("tapMode", "plant")}
                    >
                      Plant
                    </button>
                  </div>
                  <p className="orchard-setting-note">{tapDescription}</p>
                </div>
                <div>
                  <label className="choice w-full flex-wrap items-center justify-between">
                    Auto-peg
                    <input
                      className="toggle mt-0 overflow-clip"
                      type="checkbox"
                      role="switch"
                      checked={autoMark}
                      aria-describedby="auto-peg-note"
                      onChange={(e) => updatePref("autoMark", e.currentTarget.checked)}
                    />
                  </label>
                  <p className="orchard-setting-note" id="auto-peg-note">Mark tiles a new Bruh rules out.</p>
                </div>
                <div>
                  <label className="choice w-full flex-wrap items-center justify-between">
                    Show fruit guide
                    <input
                      className="toggle mt-0 overflow-clip"
                      type="checkbox"
                      role="switch"
                      checked={showFruitGuide}
                      aria-describedby="fruit-guide-note"
                      onChange={(e) => updatePref("showFruitGuide", e.currentTarget.checked)}
                    />
                  </label>
                  <p className="orchard-setting-note" id="fruit-guide-note">Select a fruit to highlight its patch.</p>
                </div>
                <label className="choice w-full flex-wrap items-center justify-between">
                  Sound
                  <input
                    className="toggle mt-0 overflow-clip"
                    type="checkbox"
                    role="switch"
                    checked={soundOn}
                    onChange={(e) => updatePref("sound", e.currentTarget.checked)}
                  />
                </label>
                <footer className="orchard-foot">
                  <a href="/"><span className="icon-arrow-left" aria-hidden="true" />All games</a>
                  <a href="https://bruhs.dev">by bruhs</a>
                </footer>
              </div>
            ) : panel === "help" ? (
              <div className="orchard-help">
                <p>Place one Bruh in each row, column and fruit patch. Keep Bruhs apart, even at the corners.</p>
                <dl>
                  <div><dt>Tap</dt><dd>{tapDescription} Right-click toggles a Bruh.</dd></div>
                  <div><dt>Drag</dt><dd>Mark tiles you’ve ruled out with pegs. Drag over pegs to erase them.</dd></div>
                  {showFruitGuide && <div><dt>Fruit</dt><dd>Select a fruit to highlight its patch.</dd></div>}
                </dl>
                <p>Open Settings to change how taps work, turn on Auto-peg or show the fruit guide.</p>
                <p className="orchard-keys">
                  Use the arrow keys to move, <kbd className="kbd">X</kbd> for a peg, <kbd className="kbd">B</kbd> for a Bruh and <kbd className="kbd">Space</kbd> for the selected mode.
                </p>
              </div>
            ) : (
              <>
                <div className="orchard-stats">
                  <span>{solvedTotal} solved</span>
                  <span>{currentStreakCount}-day streak</span>
                  <span>Best {bestStreakCount}</span>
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
                            className="btn btn-outline orchard-day-btn"
                            data-solved={Boolean(rec?.solved)}
                            aria-current={d === day ? "date" : undefined}
                            onClick={() => {
                              setDay(d);
                              dialogRef.current?.close();
                            }}
                          >
                            <span>{d === today ? "Today" : `Day ${d}`}</span>
                            <span className="orchard-day-date">{shortDate(d)}</span>
                            <small>
                              {rec?.solved ? (
                                <><span className="icon-check" aria-hidden="true" /><span className="sr-only">Solved in </span>{clock(rec.elapsedMs)}</>
                              ) : isWeekend(d) ? "8×8" : "7×7"}
                            </small>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </dialog>
      )}
    </div>
  );
}
