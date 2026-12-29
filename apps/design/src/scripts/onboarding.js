export function connectSetup(form, create) {
  const find = selector => form.querySelector(selector);
  const title = find("h3");
  const steps = [...form.querySelectorAll("[data-step]")];
  const headings = [title.textContent, "Choose your defaults", "Review your workspace"];
  const name = find("[name=workspace]");
  const inline = find("#workspace-error");
  const error = find("[role=alert]");
  const submit = find("[type=submit]");
  const back = find("[type=button]");
  let step = 0;
  find("fieldset").disabled = submit.disabled = false;

  function go(to) {
    step = to;
    steps.forEach((panel, index) => { panel.hidden = index !== step; });
    find("progress").value = step + 1;
    find("label").textContent = "Step " + (step + 1) + " of 3";
    const review = step === 2;
    if (review) {
      const values = [name.value.trim(), find("select").value, find("[name=examples]").checked ? "Yes" : "No"];
      form.querySelectorAll("dd").forEach((item, index) => { item.textContent = values[index]; });
    }
    back.hidden = step === 0;
    submit.textContent = review ? "Create workspace" : "Continue";
    error.hidden = true;
    title.textContent = headings[step];
    title.focus();
  }

  name.addEventListener("input", () => {
    if (!name.value.trim()) return;
    inline.hidden = true;
    name.removeAttribute("aria-invalid");
    name.removeAttribute("aria-describedby");
  });
  back.addEventListener("click", () => go(step - 1));
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (back.disabled || submit.hidden) return;
    if (!name.value.trim()) {
      if (step !== 0) go(0);
      inline.hidden = false;
      name.setAttribute("aria-invalid", "true");
      name.setAttribute("aria-describedby", inline.id);
      return name.focus();
    }
    name.value = name.value.trim();
    if (step < 2) return go(step + 1);

    error.hidden = true;
    back.disabled = true;
    submit.setAttribute("aria-busy", "true");
    submit.setAttribute("aria-disabled", "true");
    try {
      await create(new FormData(form));
      back.hidden = submit.hidden = true;
      find("label").textContent = "Setup complete";
      title.textContent = name.value + " is ready";
      title.focus();
    } catch {
      error.hidden = false;
      submit.textContent = "Try again";
    } finally {
      back.disabled = false;
      submit.removeAttribute("aria-busy");
      submit.removeAttribute("aria-disabled");
    }
  });
}
