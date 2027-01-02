/**
 * @bruhs/theme/script: the theme's one optional script. Nothing in the stylesheet needs it.
 *
 * A page loads it once. It listens on the document, so it works on markup that arrives later and through a router
 * that swaps the page. It acts on any tab list, menu or list by its role, and on what carries one of its attributes.
 * What sits inside an element marked `data-bruhs="off"` is left to whoever runs it. What it changes is attributes
 * the page can read: `aria-selected`, `aria-activedescendant`, `tabindex`, `hidden`, `data-leaving`,
 * `data-tooltip-off`, `data-asking`, `data-drag`. On a server it does nothing.
 */

/** Whether there is a page. Without one the module only exports its three functions, which then do nothing. */
const HAS_PAGE = typeof document !== "undefined";
/**
 * Set on the document by the first copy of this module to start, so a second copy adds no listeners. It holds the
 * toasts that are waiting their turn and the ones the script made, so two copies keep one line and know their own,
 * when each dialog was opened, and where focus was before it went to the toasts.
 */
const STARTED = Symbol.for("bruhs.script");

const TABLIST = '[role="tablist"]';
const TAB = '[role="tab"]';
const MENU = '[role="menu"], [role="listbox"]';
const ROW = '[role^="menuitem"], [role="option"]';
/** A framework writes a false value of a data attribute out as the word, which marks nothing. */
const SOME = 'input[data-indeterminate]:not([data-indeterminate="false"])';
/** Whatever sits inside this is another library's, or the app's own, to run. */
const OFF = '[data-bruhs="off"]';
const PALETTE = "dialog.palette";
const OPTION = '[role="option"]';
const COPIES = "[data-copy-text], [data-copy-from]";

/**
 * Starts an element's leaving and waits for it: sets `data-leaving`, then waits for every animation that started or
 * was already running on the element to end. With nothing to play it is over at once.
 */
export async function leave(element) {
  if (!element?.getAnimations) return;
  element.setAttribute("data-leaving", "");
  // Reading the animations works the styles out first, so one the attribute starts is among them. One that never
  // ends, such as a spinner's turn, is nothing to wait for.
  const ending = element.getAnimations().filter((animation) => animation.effect?.getComputedTiming().endTime !== Infinity);
  if (!ending.length) return;
  // No longer than their own length: in a page nobody is looking at, Safari's clock for animations stands still.
  const longest = Math.max(...ending.map((animation) => animation.effect.getComputedTiming().endTime - (Number(animation.currentTime) || 0)));
  await Promise.race([Promise.allSettled(ending.map((animation) => animation.finished)), new Promise((done) => setTimeout(done, longest + 100))]);
}

/**
 * Shows a toast: a message that leaves by itself, in the page's `toaster` or one made for it. Three show at once and
 * the rest wait their turn. `tone` and `icon` are classes, written whole where the app calls this, since a stylesheet
 * built by Tailwind holds a utility only where it has read its name.
 */
export function toast(text, { tone, icon, action, duration = action ? 10000 : 5000 } = {}) {
  if (!HAS_PAGE) return { dismiss() {} };
  const state = document[STARTED];
  const { waiting, toasts } = state;
  // A dialog opened a moment ago is heard of first, so that a corner is looked for in it and not in the one under it.
  state.settled();
  const made = document.createElement("div");
  toasts.add(made);
  made.className = tone ? `toast ${tone}` : "toast";
  // What went wrong is said at once. Anything else waits for a pause.
  const urgent = tone?.endsWith("-critical");
  made.setAttribute("role", urgent ? "alert" : "status");
  if (icon) made.appendChild(document.createElement("span")).className = icon;
  const words = made.appendChild(document.createElement("p"));
  words.textContent = text;
  const button = (press) => {
    const added = made.appendChild(document.createElement("button"));
    added.type = "button";
    added.className = "btn btn-ghost btn-sm";
    added.addEventListener("click", press);
    return added;
  };
  // Zero, or anything that is no length of time, keeps it until it is dismissed. So does a time too long for a
  // browser's clock, which would take it for none at all.
  const stays = !(duration > 0 && duration < 2 ** 31);
  // The clock: what is left of its time, held while the pointer or focus is on it, while its corner has focus, and
  // while nobody can see the page. Running it stops it, and lets it go on unless something holds it.
  let [timer, left, since, over, gone] = [0, duration, 0, false, false];
  const run = () => {
    if (timer) left -= Date.now() - since;
    clearTimeout(timer);
    timer = 0;
    if (gone || stays || over || document.hidden || made.contains(document.activeElement) || made.parentElement === document.activeElement || !made.isConnected) return;
    since = Date.now();
    timer = setTimeout(dismiss, Math.max(left, 0));
  };
  const show = () => {
    const box = corner();
    // A screen reader says what changes in a status that is already there, and may pass over one that arrives
    // holding its words. So the words are kept from it for a moment, and what a person sees does not wait.
    if (!urgent) {
      words.setAttribute("aria-hidden", "true");
      setTimeout(() => words.removeAttribute("aria-hidden"), 100);
    }
    box.append(made);
    lift(box);
    run();
  };
  async function dismiss() {
    if (gone) return;
    gone = true;
    // It is no longer one to move with the others when a dialog opens or closes.
    toasts.delete(made);
    run();
    if (waiting.includes(show)) return void waiting.splice(waiting.indexOf(show), 1);
    // Focus goes back where it came from, not to the top of the page.
    if (made.contains(document.activeElement)) state.back?.focus();
    made.style.animation = "";
    await leave(made);
    const box = made.parentElement;
    made.remove();
    if (waiting.length) next();
    if (box) tidy(box);
  }
  if (action) {
    button(() => {
      // Whatever the action does, the toast has done its part.
      try {
        action.run();
      } finally {
        dismiss();
      }
    }).textContent = action.label;
  }
  // One that stays needs a way out. The button is empty: the stylesheet draws its cross.
  if (stays) button(dismiss).setAttribute("aria-label", corner().dataset.dismiss ?? "Dismiss");
  made.addEventListener("pointerenter", () => {
    over = true;
    run();
  });
  made.addEventListener("pointerleave", () => {
    over = false;
    run();
  });
  made.addEventListener("focusin", (event) => {
    if (!event.relatedTarget?.closest(".toaster")) state.back = event.relatedTarget;
    run();
  });
  made.addEventListener("focusout", run);
  // The page was hidden or shown, its corner got focus or lost it, or the toast was moved to another corner, where no
  // pointer or focus came with it.
  made.addEventListener("bruhs:clock", (event) => {
    if (event.detail) over = false;
    run();
  });
  waiting.push(show);
  next();
  return { dismiss };
}

