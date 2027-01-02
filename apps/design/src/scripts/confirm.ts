import { toast } from "@bruhs/theme/script";
import { onPage } from "@/scripts/page";

// The theme's script lets only the second press through, so these hear an answer and never a question.
onPage(() => {
  document.querySelector("#stop-import")?.addEventListener("click", () => toast("Import stopped"));
  document.querySelector("#discard-draft")?.addEventListener("click", () => toast("Draft discarded"));
});
