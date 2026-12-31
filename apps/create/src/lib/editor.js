import {
  ink,
  yellow,
  coral,
  white,
  green,
  blue,
  purple,
  pink,
  orange,
  hatColor,
  extraColor,
  fresh,
  initial,
  names,
  faces,
  hats,
  extras,
  cv,
} from "./model.js";
import { avatar, svg, od, face, hat, detail, landscape } from "./vector.js";
import * as px from "./pixel.js";
import { brief, propose, presets } from "./guide.js";
const $ = (id) => document.getElementById(id);
const backgrounds = $("scenes");
let pixel = false,
  before = null,
  bg = null,
  scene = Number(backgrounds.querySelector('[aria-pressed="true"]').value);
const photos = new Map();
let tab = "Face",
  brush = ink,
  size = 18,
  erase = false,
  historyList = [],
  future = [],
  drag = null;
let state = initial();
const icons = {
  pencil: "icon-pencil/20",
  eraser: "icon-eraser/20",
  trash: "icon-trash/20",
  plus: "icon-plus/20",
  "x-circle": "icon-x-circle/24",
  brain: "icon-brain/24",
  image: "icon-image/24",
};
function icon(name) {
  return '<span aria-hidden="true" class="' + icons[name] + '"></span>';
}
function button(parent, label, fn, cls = "") {
  let b = document.createElement("button");
  b.className = cls;
  b.title = label;
  b.setAttribute("aria-label", label);
  b.onclick = fn;
  $(parent).append(b);
  return b;
}
function active(b, yes) {
  b.classList.toggle("on", yes);
  b.setAttribute("aria-pressed", String(yes));
}
function textTo(el, t) {
  el.append(document.createTextNode(t));
}
// Narrow screens reuse the two desktop panels, with only one tray open at a time.
const studio = $("studio");
const dock = $("dock");
function showPanel(id) {
  studio.dataset.panel = id;
  for (const toggle of dock.children) {
    const open = toggle.getAttribute("aria-controls") === id;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-pressed", String(open));
  }
}
for (const toggle of dock.children) {
  const id = toggle.getAttribute("aria-controls");
  toggle.onclick = (event) => {
    const open = studio.dataset.panel !== id;
    showPanel(open ? id : "");
    if (open && event.detail === 0) $(id).focus({ preventScroll: true });
  };
}
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !dock.offsetWidth || !studio.dataset.panel) return;
  if (document.querySelector(":popover-open")) return;
  const toggle = dock.querySelector('[aria-expanded="true"]');
  showPanel("");
  toggle.focus();
});

// Scale only the preview. Drawing coordinates follow this transform, exports don't.
let zoom = 100;
function setZoom(value) {
  zoom = Math.max(50, Math.min(150, value));
  $("zoom-layer").setAttribute("transform", `translate(300 300) scale(${zoom / 100}) translate(-300 -300)`);
  $("zoom-reset").textContent = zoom + "%";
  $("zoom-reset").setAttribute("aria-label", `Reset zoom, currently ${zoom}%`);
  $("zoom-in").disabled = zoom >= 150;
  $("zoom-out").disabled = zoom <= 50;
}
$("zoom-in").onclick = () => setZoom(zoom + 10);
$("zoom-out").onclick = () => setZoom(zoom - 10);
$("zoom-reset").onclick = () => setZoom(100);