/**
 * Shows the toasts that are waiting, in the order they were made, while fewer than three are on show. The page is
 * asked how many there are each time, so a corner that a router took away is not counted.
 */
function next() {
  const { waiting, settled } = document[STARTED];
  // What the page changed a moment ago is heard first: a corner just taken away has its toasts back before any is
  // counted, and a dialog just opened has them inside it.
  settled();
  while (waiting.length && corner().querySelectorAll(".toast:not([data-leaving])").length < 3) waiting.shift()();
}

/** When a dialog was opened, as the count of those opened before it. A page does not say which of two is on top. */
const turn = (dialog) => document[STARTED].turns?.get(dialog) ?? 0;
/**
 * The dialog that is open over the page: of two, the last opened. Everything outside it is out of reach of a press
 * and of a screen reader.
 */
const modal = () => [...document.querySelectorAll("dialog:modal")].sort((a, b) => turn(a) - turn(b)).pop();

/**
 * The corner toasts stack in. A page's own is used where it is fixed to the window: one set in the flow of a page is
 * there for show, and one inside a closed dialog can't be seen. While a dialog is open over the page the corner is
 * one inside that dialog: the dialog's own, or one the script makes there, which stands where the page's own does.
 * With no dialog open and no corner on the page, one is made at the end of the page, and made again if a router
 * takes it away.
 */
function corner() {
  const top = modal();
  const all = [...document.querySelectorAll(".toaster")].filter((found) => getComputedStyle(found).position === "fixed" && !found.closest("dialog:not([open])"));
  const pages = all.find((found) => !found.closest("dialog"));
  let box = top ? all.find((found) => top.contains(found)) : (pages ?? all[0]);
  if (!box) {
    // A copy of the page's own carries its classes, its name and its word for Dismiss.
    box = pages?.cloneNode(false) ?? document.createElement("div");
    box.removeAttribute("id");
    if (!pages) {
      box.className = "toaster";
      box.setAttribute("role", "region");
      box.setAttribute("aria-label", "Notifications");
    }
    // One the script put in a dialog is taken out again when it empties, so the dialog is left as its app made it.
    if (top) box.setAttribute("data-made", "");
    (top ?? document.body).append(box);
  }
  return box;
}

/** Lifts the corner into the top layer, where it is drawn over what else is there. */
function lift(box) {
  if (!box.showPopover) return;
  if (box.popover !== "manual") box.popover = "manual";
  if (!box.matches(":popover-open")) box.showPopover();
}

/** An empty corner draws nothing, and one the script made inside a dialog goes when it empties. */
function tidy(box) {
  if (box.children.length) return;
  if (box === document.activeElement) document[STARTED].back?.focus();
  if (box.hasAttribute("data-made")) box.remove();
  else if (box.showPopover && box.matches(":popover-open")) box.hidePopover();
}

/**
 * Brings the script's toasts to the corner that is in reach: into a dialog that has opened over them, back to the
 * page when it closes, and out of a dialog or a page that was taken away with them inside. None enters again.
 */
