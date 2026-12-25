import assert from 'node:assert/strict';
import test from 'node:test';
import { LOCATIONS } from '../game/content.ts';
import { MAP_HEIGHT, MAP_WIDTH, namePlate, tileCenter } from './world.ts';

// On the smallest phone the map is 280 px wide. A name there takes a line of 14 px for each word, 10 px under
// its pin, and Silkscreen's capitals at 12 px are about 10 px wide.
test('on the smallest phone, every place name stays on the map and clear of the others', () => {
  const scale = 280 / MAP_WIDTH;
  const plates = LOCATIONS.map(({ id, name }) => {
    const { beside, align } = namePlate(id);
    const lines = beside ? [name] : name.split(' ');
    const width = Math.max(...lines.map((line) => line.length)) * 10 + 8;
    const height = lines.length * 14;
    const [x, y] = [tileCenter(id).x * scale, tileCenter(id).y * scale];
    const left = beside
      ? x + 12
      : align === 'end'
        ? x + 8 - width
        : align === 'start'
          ? x - 8
          : x - width / 2;
    const top = beside ? y - height / 2 : y + 10;
    return { name, left, top, right: left + width, bottom: top + height };
  });
  for (const [index, a] of plates.entries()) {
    assert.ok(a.left >= 0 && a.right <= 280 && a.bottom <= MAP_HEIGHT * scale, `${a.name} leaves the map`);
    for (const b of plates.slice(index + 1))
      assert.ok(
        a.left >= b.right || b.left >= a.right || a.top >= b.bottom || b.top >= a.bottom,
        `${a.name} and ${b.name} overlap`,
      );
  }
});