const original = JSON.stringify(initial());
function unchanged() {
  return !state.lines.length && !state.Image.id && JSON.stringify(state) === original;
}
function prunePhotos() {
  if (!photos.size) return;
  const used = new Set([state.Image.id, before?.Image.id]);
  for (const row of [...historyList, ...future]) used.add(row.Image.id);
  for (const id of photos.keys()) if (!used.has(id)) photos.delete(id);
}
function mark() {
  queueMicrotask(prunePhotos);
  historyList.push(structuredClone(state));
  if (historyList.length > 80) historyList.shift();
  future = [];
  buttons();
}
function buttons() {
  $("undo").disabled = !historyList.length;
  $("redo").disabled = !future.length;
}
function move(from, to) {
  leaveGuide();
  if (!from.length) {
    paint();
    return;
  }
  to.push(state);
  state = from.pop();
  drawUI();
}
$("undo").onclick = () => move(historyList, future);
$("redo").onclick = () => move(future, historyList);
function download(url, ext) {
  let a = document.createElement("a");
  a.download = "my-bruh." + ext;
  a.href = url;
  a.click();
}
$("vector").onclick = () => {
  download(saveData(), "svg");
};
$("save").onclick = async () => {
  $("saveError").hidden = true;
  try {
    if (pixel) return download(px.png(state, photos), "png");
    let image = new Image();
    image.src = saveData();
    await image.decode();
    let out = cv(1536);
    out.getContext("2d").drawImage(image, 0, 0);
    download(out.toDataURL(), "png");
  } catch {
    $("saveError").textContent = "Could not save your Bruh. Try removing the image or using a smaller one.";
    $("saveError").hidden = false;
  }
};
$("reset").onclick = () => {
  leaveGuide();
  mark();
  state = initial();
  setZoom(100);
  tab = "Face";
  bg = null;
  drawUI();
};
function sceneArt(value, drawing = false) {
  return pixel ? px.background(1000, value, drawing) : landscape(1000, value);
}
function renderScenes() {
  for (const option of backgrounds.children) {
    const value = Number(option.value);
    const art = option.querySelector("svg");
    // Crop the patterns so the checks and dots remain legible at thumbnail size.
    const pattern = value === 3 || (value === 2 && !pixel);
    art.setAttribute("viewBox", pattern ? "0 0 250 200" : "-200 -200 1000 1000");
    art.innerHTML = value === 3 ? '<rect width="250" height="200" fill="url(#checks)"/>' : sceneArt(value);
  }
}
for (const option of backgrounds.children) {
  option.onclick = () => {
    for (const row of backgrounds.children) active(row, row === option);
    scene = Number(option.value);
    bg = null;
    paint();
  };
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
$("randomize").onclick = () => {
  leaveGuide();
  mark();
  let a = pick([1, 2, 3, 4, 5, 6, 7]),
    b = pick([1, 2, 3, 4, 5, 6, 7]);
  state.color = pick([yellow, blue, green, pink, orange, white, purple, coral]);
  state.Hats = fresh(a, hatColor[a]);
  state.Face = fresh(pick([0, 1, 2, 3, 4, 5, 6]), ink);
  state.Extras = fresh(b, extraColor[b]);
  drawUI();
};
function mini(key) {
  if (key === "Image") return icon("image");
  if (key === "AI guide") return icon("brain");
  if (key === "Face") return svg("0 0 600 600", od(yellow) + face(0, ink, true));
  if (key === "Hats") return svg("-55 -350 710 710", hat(1, coral));
  if (key === "Extras") return svg("0 -38 600 600", detail(4, "mangosteen-600"));
  return '<span aria-hidden="true" class="icon-pencil/24"></span>';
}
for (const item of $("tabs").children) item.insertAdjacentHTML("afterbegin", mini(item.title));
$("tabs").addEventListener("bruhs:select", (event) => {
  leaveGuide();
  tab = event.detail.item.title;
  $("inspector").scrollTop = 0;
  $("controls").scrollTop = 0;
  bg = null;
  drawUI();
});
function thumbnail(name, i) {
  if (pixel) return px.thumb(state, name, i);
  let el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  el.classList.add("art");
  el.setAttribute("aria-hidden", "true");
  el.setAttribute(
    "viewBox",
    name === "Hats" ? (i === 4 ? "-92 -213 784 784" : "-80 -380 760 760") : "-56 -56 712 712",
  );
  el.innerHTML =
    name === "Hats"
      ? hat(i, hatColor[i])
      : od(state.color) +
        face(name === "Face" ? i : 0, ink, true) +
        (name === "Extras" ? detail(i, extraColor[i]) : "");
  return el;
}
function options() {
  $("list").replaceChildren();
  $("list").hidden = tab === "Draw";
  names[tab].forEach((n, i) => {
    let b = button(
      "list",
      n,
      () => {
        if (i === state[tab].i && !state[tab].x && !state[tab].y && state[tab].s === 100 && state[tab].r === 0)
          return;
        mark();
        state[tab] = fresh(i, tab === "Hats" ? hatColor[i] : tab === "Extras" ? extraColor[i] : state[tab].c);
        drawUI();
      },
      "tile",
    );
    if (n === "None") b.innerHTML = '<span class="empty-art">' + icon("x-circle") + "</span>";
    else b.append(thumbnail(tab, i));
    const caption = document.createElement("span");
    caption.className = "caption";
    caption.textContent = n;
    b.append(caption);
    active(b, state[tab].i === i);
  });
}
function setColor(c) {
  if (tab === "Draw") {
    brush = c;
    erase = false;
    toolState();
  } else if (tab === "Face") {
    state.color = c;
    options();
  } else state[tab].c = c;
  paint();
  highlight();
}
const hex = $("hex");
hex.onchange = () => {
  const digits = hex.value.trim().replace(/^#/, "");
  const valid = /^[a-f0-9]{6}$/i.test(digits);
  $("color-error").hidden = valid;
  hex.setAttribute("aria-invalid", String(!valid));
  if (!valid) return;
  if (tab !== "Draw") mark();
  setColor("#" + digits.toLowerCase());
};
hex.onkeydown = (event) => {
  if (event.key === "Enter") hex.blur();
};
function highlight() {
  const curr = tab === "Draw" ? brush : tab === "Face" ? state.color : state[tab].c;
  hex.value = curr;
  hex.removeAttribute("aria-invalid");
  $("color-error").hidden = true;
  let found = false;
  for (let b of $("swatches").querySelectorAll("button")) {
    active(b, b.dataset.c === curr);
    if (b.dataset.c === curr) found = true;
  }
  const label = $("swatches").lastChild;
  label.classList.toggle("on", !found);
  label.style.setProperty("--paint", found ? "var(--role-fill)" : curr);
  label.querySelector("input").value = curr;
}
function palette() {
  let box = $("swatches");
  box.replaceChildren();
  let base =
    tab === "Hats"
      ? hatColor[state.Hats.i]
      : tab === "Extras"
        ? extraColor[state.Extras.i]
        : tab === "Face"
          ? yellow
          : ink;
  const colors = [coral, orange, yellow, green, blue, purple, pink, white, ink],
    labels = ["Coral", "Orange", "Yellow", "Green", "Blue", "Purple", "Pink", "Cream", "Black"];
  let items =
    tab === "Face" ? [2, 0, 3, 4, 5, 6, 7] : tab === "Hats" ? [0, 1, 2, 3, 4, 5, 6] : [8, 0, 2, 3, 4, 5, 7];
  if (!items.some((i) => colors[i] === base)) {
    colors.push(base);
    labels.push("Original");
    items[0] = colors.length - 1;
  }
  for (let i of items) {
    let c = colors[i],
      b = button(
        "swatches",
        labels[i],
        () => {
          if (tab !== "Draw") mark();
          setColor(c);
        },
        "swatch",
      );
    b.style.setProperty("--paint", c);
    b.dataset.c = c;
  }
  let label = document.createElement("label");
  label.className = "pick";
  label.innerHTML =
    "<b>" + icon("plus") + '</b><input type="color" aria-label="Custom color" title="Custom color">';
  box.append(label);
  let inp = label.querySelector("input");
  let changing = false;
  inp.oninput = () => {
    if (!changing && tab !== "Draw") mark();
    changing = true;
    setColor(inp.value);
  };
  inp.onchange = () => (changing = false);
  highlight();
}
function range(key, label, lo, hi, step, suffix) {
  let l = document.createElement("label");
  l.className = "setting flex flex-wrap items-center justify-between text-body-sm";
  textTo(l, label);
  let input = document.createElement("input");
  input.type = "range";
  input.className = "range min-w-0 w-full";
  input.min = lo;
  input.max = hi;
  input.step = step;
  input.value = key === "pen" ? size : state[tab][key];
  input.setAttribute("aria-label", label);
  let out = document.createElement("output");
  out.className = "text-fg-secondary tabular-nums";
  out.value = input.value + suffix;
  l.append(out, input);
  $("props").append(l);
  let changing = false;
  input.oninput = () => {
    if (key === "pen") size = +input.value;
    else {
      if (!changing) mark();
      changing = true;
      state[tab][key] = +input.value;
      paint();
    }
    out.value = input.value + suffix;
  };
  input.onchange = () => (changing = false);
}
function toolState() {
  active($("pen"), !erase);
  active($("rub"), erase);
}
function drawUI() {
  drag = null;
  let focus = document.activeElement?.getAttribute("aria-label"),
    group = document.activeElement?.parentElement?.id;
  buttons();
  for (let b of $("tabs").children) {
    const selected = b.title === tab;
    b.setAttribute("aria-selected", String(selected));
    b.tabIndex = selected ? 0 : -1;
    if (selected) $("controls").setAttribute("aria-labelledby", b.id);
  }
  $("props").replaceChildren();
  $("extra").replaceChildren();
  const movable = ["Face", "Hats", "Extras"].includes(tab)
    ? !["None", "Blank"].includes(names[tab][state[tab].i])
    : tab === "Image" && !!state.Image.id;
  $("colors").hidden = tab !== "Face" && tab !== "Draw" && (!movable || tab === "Image");
  $("transform").hidden = !movable && tab !== "Draw";
  $("position").hidden = !movable;
  $("layer").textContent = { Draw: "Drawing", Hats: "Hat", Extras: "Accessory" }[tab] ?? tab;
  $("draw-help").hidden = tab !== "Draw";
  world.classList.toggle("paint", tab === "Draw");
  world.classList.toggle("movable", movable);
  world.tabIndex = movable ? 0 : -1;
  world.setAttribute("aria-label", movable ? "Your Bruh. Use the arrow keys to move the selected layer." : "Your Bruh");
  $("guide").hidden = tab !== "AI guide";
  $("media").hidden = tab !== "Image";
  $("styles").hidden = !$("guide").hidden || !$("media").hidden;
  if (tab === "Image") {
    mediaUI();
    paint();
    return;
  }
  if (tab === "AI guide") {
    renderIdeas();
    paint();
    return;
  }
  options();
  const none = tab !== "Draw" && names[tab][state[tab].i] === "None";
  if (tab === "Draw") {
    for (let [id, n, ic, fn] of [
      [
        "pen",
        "Pen",
        "pencil",
        () => {
          erase = false;
          toolState();
        },
      ],
      [
        "rub",
        "Erase",
        "eraser",
        () => {
          erase = true;
          toolState();
        },
      ],
      [
        "clear",
        "Clear",
        "trash",
        () => {
          mark();
          state.lines = [];
          paint();
        },
      ],
    ]) {
      const b = button("extra", n, fn, id === "clear" ? "btn btn-ghost ml-auto" : "btn btn-outline");
      b.id = id;
      b.innerHTML = icon(ic) + n;
    }
    toolState();
    $("label").textContent = "Ink";
    palette();
    range("pen", "Brush", 3, 60, 1, "");
  } else {
    $("label").textContent = tab === "Face" ? "Bruh color" : names[tab][state[tab].i] + " color";
    if (!none) {
      palette();
      if (tab !== "Face" || state.Face.i !== 7) {
        range("s", "Size", 60, 125, 5, "%");
        range("r", "Tilt", -45, 45, 1, "°");
      }
    }
  }
  paint();
  if (group && focus && $(group) && document.activeElement === document.body)
    Array.from($(group).querySelectorAll("button"))
      .find((x) => x.title === focus)
      ?.focus({ preventScroll: true });
}
function point(e) {
  let pt = new DOMPoint(e.clientX, e.clientY).matrixTransform($("zoom-layer").getScreenCTM().inverse());
  return [Math.round(pt.x), Math.round(pt.y)];
}
function line(x2, y2) {
  state.lines.at(-1).d += " L" + x2 + " " + y2;
}
const world = $("world");
world.onpointerdown = (e) => {
  if (e.button !== 0 || drag || (tab !== "Draw" && !world.classList.contains("movable"))) return;
  let [x, y] = point(e);
  if (tab === "Draw" && (x < -180 || y < -180 || x > 780 || y > 780)) return;
  world.setPointerCapture(e.pointerId);
  drag = { x, y, key: tab, id: e.pointerId, orig: { ...state[tab] } };
  if (tab === "Draw") {
    mark();
    state.lines.push({ c: brush, d: "M" + x + " " + y + "l.1 0", w: size, erase });
    paint();
  }
};
const maxOffset = () => tab === "Image" ? 315 : 190;
const cap = (v) => Math.max(-maxOffset(), Math.min(maxOffset(), v));
for (const axis of ["x", "y"]) {
  const input = $("offset-" + axis);
  input.onchange = () => {
    const next = cap(Math.round(input.valueAsNumber));
    if (Number.isFinite(next) && next !== state[tab][axis]) {
      mark();
      state[tab][axis] = next;
    }
    paint();
  };
  input.onkeydown = (event) => {
    if (event.key === "Enter") input.blur();
  };
}
$("center").onclick = () => {
  mark();
  Object.assign(state[tab], { x: 0, y: 0 });
  paint();
};
world.onpointermove = (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  let [x, y] = point(e);
  if (drag.key === "Draw") {
    line(Math.min(780, Math.max(-180, x)), Math.min(780, Math.max(-180, y)));
  } else {
    if (!drag.changed) {
      mark();
      drag.changed = true;
    }
    let q = state[drag.key];
    q.x = cap(drag.orig.x + x - drag.x);
    q.y = cap(drag.orig.y + y - drag.y);
  }
  paint();
};
world.onlostpointercapture = () => (drag = null);
world.onkeydown = (e) => {
  if (!world.classList.contains("movable") || !e.key.startsWith("Arrow")) return;
  e.preventDefault();
  mark();
  let q = state[tab];
  q.x = cap(q.x + (e.key === "ArrowRight") - (e.key === "ArrowLeft"));
  q.y = cap(q.y + (e.key === "ArrowDown") - (e.key === "ArrowUp"));
  paint();
};
document.addEventListener("keydown", (e) => {
  if (drag || e.target.matches("input,textarea")) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
    e.preventDefault();
    $(e.shiftKey ? "redo" : "undo").click();
  }
});

$("pixel").prepend(px.thumb(state, "Face", 0));
function setMode(value) {
  pixel = value;
  active($("pixel"), pixel);
  active($("og"), !pixel);
  $("vector").hidden = pixel;
  renderScenes();
  bg = null;
  drawUI();
}
$("pixel").onclick = () => setMode(true);
$("og").onclick = () => setMode(false);

// Images are decoded locally. History references the decoded image by ID.
let seq = 0,
  loadId = 0;
function mediaUI() {
  const q = state.Image,
    yes = !!q.id;
  $("imageLabel").textContent = yes ? "Replace" : "Choose image";
  $("removeImage").hidden = $("placement").hidden = !yes;
  $("imageHelp").hidden = yes;
  $("imageMove").hidden = !yes;
  $("statusImage").textContent = yes ? photos.get(q.id).name : "";
  if (yes) {
    Array.from($("placement").children).forEach((b, i) => active(b, i === q.mode));
    range("s", "Size", 10, 250, 5, "%");
    range("r", "Tilt", -180, 180, 1, "°");
    range("alpha", "Opacity", 5, 100, 5, "%");
  }
}
async function loadPhoto(f) {
  if (!f) return;
  const request = ++loadId;
  leaveGuide();
  tab = "Image";
  showPanel("library");
  drawUI();
  if (!["image/png", "image/jpeg", "image/webp"].includes(f.type) || f.size > 12 * 1024 * 1024) {
    $("statusImage").textContent = "Choose a PNG, JPEG or WebP up to 12 MB.";
    return;
  }
  $("statusImage").textContent = "Opening image";
  const url = URL.createObjectURL(f);
  try {
    let src = new Image();
    src.src = url;
    await src.decode();
    if (request !== loadId || tab !== "Image") return;
    let h = src.naturalHeight,
      w = src.naturalWidth,
      k = Math.min(1, 1536 / Math.max(w, h));
    if (!w || !h || w * h > 50000000) throw Error();
    let el = cv(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k)));
    el.getContext("2d").drawImage(src, 0, 0, el.width, el.height);
    let id = ++seq;
    photos.set(id, { el, name: f.name, url: el.toDataURL(), w: el.width, h: el.height });
    mark();
    state.Image = { ...fresh(0, ink), id, mode: 0, alpha: 100, x: 128, y: 120 };
    drawUI();
  } catch {
    if (request === loadId) $("statusImage").textContent = "Could not open this image. Try a smaller PNG or JPEG.";
  } finally {
    URL.revokeObjectURL(url);
  }
}
$("file").onchange = (e) => {
  loadPhoto(e.target.files[0]);
  e.target.value = "";
};
$("addImage").onclick = () => $("file").click();
$("removeImage").onclick = () => {
  loadId++;
  mark();
  state.Image = initial().Image;
  drawUI();
};
Array.from($("placement").children).forEach(
  (b, i) =>
    (b.onclick = () => {
      mark();
      Object.assign(state.Image, { mode: i, x: 0, y: 0, s: i === 2 ? 250 : 100 });
      drawUI();
    }),
);
document.addEventListener("paste", (e) => {
  if (!e.target.matches("textarea,input") && e.clipboardData.files[0]) {
    e.preventDefault();
    loadPhoto(e.clipboardData.files[0]);
  }
});
document.addEventListener("dragover", (e) => {
  if (e.dataTransfer.types.includes("Files")) {
    e.preventDefault();
    $("stage").classList.add("drop");
  }
});
document.addEventListener("dragleave", () => $("stage").classList.remove("drop"));
document.addEventListener("drop", (e) => {
  e.preventDefault();
  $("stage").classList.remove("drop");
  loadPhoto(e.dataTransfer.files[0]);
});