function settle(strays) {
  const { toasts } = document[STARTED];
  const mine = [...strays].filter((made) => toasts.has(made));
  if (!mine.length) return;
  const box = corner();
  for (const made of mine) {
    const was = made.parentElement;
    if (was === box) continue;
    made.style.animation = "none";
    box.append(made);
    made.dispatchEvent(new CustomEvent("bruhs:clock", { detail: 1 }));
    if (was?.isConnected) tidy(was);
  }
  lift(box);
}

/* ---------------------------------------------------------------- copying */

/** The current copy attempt and feedback timer for each button. */
const said = new WeakMap();

/** Says something to a screen reader alone, inside the open dialog if there is one: what is behind it is not read. */
function tell(words) {
  const box = document.createElement("div");
  box.setAttribute("role", "status");
  box.style.cssText = "position:fixed;clip-path:inset(50%)";
  (modal() ?? document.body).append(box);
  // A status is read when it changes, and not for what it arrives with.
  setTimeout(() => (box.textContent = words), 100);
  setTimeout(() => box.remove(), 2000);
}

/**
 * Copies text, or text still on its way, and says whether it did. Safari refuses a write that waited for a fetch and
 * takes one that holds the promise, so a promise is handed over inside the press. With a button it shows how it went
 * there: the button's second face, or words where a person can see them. An app that has its own words refuses
 * `bruhs:copy`. No text at all is a failure like any other, and what the clipboard holds is left there.
 */
export async function copy(text, button) {
  // A slower write can finish after a retry. Only the newest attempt owns the button and its announcements.
  const attempt = {};
  if (button) {
    clearTimeout(said.get(button)?.timer);
    said.set(button, attempt);
    button.removeAttribute("data-copied");
  }
  const clipboard = globalThis.navigator?.clipboard;
  const late = typeof text !== "string" && clipboard?.write && window.ClipboardItem;
  let ok = true;
  try {
    if (late) await clipboard.write([new late({ "text/plain": text.then((body) => (body ? new Blob([body], { type: "text/plain" }) : Promise.reject())) })]);
    else if (await text) await clipboard.writeText(await text);
    else ok = false;
  } catch {
    ok = false;
  }
  if (!button) return ok;
  const words = await Promise.resolve(text).catch(() => "");
  if (said.get(button) !== attempt) return ok;
  if (ok) {
    button.setAttribute("data-copied", "");
    attempt.timer = setTimeout(() => button.removeAttribute("data-copied"), 1500);
  }
  if (!button.dispatchEvent(new CustomEvent("bruhs:copy", { bubbles: true, cancelable: true, detail: { ok, text: words } }))) return ok;
  if (ok) tell(button.querySelector(".copy-done")?.textContent.trim() || "Copied");
  else {
    // What a field holds is selected in the field, which has to have focus for its text to be copied by hand. A
    // `select` holds no text a person can select.
    const named = document.getElementById(button.dataset.copyFrom);
    const source = words && !named?.options && named;
    if (source?.select) {
      source.focus();
      source.select();
    } else if (source) getSelection().selectAllChildren(source);
    toast(`Couldn't copy. ${!words ? "There is no text to copy." : source ? "The text is selected." : "Select the text and copy it."}`);
  }
  return ok;
}

/**
 * What a copy button stands for: its own `data-copy-text`, what is in the field it names, or the words a person sees
 * in the element it names. Those are read as a person would copy them, by selecting them: that keeps the lines, and
 * leaves out what is hidden and what can't be selected, such as a line's number. Where nothing can be selected, or a
 * field has focus, whose caret a selection would take, they are read whole. Empty lines around them go, and the first
 * line keeps its indent.
 */
function textOf({ dataset: { copyText, copyFrom } }) {
  const source = document.getElementById(copyFrom);
  if (copyText !== undefined || !source) return copyText ?? "";
  if (source.matches("input, textarea, select")) return source.value;
  let words = "";
  if (!document.activeElement?.select) {
    const picked = getSelection();
    const before = picked.rangeCount && picked.getRangeAt(0);
    picked.selectAllChildren(source);
    words = `${picked}`;
    picked.removeAllRanges();
    if (before) picked.addRange(before);
  }
  if (!words.trim()) words = source.innerText;
  // One that is not drawn is read as its markup, where the space around its words is the markup's own.
  if (!source.getClientRects().length && !source.closest("pre")) words = words.trim();
  return words.trim() && words.replace(/^(?:[^\S\n]*\n)+|(?:\n[^\S\n]*)+$/g, "");
}

/**
 * The element an event came from, or its nearest ancestor that matches, unless it is inside what is marked off. Read
 * from the way the event took, and not from the page: an app may already have drawn what was pressed again. What is
 * inside another component's shadow tree is left out, as `target` leaves it out.
 */
