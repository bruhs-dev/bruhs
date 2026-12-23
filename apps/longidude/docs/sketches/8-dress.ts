// The art reads the theme's colors as its files load, so this is imported before any of it.
import { dress } from "../../src/world/ink.ts";
dress((globalThis as unknown as { PALETTE: Record<string, string> }).PALETTE);
