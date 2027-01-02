const WORDS = { waiting: "waiting", running: "running", done: "done", failed: "failed" };

/** `work` has one function for each step. Each returns what came of it, or throws an error that says what happened. */
export function connectApproval(root, work) {
  const find = selector => root.querySelector(selector);
  const request = find("[data-request]");
  const allow = find("[data-allow]");
  const deny = find("[data-deny]");
  const record = find("[data-record]");
  const answer = find("[data-answer]");
  const list = find(".steps");
  const steps = [...root.querySelectorAll(".step")];
  const retry = find("[data-retry]");
  const error = find("[role=alert]");
  const status = find("[role=status]");
  allow.disabled = deny.disabled = false;

  function mark(step, state, note = "") {
    step.dataset.state = state;
    step.toggleAttribute("aria-current", false);
    if (state === "running") step.setAttribute("aria-current", "step");
    step.querySelector(".sr-only").textContent = `, ${WORDS[state]}`;
    step.querySelector(".step-note").textContent = note;
  }

  // The record takes the place of the request and stays, so anyone can see what was decided.
  function settle(words) {
    const time = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    answer.textContent = `${words} by you at ${time}`;
    request.hidden = true;
    record.hidden = false;
    answer.focus();
  }

  async function run(from) {
    retry.hidden = error.hidden = true;
    for (let index = from; index < steps.length; index++) {
      mark(steps[index], "running");
      try {
        mark(steps[index], "done", await work[index]());
      } catch (problem) {
        mark(steps[index], "failed", "Not sent");
        error.textContent = problem.message;
        error.hidden = retry.hidden = false;
        retry.onclick = () => {
          answer.focus();
          run(index);
        };
        return;
      }
    }
    status.textContent = "The refund is on its way. It arrives in 5 to 10 days.";
  }

  allow.addEventListener("click", () => {
    settle("Allowed");
    if (find("[data-always]").checked) find("[data-rule]").hidden = false;
    list.hidden = false;
    run(0);
  });
  deny.addEventListener("click", () => {
    settle("Denied");
    status.textContent = "No money was sent.";
  });
}