const from = (event, selector) => {
  const path = event.composedPath();
  // The document at its end is no element, and matches nothing.
  const nearest = (what) => path.slice(path.indexOf(event.target)).find((node) => node.matches?.(what));
  return nearest(OFF) ? undefined : nearest(selector);
};
const barred = (item) => item.disabled || item.getAttribute("aria-disabled") === "true";
/** Whether a tab or a row can be chosen: not disabled, and drawn. One that a class hides takes no room. */
const usable = (item) => !barred(item) && !item.hidden && item.getClientRects().length > 0;
/** The arrow that goes the way the words do. */
const ahead = (element) => (getComputedStyle(element).direction === "rtl" ? "ArrowLeft" : "ArrowRight");
/** Writes an attribute only when it would change, so an app that renders the same value sees nothing happen. */
const write = (element, name, value) => {
  if (element.getAttribute(name) !== value) element.setAttribute(name, value);
};
/** The tabs of a list, or the rows of a menu, that are its own and not those of one nested inside it. */
const own = (box, selector, group) => [...box.querySelectorAll(selector)].filter((item) => item.closest(group) === box && !item.closest(OFF));

/* ---------------------------------------------------------------- a button that asks */

/** The confirm button that is asking, when it began to, and the clock that ends it. */
let asking, asked, clock;

/** Puts a button that is asking back to what it says at rest. */
function calm() {
  clearTimeout(clock);
  asking?.removeAttribute("data-asking");
  asking = undefined;
}

/** After ten seconds it stops asking, unless a keyboard's focus is still on it: that person may need longer. */
function wait() {
  clock = setTimeout(() => (asking.matches(":focus-visible") ? wait() : calm()), 10000);
}

/**
 * Holds back the first press on a confirm button, before the app can hear it, and lets the second through. The second
 * half of a double press comes too soon to be an answer, so it is held back too. A press anywhere else is a no.
 */
function onAsk(event) {
  const button = from(event, ".confirm-button");
  if (button !== asking) calm();
  if (!button || barred(button)) return;
  if (asking && event.timeStamp - asked > 400) return calm();
  event.preventDefault();
  event.stopImmediatePropagation();
  if (asking) return;
  asking = button;
  asked = event.timeStamp;
  button.setAttribute("data-asking", "");
  wait();
  tell(button.querySelector(".confirm-ask")?.textContent);
}

/* ---------------------------------------------------------------- tabs */

/**
 * Chooses a tab: marks it, hides the others' panels and shows its own, then says so on the list. Tabs may share a
 * panel, so the chosen tab's is never one of those hidden. Where it has none on the page nothing is hidden: an app is
 * about to draw it, maybe out of the one on show, and would not know to take the `hidden` off again.
 */
function choose(tab) {
  const list = tab.closest(TABLIST);
  if (!list || tab.getAttribute("aria-selected") === "true") return;
  const panelOf = (of) => document.getElementById(of.getAttribute("aria-controls"));
  const shown = panelOf(tab);
  for (const other of own(list, TAB, TABLIST)) {
    const on = other === tab;
    write(other, "aria-selected", String(on));
    write(other, "tabindex", on ? "0" : "-1");
    const panel = panelOf(other);
    if (shown && panel && !panel.hidden !== (panel === shown)) panel.hidden = panel !== shown;
  }
  list.dispatchEvent(new CustomEvent("bruhs:select", { bubbles: true, detail: { item: tab } }));
}

/** Left, Right, Home and End move among the tabs that can be chosen, and choose as they go. */
function tabKey(event, tab) {
  const list = tab.closest(TABLIST);
  if (!list) return;
  const tabs = own(list, TAB, TABLIST).filter(usable);
  const step = event.key === ahead(list) ? 1 : event.key === "ArrowLeft" || event.key === "ArrowRight" ? -1 : 0;
  const to = event.key === "Home" ? tabs[0] : event.key === "End" ? tabs.at(-1) : step ? tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length] : null;
  if (!to) return;
  event.preventDefault();
  to.focus();
  // A press, so an app that owns the choice hears a key as it hears a pointer.
  to.click();
}

/* ---------------------------------------------------------------- menus and lists */

const rowsOf = (menu) => own(menu, ROW, MENU).filter(usable);

/** Up, Down, Home and End move focus among a menu's rows, and a letter jumps to the next row that starts with it. */
function menuKey(event, menu) {
  // Closing first restores the invoker. The browser can then Tab past it in either direction.
  if (event.key === "Tab" && menu.matches('[role="menu"]')) {
    const popover = menu.closest("[popover]");
    if (popover?.matches(":popover-open")) popover.hidePopover();
    return;
  }
  const field = event.target;
  if (field.matches("textarea, select, [contenteditable]")) return;
  const typing = field.matches("input");
  const rows = rowsOf(menu);
  const at = rows.indexOf(document.activeElement);
  const key = event.key;
  let to;
  if (key === "ArrowDown") to = rows[(at + 1) % rows.length];
  else if (key === "ArrowUp") to = at < 0 ? rows.at(-1) : rows[(at - 1 + rows.length) % rows.length];
  else if (typing) return;
  else if (key === "Home") to = rows[0];
  else if (key === "End") to = rows.at(-1);
  else if (key.length === 1 && key !== " ") to = [...rows.slice(at + 1), ...rows.slice(0, at + 1)].find((row) => row.textContent.trim().toLowerCase().startsWith(key.toLowerCase()));
  if (!to) return;
  event.preventDefault();
  to.focus();
}

