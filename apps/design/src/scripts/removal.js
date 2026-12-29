import { toast } from "@bruhs/theme/script";

export function connectRemoval(root, remove) {
  const trash = root.querySelector("[data-trash]");
  const actions = root.querySelector("[data-actions]");
  const label = root.querySelector("[data-trash-label]");
  const restore = root.querySelector("[data-restore]");
  const trigger = root.querySelector("[data-delete]");
  const dialog = root.querySelector("dialog");
  const cancel = root.querySelector("[data-cancel]");
  const confirm = root.querySelector("[data-confirm]");
  const error = dialog.querySelector('[role="alert"]');
  const result = root.querySelector("[data-result]");
  let message;
  trash.disabled = false;

  function undo() {
    if (dialog.open || !result.hidden) return;
    message?.dismiss();
    actions.hidden = label.hidden = true;
    trash.hidden = false;
    trash.focus();
  }

  trash.addEventListener("click", () => {
    trash.hidden = true;
    actions.hidden = label.hidden = false;
    restore.focus();
    message = toast("Orchard moved to trash", {
      icon: "icon-trash", action: { label: "Undo", run: undo }
    });
  });
  restore.addEventListener("click", undo);
  trigger.addEventListener("click", () => {
    message?.dismiss();
    error.hidden = true;
    confirm.textContent = "Delete forever";
    dialog.showModal();
  });
  cancel.addEventListener("click", () => dialog.close());
  dialog.addEventListener("cancel", event => {
    if (cancel.disabled) event.preventDefault();
  });
  confirm.addEventListener("click", async () => {
    if (cancel.disabled) return;
    cancel.disabled = true;
    confirm.setAttribute("aria-busy", "true");
    confirm.setAttribute("aria-disabled", "true");
    error.hidden = true;
    try {
      await remove();
      if (!root.isConnected) return;
      dialog.close();
      root.querySelector("[data-project]").hidden = true;
      result.hidden = false;
      result.focus();
    } catch {
      error.hidden = false;
      confirm.textContent = "Try again";
    } finally {
      cancel.disabled = false;
      confirm.removeAttribute("aria-busy");
      confirm.removeAttribute("aria-disabled");
    }
  });
  return () => message?.dismiss();
}
