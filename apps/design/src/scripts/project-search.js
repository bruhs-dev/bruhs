export function connectSearch(root, scenario) {
  const projects = [
    ["Orchard", "12 files"], ["Field notes", "5 files"], ["Trail map", "16 files"],
    ["Orchard sketches", "7 files"], ["Canopy", "27 files"], ["Forest survey", "3 files"]
  ];
  let recent = projects.slice(0, 3);
  let results = [];
  let active = -1;
  const find = selector => root.querySelector(selector);
  const input = find("input");
  const list = find("[role=listbox]");
  const status = find("[role=status]");
  const detail = find("[data-detail]");
  const clear = find("[data-clear]");
  const recover = find("[data-recover]");
  input.disabled = false;

  function highlight(index) {
    active = index;
    input.removeAttribute("aria-activedescendant");
    [...list.children].forEach((option, i) => {
      option.setAttribute("aria-selected", String(i === index));
      if (i === index) {
        input.setAttribute("aria-activedescendant", option.id);
        option.scrollIntoView({ block: "nearest" });
      }
    });
  }
  function close() {
    highlight(-1);
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    status.textContent = "";
    recover.hidden = true;
  }
  function choose(project) {
    close();
    recent = [project, ...recent.filter(item => item !== project)].slice(0, 3);
    input.value = project[0];
    clear.hidden = false;
    detail.hidden = false;
    find("h3").textContent = project[0];
    detail.querySelector("p").textContent = project[1];
    find("h3").focus();
  }
  function render() {
    close();
    detail.hidden = true;
    clear.hidden = !input.value;
    const query = input.value.trim().toLowerCase();
    const state = scenario?.value;
    if (state === "Loading") {
      status.textContent = "Searching projects";
      return;
    }
    const failed = state === "Load error";
    results = query ? projects.filter(([name]) => name.toLowerCase().includes(query)) : recent;
    if (failed || state === "No matches" || !results.length) {
      status.textContent = failed ? "Couldn't load projects." : "No matching projects.";
      recover.textContent = failed ? "Try again" : "Clear search";
      recover.hidden = false;
      return;
    }
    status.textContent = query ? results.length + (results.length === 1 ? " result" : " results") : "Recent searches";
    list.replaceChildren();
    results.forEach((project, index) => {
      const option = document.createElement("button");
      option.type = "button";
      option.tabIndex = -1;
      option.id = list.id + "-" + index;
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      option.className = "menu-item";
      const icon = document.createElement("span");
      icon.className = query ? "icon-folder" : "icon-clock";
      option.append(icon, project[0]);
      option.addEventListener("click", () => choose(project));
      list.append(option);
    });
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }

  function refresh() {
    if (scenario) scenario.selectedIndex = 0;
    render();
  }
  function start() {
    input.value = "";
    refresh();
    input.focus();
  }
  clear.addEventListener("click", start);
  detail.querySelector("button").addEventListener("click", start);
  recover.addEventListener("click", () => {
    if (scenario?.value !== "Load error") input.value = "";
    refresh();
    input.focus();
  });
  input.addEventListener("input", refresh);
  input.addEventListener("click", () => { if (list.hidden && recover.hidden) render(); });
  input.addEventListener("keydown", event => {
    if (event.isComposing) return;
    if (event.key === "Escape" && !list.hidden) {
      event.preventDefault();
      close();
    } else if (event.key === "Enter" && !list.hidden) {
      event.preventDefault();
      choose(results[Math.max(active, 0)]);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (list.hidden) render();
      if (list.hidden) return;
      const down = event.key === "ArrowDown";
      const next = active < 0 ? (down ? 0 : results.length - 1) : active + (down ? 1 : -1);
      highlight((next + results.length) % results.length);
    }
  });
  scenario?.addEventListener("change", render);
  render();
  return () => scenario?.removeEventListener("change", render);
}
