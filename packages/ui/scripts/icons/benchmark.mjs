#!/usr/bin/env node
/**
 * Blind open-ended monochrome icon recognition benchmark for Bruhs' own drawings.
 *
 * Every icon Bruhs draws must pass two bars: mathematical precision (`tests/own-icons.test.ts`) and unprompted
 * recognition in monochrome without color, labels, or a candidate list.
 *
 * Usage:
 *   node scripts/icons/benchmark.mjs generate [--set all|core|fills|faces|fruits|brand] [--icons a,b] [--mode standard|tiny] [--seed 42] [--per-sheet 16] [--out <dir>]
 *   node scripts/icons/benchmark.mjs grade <responses.json> --manifest <manifest.json> [--out <report.json>] [--strict] [--min-hit 0.9]
 *   node scripts/icons/benchmark.mjs metrics [--set all|core|fills|faces|fruits|brand] [--icons a,b]
 *
 * Workflow:
 *   1. `generate` shuffles icons deterministically and renders unlabeled monochrome PNG contact sheets at 72px, 24px,
 *      and 16px via @resvg/resvg-js, plus a separate `manifest.json` (answer key) and `prompts.json` (ready-to-send
 *      blind prompts).
 *   2. Pass ONLY the PNG sheet(s) and matching blind prompt to a fresh reviewer/agent with zero access to the codebase
 *      or `manifest.json`, collecting a JSON array/map of open-ended guesses.
 *   3. `grade` scores #1 hit rate, top-2 hit rate, and confidence (1–5), flagging any icon that misses #1 or scores
 *      confidence <= 3 so its silhouette can be refined and re-tested.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const PACKAGE_ROOT = fileURLToPath(new URL("../..", import.meta.url));
const BRUHS_JSON = path.join(PACKAGE_ROOT, "src/lib/icons/bruhs.json");
const CORE_JSON = path.join(PACKAGE_ROOT, "src/lib/icons/core.json");

const FRUIT_NAMES = new Set([
  "lychee",
  "persimmon",
  "durian",
  "pandan",
  "blueberry",
  "mangosteen",
  "dragonfruit",
  "rambutan",
  "longan",
]);

/** Accepted open-ended concept patterns for every Bruhs icon (lowercase regexes). */
export const CONCEPTS = {
  // Development tools, devices and reference material
  "device-mobile": [/\b(smart\s*phone|cell\s*phone|phone|iphone|mobile)\b/],
  "git-branch": [/\bbranch(es|ing)?\b/, /\bgit fork\b/],
  "git-pull-request": [/\b(pull|merge)[ -]?request\b/, /\bpr\b/],
  "file-diff": [/\bdiff(erence)?\b/, /\b(file|code|document) changes\b/, /\bpatch\b/],
  "folder-tree": [/\b(folder|file|directory) (tree|hierarchy|structure)\b/, /\btree view\b/, /\bnested folders\b/],
  "book-open": [/\bbook\b/, /\bmanual\b/, /\bdocumentation\b/],
  "user-plus": [/\b(add|new|invite) (a )?(user|person|member|contact|friend)\b/, /\b(user|person) (plus|add)\b/],
  brain: [/\bbrain\b/],
  command: [/\b(command|cmd)\b/, /⌘/],
  plug: [/\bplug(in)?\b/],

  // Core UI icons
  archive: [/\barchive\b/, /\bstorage box\b/, /\bfile box\b/, /\bcardboard box\b/, /\bdocument box\b/, /\binbox\b/, /\bbox\b/],
  "arrow-down": [/\barrow\s+down\b/, /\bdown\s+arrow\b/, /\bmove\s+down\b/, /\bpoint(ing)?\s+down\b/, /\bscroll\s+down\b/, /\bsort\s+desc/],
  "arrow-elbow-left-up": [/\bparent\s+(folder|directory)\b/, /\bup\s+(one\s+)?level\b/, /\bgo\s+up\b/, /\blevel\s+up\b/, /\bturn\s+(left\s+and\s+)?up\b/, /\belbow\s+arrow\b/, /\breturn\s+up\b/, /\bup\s+left\b/, /\bleft[\s-]+up\b/, /\bnavigate\s+up\b/],
  "arrow-left": [/\barrow\s+left\b/, /\bleft\s+arrow\b/, /\bback\b/, /\bprevious\b/, /\bgo\s+left\b/, /\bpoint(ing)?\s+left\b/],
  "arrow-right": [/\barrow\s+right\b/, /\bright\s+arrow\b/, /\bforward\b/, /\bnext\b/, /\bgo\s+right\b/, /\bpoint(ing)?\s+right\b/],
  "arrow-u-up-left": [/\bundo\b/, /\breply\b/, /\bu[\s-]?turn\b/, /\breturn\b/, /\bgo\s+back\b/, /\brevert\b/, /\bcurved\s+arrow\s+left\b/],
  "arrow-u-up-right": [/\bredo\b/, /\bforward\b/, /\bu[\s-]?turn\b/, /\breturn\b/, /\brepeat\b/, /\bcurved\s+arrow\s+right\b/],
  "arrow-up": [/\barrow\s+up\b/, /\bup\s+arrow\b/, /\bmove\s+up\b/, /\bpoint(ing)?\s+up\b/, /\bscroll\s+up\b/],
  "arrow-up-right": [/\bexternal(\s+link)?\b/, /\bopen\s+(in\s+)?new\b/, /\bup[\s-]+right\s+arrow\b/, /\barrow\s+up[\s-]+right\b/, /\bdiagonal\s+arrow\b/, /\boutbound\b/, /\btop[\s-]+right\s+arrow\b/],
  "arrows-clockwise": [/\brefresh\b/, /\breload\b/, /\bsync\b/, /\bretry\b/, /\bclockwise\b/, /\brotate\b/, /\bupdate\b/, /\bcycle\b/],
  "arrows-in": [/\bcollapse\b/, /\bminimize\b/, /\bshrink\b/, /\bcontract\b/, /\bexit\s+full\s*screen\b/, /\bcompress\b/, /\binward\b/, /\bzoom\s+out\b/, /\bclose\s+full/],
  "arrows-left-right": [/\bswap\b/, /\bexchange\b/, /\bswitch\b/, /\btransfer\b/, /\bcompare\b/, /\bbidirectional\b/, /\bleft[\s-]+right\b/, /\btwo[\s-]+way\b/, /\bconvert\b/, /\btrade\b/],
  "arrows-out": [/\bexpand\b/, /\bfull\s*screen\b/, /\bmaximize\b/, /\benlarge\b/, /\bresize\b/, /\bopen\s+full\b/, /\boutward\b/, /\bzoom\s+in\b/, /\bstretch\b/],
  at: [/\bat\b/, /\bmention\b/, /\bemail\b/, /\bhandle\b/, /\busername\b/, /@/],
  bell: [/\bbell\b/, /\bnotification/, /\balert\b/, /\breminder\b/, /\balarm\b/, /\bring\b/],
  binary: [/\bbinary\b/, /\b0\s*1\b/, /\b01\b/, /\b10\b/, /\bzeros?\s+and\s+ones?\b/, /\bdata\b/, /\bbyte/, /\bmachine\s+code\b/, /\braw\s+code\b/],
  bookmark: [/\bbookmark\b/, /\bsave\b/, /\bribbon\b/, /\bfavorit/, /\bread\s+later\b/],
  "calendar-blank": [/\bcalendar\b/, /\bdate\b/, /\bschedule\b/, /\bevent\b/],
  camera: [/\bcamera\b/, /\bphoto(graph)?\b/, /\bsnapshot\b/, /\bcapture\b/],
  "caret-down": [/\bchevron\s+down\b/, /\bcaret\s+down\b/, /\bdropdown\b/, /\bexpand\b/, /\bdown\s+(chevron|caret|arrow)\b/, /\bcollapse\b/],
  "caret-left": [/\bchevron\s+left\b/, /\bcaret\s+left\b/, /\bleft\s+(chevron|caret)\b/, /\bback\b/, /\bprevious\b/],
  "caret-right": [/\bchevron\s+right\b/, /\bcaret\s+right\b/, /\bright\s+(chevron|caret)\b/, /\bnext\b/, /\bforward\b/, /\bdrill/],
  "caret-up": [/\bchevron\s+up\b/, /\bcaret\s+up\b/, /\bcollapse\b/, /\bup\s+(chevron|caret)\b/],
  "caret-up-down": [/\bsort\b/, /\bselect\b/, /\bcombo\s*box\b/, /\bup[\s/-]+down\b/, /\bdouble\s+(chevron|caret)\b/, /\bdropdown\b/, /\breorder\b/, /\bswitcher\b/],
  "chart-bar": [/\bbar\s*chart\b/, /\bchart\b/, /\bgraph\b/, /\banalytics\b/, /\bstats?\b/, /\bmetrics\b/, /\bhistogram\b/, /\breport\b/],
  "chart-line": [/\bline\s*chart\b/, /\bchart\b/, /\bgraph\b/, /\banalytics\b/, /\btrend\b/, /\bmetrics\b/, /\bplot\b/, /\bstats?\b/],
  "chat-width-comfortable": [/\b(?:comfortable|narrow|short|compact)\b.*\b(?:width|column|lines?|text|content)\b/],
  "chat-width-wide": [/\b(?:wide|medium|wider)\b.*\b(?:width|column|lines?|text|content)\b/],
  "chat-width-full": [/\b(?:full|maximum|long|widest)\b.*\b(?:width|column|lines?|text|content)\b/],
  "chat-circle": [/\bchat\b/, /\bcomment\b/, /\bmessage\b/, /\bspeech\s*bubble\b/, /\btalk\b/, /\bconversation\b/, /\bdiscuss/, /\breply\b/],
  check: [/\bcheck(\s*mark)?\b/, /\btick\b/, /\bdone\b/, /\bconfirm\b/, /\bcomplete\b/, /\bapprove\b/, /\bsuccess\b/],
  "check-circle": [/\bsuccess\b/, /\bcomplete/, /\bconfirm/, /\bcheck/, /\bverified\b/, /\bdone\b/, /\bapproved\b/, /\bvalid\b/],
  "circle-half": [/\bcontrast\b/, /\btheme\b/, /\bdark\s*\/?\s*light\b/, /\bhalf[\s-]+circle\b/, /\bappearance\b/, /\bcolor\s+mode\b/, /\bhalf[\s-]+moon\b/],
  clipboard: [/\bclipboard\b/, /\bpaste\b/, /\btask/, /\bform\b/, /\bnote\s*pad\b/],
  clock: [/\bclock\b/, /\btime\b/, /\bschedule\b/, /\bhistory\b/, /\brecent\b/, /\bwatch\b/, /\bhour/],
  "clock-counter-clockwise": [/\bhistory\b/, /\brecent\b/, /\brewind\b/, /\bversion\s+history\b/, /\btime\s+back\b/, /\brestore\b/, /\bundo\b/, /\bclock\b/, /\bbackup\b/],
  cloud: [/\bcloud\b/, /\bweather\b/, /\bstorage\b/, /\bsync\b/, /\bonline\b/],
  "cloud-arrow-up": [/\bcloud\s*upload\b/, /\bupload\b/, /\bbackup\b/, /\bsync\b/, /\bcloud\b/, /\bdeploy\b/],
  code: [/\bcode\b/, /\bhtml\b/, /\btag/, /\bprogramming\b/, /\bdeveloper\b/, /\bsource\b/, /\bmarkup\b/, /\bscript\b/],
  copy: [/\bcopy\b/, /\bduplicate\b/, /\bclone\b/, /\bclipboard\b/, /\blayers?\b/],
  "credit-card": [/\bcredit\s*card\b/, /\bcard\b/, /\bpay(ment)?\b/, /\bbilling\b/, /\bcheckout\b/, /\bwallet\b/, /\bdebit\b/],
  database: [/\bdatabase\b/, /\bdata\b/, /\bstorage\b/, /\bserver\b/, /\bsql\b/, /\bcylinder\b/, /\bstack\b/],
  dice: [/\b(?:die|dice)\b/, /\brandomi[sz]e\b/],
  "dots-six-vertical": [/\bdrag\b/, /\bgrip\b/, /\breorder\b/, /\bhandle\b/, /\bmove\b/, /\bsix\s+dots\b/, /\bgrab\b/],
  "dots-three": [/\bmore\b/, /\bellipsis\b/, /\bthree\s+dots\b/, /\bmenu\b/, /\boptions\b/, /\boverflow\b/, /\bactions\b/],
  "dots-three-vertical": [/\bmore\b/, /\bellipsis\b/, /\bthree\s+dots\b/, /\bmenu\b/, /\boptions\b/, /\boverflow\b/, /\bactions\b/, /\bkebab\b/, /\bvertical\s+(dots|menu|ellipsis)\b/],
  "download-simple": [/\bdownload\b/, /\bsave\b/, /\bexport\b/, /\bimport\b/],
  envelope: [/\bmail\b/, /\bemail\b/, /\benvelope\b/, /\bmessage\b/, /\binbox\b/, /\bcontact\b/, /\bletter\b/],
  eraser: [/\beraser\b/, /\berase\b/, /\bclear\b/, /\bremove\s+formatting\b/],
  eye: [/\bview\b/, /\bshow\b/, /\beye\b/, /\bvisib/, /\bpreview\b/, /\bwatch\b/, /\bsee\b/, /\binspect\b/],
  "eye-slash": [/\bhide\b/, /\bhidden\b/, /\binvisib/, /\bprivate\b/, /\bblind\b/, /\beye\s+(off|slash|hide)\b/, /\bmask\b/, /\bno\s+view\b/],
  file: [/\bfile\b/, /\bdocument\b/, /\bpage\b/, /\bblank\s+(file|page|doc)/, /\bpaper\b/, /\bsheet\b/],
  "file-code": [/\bcode\s*file\b/, /\bsource\s*(file|code)\b/, /\bscript\b/, /\bcode\b/, /\bprogramming\b/, /\bfile\s*code\b/, /\bdocument\b/, /\bdeveloper\b/],
  "file-plus": [/\bnew\s*(file|doc|document|page)\b/, /\badd\s*(file|doc|document|page)\b/, /\bcreate\s*(file|doc)/, /\bfile\s*plus\b/],
  "file-png": [/\bpng\b/, /\b(image|picture|photo|bitmap|raster|landscape)\b/],
  "file-svg": [/\bsvg\b/, /\bvector\b/, /\bb[eé]zier\b/, /\b(curve|path) (tool|editor|file|nodes?)\b/],
  "file-text": [/\bdocument\b/, /\bfile\b/, /\btext\s+file\b/, /\bpage\b/, /\bnote\b/, /\barticle\b/, /\bpaper\b/],
  "film-strip": [/\bfilm\b/, /\bvideo\b/, /\bmovie\b/, /\bcinema\b/, /\bmedia\b/, /\bclip\b/, /\bfootage\b/],
  flag: [/\bflag\b/, /\breport\b/, /\bmark\b/, /\bmilestone\b/, /\bpennant\b/, /\bpriority\b/],
  "floppy-disk": [/\bsave\b/, /\bfloppy/, /\bdisk/, /\bstorage\b/],
  folder: [/\bfolder\b/, /\bdirectory\b/, /\bfiles\b/, /\bproject\b/, /\bcollection\b/],
  "folder-open": [/\bopen\s*folder\b/, /\bfolder\s*open\b/, /\bfolder\b/, /\bdirectory\b/, /\bbrowse\b/],
  "folder-plus": [/\bnew\s*folder\b/, /\badd\s*folder\b/, /\bcreate\s*folder\b/, /\bfolder\s*plus\b/, /\bnew\s*directory\b/],
  "funnel-simple": [/\bfilter\b/, /\bsort\b/, /\bfunnel\b/, /\brefine\b/],
  gear: [/\bsettings?\b/, /\bgear\b/, /\bcog\b/, /\bpreferences?\b/, /\bconfig/, /\boptions?\b/],
  globe: [/\bglobe\b/, /\bworld\b/, /\bweb\b/, /\binternet\b/, /\blanguage\b/, /\bglobal\b/, /\bpublic\b/, /\bearth\b/, /\bnetwork\b/],
  "hard-drive": [/\bhard\s*drive\b/, /\bdrive\b/, /\bstorage\b/, /\bdisk\b/, /\bserver\b/, /\bhdd\b/, /\bssd\b/, /\bdatabase\b/, /\bconsole\b/],
  hash: [/\bhash(tag)?\b/, /\bnumber\b/, /\bpound\b/, /\bchannel\b/, /\btag\b/, /#/],
  heart: [/\bheart\b/, /\blike\b/, /\blove\b/, /\bfavorit/, /\bfavourit/, /\bsave\b/, /\bwishlist\b/],
  house: [/\bhome\b/, /\bhouse\b/, /\bdashboard\b/, /\bmain\s+page\b/, /\bstart\b/],
  image: [/\bimage\b/, /\bphoto\b/, /\bpicture\b/, /\bgallery\b/, /\blandscape\b/],
  images: [/\bimages\b/, /\bphotos\b/, /\bgallery\b/, /\balbum\b/, /\bmultiple\s+(images|photos|pictures)\b/, /\bphoto\s+stack\b/, /\bpicture\s+stack\b/],
  info: [/\binfo(rmation)?\b/, /\babout\b/, /\bdetails\b/, /\bhelp\b/],
  key: [/\bkey\b/, /\bpassword\b/, /\bauth/, /\baccess\b/, /\bcredential/, /\bsecret\b/, /\bsecurity\b/],
  keyboard: [/\bkeyboard\b/, /\bshortcuts?\b/, /\btyping\b/, /\binput\b/, /\bhotkeys?\b/],
  leaf: [/\bleaf\b/, /\bnature\b/, /\beco\b/, /\bplant\b/, /\bsustain/, /\bgreen\b/, /\borganic\b/, /\benvironment\b/],
  lightbulb: [/\blight\s*bulb\b/, /\bidea\b/, /\btip\b/, /\bhint\b/, /\bsuggestion\b/, /\binsight\b/, /\bbulb\b/],
  "link-simple": [/\blink\b/, /\bchain\b/, /\burl\b/, /\bconnect\b/, /\bhyperlink\b/, /\battach\b/],
  list: [/\blist\b/, /\bbullet/, /\bmenu\b/, /\bhamburger\b/, /\bindex\b/, /\boutline\b/, /\bitems?\b/],
  lock: [/\block(ed)?\b/, /\bpadlock\b/, /\bprivate\b/, /\bsecure\b/, /\bsecurity\b/, /\bpassword\b/],
  "lock-open": [/\bunlock(ed)?\b/, /\bopen\s+(pad)?lock\b/, /\block\s+open\b/, /\bpublic\b/, /\bunsecured\b/],
  "magnifying-glass": [/\bsearch\b/, /\bfind\b/, /\bmagnify/, /\bzoom\b/, /\blookup\b/, /\binspect\b/],
  microphone: [/\bmic(rophone)?\b/, /\brecord\b/, /\bvoice\b/, /\baudio\b/, /\bspeak\b/, /\bdictat/],
  "microphone-slash": [/\bmute\b/, /\bmic\s*(off|mute|slash)\b/, /\bmuted\b/, /\bno\s+mic\b/, /\bsilent\b/, /\bvoice\s+off\b/],
  minus: [/\bminus\b/, /\bsubtract/, /\bremove\b/, /\bdecrease\b/, /\bzoom\s+out\b/, /\bhyphen\b/, /\bdash\b/, /\bcollapse\b/, /^-$/],
  "minus-circle": [/\bremove\b/, /\bminus\b/, /\bsubtract/, /\bdelete\b/, /\bdecrease\b/, /\bdo\s+not\s+disturb\b/, /\bzoom\s+out\b/],
  monitor: [/\bmonitor\b/, /\bdisplay\b/, /\bscreen\b/, /\bdesktop\b/, /\bcomputer\b/, /\btv\b/],
  moon: [/\bmoon\b/, /\bdark(\s+mode)?\b/, /\bnight\b/, /\bsleep\b/, /\bcrescent\b/],
  "music-notes": [/\bmusic\b/, /\baudio\b/, /\bsong\b/, /\bmelody\b/, /\bnote/, /\bsound\b/, /\btrack\b/],
  "paper-plane": [/\bsend\b/, /\bpaper\s*plane\b/, /\bmessage\b/, /\bshare\b/, /\bsubmit\b/, /\bmail\b/, /\bnavigate\b/],
  paperclip: [/\battach/, /\bpaper\s*clip\b/, /\bclip\b/, /\bfile\b/],
  pause: [/\bpause\b/, /\bhold\b/, /\bstop\b/],
  pencil: [/\bedit\b/, /\bpencil\b/, /\bwrite\b/, /\brename\b/, /\bcompose\b/, /\bdraw\b/],
  play: [/\bplay\b/, /\bstart\b/, /\brun\b/, /\bvideo\b/, /\bresume\b/],
  plus: [/\badd\b/, /\bplus\b/, /\bnew\b/, /\bcreate\b/, /\bzoom\s+in\b/, /\bincrease\b/, /^\+$/],
  "plus-circle": [/\badd\b/, /\bplus\b/, /\bnew\b/, /\bcreate\b/, /\binsert\b/, /\bzoom\s+in\b/],
  power: [/\bpower\b/, /\bshut\s*down\b/, /\bturn\s+off\b/, /\bstandby\b/, /\bon\s*\/?\s*off\b/, /\bstart\b/, /\blog\s*out\b/],
  pulse: [/\bpulse\b/, /\bactivity\b/, /\bheart\s*beat\b/, /\bheart\s*rate\b/, /\becg\b/, /\bekg\b/, /\bhealth\b/, /\bmonitor(ing)?\b/, /\bmetrics\b/, /\bwaveform\b/, /\bstatus\b/, /\bvitals?\b/],
  "push-pin": [/\bpin\b/, /\bpush\s*pin\b/, /\bthumb\s*tack\b/, /\btack\b/, /\bstick/, /\bfix\b/, /\bsave\b/],
  question: [/\bquestion\b/, /\bhelp\b/, /\bfaq\b/, /\bunknown\b/, /\bsupport\b/, /\?/],
  rows: [/\brows?\b/, /\blist\s+view\b/, /\bstack(ed)?\b/, /\blayout\b/, /\bcards?\b/, /\bhorizontal\s+(bars|blocks|panels|split)\b/, /\bsplit\s+view\b/, /\bsections?\b/],
  scissors: [/\bcut\b/, /\bscissors?\b/, /\btrim\b/, /\bsnip\b/, /\bcrop\b/],
  share: [/\bshare\b/, /\bexport\b/, /\bupload\b/, /\bsend\b/, /\bopen\s+in\b/],
  "shield-check": [/\bverified\b/, /\bsecure/, /\bsecurity\b/, /\bprotect/, /\bsafe\b/, /\bshield\b/, /\btrusted\b/, /\bverified\s+shield\b/],
  "shield-warning": [/\bsecurity\s+(warning|alert)\b/, /\bshield\b/, /\bwarning\b/, /\balert\b/, /\bprotect/, /\bthreat\b/, /\bvulnerability\b/, /\bcaution\b/],
  "sidebar-simple": [/\bsidebar\b/, /\bpanel\b/, /\bdrawer\b/, /\blayout\b/, /\bnavigation\b/, /\bsplit\s+view\b/, /\bleft\s+pane\b/],
  "sign-in": [/\bsign\s*in\b/, /\blog\s*in\b/, /\benter\b/, /\bimport\b/, /\bjoin\b/, /\baccess\b/],
  "sign-out": [/\bsign\s*out\b/, /\blog\s*out\b/, /\bexit\b/, /\bleave\b/, /\bexport\b/, /\bdisconnect\b/],
  "skip-back": [/\bprevious\b/, /\bskip\s*back(ward)?\b/, /\bback(ward)?\b/, /\brew(ind)?\b/, /\bprev\s+track\b/, /\bfirst\b/, /\bstart\b/],
  "skip-forward": [/\bnext\b/, /\bskip\s*(forward|next)\b/, /\bskip\b/, /\bnext\s+track\b/, /\bfast\s*forward\b/, /\bend\b/],
  "sliders-horizontal": [/\bsliders?\b/, /\bfilter/, /\bsettings?\b/, /\badjust/, /\btune\b/, /\bpreferences?\b/, /\bcontrols?\b/, /\bequalizer\b/, /\boptions?\b/],
  "sort-ascending": [/\bsort\s*(asc|ascending|up)\b/, /\bascending\b/, /\bsort\b/, /\border\b/, /\brank\b/],
  "sort-descending": [/\bsort\s*(desc|descending|down)\b/, /\bdescending\b/, /\bsort\b/, /\border\b/, /\brank\b/],
  sparkle: [/\bsparkle\b/, /\bai\b/, /\bmagic\b/, /\bstar\b/, /\bshine\b/, /\bglitter\b/, /\bgenerate\b/, /\bfeatured\b/, /\bspecial\b/],
  "speaker-high": [/\bvolume\b/, /\bspeaker\b/, /\bsound\b/, /\baudio\b/, /\bunmute\b/, /\bloud/],
  "speaker-slash": [/\bmute(d)?\b/, /\bsilent\b/, /\bno\s+sound\b/, /\bvolume\s+off\b/, /\bspeaker\s+(off|slash|muted)\b/, /\bsound\s+off\b/],
  "squares-four": [/\bgrid\b/, /\bdashboard\b/, /\bapps?\b/, /\bgallery\b/, /\bwidgets?\b/, /\btiles?\b/, /\boverview\b/, /\bfour\s+squares\b/, /\bmenu\b/],
  star: [/\bstar\b/, /\bfavorit/, /\bfavourit/, /\bbookmark\b/, /\brate\b/, /\brating\b/, /\bfeatured\b/],
  stop: [/\bstop\b/, /\bsquare\b/, /\bcheckbox\b/, /\bend\b/, /\bhalt\b/],
  sun: [/\bsun\b/, /\blight(\s+mode)?\b/, /\bbrightness\b/, /\bday\b/, /\bweather\b/],
  tag: [/\btag\b/, /\blabel\b/, /\bprice\b/, /\bcategory\b/, /\bbadge\b/, /\bticket\b/],
  terminal: [/\bterminal\b/, /\bconsole\b/, /\bcommand(\s+line)?\b/, /\bshell\b/, /\bcli\b/, /\bprompt\b/, /\bbash\b/],
  "text-aa": [/\btypography\b/, /\bfont\b/, /\btext(\s+size|\s+style|\s+format)?\b/, /\bcase\b/, /\baa\b/, /\bletter/, /\btypeface\b/],
  timer: [/\btimer\b/, /\bstopwatch\b/, /\bcountdown\b/, /\bclock\b/, /\bchronometer\b/, /\bduration\b/],
  trash: [/\btrash\b/, /\bdelete\b/, /\bremove\b/, /\bbin\b/, /\bgarbage\b/, /\bdiscard\b/],
  "trend-down": [/\btrend(ing)?\s*down\b/, /\bdown\s*trend\b/, /\bdecline\b/, /\bdecrease\b/, /\bdrop\b/, /\bloss\b/, /\bchart\b/, /\bdownward\b/],
  "trend-up": [/\btrend(ing)?\s*up\b/, /\bup\s*trend\b/, /\bgrowth\b/, /\bincrease\b/, /\brise\b/, /\bgain\b/, /\bchart\b/, /\bupward\b/, /\btrending\b/],
  "upload-simple": [/\bupload\b/, /\bexport\b/, /\bimport\b/, /\bshare\b/, /\bpublish\b/],
  user: [/\buser\b/, /\bprofile\b/, /\baccount\b/, /\bperson\b/, /\bavatar\b/, /\bmember\b/],
  users: [/\busers\b/, /\bpeople\b/, /\bteam\b/, /\bgroup\b/, /\bmembers\b/, /\bcontacts\b/, /\bcommunity\b/, /\bcollaboration\b/],
  warning: [/\bwarning\b/, /\bcaution\b/, /\balert\b/, /\bdanger\b/, /\bhazard\b/, /\battention\b/],
  "warning-circle": [/\berror\b/, /\bwarning\b/, /\balert\b/, /\bexclamation\b/, /\bimportant\b/, /\bcaution\b/, /\bnotice\b/, /\bissue\b/],
  "wifi-high": [/\bwi[\s-]?fi\b/, /\bwireless\b/, /\bsignal\b/, /\binternet\b/, /\bnetwork\b/, /\bconnect(ion|ed)?\b/],
  "wifi-slash": [/\bno\s+wi[\s-]?fi\b/, /\bwi[\s-]?fi\s+(off|slash|disabled)\b/, /\boffline\b/, /\bdisconnect/, /\bno\s+(signal|internet|network|connection)\b/],
  wrench: [/\bwrench\b/, /\btool/, /\brepair\b/, /\bfix\b/, /\bmaintenance\b/, /\bsettings?\b/, /\bconfig/, /\bspanner\b/, /\bbuild\b/],
  x: [/\bclose\b/, /\bcancel\b/, /\bdismiss\b/, /\bremove\b/, /\bdelete\b/, /\bclear\b/, /\bcross\b/, /\bmultiply\b/, /^x$/],
  "x-circle": [/\bclose\b/, /\bcancel\b/, /\berror\b/, /\bdismiss\b/, /\bremove\b/, /\bclear\b/, /\bfail/, /\bdelete\b/, /\bwrong\b/],

  // Bruh faces (7)
  bruh: [/\bneutral\b/, /\bdeadpan\b/, /\bblank\b/, /\bmeh\b/, /\bflat\b/, /\bexpressionless\b/, /\bunimpressed\b/, /\bbruh\b/, /\bstraight\s+face\b/, /\bstoic\b/, /\bpoker\b/, /\bcalm\b/, /\bindifferent\b/],
  "bruh-happy": [/\bhappy\b/, /\bsmil/, /\bjoy\b/, /\bcheerful\b/, /\bglad\b/, /\bpleased\b/, /\bgrin\b/, /\bcontent\b/],
  "bruh-sad": [/\bsad\b/, /\bfrown/, /\bunhappy\b/, /\bdisappoint/, /\bupset\b/, /\bsorry\b/, /\bsomber\b/, /\bdown\b/],
  "bruh-surprised": [/\bsurpris/, /\bshock/, /\bamaz/, /\bastonish/, /\bgasp/, /\bwoah\b/, /\bwhoa\b/, /\bopen\s+mouth\b/, /\bstartled\b/, /\boh\b/],
  "bruh-wink": [/\bwink/, /\bsmirk/, /\bplayful\b/, /\bcheeky\b/, /\bflirt/, /\bsly\b/, /\bmischiev/],
  "bruh-asleep": [/\basleep\b/, /\bsleep/, /\btired\b/, /\bdoz/, /\bnap/, /\bclosed\s+eyes\b/, /\bpeaceful\b/, /\bcalm\b/, /\bzen\b/, /\brest(ing)?\b/, /\bdrowsy\b/],
  "bruh-dead": [/\bdead\b/, /\bknocked\s+out\b/, /\bko\b/, /\bfaint/, /\bdizzy\b/, /\bx[\s-]+eyes?\b/, /\bcrash/, /\bdefeat/, /\bexhausted\b/, /\berror\b/, /\brip\b/],

  // Palette fruits (9)
  lychee: [/\blychee\b/, /\blitchi\b/],
  persimmon: [/\bpersimmon\b/, /\bkaki\b/, /\bsharon\s+fruit\b/],
  durian: [/\bdurian\b/],
  pandan: [/\bpandan\b/, /\bscrewpine\b/],
  blueberry: [/\bblueberr/, /\bberr(y|ies)\b/],
  mangosteen: [/\bmangosteen\b/],
  dragonfruit: [/\bdragon\s*fruit\b/, /\bpitaya\b/, /\bpitahaya\b/],
  rambutan: [/\brambutan\b/],
  longan: [/\blongan\b/],
};

const GROUP_META = {
  core: {
    prefix: "C",
    label: "Core UI icons (outline)",
    prompt:
      "Each card shows ONE monochrome UI icon at three sizes (large, 24px, 16px). For every code on this sheet, give your open-ended guess of the UI concept/action/object it represents — with ZERO candidate list.",
  },
  fills: {
    prefix: "S",
    label: "Core UI icons (solid fill cut)",
    prompt:
      "Each card shows ONE monochrome solid/filled UI icon at three sizes (large, 24px, 16px). For every code on this sheet, give your open-ended guess of the UI concept/action/object it represents — with ZERO candidate list.",
  },
  faces: {
    prefix: "F",
    label: "Mascot facial expressions",
    prompt:
      "Each card shows ONE monochrome round mascot face icon at three sizes (large, 24px, 16px). For every code on this sheet, give your open-ended guess of the facial expression or mood it conveys — with ZERO candidate list.",
  },
  fruits: {
    prefix: "R",
    label: "Botanical fruit / plant icons",
    prompt:
      "Each card shows ONE monochrome botanical fruit or culinary plant icon at three sizes (large, 24px, 16px). For every code on this sheet, give your open-ended guess of the specific fruit or plant species it depicts — with ZERO candidate list.",
  },
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, seed) {
  const out = [...items];
  const rand = mulberry32(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function loadInventory() {
  const bruhs = JSON.parse(readFileSync(BRUHS_JSON, "utf8"));
  const coreNames = new Set(Object.keys(JSON.parse(readFileSync(CORE_JSON, "utf8"))));
  const items = [];
  for (const [name, entry] of Object.entries(bruhs)) {
    const group = coreNames.has(name) ? "core" : FRUIT_NAMES.has(name) ? "fruits" : "faces";
    items.push({
      id: name,
      name,
      group,
      variant: "outline",
      paths16: entry["16"],
      paths20: entry["20"],
      paths24: entry["24"],
      paths40: entry["40"],
    });
    if (entry["fill-16"] && entry["fill-24"]) {
      items.push({
        id: `${name}-fill`,
        name,
        group: "fills",
        variant: "fill",
        paths16: entry["fill-16"],
        paths20: entry["fill-20"],
        paths24: entry["fill-24"],
      });
    }
  }
  return items;
}

function renderSheetSvg(cards, title, mode = "standard") {
  const tiny = mode === "tiny";
  const cols = cards.length <= 9 ? Math.min(3, cards.length) : 4;
  const rows = Math.ceil(cards.length / cols);
  const pad = 28;
  const gap = 16;
  const cardW = tiny ? 184 : 240;
  const cardH = tiny ? 104 : 156;
  const headerH = 40;
  const width = pad * 2 + cols * cardW + (cols - 1) * gap;
  const height = pad * 2 + headerH + rows * cardH + (rows - 1) * gap;

  const tiles = cards
    .map((card, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = pad + col * (cardW + gap);
      const y = pad + headerH + row * (cardH + gap);

      const paths = (drawing) => drawing.map((d) => `<path d="${d}" fill="#f5f0e8"/>`).join("");
      const p24 = paths(card.paths24);
      const p20 = paths(card.paths20);
      const p16 = paths(card.paths16);

      if (tiny) {
        // Real toolbar-scale stress test: ONLY 16px and 20px (no 72px safety net).
        const s16X = x + 36;
        const s16Y = y + 48;
        const s20X = x + 114;
        const s20Y = y + 46;
        return `
  <g>
    <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="12" fill="#231f1a" stroke="#3c362e" stroke-width="1"/>
    <text x="${x + 14}" y="${y + 24}" fill="#d6cdc0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="700">${card.code}</text>
    <rect x="${s16X - 10}" y="${s16Y - 10}" width="36" height="36" rx="6" fill="#181512" stroke="#2f2a24" stroke-width="1"/>
    <g transform="translate(${s16X},${s16Y})">${p16}</g>
    <rect x="${s20X - 10}" y="${s20Y - 10}" width="40" height="40" rx="6" fill="#181512" stroke="#2f2a24" stroke-width="1"/>
    <g transform="translate(${s20X},${s20Y})">${p20}</g>
    <text x="${s16X + 8}" y="${y + 92}" text-anchor="middle" fill="#8b8175" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9">16px</text>
    <text x="${s20X + 10}" y="${y + 92}" text-anchor="middle" fill="#8b8175" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="9">20px</text>
  </g>`;
      }

      // Large 72px (display cut when available), true 24px, true 16px — monochrome on warm dark card
      const largeX = x + 22;
      const largeY = y + 48;
      const medX = x + 128;
      const medY = y + 72;
      const smallX = x + 184;
      const smallY = y + 76;

      return `
  <g>
    <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="12" fill="#231f1a" stroke="#3c362e" stroke-width="1"/>
    <text x="${x + 14}" y="${y + 24}" fill="#d6cdc0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14" font-weight="700">${card.code}</text>
    <rect x="${largeX - 4}" y="${largeY - 4}" width="80" height="80" rx="8" fill="#181512" stroke="#2f2a24" stroke-width="1"/>
    <g transform="translate(${largeX},${largeY}) scale(${card.paths40 ? 72 / 40 : 3})">${card.paths40 ? paths(card.paths40) : p24}</g>
    <rect x="${medX - 8}" y="${medY - 8}" width="40" height="40" rx="6" fill="#181512" stroke="#2f2a24" stroke-width="1"/>
    <g transform="translate(${medX},${medY})">${p24}</g>
    <rect x="${smallX - 8}" y="${smallY - 8}" width="32" height="32" rx="6" fill="#181512" stroke="#2f2a24" stroke-width="1"/>
    <g transform="translate(${smallX},${smallY})">${p16}</g>
    <text x="${largeX + 36}" y="${y + 140}" text-anchor="middle" fill="#8b8175" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10">72px</text>
    <text x="${medX + 12}" y="${y + 140}" text-anchor="middle" fill="#8b8175" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10">24px</text>
    <text x="${smallX + 8}" y="${y + 140}" text-anchor="middle" fill="#8b8175" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10">16px</text>
  </g>`;
    })
    .join("\n");

  const subtitle = tiny ? "16px / 20px toolbar-scale blind stress test" : "monochrome blind sheet · 72 / 24 / 16px";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#14110e"/>
  <text x="${pad}" y="${pad + 18}" fill="#f5f0e8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="15" font-weight="700">${title}</text>
  <text x="${width - pad}" y="${pad + 18}" text-anchor="end" fill="#8b8175" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11">${subtitle}</text>
  ${tiles}
</svg>`;
}

function buildPrompt(sheet, mode = "standard") {
  const meta = GROUP_META[sheet.group];
  const scaleDesc = mode === "tiny" ? "at real toolbar sizes (16px and 20px only — no large preview)" : "at three sizes (large, 24px, 16px)";
  return [
    `Inspect ONLY this image: ${sheet.pngPath}`,
    "Do NOT read, search, or inspect any workspace files or code. Judge purely from the monochrome pixels in the image.",
    "",
    meta.prompt.replace("at three sizes (large, 24px, 16px)", scaleDesc),
    "",
    "Return a JSON array (and nothing else outside a single ```json fenced block) with one object per code on the sheet:",
    "```json",
    "[",
    '  { "code": "C01", "guess": "primary concept", "runnerUps": ["alt 1", "alt 2"], "confidence": 5, "note": "brief 16px legibility or ambiguity note (empty string if crisp)" }',
    "]",
    "```",
    "Rules:",
    "- Be completely honest. If a silhouette is ambiguous or looks like something else at 16px, say what it looks like and lower confidence (1 = total guess, 3 = plausible but ambiguous, 5 = unmistakable).",
    "- Keep `guess` concise (1–4 words).",
  ].join("\n");
}

function parseFlags(argv) {
  const args = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        flags[key] = true;
      } else {
        flags[key] = next;
        i++;
      }
    } else {
      args.push(a);
    }
  }
  return { args, flags };
}