/* ---------------------------------------------------------------- the command palette */

const fieldOf = (palette) => palette.querySelector(".palette-field input");
const optionsOf = (palette) => [...palette.querySelectorAll(OPTION)].filter(usable);
const marked = (row) => row.getAttribute("aria-selected") === "true";

/**
 * Marks one row as the one the keys are on, names it to the field, and says so on the list when the mark moved.
 * Focus stays in the field, so the mark is all there is to say where the keys are.
 */
function mark(palette, row, scroll = true) {
  const moved = row && !marked(row);
  for (const other of palette.querySelectorAll(OPTION)) write(other, "aria-selected", String(other === row));
  const field = fieldOf(palette);
  if (row) {
    row.id ||= `bruhs-${Math.random().toString(36).slice(2, 8)}`;
    if (field) write(field, "aria-activedescendant", row.id);
    if (scroll) row.scrollIntoView({ block: "nearest" });
  } else field?.removeAttribute("aria-activedescendant");
  if (moved) row.closest(".palette-list")?.dispatchEvent(new CustomEvent("bruhs:select", { bubbles: true, detail: { item: row } }));
}

/**
 * Leaves the rows that hold every word typed, in their own words or their keywords, and hides a group with none left.
 * The first is marked, or with `keep`, for rows an app has changed, the one that was if it is still there.
 */
function sift(palette, keep) {
  const typed = fieldOf(palette)?.value.trim() ?? "";
  const words = typed.toLowerCase().split(/\s+/).filter(Boolean);
  const rows = [...palette.querySelectorAll(OPTION)];
  for (const row of rows) {
    const holds = `${row.textContent} ${row.dataset.keywords ?? ""}`.toLowerCase();
    row.hidden = !words.every((word) => holds.includes(word));
  }
  for (const heading of palette.querySelectorAll(".palette-heading")) {
    let any = false;
    for (let next = heading.nextElementSibling; next && !next.matches(".palette-heading"); next = next.nextElementSibling) any ||= next.matches(OPTION) && !next.hidden;
    heading.hidden = !any;
  }
  // By the attribute, since a row in a list that is hidden is not drawn whatever it holds.
  const any = rows.some((row) => !row.hidden);
  const list = palette.querySelector(".palette-list");
  if (list) {
    list.hidden = !any;
    const field = fieldOf(palette);
    if (field?.matches('[role="combobox"]')) write(field, "aria-expanded", String(any));
  }
  const status = palette.querySelector(".palette-status");
  const says = any || !typed ? "" : `Nothing matches ${typed.slice(0, 40)}.`;
  if (status) status.textContent = says;
  remark(palette, keep, !keep);
}

/** Marks the first row on show, or with `keep` the one that already is. */
function remark(palette, keep, scroll) {
  const rows = optionsOf(palette);
  mark(palette, (keep && rows.find(marked)) || rows[0], scroll);
}

/** A palette that has just opened: one the script filters starts over, and any has a row marked. */
function opened(palette) {
  const field = fieldOf(palette);
  if (!palette.matches("[data-filter]")) return remark(palette, true);
  if (field) field.value = "";
  sift(palette);
}

/**
 * Down and Up move the mark through the rows on show, and Enter in the field presses the marked one. Enter on
 * anything else in the palette, such as its close button, is that thing's own.
 */
function paletteKey(event, palette) {
  const rows = optionsOf(palette);
  const at = rows.findIndex(marked);
  const field = fieldOf(palette);
  const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? (at < 0 ? 0 : -1) : null;
  // Past the end of what is typed the forward arrow has nowhere to go, so it goes into the marked row.
  if (event.key === ahead(palette) && event.target === field && field.selectionStart === field.value.length && rows[at]?.dataset.actions) return actions(event, rows[at]);
  if (step !== null && rows.length) mark(palette, rows[(at + step + rows.length) % rows.length]);
  else if (event.key === "Enter" && event.target === field && rows[at]) rows[at].click();
  else return;
  event.preventDefault();
  if (palette.open) field?.focus();
}

/** The menu of actions that was last opened, and the row it is for. */
let acting = {};
const acts = () => acting.menu?.matches(":popover-open");

