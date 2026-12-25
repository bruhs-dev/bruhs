/**
 * Reads a command's arguments, the same way for each of the package's commands. Plain JavaScript, so it runs before any
 * of the package's TypeScript is loaded: a mistake is answered at once, and by a Node that can't run TypeScript too.
 *
 * A flag the command doesn't have ends it. Commands used to pass over one, so a mistyped --check wrote the files and
 * passed, and `bruhs-theme-fonts --help` made a folder called --help.
 */
import { parseArgs } from "node:util";

/** Ends the command with one sentence, for a fault of what it was given rather than of the command. */
export function fail(command, message, status = 1) {
  console.error(`${command}: ${message}`);
  process.exit(status);
}

/**
 * @param {object} spec
 * @param {string} spec.command The command's name.
 * @param {string} spec.usage What follows the name, and under it a line on each part. --help shows it, and so does a mistake.
 * @param {Record<string, "flag" | "value">} [spec.flags] Each flag without its dashes, and whether a value follows it.
 * @param {number} [spec.most] How many arguments that aren't flags it takes.
 * @returns {{ words: string[], flags: Record<string, string | true | undefined>, refuse: (problem: string) => never }}
 */
export function readArguments({ command, usage, flags = {}, most = Number.POSITIVE_INFINITY }) {
  const text = `Usage: ${command} ${usage}\n  --help, -h  show this`;
  const refuse = (problem) => {
    console.error(`${command}: ${problem}.\n${text}`);
    process.exit(2);
  };
  const { tokens } = parseArgs({
    args: process.argv.slice(2),
    options: { help: { type: "boolean", short: "h" }, ...Object.fromEntries(Object.entries(flags).map(([name, kind]) => [name, { type: kind === "value" ? "string" : "boolean" }])) },
    // Read loosely and judged below, so that a mistake is told in this package's words.
    strict: false,
    allowPositionals: true,
    tokens: true,
  });
  const given = tokens.filter((token) => token.kind === "option");
  if (given.some((token) => token.name === "help")) {
    console.log(text);
    process.exit(0);
  }
  const read = {};
  for (const { name, rawName, value, inlineValue } of given) {
    if (!Object.hasOwn(flags, name)) refuse(`there is no flag ${rawName}`);
    if (flags[name] === "value") {
      // Another flag after it is a value left out, never the value.
      if (!value || (!inlineValue && value.startsWith("--"))) refuse(`${rawName} needs a value`);
      read[name] = value;
    } else {
      if (value !== undefined) refuse(`${rawName} takes no value`);
      read[name] = true;
    }
  }
  const words = tokens.filter((token) => token.kind === "positional").map((token) => token.value);
  // After a bare --, or a dash alone. No file or folder here is meant to be called one.
  const dashed = words.find((word) => word.startsWith("-"));
  if (dashed) refuse(`${dashed} is not a file or a folder`);
  if (words.length > most) refuse(`it does not take ${words.slice(most).join(" ")}`);
  return { words, flags: read, refuse };
}