// Preview changes without committing them to the history until Apply.
function finishReview() {
  const target = $("ideas").querySelector('[aria-pressed="true"]') || $("use");
  cancelPreview();
  target.focus();
}
function cancelPreview() {
  if (before) {
    state = before;
    before = null;
  }
  $("reply").removeAttribute("aria-invalid");
  $("review").hidden = true;
  $("workflow").hidden = false;
  for (const idea of $("ideas").children) active(idea, false);
}
function leaveGuide() {
  cancelPreview();
  $("result").textContent = "";
}
function previewText(str, preset) {
  try {
    const { draft, tip } = propose(before || state, str);
    before ??= state;
    state = draft;
    paint();
    $("result").textContent = "";
    for (const idea of $("ideas").children) active(idea, idea === preset);
    $("workflow").hidden = true;
    $("review-name").textContent = preset?.title ?? "AI preview";
    $("review").hidden = false;
    const parts = [faces[draft.Face.i], hats[draft.Hats.i], extras[draft.Extras.i]].filter((s) => s !== "None");
    $("summary").textContent = parts.join(", ") + (tip ? ". " + tip : "");
    $("keep").focus({ preventScroll: true });
    $("review").scrollIntoView({ block: "nearest" });
  } catch (e) {
    cancelPreview();
    paint();
    $("result").textContent = e.message;
    $("reply").setAttribute("aria-invalid", "true");
    $("reply").focus();
    $("result").scrollIntoView({ block: "nearest" });
  }
}
$("keep").onclick = () => {
  let draft = state;
  finishReview();
  mark();
  state = draft;
  drawUI();
  $("result").textContent = "Look applied. Undo to revert.";
};
$("discard").onclick = () => {
  finishReview();
  paint();
  $("result").textContent = "Preview discarded.";
};
$("use").onclick = () => previewText($("reply").value);
function renderIdeas() {
  if ($("ideas").dataset.mode === String(pixel)) return;
  $("ideas").dataset.mode = String(pixel);
  const selected = $("ideas").querySelector('[aria-pressed="true"]')?.title;
  $("ideas").replaceChildren();
  for (const [name, look] of presets) {
    const json = JSON.stringify(look);
    const { draft } = propose(initial(), json);
    const b = button("ideas", name, () => previewText(json, b), "tile");
    b.innerHTML = svg("-200 -260 1000 1000", pixel ? px.art(draft, photos) : avatar(draft, photos));
    const caption = document.createElement("span");
    caption.textContent = name;
    b.append(caption);
    active(b, name === selected);
  }
}
function guideStep(step, message = "") {
  active($("describe"), step !== "answer");
  active($("paste"), step === "answer");
  for (const id of ["ask", "fallback", "answer"]) $(id).hidden = step !== id;
  $("reply").removeAttribute("aria-invalid");
  $("result").textContent = message;
}
$("describe").onclick = () => guideStep("ask");
$("paste").onclick = () => guideStep("answer");
function startReply(message) {
  guideStep("answer", message);
  $("reply").focus();
  $("reply").select();
  if (message) $("result").scrollIntoView({ block: "nearest" });
}
$("continue").onclick = () => startReply();
$("reply").oninput = () => {
  $("reply").removeAttribute("aria-invalid");
  $("result").textContent = "";
};
$("ask").onsubmit = async (e) => {
  e.preventDefault();
  const prompt = brief(state, pixel, $("idea").value);
  try {
    await navigator.clipboard.writeText(prompt);
    startReply("Copied. Send the prompt to your AI chat.");
  } catch {
    guideStep("fallback");
    $("transfer").value = prompt;
    $("transfer").focus();
    $("transfer").select();
    $("fallback").scrollIntoView({ block: "nearest" });
  }
};

