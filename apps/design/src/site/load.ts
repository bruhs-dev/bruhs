/**
 * The site's data, read once at build time. This is the only module in `src/site` with imports that Vite resolves
 * and Node can't, so everything else stays testable with `node --test`.
 */
import authentication from "@bruhs/theme/guide/authentication.md?raw";
import onboarding from "@bruhs/theme/guide/onboarding.md?raw";
import search from "@bruhs/theme/guide/search.md?raw";
import fileUploads from "@bruhs/theme/guide/file-uploads.md?raw";
import settings from "@bruhs/theme/guide/settings.md?raw";
import dataManagement from "@bruhs/theme/guide/data-management.md?raw";
import destructiveActions from "@bruhs/theme/guide/destructive-actions.md?raw";
import approvals from "@bruhs/theme/guide/approvals.md?raw";
import work from "@bruhs/theme/guide/work.md?raw";
import agents from "@bruhs/theme/AGENTS.md?raw";
import brandAssets from "@bruhs/theme/guide/brand-assets.md?raw";
import dither from "@bruhs/theme/guide/dither.md?raw";
import nativeApps from "@bruhs/theme/guide/native-apps.md?raw";
import painterly from "@bruhs/theme/guide/painterly-3d-pixel-art.md?raw";
import pixelArt from "@bruhs/theme/guide/pixel-art.md?raw";
import voxelArt from "@bruhs/theme/guide/voxel-art.md?raw";
import feedback from "@bruhs/theme/guide/feedback.md?raw";
import script from "@bruhs/theme/guide/script.md?raw";
import typeDetails from "@bruhs/theme/guide/type-details.md?raw";
import changelogText from "@bruhs/theme/CHANGELOG.md?raw";
import coreIcons from "@bruhs/theme/icons/core.json";
import base from "@bruhs/theme/styles/base.css?raw";
import components from "@bruhs/theme/styles/components.css?raw";
import roles from "@bruhs/theme/styles/roles.css?raw";
import tokens from "@bruhs/theme/tokens.json";
import { classesIn, utilitiesIn } from "./classes.ts";
import { FACE_ICONS, FRUIT_ICONS } from "./icons.ts";
import { cutGuide, joinGuide, outlineOf } from "./guide.ts";
import { type PageEntry, pages, type SectionEntry } from "./pages.ts";
import { buildIndex } from "./search-index.ts";
import { allTokens, type TokenFile } from "./tokens.ts";

// Use the same source for the rendered pages and for Markdown that travels outside the site.
export const loadGuide = (to?: (page: string) => string) =>
  cutGuide(joinGuide(agents, { authentication, onboarding, search, "file-uploads": fileUploads, settings, "data-management": dataManagement, "destructive-actions": destructiveActions, approvals, work, script, feedback, "type-details": typeDetails, "native-apps": nativeApps, dither, "pixel-art": pixelArt, "voxel-art": voxelArt, "painterly-3d-pixel-art": painterly, "brand-assets": brandAssets }, to));
export const guide = loadGuide();
export const tokenFile = tokens as unknown as TokenFile;
export const componentsCss: string = components;
export const changelog: string = changelogText;

/**
 * What each role is for, from the guide's own table of roles, keyed by utility. A row that names two roles gives
 * both the same words.
 */
export const roleUses: Readonly<Record<string, string>> = (() => {
  const block = guide.blocks.find((entry) => entry.address === "color-vocabulary/roles");
  if (!block) throw new Error("The guide has no roles section to read each role's use from.");
  const uses: Record<string, string> = {};
  for (const line of block.markdown.split("\n")) {
    const cells = line.split("|").map((cell) => cell.trim());
    if (cells.length < 6 || !cells[1].startsWith("`")) continue;
    for (const [, name] of cells[1].matchAll(/`([a-z-]+)`/g)) uses[name] = cells[4];
  }
  return uses;
})();

/** A page's sections, in order. */
export const outline = (page: PageEntry): SectionEntry[] => outlineOf(page, guide.blocks, changelog);

/** The core icons, each with its SF Symbol, in the list's order. */
export const coreSymbols: Readonly<Record<string, string>> = coreIcons;

export const searchIndex = buildIndex({
  pages,
  blocks: guide.blocks,
  changelog,
  tokens: allTokens(tokenFile),
  classes: classesIn(componentsCss),
  utilities: utilitiesIn(base + roles),
  icons: [...Object.entries(coreSymbols).map(([name, symbol]) => ({ name, symbol })), ...[...FACE_ICONS, ...FRUIT_ICONS].map((name) => ({ name }))],
});
