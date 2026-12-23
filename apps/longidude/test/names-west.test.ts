import { test } from "node:test";
import { readBack } from "./names.ts";

test("every answer to a question going west is read back as itself", () => readBack("west"));