/** Opens the menu a palette's row names, under the row. One menu can serve every row: the app fills it when asked. */
function actions(event, row) {
  const menu = document.getElementById(row.dataset.actions);
  if (!menu?.showPopover || menu.closest(OFF) || !row.dispatchEvent(new CustomEvent("bruhs:actions", { bubbles: true, cancelable: true, detail: { item: row, menu } }))) return;
  event.preventDefault();
  acting = { menu, row };
  menu.showPopover();
  place(menu, row);
  rowsOf(menu)[0]?.focus();
}

// A tap on a row with actions opens its menu before the app can run the row. The menu can offer the
// primary command as well, via data-run. A keyboard's Enter still presses the original row directly.
function onTap(event) {
  if (!event.isTrusted || event.ctrlKey || event.metaKey || event.defaultPrevented || !matchMedia("(pointer: coarse)").matches) return;
  const row = from(event, `${PALETTE} ${OPTION}[data-actions][aria-haspopup="menu"]`);
  if (!row || barred(row)) return;
  const palette = row.closest(PALETTE);
  const menu = document.getElementById(row.dataset.actions);
  if (!menu?.showPopover || menu.closest(OFF)) return;
  event.preventDefault();
  event.stopPropagation();
  mark(palette, row, false);
  fieldOf(palette)?.focus({ preventScroll: true });
  actions(event, row);
}

/* ---------------------------------------------------------------- where a popover opens */

/** The button that last opened a popover. A popover does not say what opened it, so this is read when it opens. */
let opener;
/** Where the last press began, so a drag that ends on a dialog's scrim is not taken for a press on it. */
let pressed;

/** Whether the script places a popover: one that carries the class and was opened by a button, in a browser that can't. */
const places = (popover) => !CSS.supports("position-area: block-end") && popover.matches(".popover[popover]") && !popover.closest(OFF) && opener?.popoverTargetElement === popover;

/** The popovers the script has placed, whose placing it takes off again when they close. */
const placed = new WeakSet();

/** Puts a popover 4px under its button from the button's start edge, or over it, or ending at its end, where that fits. */
function place(popover, by) {
  placed.add(popover);
  const button = by.getBoundingClientRect();
  const box = popover.getBoundingClientRect();
  const wide = document.documentElement.clientWidth;
  const under = button.bottom + 4;
  const over = button.top - 4 - box.height;
  const start = getComputedStyle(popover).direction === "rtl" ? button.right - box.width : button.left;
  const left = start < 0 || start + box.width > wide ? (start < 0 ? button.left : button.right - box.width) : start;
  const top = under + box.height <= innerHeight ? under : over >= 0 ? over : Math.max(0, innerHeight - box.height);
  Object.assign(popover.style, { positionArea: "none", inset: "auto", margin: "0", top: `${top}px`, left: `${Math.max(0, Math.min(left, wide - box.width))}px` });
}

function onBeforeToggle(event) {
  const popover = event.target;
  if (event.newState !== "open" || !(popover instanceof HTMLElement) || !places(popover)) return;
  // Out of sight until it is placed, so it is never seen in the middle of the window. The mark says the script hid
  // it: an app that shows a popover out of sight to measure it has not asked for it to be shown.
  popover.style.visibility = "hidden";
  popover.setAttribute("data-placing", "");
}

function onToggle(event) {
  const popover = event.target;
  if (!(popover instanceof HTMLElement) || !popover.matches("[popover]") || popover.closest(OFF)) return;
  const mine = popover.hasAttribute("data-placing");
  if (mine) {
    popover.removeAttribute("data-placing");
    popover.style.visibility = "";
  }
  if (event.newState !== "open") {
    // A closed popover carries no place the script worked out: an app or a page that reads it back gets its markup.
    if (placed.delete(popover)) {
      for (const property of ["position-area", "inset", "margin"]) popover.style.removeProperty(property);
      if (!popover.style.length) popover.removeAttribute("style");
    }
    return;
  }
  if (mine && places(popover)) place(popover, opener);
  // A menu that its button opened opens with focus on the row that is the choice made, or on its first. One that a
  // script showed, such as a list under a field, and one that opened with focus already inside it, keep theirs.
  if (opener?.popoverTargetElement !== popover || popover.contains(document.activeElement)) return;
  const menu = popover.matches(MENU) ? popover : popover.querySelector(MENU);
  const rows = menu && !menu.closest(OFF) ? rowsOf(menu) : [];
  (rows.find((row) => row.matches('[aria-checked="true"], [aria-selected="true"]')) ?? rows[0])?.focus();
}

/** A popover the script placed follows its button, or its row, as the page scrolls or the window changes size. */
function onMove() {
  const popover = opener?.popoverTargetElement;
  if (popover && places(popover) && popover.matches(":popover-open")) place(popover, opener);
  if (acts()) place(acting.menu, acting.row);
}

/* ---------------------------------------------------------------- presses and keys */

