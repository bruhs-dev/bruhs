import type { APIRoute } from "astro";
import { expand, markdownOf } from "@/site/guide";
import { changelog, loadGuide, tokenFile } from "@/site/load";
import { GROUPS, type PageEntry, pages, plainTextOf } from "@/site/pages";
import { unpublished } from "@/site/published";
import { buildLogoCode, LOGO_CODE_PLACEHOLDERS } from "@/utils/logo-code";

export const prerender = true;

export function getStaticPaths() {
  return pages.map((page) => ({ params: { page: page.path === "/" ? "index" : page.path.slice(1) }, props: { page } }));
}

// Pasted Markdown must still point to the right topic without the browser's base URL.
const absolute = (path: string) => new URL(path, import.meta.env.SITE).href;
const guide = loadGuide((path) => absolute(`${path}.md`));
const link = (page: PageEntry) => `[${page.name}](${absolute(plainTextOf(page))})`;
const version = tokenFile.version;
const notice = unpublished(version);

/** Keep the default handoff small. Each rule also appears on Principles and in the package. */
function agentBrief(): string {
  const rules = expand(["core-philosophy", "when-in-doubt/verify-the-interface"], guide.blocks);
  const topics = GROUPS.map((group) => {
    const links = pages.filter((page) => page.group === group && page.guide.length).map(link);
    return `**${group}**  \n${links.join(", ")}`;
  });
  return [
    notice ?? `This guide uses @bruhs/theme ${version}.`,
    "Check the target app's installed version and existing patterns before editing. Use its local theme guide if versions differ.",
    ...rules.map((block) => `## ${block.title}\n\n${block.markdown}`),
    "## Topics",
    ...topics,
    `[Full guide](${absolute("/llms.txt")})  \n[Changelog](${absolute("/changelog.md")})`,
  ].join("\n\n");
}

function extraFor(page: PageEntry): string {
  if (page.path === "/agents") return agentBrief();
  if (page.path === "/") {
    const listed = pages.map((entry) => `- ${link(entry)}, ${entry.line}`).join("\n");
    return `${guide.opening.replace(/^# .*\n+/, "")}\n\n## Pages\n\n${listed}`;
  }
  if (page.path === "/start") return notice ?? "";
  if (page.path === "/changelog") return changelog.replace(/^# .*\n+/, "");
  if (page.path === "/bruhs") return `The face as a React component with no dependencies. Replace each placeholder with a color.\n\n\`\`\`tsx\n${buildLogoCode(LOGO_CODE_PLACEHOLDERS)}\n\`\`\``;
  return "";
}

export const GET: APIRoute = ({ props }) => {
  const page = props.page as PageEntry;
  const context = page.guide.length ? `Bruhs ${version}  \n[UI rules and verification](${absolute("/agents.md")})` : "";
  return new Response(markdownOf(page, guide, extraFor(page), context), { headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=300, s-maxage=3600" } });
};
