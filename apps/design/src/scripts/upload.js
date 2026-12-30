// Replace this simulation with a transfer that reports progress and honors the signal.
export function simulateTransfer(_file, report, signal, outcome = "Success") {
  return new Promise((resolve, reject) => {
    let percent = 0;
    const timer = setInterval(() => {
      percent += 5;
      report(percent);
      if (percent === 50 && outcome === "Fail once") {
        clearInterval(timer);
        reject(new Error("Transfer interrupted"));
      } else if (percent === 100) {
        clearInterval(timer);
        resolve();
      }
    }, outcome === "Slow" ? 350 : 100);
    signal.addEventListener("abort", () => {
      clearInterval(timer);
      reject(signal.reason);
    }, { once: true });
  });
}

export function connectUpload(root, send) {
  const find = selector => root.querySelector(selector);
  const drop = find("[data-drop]");
  const input = find("input");
  const pick = find("[data-pick]");
  const sample = find("[data-sample]");
  const transfer = find("[data-transfer]");
  const actions = find("[data-actions]");
  const retry = find("[data-retry]");
  const stop = find("[data-stop]");
  const error = find("[role=alert]");
  const status = find("[role=status]");
  let file;
  let current;
  pick.disabled = sample.disabled = false;

  function report(percent) {
    find("progress").value = percent;
    find("[data-percent]").textContent = percent + "%";
  }

  async function start() {
    if (current) return;
    const controller = new AbortController();
    current = controller;
    drop.hidden = retry.hidden = true;
    transfer.hidden = actions.hidden = false;
    find("[data-name]").textContent = file.name;
    error.textContent = "";
    status.textContent = "Uploading";
    report(0);
    stop.textContent = "Cancel";
    stop.focus();
    try {
      await send(file, report, controller.signal);
      if (controller.signal.aborted) return;
      report(100);
      status.textContent = "Upload complete";
      stop.textContent = "Upload another";
    } catch {
      if (controller.signal.aborted) return;
      status.textContent = "";
      error.textContent = "Upload failed. Retrying starts from the beginning.";
      retry.hidden = false;
      stop.textContent = "Remove";
      if (document.activeElement === stop) retry.focus();
    } finally {
      if (current === controller) current = null;
    }
  }

  function choose(files) {
    if (!files.length || current) return;
    const candidate = files[0];
    status.textContent = "";
    if (files.length !== 1) error.textContent = "Choose one file at a time.";
    else if (!input.accept.split(",").includes(candidate.type)) error.textContent = "Choose a PNG, JPEG, PDF or TXT file.";
    else if (candidate.size > 5000000) error.textContent = "Choose a file no larger than 5 MB.";
    else {
      file = candidate;
      start();
    }
  }

  pick.addEventListener("click", () => input.click());
  input.addEventListener("change", () => {
    choose(input.files);
    input.value = "";
  });
  sample.addEventListener("click", () => {
    choose([new File(["Project notes"], "Orchard notes.txt", { type: "text/plain" })]);
  });
  drop.addEventListener("dragover", event => {
    event.preventDefault();
    drop.setAttribute("data-drag", "");
  });
  drop.addEventListener("dragleave", event => {
    if (!drop.contains(event.relatedTarget)) drop.removeAttribute("data-drag");
  });
  drop.addEventListener("drop", event => {
    event.preventDefault();
    drop.removeAttribute("data-drag");
    choose(event.dataTransfer.files);
  });
  retry.addEventListener("click", start);
  stop.addEventListener("click", () => {
    status.textContent = current ? "Upload canceled" : "";
    current?.abort();
    current = file = null;
    error.textContent = find("[data-name]").textContent = "";
    actions.hidden = transfer.hidden = true;
    drop.hidden = false;
    pick.focus();
  });
  return () => current?.abort();
}