function generate(flags) {
  const set = String(flags.set ?? "all");
  const mode = String(flags.mode ?? "standard");
  if (mode !== "standard" && mode !== "tiny") {
    console.error(`Unknown --mode "${mode}". Use "standard" or "tiny".`);
    process.exit(2);
  }
  const seed = Number(flags.seed ?? 42);
  const perSheet = Math.max(1, Number(flags["per-sheet"] ?? 16));
  const outDir = path.resolve(String(flags.out ?? path.join(PACKAGE_ROOT, ".icon-benchmark")));
  const onlyIcons = flags.icons
    ? new Set(
        String(flags.icons)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      )
    : null;

  const inventory = loadInventory();
  const wantedGroups =
    set === "all"
      ? ["core", "faces", "fruits", "fills"]
      : set === "brand"
        ? ["faces", "fruits"]
        : [set];

  for (const g of wantedGroups) {
    if (!GROUP_META[g]) {
      console.error(`Unknown --set "${set}". Use one of: all, core, fills, faces, fruits, brand.`);
      process.exit(2);
    }
  }

  mkdirSync(outDir, { recursive: true });

  const sheets = [];
  const answerKey = {};

  for (const [groupIndex, group] of wantedGroups.entries()) {
    let pool = inventory.filter((item) => item.group === group);
    if (onlyIcons) {
      pool = pool.filter((item) => onlyIcons.has(item.id) || onlyIcons.has(item.name));
    }
    if (!pool.length) continue;

    const shuffled = shuffle(pool, seed + groupIndex * 997);
    const meta = GROUP_META[group];
    const totalSheets = Math.ceil(shuffled.length / perSheet);

    for (let s = 0; s < totalSheets; s++) {
      const slice = shuffled.slice(s * perSheet, (s + 1) * perSheet);
      const cards = slice.map((item, idx) => {
        const num = s * perSheet + idx + 1;
        const code = `${meta.prefix}${String(num).padStart(2, "0")}`;
        answerKey[code] = {
          code,
          id: item.id,
          name: item.name,
          group: item.group,
          variant: item.variant,
        };
        return { ...item, code };
      });

      const sheetId = totalSheets > 1 ? `${group}-${s + 1}` : group;
      const pngPath = path.join(outDir, `sheet-${sheetId}.png`);
      const title = `Sheet ${sheetId.toUpperCase()} (${cards.length} icons)`;
      const svg = renderSheetSvg(cards, title, mode);
      const png = new Resvg(svg, {
        fitTo: { mode: "zoom", value: 2 },
        font: { loadSystemFonts: true },
      })
        .render()
        .asPng();
      writeFileSync(pngPath, png);

      const sheet = {
        id: sheetId,
        group,
        label: meta.label,
        mode,
        pngPath,
        codes: cards.map((c) => c.code),
      };
      sheet.prompt = buildPrompt(sheet, mode);
      sheets.push(sheet);
    }
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    seed,
    set,
    totalIcons: Object.keys(answerKey).length,
    sheets: sheets.map(({ prompt: _p, ...rest }) => rest),
    answerKey,
  };
  const manifestPath = path.join(outDir, "manifest.json");
  const promptsPath = path.join(outDir, "prompts.json");
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  writeFileSync(
    promptsPath,
    `${JSON.stringify(
      sheets.map((s) => ({ id: s.id, group: s.group, pngPath: s.pngPath, codes: s.codes, prompt: s.prompt })),
      null,
      2,
    )}\n`,
  );

  console.log(`Generated ${sheets.length} blind sheet(s) for ${manifest.totalIcons} icons in ${outDir}`);
  for (const s of sheets) {
    console.log(`  - ${s.id.padEnd(8)} ${String(s.codes.length).padStart(2)} icons  ${s.pngPath}`);
  }
  console.log(`Answer key: ${manifestPath}`);
  console.log(`Prompts:    ${promptsPath}`);
}

