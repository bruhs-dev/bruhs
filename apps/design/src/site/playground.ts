import { example as original } from "./playgrounds/original";
import { field } from "./playgrounds/field";
import { badge } from "./playgrounds/badge";
import { navigation } from "./playgrounds/navigation";
import { table } from "./playgrounds/table";
import { overlay } from "./playgrounds/overlay";
import { code } from "./playgrounds/code";

/** The first example and every combination a reader makes use the same markup. */
export type Playground = "button" | "field" | "feedback" | "badge" | "navigation" | "table" | "overlay" | "code";
export type Values = Record<string, string>;
interface Control {
  name: string;
  label: string;
  value: string;
  choices?: string[];
  wide?: boolean;
  /** Show these fields only for the named component choices. */
  forKinds?: string[];
}

export const controls: Record<Playground, Control[]> = {
  button: [
    { name: "tone", label: "Style", value: "Primary", choices: ["Primary", "Soft", "Outline", "Ghost", "Soft danger", "Danger"] },
    { name: "size", label: "Size", value: "Default", choices: ["Default", "Small"] },
    { name: "state", label: "State", value: "Default", choices: ["Default", "Hover", "Pressed", "Focused", "Disabled", "Loading"] },
    { name: "label", label: "Label", value: "Save draft" },
    { name: "icon", label: "Icon", value: "check" },
    { name: "placement", label: "Position", value: "Before", choices: ["Before", "After", "Icon only", "None"] },
  ],
  field: [
    { name: "type", label: "Type", value: "Text", choices: ["Text", "Email", "Search", "URL", "Tel", "Textarea"] },
    { name: "size", label: "Size", value: "Default", choices: ["Default", "Small"] },
    { name: "state", label: "State", value: "Default", choices: ["Default", "Invalid", "Read only", "Disabled"] },
    { name: "label", label: "Label", value: "Display name" },
    { name: "required", label: "Requirement", value: "Required", choices: ["Required", "Optional"] },
    { name: "help", label: "Help text", value: "Public name." },
    { name: "error", label: "Error message", value: "Enter a name." },
  ],
  feedback: [
    { name: "kind", label: "Component", value: "Alert", choices: ["Alert", "Toast"] },
    { name: "tone", label: "Tone", value: "Normal", choices: ["Normal", "Critical", "Warning", "Accent", "Neutral"] },
    { name: "iconMode", label: "Icon", value: "Automatic", choices: ["Automatic", "None"] },
    { name: "message", label: "Message", value: "Changes saved.", wide: true },
  ],
  badge: [
    { name: "kind", label: "Component", value: "Badge", choices: ["Badge", "Avatar"] },
    { name: "tone", label: "Tone", value: "Normal", choices: ["Neutral", "Normal", "Warning", "Critical", "Accent", "Lychee", "Persimmon", "Durian", "Pandan", "Blueberry", "Mangosteen", "Dragonfruit"], forKinds: ["Badge"] },
    { name: "style", label: "Style", value: "Soft", choices: ["Soft", "Outline"], forKinds: ["Badge"] },
    { name: "label", label: "Label", value: "Synced", forKinds: ["Badge"] },
    { name: "mark", label: "Icon", value: "Check", choices: ["Check", "Warning", "Pulse", "Star", "None"], forKinds: ["Badge"] },
    { name: "position", label: "Position", value: "Before", choices: ["Before", "After"], forKinds: ["Badge"] },
    { name: "person", label: "Full name", value: "Ada Lin", forKinds: ["Avatar"] },
    { name: "size", label: "Size", value: "Default", choices: ["Small", "Default", "Large"], forKinds: ["Avatar"] },
  ],
  navigation: [
    { name: "kind", label: "Component", value: "Disclosure", choices: ["Disclosure", "Tabs", "Sidebar", "Breadcrumb", "Link", "List row", "Pagination"] },
    { name: "label", label: "Label", value: "Projects", forKinds: ["Disclosure", "Tabs", "Sidebar", "Breadcrumb", "Link", "List row"] },
    { name: "detail", label: "Description", value: "Your shared workspaces.", forKinds: ["Disclosure", "Tabs", "List row"] },
    { name: "style", label: "Style", value: "Default", choices: ["Default", "Quiet", "No underline"], forKinds: ["Link"] },
    { name: "page", label: "Current page", value: "2", choices: ["1", "2", "3"], forKinds: ["Pagination"] },
  ],
  table: [
    { name: "density", label: "Density", value: "Default", choices: ["Default", "Compact"] },
    { name: "hover", label: "Row hover", value: "On", choices: ["On", "Off"] },
    { name: "selection", label: "Selection", value: "None", choices: ["None", "Checkboxes"] },
    { name: "sort", label: "Sorting", value: "On", choices: ["On", "Off"] },
    { name: "rows", label: "Rows", value: "3", choices: ["1", "2", "3", "4"] },
    { name: "caption", label: "Caption", value: "Recent files" },
  ],
  overlay: [
    { name: "kind", label: "Component", value: "Dialog", choices: ["Dialog", "Sheet", "Menu", "Tooltip", "Command palette"] },
    { name: "label", label: "Trigger", value: "Share project" },
    { name: "dismiss", label: "Outside click", value: "Keep open", choices: ["Keep open", "Dismiss"], forKinds: ["Dialog", "Sheet", "Command palette"] },
    { name: "title", label: "Title", value: "Share this project?", forKinds: ["Dialog", "Sheet", "Command palette"] },
    { name: "action", label: "Action", value: "Share", forKinds: ["Dialog", "Sheet", "Menu", "Command palette"] },
    { name: "intent", label: "Action style", value: "Primary", choices: ["Primary", "Danger"], forKinds: ["Dialog", "Sheet"] },
    { name: "hint", label: "Hint", value: "Invite collaborators", forKinds: ["Tooltip"] },
  ],
  code: [
    { name: "kind", label: "Component", value: "Code block", choices: ["Code block", "Inline code", "Shortcut", "Key hints"] },
    { name: "overflow", label: "Long lines", value: "Scroll", choices: ["Scroll", "Wrap"], forKinds: ["Code block"] },
    { name: "content", label: "Code", value: "pnpm --filter @bruhs/theme check", wide: true, forKinds: ["Code block", "Inline code"] },
    { name: "keys", label: "Keys", value: "⌘ K", forKinds: ["Shortcut", "Key hints"] },
    { name: "label", label: "Action", value: "Search", forKinds: ["Shortcut", "Key hints"] },
  ],
};

export const defaults = (kind: Playground): Values => Object.fromEntries(controls[kind].map(({ name, value }) => [name, value]));

export function example(kind: Playground): string {
  const values = defaults(kind);
  if (kind === "button" || kind === "feedback") return original(kind, values);
  return { field, badge, navigation, table, overlay, code }[kind](values);
}
