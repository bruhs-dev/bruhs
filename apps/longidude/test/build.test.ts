import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

/** Runs the Vercel build with a pnpm that only writes down what it was asked to do. */
function build(env: Record<string, string>) {
	const dir = mkdtempSync(join(tmpdir(), "longidude-build-"));
	try {
		const log = join(dir, "log");
		writeFileSync(log, "");
		writeFileSync(join(dir, "pnpm"), `#!/bin/sh\necho "$*" >> "${log}"\n`);
		chmodSync(join(dir, "pnpm"), 0o755);
		const { status } = spawnSync("sh", [join(import.meta.dirname, "../scripts/vercel-build.sh")], {
			env: { PATH: `${dir}:/usr/bin:/bin`, ...env },
		});
		return { status, ran: readFileSync(log, "utf8").trim().split("\n").filter(Boolean) };
	} finally {
		rmSync(dir, { recursive: true });
	}
}

const DEPLOYS = ["--filter bruhs-accounts check", "--filter bruhs-accounts exec convex deploy", "run build"];

test("the live build deploys the accounts backend, then builds the page", () => {
	const { status, ran } = build({ VERCEL_ENV: "production", CONVEX_DEPLOY_KEY: "prod:rare-capybara-133|x" });
	assert.equal(status, 0);
	assert.deepEqual(ran, DEPLOYS);
});

// The backend shares its Convex project with Outside's, so a wrong key would put this code over Outside's.
test("the live build stops before doing anything if the key is for another backend, or missing", () => {
	for (const key of ["", "prod:earnest-wren-707|x", "earnest-wren-707|x", "project:left:bruhs-api|x"]) {
		const { status, ran } = build({ VERCEL_ENV: "production", CONVEX_DEPLOY_KEY: key });
		assert.equal(status, 1, key);
		assert.deepEqual(ran, [], key);
	}
});

test("a preview only builds the page", () => {
	assert.deepEqual(build({ VERCEL_ENV: "preview" }), { status: 0, ran: ["run build"] });
});

// Vercel builds on 1 and skips on 0.
test("building the same commit again is somebody asking for it, such as after a setting has changed", () => {
	const root = join(import.meta.dirname, "..");
	const head = spawnSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).stdout.trim();
	const { status } = spawnSync("sh", ["scripts/vercel-ignore.sh"], { cwd: root, env: { PATH: process.env["PATH"], VERCEL_GIT_PREVIOUS_SHA: head } });
	assert.equal(status, 1);
});
