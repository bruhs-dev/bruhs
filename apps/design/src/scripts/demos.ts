/**
 * What a demo needs to respond, each of which is an app's to do: a segmented control that flips its pressed item, a
 * menu whose pressed row becomes the choice made, a sidebar whose mark follows a press, a table that sorts and lets a row be chosen, a slider that says its number, a form
 * that says what is wrong, and the calls that make a toast. Nothing here is part of a class, and nothing here is what the theme's script does.
 */
import { toast } from "@bruhs/theme/script";

/** What an app would do when a toast's action is pressed. The page has no message to put back and no scan to save. */
const restore = () => {};
const save = () => {};

/** The toasts of the Feedback page, each made as its line of the page's printed script says. */
const TOASTS: Record<string, () => unknown> = {
  plain: () => toast("Link copied"),
  undo: () => toast("Message deleted", { icon: "icon-trash", action: { label: "Undo", run: restore } }),
  failed: () => toast("Couldn't save the scan", { tone: "tone-critical", icon: "icon-warning-circle", action: { label: "Try again", run: save } }),
  stays: () => toast("Moved 3 files to the Trash", { tone: "tone-normal", icon: "icon-check", duration: 0 }),
};

const LIVE = ":is([data-demo-preview],[data-home-showcase])";

document.addEventListener("click", (event) => {
  const button = event.target instanceof Element ? event.target.closest<HTMLElement>(`${LIVE} [data-toast]`) : null;
  if (button) TOASTS[button.dataset.toast ?? ""]?.();
});

/** A command that is run says so, since the page has nothing to scan. In an app the row does its own work. */
document.addEventListener("click", (event) => {
  const row = event.target instanceof Element ? event.target.closest('[data-demo-preview] .palette :is([role="option"], [role="menuitem"])') : null;
  const words = [...(row?.childNodes ?? [])].find((node) => node.nodeType === Node.TEXT_NODE)?.textContent?.trim();
  if (row && words && !row.hasAttribute("data-run")) toast(`You chose ${words}`, { icon: row.querySelector("span")?.className });
});

document.addEventListener("click", (event) => {
  const item = event.target instanceof Element ? event.target.closest<HTMLElement>(`${LIVE} .segmented-item`) : null;
  const group = item?.closest(".segmented");
  if (!item || !group) return;
  for (const other of group.querySelectorAll(".segmented-item")) other.setAttribute("aria-pressed", String(other === item));
  const island = item.closest<HTMLElement>("[data-home-island]");
  const theme = item.dataset.homeTheme;
  if (island && theme) theme === "auto" ? delete island.dataset.theme : (island.dataset.theme = theme);
});

/** A menu of choices: the pressed row is checked and the others are not. The row closes the menu itself. */
document.addEventListener("click", (event) => {
  const row = event.target instanceof Element ? event.target.closest('[data-demo-preview] [role="menuitemradio"]') : null;
  const menu = row?.closest('[role="menu"]');
  if (!row || !menu) return;
  for (const other of menu.querySelectorAll('[role="menuitemradio"]')) other.setAttribute("aria-checked", String(other === row));
});

/** A sidebar's mark. In an app each link opens a page, which arrives with its own link marked. */
document.addEventListener("click", (event) => {
  const link = event.target instanceof Element ? event.target.closest("[data-demo-preview] .sidebar-item") : null;
  if (!link) return;
  for (const other of link.closest(".sidebar")?.querySelectorAll(".sidebar-item") ?? []) {
    if (other === link) other.setAttribute("aria-current", "page");
    else other.removeAttribute("aria-current");
  }
});

/** A heading that sorts. The page reorders the rows and says which way, as an app would: the class only draws the arrow. */
document.addEventListener("click", (event) => {
  const heading = event.target instanceof Element ? event.target.closest<HTMLTableCellElement>("[data-demo-preview] table.table th[aria-sort]") : null;
  const table = heading?.closest("table");
  const body = table?.tBodies[0];
  if (!heading || !table || !body || !(event.target as Element).closest("button")) return;
  const way = heading.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
  for (const other of table.querySelectorAll("th[aria-sort]")) other.setAttribute("aria-sort", other === heading ? way : "none");
  /** A cell that starts with a number sorts by it: every size here is in one unit. */
  const key = (row: HTMLTableRowElement): number | string => {
    const text = row.cells[heading.cellIndex]?.textContent?.trim() ?? "";
    const number = Number.parseFloat(text.replace(/,/g, ""));
    return Number.isNaN(number) ? text : number;
  };
  const rows = [...body.rows].sort((a, b) => {
    const [first, second] = [key(a), key(b)];
    const order = typeof first === "number" && typeof second === "number" ? first - second : String(first).localeCompare(String(second));
    return way === "ascending" ? order : -order;
  });
  body.append(...rows);
});

/** Keep the parent in sync when just some folders are chosen. */
document.addEventListener("change", (event) => {
  const folders = event.target instanceof HTMLInputElement ? event.target.closest("[data-demo-preview] #folders") : null;
  const all = folders?.querySelector<HTMLInputElement>("[name=all]");
  if (!folders || !all) return;
  const items = [...folders.querySelectorAll<HTMLInputElement>("[name=folder]")];
  if (event.target === all) {
    for (const item of items) item.checked = all.checked;
  }
  all.checked = items.every((item) => item.checked);
  all.toggleAttribute("data-indeterminate", !all.checked && items.some((item) => item.checked));
});

/** A box that chooses its row. */
document.addEventListener("change", (event) => {
  const box = event.target instanceof HTMLInputElement && event.target.type === "checkbox" ? event.target : null;
  box?.closest("[data-demo-preview] table.table tbody tr")?.setAttribute("aria-selected", String(box.checked));
});

/** A slider's number, beside its label. */
document.addEventListener("input", (event) => {
  const slider = event.target instanceof HTMLInputElement && event.target.matches(`${LIVE} .range`) ? event.target : null;
  const number = slider && document.querySelector<HTMLOutputElement>(`output[for="${slider.id}"]`);
  if (number) number.value = `${slider.value}%`;
});

/** The form of the Forms page, as its printed script says. Shows or clears the message under a field. */
function check(field: HTMLInputElement): boolean {
  const error = document.getElementById(`${field.id}-error`);
  const wrong = !field.checkValidity();
  if (!error) return !wrong;
  error.hidden = !wrong;
  if (wrong) {
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", error.id);
  } else {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  }
  return !wrong;
}
document.addEventListener("submit", (event) => {
  const form = event.target instanceof HTMLFormElement && event.target.matches("[data-demo-preview] form[novalidate]") ? event.target : null;
  if (!form) return;
  event.preventDefault();
  const wrong = [...form.querySelectorAll<HTMLInputElement>("[required]")].filter((field) => !check(field));
  if (wrong.length) wrong[0].focus();
  else toast("Account created", { tone: "tone-normal", icon: "icon-check" });
  // On the way down: the site's router listens on the document too, and would open the form's address as a page.
}, true);
document.addEventListener("input", (event) => {
  if (event.target instanceof HTMLInputElement && event.target.matches('[data-demo-preview] form[novalidate] [aria-invalid="true"]')) check(event.target);
});
