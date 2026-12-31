/**
 * The theme's icon tables, read once at build time. Only the Icons page and its drawings endpoint import this.
 */
import bruhs from "@bruhs/theme/icons/bruhs.json";
import core from "@bruhs/theme/icons/core.json";

/** Bruhs' own drawings at 16, 20 and 24px (plus matched fill cuts). */
export const own = bruhs as Readonly<Record<string, Readonly<Record<string, readonly string[]>>>>;
/** The core icons, each with its SF Symbol. */
export const symbols: Readonly<Record<string, string>> = core;

/** Browsing order. An icon belongs to one section even when several search terms find it. */
export const categories = [
  ["Common actions", "magnifying-glass house gear plus pencil trash copy check x bell user heart bookmark folder file lock eye envelope"],
  ["Navigation", "arrow-left arrow-right arrow-up arrow-down arrow-up-right arrow-elbow-left-up arrow-u-up-left arrow-u-up-right arrows-clockwise arrows-left-right arrows-in arrows-out caret-left caret-right caret-up caret-down caret-up-down"],
  ["Layout and editing", "sidebar-simple chat-width-comfortable chat-width-wide chat-width-full rows squares-four list dots-three dots-three-vertical dots-six-vertical sliders-horizontal funnel-simple sort-ascending sort-descending minus plus-circle minus-circle clipboard floppy-disk eraser scissors text-aa link-simple"],
  ["Files and data", "archive folder-open folder-plus folder-tree file-plus file-text file-code file-diff file-png file-svg book-open paperclip download-simple upload-simple cloud cloud-arrow-up hard-drive database chart-bar chart-line trend-up trend-down"],
  ["Communication", "users user-plus chat-circle at paper-plane share push-pin tag flag globe hash"],
  ["Media", "image images camera film-strip play pause stop skip-back skip-forward music-notes microphone microphone-slash speaker-high speaker-slash"],
  ["Status and security", "check-circle x-circle info question warning warning-circle shield-check shield-warning sign-in sign-out key lock-open eye-slash wifi-high wifi-slash pulse"],
  ["Tools and devices", "calendar-blank clock clock-counter-clockwise timer monitor device-mobile keyboard command terminal code git-branch git-pull-request binary brain power plug wrench dice credit-card"],
  ["Appearance", "sun moon circle-half star sparkle lightbulb leaf"],
] as const;