function onClick(event) {
  // A press on a palette's row closes the palette, unless the row says to stay. The row's own doing comes first, and
  // a router that takes a link's press over has still had the row pressed. So does a press on one of a row's actions,
  // which puts its menu away first.
  const palette = from(event, PALETTE);
  const row = palette && from(event, ROW);
  const menu = from(event, `${PALETTE} [popover]`);
  if (row && !barred(row) && (menu || row.matches(OPTION))) {
    menu?.hidePopover();
    if (menu && menu === acting.menu && row.hasAttribute("data-run")) {
      acting.row.click();
      return;
    }
    if (!row.hasAttribute("data-keep-open")) palette.close();
    else if (!menu) fieldOf(palette)?.focus();
  }
  if (event.defaultPrevented) return;
  const copier = from(event, COPIES);
  if (copier && !barred(copier)) copy(textOf(copier), copier);
  opener = from(event, "[popovertarget]") ?? opener;
  const tab = from(event, TAB);
  // An app that owns the choice may draw it as soon as this press is over, and it is then left alone. A real press
  // is over for the app by now, and one the script made for a key is not.
  if (tab && usable(tab)) queueMicrotask(() => choose(tab));
  // A press on the scrim of a dialog that asks to close on one, where the browser does not close it itself.
  const dialog = event.target;
  if (dialog instanceof HTMLDialogElement && dialog === pressed && dialog.open && dialog.matches('[closedby="any"]') && !dialog.closest(OFF) && !("closedBy" in HTMLDialogElement.prototype)) {
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
    // The browser's own way asks first, with an event an app can refuse.
    if (outside && dialog.dispatchEvent(new Event("cancel", { cancelable: true }))) dialog.close();
  }
}

/** An element that still has what shows its tooltip: the pointer, or the focus a keyboard put there. */
const SHOWS = ":hover, :focus-visible, :has(:focus-visible)";
/** Lets a tooltip show again once nothing shows it, asked a moment later, when the page has caught up. */
const rearm = ({ currentTarget: holder }) => setTimeout(() => holder.matches(SHOWS) || holder.removeAttribute("data-tooltip-off"));

/** Puts away each tooltip that is showing, by a mark on the element around it. The styles do the rest. */
function hush() {
  for (const bubble of document.querySelectorAll(":is(:hover, :focus-within):not(body) > .tooltip")) {
    const holder = bubble.parentElement;
    if (holder.closest(OFF) || bubble.checkVisibility?.({ checkOpacity: true, checkVisibilityCSS: true }) === false) continue;
    holder.setAttribute("data-tooltip-off", "");
    holder.addEventListener("pointerleave", rearm);
    holder.addEventListener("focusout", rearm);
  }
}

function onKeydown(event) {
  // The key that ends a word being composed is the word's. Safari sends it as code 229 with no composition going on.
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
  // A key held down on a confirm button would press it again and answer for the person.
  if (event.repeat && from(event, ".confirm-button")) return event.preventDefault();
  // Whatever else it closes, Escape puts a tooltip away. Where a button asks, that is all it answers.
  if (event.key === "Escape") {
    hush();
    if (asking) {
      calm();
      return event.preventDefault();
    }
  }
  // F8 moves focus to the toasts: to the newest one's button, or to their corner, which then takes focus itself and
  // holds the clock of every toast in it. Pressed again there, it goes back.
  if (event.key === "F8") {
    const state = document[STARTED];
    const box = [...document.querySelectorAll(".toaster > .toast")].findLast((made) => state.toasts.has(made))?.parentElement;
    if (!box || event.repeat) return;
    event.preventDefault();
    box.tabIndex = -1;
    const to = [...box.querySelectorAll("button")].pop() ?? box;
    const at = document.activeElement;
    if (at === to) {
      at.blur();
      return state.back?.focus();
    }
    if (!box.contains(at)) state.back = at;
    return to.focus();
  }
  // Command or Control and a palette's own key opens that palette, or closes it. A keyboard that types another script
  // has no such letter, so there it is the key that stands where that letter does. Held down it does so once.
  const key = /^[^\p{Script=Latin}\0-\x7f]$/u.test(event.key) ? event.code.replace(/Key|Digit/, "") : event.key;
  if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && /^[a-z0-9]$/i.test(key)) {
    const keyed = [...document.querySelectorAll(`${PALETTE}[data-hotkey="${key}" i]`)].find((palette) => !palette.closest(OFF));
    if (!keyed) return;
    event.preventDefault();
    if (event.repeat) return;
    return keyed.open ? keyed.close() : keyed.showModal();
  }
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const palette = from(event, PALETTE);
  if (palette && !from(event, "[popover]")) return paletteKey(event, palette);
  const tab = from(event, TAB);
  if (tab) return tabKey(event, tab);
  const menu = from(event, MENU);
  // Back from a row's actions to the row.
  if (menu && acts() && /^Arrow[LR]/.test(event.key) && event.key !== ahead(menu)) acting.menu.hidePopover();
  else if (menu) menuKey(event, menu);
}

