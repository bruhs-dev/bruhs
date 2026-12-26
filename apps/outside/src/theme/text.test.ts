import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('../', import.meta.url));
const files = readdirSync(SRC, { recursive: true, encoding: 'utf8' }).filter(
  (file) => /\.tsx?$/.test(file) && !file.includes('.test.'),
);
const read = (file: string): string => readFileSync(`${SRC}${file}`, 'utf8');

// The screens once used seventeen sizes. Five are enough, and they live in one place.
// The street map's labels are set in `text-size`, beside those of its provider, and aren't counted.
test('the theme has five text sizes, and no style elsewhere sets one', () => {
  const sizes = [...read('theme/theme.ts').matchAll(/fontSize: (\d+)/g)].map((match) => Number(match[1]));
  assert.deepEqual(sizes, [11, 14, 16, 19, 26]);
  const others = files.filter(
    (file) => file !== 'theme/theme.ts' && /fontSize:|font-size: *\d|\bfont: (?:\w+ )*\d+px/.test(read(file)),
  );
  assert.deepEqual(others, []);
});

// A middle dot, a dash or an ellipsis stands in for a layout or a sentence. Parts go in a gap or a
// list, ranges say "to", and a wait says what is happening.
test('no middle dots, dashes or ellipses in the game’s text', () => {
  const found = files.flatMap((file) =>
    read(file)
      .split('\n')
      .map((line, index) => ({ line: line.trim(), at: `${file}:${index + 1}` }))
      .filter(({ line }) => !/^(\/\/|\/?\*|\{\/\*)/.test(line))
      .filter(({ line }) => /[·•…–—]|\\u(00b7|2022|2026|2013|2014)/i.test(line))
      .map(({ at, line }) => `${at} ${line}`),
  );
  assert.deepEqual(found, []);
});