function matchesConcept(name, text) {
  if (!text) return false;
  const norm = String(text).toLowerCase().trim();
  if (!norm) return false;
  const plainName = name.replace(/^bruh-/, "").replace(/-/g, " ");
  if (norm === name || norm === plainName) return true;
  const patterns = CONCEPTS[name];
  if (!patterns) return norm.includes(plainName);
  return patterns.some((re) => re.test(norm));
}

function normalizeResponses(raw) {
  if (Array.isArray(raw)) return raw;
  if (raw && typeof raw === "object") {
    if (Array.isArray(raw.responses)) return raw.responses;
    return Object.entries(raw).map(([code, val]) => ({ code, ...val }));
  }
  return [];
}

function grade(args, flags) {
  const responseFile = args[0];
  const manifestFile = flags.manifest;
  if (!responseFile || !manifestFile) {
    console.error("Usage: benchmark.mjs grade <responses.json> --manifest <manifest.json> [--out <report.json>] [--strict] [--min-hit 0.9]");
    process.exit(2);
  }

  const manifest = JSON.parse(readFileSync(path.resolve(String(manifestFile)), "utf8"));
  const responses = normalizeResponses(JSON.parse(readFileSync(path.resolve(responseFile), "utf8")));
  const byCode = new Map(responses.map((r) => [String(r.code).toUpperCase(), r]));

  const rows = [];
  for (const [code, meta] of Object.entries(manifest.answerKey)) {
    const r = byCode.get(code.toUpperCase());
    const guess = r?.guess ?? "";
    const runnerUps = Array.isArray(r?.runnerUps) ? r.runnerUps : [];
    const confidence = Number(r?.confidence ?? 0);
    const note = String(r?.note ?? "");
    const hit1 = matchesConcept(meta.name, guess);
    const hit2 = hit1 || runnerUps.some((alt) => matchesConcept(meta.name, alt));
    const status = hit1 && confidence >= 4 ? "PASS" : hit1 || hit2 ? "WARN" : "FAIL";
    rows.push({
      code,
      id: meta.id,
      name: meta.name,
      group: meta.group,
      variant: meta.variant,
      guess,
      runnerUps,
      confidence,
      note,
      hit1,
      hit2,
      status,
    });
  }

  const summarize = (list) => {
    const n = list.length || 1;
    const hit1Count = list.filter((r) => r.hit1).length;
    const hit2Count = list.filter((r) => r.hit2).length;
    const passCount = list.filter((r) => r.status === "PASS").length;
    const warnCount = list.filter((r) => r.status === "WARN").length;
    const failCount = list.filter((r) => r.status === "FAIL").length;
    const avgConf = list.reduce((acc, r) => acc + r.confidence, 0) / n;
    return {
      total: list.length,
      hit1: hit1Count,
      hit1Rate: +(hit1Count / n).toFixed(4),
      hit2: hit2Count,
      hit2Rate: +(hit2Count / n).toFixed(4),
      pass: passCount,
      warn: warnCount,
      fail: failCount,
      avgConfidence: +avgConf.toFixed(2),
    };
  };

  const groups = {};
  for (const g of ["core", "faces", "fruits", "fills"]) {
    const sub = rows.filter((r) => r.group === g);
    if (sub.length) groups[g] = summarize(sub);
  }
  const overall = summarize(rows);
  const flagged = rows.filter((r) => r.status !== "PASS");

  const report = {
    gradedAt: new Date().toISOString(),
    overall,
    groups,
    flagged,
    rows,
  };

  if (flags.out) {
    writeFileSync(path.resolve(String(flags.out)), `${JSON.stringify(report, null, 2)}\n`);
  }

  console.log("\n=== Bruhs Blind Icon Recognition Benchmark ===\n");
  console.log(
    `OVERALL: ${overall.hit1}/${overall.total} #1 hits (${(overall.hit1Rate * 100).toFixed(1)}%), ` +
      `${overall.hit2}/${overall.total} top-2 (${(overall.hit2Rate * 100).toFixed(1)}%), ` +
      `avg conf ${overall.avgConfidence}/5 | PASS ${overall.pass} · WARN ${overall.warn} · FAIL ${overall.fail}`,
  );
  for (const [g, s] of Object.entries(groups)) {
    console.log(
      `  ${g.padEnd(7)} ${String(s.hit1).padStart(2)}/${String(s.total).padEnd(2)} #1 (${(s.hit1Rate * 100).toFixed(1).padStart(5)}%), ` +
        `${String(s.hit2).padStart(2)}/${String(s.total).padEnd(2)} top-2, avg ${s.avgConfidence}/5 | PASS ${s.pass} · WARN ${s.warn} · FAIL ${s.fail}`,
    );
  }

  if (flagged.length) {
    console.log("\nFlagged icons (FAIL or WARN):");
    for (const r of flagged) {
      const alts = r.runnerUps.length ? ` (alts: ${r.runnerUps.join(", ")})` : "";
      const note = r.note ? ` — ${r.note}` : "";
      console.log(`  [${r.status}] ${r.code} ${r.id.padEnd(24)} guess="${r.guess}"${alts} conf=${r.confidence}/5${note}`);
    }
  } else {
    console.log("\nAll icons passed with #1 open-ended recognition and confidence >= 4/5!");
  }

  if (flags.strict) {
    const minHit = Number(flags["min-hit"] ?? 0.9);
    if (overall.fail > 0 || overall.hit1Rate < minHit) {
      console.error(`\nStrict benchmark failed (fail=${overall.fail}, hit1Rate=${overall.hit1Rate}, min=${minHit}).`);
      process.exit(1);
    }
  }
}

