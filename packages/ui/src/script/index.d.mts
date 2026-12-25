/**
 * @bruhs/theme/script: the theme's one optional script. Importing it once is all a page does: it listens on the
 * document for the markup the guide describes. These three functions are what an app calls itself.
 */

/** One of the theme's eleven tones: a fruit, or what a color means. */
export type Tone = "lychee" | "persimmon" | "durian" | "pandan" | "blueberry" | "mangosteen" | "dragonfruit" | "accent" | "normal" | "warning" | "critical";

export interface ToastOptions {
  /**
   * The tone its icon takes, as the tone's class: `"tone-critical"`. A class, written whole, because Tailwind writes
   * a tone's rule only where it reads the class in your own source. A critical toast is an alert to a screen reader,
   * and any other a status.
   */
  tone?: `tone-${Tone}`;
  /** An icon's class, such as `"icon-trash"`, for the same reason. */
  icon?: string;
  /** One action. Running it dismisses the toast. */
  action?: { label: string; run(): void };
  /** How long it stays, in milliseconds: 5000, or 10000 with an action. At 0 or `Infinity` it stays until it is dismissed. */
  duration?: number;
}

export interface ToastHandle {
  /** Takes the toast away now. Calling it again does nothing. */
  dismiss(): void;
}

/**
 * Starts an element's leaving and waits for it: sets `data-leaving`, then waits for the element's animations to end,
 * and no longer than their own length. With nothing to play, as for someone who asked for less motion, it is over at
 * once. An animation that never ends, such as a spinner's turn, is not waited for.
 */
export function leave(element: Element): Promise<void>;

/**
 * Shows a toast in the page's `toaster`, making one if the page has none. Three show at once and the rest wait.
 * While a dialog is open over the page the toast is in a corner inside that dialog, or the last opened of two, where
 * it can be pressed and is read out, and it comes back to the page when the dialog closes. F8 moves focus to the
 * newest toast's button, or to the corner when it has none, and pressed again there it gives focus back.
 */
export function toast(text: string, options?: ToastOptions): ToastHandle;

/**
 * Copies text and says whether it did. Text still on its way, such as a page being fetched, is handed over as a
 * promise, inside the press: Safari refuses a write that waited. Given a button, it marks that button `data-copied`
 * for a moment, tells a screen reader, and says it where it can be seen when the browser refuses. With no text at all
 * nothing is copied, and it gives back `false`.
 */
export function copy(text: string | Promise<string>, button?: HTMLElement): Promise<boolean>;

declare global {
  interface GlobalEventHandlersEventMap {
    /** Fired on a tab list, or a palette's list, after the script changes its choice. */
    "bruhs:select": CustomEvent<{ item: Element }>;
    /** Fired on a button after a copy. Refuse it to say how it went in the app's own words. */
    "bruhs:copy": CustomEvent<{ ok: boolean; text: string }>;
    /** Fired on a palette's row before its menu of actions opens. Fill the menu here, or refuse it. */
    "bruhs:actions": CustomEvent<{ item: HTMLElement; menu: HTMLElement }>;
  }
}