/* ---------------------------------------------------------------- a partly chosen box */

/** How many dialogs have opened. */
let turns = 0;

/**
 * What the page's own changes ask of the script. HTML has no attribute for a partly chosen checkbox, so
 * `data-indeterminate` stands in, whenever it is there. A palette that opens starts over, and one whose rows change
 * while it is open keeps a row marked.
 */
function onChange(records) {
  const redrawn = new Set();
  for (const record of records) {
    const target = record.target;
    if (record.attributeName === "open") {
      if (target.open) document[STARTED].turns.set(target, ++turns);
      if (target.matches(PALETTE) && target.open && !target.closest(OFF)) opened(target);
      // A dialog opened over the toasts, or one that held them closed: they go where they can be reached.
      if (target.matches("dialog")) settle(document.querySelectorAll(".toaster > .toast"));
    } else if (record.type === "attributes") {
      if (target.matches("input") && !target.closest(OFF)) target.indeterminate = target.matches(SOME);
    } else {
      // The line for when nothing matches holds no row. An app may write there too, such as that it is loading.
      if (!target.matches?.(".palette-status")) redrawn.add(target.closest?.(`${PALETTE}[open]`));
      // Toasts inside something that was taken out of the page, as a framework drops a dialog and a router a page.
      for (const node of record.removedNodes) if (node instanceof Element) settle(node.querySelectorAll(".toast"));
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches(SOME) && !node.closest(OFF)) node.indeterminate = true;
        markMixed(node);
      }
    }
  }
  // Rows that an app drew again in an open palette, or that came after it opened: they are filtered where the script
  // filters, its first is marked unless the app marked one, and the field is told which. The list is not scrolled,
  // since a person may be reading further down it.
  for (const palette of redrawn) if (palette && !palette.closest(OFF)) (palette.matches("[data-filter]") ? sift : remark)(palette, true);
}

function markMixed(root) {
  for (const box of root.querySelectorAll(SOME)) if (!box.closest(OFF)) box.indeterminate = true;
}

function start() {
  // First of all, so that nothing else hears a press that is held back.
  document.addEventListener("click", onAsk, true);
  document.addEventListener("click", onTap, true);
  document.addEventListener("click", onClick);
  document.addEventListener("keydown", onKeydown);
  document.addEventListener("pointerdown", (event) => {
    pressed = event.target;
  });
  // Neither of these two bubbles, so they are heard on the way down.
  document.addEventListener("beforetoggle", onBeforeToggle, true);
  document.addEventListener("toggle", onToggle, true);
  document.addEventListener("scroll", onMove, { capture: true, passive: true });
  addEventListener("resize", onMove);
  document.addEventListener("input", (event) => {
    const palette = from(event, `${PALETTE}[data-filter]`);
    if (palette && event.target === fieldOf(palette)) sift(palette);
  });
  // The pointer marks the row it moves over. A row that scrolls under a pointer at rest is left alone, and so is
  // one under a finger, which is scrolling the list or about to press.
  document.addEventListener("pointermove", (event) => {
    const option = event.pointerType !== "touch" && (event.movementX || event.movementY) ? from(event, `${PALETTE} ${OPTION}`) : null;
    if (option && usable(option) && !marked(option) && !acts()) mark(option.closest(PALETTE), option, false);
  });
  // Focus that goes elsewhere leaves the question.
  document.addEventListener("focusin", (event) => asking?.contains(event.target) || calm());
  // A file leaves what it was over after it has entered the next thing, so one still inside the area has not left.
  for (const type of ["dragover", "dragleave", "drop"]) {
    document.addEventListener(type, (event) => {
      const area = from(event, ".drop-area");
      if (event.dataTransfer?.types.includes("Files") && !area?.contains(event.relatedTarget)) area?.toggleAttribute("data-drag", type === "dragover");
    });
  }
  // Each toast keeps its own clock, and hears here that the page was hidden or shown, or that focus moved, which may
  // have been to its corner or away from it.
  for (const type of ["visibilitychange", "focusin", "focusout"]) {
    document.addEventListener(type, () => {
      for (const made of document.querySelectorAll(".toast")) made.dispatchEvent(new Event("bruhs:clock"));
    });
  }
  markMixed(document);
  const changes = new MutationObserver(onChange);
  changes.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-indeterminate", "open"] });
  // For a copy of the module that did not start: it asks this one to hear what is waiting to be heard.
  document[STARTED].settled = () => onChange(changes.takeRecords());
}

if (HAS_PAGE && !document[STARTED]) {
  document[STARTED] = { waiting: [], toasts: new WeakSet(), turns: new WeakMap(), settled() {} };
  start();
}
