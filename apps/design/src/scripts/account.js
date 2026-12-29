import { toast } from "@bruhs/theme/script";

export function connectAccount(form, save) {
  const submit = form.querySelector('[type="submit"]');
  submit.disabled = false;
  const failure = form.querySelector('[role="alert"]');
  const fields = [...form.querySelectorAll("input, textarea")];

  function check(field) {
    const error = form.querySelector(`#${field.id}-error`);
    const wrong = !field.checkValidity();
    error.hidden = !wrong;
    if (wrong) {
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", error.id);
    } else {
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }
    return !wrong;
  }

  form.addEventListener("input", ({ target }) => {
    if (target.getAttribute("aria-invalid") === "true") check(target);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.hasAttribute("aria-busy")) return;
    const wrong = fields.filter((field) => field.required && !check(field));
    if (wrong.length) return wrong[0].focus();

    failure.hidden = true;
    submit.setAttribute("aria-busy", "true");
    submit.setAttribute("aria-disabled", "true");
    for (const field of fields) field.readOnly = true;
    try {
      await save(new FormData(form));
      if (!form.isConnected) return;
      form.reset();
      submit.textContent = "Create account";
      toast("Account created", { tone: "tone-normal", icon: "icon-check" });
    } catch {
      failure.hidden = false;
      submit.textContent = "Try again";
    } finally {
      for (const field of fields) field.readOnly = false;
      submit.removeAttribute("aria-busy");
      submit.removeAttribute("aria-disabled");
    }
  });
}
