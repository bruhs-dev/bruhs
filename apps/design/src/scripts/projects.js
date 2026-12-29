import { toast } from "@bruhs/theme/script";

export function connectProjects(root, scenario) {
  const find = selector => root.querySelector(selector);
  const query = find("input[type=search]");
  const view = find("select");
  const all = find("thead input");
  const bulk = find("[data-bulk]");
  const prev = find("[data-prev]");
  const next = find("[data-next]");
  const range = find("[data-range]");
  const status = find("[data-announcement]");
  const headings = [...root.querySelectorAll("th[aria-sort]")];
  const rows = [...find("tbody").rows];
  const limit = 4;
  let page = 1;
  let column = 1;
  let direction = 1;
  let visible = [];
  let message;
  root.disabled = false;

  const box = row => row.querySelector("input");
  const selected = () => visible.filter(row => box(row).checked);
  function selection() {
    for (const row of visible) row.setAttribute("aria-selected", String(box(row).checked));
    const count = selected().length;
    all.checked = count > 0 && count === visible.length;
    all.indeterminate = count > 0 && !all.checked;
    bulk.disabled = count === 0;
    const verb = view.value === "active" ? "Archive" : "Restore";
    bulk.textContent = verb + (count ? " (" + count + ")" : " selected");
  }

  function render() {
    const search = query.value.trim().toLowerCase();
    const matches = rows.filter(row => row.dataset.state === view.value &&
      row.cells[1].textContent.toLowerCase().includes(search));
    matches.sort((a, b) => {
      const x = a.cells[column].textContent;
      const y = b.cells[column].textContent;
      return direction * (column === 1 ? x.localeCompare(y) : Number(x) - Number(y));
    });
    for (const heading of headings) {
      const order = direction === 1 ? "ascending" : "descending";
      heading.setAttribute("aria-sort", heading.cellIndex === column ? order : "none");
    }
    page = Math.max(1, Math.min(page, Math.ceil(matches.length / limit)));
    const start = (page - 1) * limit;
    visible = matches.slice(start, start + limit);
    for (const row of rows) {
      row.hidden = !visible.includes(row);
      box(row).checked = false;
      row.removeAttribute("aria-selected");
    }
    find("tbody").append(...visible);
    selection();
    prev.disabled = page === 1;
    next.disabled = start + limit >= matches.length;
    range.textContent = (start + 1) + " to " + (start + visible.length) + " of " + matches.length;
    const loading = scenario?.value === "Loading";
    const failed = scenario?.value === "Load error";
    const empty = !matches.length || scenario?.value === "No matches";
    find("[data-loading]").hidden = !loading;
    find("[data-error]").hidden = !failed;
    find("[data-results]").hidden = loading || failed || empty;
    find("[data-empty]").hidden = loading || failed || !empty;
    status.textContent = loading || failed ? "" : empty ? "No matching projects" : range.textContent;
  }

  function filter() {
    if (scenario) scenario.selectedIndex = 0;
    page = 1;
    render();
  }
  query.addEventListener("input", filter);
  view.addEventListener("change", filter);
  scenario?.addEventListener("change", render);
  find("[data-retry]").addEventListener("click", () => {
    if (scenario) scenario.selectedIndex = 0;
    render();
    query.focus();
  });
  find("[data-clear]").addEventListener("click", () => {
    query.value = "";
    view.value = rows.some(row => row.dataset.state === "active") ? "active" : "archived";
    filter();
    query.focus();
  });
  for (const heading of headings) {
    heading.querySelector("button").addEventListener("click", () => {
      direction = column === heading.cellIndex ? -direction : 1;
      column = heading.cellIndex;
      page = 1;
      render();
    });
  }
  function turn(step) {
    page += step;
    render();
    if (step > 0 && next.disabled) prev.focus();
    if (step < 0 && prev.disabled) next.focus();
  }
  prev.addEventListener("click", () => turn(-1));
  next.addEventListener("click", () => turn(1));
  find("table").addEventListener("change", ({ target }) => {
    if (target === all) for (const row of visible) box(row).checked = all.checked;
    selection();
  });

  bulk.addEventListener("click", () => {
    const group = selected();
    const from = view.value;
    const to = from === "active" ? "archived" : "active";
    const move = state => {
      for (const row of group) row.dataset.state = state;
      render();
    };
    message?.dismiss();
    move(to);
    query.focus();
    const noun = group.length === 1 ? " project " : " projects ";
    message = toast(group.length + noun + (to === "archived" ? "archived" : "restored"), {
      action: { label: "Undo", run: () => move(from) }
    });
  });
  render();
  return () => {
    scenario?.removeEventListener("change", render);
    message?.dismiss();
  };
}
