import type { SearchRecord } from "./search-index.ts";

// Words people use for the action, even when the drawing is named for an object.
const aliases: Record<string, string[]> = {
  "magnifying-glass": ["search", "find", "lookup"],
  house: ["home"],
  gear: ["settings", "preferences"],
  plus: ["add", "new", "create"],
  minus: ["remove"],
  pencil: ["edit", "write", "rename"],
  trash: ["delete", "remove", "bin"],
  copy: ["duplicate"],
  clipboard: ["paste"],
  check: ["done", "confirm"],
  x: ["close", "cancel", "dismiss"],
  bell: ["notification", "notifications", "alert"],
  user: ["profile", "account"],
  users: ["people", "team"],
  "user-plus": ["add", "invite", "person"],
  "device-mobile": ["phone", "smartphone", "cellphone"],
  "git-branch": ["branch", "version", "control"],
  "git-pull-request": ["pr", "merge"],
  "file-png": ["raster", "bitmap", "image"],
  "file-svg": ["vector", "bezier"],
  "file-diff": ["diff", "git", "changes", "patch"],
  "folder-tree": ["directory", "file", "hierarchy"],
  "book-open": ["documentation", "manual", "read"],
  brain: ["thinking", "reasoning", "intelligence"],
  command: ["cmd", "⌘", "shortcut"],
  plug: ["plugin", "extension", "connector"],
  dice: ["die", "roll", "randomize", "shuffle"],
  heart: ["like", "favorite"],
  star: ["favorite", "rating"],
  eye: ["show", "visible", "preview"],
  "eye-slash": ["hide", "hidden"],
  envelope: ["mail", "email", "inbox"],
  "chat-circle": ["message", "comment"],
  "paper-plane": ["send"],
  "floppy-disk": ["save"],
  "funnel-simple": ["filter"],
  "sliders-horizontal": ["adjust", "controls"],
  "lock-open": ["unlock"],
  "arrows-clockwise": ["refresh", "reload", "sync"],
  "arrow-u-up-left": ["undo"],
  "arrow-u-up-right": ["redo"],
  "sign-in": ["login"],
  "sign-out": ["logout"],
  "dots-three": ["more", "options"],
  list: ["menu"],
  "squares-four": ["grid"],
  "calendar-blank": ["date"],
  question: ["help"],
};

export function iconRecord(name: string, symbol?: string): SearchRecord {
  const written = `icon-${name}`;
  const a = [written, ...(symbol && symbol !== name ? [symbol] : []), ...(aliases[name] ?? [])];
  return { k: "icon", n: name, a, h: "Icons", u: `/icons#${written}`, c: symbol ? { class: written, swift: symbol } : { class: written } };
}
