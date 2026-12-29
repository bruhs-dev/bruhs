export function connectAccess(form, request) {
  const find = selector => form.querySelector(selector);
  const title = find("h3");
  const fields = find("fieldset");
  const password = find("[name=password]");
  const reveal = find("[data-reveal]");
  const error = find("[role=alert]");
  const submit = find("[type=submit]");
  const links = [...form.querySelectorAll("[data-mode]")];
  const actions = { login: "Sign in", register: "Create account", recover: "Send reset link" };
  const results = {
    login: "Signed in",
    register: "Account created",
    recover: "If the address matches an account, check your email for a reset link."
  };
  let mode = "login";

  function showPassword(show) {
    password.type = show ? "text" : "password";
    reveal.setAttribute("aria-label", show ? "Hide password" : "Show password");
    reveal.firstElementChild.className = show ? "icon-eye-slash" : "icon-eye";
  }

  function validate(input, clear = false) {
    const valid = clear || input.validity.valid;
    const message = find("#" + input.id + "-error");
    message.hidden = valid;
    if (valid) {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    } else {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", message.id);
    }
    return valid;
  }

  function screen(done = false) {
    const recovering = mode === "recover";
    title.textContent = done ? results[mode] : recovering ? "Reset password" : actions[mode];
    fields.hidden = submit.hidden = done;
    submit.textContent = actions[mode];
    error.hidden = true;
    password.value = "";
    showPassword(false);
    find("[data-secret]").hidden = password.disabled = recovering;
    password.autocomplete = mode === "register" ? "new-password" : "current-password";
    for (const input of fields.querySelectorAll("input")) validate(input, true);
    const showBack = done || mode !== "login";
    for (const link of links) link.hidden = link.dataset.mode === "login" ? !showBack : showBack;
    title.focus();
  }

  fields.disabled = submit.disabled = false;
  for (const link of links) {
    link.disabled = false;
    link.addEventListener("click", () => {
      mode = link.dataset.mode;
      screen();
    });
  }
  reveal.addEventListener("click", () => showPassword(password.type === "password"));
  fields.addEventListener("input", ({ target }) => {
    if (target.hasAttribute("aria-invalid")) validate(target);
    error.hidden = true;
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (fields.disabled || fields.hidden) return;
    const invalid = [...fields.querySelectorAll("input:enabled")].filter(input => !validate(input));
    if (invalid.length) return invalid[0].focus();

    const values = new FormData(form);
    error.hidden = true;
    showPassword(false);
    submit.focus();
    submit.setAttribute("aria-busy", "true");
    submit.setAttribute("aria-disabled", "true");
    fields.disabled = true;
    for (const link of links) link.disabled = true;
    try {
      await request(mode, values);
      screen(true);
    } catch {
      error.hidden = false;
    } finally {
      fields.disabled = false;
      for (const link of links) link.disabled = false;
      submit.removeAttribute("aria-busy");
      submit.removeAttribute("aria-disabled");
    }
  });
}
