/** The guide's Markdown as HTML, with its code blocks highlighted at build time and each one given a button to copy it. */
import { Marked, type Tokens } from "marked";
import { highlight, type Language } from "./highlight.ts";

const KNOWN: Readonly<Record<string, Language>> = { html: "html", css: "css", tsx: "tsx", jsx: "tsx", ts: "tsx", js: "tsx", swift: "swift", bash: "bash", sh: "bash", json: "json" };
/** What a block of code is, as the small label over it says. */
const LABELS: Readonly<Record<Language, string>> = { html: "HTML", css: "CSS", tsx: "Script", swift: "Swift", bash: "Shell", json: "JSON", text: "Code" };
type Highlighted = Tokens.Code & { html?: string };
const languageOf = (token: { lang?: string }): Language => KNOWN[token.lang ?? ""] ?? "text";

const attribute = (value: string): string => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/**
 * A code block as `Snippet.astro` draws one: what it is, a button that copies it as it is written, and the code. Its
 * frame is the theme's `code-block`, which long text leaves alone, so the code inside takes no second frame, and it
 * keeps the size long text sets code in. The code scrolls sideways in a box of its own, under the button.
 */
function snippet(html: string, code: string, lang: Language, fold: boolean): string {
  const label = fold && lang === "text" ? "grid" : LABELS[lang];
  const button = `<button type="button" data-copy-text="${attribute(code)}" data-needs-script class="btn btn-ghost btn-sm copy-button pl-2">
<span class="copy-idle"><span class="icon-copy"></span>Copy${fold ? " " + label : ""}</span>
<span class="copy-done"><span class="icon-check"></span>Copied</span>
</button>`;
  const body = `<div data-scroll class="overflow-x-auto px-4 pb-4 text-(length:--prose-code) leading-[1.6]">${html}</div>`;
  if (fold) return `<div data-snippet class="code-block @container grid grid-cols-[minmax(0,1fr)_auto] items-start overflow-hidden p-0">
<details class="group/code col-span-full row-start-1 min-w-0">
<summary class="@3xs:mr-32 min-h-11 cursor-pointer content-center pl-4 text-label-sm text-fg-secondary hover:text-fg">
<span class="group-open/code:hidden">Show ${label}</span>
<span class="hidden group-open/code:inline">Hide ${label}</span>
</summary>
${body}
</details>
<div class="relative col-start-2 @3xs:row-start-1 my-1 mr-2">${button}</div>
</div>
`;
  return `<div data-snippet class="code-block overflow-hidden p-0">
<div class="flex flex-wrap items-center justify-between py-1 pr-2 pl-4">
<span class="text-label-sm text-fg-tertiary">${label}</span>
${button}
</div>
${body}
</div>
`;
}

const parser = (fold: boolean) => new Marked({
  gfm: true,
  async: true,
  async walkTokens(token) {
    if (token.type !== "code") return;
    const code = token as Highlighted;
    code.html = await highlight(code.text, languageOf(code));
  },
  renderer: {
    code(token) {
      return snippet((token as Highlighted).html ?? "", token.text, languageOf(token), fold);
    },
    // A line breaks after a minus, and `-mx-3` would read as `mx-3`, the opposite. So a class that starts with one goes
    // to the next line whole, and breaks inside only where it is longer than a line: a phone with large text.
    codespan(token) {
      return /^-[a-z]/.test(token.text) && `<code class="inline-block leading-none">${attribute(token.text)}</code>`;
    },
  },
});

/**
 * A table sits in a box that scrolls sideways, so a wide one doesn't widen the page. The table stays a table: one
 * made to scroll by itself is no longer a table to some browsers. The box's name is what `scrollers.ts` gives it
 * when it overflows and takes focus. Code in the Markdown is escaped by then, so only real tables match.
 */
const boxed = (html: string): string => html.replaceAll("<table>", '<div data-scroll="Table"><table>').replaceAll("</table>", "</table></div>");

const inline = parser(false);
const folded = parser(true);

export async function renderMarkdown(markdown: string, foldCode = false): Promise<string> {
  const marked = foldCode ? folded : inline;
  return boxed((await marked.parse(markdown)) as string);
}
