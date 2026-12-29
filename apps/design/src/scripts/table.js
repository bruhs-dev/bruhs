/** Sort one column. The sizes in this example all use the same unit. */
export function sortTable(heading, way) {
  const table = heading.closest("table");
  const body = table.tBodies[0];
  for (const other of table.querySelectorAll("th[aria-sort]")) {
    other.setAttribute("aria-sort", other === heading ? way : "none");
  }
  const key = (row) => {
    const text = row.cells[heading.cellIndex].textContent.trim();
    const number = Number.parseFloat(text.replace(/,/g, ""));
    return Number.isNaN(number) ? text : number;
  };
  const rows = [...body.rows].sort((a, b) => {
    const [first, second] = [key(a), key(b)];
    const order = typeof first === "number" && typeof second === "number" ? first - second : String(first).localeCompare(String(second));
    return way === "ascending" ? order : -order;
  });
  body.append(...rows);
}

export function enableTable(root) {
  root.addEventListener("click", (event) => {
    const heading = event.target.closest("th[aria-sort] button")?.closest("th");
    if (!heading) return;
    sortTable(heading, heading.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending");
  });
  root.addEventListener("change", ({ target }) => {
    if (!target.matches('tbody input[type="checkbox"]')) return;
    target.closest("tr").setAttribute("aria-selected", String(target.checked));
    target.toggleAttribute("checked", target.checked);
  });
}
