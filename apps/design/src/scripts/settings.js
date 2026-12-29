export function connectSettings(form, save) {
  const fields = form.querySelector("fieldset");
  const inputs = [...fields.querySelectorAll("input")];
  const submit = form.querySelector('[type="submit"]');
  const discard = form.querySelector('[type="button"]');
  const status = form.querySelector('[role="status"]');
  const error = form.querySelector('[role="alert"]');
  fields.disabled = false;

  // Native reset restores each input's default, including the switch.
  function update() {
    const dirty = inputs.some(input => input.type === "checkbox"
      ? input.checked !== input.defaultChecked
      : input.value !== input.defaultValue);
    status.textContent = dirty ? "Unsaved changes" : "";
    error.hidden = true;
    submit.textContent = "Save changes";
    submit.disabled = discard.disabled = !dirty;
  }

  function check(input) {
    const valid = input.value.trim() !== "" && input.validity.valid;
    const message = form.querySelector("#" + input.id + "-error");
    message.hidden = valid;
    if (valid) {
      input.removeAttribute("aria-describedby");
      input.removeAttribute("aria-invalid");
    } else {
      input.setAttribute("aria-describedby", message.id);
      input.setAttribute("aria-invalid", "true");
    }
    return valid;
  }

  form.addEventListener("input", ({ target }) => {
    if (target.hasAttribute("aria-invalid")) check(target);
    update();
  });
  discard.addEventListener("click", () => {
    form.reset();
    inputs.filter(input => input.required).forEach(check);
    update();
    status.textContent = "Changes discarded";
    inputs[0].focus();
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (submit.disabled || fields.disabled) return;
    const invalid = inputs.filter(input => input.required && !check(input));
    if (invalid.length) return invalid[0].focus();

    const values = new FormData(form);
    submit.focus();
    fields.disabled = discard.disabled = true;
    submit.setAttribute("aria-busy", "true");
    submit.setAttribute("aria-disabled", "true");
    error.hidden = true;
    status.textContent = "Saving changes";
    try {
      await save(values);
      for (const input of inputs) {
        if (input.type === "checkbox") input.defaultChecked = input.checked;
        else input.defaultValue = input.value;
      }
      const focused = document.activeElement === submit;
      update();
      status.textContent = "Changes saved";
      if (focused) status.focus();
    } catch {
      error.hidden = false;
      status.textContent = "";
      discard.disabled = false;
      submit.textContent = "Try again";
    } finally {
      fields.disabled = false;
      submit.removeAttribute("aria-busy");
      submit.removeAttribute("aria-disabled");
    }
  });
  update();
}
