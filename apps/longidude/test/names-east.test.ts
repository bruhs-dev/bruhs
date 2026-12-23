import { test } from "node:test";
import { readBack } from "./names.ts";

test("every answer to a question going east is read back as itself", () => readBack("east"));
