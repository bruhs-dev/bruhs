// What only a browser can show of the component classes: that a badge's words read on its own fill, that a utility
// beside a class wins, and what a class does to the element it sits on. Run with: pnpm run build && pnpm run test:browser
import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { findChrome, launch } from "./drive.mjs";
import { decode } from "./png.mjs";

const skip = findChrome() ? false : "no Chrome on this machine: set CHROME_PATH to run the browser tests";

/** WCAG's contrast between two colors given as [r, g, b] in 0 to 255. */
function contrast(a, b) {
  const light = ([r, g, b]) => {
    const linear = (channel) => (channel / 255 <= 0.03928 ? channel / 255 / 12.92 : ((channel / 255 + 0.055) / 1.055) ** 2.4);
    return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
  };
  const [high, low] = [light(a), light(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

describe("badge and link, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  /**
   * Puts markup in the page, inside an island of a theme when one is named, and reads from it with an expression
   * that is given the host as \`host\` and \`painted(color, over)\`: a color as the pixel it paints over another.
   */
  const inPage = (markup, expression, theme) =>
    desk
      .run(`(() => {
        const host = document.createElement("div");
        ${theme ? `host.dataset.theme = ${JSON.stringify(theme)}; host.className = "bg-canvas";` : ""}
        host.innerHTML = ${JSON.stringify(markup)};
        document.querySelector("[data-page-main]").append(host);
        const painted = (...colors) => {
          const context = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d");
          for (const color of colors) { context.fillStyle = color; context.fillRect(0, 0, 1, 1); }
          return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
        };
        const out = (${expression});
        host.remove();
        return JSON.stringify(out);
      })()`)
      .then(JSON.parse);

  test("a soft badge's words read on its own fill, in dark and in a light island, in every tone", async () => {
    await desk.open("/badges");
    for (const theme of [undefined, "light"]) {
      for (const tone of ["", "tone-lychee", "tone-persimmon", "tone-durian", "tone-pandan", "tone-blueberry", "tone-mangosteen", "tone-dragonfruit"]) {
        const [fill, words] = await inPage(
          `<span class="badge ${tone}">Live</span>`,
          `(() => { const badge = host.querySelector(".badge"); const canvas = getComputedStyle(${theme ? "host" : "document.body"}).backgroundColor; const style = getComputedStyle(badge); const fill = painted(canvas, style.backgroundColor); return [fill, painted("rgb(" + fill.join(",") + ")", style.color)]; })()`,
          theme,
        );
        assert.ok(contrast(fill, words) >= 4.5, `${tone || "neutral"} in ${theme ?? "dark"}: ${contrast(fill, words).toFixed(2)}:1`);
      }
    }
  });

  test("a utility beside a class wins over it", async () => {
    await desk.open("/badges");
    const radius = await inPage(`<span class="badge">a</span><span class="badge rounded-orb">b</span>`, `[...host.querySelectorAll(".badge")].map((badge) => getComputedStyle(badge).borderTopLeftRadius)`);
    assert.equal(radius[0], "8px");
    assert.notEqual(radius[1], "8px");
    await desk.open("/navigation");
    const line = await inPage(`<a href="#link" class="link">a</a><a href="#link" class="link no-underline">b</a>`, `[...host.querySelectorAll("a")].map((link) => getComputedStyle(link).textDecorationLine)`);
    assert.deepEqual(line, ["underline", "none"]);
  });

  test("a badge with an icon takes pl-1 or pr-1 beside it, and no padding changes by itself", async () => {
    await desk.open("/badges");
    const padding = await inPage(
      `<span class="badge pl-1"><span class="icon-pulse size-3.5"></span>Live</span><span class="badge pr-1">Beta<span class="icon-x size-3.5"></span></span><span class="badge"><span class="icon-pulse size-3.5"></span>Bare</span><span class="badge">Plain</span>`,
      `[...host.querySelectorAll(".badge")].map((badge) => [getComputedStyle(badge).paddingLeft, getComputedStyle(badge).paddingRight, getComputedStyle(badge).paddingTop])`,
    );
    assert.deepEqual(padding, [["4px", "8px", "4px"], ["8px", "4px", "4px"], ["8px", "8px", "4px"], ["8px", "8px", "4px"]]);
  });

  test("a link takes a tone's ink, and a quiet one the color of the words around it", async () => {
    await desk.open("/navigation");
    const colors = await inPage(
      `<p class="text-fg-secondary"><a href="#link" class="link">a</a><a href="#link" class="link link-quiet">b</a><a href="#link" class="link tone-pandan">c</a><span class="text-accent">d</span><span class="tone-pandan"><span style="color: var(--tone-ink)">e</span></span></p>`,
      `[...host.querySelectorAll("a, span[class='text-accent'], span[style]")].map((item) => getComputedStyle(item).color).concat(getComputedStyle(host.querySelector("p")).color)`,
    );
    const [plain, quiet, toned, accent, ink, around] = colors;
    assert.equal(plain, accent);
    assert.equal(quiet, around);
    assert.equal(toned, ink);
    assert.notEqual(toned, plain);
  });
});

describe("a badge in a row and an icon in a link, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
    await desk.open("/overlays");
  });
  after(() => desk?.close());

  const read = (markup, expression) =>
    desk
      .run(`(() => {
        const host = document.createElement("div");
        host.innerHTML = ${JSON.stringify(markup)};
        document.querySelector("[data-page-main]").append(host);
        const out = (${expression});
        host.remove();
        return JSON.stringify(out);
      })()`)
      .then(JSON.parse);

  test("a neutral badge inside a row takes the row's own text color, and a toned one its soft text", async () => {
    const got = await read(
      `<span class="badge" id="rest">Draft</span><span class="badge tone-pandan" id="toned">Live</span><span class="badge badge-outline tone-pandan" id="outline">Beta</span><button type="button" class="menu-item" data-highlighted>Row<span class="badge">Draft</span><span class="badge tone-pandan">Live</span><span class="badge badge-outline tone-pandan">Beta</span><span class="badge badge-outline">v1</span></button><span class="text-fg" id="text">a</span><span class="text-fg-secondary" id="secondary">a</span>`,
      `(() => { const color = (item) => getComputedStyle(item).color; const inRow = [...host.querySelectorAll(".menu-item .badge")].map(color); return { rest: color(host.querySelector("#rest")), toned: color(host.querySelector("#toned")), outline: color(host.querySelector("#outline")), inRow, text: color(host.querySelector("#text")), secondary: color(host.querySelector("#secondary")) }; })()`,
    );
    // At rest a neutral badge is secondary text, as Pith's is.
    assert.equal(got.rest, got.secondary);
    assert.equal(got.inRow[0], got.text, "a neutral badge in a row is still secondary text");
    // A toned badge's words are its soft text in a row as out of one. An outline one trades its ink for it there.
    assert.equal(got.inRow[1], got.toned);
    assert.equal(got.inRow[2], got.toned, "an outline badge in a row still takes the ink");
    assert.notEqual(got.outline, got.toned);
    assert.equal(got.inRow[3], got.text);
  });

  test("a badge set straight in a row leaves it as tall as the next, beside words, beside another or alone", async () => {
    const badge = '<span class="badge">New</span>';
    const rows = {
      "a menu's row": (inside) => `<button type="button" class="menu-item">${inside}</button>`,
      "a list's row": (inside) => `<a href="#row" class="list-row">${inside}</a>`,
      "a sidebar's row": (inside) => `<a href="#row" class="sidebar-item">${inside}</a>`,
      "a tab": (inside) => `<button type="button" class="tab" style="display:flex">${inside}</button>`,
      "a disclosure's summary": (inside) => `<details class="disclosure"><summary>${inside}</summary></details>`,
      "a choice": (inside) => `<label class="choice"><input type="radio" class="radio" />${inside}</label>`,
    };
    const inside = { words: "Row", "words and a badge": `<span class="flex-1">Row</span>${badge}`, "words and two": `<span class="flex-1">Row</span>${badge}${badge}`, "a badge alone": badge };
    const got = await read(Object.values(rows).flatMap((row) => Object.values(inside).map(row)).join(""), `[...host.children].map((item) => item.getBoundingClientRect().height)`);
    Object.keys(rows).forEach((name, at) => {
      const heights = got.slice(at * 4, at * 4 + 4);
      assert.deepEqual(heights, Array(4).fill(heights[0]), `${name}, with ${Object.keys(inside).join(", ")}`);
    });
  });

  // Every way to put an icon in a badge. The site has no utility for the second, so its rule comes along.
  const withIcon = {
    "a badge with an icon": '<span class="badge pl-1"><span class="icon-check" style="width:14px;height:14px"></span>New</span>',
    "a badge that draws its icon itself": '<style>.before\\:icon-check::before { content: ""; width: 14px; height: 14px; }</style><span class="badge pl-1 before:icon-check">New</span>',
    "a badge with a picture": '<span class="badge pl-1"><svg viewBox="0 0 14 14" width="14" height="14"></svg>New</span>',
  };

  test("one badge in a table's cell leaves its row as tall as the next, whatever stands beside it", async () => {
    const badges = { "a badge": '<span class="badge">New</span>', ...withIcon };
    const names = { "bare words": "Row", "the row's link": '<a href="#row" class="row-link">Row</a>', "a link": '<a href="#row" class="link">Row</a>', "bold words": "<strong>Row</strong>", "an icon": '<span class="icon-check"></span> Row', "a small icon button": '<button type="button" class="btn btn-ghost btn-icon btn-sm" aria-label="Copy"><span class="icon-check"></span></button> Row' };
    const table = (cell, look = "") => `<table class="table ${look}"><tbody><tr>${cell}</tr></tbody></table>`;
    const kinds = Object.entries(names).flatMap(([name, words]) => [
      [`${name}, in a cell`, (end) => table(`<td>${words}${end}</td>`)],
      [`${name}, in a heading`, (end) => table(`<th scope="row">${words}${end}</th>`)],
      [`${name}, in a compact table`, (end) => table(`<td>${words}${end}</td>`, "table-compact")],
    ]);
    for (const [what, badge] of Object.entries(badges)) {
      const got = await read(kinds.flatMap(([, row]) => [row(""), row(` ${badge}`)]).join(""), `[...host.children].map((item) => item.getBoundingClientRect().height)`);
      kinds.forEach(([name], at) => assert.equal(got[at * 2 + 1], got[at * 2], `${name}: ${got[at * 2]}px tall, and ${got[at * 2 + 1]}px with ${what}`));
    }
  });

  test("in a table's cell a badge with an icon stands level with one without", async () => {
    // A badge takes its line from the first thing in it, and an icon has none.
    for (const [what, badge] of Object.entries(withIcon)) {
      const [first, second] = await read(
        `<table class="table"><tbody><tr><td>${badge} <span class="badge">Late</span></td></tr></tbody></table>`,
        `[...host.querySelectorAll(".badge")].map((badge) => badge.getBoundingClientRect().top)`,
      );
      assert.equal(first, second, `${what} stands ${second - first}px higher`);
    }
  });

  test("a badge in a table's cell keeps off the line under it, and off a button that wraps", async () => {
    // The margin that saves it room on a line of words would put it over whatever comes next.
    const badge = '<span class="badge">Late</span>';
    const button = '<button type="button" class="btn btn-soft btn-sm">Retry</button>';
    const cells = {
      "a break and words": `Antwerp ${badge}<br><span>Tall letters</span>`,
      "a paragraph": `Antwerp ${badge}<p class="text-caption">Tall letters</p>`,
      "a box": `Antwerp ${badge}<div class="text-caption">Tall letters</div>`,
      "a block": `Antwerp ${badge}<span class="block" style="display:block">Tall letters</span>`,
      "a button": `${badge} ${button}`,
      "a button before it": `${button} ${badge}`,
    };
    for (const look of ["", "table-compact"]) {
      const got = await read(
        Object.entries(cells).map(([name, cell]) => `<table class="table ${look}" style="width:${name.includes("button") ? 90 : 300}px"><tbody><tr><td>${cell}</td></tr></tbody></table>`).join(""),
        `[...host.children].map((table) => [...table.querySelector("td").children].filter((item) => item.localName !== "br").map((item) => { const box = item.getBoundingClientRect(); return [box.top, box.bottom]; }))`,
      );
      Object.keys(cells).forEach((name, at) => {
        const [[, end], [start]] = got[at];
        assert.ok(got[at][1][0] > got[at][0][0] + 8, `${name} stands beside the badge, not under it`);
        assert.ok(start >= end, `${look || "table"}, ${name}: the lower one starts ${end - start}px above the end of the upper one`);
      });
    }
  });

  test("a badge or a key cap that a page places itself stays where it was put", async () => {
    // A count on a control's corner takes no room in it, so the margin that saves room elsewhere would only move it.
    const placed = (name) => `<span class="${name} absolute" style="position:absolute;top:-4px;right:-4px">3</span>`;
    const hosts = {
      "a button": `<button type="button" class="btn btn-ghost" style="position:relative">Row${placed("badge")}</button>`,
      "a small button": `<button type="button" class="btn btn-ghost btn-sm" style="position:relative">Row${placed("kbd")}</button>`,
      "a segmented control's item": `<button type="button" class="segmented-item" style="position:relative">Row${placed("badge")}</button>`,
      "a list's row": `<a href="#row" class="list-row" style="position:relative">Row${placed("badge")}</a>`,
      "a table's cell": `<table class="table"><tbody><tr><td style="position:relative">Row${placed("badge")}</td></tr></tbody></table>`,
    };
    const got = await read(Object.values(hosts).join(""), `[...host.querySelectorAll(".absolute")].map((item) => item.getBoundingClientRect().top - item.parentElement.getBoundingClientRect().top)`);
    Object.keys(hosts).forEach((name, at) => assert.equal(got[at], -4, `on ${name} it stands ${-got[at]}px over the edge, and was put 4px over it`));
  });

  test("badges that wrap don't lie over each other, in a table's cell or in a row", async () => {
    const badges = (between) => ["Late", "Fragile", "Paid", "Held"].map((word) => `<span class="badge">${word}</span>`).join(between);
    const got = await read(
      [
        `<table class="table" style="width:90px"><tbody><tr><td>${badges(" ")}</td></tr></tbody></table>`,
        `<a href="#row" class="list-row" style="width:190px"><span class="min-w-0 flex-1">Antwerp<span class="flex flex-wrap" style="gap:4px">${badges("")}</span></span></a>`,
        `<a href="#row" class="list-row" style="width:190px"><span class="min-w-0 flex-1">Antwerp ${badges(" ")}</span></a>`,
        `<button type="button" class="menu-item" style="width:190px"><span class="min-w-0 flex-1">Antwerp ${badges(" ")}</span></button>`,
      ].join(""),
      `[...host.children].map((item) => [...item.querySelectorAll(".badge")].map((badge) => { const box = badge.getBoundingClientRect(); return [box.top, box.bottom]; }))`,
    );
    got.forEach((boxes, at) => {
      const lines = boxes.filter(([top], index) => index === 0 || top > boxes[index - 1][0] + 1);
      assert.ok(lines.length >= 2, `the badges of ${at} did not wrap`);
      for (let line = 1; line < lines.length; line++) assert.ok(lines[line][0] >= lines[line - 1][1], `in ${at}, a line of badges starts ${lines[line - 1][1] - lines[line][0]}px above the end of the one before it`);
    });
  });

  test("a badge inside a name that is cut to its line keeps its whole edge", async () => {
    const got = await read(
      ["list-row", "menu-item", "sidebar-item"].map((row) => `<a href="#row" class="${row}" style="width:300px"><span class="min-w-0 flex-1 truncate">Antwerp <span class="badge">Late</span></span></a>`).join(""),
      `[...host.querySelectorAll(".badge")].map((badge) => { const [own, name] = [badge.getBoundingClientRect(), badge.parentElement.getBoundingClientRect()]; return [own.top - name.top, name.bottom - own.bottom]; })`,
    );
    for (const [over, under] of got) assert.ok(over >= 0 && under >= 0, `the name cuts ${-over}px off the top of its badge and ${-under}px off its foot`);
  });

  test("a link gives an icon inside it no margin of its own, so one before the words sits right too", async () => {
    const got = await read(
      `<a href="#" class="link"><span class="icon-arrow-left mr-1"></span>Back</a><a href="#" class="link">Phosphor<span class="icon-arrow-up-right ml-1"></span></a>`,
      `[...host.querySelectorAll(".link > span")].map((icon) => [getComputedStyle(icon).marginLeft, getComputedStyle(icon).marginRight])`,
    );
    assert.deepEqual(got, [["0px", "4px"], ["4px", "0px"]]);
  });
});

describe("the form classes, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
    await desk.open("/forms");
  });
  after(() => desk?.close());

  /** Puts markup in the page, reads from it with an expression that is given the host as \`host\`, and takes it out. */
  const inPage = (markup, expression) =>
    desk
      .run(`(async () => {
        const host = document.createElement("div");
        host.style.width = "320px";
        host.innerHTML = ${JSON.stringify(markup)};
        document.querySelector("[data-page-main]").append(host);
        const out = await (${expression});
        host.remove();
        return JSON.stringify(out);
      })()`)
      .then(JSON.parse);

  test("a checkbox shows its mark only when it is checked, and a utility beside the class sizes it", async () => {
    const got = await inPage(
      `<input type="checkbox" class="checkbox transition-none" /><input type="checkbox" class="checkbox transition-none" checked /><input type="checkbox" class="checkbox size-5" />`,
      `[...host.querySelectorAll("input")].map((box) => [getComputedStyle(box, "::before").opacity, getComputedStyle(box).width, getComputedStyle(box).appearance])`,
    );
    assert.deepEqual(got.map(([opacity]) => opacity), ["0", "1", "0"]);
    assert.deepEqual(got.map(([, width]) => width), ["16px", "16px", "20px"]);
    assert.deepEqual(got.map(([, , appearance]) => appearance), ["none", "none", "none"]);
  });

  test("a checked checkbox draws the theme's check, and a partly chosen one a bar", async () => {
    const [check, bar] = await inPage(
      `<input type="checkbox" class="checkbox" checked /><input type="checkbox" class="checkbox" id="some" />`,
      `(() => { host.querySelector("#some").indeterminate = true; return [...host.querySelectorAll("input")].map((box) => getComputedStyle(box, "::before").maskImage); })()`,
    );
    assert.match(check, /^url\("data:image\/svg\+xml/);
    assert.match(bar, /^linear-gradient/);
  });

  test("pressing a choice's words checks its control", async () => {
    await desk.run(`(() => { const host = document.createElement("div"); host.id = "choice-probe"; host.innerHTML = '<label class="choice"><input type="checkbox" class="checkbox" name="probe" /><span>When a scan finishes</span></label>'; document.querySelector("[data-page-main]").prepend(host); })()`);
    try {
      await desk.click("#choice-probe .choice span");
      assert.equal(await desk.run(`document.querySelector("#choice-probe input").checked`), true);
    } finally {
      await desk.run(`document.getElementById("choice-probe")?.remove()`);
    }
  });

  test("a toggle's knob moves 16px when it is on, and takes the color of a primary button's label", async () => {
    const [off, on] = await inPage(
      `<input type="checkbox" role="switch" class="toggle transition-none" /><input type="checkbox" role="switch" class="toggle transition-none" checked /><button type="button" class="btn btn-primary">a</button>`,
      `[...host.querySelectorAll("input")].map((toggle) => [getComputedStyle(toggle, "::before").translate, getComputedStyle(toggle, "::before").backgroundColor]).concat([[getComputedStyle(host.querySelector("button")).color]])`,
    ).then((rows) => [rows[0], [...rows[1], rows[2][0]]]);
    assert.equal(off[0], "none");
    assert.equal(on[0], "16px");
    assert.equal(on[1], on[2], "the knob is not the color of a primary button's label");
    assert.notEqual(off[1], on[1]);
  });

  test("a select fills its box with w-full, and shows focus, an invalid value and a disabled control on its wrapper", async () => {
    const got = await inPage(
      `<span class="select w-full"><select><option>Lychee</option></select></span><span class="select"><select aria-invalid="true"><option>Lychee</option></select></span><span class="select"><select disabled><option>Lychee</option></select></span><span class="select" id="focused"><select><option>Lychee</option></select></span>`,
      `(async () => {
        const wrappers = [...host.querySelectorAll(".select")];
        const style = (item, pseudo) => getComputedStyle(item, pseudo);
        wrappers[3].querySelector("select").focus({ focusVisible: true });
        return {
          widths: [wrappers[0].getBoundingClientRect().width, host.getBoundingClientRect().width],
          edges: [style(wrappers[0]).boxShadow, style(wrappers[1]).boxShadow],
          opacity: [style(wrappers[0]).opacity, style(wrappers[2]).opacity],
          outline: [style(wrappers[0]).outlineStyle, style(wrappers[3]).outlineStyle, style(wrappers[3]).outlineWidth, style(wrappers[3].querySelector("select")).outlineStyle],
          caret: style(wrappers[0], "::after").maskImage.slice(0, 24),
        };
      })()`,
    );
    assert.equal(got.widths[0], got.widths[1]);
    assert.notEqual(got.edges[0], got.edges[1], "an invalid select has the plain edge");
    assert.deepEqual(got.opacity, ["1", "0.6"]);
    assert.deepEqual(got.outline, ["none", "solid", "2px", "none"]);
    assert.equal(got.caret, 'url("data:image/svg+xml,');
  });

  test("a checkbox's mark and a radio's dot follow the size a utility gives the box", async () => {
    const got = await inPage(
      `<input type="checkbox" class="checkbox" checked /><input type="checkbox" class="checkbox size-5" checked /><input type="radio" class="radio" checked /><input type="radio" class="radio size-5" checked />`,
      `[...host.querySelectorAll("input")].map((box) => [getComputedStyle(box, "::before").width, getComputedStyle(box, "::before").height])`,
    );
    // The check sits a sixteenth in from each edge, so its tip clears the box's corner.
    assert.deepEqual(got, [["14px", "14px"], ["17.5px", "17.5px"], ["6px", "6px"], ["7.5px", "7.5px"]]);
  });

  test("the bar of a partly chosen checkbox is half the box wide and 2px tall, on whole pixels", async () => {
    const got = await inPage(
      `<input type="checkbox" class="checkbox" id="some" />`,
      `(() => { const box = host.querySelector("#some"); box.indeterminate = true; const mark = getComputedStyle(box, "::before"); return [mark.width, mark.height, mark.maskSize]; })()`,
    );
    assert.deepEqual(got, ["16px", "16px", "50% 2px"]);
  });

  /** The markup of several controls, as an object of names, to the size of each: { name: [width, height] }. */
  const sizesOf = async (controls) => {
    const sizes = await inPage(Object.values(controls).join(""), `[...host.children].map((item) => { const box = item.getBoundingClientRect(); return [box.width, box.height]; })`);
    return Object.fromEntries(Object.keys(controls).map((name, at) => [name, sizes[at]]));
  };
  /** An icon, at a size the site need not have a class for. */
  const icon = (size) => `<span style="flex:none;width:${size}px;height:${size}px"></span>`;
  const OPTIONS = "<select><option>Lychee</option><option>Durian</option></select>";

  test("whatever stands in a row of controls is 40px tall, and its small size 32", async () => {
    const usual = await sizesOf({
      field: '<input class="input" />',
      date: '<input type="date" class="input" />',
      time: '<input type="time" class="input" />',
      number: '<input type="number" class="input" />',
      search: '<input type="search" class="input" value="fig" />',
      file: '<input type="file" class="input" />',
      select: `<span class="select">${OPTIONS}</span>`,
      segmented: '<div class="segmented"><button type="button" class="segmented-item" aria-pressed="true">Day</button><button type="button" class="segmented-item" aria-pressed="false">Week</button></div>',
      "segmented icons": `<div class="segmented"><button type="button" class="segmented-item" aria-pressed="true">${icon(16)}</button><button type="button" class="segmented-item" aria-pressed="false">${icon(16)}</button></div>`,
      primary: '<button type="button" class="btn btn-primary">Apply</button>',
      ghost: '<button type="button" class="btn btn-ghost">Apply</button>',
      "link and icon": `<a href="#apply" class="btn btn-outline">${icon(16)}Apply</a>`,
      submit: '<input type="submit" class="btn btn-soft" value="Apply" />',
      "icon button": `<button type="button" class="btn btn-ghost btn-icon">${icon(16)}</button>`,
      "larger icon": `<button type="button" class="btn btn-ghost btn-icon">${icon(20)}</button>`,
      "one row of text": '<textarea rows="1" class="input"></textarea>',
      "button and badge": '<button type="button" class="btn btn-outline">Filters<span class="badge">3</span></button>',
      "button and key": '<button type="button" class="btn btn-outline">Search<kbd class="kbd">K</kbd></button>',
      "segmented and badge": '<div class="segmented"><button type="button" class="segmented-item" aria-pressed="true">Late<span class="badge">3</span></button><button type="button" class="segmented-item" aria-pressed="false">All</button></div>',
      "segmented and key": '<div class="segmented"><button type="button" class="segmented-item" aria-pressed="true">Day<kbd class="kbd">D</kbd></button><button type="button" class="segmented-item" aria-pressed="false">Week</button></div>',
    });
    for (const [name, [, height]] of Object.entries(usual)) assert.equal(height, 40, `${name} is ${height}px tall`);
    const small = await sizesOf({
      field: '<input class="input input-sm" />',
      date: '<input type="date" class="input input-sm" />',
      file: '<input type="file" class="input input-sm" />',
      select: `<span class="select select-sm">${OPTIONS}</span>`,
      button: '<button type="button" class="btn btn-soft btn-sm">Apply</button>',
      "button and icon": `<button type="button" class="btn btn-soft btn-sm">${icon(16)}Apply</button>`,
      "button and key": '<button type="button" class="btn btn-ghost btn-sm"><kbd class="kbd">Esc</kbd></button>',
      "button and badge": '<button type="button" class="btn btn-soft btn-sm">Filters<span class="badge">3</span></button>',
      "row of text": '<textarea rows="1" class="input input-sm"></textarea>',
      "icon button": `<button type="button" class="btn btn-ghost btn-sm btn-icon">${icon(16)}</button>`,
      "larger icon": `<button type="button" class="btn btn-ghost btn-sm btn-icon">${icon(20)}</button>`,
      // It has no small size of its own. A page makes one with utilities, as this site does under each demo.
      "segmented and key": '<div class="segmented" style="min-height:2rem;padding:2px"><button type="button" class="segmented-item" style="padding-block:4px;font-size:12px" aria-pressed="true">Day<kbd class="kbd">D</kbd></button></div>',
    });
    for (const [name, [, height]] of Object.entries(small)) assert.equal(height, 32, `a small ${name} is ${height}px tall`);
    // An icon button is square, at both sizes.
    assert.deepEqual([usual["icon button"], usual["larger icon"], small["icon button"], small["larger icon"]], [[40, 40], [40, 40], [32, 32], [32, 32]]);
  });

  test("a file field's own button is as far from the top of the field as from the bottom, and small in a small one", async () => {
    // The browser sets it at the top of the room, so the two are equal only where it fills that room. Its line is 20px,
    // which leaves whole pixels over it and under it, and its words level with the file's name.
    const got = await inPage(
      `<input type="file" class="input" /><input type="file" class="input input-sm" />`,
      `[...host.children].map((field) => { const [own, button] = [getComputedStyle(field), getComputedStyle(field, "::file-selector-button")]; return { room: field.clientHeight - parseFloat(own.paddingTop) - parseFloat(own.paddingBottom), button: parseFloat(button.height), line: button.lineHeight, type: [own.fontSize, button.fontSize], beside: button.paddingLeft }; })`,
    );
    assert.deepEqual(got, [
      { room: 28, button: 28, line: "20px", type: ["14px", "14px"], beside: "10px" },
      { room: 24, button: 24, line: "20px", type: ["12px", "12px"], beside: "8px" },
    ]);
  });

  test("one row of a textarea fills its field, so its words are in the middle", async () => {
    const got = await inPage(
      `<textarea rows="1" class="input"></textarea><textarea rows="1" class="input input-sm"></textarea>`,
      `[...host.children].map((field) => { const own = getComputedStyle(field); return [field.clientHeight, parseFloat(own.paddingTop), parseFloat(own.lineHeight), parseFloat(own.paddingBottom)]; })`,
    );
    assert.deepEqual(got, [[40, 8, 24, 8], [32, 5.5, 21, 5.5]]);
  });

  test("a button that a utility makes a block keeps its words in the middle, at both sizes", async () => {
    // No longer a flex box, it would leave the room over its padding and its line at the foot.
    for (const size of ["", "btn-sm"]) {
      const [plain, block, inline] = await inPage(
        ["", "block", "inline-block"].map((display) => `<a href="#save" class="btn btn-soft ${size}" style="display:${display}">Save</a>`).join(""),
        `[...host.children].map((item) => { const words = document.createRange(); words.selectNodeContents(item); const [its, own] = [words.getBoundingClientRect(), item.getBoundingClientRect()]; return [its.top - own.top, own.bottom - its.bottom]; })`,
      );
      assert.deepEqual([block, inline], [plain, plain], size);
    }
  });

  test("the words in a segmented control are level with the words of a button beside it", async () => {
    // Two controls in a row share a middle, so their words are level when each has its own as far from it. Chrome
    // rounds the room over a line down to a whole pixel: a line a 64th short of 20px once set these 1px higher.
    const [button, link, submit, segmented] = await inPage(
      `<button type="button" class="btn btn-ghost">Map</button><a href="#map" class="btn btn-soft">Map</a><button type="submit" class="btn btn-primary">Map</button><div class="segmented"><button type="button" class="segmented-item" aria-pressed="true">Map</button></div>`,
      `[...host.children].map((item) => { const words = document.createRange(); words.selectNodeContents(item.querySelector("button") ?? item); const [its, own] = [words.getBoundingClientRect(), item.getBoundingClientRect()]; return its.top + its.height / 2 - own.top - own.height / 2; })`,
    );
    assert.deepEqual([link, submit, segmented], [button, button, button]);
    assert.ok(Math.abs(button) <= 0.5, `a button's words are ${button}px off its middle`);
  });

  test("a control's height is the least it takes: with larger words in it, it grows and cuts nothing off", async () => {
    const large = 'style="font-size:32px"';
    const got = await inPage(
      [
        ...["btn btn-primary", "btn btn-primary btn-sm"].map((name) => `<button type="button" class="${name}" ${large}>Apply</button>`),
        ...["input", "input input-sm"].map((name) => `<input class="${name}" ${large} value="Apply" />`),
        ...["select", "select select-sm"].map((name) => `<span class="${name}"><select ${large}><option>Apply</option></select></span>`),
        `<div class="segmented"><button type="button" class="segmented-item" ${large}>Apply</button></div>`,
      ].join(""),
      `[...host.children].map((item) => [item.className, item.getBoundingClientRect().height, [item, ...item.children].every((part) => part.scrollHeight <= part.clientHeight)])`,
    );
    // A line of 32px type is 46px or 48px tall. A small field has the least padding over it, 4px and 4px.
    for (const [name, height, whole] of got) assert.ok(height >= 56 && whole, `${name} is ${height}px tall${whole ? "" : ", and its words are cut off"}`);
  });

  test("a filled button is no larger to look at than the one beside it: it draws nothing outside its box", async () => {
    const edges = () => inPage(`<button type="button" class="btn btn-primary">Save</button><button type="button" class="btn btn-danger">Delete</button>`, `[...host.children].map((item) => { const own = getComputedStyle(item); return own.boxShadow.replace(own.backgroundColor, "its fill"); })`);
    assert.deepEqual(await edges(), ["none", "none"]);
    // Paper leaves out the fill, so there it has an edge in the same color, as a soft one has everywhere. That is
    // inside its box too.
    await desk.send("Emulation.setEmulatedMedia", { media: "print", features: [] });
    try {
      assert.deepEqual(await edges(), Array(2).fill("its fill 0px 0px 0px 1px inset"));
    } finally {
      await desk.send("Emulation.setEmulatedMedia", { media: "", features: [] });
    }
  });

  test("in a field a select fills the width, and a choice is only as wide as its words", async () => {
    const got = await inPage(
      `<div class="field"><span class="select"><select><option>Lychee</option></select></span></div><fieldset class="field"><legend>Tell me</legend><label class="choice"><input type="checkbox" class="checkbox" /><span>Yes</span></label></fieldset>`,
      `[host.querySelector(".select"), host.querySelector(".choice")].map((item) => item.getBoundingClientRect().width)`,
    );
    assert.equal(got[0], 320);
    assert.ok(got[1] < 80, `a short choice is ${got[1]}px wide`);
  });

  test("a long option does not hold a select wider than the box it was told to fill", async () => {
    const got = await inPage(
      `<span class="select w-full"><select><option>${"A very long name of a fruit ".repeat(6)}</option></select></span>`,
      `[host.querySelector(".select").getBoundingClientRect().width, host.querySelector("select").getBoundingClientRect().width, host.scrollWidth]`,
    );
    assert.deepEqual(got, [320, 320, 320]);
  });

  test("a fieldset that is a field narrows with its box, where a fieldset alone is as wide as the widest thing in it", async () => {
    // Something that scrolls sideways, such as a wide row of choices, is 400px wide here. Alone, a fieldset would be too.
    const got = await inPage(
      `<div style="width:120px"><fieldset class="field"><legend>Tell me</legend><div style="overflow-x:auto"><div style="width:400px;height:8px"></div></div></fieldset></div>`,
      `[host.querySelector("fieldset").getBoundingClientRect().width, host.querySelector("fieldset > div").clientWidth, host.querySelector("fieldset > div").scrollWidth]`,
    );
    assert.deepEqual(got, [120, 120, 400]);
  });

  test("a choice's control sits on the middle of the first line of its words", async () => {
    const got = await inPage(
      `<label class="choice"><input type="checkbox" class="checkbox" /><span>One<br />Two</span></label><label class="choice"><input type="checkbox" role="switch" class="toggle" /><span>One<br />Two</span></label>`,
      `[...host.querySelectorAll(".choice")].map((row) => { const control = row.querySelector("input").getBoundingClientRect(); const words = row.querySelector("span").getBoundingClientRect(); return [control.top + control.height / 2 - words.top, words.height]; })`,
    );
    // Two lines of 21px. The middle of the first is 10.5px down.
    for (const [middle, height] of got) assert.deepEqual([middle, height], [10.5, 42]);
  });

  test("with reduced motion a toggle's knob and a checkbox's mark fade, and neither moves", async () => {
    const read = () =>
      inPage(
        `<input type="checkbox" class="checkbox" /><input type="checkbox" role="switch" class="toggle" />`,
        `[...host.querySelectorAll("input")].map((box) => getComputedStyle(box, "::before").transitionProperty)`,
      );
    assert.deepEqual(await read(), ["opacity, scale", "translate, background-color"]);
    await desk.send("Emulation.setEmulatedMedia", { media: "", features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    try {
      assert.deepEqual(await read(), ["opacity", "background-color"]);
    } finally {
      await desk.send("Emulation.setEmulatedMedia", { media: "", features: [] });
    }
  });

  test("a radio that must be chosen and is not takes the critical edge, marked on itself or on its group", async () => {
    // None of a group chosen is the state a group is invalid in, and the one a browser calls :indeterminate.
    const got = await inPage(
      `<input type="radio" name="plain" class="radio transition-none" /><input type="radio" name="own" class="radio transition-none" aria-invalid="true" /><div role="radiogroup" aria-invalid="true"><input type="radio" name="group" class="radio transition-none" /><input type="radio" name="group" class="radio transition-none" /></div><input type="radio" name="chosen" class="radio transition-none" aria-invalid="true" checked /><input type="checkbox" class="checkbox transition-none" aria-invalid="true" /><span class="text-status-critical">a</span>`,
      `(() => { const shadow = (item) => getComputedStyle(item).boxShadow; const radios = [...host.querySelectorAll("input")]; return { plain: shadow(radios[0]), own: shadow(radios[1]), inGroup: [shadow(radios[2]), shadow(radios[3])], chosen: shadow(radios[4]), box: shadow(radios[5]), critical: getComputedStyle(host.querySelector("span")).color, matches: radios[1].matches(":indeterminate") }; })()`,
    );
    assert.equal(got.matches, true, "the browser no longer calls an empty group's radio :indeterminate, so this case proves nothing");
    assert.notEqual(got.own, got.plain, "a radio marked invalid has the plain edge");
    assert.ok(got.own.startsWith(got.critical), `the edge is ${got.own}`);
    assert.deepEqual(got.inGroup, [got.own, got.own]);
    assert.equal(got.box, got.own);
    // Once one is chosen it is no longer wrong.
    assert.notEqual(got.chosen, got.own);
  });

  test("an empty radio group's radios take the plain fill under the pointer", async () => {
    await desk.run(`(() => { const host = document.createElement("div"); host.id = "radio-probe"; host.innerHTML = '<input type="radio" name="hovered" class="radio transition-none" /><span class="menu-item transition-none" data-highlighted>a</span><input type="radio" name="rest" class="radio transition-none" />'; document.querySelector("[data-page-main]").prepend(host); })()`);
    try {
      const at = await desk.run(`(() => { const e = document.querySelector("#radio-probe input"); e.scrollIntoView({ block: "center", behavior: "instant" }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
      await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...at });
      await desk.sleep(80);
      const [hovered, fill, rest] = JSON.parse(await desk.run(`JSON.stringify([...document.querySelectorAll("#radio-probe > *")].map((item) => getComputedStyle(item).backgroundColor))`));
      assert.equal(hovered, fill);
      assert.notEqual(hovered, rest);
    } finally {
      await desk.run(`document.getElementById("radio-probe")?.remove()`);
      await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1, y: 1 });
    }
  });

  test("a field's plain label and a fieldset's legend are set as labels", async () => {
    const got = await inPage(
      `<div class="field"><label for="probe-email">Email</label><input id="probe-email" class="input" /><p class="field-help">Help</p><p class="field-error">Error</p></div><fieldset class="field"><legend>Tell me</legend></fieldset><span class="text-label">a</span><span class="text-status-critical">b</span>`,
      `(() => { const style = (selector) => getComputedStyle(host.querySelector(selector)); return { label: [style("label").fontFamily, style("label").fontSize, style("label").fontWeight], legend: [style("legend").fontFamily, style("legend").fontSize, style("legend").fontWeight], role: [style(".text-label").fontFamily, style(".text-label").fontSize, style(".text-label").fontWeight], error: [style(".field-error").color, style(".text-status-critical").color], gap: style(".field").rowGap }; })()`,
    );
    assert.deepEqual(got.label, got.role);
    assert.deepEqual(got.legend, got.role);
    assert.equal(got.error[0], got.error[1]);
    assert.equal(got.gap, "8px");
  });
});

describe("a menu's rows, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  const ROWS = [
    ["plain", `<button type="button" class="menu-item transition-none" id="row-plain">Rename</button>`],
    ["highlighted", `<button type="button" class="menu-item transition-none" data-highlighted>Duplicate</button>`],
    ["checked", `<button type="button" class="menu-item transition-none" role="menuitemradio" aria-checked="true" id="row-checked">Hex</button>`],
    ["selected", `<button type="button" class="menu-item transition-none" aria-selected="true">Coconut</button>`],
    ["pressed", `<button type="button" class="menu-item transition-none" aria-pressed="true">Map</button>`],
    ["current", `<a href="#" class="menu-item transition-none" aria-current="page">Colors</a>`],
    ["marked", `<button type="button" class="menu-item transition-none" data-selected>Photos</button>`],
    ["saidFalse", `<button type="button" class="menu-item transition-none" data-selected="false" aria-selected="false" aria-current="false">Movies</button>`],
    ["off", `<button type="button" class="menu-item transition-none" disabled id="row-off">Share</button>`],
    ["danger", `<button type="button" class="menu-item menu-item-danger transition-none" data-highlighted>Empty Trash</button>`],
    ["dangerChosen", `<button type="button" class="menu-item menu-item-danger transition-none" aria-selected="true">Delete chat</button>`],
  ];
  before(async () => {
    desk = await launch();
    await desk.open("/overlays");
    await desk.run(`(() => { const host = document.createElement("div"); host.id = "rows-probe"; host.className = "popover static w-64"; host.setAttribute("role", "menu"); host.innerHTML = ${JSON.stringify(ROWS.map(([, markup]) => markup).join("") + `<span style="background-color: var(--role-selection)" id="tint"></span>`)}; document.querySelector("[data-page-main]").prepend(host); })()`);
  });
  after(() => desk?.close());

  const fills = async () => {
    const got = JSON.parse(await desk.run(`JSON.stringify([...document.querySelectorAll("#rows-probe > .menu-item")].map((row) => [getComputedStyle(row).backgroundColor, getComputedStyle(row).opacity]).concat([[getComputedStyle(document.getElementById("tint")).backgroundColor]]))`));
    return { ...Object.fromEntries(ROWS.map(([name], index) => [name, got[index][0]])), tint: got.at(-1)[0], offOpacity: got[ROWS.findIndex(([name]) => name === "off")][1] };
  };
  const moveTo = async (selector) => {
    const at = await desk.run(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
    await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", ...at });
    await desk.sleep(80);
  };

  test("the row that is the choice made takes the selection tint, by any of its five marks", async () => {
    const fill = await fills();
    for (const name of ["checked", "selected", "pressed", "current", "marked"]) assert.equal(fill[name], fill.tint, `${name} is ${fill[name]}`);
  });

  test("the row the arrow keys are on takes the plain fill, which is not the tint", async () => {
    const fill = await fills();
    assert.notEqual(fill.highlighted, fill.tint);
    assert.notEqual(fill.highlighted, fill.plain);
  });

  test("a row whose attributes say false is not chosen", async () => {
    const fill = await fills();
    assert.equal(fill.saidFalse, fill.plain);
  });

  test("a destructive row keeps the danger fill when it is chosen", async () => {
    const fill = await fills();
    assert.equal(fill.dangerChosen, fill.danger);
    assert.notEqual(fill.dangerChosen, fill.tint);
  });

  test("under the pointer a plain row takes the plain fill, and the chosen row keeps its tint", async () => {
    await moveTo("#row-plain");
    const over = await fills();
    assert.equal(over.plain, over.highlighted);
    await moveTo("#row-checked");
    assert.equal((await fills()).checked, over.tint);
  });

  test("a row that is a disabled button looks disabled, and takes no fill under the pointer", async () => {
    await moveTo("#row-off");
    const fill = await fills();
    assert.equal(fill.offOpacity, "0.6");
    assert.equal(fill.off, "rgba(0, 0, 0, 0)");
  });
});

describe("tabs, breadcrumb and disclosure, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  /** Puts markup at the end of the page, reads from it with an expression given the host as `host`, and takes it away. */
  const inPage = (markup, expression) =>
    desk
      .run(`(() => {
        const host = document.createElement("div");
        host.innerHTML = ${JSON.stringify(markup)};
        document.querySelector("[data-page-main]").append(host);
        const out = (${expression});
        host.remove();
        return JSON.stringify(out);
      })()`)
      .then(JSON.parse);

  /**
   * Where the mark under a tab list's chosen tab is drawn: on the tab, or on the list where the browser slides it
   * there. Given the list, the edges of the mark and of the chosen tab, and how thick the mark is.
   */
  const MARK = `((list) => {
    const chosen = list.querySelector('[aria-selected="true"], [aria-current]:not([aria-current="false"])');
    const own = getComputedStyle(chosen, "::after");
    const tab = chosen.getBoundingClientRect();
    const box = list.getBoundingClientRect();
    if (own.content !== "none") return { on: "tab", thick: own.borderBottomWidth, line: own.borderBottomStyle, left: tab.left, right: tab.right, tab: [tab.left, tab.right], flush: Math.abs(tab.bottom - box.bottom) < 0.5 };
    const slid = getComputedStyle(list, "::after");
    return { on: "list", thick: slid.borderBottomWidth, line: slid.borderBottomStyle, left: box.left + list.clientLeft + parseFloat(slid.left), right: box.right - parseFloat(slid.right), tab: [tab.left, tab.right], flush: parseFloat(slid.bottom) === 0 };
  })`;

  test("with script off the tabs draw whole: the chosen tab carries a 2px mark on the list's line, and only a hidden panel is out of sight", async () => {
    await desk.open("/navigation", { script: false });
    const got = JSON.parse(
      await desk.run(`(() => {
        const list = document.querySelector('[data-page-main] [role="tablist"]');
        const panels = [...list.parentElement.querySelectorAll('[role="tabpanel"]')];
        const [chosen, other] = [list.querySelector('[aria-selected="true"]'), list.querySelector('[aria-selected="false"]:not(:disabled)')];
        return JSON.stringify({ mark: ${MARK}(list), other: getComputedStyle(other, "::after").content, colors: [getComputedStyle(chosen).color, getComputedStyle(other).color], panels: panels.map((panel) => [panel.hidden, panel.getClientRects().length > 0]) });
      })()`),
    );
    assert.deepEqual([got.mark.thick, got.mark.line, got.mark.flush], ["2px", "solid", true]);
    assert.ok(Math.abs(got.mark.left - got.mark.tab[0]) < 0.5 && Math.abs(got.mark.right - got.mark.tab[1]) < 0.5, `the mark runs ${got.mark.left} to ${got.mark.right} under a tab at ${got.mark.tab}`);
    assert.equal(got.other, "none", "a tab that is not chosen carries a mark");
    assert.notEqual(got.colors[0], got.colors[1], "the chosen tab is in the color of the others");
    assert.ok(got.panels.length >= 3, `${got.panels.length} panels`);
    assert.equal(got.panels.filter(([hidden]) => !hidden).length, 1, "more than one panel is shown at first");
    for (const [hidden, drawn] of got.panels) assert.equal(drawn, !hidden);
  });

  test("a tab that is a link is chosen by aria-current, and one that can't be chosen is dimmed", async () => {
    await desk.open("/navigation");
    const got = await inPage(
      `<nav class="tabs" aria-label="Probe"><a href="#tabs" class="tab" aria-current="page">One</a><a href="#tabs" class="tab">Two</a><a href="#tabs" class="tab" aria-disabled="true">Three</a><a href="#tabs" class="tab" aria-current="false">Four</a></nav>`,
      `(() => { const tabs = [...host.querySelectorAll(".tab")]; return { mark: ${MARK}(host.querySelector(".tabs")).thick, colors: tabs.map((tab) => getComputedStyle(tab).color), opacity: tabs.map((tab) => getComputedStyle(tab).opacity), lines: tabs.map((tab) => getComputedStyle(tab).textDecorationLine) }; })()`,
    );
    assert.equal(got.mark, "2px");
    assert.notEqual(got.colors[0], got.colors[1]);
    // A link that says it is not the page is like any other.
    assert.equal(got.colors[3], got.colors[1]);
    assert.deepEqual(got.opacity, ["1", "1", "0.6", "1"]);
    assert.deepEqual(got.lines, ["none", "none", "none", "none"]);
  });

  test("a tab list wider than its box scrolls sideways, and the page does not", async () => {
    await desk.open("/navigation", { width: 390, height: 844 });
    const got = await inPage(
      `<div class="tabs" role="tablist" aria-label="Probe">${["Applications", "Documents", "Downloads", "Library", "Movies", "Music", "Pictures", "System"].map((name, at) => `<button type="button" class="tab" role="tab" aria-selected="${at === 0}">${name}</button>`).join("")}</div>`,
      `(() => { const list = host.querySelector(".tabs"); const tabs = [...list.children]; return { list: [list.scrollWidth, list.clientWidth], page: [document.documentElement.scrollWidth, document.documentElement.clientWidth], oneLine: new Set(tabs.map((tab) => Math.round(tab.getBoundingClientRect().top))).size, widths: tabs.map((tab) => tab.scrollWidth <= tab.clientWidth) }; })()`,
    );
    assert.ok(got.list[0] > got.list[1], `the list is ${got.list[0]}px wide in ${got.list[1]}px and does not scroll`);
    assert.ok(got.page[0] <= got.page[1], `the page is ${got.page[0]}px wide in a ${got.page[1]}px window`);
    assert.equal(got.oneLine, 1, "the tabs wrapped");
    assert.ok(got.widths.every(Boolean), "a tab was squeezed");
  });

  test("a breadcrumb draws a caret before every item but the first, and cuts a long name at 240px with an ellipsis", async () => {
    await desk.open("/navigation");
    const got = await inPage(
      `<nav aria-label="Probe"><ol role="list" class="breadcrumb"><li><a href="#breadcrumb">Macintosh HD</a></li><li><a href="#breadcrumb">A folder with a name that goes on for much longer than any place has room to show</a></li><li><span aria-current="page">Caches</span></li></ol></nav>`,
      `(() => { const items = [...host.querySelectorAll("li")]; const long = items[1].querySelector("a"); const caret = getComputedStyle(items[1], "::before"); return { carets: items.map((item) => getComputedStyle(item, "::before").content), size: [caret.width, caret.height], drawn: caret.maskImage.startsWith("url("), wide: long.getBoundingClientRect().width, cut: long.scrollWidth > long.clientWidth, ends: getComputedStyle(long).textOverflow, oneLine: long.getBoundingClientRect().height < 30, current: getComputedStyle(items[2].firstElementChild).fontWeight, weights: getComputedStyle(long).fontWeight }; })()`,
    );
    assert.deepEqual(got.carets, ["none", '""', '""']);
    assert.deepEqual(got.size, ["16px", "16px"]);
    assert.equal(got.drawn, true, "the caret is not the theme's icon");
    assert.ok(got.wide <= 240.01, `a long name is ${got.wide}px wide`);
    assert.equal(got.cut, true);
    assert.equal(got.ends, "ellipsis");
    assert.equal(got.oneLine, true, "a long name wrapped");
    assert.equal(got.current, "500");
    assert.equal(got.weights, "400");
  });

  test("a closed disclosure hides what it holds, and Enter on its summary opens it and turns the caret", async () => {
    await desk.open("/navigation");
    const closed = `[...document.querySelectorAll("[data-page-main] details.disclosure")].find((details) => !details.open)`;
    const state = () => desk.run(`(() => { const details = window.__probe; return JSON.stringify({ open: details.open, shown: details.querySelector(":scope > :not(summary)").checkVisibility({ contentVisibilityAuto: true }), turn: getComputedStyle(details.querySelector("summary"), "::before").rotate, marker: getComputedStyle(details.querySelector("summary")).listStyleType }); })()`).then(JSON.parse);
    await desk.run(`(() => { window.__probe = ${closed}; window.__probe.querySelector("summary").focus(); })()`);
    assert.deepEqual(await state(), { open: false, shown: false, turn: "none", marker: "none" });
    await desk.key("Enter");
    await desk.until(`getComputedStyle(window.__probe.querySelector("summary"), "::before").rotate === "90deg"`);
    assert.deepEqual(await state(), { open: true, shown: true, turn: "90deg", marker: "none" });
  });

  test("a component set straight inside a disclosure keeps its own look", async () => {
    await desk.open("/navigation");
    const got = await inPage(
      '<button type="button" class="btn btn-primary" id="ref">Go</button><details class="disclosure" open><summary>More</summary><button type="button" class="btn btn-primary" id="held">Go</button><span class="badge" id="held-badge">New</span><p id="held-words">Words</p></details><span class="badge" id="ref-badge">New</span>',
      `(() => { const read = (id) => { const style = getComputedStyle(host.querySelector("#" + id)); return [style.paddingLeft, style.paddingBottom, style.color, style.fontSize]; }; return { button: [read("held"), read("ref")], badge: [read("held-badge"), read("ref-badge")], words: read("held-words") }; })()`,
    );
    assert.deepEqual(got.button[0], got.button[1], "a button inside a disclosure lost its padding or its label's color");
    assert.deepEqual(got.badge[0], got.badge[1], "a badge inside a disclosure lost its padding or its color");
    // Plain words still start under the summary's, past the caret.
    assert.deepEqual(got.words.slice(0, 2), ["24px", "16px"]);
  });

  test("two disclosures with one name leave one open, and the group sets a hairline between them", async () => {
    await desk.open("/navigation");
    const got = JSON.parse(
      await desk.run(`(() => {
        const [first, second] = document.querySelectorAll("[data-page-main] .disclosure-group > details.disclosure[name]");
        const before = [first.open, second.open];
        second.querySelector("summary").click();
        return JSON.stringify({ before, after: [first.open, second.open], names: [first.name, second.name], lines: [getComputedStyle(first).borderTopWidth, getComputedStyle(second).borderTopWidth] });
      })()`),
    );
    assert.equal(got.names[0], got.names[1]);
    assert.deepEqual(got.before, [true, false]);
    assert.deepEqual(got.after, [false, true]);
    assert.deepEqual(got.lines, ["0px", "1px"]);
  });
});

describe("a table, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  const inPage = (markup, expression) =>
    desk
      .run(`(() => {
        const host = document.createElement("div");
        host.innerHTML = ${JSON.stringify(markup)};
        document.querySelector("[data-page-main]").append(host);
        const out = (${expression});
        host.remove();
        return JSON.stringify(out);
      })()`)
      .then(JSON.parse);
  const BODY = `<thead><tr><th scope="col">Name</th><th scope="col">Size</th></tr></thead><tbody><tr><td>Xcode</td><td>38.7 GB</td></tr></tbody>`;

  test("a div that carries the name is Tailwind's own utility, and takes nothing of the class's", async () => {
    await desk.open("/tables");
    const got = await inPage(`<div class="table">Not a table</div><table class="table">${BODY}</table>`, `[host.querySelector("div"), host.querySelector("table")].map((found) => { const style = getComputedStyle(found); return [style.fontSize, style.borderCollapse, style.fontFamily === getComputedStyle(host).fontFamily]; })`);
    assert.deepEqual(got[1].slice(0, 2), ["14px", "collapse"]);
    assert.deepEqual(got[0].slice(1), ["separate", true], "a div named table was drawn as the class draws a table");
    assert.notEqual(got[0][0], "14px");
  });

  test("in long text a table that carries the class keeps the class's look, and a plain one keeps long text's", async () => {
    await desk.open("/tables");
    const got = await inPage(
      `<div class="prose"><table class="table">${BODY}</table><table>${BODY}</table></div>`,
      `[...host.querySelectorAll("table")].map((table) => { const [th, td] = [table.querySelector("th"), table.querySelector("td")]; return { size: getComputedStyle(table).fontSize, cell: getComputedStyle(td).padding, align: getComputedStyle(td).verticalAlign, head: getComputedStyle(th).fontSize, wide: Math.round(table.getBoundingClientRect().width) === Math.round(host.querySelector(".prose").getBoundingClientRect().width) }; })`,
    );
    assert.deepEqual(got[0], { size: "14px", cell: "10px 12px", align: "middle", head: "12px", wide: true });
    // Its first cell starts where the text around it does.
    assert.deepEqual([got[1].cell, got[1].align], ["8px 14px 8px 0px", "top"]);
  });

  test("a heading that sorts draws the caret both ways, and an arrow once it says which way", async () => {
    await desk.open("/tables");
    const got = await inPage(
      `<table class="table"><thead><tr><th scope="col" aria-sort="none"><button type="button">Name</button></th><th scope="col" aria-sort="ascending"><button type="button">Kind</button></th><th scope="col" aria-sort="descending" class="text-right"><button type="button">Size</button></th><th scope="col">Plain</th></tr></thead><tbody><tr><td>a</td><td>b</td><td class="text-right">c</td><td>d</td></tr></tbody></table>`,
      `(() => {
        const heads = [...host.querySelectorAll("th")];
        const words = (button) => { const range = document.createRange(); range.selectNodeContents(button); return range.getBoundingClientRect(); };
        return heads.map((head) => {
          const button = head.querySelector("button");
          if (!button) return { plain: getComputedStyle(head).color };
          const mark = getComputedStyle(button, "::after");
          const [box, text] = [button.getBoundingClientRect(), words(button)];
          return { mask: mark.maskImage.slice(0, 200), size: [mark.width, mark.height], markColor: mark.backgroundColor, color: getComputedStyle(head).color, wordsAtLeft: Math.abs(text.left - box.left) < 1, wordsAtRight: Math.abs(text.right - box.right) < 1, endsAtCell: Math.abs(box.right - (head.getBoundingClientRect().right - parseFloat(getComputedStyle(head).paddingRight))) < 1 };
        });
      })()`,
    );
    const [none, up, down, plain] = got;
    assert.equal(new Set([none.mask, up.mask, down.mask]).size, 3, "the three states draw the same mark");
    for (const head of [none, up, down]) assert.deepEqual(head.size, ["16px", "16px"]);
    // Unsorted, the heading is as quiet as one that does not sort, and its caret quieter. Sorted, both take the text color.
    assert.equal(none.color, plain.plain);
    assert.notEqual(none.markColor, none.color);
    assert.notEqual(up.color, none.color);
    assert.equal(up.markColor, up.color);
    assert.equal(down.markColor, down.color);
    // The arrow follows the words, and leads them in a column set right, so the words end where the numbers do.
    assert.deepEqual([none.wordsAtLeft, up.wordsAtLeft], [true, true]);
    assert.deepEqual([down.wordsAtRight, down.endsAtCell], [true, true]);
  });

  test("a heading with a button is as tall as one without, and its words sit on the same line whichever side the arrow is on", async () => {
    // The button is a flex box on a line of text. Set on the line's baseline it took its own from its arrow where
    // the arrow came first, which raised that heading and made the whole row 5px taller.
    await desk.open("/tables");
    const got = await inPage(
      `<table class="table"><thead><tr><th scope="col">Plain</th><th scope="col" aria-sort="none"><button type="button">Name</button></th><th scope="col" aria-sort="descending" class="text-right"><button type="button">Size</button></th></tr></thead><tbody><tr><td>a</td><td>b</td><td class="text-right">c</td></tr></tbody></table><table class="table"><thead><tr><th scope="col">Plain</th></tr></thead><tbody><tr><td>a</td></tr></tbody></table>`,
      `(() => {
        const words = (node) => { const range = document.createRange(); range.selectNodeContents(node); return range.getBoundingClientRect(); };
        const [sorting, plain] = host.querySelectorAll("table");
        const tops = [...sorting.querySelectorAll("th")].map((head) => Math.round((words(head.querySelector("button") ?? head).top - head.getBoundingClientRect().top) * 100) / 100);
        return { tops, heights: [sorting.querySelector("th").getBoundingClientRect().height, plain.querySelector("th").getBoundingClientRect().height] };
      })()`,
    );
    assert.equal(got.heights[0], got.heights[1], `a row of headings that sort is ${got.heights[0]}px tall, and one of plain headings ${got.heights[1]}px`);
    assert.deepEqual(got.tops, [got.tops[0], got.tops[0], got.tops[0]], "the words of the three headings sit at different heights");
  });

  test("a caption starts where the words of the first column do", async () => {
    await desk.open("/tables");
    const got = await inPage(
      `<table class="table"><caption>Space by kind</caption><thead><tr><th scope="col">Kind</th></tr></thead><tbody><tr><td>Images</td></tr></tbody></table>`,
      `(() => { const left = (node) => { const range = document.createRange(); range.selectNodeContents(node); return Math.round(range.getBoundingClientRect().left * 100) / 100; }; return [left(host.querySelector("caption")), left(host.querySelector("th")), left(host.querySelector("td"))]; })()`,
    );
    assert.deepEqual(got, [got[1], got[1], got[1]]);
  });

  test("a chosen row is tinted, a row under the pointer is lit only where the table asks, and a chosen row keeps its tint there", async () => {
    await desk.open("/tables");
    const got = JSON.parse(
      await desk.run(`(async () => {
        const host = document.createElement("div");
        host.innerHTML = '<table class="table table-hover"><tbody><tr><td>one</td></tr><tr aria-selected="true"><td>two</td></tr></tbody></table><table class="table"><tbody><tr><td>three</td></tr></tbody></table>';
        document.querySelector("[data-page-main]").prepend(host);
        host.scrollIntoView({ block: "center", behavior: "instant" });
        const rows = [...host.querySelectorAll("tr")];
        window.__rows = rows;
        return JSON.stringify(rows.map((row) => { const box = row.getBoundingClientRect(); return { x: box.left + 20, y: box.top + box.height / 2, fill: getComputedStyle(row).backgroundColor }; }));
      })()`),
    );
    const fills = [];
    for (const row of got) {
      await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: row.x, y: row.y });
      await desk.sleep(80);
      fills.push(await desk.run(`getComputedStyle(window.__rows[${got.indexOf(row)}]).backgroundColor`));
    }
    await desk.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 2, y: 2 });
    await desk.run(`window.__rows[0].closest("div").remove()`);
    const clear = "rgba(0, 0, 0, 0)";
    assert.deepEqual([got[0].fill, got[2].fill], [clear, clear]);
    assert.notEqual(got[1].fill, clear, "a chosen row has no tint");
    assert.notEqual(fills[0], clear, "a row of a table-hover is not lit under the pointer");
    assert.notEqual(fills[0], got[1].fill, "a lit row looks chosen");
    assert.equal(fills[1], got[1].fill, "a chosen row lost its tint under the pointer");
    assert.equal(fills[2], clear, "a row of a plain table is lit under the pointer");
  });

  test("a row's link covers its own row and no other, whichever cell is pressed, and what else is in the row can still be pressed", async () => {
    await desk.open("/tables");
    const got = JSON.parse(
      await desk.run(`(() => {
        const host = document.createElement("div");
        const row = (name) => '<tr><td><input type="checkbox" class="checkbox" aria-label="' + name + '"></td><td><a class="row-link" href="#' + name + '">' + name + '</a></td><td>two</td><td>three</td><td><button type="button" class="btn btn-ghost btn-sm">More</button></td></tr>';
        host.innerHTML = '<div style="width:300px;overflow-x:auto"><table class="table table-hover" style="width:600px"><caption>Rows</caption><tbody>' + row("a") + row("b") + '</tbody></table></div><p>after</p>';
        document.querySelector("[data-page-main]").prepend(host);
        host.scrollIntoView({ block: "center", behavior: "instant" });
        const at = (x, y) => document.elementFromPoint(x, y);
        const middle = (element) => { const box = element.getBoundingClientRect(); return at(box.left + box.width / 2, box.top + box.height / 2); };
        const [first, second] = host.querySelectorAll("tr");
        const scroller = host.firstChild;
        const out = {
          cells: [first, second].map((row) => [...row.cells].slice(0, 3).map((cell) => { const box = cell.getBoundingClientRect(); return at(box.left + 2, box.top + 3).getAttribute("href"); })),
          box: middle(first.querySelector("input")).tagName,
          caption: (() => { const box = host.querySelector("caption").getBoundingClientRect(); return at(box.left + 20, box.top + box.height / 2).tagName; })(),
          after: middle(host.querySelector("p")).tagName,
          beside: at(scroller.getBoundingClientRect().right + 10, first.getBoundingClientRect().top + 5).closest("a.row-link") === null,
          grown: scroller.scrollWidth,
          page: document.documentElement.scrollWidth <= document.documentElement.clientWidth,
        };
        scroller.scrollLeft = 999;
        out.more = middle(first.querySelector("button")).tagName;
        const last = second.cells[4].getBoundingClientRect();
        out.last = at(last.left + 2, last.top + 3).getAttribute("href");
        host.remove();
        return JSON.stringify(out);
      })()`),
    );
    assert.deepEqual(got, { cells: [["#a", "#a", "#a"], ["#b", "#b", "#b"]], box: "INPUT", caption: "CAPTION", after: "P", beside: true, grown: 600, page: true, more: "BUTTON", last: "#b" });
  });

  test("a menu, a field and anything else that takes focus in a linked row stay above its link, and a link outside a table covers nothing", async () => {
    await desk.open("/tables");
    const got = JSON.parse(
      await desk.run(`(() => {
        const host = document.createElement("div");
        host.innerHTML = '<div style="width:300px;overflow-x:auto"><table class="table" style="width:6000px"><tbody><tr><td><a class="row-link" href="#a">a</a></td><td><textarea class="input"></textarea></td><td><span role="button">Role</span></td><td><span tabindex="0">Tab</span></td><td><button type="button" popovertarget="row-menu">Menu</button><div id="row-menu" popover tabindex="-1" style="inset:auto;top:0;left:0"><button type="button">Open</button></div></td><td style="width:4000px">wide</td></tr></tbody></table></div><p><a class="row-link" href="#loose">loose</a></p><p id="row-after">after</p>';
        document.querySelector("[data-page-main]").prepend(host);
        host.scrollIntoView({ block: "center", behavior: "instant" });
        const middle = (element) => { element.scrollIntoView({ block: "center", inline: "center", behavior: "instant" }); const box = element.getBoundingClientRect(); return document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2); };
        const own = ["textarea", "[role=button]", "[tabindex='0']", "[popovertarget]"].map((name) => { const element = host.querySelector(name); return middle(element) === element; });
        const wide = middle(host.querySelector("td:last-child")).getAttribute("href");
        const menu = host.querySelector("[popover]");
        menu.showPopover();
        const placed = getComputedStyle(menu).position;
        menu.hidePopover();
        const out = { own, wide, placed, after: middle(host.querySelector("#row-after")).id };
        host.remove();
        return JSON.stringify(out);
      })()`),
    );
    assert.deepEqual(got, { own: [true, true, true, true], wide: "#a", placed: "fixed", after: "row-after" });
  });

  test("focus in a table inside a row rings the row it is in and not the one around", async () => {
    await desk.open("/tables");
    await desk.key("Tab");
    const got = JSON.parse(
      await desk.run(`(() => {
        const host = document.createElement("div");
        host.innerHTML = '<table class="table"><tbody><tr id="row-out"><td><table class="table"><tbody><tr id="row-in"><td><a class="row-link" href="#a">a</a></td></tr></tbody></table></td></tr></tbody></table>';
        document.querySelector("[data-page-main]").prepend(host);
        host.querySelector("a").focus({ focusVisible: true });
        const out = ["row-out", "row-in"].map((id) => getComputedStyle(document.getElementById(id)).outlineStyle);
        host.remove();
        return JSON.stringify(out);
      })()`),
    );
    assert.deepEqual(got, ["none", "solid"]);
  });

  test("the focus ring of a row's link goes round the row", async () => {
    await desk.open("/tables");
    await desk.key("Tab");
    const got = JSON.parse(
      await desk.run(`(() => { const link = document.querySelector("[data-demo-preview] a.row-link"); link.focus({ focusVisible: true }); const row = getComputedStyle(link.closest("tr")); const own = getComputedStyle(link); return JSON.stringify([row.outlineStyle, row.outlineWidth, own.outlineStyle]); })()`),
    );
    assert.deepEqual(got, ["solid", "2px", "none"]);
  });

  test("pressing a heading sorts the demo's rows and says which way, by the keyboard", async () => {
    await desk.open("/tables");
    const read = () => desk.run(`(() => { const table = window.__table; return JSON.stringify({ sorts: [...table.querySelectorAll("th")].map((head) => head.getAttribute("aria-sort")), sizes: [...table.tBodies[0].rows].map((row) => parseFloat(row.cells[row.cells.length - 1].textContent)) }); })()`).then(JSON.parse);
    // The Sorting section's table: the one demo whose headings hold buttons.
    await desk.run(`(() => { window.__table = document.querySelector('section[aria-labelledby="sorting-name"] [data-demo-preview] table.table'); [...window.__table.querySelectorAll("th[aria-sort] > button")].at(-1).focus(); })()`);
    const before = await read();
    assert.equal(before.sorts.at(-1), "descending");
    assert.deepEqual(before.sizes, before.sizes.toSorted((a, b) => b - a), "the demo's rows do not start largest first");
    await desk.key("Enter");
    const up = await read();
    assert.equal(up.sorts.at(-1), "ascending");
    assert.deepEqual(up.sizes, before.sizes.toSorted((a, b) => a - b));
    assert.equal(await desk.run(`document.activeElement === [...window.__table.querySelectorAll("th[aria-sort] > button")].at(-1)`), true, "focus left the heading that was pressed");
    // Another column: it takes the mark, and the first goes back to both ways.
    await desk.run(`window.__table.querySelector("th[aria-sort] > button").click()`);
    const other = await read();
    assert.equal(other.sorts[0], "ascending");
    assert.equal(other.sorts.at(-1), "none");
  });

  test("checking a row's box chooses the row, and unchecking lets it go", async () => {
    await desk.open("/tables");
    const got = JSON.parse(
      await desk.run(`(() => {
        const table = [...document.querySelectorAll("[data-demo-preview] table.table")].find((found) => found.querySelector("tbody input[type=checkbox]"));
        const rows = [...table.tBodies[0].rows];
        const before = rows.map((row) => [row.getAttribute("aria-selected"), row.querySelector("input").checked]);
        const free = rows.find((row) => !row.querySelector("input").checked);
        free.querySelector("input").click();
        const chosen = [free.getAttribute("aria-selected"), getComputedStyle(free).backgroundColor];
        free.querySelector("input").click();
        return JSON.stringify({ before, chosen, after: [free.getAttribute("aria-selected"), getComputedStyle(free).backgroundColor], labelled: rows.every((row) => row.querySelector("input").getAttribute("aria-label")), inChoice: rows.every((row) => row.querySelector("label.choice > input")) });
      })()`),
    );
    for (const [selected, checked] of got.before) assert.equal(selected === "true", checked);
    assert.ok(got.before.some(([, checked]) => checked), "no row starts chosen");
    assert.equal(got.chosen[0], "true");
    assert.notEqual(got.chosen[1], "rgba(0, 0, 0, 0)");
    assert.deepEqual(got.after, ["false", "rgba(0, 0, 0, 0)"]);
    assert.equal(got.labelled, true, "a row's box has no name");
    assert.equal(got.inChoice, true);
  });

  test("on the narrowest phone no table of the page is cut off, and no number is parted from its unit", async () => {
    await desk.open("/tables", { width: 320, height: 640 });
    const got = JSON.parse(
      await desk.run(`JSON.stringify([...document.querySelectorAll("[data-demo-preview] table.table")].map((table) => {
        const preview = table.closest("[data-demo-preview]").getBoundingClientRect();
        const box = table.parentElement;
        const scrolls = /auto|scroll/.test(getComputedStyle(box).overflowX);
        const lines = (cell) => { const range = document.createRange(); range.selectNodeContents(cell); return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size; };
        return {
          name: table.caption?.textContent ?? table.querySelector("th:not(:empty)").textContent.trim(),
          fits: table.getBoundingClientRect().right <= preview.right - parseFloat(getComputedStyle(table.closest("[data-demo-preview]")).paddingRight) + 0.5,
          scrolls,
          // The keyboard gets into a box that scrolls through something in it that takes focus, or through the box.
          reached: !scrolls || box.scrollWidth <= box.clientWidth || box.tabIndex === 0 || Boolean(table.querySelector("button, input, a[href]")),
          parted: [...table.querySelectorAll("td.tabular-nums")].filter((cell) => lines(cell) > 1).length,
        };
      }))`),
    );
    assert.equal(got.length, 5);
    for (const table of got) {
      assert.ok(table.fits || table.scrolls, `the table that starts "${table.name}" is cut off by its panel`);
      assert.equal(table.reached, true, `the table that starts "${table.name}" scrolls where the keyboard cannot go`);
      assert.equal(table.parted, 0, `the table that starts "${table.name}" breaks ${table.parted} numbers from their units`);
    }
    const [wide, window] = JSON.parse(await desk.run("JSON.stringify([document.documentElement.scrollWidth, document.documentElement.clientWidth])"));
    assert.ok(wide <= window, `the page is ${wide}px wide in a ${window}px window`);
  });

  test("a wide table scrolls inside its box on a phone, the box takes focus, and the page stays still", async () => {
    await desk.open("/tables", { width: 390, height: 844 });
    const got = JSON.parse(
      await desk.run(`JSON.stringify((() => { const box = document.querySelector('[data-demo-preview] [role="region"][tabindex="0"]'); return { name: box.getAttribute("aria-label"), box: [box.scrollWidth, box.clientWidth], page: [document.documentElement.scrollWidth, document.documentElement.clientWidth], tab: box.tabIndex }; })())`),
    );
    assert.ok(got.name);
    assert.ok(got.box[0] > got.box[1], `the table is ${got.box[0]}px wide in a ${got.box[1]}px box and does not scroll`);
    assert.ok(got.page[0] <= got.page[1], `the page is ${got.page[0]}px wide in a ${got.page[1]}px window`);
    assert.equal(got.tab, 0);
  });
});

describe("alert, progress, meter and skeleton, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  /**
   * Puts markup at the top of the page, inside an island of a theme when one is named. Reads from it with an
   * expression given the host as `host` and `painted(...colors)`: colors laid one over another, as one pixel.
   */
  const inPage = (markup, expression, theme) =>
    desk
      .run(`(async () => {
        const host = document.createElement("div");
        ${theme ? `host.dataset.theme = ${JSON.stringify(theme)}; host.className = "bg-canvas";` : ""}
        host.style.cssText = "width:480px;padding:16px";
        host.innerHTML = ${JSON.stringify(markup)};
        document.querySelector("[data-page-main]").prepend(host);
        const painted = (...colors) => {
          const context = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d");
          for (const color of colors) { context.fillStyle = color; context.fillRect(0, 0, 1, 1); }
          return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
        };
        const canvas = getComputedStyle(${theme ? "host" : "document.body"}).backgroundColor;
        const out = await (${expression});
        host.remove();
        return JSON.stringify(out);
      })()`)
      .then(JSON.parse);

  /** A picture of the first element that matches, at twice its size, with nothing moving. */
  const pictureOf = async (selector) => {
    const box = JSON.parse(await desk.run(`(() => { const found = document.querySelector(${JSON.stringify(selector)}); found.scrollIntoView({ block: "center", behavior: "instant" }); const r = found.getBoundingClientRect(); return JSON.stringify({ x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height }); })()`));
    const { data } = await desk.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { ...box, scale: 2 } });
    return decode(Buffer.from(data, "base64"));
  };
  const near = (a, b, by = 6) => a.slice(0, 3).every((channel, at) => Math.abs(channel - b[at]) <= by);
  const TONES = ["", "tone-critical", "tone-warning", "tone-normal", "tone-accent", "tone-lychee", "tone-persimmon", "tone-durian", "tone-pandan", "tone-blueberry", "tone-mangosteen", "tone-dragonfruit"];

  test("an alert with an icon sets its words beside it, and a button under the words at their left edge", async () => {
    await desk.open("/feedback");
    const got = JSON.parse(
      await desk.run(`(() => {
        const alert = document.querySelector("[data-demo-preview] .alert.tone-critical");
        const [icon, words, button] = alert.children;
        const box = (found) => { const r = found.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom }; };
        const title = alert.querySelector(".alert-title");
        const line = (() => { const range = document.createRange(); range.selectNodeContents(title); return range.getBoundingClientRect(); })();
        return JSON.stringify({ kinds: [icon.className, button.tagName], icon: box(icon), words: box(words), button: box(button), line: { top: line.top, bottom: line.bottom }, role: alert.getAttribute("role") });
      })()`),
    );
    assert.match(got.kinds[0], /^icon-/);
    assert.equal(got.kinds[1], "BUTTON");
    assert.ok(got.icon.right < got.words.left, "the words do not sit beside the icon");
    assert.ok(Math.abs(got.button.left - got.words.left) < 0.5, `the button starts at ${got.button.left} and the words at ${got.words.left}`);
    assert.ok(got.button.top >= got.words.bottom, "the button is not under the words");
    // The icon sits on the middle of the title's line.
    assert.ok(Math.abs((got.icon.top + got.icon.bottom) / 2 - (got.line.top + got.line.bottom) / 2) < 1, "the icon is off the first line's middle");
    assert.equal(got.role, "alert");
  });

  test("an alert with no icon is one column, and a button first in an alert is no icon", async () => {
    await desk.open("/feedback");
    const got = await inPage(
      `<div class="alert"><p>One</p><p>Two</p></div><div class="alert"><button type="button" class="btn btn-soft btn-sm">First</button><p>Two</p></div><div class="alert"><span class="lexicon-entry">Word</span><p>Two</p></div>`,
      `[...host.querySelectorAll(".alert")].map((alert) => { const [first, second] = alert.children; return [getComputedStyle(alert).gridTemplateColumns.split(" ").length, second.getBoundingClientRect().left === first.getBoundingClientRect().left]; })`,
    );
    assert.deepEqual(got, [[1, true], [1, true], [1, true]]);
  });

  test("an alert's words and its title read on its fill, and its icon is 3:1 on it, in every tone, in dark and in a light island", async () => {
    await desk.open("/feedback");
    for (const theme of [undefined, "light"]) {
      const got = await inPage(
        TONES.map((tone) => `<div class="alert ${tone}"><span class="icon-info"></span><div><p class="alert-title">Title</p><p>Words and a <a href="#alert" class="link">link</a></p></div></div>`).join(""),
        `[...host.querySelectorAll(".alert")].map((alert) => { const fill = painted(canvas, getComputedStyle(alert).backgroundColor); const over = (found) => painted(canvas, getComputedStyle(alert).backgroundColor, getComputedStyle(found).color); return { fill, words: over(alert.querySelector("p:not(.alert-title)")), title: over(alert.querySelector(".alert-title")), link: over(alert.querySelector(".link")), icon: over(alert.firstElementChild) }; })`,
        theme,
      );
      got.forEach((alert, at) => {
        const name = `${TONES[at] || "neutral"} in ${theme ?? "dark"}`;
        for (const part of ["words", "title", "link"]) assert.ok(contrast(alert.fill, alert[part]) >= 4.5, `${name}: its ${part} are ${contrast(alert.fill, alert[part]).toFixed(2)}:1`);
        assert.ok(contrast(alert.fill, alert.icon) >= 3, `${name}: its icon is ${contrast(alert.fill, alert.icon).toFixed(2)}:1`);
      });
    }
  });

  test("a button inside an alert still reads on its own fill over the alert's, in dark and in a light island", async () => {
    await desk.open("/feedback");
    const pairs = [["tone-critical", "btn-soft-danger"], ["tone-critical", "btn-outline"], ["tone-warning", "btn-soft"], ["tone-warning", "btn-outline"], ["tone-normal", "btn-ghost"], ["", "btn-soft"], ["", "btn-outline"], ["tone-accent", "btn-soft"]];
    for (const theme of [undefined, "light"]) {
      const got = await inPage(
        pairs.map(([tone, button]) => `<div class="alert ${tone}"><p>Words</p><button type="button" class="btn ${button} btn-sm">Try again</button></div>`).join(""),
        `[...host.querySelectorAll(".alert")].map((alert) => { const button = alert.querySelector("button"); const [under, own] = [getComputedStyle(alert).backgroundColor, getComputedStyle(button).backgroundColor]; return [painted(canvas, under, own), painted(canvas, under, own, getComputedStyle(button).color)]; })`,
        theme,
      );
      got.forEach(([fill, words], at) => assert.ok(contrast(fill, words) >= 4.5, `${pairs[at][1]} in an alert ${pairs[at][0] || "with no tone"}, ${theme ?? "dark"}: ${contrast(fill, words).toFixed(2)}:1`));
    }
  });

  test("a progress at 40 of 100 fills two fifths of its track, in the accent, and a toned one in its tone's ink", async () => {
    await desk.open("/feedback");
    await desk.send("Emulation.setEmulatedMedia", { media: "", features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    try {
      await desk.run(`(() => { const host = document.createElement("div"); host.id = "bar-probe"; host.style.cssText = "width:400px;padding:16px;display:flex;flex-direction:column;gap:12px"; host.innerHTML = '<progress class="progress" value="40" max="100" aria-label="a"></progress><progress class="progress tone-pandan" value="75" max="100" aria-label="b"></progress><span data-accent class="text-accent"></span><span class="tone-pandan"><span data-ink style="color:var(--tone-ink)"></span></span>'; document.querySelector("[data-page-main]").prepend(host); })()`);
      const colors = JSON.parse(await desk.run(`JSON.stringify((() => { const read = (found) => { const c = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d"); c.fillStyle = getComputedStyle(found).color; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3); }; return { accent: read(document.querySelector("#bar-probe [data-accent]")), ink: read(document.querySelector("#bar-probe [data-ink]")), heights: [...document.querySelectorAll("#bar-probe progress")].map((bar) => bar.getBoundingClientRect().height) }; })())`));
      assert.deepEqual(colors.heights, [6, 6]);
      const filled = (picture, color) => { const y = Math.floor(picture.height / 2); let count = 0; for (let x = 0; x < picture.width; x++) if (near(picture.at(x, y), color)) count += 1; return count / picture.width; };
      const plain = await pictureOf("#bar-probe progress:nth-of-type(1)");
      assert.ok(Math.abs(filled(plain, colors.accent) - 0.4) < 0.02, `a bar at 40 of 100 is filled ${(filled(plain, colors.accent) * 100).toFixed(1)}% in the accent`);
      const toned = await pictureOf("#bar-probe progress:nth-of-type(2)");
      assert.ok(Math.abs(filled(toned, colors.ink) - 0.75) < 0.02, `a pandan bar at 75 of 100 is filled ${(filled(toned, colors.ink) * 100).toFixed(1)}% in its ink`);
    } finally {
      await desk.send("Emulation.setEmulatedMedia", { media: "", features: [] });
      await desk.run(`document.getElementById("bar-probe")?.remove()`);
    }
  });

  test("a bar made taller by a utility is filled to its whole height, a progress and a meter alike", async () => {
    await desk.open("/feedback");
    try {
      await desk.run(`(() => { const host = document.createElement("div"); host.id = "tall-probe"; host.style.cssText = "width:400px;padding:16px;display:flex;flex-direction:column;gap:12px"; host.innerHTML = '<progress class="progress h-3" value="60" max="100" aria-label="a"></progress><meter class="meter h-3" min="0" max="100" value="60" aria-label="b"></meter><span data-accent class="text-accent"></span>'; document.querySelector("[data-page-main]").prepend(host); })()`);
      const accent = JSON.parse(await desk.run(`JSON.stringify((() => { const c = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d"); c.fillStyle = getComputedStyle(document.querySelector("#tall-probe [data-accent]")).color; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3); })())`));
      for (const tag of ["progress", "meter"]) {
        const picture = await pictureOf(`#tall-probe ${tag}`);
        assert.equal(picture.height, 24, `a ${tag} with h-3 is ${picture.height / 2}px tall`);
        // A column a third of the way along, well inside the filled part and clear of its round ends.
        const x = Math.floor(picture.width / 3);
        let rows = 0;
        for (let y = 0; y < picture.height; y++) if (near(picture.at(x, y), accent)) rows += 1;
        assert.ok(rows >= 23, `a ${tag} 12px tall is filled ${rows / 2}px of the way down`);
      }
    } finally {
      await desk.run(`document.getElementById("tall-probe")?.remove()`);
    }
  });

  test("a meter that judges its value is drawn in the color of what it finds, and one that does not in the accent", async () => {
    await desk.open("/feedback");
    try {
      await desk.run(`(() => { const host = document.createElement("div"); host.id = "meter-probe"; host.style.cssText = "width:400px;padding:16px;display:flex;flex-direction:column;gap:12px"; const judged = (value) => '<meter class="meter" min="0" max="995" low="700" high="900" optimum="0" value="' + value + '" aria-label="m"></meter>'; host.innerHTML = judged(400) + judged(800) + judged(983) + '<meter class="meter" min="0" max="995" value="640" aria-label="share"></meter>' + ["status-normal", "status-warning", "status-critical", "accent"].map((role) => '<span data-role style="color:var(--role-' + role + ')"></span>').join(""); document.querySelector("[data-page-main]").prepend(host); })()`);
      const roles = JSON.parse(await desk.run(`JSON.stringify([...document.querySelectorAll("#meter-probe [data-role]")].map((found) => { const c = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d"); c.fillStyle = getComputedStyle(found).color; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3); }))`));
      const shares = [400 / 995, 800 / 995, 983 / 995, 640 / 995];
      for (const [at, name] of ["fine", "filling", "almost full", "a plain share"].entries()) {
        const picture = await pictureOf(`#meter-probe meter:nth-of-type(${at + 1})`);
        assert.equal(picture.height, 12, `a meter is ${picture.height / 2}px tall`);
        const y = Math.floor(picture.height / 2);
        let count = 0;
        for (let x = 0; x < picture.width; x++) if (near(picture.at(x, y), roles[at])) count += 1;
        assert.ok(Math.abs(count / picture.width - shares[at]) < 0.02, `${name}: ${((count / picture.width) * 100).toFixed(1)}% of the track is in its color, and ${(shares[at] * 100).toFixed(1)}% was meant`);
        // And the fill is as tall as the track: Chrome sets a meter's bar in the middle half of it unless told not to.
        let rows = 0;
        for (let row = 0; row < picture.height; row++) if (near(picture.at(Math.floor(picture.width / 10), row), roles[at])) rows += 1;
        assert.ok(rows >= 11, `${name}: the fill is ${rows / 2}px tall in a 6px track`);
      }
    } finally {
      await desk.run(`document.getElementById("meter-probe")?.remove()`);
    }
  });

  test("a skeleton takes its size from utilities, and is hidden from a screen reader on the page", async () => {
    await desk.open("/feedback");
    const got = JSON.parse(
      await desk.run(`JSON.stringify((() => { const first = document.querySelector("[data-demo-preview] .skeleton"); const box = first.getBoundingClientRect(); const all = [...document.querySelectorAll("[data-demo-preview] .skeleton")]; return { height: box.height, share: box.width / first.parentElement.getBoundingClientRect().width, hidden: all.every((found) => found.getAttribute("aria-hidden") === "true"), busy: Boolean(first.closest('[aria-busy="true"]')), fill: getComputedStyle(first).backgroundColor }; })())`),
    );
    assert.equal(got.height, 12);
    assert.ok(Math.abs(got.share - 2 / 3) < 0.01, `the first line is ${(got.share * 100).toFixed(1)}% of its box`);
    assert.equal(got.hidden, true);
    assert.equal(got.busy, true);
    assert.notEqual(got.fill, "rgba(0, 0, 0, 0)");
  });
});

describe("the sheet and what newer browsers add, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  const reduced = (on) => desk.send("Emulation.setEmulatedMedia", { media: "", features: on ? [{ name: "prefers-reduced-motion", value: "reduce" }] : [] });
  const still = (expression) => desk.until(`(${expression}).getAnimations({ subtree: true }).length === 0`);
  /** The edges of a box against the window. */
  const BOX = `((found) => { const r = found.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; })`;

  test("a sheet opens at the foot of a phone's window, as wide as it, and Escape closes it and gives focus back", async () => {
    await desk.open("/overlays", { width: 390, height: 844 });
    await desk.run(`document.querySelector('[data-demo-preview] button[onclick*="share"]').focus()`);
    await desk.key("Enter");
    await desk.until(`document.getElementById("share").open`);
    await still(`document.getElementById("share")`);
    const got = JSON.parse(await desk.run(`JSON.stringify((() => { const sheet = document.getElementById("share"); const style = getComputedStyle(sheet); return { box: ${BOX}(sheet), window: [document.documentElement.getBoundingClientRect().width, innerHeight], corners: [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomLeftRadius, style.borderBottomRightRadius], modal: sheet.matches(":modal"), inside: sheet.contains(document.activeElement) }; })())`));
    assert.deepEqual([got.box.left, got.box.width], [0, got.window[0]]);
    assert.ok(Math.abs(got.box.bottom - got.window[1]) < 0.5, `the sheet ends at ${got.box.bottom} in a window ${got.window[1]} tall`);
    assert.deepEqual(got.corners, ["22px", "22px", "0px", "0px"]);
    assert.equal(got.modal, true);
    assert.equal(got.inside, true, "focus did not move into the sheet");
    await desk.key("Escape");
    await desk.until(`!document.getElementById("share").open`);
    assert.equal(await desk.run(`document.activeElement === document.querySelector('[data-demo-preview] button[onclick*="share"]')`), true, "focus did not go back to the button");
  });

  test("a sheet that holds more than the window stops short of the window's top, and scrolls", async () => {
    await desk.open("/overlays", { width: 390, height: 844 });
    await reduced(true);
    try {
      const got = JSON.parse(
        await desk.run(`(() => { const sheet = document.createElement("dialog"); sheet.className = "sheet"; sheet.setAttribute("aria-label", "Probe"); sheet.innerHTML = '<div style="height:2000px">Tall</div>'; document.body.append(sheet); sheet.showModal(); const out = { box: ${BOX}(sheet), scrolls: sheet.scrollHeight > sheet.clientHeight, overflow: getComputedStyle(sheet).overflowY }; sheet.close(); sheet.remove(); return JSON.stringify(out); })()`),
      );
      assert.ok(got.box.top >= 31.5, `a tall sheet starts ${got.box.top}px from the window's top`);
      assert.ok(Math.abs(got.box.bottom - 844) < 0.5);
      assert.equal(got.scrolls, true);
      assert.equal(got.overflow, "auto");
    } finally {
      await reduced(false);
    }
  });

  /** The mark under a list's chosen tab: where it is drawn, and its edges against the chosen tab's. */
  const MARK = `((list) => {
    const chosen = list.querySelector('[aria-selected="true"], [aria-current]:not([aria-current="false"])');
    const tab = chosen.getBoundingClientRect();
    const box = list.getBoundingClientRect();
    const own = getComputedStyle(chosen, "::after");
    if (own.content !== "none") return { on: "tab", left: tab.left, right: tab.right, tab: [tab.left, tab.right] };
    const slid = getComputedStyle(list, "::after");
    return { on: slid.content === "none" ? "nothing" : "list", left: box.left + list.clientLeft + parseFloat(slid.left), right: box.right - list.clientLeft - parseFloat(slid.right), tab: [tab.left, tab.right], thick: slid.borderBottomWidth };
  })`;
  const LIST = `document.querySelector('[data-page-main] [data-demo-preview] [role="tablist"]')`;

  test("where a browser can tie one thing to another, the list draws the chosen tab's mark, and it slides to the next tab chosen", async () => {
    await desk.open("/navigation");
    assert.equal(await desk.run(`CSS.supports("anchor-scope: --a")`), true, "this Chrome can't anchor: the test proves nothing here");
    const first = JSON.parse(await desk.run(`JSON.stringify(${MARK}(${LIST}))`));
    assert.equal(first.on, "list");
    assert.equal(first.thick, "2px");
    assert.ok(Math.abs(first.left - first.tab[0]) < 0.5 && Math.abs(first.right - first.tab[1]) < 0.5, `the mark runs ${first.left} to ${first.right} under a tab at ${first.tab}`);
    // Choose the third tab, as a script would. Part-way there the mark is between the two.
    const moving = JSON.parse(
      await desk.run(`(async () => { const list = ${LIST}; const tabs = [...list.querySelectorAll('[role="tab"]')]; tabs[0].setAttribute("aria-selected", "false"); tabs[2].setAttribute("aria-selected", "true"); await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))); const running = list.getAnimations({ subtree: true }).filter((animation) => animation.effect.pseudoElement === "::after").map((animation) => animation.transitionProperty); await new Promise((done) => setTimeout(done, 90)); return JSON.stringify({ running, mid: ${MARK}(list) }); })()`),
    );
    assert.deepEqual(moving.running.toSorted(), ["left", "right"]);
    assert.ok(moving.mid.left > first.left + 1 && moving.mid.left < moving.mid.tab[0] - 1, `90ms in, the mark starts at ${moving.mid.left}, between ${first.left} and ${moving.mid.tab[0]}`);
    await still(LIST);
    const rest = JSON.parse(await desk.run(`JSON.stringify(${MARK}(${LIST}))`));
    assert.ok(Math.abs(rest.left - rest.tab[0]) < 0.5 && Math.abs(rest.right - rest.tab[1]) < 0.5, `at rest the mark runs ${rest.left} to ${rest.right} under a tab at ${rest.tab}`);
    assert.notEqual(rest.tab[0], first.tab[0]);
  });

  test("for someone who asked for less motion the tab draws its own mark, which moves at once", async () => {
    await reduced(true);
    try {
      await desk.open("/navigation");
      const got = JSON.parse(await desk.run(`(() => { const list = ${LIST}; const before = ${MARK}(list); const tabs = [...list.querySelectorAll('[role="tab"]')]; tabs[0].setAttribute("aria-selected", "false"); tabs[2].setAttribute("aria-selected", "true"); const after = ${MARK}(list); return JSON.stringify({ before, after, running: list.getAnimations({ subtree: true }).length, listMark: getComputedStyle(list, "::after").content }); })()`));
      assert.equal(got.before.on, "tab");
      assert.equal(got.after.on, "tab");
      assert.equal(got.listMark, "none");
      assert.notEqual(got.after.left, got.before.left);
      // Only the tab's own color eases, which is a fade.
      assert.equal(got.running <= 2, true);
    } finally {
      await reduced(false);
    }
  });

  test("a segmented control draws its raised part itself, over the pressed item, and it slides to the next item pressed", async () => {
    await desk.open("/forms");
    const CONTROL = `document.querySelector('[data-page-main] [data-demo-preview] .segmented')`;
    const RAISED = `((control) => { const part = getComputedStyle(control, "::before"); const box = control.getBoundingClientRect(); const pressed = control.querySelector('[aria-pressed="true"]'); const item = pressed.getBoundingClientRect(); return { content: part.content, part: [box.left + control.clientLeft + parseFloat(part.left), box.top + control.clientTop + parseFloat(part.top), box.right - control.clientLeft - parseFloat(part.right), box.bottom - control.clientTop - parseFloat(part.bottom)].map((n) => Math.round(n * 10) / 10), item: [item.left, item.top, item.right, item.bottom].map((n) => Math.round(n * 10) / 10), own: [getComputedStyle(pressed).backgroundColor, getComputedStyle(pressed).boxShadow], fill: part.backgroundColor, radius: part.borderTopLeftRadius, itemRadius: getComputedStyle(pressed).borderTopLeftRadius }; })`;
    const first = JSON.parse(await desk.run(`JSON.stringify(${RAISED}(${CONTROL}))`));
    assert.equal(first.content, '""');
    assert.deepEqual(first.part, first.item, "the raised part is not over the pressed item");
    assert.deepEqual(first.own, ["rgba(0, 0, 0, 0)", "none"], "the pressed item still draws a raised look of its own under the sliding one");
    assert.notEqual(first.fill, "rgba(0, 0, 0, 0)");
    assert.equal(first.radius, first.itemRadius);
    // Press another item with the pointer, as a person would. The page's own script moves the attribute.
    await desk.click(`[data-page-main] [data-demo-preview] .segmented .segmented-item[aria-pressed="false"]`);
    const running = JSON.parse(await desk.run(`JSON.stringify(${CONTROL}.getAnimations({ subtree: true }).filter((animation) => animation.effect.pseudoElement === "::before").map((animation) => animation.transitionProperty).toSorted())`));
    assert.ok(running.includes("left") && running.includes("right"), `the raised part moved at once: ${running.join(", ") || "nothing runs"}`);
    await still(CONTROL);
    const rest = JSON.parse(await desk.run(`JSON.stringify(${RAISED}(${CONTROL}))`));
    assert.deepEqual(rest.part, rest.item);
    assert.notDeepEqual(rest.item, first.item);
  });

  test("a popover opened by its button sits 4px under it from its left edge, and flips above it at the foot of the window", async () => {
    await desk.open("/overlays");
    assert.equal(await desk.run(`CSS.supports("position-area: block-end")`), true, "this Chrome can't place a popover: the test proves nothing here");
    try {
      await desk.run(`(() => { const host = document.createElement("div"); host.id = "pop-probe"; host.innerHTML = '<button type="button" id="pop-high" class="btn btn-soft" popovertarget="pop-a" style="position:fixed;top:120px;left:200px;z-index:99">File</button><div id="pop-a" popover class="popover w-64" role="menu" aria-label="File"><button type="button" class="menu-item" role="menuitem">Rename</button><button type="button" class="menu-item" role="menuitem">Duplicate</button></div><button type="button" id="pop-low" class="btn btn-soft" popovertarget="pop-b" style="position:fixed;bottom:12px;right:12px;z-index:99">More</button><div id="pop-b" popover class="popover w-64" role="menu" aria-label="More"><button type="button" class="menu-item" role="menuitem">Rename</button><button type="button" class="menu-item" role="menuitem">Duplicate</button></div>'; document.body.append(host); })()`);
      await desk.click("#pop-high");
      await desk.until(`document.getElementById("pop-a").matches(":popover-open")`);
      const high = JSON.parse(await desk.run(`JSON.stringify({ button: ${BOX}(document.getElementById("pop-high")), menu: ${BOX}(document.getElementById("pop-a")) })`));
      assert.ok(Math.abs(high.menu.top - (high.button.bottom + 4)) < 0.6, `the menu starts at ${high.menu.top} under a button that ends at ${high.button.bottom}`);
      assert.ok(Math.abs(high.menu.left - high.button.left) < 0.6, `the menu starts at ${high.menu.left} across, and its button at ${high.button.left}`);
      assert.equal(high.menu.width, 256);
      await desk.key("Escape");
      await desk.click("#pop-low");
      await desk.until(`document.getElementById("pop-b").matches(":popover-open")`);
      const low = JSON.parse(await desk.run(`JSON.stringify({ button: ${BOX}(document.getElementById("pop-low")), menu: ${BOX}(document.getElementById("pop-b")), window: [innerWidth, innerHeight] })`));
      assert.ok(Math.abs(low.menu.bottom - (low.button.top - 4)) < 0.6, `at the foot of the window the menu ends at ${low.menu.bottom} over a button that starts at ${low.button.top}`);
      assert.ok(low.menu.right <= low.window[0] + 0.5 && low.menu.left >= 0, `the menu runs ${low.menu.left} to ${low.menu.right} in a window ${low.window[0]} wide`);
      await desk.key("Escape");
    } finally {
      await desk.run(`document.getElementById("pop-probe")?.remove()`);
    }
  });

  test("a disclosure eases open where a browser can size to auto, and opens at once for someone who asked for less motion", async () => {
    await desk.open("/navigation");
    assert.equal(await desk.run(`CSS.supports("interpolate-size: allow-keywords")`), true, "this Chrome can't size to auto: the test proves nothing here");
    // Chrome lists no animation for the part that eases, so its height is read as it goes: three frames in, and at rest.
    const OPEN = `(async () => { const details = [...document.querySelectorAll("[data-page-main] details.disclosure")].find((found) => !found.open); const frame = () => new Promise((done) => requestAnimationFrame(done)); const tall = () => details.getBoundingClientRect().height; const closed = tall(); details.querySelector("summary").click(); await frame(); await frame(); await frame(); const early = tall(); await new Promise((done) => setTimeout(done, 450)); return JSON.stringify({ closed, early, rest: tall(), open: details.open }); })()`;
    const eased = JSON.parse(await desk.run(OPEN));
    assert.equal(eased.open, true);
    assert.ok(eased.rest > eased.closed + 20, `an open disclosure is ${eased.rest}px tall, and a closed one ${eased.closed}px`);
    assert.ok(eased.early > eased.closed && eased.early < eased.rest - 1, `three frames in a disclosure is ${eased.early}px tall, on its way from ${eased.closed} to ${eased.rest}`);
    await reduced(true);
    try {
      await desk.open("/navigation");
      const still = JSON.parse(await desk.run(OPEN));
      assert.equal(still.open, true);
      assert.equal(still.early, still.rest, `for reduced motion a disclosure is ${still.early}px tall three frames in, and ${still.rest}px at rest`);
    } finally {
      await reduced(false);
    }
  });
});

describe("toast and command palette, in a browser", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  const reduced = (on) => desk.send("Emulation.setEmulatedMedia", { media: "", features: on ? [{ name: "prefers-reduced-motion", value: "reduce" }] : [] });
  const TOASTER = (toasts) => `<div class="toaster" id="toaster-probe" role="region" aria-label="Probe">${toasts}</div>`;
  const put = (markup) => desk.run(`(() => { document.getElementById("toaster-probe")?.remove(); const host = document.createElement("div"); host.innerHTML = ${JSON.stringify(markup)}; document.body.append(host.firstElementChild); })()`);
  const clear = () => desk.run(`document.getElementById("toaster-probe")?.remove()`);

  test("a toast is the floating surface, whole, in every tone, and only its icon takes the tone", async () => {
    await desk.open("/feedback");
    await reduced(true);
    try {
      // Seven different fruits: the four meanings are lychee, durian, pandan and persimmon under other names.
      const tones = ["", "tone-critical", "tone-warning", "tone-normal", "tone-accent", "tone-blueberry", "tone-dragonfruit"];
      for (const theme of ["dark", "light"]) {
        await put(`<div id="toaster-probe" data-theme="${theme}" class="bg-canvas">${tones.map((tone) => `<div class="toast ${tone}" role="status"><span class="icon-info"></span><p>Words</p><button type="button" class="btn btn-ghost btn-sm">Undo</button></div>`).join("")}<span data-floating style="background-color:var(--role-surface-floating)"></span></div>`);
        const got = JSON.parse(
          await desk.run(`JSON.stringify((() => { const host = document.getElementById("toaster-probe"); const rgb = (color) => { const c = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d"); c.fillStyle = color; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data]; }; return { floating: rgb(getComputedStyle(host.querySelector("[data-floating]")).backgroundColor), toasts: [...host.querySelectorAll(".toast")].map((toast) => ({ fill: rgb(getComputedStyle(toast).backgroundColor), words: rgb(getComputedStyle(toast.querySelector("p")).color), icon: rgb(getComputedStyle(toast.firstElementChild).color), action: rgb(getComputedStyle(toast.querySelector("button")).color) })) }; })())`),
        );
        const icons = new Set();
        got.toasts.forEach((toast, at) => {
          const name = `${tones[at] || "no tone"}, ${theme}`;
          assert.deepEqual(toast.fill, got.floating, `${name}: a toast's fill is not the floating surface`);
          assert.equal(toast.fill[3], 255, `${name}: the page shows through a toast`);
          assert.deepEqual(toast.words, got.toasts[0].words, `${name}: a toast's words took the tone`);
          assert.ok(contrast(toast.fill, toast.words) >= 4.5, `${name}: words ${contrast(toast.fill, toast.words).toFixed(2)}:1`);
          assert.ok(contrast(toast.fill, toast.icon) >= 3, `${name}: icon ${contrast(toast.fill, toast.icon).toFixed(2)}:1`);
          assert.ok(contrast(toast.fill, toast.action) >= 4.5, `${name}: action ${contrast(toast.fill, toast.action).toFixed(2)}:1`);
          icons.add(toast.icon.join(","));
        });
        assert.equal(icons.size, tones.length, "two tones gave an icon the same color");
      }
    } finally {
      await clear();
      await reduced(false);
    }
  });

  test("the corner is the bottom right of a wide window, and its toasts end at its right edge", async () => {
    await desk.open("/feedback", { width: 1280, height: 800 });
    await reduced(true);
    try {
      await put(TOASTER(`<div class="toast" role="status"><p>Saved</p></div><div class="toast" role="status"><span class="icon-trash"></span><p>Message deleted</p><button type="button" class="btn btn-ghost btn-sm">Undo</button></div>`));
      const got = JSON.parse(
        await desk.run(`JSON.stringify((() => { const corner = document.getElementById("toaster-probe"); const box = (found) => { const r = found.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; }; const toasts = [...corner.children].map(box); const [first, second] = [...corner.children]; const between = { x: toasts[0].left - 30, y: (toasts[0].bottom + toasts[1].top) / 2 }; return { corner: box(corner), toasts, window: [innerWidth, innerHeight], position: getComputedStyle(corner).position, layer: [getComputedStyle(corner).zIndex, getComputedStyle(document.documentElement).getPropertyValue("--z-toast").trim()], pads: [getComputedStyle(first).paddingRight, getComputedStyle(second).paddingRight, getComputedStyle(first).paddingLeft], gap: toasts[1].top - toasts[0].bottom, through: document.elementFromPoint(toasts[1].left + 40, toasts[1].top - 4) !== corner && !corner.contains(document.elementFromPoint(toasts[1].left + 40, toasts[1].top - 4)), lands: second.contains(document.elementFromPoint(toasts[1].left + 20, toasts[1].top + 20)) }; })())`),
      );
      assert.equal(got.position, "fixed");
      // The layer for toasts, above a popover and under a tooltip.
      assert.equal(got.layer[0], got.layer[1]);
      assert.ok(Number(got.layer[0]) > 0);
      assert.ok(Math.abs(got.corner.right - (got.window[0] - 16)) < 0.5 && Math.abs(got.corner.bottom - (got.window[1] - 16)) < 0.5, `the corner ends at ${got.corner.right}, ${got.corner.bottom} in a window ${got.window}`);
      assert.equal(got.corner.width, 384);
      for (const toast of got.toasts) {
        assert.ok(Math.abs(toast.right - got.corner.right) < 0.5, "a toast does not end at the corner's right edge");
        assert.ok(toast.width < 384, "a short toast is as wide as the corner");
        // With a button in it or without one.
        assert.equal(toast.height, 44);
      }
      assert.equal(got.gap, 8);
      // With no action a toast's right edge is as far from its words as its left. With one it is close to the button.
      assert.deepEqual(got.pads, ["12px", "6px", "12px"]);
      assert.equal(got.through, true, "a press between two toasts lands on the corner, and not on the page");
      assert.equal(got.lands, true, "a press on a toast does not land on it");
    } finally {
      await clear();
      await reduced(false);
    }
  });

  test("on a phone the corner is the foot of the window, 16px in from each side, and a toast fills it", async () => {
    await desk.open("/feedback", { width: 390, height: 844 });
    await reduced(true);
    try {
      await put(TOASTER(`<div class="toast" role="status"><p>Saved</p></div>`));
      const got = JSON.parse(await desk.run(`JSON.stringify((() => { const corner = document.getElementById("toaster-probe"); const a = corner.getBoundingClientRect(); const b = corner.firstElementChild.getBoundingClientRect(); return { corner: [a.left, a.right], toast: [b.left, b.right], page: [document.documentElement.scrollWidth, document.documentElement.clientWidth] }; })())`));
      assert.deepEqual(got.corner, [16, 374]);
      assert.deepEqual(got.toast, [16, 374]);
      assert.ok(got.page[0] <= got.page[1]);
    } finally {
      await clear();
      await reduced(false);
    }
  });

  test("a toast rises in and leaves nothing behind, and sinks out and stays out once it is told to leave", async () => {
    await desk.open("/feedback");
    try {
      await put(TOASTER(`<div class="toast" role="status"><p>Saved</p></div>`));
      const entering = JSON.parse(await desk.run(`JSON.stringify(document.querySelector("#toaster-probe .toast").getAnimations().map((animation) => [animation.animationName, animation.effect.getComputedTiming().fill, animation.effect.getComputedTiming().duration]))`));
      assert.deepEqual(entering, [["bruhs-in", "backwards", 250]]);
      await desk.until(`document.querySelector("#toaster-probe .toast").getAnimations().length === 0`);
      const rest = JSON.parse(await desk.run(`JSON.stringify((() => { const style = getComputedStyle(document.querySelector("#toaster-probe .toast")); return [style.opacity, style.translate, style.scale]; })())`));
      assert.deepEqual(rest, ["1", "none", "none"], "the entrance is still in effect after it has ended");
      const leaving = JSON.parse(await desk.run(`(async () => { const toast = document.querySelector("#toaster-probe .toast"); toast.setAttribute("data-leaving", ""); const found = toast.getAnimations().map((animation) => [animation.animationName, animation.effect.getComputedTiming().fill, animation.effect.getComputedTiming().duration]); await Promise.all(toast.getAnimations().map((animation) => animation.finished)); return JSON.stringify({ found, after: getComputedStyle(toast).opacity }); })()`));
      assert.deepEqual(leaving.found, [["bruhs-out", "both", 150]]);
      assert.equal(leaving.after, "0", "a toast that has left is on show again");
    } finally {
      await clear();
    }
  });

  test("for someone who asked for less motion a toast is there at once, and gone at once", async () => {
    await reduced(true);
    try {
      await desk.open("/feedback");
      await put(TOASTER(`<div class="toast" role="status"><p>Saved</p></div>`));
      const got = JSON.parse(await desk.run(`JSON.stringify((() => { const toast = document.querySelector("#toaster-probe .toast"); const before = toast.getAnimations().length; toast.setAttribute("data-leaving", ""); return [before, toast.getAnimations().length]; })())`));
      assert.deepEqual(got, [0, 0]);
    } finally {
      await clear();
      await reduced(false);
    }
  });

  /** The Overlays page's palette, opened by its button, once it has come to rest. */
  const openPalette = async () => {
    await desk.run(`document.querySelector('[data-demo-preview] button[onclick*="commands"]').focus()`);
    await desk.key("Enter");
    await desk.until(`document.getElementById("commands").open && document.getElementById("commands").getAnimations().length === 0`);
  };
  const PALETTE = `JSON.stringify((() => { const palette = document.getElementById("commands"); const box = (found) => { const r = found.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height, bottom: r.bottom }; }; const rows = [...palette.querySelectorAll(".palette-list .menu-item")]; const keys = palette.querySelector(".palette-keys"); const list = palette.querySelector(".palette-list"); return { palette: box(palette), window: [document.documentElement.getBoundingClientRect().width, innerHeight], field: box(palette.querySelector(".palette-field")).height, rows: [...new Set(rows.map((row) => row.getBoundingClientRect().height))], keys: getComputedStyle(keys).display, status: getComputedStyle(palette.querySelector(".palette-status")).display, list: [list.scrollHeight, list.clientHeight], focus: document.activeElement === palette.querySelector("input"), marked: rows.filter((row) => row.getAttribute("aria-selected") === "true").map((row) => getComputedStyle(row).backgroundColor), plain: getComputedStyle(rows.find((row) => row.getAttribute("aria-selected") !== "true")).backgroundColor, starts: [".palette-field", ".palette-heading", ".menu-item", ".palette-keys"].map((part) => { const found = palette.querySelector(part); return found.getBoundingClientRect().left + parseFloat(getComputedStyle(found).paddingLeft) - palette.getBoundingClientRect().left; }), close: palette.querySelector(".palette-field button").getBoundingClientRect().height, padding: getComputedStyle(palette).padding, input: getComputedStyle(palette.querySelector("input")).fontSize }; })())`;

  test("an open palette is a column near the top of the window: a field 52px tall, rows 40px, and the keys that work in it", async () => {
    await desk.open("/overlays", { width: 1280, height: 900 });
    await openPalette();
    const got = JSON.parse(await desk.run(PALETTE));
    assert.equal(got.palette.width, 640);
    assert.equal(got.palette.top, 96);
    assert.ok(Math.abs(got.palette.left - (got.window[0] - 640) / 2) < 0.6, "the palette is not in the middle of the window");
    assert.equal(got.field, 52);
    assert.deepEqual(got.rows, [40]);
    // The field's icon, a heading's words, a row's and the first key all start 20px in.
    assert.deepEqual(got.starts, [20, 20, 20, 20]);
    assert.equal(got.close, 32, "the close button is not as tall as a small button");
    assert.equal(got.padding, "0px");
    assert.equal(got.input, "16px");
    assert.equal(got.keys, "flex");
    // Its status line holds no words, so it takes no room.
    assert.equal(got.status, "none");
    assert.equal(got.focus, true, "focus is not in the palette's field");
    // The row the keys are on is tinted, and no other.
    assert.equal(got.marked.length, 1);
    assert.notEqual(got.marked[0], got.plain);
    await desk.key("Escape");
    await desk.until(`!document.getElementById("commands").open`);
  });

  test("a palette with more rows than fit is 34rem tall at most, and its list scrolls inside it", async () => {
    await desk.open("/overlays", { width: 1280, height: 900 });
    await desk.run(`(() => { const list = document.querySelector("#commands .palette-list"); for (let n = 0; n < 24; n++) { const row = list.querySelector(".menu-item:last-child").cloneNode(true); row.id = "more-" + n; row.setAttribute("aria-selected", "false"); list.append(row); } })()`);
    await openPalette();
    const got = JSON.parse(await desk.run(PALETTE));
    assert.equal(got.palette.height, 544);
    assert.ok(got.list[0] > got.list[1], "the list holds 32 rows and does not scroll");
    await desk.key("Escape");
    // And in a short window it stops 2rem short of the foot.
    await desk.open("/overlays", { width: 1280, height: 520 });
    await desk.run(`(() => { const list = document.querySelector("#commands .palette-list"); for (let n = 0; n < 24; n++) { const row = list.querySelector(".menu-item:last-child").cloneNode(true); row.id = "more-" + n; row.setAttribute("aria-selected", "false"); list.append(row); } })()`);
    await openPalette();
    const short = JSON.parse(await desk.run(PALETTE));
    assert.equal(short.palette.height, 520 - 128);
    assert.equal(short.palette.bottom, 520 - 32);
  });

  test("on a phone the palette sits near the top, as wide as the window less 16px a side, and its status line shows when it has words", async () => {
    await desk.open("/overlays", { width: 390, height: 844 });
    await openPalette();
    await desk.run(`document.querySelector("#commands .palette-status").textContent = "Nothing matches"`);
    const got = JSON.parse(await desk.run(PALETTE));
    // A browser holds a dialog 6px and 2em short of the window, which is 19px a side here. The palette keeps that.
    assert.equal(got.palette.top, 16);
    const room = got.window[0];
    assert.ok(got.palette.width >= room - 40 && got.palette.width <= room - 32, `the palette is ${got.palette.width}px wide in a window with ${room}px of room`);
    assert.ok(Math.abs(got.palette.left - (room - got.palette.width) / 2) < 0.6, "the palette is not in the middle of the window");
    assert.equal(got.status, "block");
    // An empty list takes no room, where one with rows has 8px around them.
    const empty = JSON.parse(await desk.run(`JSON.stringify((() => { const list = document.querySelector("#commands .palette-list"); const before = getComputedStyle(list).display; list.replaceChildren(); return [before, getComputedStyle(list).display]; })())`));
    assert.deepEqual(empty, ["block", "none"]);
  });
});

describe("a command palette under a finger", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let phone;
  before(async () => {
    // A browser of its own: one that has once emulated touch keeps a coarse pointer.
    phone = await launch();
  });
  after(() => phone?.close());

  test("its rows are 44px and the keys that work in it are not shown, since there are none to press", async () => {
    await phone.open("/overlays", { width: 390, height: 844, touch: true });
    await phone.click(`[data-demo-preview] button[onclick*="commands"]`, { touch: true });
    await phone.until(`document.getElementById("commands").open && document.getElementById("commands").getAnimations().length === 0`);
    const got = JSON.parse(await phone.run(`JSON.stringify((() => { const palette = document.getElementById("commands"); return { rows: [...new Set([...palette.querySelectorAll(".palette-list .menu-item")].map((row) => row.getBoundingClientRect().height))], keys: getComputedStyle(palette.querySelector(".palette-keys")).display, coarse: matchMedia("(pointer: coarse)").matches }; })())`));
    assert.equal(got.coarse, true);
    assert.deepEqual(got.rows, [44]);
    assert.equal(got.keys, "none");
  });
});

describe("what a specimen may not do to the page around it", { skip }, () => {
  /** @type {NonNullable<Awaited<ReturnType<typeof launch>>>} */
  let desk;
  before(async () => {
    desk = await launch();
  });
  after(() => desk?.close());

  /**
   * Scrolls each thing that has a layer of its own up under the header, and says whether a press on the header
   * there lands on it. A menu, a tooltip and a corner of toasts each carry a layer for when they float over a page.
   * Set in the flow of a flex box for show, that layer still applies.
   */
  const OVER = (within) => `JSON.stringify((() => {
    const header = document.querySelector("[data-header]");
    const layered = [...document.querySelectorAll(${JSON.stringify(within)})].flatMap((box) => [...box.querySelectorAll("*")]).filter((found) => getComputedStyle(found).zIndex !== "auto" && found.checkVisibility() && !found.closest("dialog:not([open])"));
    const over = [];
    for (const found of layered) {
      scrollBy({ top: found.getBoundingClientRect().top - 12, behavior: "instant" });
      const box = found.getBoundingClientRect();
      if (box.top > header.getBoundingClientRect().bottom - 4) continue;
      const hit = document.elementFromPoint(Math.min(box.left + 24, innerWidth - 4), 24);
      if (hit && found.contains(hit)) over.push(String(found.className).slice(0, 40));
    }
    return { layered: layered.length, over };
  })())`;

  test("nothing in a demo passes over the page's header as the page scrolls", async () => {
    for (const route of ["/overlays", "/feedback"]) {
      await desk.open(route);
      const got = JSON.parse(await desk.run(OVER("[data-demo-preview]")));
      // The tooltip. The page's menus are real popovers now, which the browser lifts above everything by itself.
      if (route === "/overlays") assert.ok(got.layered >= 1, `nothing in a demo of ${route} carries a layer`);
      assert.deepEqual(got.over, [], `${route}: a demo's ${got.over.join(", ")} passed over the header`);
    }
  });

  test("nothing in the kitchen sink passes over the page's header either", async () => {
    await desk.open("/appearance");
    const got = JSON.parse(await desk.run(OVER("[data-page-main] [data-theme]")));
    assert.ok(got.layered >= 8, `only ${got.layered} things in the kitchen sink carry a layer`);
    assert.deepEqual(got.over, []);
  });
});

describe("a linked row in forced colors", { skip }, () => {
  let desk;
  before(async () => {
    desk = await launch({ args: ["--force-high-contrast"] });
  });
  after(() => desk?.close());

  test("focus shows on a plain row as a ring round it, and on a chosen one, which has that frame already, on its link too", async () => {
    await desk.open("/tables");
    assert.equal(await desk.run("matchMedia('(forced-colors: active)').matches"), true, "this Chrome is not forcing colors, so this proves nothing");
    await desk.key("Tab");
    const got = JSON.parse(
      await desk.run(`(() => {
        const link = document.querySelector("[data-demo-preview] a.row-link");
        const row = link.closest("tr");
        const read = () => [row, link].map((element) => { const style = getComputedStyle(element); return style.outlineStyle === "none" ? "none" : style.outlineStyle + " " + style.outlineWidth; });
        link.focus({ focusVisible: true });
        const plain = read();
        row.setAttribute("aria-selected", "true");
        const chosen = read();
        link.blur();
        return JSON.stringify({ plain, chosen, left: read() });
      })()`),
    );
    assert.deepEqual(got, { plain: ["solid 2px", "none"], chosen: ["solid 2px", "solid 2px"], left: ["solid 2px", "none"] });
  });
});