async function metrics(flags) {
  const { apart, inked } = await import("../../tests/raster.ts");
  const set = String(flags.set ?? "all");
  const onlyIcons = flags.icons
    ? new Set(
        String(flags.icons)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      )
    : null;
  const wantedGroups = set === "all" ? ["core", "faces", "fruits", "fills"] : set === "brand" ? ["faces", "fruits"] : [set];
  const inventory = loadInventory();
  const nonFill = inventory
    .filter((item) => item.group !== "fills")
    .map((item) => ({ item, ink16: inked(item.paths16[0], 16, 16, 4) }));

  const measure = (d, size) => {
    const ink = inked(d, size, size, 4);
    let sum = 0;
    let minX = size;
    let maxX = -1;
    let minY = size;
    let maxY = -1;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const c = ink.at(x, y);
        sum += c;
        if (c > 0.05) {
          if (x < minX) minX = x;
          if (x + 1 > maxX) maxX = x + 1;
          if (y < minY) minY = y;
          if (y + 1 > maxY) maxY = y + 1;
        }
      }
    }
    return {
      share: sum / (size * size),
      drift: Math.hypot((minX + maxX) / 2 - size / 2, (minY + maxY) / 2 - size / 2),
      ink,
    };
  };

  console.log("\n=== Bruhs Icon Mathematical Metrics ===\n");
  console.log(`${"ICON".padEnd(26)} ${"GROUP".padEnd(7)} ${"INK@16".padStart(7)} ${"INK@24".padStart(7)} ${"DRIFT@16".padStart(9)} ${"NEAREST@16"}`);
  for (const item of inventory) {
    if (!wantedGroups.includes(item.group)) continue;
    if (onlyIcons && !onlyIcons.has(item.id) && !onlyIcons.has(item.name)) continue;
    const m16 = measure(item.paths16[0], 16);
    const m24 = measure(item.paths24[0], 24);
    let nearest = "—";
    if (item.group !== "fills") {
      let bestDist = Infinity;
      let bestName = "";
      for (const other of nonFill) {
        if (other.item.id === item.id) continue;
        if (item.name.startsWith("bruh") && other.item.name.startsWith("bruh")) continue;
        const d = apart(m16.ink, other.ink16);
        if (d < bestDist) {
          bestDist = d;
          bestName = other.item.id;
        }
      }
      nearest = `${bestDist.toFixed(3)} (${bestName})`;
    }
    console.log(
      `${item.id.padEnd(26)} ${item.group.padEnd(7)} ${(m16.share * 100).toFixed(1).padStart(6)}% ${(m24.share * 100).toFixed(1).padStart(6)}% ${m16.drift.toFixed(2).padStart(7)}px  ${nearest}`,
    );
  }
}

const { args, flags } = parseFlags(process.argv.slice(2));
const cmd = args[0] ?? "generate";

if (flags.help || cmd === "help") {
  console.log(`Usage:
  node scripts/icons/benchmark.mjs generate [--set all|core|fills|faces|fruits|brand] [--icons a,b] [--mode standard|tiny] [--seed 42] [--per-sheet 16] [--out <dir>]
  node scripts/icons/benchmark.mjs grade <responses.json> --manifest <manifest.json> [--out <report.json>] [--strict] [--min-hit 0.9]
  node scripts/icons/benchmark.mjs metrics [--set all|core|fills|faces|fruits|brand] [--icons a,b]`);
  process.exit(0);
}

if (cmd === "generate") {
  generate(flags);
} else if (cmd === "grade") {
  grade(args.slice(1), flags);
} else if (cmd === "metrics") {
  await metrics(flags);
} else {
  console.error(`Unknown subcommand "${cmd}". Use "generate", "grade", or "metrics".`);
  process.exit(2);
}