function paint() {
  if (bg === null) {
    bg = sceneArt(scene, tab === "Draw");
    $("scenery").innerHTML = bg;
  }
  $("avatar").innerHTML = pixel ? px.art(state, photos) : avatar(state, photos);
  $("reset").disabled = unchanged();
  if (!$("position").hidden) {
    const layer = state[tab];
    for (const axis of ["x", "y"]) {
      const input = $("offset-" + axis);
      input.min = -maxOffset();
      input.max = maxOffset();
      input.value = layer[axis];
    }
    $("center").disabled = !layer.x && !layer.y;
  }
  if (tab === "Draw") $("clear").disabled = !state.lines.length;
}
function saveData() {
  let b = $("avatar").getBBox();
  if (state.Image.mode === 1 && state.Image.id) {
    const clip = $("avatar").querySelector("g[clip-path]");
    if (clip) {
      clip.remove();
      b = $("avatar").getBBox();
      $("avatar").innerHTML = avatar(state, photos);
    }
  }
  const side = Math.ceil(Math.max(b.width, b.height) + 68);
  let view = [b.x + b.width / 2 - side / 2, b.y + b.height / 2 - side / 2, side, side].join(" ");
  return (
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(svg(view, avatar(state, photos)).replace("<svg ", '<svg width="1536" height="1536" '))
  );
}

renderScenes();
drawUI();
